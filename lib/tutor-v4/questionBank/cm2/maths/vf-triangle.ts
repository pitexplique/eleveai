// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : triangles CM2 (voir vf-outils.ts).
// Codages, petit carré, baguettes ; pièges : isocèle pris pour équilatéral.
// Repris tels quels des gabarits 6e du même jour (6e/maths/triangles.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-triangle.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { trianglesBank as source6e } from "../../6e/maths/triangles.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFTRIANGLECM_: [string, string, string][] = [
  ["triangle_type_cote_tpl_vf_codage", "figure_triangle_tpl_vf_codage", "figure_triangle"],
  ["triangle_type_angle_tpl_vf_figure", "figure_reconnaitre_tpl_vf_angle", "figure_reconnaitre"],
  ["triangle_possible_ou_non_tpl_vf_baguettes", "figure_construire_tpl_vf_baguettes", "figure_construire"],
];
export const vfTriangleCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFTRIANGLECM_, "figure_plane");
