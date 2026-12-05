// ─── De la fiche d'exercices à LA SÉRIE DE SA NOTION dans le coach ─────────────
// ⭐ 05/12/2026 — statistiques de visite sur 30 jours : en France, 14 101 vues
// de fiches d'exercices pour 1 285 vues de coach. Les fiches sont la porte
// d'entrée (moteurs de recherche), mais leur bouton « avec le Coach » menait à
// la LISTE de toute la classe : l'élève venu pour les fractions devait
// retrouver les fractions. Ce lien ouvre directement la série de la notion.
//
// Le slug d'une fiche EST le `notionId` du coach, en tirets (voir registre.ts).
// ⚠️ Le coach replie EN SILENCE sur une autre notion quand il ne connaît pas
// l'identifiant : on ne construit donc le lien que pour une notion qu'il a.
// `scripts/verifier-liens-fiche-coach.mjs` compare le registre des fiches à
// `lib/matrice/notions.generated.ts` et dit quelles clés ranger ci-dessous.

/** Les classes de maths que le coach connaît (les clés de NOTIONS_COACH.maths,
 *  sans « adulte »). */
export const CLASSES_COACH_MATHS = new Set([
  "cp",
  "ce1",
  "ce2",
  "cm1",
  "cm2",
  "6e",
  "5e",
  "4e",
  "3e",
  "seconde",
  "premiere",
  "premiere-spe",
  "terminale-spe",
  "stmg",
]);

/** Fiches dont le slug n'est PAS une notion du coach : `null` = pas de série,
 *  on garde le lien vers la liste de la classe ; sinon, la notion à ouvrir. */
const EXCEPTIONS: Record<string, string | null> = {
  "ce1/trier-classer": null,
  "cm1/trier-classer": null,
  "cm2/calculs-commerciaux": null,
  "seconde/puissance-produit-fraction": null,
  // Une feuille pour quatre notions du coach : on ouvre la première.
  "premiere-spe/derivation": "derivation_nombre_derive",
};

/** Le lien de la série du coach pour une fiche d'exercices de MATHS, ou `null`
 *  (autre matière, classe inconnue du coach, fiche sans notion au coach). */
export function lienCoachPourFiche(
  matiere: string,
  classe: string,
  notionSlug: string,
): string | null {
  if (matiere !== "maths" || !CLASSES_COACH_MATHS.has(classe)) return null;
  const cle = `${classe}/${notionSlug}`;
  const notionId = cle in EXCEPTIONS ? EXCEPTIONS[cle] : notionSlug.replace(/-/g, "_");
  if (!notionId) return null;
  // Sans « display= » : le coach prend de lui-même le mode de la classe.
  return `/coach/serie?classe=${encodeURIComponent(classe)}&matiere=maths&notion=${encodeURIComponent(notionId)}&from=fiche`;
}
