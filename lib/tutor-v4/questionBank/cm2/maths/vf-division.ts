// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : division posée CM2 (voir vf-outils.ts).
// La division posée montre quotient et reste ; piège : un reste trop grand.
// Repris tels quels des gabarits 6e du même jour (6e/maths/calcul-pose.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-division.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { calculPoseBank as source6e } from "../../6e/maths/calcul-pose.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFDIVISIONCM_: [string, string, string][] = [
  ["entier_division_posee_tpl_vf_dessin", "division_posee_tpl_vf_dessin", "division_posee"],
];
export const vfDivisionCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFDIVISIONCM_, "division");
