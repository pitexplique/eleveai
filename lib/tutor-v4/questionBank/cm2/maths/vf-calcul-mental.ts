// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : calcul mental CM2 (voir vf-outils.ts).
// Un schéma en barres et une égalité courte : vraie ou fausse ?
// Repris tels quels des gabarits 6e du même jour (6e/maths/calcul-mental.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-calcul-mental.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { calculMentalBank as source6e } from "../../6e/maths/calcul-mental.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFCALCULMENTALCM_: [string, string, string][] = [
  ["entier_addition_mentale_tpl_vf_dessin", "calcul_mental_tpl_vf_addition", "calcul_mental"],
  ["entier_soustraction_mentale_tpl_vf_dessin", "calcul_mental_tpl_vf_soustraction", "calcul_mental"],
];
export const vfCalculMentalCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFCALCULMENTALCM_, "calcul");
