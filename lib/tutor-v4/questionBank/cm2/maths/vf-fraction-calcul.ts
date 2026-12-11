// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : calcul sur les fractions CM2 (voir vf-outils.ts).
// Barres coloriées ; pièges : additionner les dénominateurs, multiplier les deux termes.
// Repris tels quels des gabarits 6e du même jour (6e/maths/fractions-calcul.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-fraction-calcul.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fractionsCalculBank as source6e } from "../../6e/maths/fractions-calcul.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFFRACTIONCALCULCM_: [string, string, string][] = [
  ["fraction_additionner_tpl_vf_dessin", "fraction_additionner_tpl_vf_dessin", "fraction_additionner"],
  ["fraction_additionner_tpl_vf_multiples", "fraction_additionner_tpl_vf_multiples", "fraction_additionner"],
  ["fraction_multiplier_entier_tpl_vf_dessin", "fraction_produit_entier_tpl_vf_dessin", "fraction_produit_entier"],
  ["fraction_quantite_tpl_vf_dessin", "fraction_quantite_tpl_vf_dessin", "fraction_quantite"],
];
export const vfFractionCalculCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFFRACTIONCALCULCM_, "fraction_calcul");
