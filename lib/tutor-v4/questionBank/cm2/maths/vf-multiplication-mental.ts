// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : multiplication mentale CM2 (voir vf-outils.ts).
// Des rangées dessinées et un produit : vrai ou faux ?
// Repris tels quels des gabarits 6e du même jour (6e/maths/calcul-mental.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-multiplication-mental.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { calculMentalBank as source6e } from "../../6e/maths/calcul-mental.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFMULTIPLICATIONMENTALCM_: [string, string, string][] = [
  ["entier_multiplication_mentale_tpl_vf_dessin", "multiplication_mental_tpl_vf_dessin", "multiplication_mental"],
];
export const vfMultiplicationMentalCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFMULTIPLICATIONMENTALCM_, "multiplication");
