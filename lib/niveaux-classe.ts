// LES CLASSES qu'un prof ou un AED peut donner à ses élèves (« Mes classes »).
// Une seule liste pour l'écran ET le serveur (lib/server/classesProf.ts).

/**
 * ⛔ GRANDE SECTION : ÉTEINTE tant que supabase/acces_etablissement_classe_gs.sql
 * n'est pas lancé (16/12/2026). La base n'accepte que les classes de sa liste :
 * sans ce SQL, créer un élève de GS échouerait. Une fois le SQL passé, mettre true.
 */
export const GS_DANS_MES_CLASSES: boolean = false;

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
