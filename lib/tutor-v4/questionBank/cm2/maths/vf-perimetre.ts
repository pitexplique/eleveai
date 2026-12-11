// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : périmètres CM2 (voir vf-outils.ts).
// Figures cotées et contours de carreaux ; pièges : c × c, L + l, un côté oublié.
// Repris tels quels des gabarits 6e du même jour (6e/maths/perimetres.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-perimetre.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { perimetresBank as source6e } from "../../6e/maths/perimetres.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFPERIMETRECM_: [string, string, string][] = [
  ["aire_perimetre_comprendre_tpl_vf_carreaux", "perimetre_comprendre_tpl_vf_carreaux", "perimetre_comprendre"],
  ["aire_perimetre_figure_tpl_vf_triangle", "perimetre_triangle_tpl_vf_tour", "perimetre_triangle"],
  ["aire_perimetre_rectangle_tpl_vf_tour", "perimetre_quadrilatere_tpl_vf_rectangle", "perimetre_quadrilatere"],
  ["aire_perimetre_carre_tpl_vf_tour", "perimetre_quadrilatere_tpl_vf_carre", "perimetre_quadrilatere"],
];
export const vfPerimetreCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFPERIMETRECM_, "perimetre");
