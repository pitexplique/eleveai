/**
 * coach-silences-prod.ts — MESURE, N'ÉCRIT RIEN.
 *
 * Même question que `coach-silences-demarrage.ts`, mais posée AU SITE :
 * `POST /api/coach/start` sur www.eleveai.fr, pour chaque notion (et chaque
 * micro si on le demande) de chaque paire maths/français, dans LES DEUX MODES.
 *
 * ⛔⛔ POURQUOI CET INSTRUMENT EXISTE EN PLUS DE L'AUTRE. Le moteur appelé
 * en local lit les banques de la COPIE DE TRAVAIL. Mesuré le 02/12/2026,
 * `poste2` diverge de `origin/main` sur les banques de `terminale-spe/maths`,
 * `6e/maths` et `seconde/maths` (dont un fichier de 668 lignes supprimé).
 * Un zéro obtenu en local ne dit donc RIEN du site sur ces paires.
 *
 * ⛔ Aucun repli : un appel qui tombe est compté en échec, jamais ignoré.
 * La liste des notions vient du registre LOCAL — c'est un angle mort nommé :
 * si le déployé déclare une notion de plus, on ne la testera pas.
 *
 * Usage :
 *   npx tsx scripts/coach-silences-prod.ts
 *   npx tsx scripts/coach-silences-prod.ts --micros=terminale-spe/maths,6e/maths
 *   npx tsx scripts/coach-silences-prod.ts --faux=notion-inventee
 */

import { CLASSES_PAR_MATIERE } from "@/lib/tutor-v4/combinaisons";
import { loadKnowledgeV4 } from "@/lib/tutor-v4/loaders/loadKnowledgeV4";
import { appliquerMasquage } from "@/lib/tutor-v4/micros-masquees";
import type { Classe, Matiere } from "@/lib/tutor-v4/catalog";
import type { KnowledgePack } from "@/lib/tutor-v4/types";

const BASE = "https://www.eleveai.fr";
const MATIERES_EN_PERIMETRE: Matiere[] = ["maths", "francais"];
const MODES = ["simple", "complete"] as const;
const CONCURRENCE = 4;

const arg = (n: string) => {
  const a = process.argv.find((x) => x.startsWith("--" + n + "="));
  return a ? a.slice(n.length + 3) : null;
};
const FAUX = arg("faux") ?? "";
const PAIRES_MICROS = (arg("micros") ?? "").split(",").map((s) => s.trim()).filter(Boolean);

type Essai = {
  paire: string;
  notion: string;
  microId?: string;
  mode: string;
};
type Resultat = Essai & {
  statut: number;
  code?: string;
  erreur?: string;
  notionServie?: string;
  microServi?: string;
  aUnEnonce: boolean;
};

async function appeler(e: Essai): Promise<Resultat> {
  const [classe, matiere] = e.paire.split("/");
  const corps: Record<string, unknown> = {
    classe, matiere, notion: e.notion, displayMode: e.mode,
  };
  if (e.microId) corps.microId = e.microId;

  const r = await fetch(BASE + "/api/coach/start", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(corps),
  });
  const txt = await r.text();
  let d: Record<string, unknown> = {};
  try {
    d = JSON.parse(txt) as Record<string, unknown>;
  } catch {
    return { ...e, statut: r.status, erreur: "reponse illisible : " + txt.slice(0, 160), aUnEnonce: false };
  }
  const pair = d.pair as { notionId?: string; microId?: string; optionA?: { text?: string } } | undefined;
  return {
    ...e,
    statut: r.status,
    code: typeof d.code === "string" ? d.code : undefined,
    erreur: typeof d.error === "string" ? d.error : undefined,
    notionServie: pair?.notionId,
    microServi: pair?.microId,
    aUnEnonce: Boolean(pair?.optionA?.text),
  };
}

