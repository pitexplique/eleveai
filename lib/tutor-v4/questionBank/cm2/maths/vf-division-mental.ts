// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : division mentale CM2 (voir vf-outils.ts).
// Un partage dessiné et une division : vrai ou faux ?
// Repris tels quels des gabarits 6e du même jour (6e/maths/calcul-mental.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-division-mental.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { calculMentalBank as source6e } from "../../6e/maths/calcul-mental.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFDIVISIONMENTALCM_: [string, string, string][] = [
  ["entier_division_mentale_tpl_vf_dessin", "division_lien_multiplication_tpl_vf_dessin", "division_lien_multiplication"],
];
export const vfDivisionMentalCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFDIVISIONMENTALCM_, "division");
