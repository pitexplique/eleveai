/**
 * verifier-demarrage-coach.ts
 *
 * ⭐⭐ LE CONTRÔLE QUI AURAIT ATTRAPÉ LE BOUTON MORT.
 *
 * Le 27/11/2026, `POST /api/coach/start` répondait 500 sur
 * `terminale-spe/francais`, et rien ne le signalait : ni à l'élève (bouton
 * inerte), ni au prof, ni dans le dépôt. Aucun instrument n'appelait cette
 * adresse. Celui-ci l'appelle, pour CHAQUE paire classe × matière servie, sur
 * chaque notion de son catalogue, et compte ce qui ne démarre pas.
 *
 *   npx tsx scripts/verifier-demarrage-coach.ts                  (défaut : localhost:3500)
 *   npx tsx scripts/verifier-demarrage-coach.ts --base=https://www.eleveai.fr
 *   npx tsx scripts/verifier-demarrage-coach.ts --une-notion     (1 notion par paire : rapide)
 *   npx tsx scripts/verifier-demarrage-coach.ts --concurrence=4
 *   npx tsx scripts/verifier-demarrage-coach.ts --classe=premiere --matiere=maths
 *
 * ⛔ Il n'écrit rien. Mais il DÉMARRE de vraies sessions de tutorat côté
 * serveur : à viser sur un serveur de dev, pas sur la production, sauf besoin
 * précis — et alors avec `--une-notion`.
 *
 * ⚠️ IL NE REMPLACE PAS `scripts/verifier-demarrage-tout.ts` (23/11/2026), qui
 * balaie les mêmes 44 paires dans les deux modes et compte **micro par micro** :
 * il distingue la notion qui lève de celle qui détourne en silence vers une
 * micro saine. Celui-ci passe par l'API HTTP, donc il voit la ROUTE et le
 * routage de classe — là où était le 500 du 27/11 — que l'autre, qui appelle
 * `startTutorSessionV4` en direct, ne peut pas voir. Les deux sont à lancer.
 *
 * ⚠️ LE MODE PAR DÉFAUT DE L'ÉLÈVE EST `simple` PARTOUT
 * (`defaultDisplayModeForClasse` ne lit même pas la classe, 09/09/2026). Mais le
 * moteur lit `input.displayMode === "simple"` : sans `--mode=`, ce script mesure
 * donc le mode COMPLET, pas ce que voit l'élève. Passer `--mode=` explicitement.
 *
 * ⭐ Un 200 ne suffit pas : on vérifie que la réponse porte bien une `pair`
 * avec une question. Un 200 vide serait le même silence sous un autre nom.
 */

import {
  CLASSES_PAR_MATIERE,
  LIBELLE_CLASSE,
  LIBELLE_MATIERE,
  MATIERES,
} from "../lib/tutor-v4/combinaisons";
import { getNotionOptions } from "../lib/tutor-v4/catalog";

const arg = (nom: string) =>
  process.argv.find((a) => a.startsWith(`--${nom}=`))?.split("=")[1];
const BASE = arg("base") ?? "http://localhost:3500";
const UNE_NOTION = process.argv.includes("--une-notion");
/* Pour creuser une paire en particulier quand le passage rapide a sonné. */
const CLASSE = arg("classe");
const MATIERE = arg("matiere");
/* ⭐⭐ UN CHIFFRE DE DÉMARRAGE NE VEUT RIEN DIRE SANS SON MODE. En vue
   simple le serveur choisit la question lui-même ; en vue complète il sert
   une paire à choisir. Les deux chemins ne tombent pas aux mêmes endroits.
   Sans `--mode=`, on laisse le moteur prendre son défaut, et le rapport le
   dit — jamais un chiffre sans son mode. */
const MODE = arg("mode");
const CONCURRENCE = Number(arg("concurrence") ?? 3);

type Essai = {
  classe: string;
  matiere: string;
  notion: string;
  statut: number;
  souci: string | null;
};

