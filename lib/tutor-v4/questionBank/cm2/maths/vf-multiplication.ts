// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : multiplication posée CM2 (voir vf-outils.ts).
// La multiplication posée montre un résultat ; piège : le décalage oublié.
// Repris tels quels des gabarits 6e du même jour (6e/maths/calcul-pose.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-multiplication.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { calculPoseBank as source6e } from "../../6e/maths/calcul-pose.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFMULTIPLICATIONCM_: [string, string, string][] = [
  ["entier_multiplication_posee_tpl_vf_dessin", "multiplication_posee_tpl_vf_dessin", "multiplication_posee"],
];
export const vfMultiplicationCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFMULTIPLICATIONCM_, "multiplication");
