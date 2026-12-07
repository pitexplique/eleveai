/**
 * coach-silences-boutons.ts — MESURE, N'ÉCRIT RIEN.
 *
 * Répond à : « chaque bouton vidéo du coach mène-t-il à une vidéo qui existe,
 * et au BON FORMAT ? »
 *
 * ⛔⛔ LE FORMAT N'EST PAS DANS L'URL. Ni le suffixe `-short` de la clé, ni
 * `?format=short`. La vérité est le champ `short` de `videos-r2.json`.
 * Cet instrument lit le registre DÉPLOYÉ (`origin/main`), pas la copie de
 * travail : un chiffre tiré du disque n'est pas une mesure du site.
 *
 * ⛔ Périmètre : maths + français SEULEMENT (ordre du chef, 02/12/2026).
 *
 * Usage :
 *   npx tsx scripts/coach-silences-boutons.ts --registre=<chemin du json deploye>
 *   npx tsx scripts/coach-silences-boutons.ts --registre=... --faux=cle-absente
 *   npx tsx scripts/coach-silences-boutons.ts --registre=... --faux=format-inverse
 *   npx tsx scripts/coach-silences-boutons.ts --registre=... --reseau   (appelle les URL)
 */

import { readFileSync } from "fs";
import { CLASSES_PAR_MATIERE } from "@/lib/tutor-v4/combinaisons";
import { loadKnowledgeV4 } from "@/lib/tutor-v4/loaders/loadKnowledgeV4";
import { appliquerMasquage } from "@/lib/tutor-v4/micros-masquees";
import type { Classe, Matiere } from "@/lib/tutor-v4/catalog";
import type { KnowledgePack } from "@/lib/tutor-v4/types";

const BASE = "https://www.eleveai.fr";
const MATIERES_EN_PERIMETRE: Matiere[] = ["maths", "francais"];

const arg = (n: string) => {
  const a = process.argv.find((x) => x.startsWith("--" + n + "="));
  return a ? a.slice(n.length + 3) : null;
};
const CHEMIN_REGISTRE = arg("registre");
const FAUX = arg("faux") ?? "";
const AVEC_RESEAU = process.argv.includes("--reseau");

if (!CHEMIN_REGISTRE) {
  console.error(
    "⛔ --registre=<chemin> est OBLIGATOIRE. Dumper le registre DEPLOYE d'abord :\n" +
    "   git show origin/main:lib/videos/videos-r2.json > <chemin>\n" +
    "L'instrument refuse de lire la copie de travail en silence."
  );
  process.exit(1);
}

type EntreeRegistre = { short?: boolean; [k: string]: unknown };

