// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : addition des décimaux CM2 (voir vf-outils.ts).
// Une addition de décimaux sur le dessin ; piège : les virgules mal alignées.
// Repris tels quels des gabarits 6e du même jour (6e/maths/decimaux.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-calcul-decimal.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { decimauxBank as source6e } from "../../6e/maths/decimaux.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFCALCULDECIMALCM_: [string, string, string][] = [
  ["decimal_additionner_tpl_vf_dessin", "calcul_decimal_addition_tpl_vf_dessin", "calcul_decimal_addition"],
];
export const vfCalculDecimalCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFCALCULDECIMALCM_, "calcul");
