// Correcteur des vrai ou faux sur le dessin, multiplication CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrVfBarre, corrVfPose } from "./vf-outils";
import { corrVfRectangle } from "./vf-tables";

export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_multiplication_rectangle: corrVfRectangle,
  cm1_vf_multiplication_barre: corrVfBarre,
  cm1_vf_multiplication_posee: corrVfPose,
};
