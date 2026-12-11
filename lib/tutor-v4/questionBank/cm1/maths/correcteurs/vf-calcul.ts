// Correcteur des vrai ou faux sur l'opération posée, calcul CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrVfPose } from "./vf-outils";

export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_calcul_addition: corrVfPose,
  cm1_vf_calcul_soustraction: corrVfPose,
  cm1_vf_calcul_decimal: corrVfPose,
};
