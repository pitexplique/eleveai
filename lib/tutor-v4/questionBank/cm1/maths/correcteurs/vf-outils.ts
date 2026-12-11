// Outils des correcteurs des vrai ou faux sur le dessin (CM1, 11/12/2026) :
// ceux de la 6e (deux choix « vrai | faux », phrase de 9 mots au plus, verdict).
export { choixVraiFaux, verdictVraiFaux } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/entiers";
export const NBRE = String.raw`(\d{1,3}(?:[   ]\d{3})*(?:,\d+)?)`;
export const lire = (s: string) => Number(s.replace(/[   ]/g, "").replace(",", "."));
export const proche = (a: number, b: number) => Math.abs(a - b) < 1e-6;
