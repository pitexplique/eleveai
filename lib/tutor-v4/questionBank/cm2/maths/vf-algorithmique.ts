// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : algorithmique CM2 (voir vf-outils.ts).
// Blocs Scratch dessinés ; pièges : un bloc oublié, « répéter » compté une fois.
// Repris tels quels des gabarits 6e du même jour (6e/maths/algorithmique.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-algorithmique.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { algorithmiqueBank as source6e } from "../../6e/maths/algorithmique.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFALGORITHMIQUECM_: [string, string, string][] = [
  ["algo_sequence_tpl_vf_distance", "algo_instruction_tpl_vf_distance", "algo_instruction"],
  ["algo_repetition_tpl_vf_repeter", "algo_repetition_tpl_vf_repeter", "algo_repetition"],
  ["algo_deplacement_tpl_vf_virages", "algo_deplacement_tpl_vf_virages", "algo_deplacement"],
  ["algo_figure_tpl_vf_figure", "algo_programme_tpl_vf_figure", "algo_programme"],
];
export const vfAlgorithmiqueCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFALGORITHMIQUECM_, "algorithmique");
