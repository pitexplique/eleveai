import type { SkillMatrix } from "@/lib/tutor-v4/types";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { buildMatrixFromMicroSkills } from "./buildMatrixFromMicroSkills";

export const microSkillIndexGsMaths = microSkills.map((micro) => micro.id);

export const matrixGsMaths: SkillMatrix = {
  id: "gs_maths_matrix_v4",
  classe: "gs",
  matiere: "maths",
  microSkillIndex: [...microSkillIndexGsMaths],
  matrix: buildMatrixFromMicroSkills(microSkills, {}),
};
