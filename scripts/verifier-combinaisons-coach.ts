/**
 * verifier-combinaisons-coach.ts
 *
 * ⭐⭐ L'INSTRUMENT ET SON ÉTALON. `lib/tutor-v4/combinaisons.ts` recopie à la
 * main ce que `loadKnowledgeV4` sait charger. Une copie à la main dérive —
 * c'est arrivé trois fois sur ce dépôt. Ce script ne relit pas la table : il
 * APPELLE `loadKnowledgeV4` sur les 132 paires classe × matière et compare le
 * résultat réel au prédicat `combinaisonServie`.
 *
 *   npx tsx scripts/verifier-combinaisons-coach.ts
 *
 * Sort en code 1 dès une divergence, avec le nom de la paire fautive :
 * - « la table dit servie, le loader lève » → le coach promet un paquet qui
 *   n'existe pas, et l'élève reçoit un 500 ;
 * - « la table dit non servie, le loader charge » → une classe branchée que
 *   le coach refuse d'ouvrir, donc du contenu écrit et invisible.
 *
 * Lecture seule, aucune écriture, aucun appel réseau.
 */

import {
  CLASSES,
  MATIERES,
  combinaisonServie,
} from "../lib/tutor-v4/combinaisons";
import { loadKnowledgeV4 } from "../lib/tutor-v4/loaders/loadKnowledgeV4";

type Divergence = {
  classe: string;
  matiere: string;
  table: boolean;
  loader: boolean;
  detail: string;
};

async function main() {
  const divergences: Divergence[] = [];
  let serviesMesurees = 0;
  let paires = 0;

  for (const matiere of MATIERES) {
    for (const classe of CLASSES) {
      paires += 1;

      const table = combinaisonServie(classe, matiere);

      let loader = false;
      let detail = "";
      let micros = 0;

      try {
        const pack = await loadKnowledgeV4(classe, matiere);
        loader = true;
        /* Un paquet vide serait un faux positif : on compte les micros pour
           que « chargé » veuille dire « il y a quelque chose à servir ». */
        micros = Array.isArray(pack?.microSkills) ? pack.microSkills.length : 0;
        if (micros === 0) {
          detail = "paquet chargé mais VIDE (0 micro-compétence)";
        }
      } catch (error) {
        loader = false;
        detail = error instanceof Error ? error.message : String(error);
      }

      if (loader) serviesMesurees += 1;

      if (table !== loader || (loader && micros === 0)) {
        divergences.push({ classe, matiere, table, loader, detail });
      }
    }
  }

  console.log(`Paires examinées        : ${paires}`);
  console.log(`Servies d'après le loader: ${serviesMesurees}`);
  console.log(
    `Servies d'après la table : ${
      CLASSES.length * MATIERES.length -
      CLASSES.flatMap((c) => MATIERES.map((m) => combinaisonServie(c, m))).filter(
        (v) => !v,
      ).length
    }`,
  );

  if (divergences.length === 0) {
    console.log("\n✅ La table et le loader disent la même chose, paire par paire.");
    return;
  }

  console.log(`\n⛔ ${divergences.length} divergence(s) :`);
  for (const d of divergences) {
    console.log(
      `  ${d.matiere}/${d.classe} — table: ${d.table ? "servie" : "non servie"}` +
        `, loader: ${d.loader ? "charge" : "lève"}${d.detail ? ` — ${d.detail}` : ""}`,
    );
  }
  process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
