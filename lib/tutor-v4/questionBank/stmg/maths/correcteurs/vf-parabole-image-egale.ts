// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// parabole-image-egale (STMG) : parabole tracée, points de même hauteur ;
// le moteur commun (vf-automatismes-graphiques.ts) retrouve l'axe sur la
// courbe elle-même et vérifie images et points.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrVfCourbe } from "./vf-automatismes-graphiques";

export const CORRECTEURS: CorrecteursMaths = {
  stmg_parab_tpl_vf_axe: corrVfCourbe,
  stmg_parab_tpl_vf_image_egale: corrVfCourbe,
  stmg_parab_tpl_vf_symetrique: corrVfCourbe,
};
