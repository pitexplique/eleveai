// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// fonctions-polynomes (STMG) : parabole ou cubique tracée, rien d'écrit dessus.
// Le moteur commun (vf-automatismes-graphiques.ts) relit la courbe et la phrase :
// sommet, racines, signe, forme (l'expression est évaluée et comparée à la
// courbe), solutions de x² = k et x³ = k (la courbe doit être celle de la puissance).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrVfCourbe } from "./vf-automatismes-graphiques";

const IDS = [
  "signe_a", "sommet", "canonique", "racines", "signe", "factorisee", "racine", "nb_racines", "developpee",
  "axe", "images", "extremum", "d3_racine", "d3_image", "d3_signe", "carre_nb", "carre_sol", "cube_sol", "cube_nb",
];
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(IDS.map((i) => [`stmg_poly_tpl_vf_${i}`, corrVfCourbe]));