async function main() {
  const paires: Array<{ classe: Classe; matiere: Matiere }> = [];
  for (const matiere of MATIERES_EN_PERIMETRE) {
    for (const classe of CLASSES_PAR_MATIERE[matiere]) paires.push({ classe, matiere });
  }

  const essais: Essai[] = [];
  let notionsDeclarees = 0;
  let microsDeclarees = 0;

  for (const { classe, matiere } of paires) {
    const paire = classe + "/" + matiere;
    const visible = appliquerMasquage(
      (await loadKnowledgeV4(classe, matiere)) as KnowledgePack
    ) as KnowledgePack;
    notionsDeclarees += visible.notions.length;
    microsDeclarees += visible.microSkills.length;

    for (const n of visible.notions) {
      for (const mode of MODES) essais.push({ paire, notion: n.id, mode });
    }
    if (PAIRES_MICROS.includes(paire)) {
      for (const m of visible.microSkills) {
        for (const mode of MODES) essais.push({ paire, notion: m.notionId, microId: m.id, mode });
      }
    }
  }

  if (FAUX === "notion-inventee") {
    for (const { classe, matiere } of paires) {
      essais.push({ paire: classe + "/" + matiere, notion: "__notion_qui_nexiste_pas__", mode: "complete" });
    }
  }
  if (FAUX === "paire-non-servie") {
    essais.push({ paire: "terminale-spe/francais", notion: "langage_oral", mode: "complete" });
    essais.push({ paire: "cp/economie", notion: "argent", mode: "complete" });
  }

  console.log("# " + BASE + " · POST /api/coach/start");
  console.log("# paires : " + paires.length + " · notions visibles declarees : " + notionsDeclarees +
    " · micros visibles declarees : " + microsDeclarees);
  console.log("# essais a lancer : " + essais.length + " (notions x2 modes" +
    (PAIRES_MICROS.length ? " + micros des paires " + PAIRES_MICROS.join(", ") : "") + ")");
  if (FAUX) console.log("[ETALONNAGE ACTIF] faux injecte : " + FAUX);
  console.log("");

  const resultats: Resultat[] = [];
  for (let i = 0; i < essais.length; i += CONCURRENCE) {
    const tranche = essais.slice(i, i + CONCURRENCE);
    const r = await Promise.all(
      tranche.map((e) =>
        appeler(e).catch((err) => ({
          ...e, statut: -1,
          erreur: "appel impossible : " + (err instanceof Error ? err.message : String(err)),
          aUnEnonce: false,
        }))
      )
    );
    resultats.push(...r);
    if (i % (CONCURRENCE * 50) === 0) {
      process.stdout.write("  " + Math.min(i + CONCURRENCE, essais.length) + "/" + essais.length + " essais\n");
    }
  }

  // ---- lecture ----
  const enEchec = resultats.filter((r) => r.statut !== 200 || !r.aUnEnonce);
  const notionDeviee = resultats.filter(
    (r) => r.statut === 200 && r.notionServie && r.notionServie !== r.notion
  );
  const microDevie = resultats.filter(
    (r) => r.statut === 200 && r.microId && r.microServi && r.microServi !== r.microId
  );

  const parPaire = new Map<string, { n: number; ech: number }>();
  for (const r of resultats) {
    const e = parPaire.get(r.paire) ?? { n: 0, ech: 0 };
    e.n++;
    if (r.statut !== 200 || !r.aUnEnonce) e.ech++;
    parPaire.set(r.paire, e);
  }
  for (const [paire, e] of parPaire) {
    console.log(paire.padEnd(24) + " essais " + String(e.n).padStart(5) + " · en echec " + String(e.ech).padStart(4));
  }

  console.log("\n======== SYNTHESE · LE SITE, APPELE ========");
  console.log("essais lances                          : " + resultats.length + " / " + essais.length);
  console.log("essais en echec (statut != 200 ou pas d'enonce) : " + enEchec.length + " / " + resultats.length);
  console.log("NOTION demandee / autre notion servie  : " + notionDeviee.length + " / " + resultats.length);
  console.log("MICRO demandee / autre micro servie    : " + microDevie.length + " / " +
    resultats.filter((r) => r.microId).length + " essais nommant une micro");

  const dump = (titre: string, l: Resultat[], max: number) => {
    if (l.length === 0) return;
    console.log("\n--- " + titre + " (" + l.length + ") ---");
    l.slice(0, max).forEach((r) =>
      console.log("  " + r.paire + " · " + r.notion + (r.microId ? "/" + r.microId : "") +
        " · " + r.mode + " · HTTP " + r.statut + (r.code ? " [" + r.code + "]" : "") +
        (r.erreur ? " · " + r.erreur.slice(0, 120) : "") +
        (r.notionServie && r.notionServie !== r.notion ? " · SERVI " + r.notionServie : "") +
        (r.microId && r.microServi && r.microServi !== r.microId ? "/" + r.microServi : ""))
    );
    if (l.length > max) console.log("  ... " + (l.length - max) + " de plus");
  };

  dump("ESSAIS EN ECHEC", enEchec, 120);
  dump("NOTION DEMANDEE, AUTRE NOTION SERVIE", notionDeviee, 120);
  dump("MICRO DEMANDEE, AUTRE MICRO SERVIE", microDevie, 120);

  if (!PAIRES_MICROS.length) {
    console.log("\n[ANGLE MORT NOMME] les micros n'ont PAS ete appelees sur le site" +
      " (ajouter --micros=<paire>,<paire>).");
  }
  console.log("[ANGLE MORT NOMME] la liste des notions vient du registre LOCAL :" +
    " une notion que seul le deploye declare n'a pas ete testee.");
}

main().catch((e) => {
  console.error("[L'INSTRUMENT EST TOMBE] aucun chiffre de cette execution ne vaut :");
  console.error(e);
  process.exit(1);
});