/** La clé d'une URL `/video/<cle>`, ou null si l'URL n'est pas de cette forme. */
function cleDeUrl(url: string): string | null {
  const m = String(url).replace(/^https?:\/\/[^/]+/, "").match(/\/video\/([^/?#]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}

/** Le repli de forme, recopié de `lib/videos/lienVideo.ts` — pour le comparer. */
function shortSelonUrl(url: string): boolean {
  if (/\/shorts\/|[?&]format=short\b/.test(url)) return true;
  const cle = cleDeUrl(url);
  return Boolean(cle && cle.endsWith("-short"));
}

type Ligne = { url: string; titre: string | null; short: boolean };

type Defaut = { paire: string; cle: string; detail: string };

async function main() {
  const brut = JSON.parse(readFileSync(CHEMIN_REGISTRE!, "utf8")) as
    | Record<string, EntreeRegistre>
    | { videos?: Record<string, EntreeRegistre> };
  const registre: Record<string, EntreeRegistre> =
    "videos" in brut && brut.videos ? brut.videos : (brut as Record<string, EntreeRegistre>);

  const nCles = Object.keys(registre).length;
  if (nCles < 100) {
    throw new Error(
      "Registre suspect : " + nCles + " cles seulement. L'instrument refuse de mesurer contre un registre vide."
    );
  }
  console.log("# Registre DEPLOYE lu : " + nCles + " cles (" + CHEMIN_REGISTRE + ")");
  if (FAUX) console.log("[ETALONNAGE ACTIF] faux injecte : " + FAUX);

  const paires: Array<{ classe: Classe; matiere: Matiere }> = [];
  for (const matiere of MATIERES_EN_PERIMETRE) {
    for (const classe of CLASSES_PAR_MATIERE[matiere]) paires.push({ classe, matiere });
  }
  console.log("# Paires en perimetre : " + paires.length + "\n");

  // --- compteurs, chacun avec son denominateur ---
  let lignesLues = 0;
  let pairesInterrogees = 0;
  let clesAbsentes = 0;
  let formatContredit = 0;
  let microsInconnues = 0;
  let notionsInconnues = 0;
  let microsMasquees = 0;
  let boutonVideoSertUnShort = 0;
  let caseVerticaleSertUnPaysage = 0;
  let microsServies = 0;
  let microsShortSeul = 0;
  let microsPaysageSeul = 0;

  const dAbsentes: Defaut[] = [];
  const dFormat: Defaut[] = [];
  const dMicroInconnue: Defaut[] = [];
  const dNotionInconnue: Defaut[] = [];
  const dMasquee: Defaut[] = [];
  const dBoutonShort: Defaut[] = [];
  const dCasePaysage: Defaut[] = [];
  const shortSeul: Defaut[] = [];
  const clesVues = new Set<string>();

  for (const { classe, matiere } of paires) {
    const paire = classe + "/" + matiere;

    const packBrut = (await loadKnowledgeV4(classe, matiere)) as KnowledgePack;
    const packVisible = appliquerMasquage(packBrut) as KnowledgePack;
    const microsDeclarees = new Set(packBrut.microSkills.map((m) => m.id));
    const notionsDeclarees = new Set(packBrut.notions.map((n) => n.id));
    const microsVisibles = new Set(packVisible.microSkills.map((m) => m.id));
    const notionsVisibles = new Set(packVisible.notions.map((n) => n.id));

    const url = BASE + "/api/notion-videos?matiere=" + matiere + "&classe=" + classe;
    const rep = await fetch(url);
    if (!rep.ok) {
      // ⛔ PAS DE REPLI : on crie et on sort. Un `|| echo 0` transformerait
      // cette panne en acquittement.
      throw new Error("L'API a repondu " + rep.status + " sur " + url);
    }
    const d = (await rep.json()) as {
      ok?: boolean;
      videos?: Record<string, Ligne[]>;
      videosMicro?: Record<string, Ligne[]>;
    };
    if (d.ok !== true) throw new Error("L'API a repondu ok!=true sur " + url);
    pairesInterrogees++;

    const parNotion = d.videos ?? {};
    const parMicro = d.videosMicro ?? {};

    /* ⭐⭐ L'INSTRUMENT COMPTE CE QU'IL VA REGARDER, AVANT DE REGARDER.
       Premier jet du 02/12/2026 : il annoncait 144 lignes en ce1 quand l'API en
       rend 170. Un denominateur faux rend tous les zeros sans valeur ; on le
       verifie donc contre la reponse, et on CRIE si les deux divergent. */
    const lignesDansLaReponse =
      Object.values(parNotion).reduce((s, l) => s + l.length, 0) +
      Object.values(parMicro).reduce((s, l) => s + l.length, 0);

    // ---- ETALONNAGE : on injecte un faux dans la reponse ----
    const premiereMicro = Object.keys(parMicro)[0];
    if (FAUX === "cle-absente" && premiereMicro) {
      parMicro[premiereMicro] = [
        ...parMicro[premiereMicro],
        { url: BASE + "/video/__cle-qui-nexiste-pas__", titre: "FAUX", short: false },
      ];
    }
    if (FAUX === "format-inverse") {
      for (const l of Object.values(parMicro)) for (const v of l) v.short = !v.short;
    }

    let nAbs = 0;
    let nFmt = 0;
    let nMicInc = 0;
    let nNotInc = 0;
    let nMasq = 0;
    let nBoutonShort = 0;
    let nCasePaysage = 0;
    let nLignes = 0;

    const verifierLigne = (v: Ligne, ou: string) => {
      nLignes++;
      lignesLues++;
      const cle = cleDeUrl(v.url);
      if (!cle) {
        nAbs++;
        clesAbsentes++;
        dAbsentes.push({ paire, cle: v.url, detail: "URL hors forme /video/<cle> · " + ou });
        return;
      }
      clesVues.add(cle);
      const entree = registre[cle];
      if (!entree) {
        nAbs++;
        clesAbsentes++;
        dAbsentes.push({ paire, cle, detail: "absente du registre deploye · " + ou });
        return;
      }
      const shortRegistre = entree.short === true;
      if (v.short !== shortRegistre) {
        nFmt++;
        formatContredit++;
        dFormat.push({
          paire, cle,
          detail: "l'API dit short=" + v.short + ", le registre dit short=" + shortRegistre +
            " (la forme de l'URL dirait " + shortSelonUrl(v.url) + ") · " + ou,
        });
      }
    };

    for (const [notionId, lignes] of Object.entries(parNotion)) {
      if (!notionsDeclarees.has(notionId)) {
        nNotInc += lignes.length;
        notionsInconnues += lignes.length;
        dNotionInconnue.push({
          paire, cle: notionId,
          detail: lignes.length + " ligne(s) rangee(s) sous une notion que le coach ne connait pas : aucun bouton ne s'affiche",
        });
      } else if (!notionsVisibles.has(notionId)) {
        nMasq += lignes.length;
        microsMasquees += lignes.length;
        dMasquee.push({ paire, cle: notionId, detail: lignes.length + " ligne(s) sur une NOTION masquee" });
      }
      for (const v of lignes) verifierLigne(v, "notion " + notionId);
    }

    for (const [microId, lignes] of Object.entries(parMicro)) {
      if (microId.startsWith("__faux")) continue;
      if (!microsDeclarees.has(microId)) {
        nMicInc += lignes.length;
        microsInconnues += lignes.length;
        dMicroInconnue.push({
          paire, cle: microId,
          detail: lignes.length + " ligne(s) rangee(s) sous une micro que le coach ne connait pas : aucun bouton ne s'affiche",
        });
      } else if (!microsVisibles.has(microId)) {
        nMasq += lignes.length;
        microsMasquees += lignes.length;
        dMasquee.push({ paire, cle: microId, detail: lignes.length + " ligne(s) sur une micro MASQUEE" });
      }
      for (const v of lignes) verifierLigne(v, "micro " + microId);

      // ---- CE QUE L'ELEVE RECOIT : la logique de BoutonVideoCompetence, rejouee ----
      // Le format vient du REGISTRE, pas du champ de l'API : si les deux
      // divergent, on veut voir le defaut, pas le recopier.
      const fmt = (v: Ligne) => {
        const cle = cleDeUrl(v.url);
        const e = cle ? registre[cle] : undefined;
        return e ? e.short === true : shortSelonUrl(v.url);
      };
      const deLaMicro = lignes;
      if (deLaMicro.length === 0) continue;
      microsServies++;
      const paysages = deLaMicro.filter((v) => !fmt(v));
      const shorts = deLaMicro.filter((v) => fmt(v));
      if (paysages.length === 0) {
        microsShortSeul++;
        shortSeul.push({ paire, cle: microId, detail: shorts.length + " short(s), aucun paysage" });
      }
      if (shorts.length === 0) microsPaysageSeul++;

      // Le bouton « Video » : le composant prefere le paysage via `estShort(v)`,
      // qui lit le champ `short` SERVI PAR L'API. On rejoue donc avec le champ
      // de l'API, puis on juge avec le registre.
      const estShortApi = (v: Ligne) => v.short === true;
      const principal =
        deLaMicro.find((v) => !estShortApi(v)) ?? deLaMicro[0];
      const secondaire = deLaMicro.find((v) => estShortApi(v) && v.url !== principal.url);

      if (principal && fmt(principal) && paysages.length > 0) {
        nBoutonShort++;
        boutonVideoSertUnShort++;
        dBoutonShort.push({
          paire, cle: microId,
          detail: "le bouton « Video » sert " + cleDeUrl(principal.url) +
            " (un SHORT au registre) alors qu'un paysage existe : " + cleDeUrl(paysages[0].url),
        });
      }
      if (secondaire && !fmt(secondaire)) {
        nCasePaysage++;
        caseVerticaleSertUnPaysage++;
        dCasePaysage.push({
          paire, cle: microId,
          detail: "la case verticale sert " + cleDeUrl(secondaire.url) + " (un PAYSAGE au registre)",
        });
      }
    }

    const lignesAttendues = lignesDansLaReponse + (FAUX === "cle-absente" && premiereMicro ? 1 : 0);
    if (nLignes !== lignesAttendues) {
      throw new Error(
        "L'instrument n'a regarde que " + nLignes + " lignes sur " + lignesAttendues +
        " presentes dans la reponse de l'API pour " + paire +
        ". Refus de rendre un chiffre sur un denominateur faux."
      );
    }

    console.log(
      paire.padEnd(22) +
      " lignes " + String(nLignes).padStart(4) + "/" + String(lignesAttendues) +
      " · cles absentes " + String(nAbs).padStart(3) +
      " · format contredit " + String(nFmt).padStart(3) +
      " · micro inconnue " + String(nMicInc).padStart(3) +
      " · notion inconnue " + String(nNotInc).padStart(3) +
      " · masquees " + String(nMasq).padStart(3) +
      " · bouton=short " + nBoutonShort +
      " · case=paysage " + nCasePaysage
    );
  }

  console.log("\n======== SYNTHESE FAMILLE 2 ========");
  console.log("paires interrogees                        : " + pairesInterrogees + "/" + paires.length);
  console.log("lignes de video lues (API de prod)        : " + lignesLues);
  console.log("cles distinctes rencontrees               : " + clesVues.size + " (registre deploye : " + nCles + ")");
  console.log("cles ABSENTES du registre deploye         : " + clesAbsentes + " / " + lignesLues);
  console.log("format annonce != format du registre      : " + formatContredit + " / " + lignesLues);
  console.log("lignes sous une MICRO inconnue du coach   : " + microsInconnues + " / " + lignesLues);
  console.log("lignes sous une NOTION inconnue du coach  : " + notionsInconnues + " / " + lignesLues);
  console.log("lignes sur une micro/notion MASQUEE       : " + microsMasquees + " / " + lignesLues + "  (choix assume le 27/11)");
  console.log("micros servies par au moins une video     : " + microsServies);
  console.log("  bouton « Video » servant un SHORT       : " + boutonVideoSertUnShort + " / " + microsServies);
  console.log("  case verticale servant un PAYSAGE       : " + caseVerticaleSertUnPaysage + " / " + microsServies);
  console.log("  micros a SHORT SEUL (aucun paysage)     : " + microsShortSeul + " / " + microsServies);
  console.log("  micros a PAYSAGE SEUL (aucun short)     : " + microsPaysageSeul + " / " + microsServies);

  const dump = (titre: string, l: Defaut[], max: number) => {
    if (l.length === 0) return;
    console.log("\n--- " + titre + " (" + l.length + ") ---");
    l.slice(0, max).forEach((x) => console.log("  " + x.paire + " · " + x.cle + " · " + x.detail));
    if (l.length > max) console.log("  ... " + (l.length - max) + " de plus");
  };

  dump("CLES ABSENTES du registre deploye = bouton mort", dAbsentes, 80);
  dump("FORMAT CONTREDIT", dFormat, 80);
  dump("lignes sous une MICRO que le coach ne connait pas", dMicroInconnue, 60);
  dump("lignes sous une NOTION que le coach ne connait pas", dNotionInconnue, 60);
  dump("bouton « Video » servant un SHORT alors qu'un paysage existe", dBoutonShort, 60);
  dump("case verticale servant un PAYSAGE", dCasePaysage, 60);
  dump("micros a SHORT SEUL (chantier video, pas un bug)", shortSeul, 40);
  dump("lignes sur micro/notion masquee (classees a part)", dMasquee, 30);

  // ---- LE RESEAU : les URL repondent-elles vraiment ? ----
  if (AVEC_RESEAU) {
    console.log("\n======== LES URL, APPELEES ========");
    const cles = [...clesVues].filter((c) => !c.startsWith("__"));
    let n200 = 0;
    let nMauvais = 0;
    let versYoutube = 0;
    const mauvaises: string[] = [];
    const lots = 4;
    for (let i = 0; i < cles.length; i += lots) {
      const tranche = cles.slice(i, i + lots);
      await Promise.all(
        tranche.map(async (cle) => {
          for (const chemin of ["/api/video-lecteur/", "/video/"]) {
            const u = BASE + chemin + encodeURIComponent(cle);
            try {
              const r = await fetch(u, { redirect: "manual" });
              const loc = r.headers.get("location") ?? "";
              if (/youtu\.?be|youtube\.com/i.test(loc)) {
                versYoutube++;
                mauvaises.push(cle + " · " + chemin + " REDIRIGE VERS YOUTUBE : " + loc);
              } else if (r.status >= 200 && r.status < 400) {
                n200++;
              } else {
                nMauvais++;
                mauvaises.push(cle + " · " + chemin + " -> HTTP " + r.status);
              }
            } catch (e) {
              nMauvais++;
              mauvaises.push(cle + " · " + chemin + " -> " + (e instanceof Error ? e.message : String(e)));
            }
          }
        })
      );
      if ((i / lots) % 25 === 0) {
        process.stdout.write("  " + Math.min(i + lots, cles.length) + "/" + cles.length + " cles appelees\n");
      }
    }
    console.log("cles appelees           : " + cles.length + " (x2 adresses = " + cles.length * 2 + " appels)");
    console.log("reponses 2xx/3xx saines : " + n200 + " / " + cles.length * 2);
    console.log("reponses en echec       : " + nMauvais);
    console.log("redirections YOUTUBE    : " + versYoutube);
    mauvaises.slice(0, 60).forEach((m) => console.log("  " + m));
    if (mauvaises.length > 60) console.log("  ... " + (mauvaises.length - 60) + " de plus");
  } else {
    console.log("\n[ANGLE MORT ASSUME] les URL n'ont PAS ete appelees (ajouter --reseau).");
  }
}

main().catch((e) => {
  console.error("[L'INSTRUMENT EST TOMBE] aucun chiffre de cette execution ne vaut :");
  console.error(e);
  process.exit(1);
});
