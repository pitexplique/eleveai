// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : calcul CM2 (voir vf-outils.ts).
// L'opération posée montre un résultat, juste ou faux d'un piège classique (retenue oubliée, emprunt).
// Repris tels quels des gabarits 6e du même jour (6e/maths/calcul-pose.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-calcul.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { calculPoseBank as source6e } from "../../6e/maths/calcul-pose.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFCALCULCM_: [string, string, string][] = [
  ["entier_addition_posee_tpl_vf_dessin", "calcul_addition_posee_tpl_vf_dessin", "calcul_addition_posee"],
  ["entier_soustraction_posee_tpl_vf_dessin", "calcul_soustraction_posee_tpl_vf_dessin", "calcul_soustraction_posee"],
];
export const vfCalculCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFCALCULCM_, "calcul");
