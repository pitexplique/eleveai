/**
 * coach-silences-portes.ts — MESURE, N'ÉCRIT RIEN.
 *
 * Répond à : « les listes qui décident de ce qu'un élève peut CLIQUER disent-elles
 * la même chose que le registre des paires servies ? »
 *
 * ⛔⛔ Pourquoi cette mesure existe : « ça marche » se mesure par URL, « l'élève
 * y arrive » ne se mesure QUE depuis l'accueil. Entre les deux il y a des LISTES
 * ÉCRITES À LA MAIN. Une liste trop courte ne lève rien : elle affiche une
 * pastille de moins. Une liste trop longue ne lève rien non plus : elle affiche
 * une pastille qui mène au repli d'une autre classe.
 *
 * ⛔ Périmètre : maths + français SEULEMENT (ordre du chef, 02/12/2026).
 *
 * Usage :
 *   npx tsx scripts/coach-silences-portes.ts
 *   npx tsx scripts/coach-silences-portes.ts --faux=liste-courte
 *   npx tsx scripts/coach-silences-portes.ts --faux=liste-longue
 */

import { readFileSync } from "fs";
import { CLASSES_PAR_MATIERE } from "@/lib/tutor-v4/combinaisons";
import { MATIERES as MATIERES_ACCUEIL } from "@/components/accueil/matieres";

const FAUX = (process.argv.find((a) => a.startsWith("--faux=")) ?? "").slice(7);
const MATIERES_EN_PERIMETRE = ["maths", "francais"] as const;

/**
 * La liste d'un fichier qu'on ne peut PAS importer (`"use client"`), lue dans
 * son source. ⛔ On dit que c'est une LECTURE DE SOURCE, pas un import : si la
 * forme du fichier change, l'instrument doit crier, jamais rendre une liste
 * vide qui passerait pour un accord.
 */
function listeDansSource(chemin: string, nom: string): string[] {
  const src = readFileSync(chemin, "utf8");
  const m = src.match(new RegExp("const\\s+" + nom + "\\s*:\\s*Classe\\[\\]\\s*=\\s*\\[([^\\]]*)\\]"));
  if (!m) {
    throw new Error(
      "Impossible de lire " + nom + " dans " + chemin +
      " : la forme du fichier a change. L'instrument refuse de rendre une liste vide."
    );
  }
  const ids = [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  if (ids.length === 0) {
    throw new Error(nom + " lue vide dans " + chemin + " : refus de conclure.");
  }
  return ids;
}

function comparer(
  titre: string,
  attendu: readonly string[],
  trouve: readonly string[]
): { ok: boolean; manquantes: string[]; enTrop: string[] } {
  const a = new Set(attendu);
  const t = new Set(trouve);
  const manquantes = [...a].filter((x) => !t.has(x));
  const enTrop = [...t].filter((x) => !a.has(x));
  const ok = manquantes.length === 0 && enTrop.length === 0;
  console.log(
    "  " + (ok ? "[=]" : "[X]") + " " + titre.padEnd(54) +
    " " + trouve.length + " entrees / " + attendu.length + " au registre"
  );
  if (manquantes.length) {
    console.log("      MANQUANTES (classe servie, PASTILLE ABSENTE : l'eleve n'y arrive pas) : " + manquantes.join(", "));
  }
  if (enTrop.length) {
    console.log("      EN TROP (pastille offerte, AUCUN PAQUET : elle mene au repli) : " + enTrop.join(", "));
  }
  return { ok, manquantes, enTrop };
}

function main() {
  console.log("# Le registre des paires servies (lib/tutor-v4/combinaisons.ts)");
  for (const m of MATIERES_EN_PERIMETRE) {
    console.log("  " + m.padEnd(10) + " : " + CLASSES_PAR_MATIERE[m].length + " classes · " + CLASSES_PAR_MATIERE[m].join(", "));
  }
  if (FAUX) console.log("\n[ETALONNAGE ACTIF] faux injecte : " + FAUX);

  // --- Les listes a confronter, et d'ou elles viennent ---
  const sources: Array<{ titre: string; matiere: "maths" | "francais"; liste: string[] }> = [];

  // 1. L'accueil (importe pour de vrai).
  for (const m of MATIERES_EN_PERIMETRE) {
    const entree = MATIERES_ACCUEIL.find((x) => x.id === m);
    if (!entree) {
      throw new Error("La matiere " + m + " est absente de components/accueil/matieres.ts : refus de conclure.");
    }
    sources.push({
      titre: "accueil · matieres.ts · " + m,
      matiere: m,
      liste: entree.niveaux.map((n) => n.id),
    });
  }

  // 2. Le selecteur de /coach-ia/<matiere> (lu dans le source : "use client").
  const pageCoachIa = "app/coach-ia/[matiere]/page.tsx";
  sources.push({
    titre: "coach-ia · CLASSES · maths",
    matiere: "maths",
    liste: listeDansSource(pageCoachIa, "CLASSES"),
  });
  sources.push({
    titre: "coach-ia · FRANCAIS_READY_CLASSES · francais",
    matiere: "francais",
    liste: listeDansSource(pageCoachIa, "FRANCAIS_READY_CLASSES"),
  });

  // ---- ETALONNAGE ----
  if (FAUX === "liste-courte" && sources.length > 0) sources[0].liste = sources[0].liste.slice(1);
  if (FAUX === "liste-longue" && sources.length > 0) sources[0].liste = [...sources[0].liste, "pix-college"];

  console.log("\n# Les listes qui decident de ce qu'on peut CLIQUER, confrontees au registre");
  let nComparees = 0;
  let nDivergentes = 0;
  let nManquantes = 0;
  let nEnTrop = 0;
  for (const s of sources) {
    nComparees++;
    const r = comparer(s.titre, CLASSES_PAR_MATIERE[s.matiere], s.liste);
    if (!r.ok) nDivergentes++;
    nManquantes += r.manquantes.length;
    nEnTrop += r.enTrop.length;
  }

  console.log("\n======== SYNTHESE FAMILLE 1 / LES PORTES ========");
  console.log("listes confrontees au registre            : " + nComparees);
  console.log("listes qui divergent                      : " + nDivergentes + " / " + nComparees);
  console.log("classes servies mais SANS pastille        : " + nManquantes);
  console.log("pastilles offertes SANS paquet            : " + nEnTrop);
  console.log(
    "\n[ANGLE MORT NOMME] ces " + nComparees + " listes s'accordent peut-etre aujourd'hui, mais\n" +
    "AUCUN script ne les compare : `scripts/verifier-combinaisons-coach.ts` ne verifie\n" +
    "que le registre contre `loadKnowledgeV4`, jamais les listes d'affichage.\n" +
    "Une classe ouverte demain doit etre nommee a " + (nComparees + 1) + " endroits, et rien ne le dira."
  );
}

try {
  main();
} catch (e) {
  console.error("[L'INSTRUMENT EST TOMBE] aucun chiffre de cette execution ne vaut :");
  console.error(e);
  process.exit(1);
}
