// LES CLASSES qu'un prof ou un AED peut donner à ses élèves (« Mes classes »).
// Une seule liste pour l'écran ET le serveur (lib/server/classesProf.ts).

/**
 * GRANDE SECTION : allumée le 16/12/2026, après que Frédéric a lancé
 * supabase/acces_etablissement_classe_gs.sql. La base n'accepte que les classes
 * de sa liste : si ce SQL manquait, créer un élève de GS échouerait (remettre false).
 */
export const GS_DANS_MES_CLASSES: boolean = true;

const TOUS = [
  { v: "gs", l: "Grande section" },
  { v: "cp", l: "CP" },
  { v: "ce1", l: "CE1" },
  { v: "ce2", l: "CE2" },
  { v: "cm1", l: "CM1" },
  { v: "cm2", l: "CM2" },
  { v: "6e", l: "6e" },
  { v: "5e", l: "5e" },
  { v: "4e", l: "4e" },
  { v: "3e", l: "3e" },
  { v: "seconde", l: "Seconde" },
  { v: "premiere-spe", l: "Première" },
  { v: "terminale-spe", l: "Terminale" },
];

export const NIVEAUX: { v: string; l: string }[] = TOUS.filter((n) => n.v !== "gs" || GS_DANS_MES_CLASSES);

export const libelleNiveau = (v: string | null | undefined) => TOUS.find((n) => n.v === v)?.l ?? v ?? "";

/**
 * La page des fiches d'exercices, ouverte sur la classe. ⛔ /fiches-exercices/maths/6e
 * n'existe pas (404 au tableau de bord prof jusqu'au 16/12/2026).
 * La grande section n'a pas encore de fiches : celles du CP, les plus proches.
 */
export const lienFichesExercices = (niveau: string) =>
  `/fiches-exercices?classe=maths-${encodeURIComponent(niveau === "gs" ? "cp" : niveau)}`;
