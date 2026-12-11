// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : quadrilatères CM2 (voir vf-outils.ts).
// Codages et diagonales dessinés ; pièges : un losange pris pour un carré.
// Repris tels quels des gabarits 6e du même jour (6e/maths/quadrilateres.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-quadrilatere.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { quadrilateresBank as source6e } from "../../6e/maths/quadrilateres.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFQUADRILATERECM_: [string, string, string][] = [
  ["quadrilatere_distinguer_tpl_vf_codages", "figure_quadrilatere_tpl_vf_codages", "figure_quadrilatere"],
  ["quadrilatere_lire_propriete_tpl_vf_diagonales", "figure_propriete_tpl_vf_diagonales", "figure_propriete"],
  ["quadrilatere_conclusion_tpl_vf_codages", "figure_codage_tpl_vf_codages", "figure_codage"],
];
export const vfQuadrilatereCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFQUADRILATERECM_, "figure_plane");
