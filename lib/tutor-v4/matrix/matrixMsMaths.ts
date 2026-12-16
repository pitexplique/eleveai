import type { SkillMatrix } from "@/lib/tutor-v4/types";
import { microSkillsActives as microSkills } from "@/lib/tutor-v4/knowledge/maths/ms/actives";
import { buildMatrixFromMicroSkills } from "./buildMatrixFromMicroSkills";

export const matrixMsMaths: SkillMatrix = {
  id: "ms_maths_matrix_v4",
  classe: "ms",
  matiere: "maths",
  microSkillIndex: microSkills.map((micro) => micro.id),
  matrix: buildMatrixFromMicroSkills(microSkills, {}),
};
