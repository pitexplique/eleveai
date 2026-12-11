// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « développement et
// factorisation » (seconde) : on relit le rectangle découpé (côtés écrits,
// couleur des morceaux), on recalcule l'aire nommée et on la compare, comme
// fonction de x, à l'expression de la phrase. Lecteurs : vf-identites-remarquables.ts.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrVfAireGrille } from "./vf-identites-remarquables";

export const CORRECTEURS: CorrecteursMaths = {
  seconde_dev_tpl_vf_simple: corrVfAireGrille,
  seconde_dev_tpl_vf_facteur: corrVfAireGrille,
  seconde_dev_tpl_vf_double: corrVfAireGrille,
  seconde_dev_tpl_vf_morceau: corrVfAireGrille,
};
