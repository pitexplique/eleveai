// 🎬 LA CLASSE D'EXEMPLE DE « MES CLASSES » (05/12/2026), montrée au visiteur
// sans compte par DemoMesClasses.tsx. Tout est inventé et figé : aucun appel
// réseau, aucune écriture.
//
// ⛔ Léa est la même que sur l'accueil et que dans le tableau de bord élève
//    d'exemple (app/dashboard-eleve/donneesExemple.ts) : 7 séances, 4 jours,
//    50 bonnes réponses sur 62 questions. Si on change l'un, on change l'autre.

export const CLASSE_EXEMPLE = {
  nom: "CE2 B",
  etablissement: "École Jules-Ferry",
  nbEleves: 24,
  code: "EJFCE2B",
};

export type EleveExemple = {
  prenom: string;
  seances: number;
  jours: number;
  justes: number;
  questions: number;
  /** Le micro le plus fragile de la semaine ; null = rien à revoir. */
  aRevoir: string | null;
};

// Six élèves sur les 24 : la semaine, comme dans le bulletin de la classe.
export const ELEVES_EXEMPLE: EleveExemple[] = [
  { prenom: "Noah", seances: 5, jours: 3, justes: 41, questions: 45, aRevoir: null },
  { prenom: "Chloé", seances: 5, jours: 5, justes: 38, questions: 44, aRevoir: null },
  { prenom: "Léa", seances: 7, jours: 4, justes: 50, questions: 62, aRevoir: "la soustraction posée avec retenue" },
  { prenom: "Inès", seances: 6, jours: 4, justes: 33, questions: 48, aRevoir: "les tables de 6, 7, 8 et 9" },
  { prenom: "Malo", seances: 3, jours: 2, justes: 12, questions: 26, aRevoir: "lire l'heure sur une horloge" },
  { prenom: "Yanis", seances: 0, jours: 0, justes: 0, questions: 0, aRevoir: null },
];

/** Même calcul que le cockpit de l'élève : bonnes réponses ÷ questions × 20. */
export function noteSur20(e: EleveExemple): string | null {
  if (!e.questions) return null;
  return (Math.round((e.justes / e.questions) * 200) / 10).toString().replace(".", ",");
}