async function demarrer(
  classe: string,
  matiere: string,
  notion: string,
): Promise<Essai> {
  try {
    const r = await fetch(`${BASE}/api/coach/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        MODE
          ? { classe, matiere, notion, displayMode: MODE }
          : { classe, matiere, notion },
      ),
    });

    const texte = await r.text();
    let corps: unknown = null;
    try {
      corps = JSON.parse(texte);
    } catch {
      return {
        classe,
        matiere,
        notion,
        statut: r.status,
        souci: "réponse illisible (pas du JSON)",
      };
    }

    if (!r.ok) {
      const message =
        typeof (corps as { error?: unknown })?.error === "string"
          ? (corps as { error: string }).error
          : "sans message";
      return { classe, matiere, notion, statut: r.status, souci: message };
    }

    /* Un 200 qui ne porte aucune question est le même silence. */
    const paire = (corps as { pair?: { optionA?: { text?: string } } })?.pair;
    if (!paire?.optionA?.text) {
      return {
        classe,
        matiere,
        notion,
        statut: r.status,
        souci: "200 sans question (pair.optionA.text absent)",
      };
    }

    return { classe, matiere, notion, statut: r.status, souci: null };
  } catch (error) {
    return {
      classe,
      matiere,
      notion,
      statut: 0,
      souci: error instanceof Error ? error.message : String(error),
    };
  }
}

async function main() {
  const travail: { classe: string; matiere: string; notion: string }[] = [];

  for (const matiere of MATIERES) {
    if (MATIERE && matiere !== MATIERE) continue;
    for (const classe of CLASSES_PAR_MATIERE[matiere]) {
      if (CLASSE && classe !== CLASSE) continue;
      let notions: string[] = [];
      try {
        notions = [...getNotionOptions(classe, matiere)];
      } catch (error) {
        console.log(
          `⛔ ${matiere}/${classe} — catalogue illisible : ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
        continue;
      }

      if (!notions.length) {
        console.log(`⛔ ${matiere}/${classe} — catalogue VIDE : aucune notion à proposer.`);
        continue;
      }

      for (const notion of UNE_NOTION ? notions.slice(0, 1) : notions) {
        travail.push({ classe, matiere, notion });
      }
    }
  }

  console.log(
    `${travail.length} démarrages à essayer sur ${BASE} ` +
      `(${UNE_NOTION ? "1 notion par paire" : "toutes les notions"}, mode ${MODE ?? "par défaut"}, ${CONCURRENCE} en parallèle).\n`,
  );

  const essais: Essai[] = [];
  let i = 0;
  const ouvriere = async () => {
    for (;;) {
      const k = i++;
      if (k >= travail.length) return;
      const t = travail[k];
      const essai = await demarrer(t.classe, t.matiere, t.notion);
      essais.push(essai);
      if (essai.souci) {
        console.log(
          `  ⛔ ${essai.matiere}/${essai.classe}/${essai.notion} — ` +
            `HTTP ${essai.statut} — ${essai.souci}`,
        );
      }
      if (essais.length % 50 === 0) {
        console.log(`  … ${essais.length}/${travail.length}`);
      }
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCE }, ouvriere));

  const rates = essais.filter((e) => e.souci);
  console.log(`\nDémarrages essayés : ${essais.length}`);
  console.log(`Qui servent une question : ${essais.length - rates.length}`);
  console.log(`Qui ne démarrent pas : ${rates.length}`);

  if (rates.length) {
    const parPaire = new Map<string, number>();
    for (const e of rates) {
      const cle = `${LIBELLE_MATIERE[e.matiere as never] ?? e.matiere} ${
        LIBELLE_CLASSE[e.classe as never] ?? e.classe
      }`;
      parPaire.set(cle, (parPaire.get(cle) ?? 0) + 1);
    }
    console.log("\nPar paire :");
    for (const [cle, n] of [...parPaire].sort((a, b) => b[1] - a[1])) {
      console.log(`  ${cle} — ${n}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log("\n✅ Toutes les notions servies démarrent et rendent une question.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
