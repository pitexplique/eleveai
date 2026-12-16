import type { SkillMatrix } from "@/lib/tutor-v4/types";
import { microSkillsActives as microSkills } from "@/lib/tutor-v4/knowledge/maths/ps/actives";
import { buildMatrixFromMicroSkills } from "./buildMatrixFromMicroSkills";

export const matrixPsMaths: SkillMatrix = {
  id: "ps_maths_matrix_v4",
  classe: "ps",
  matiere: "maths",
  microSkillIndex: microSkills.map((micro) => micro.id),
  matrix: buildMatrixFromMicroSkills(microSkills, {}),
};
