import type { SkillMatrix } from "@/lib/tutor-v4/types";
import { microSkillsActives as microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/actives";
import { buildMatrixFromMicroSkills } from "./buildMatrixFromMicroSkills";

export const microSkillIndexGsMaths = microSkills.map((micro) => micro.id);

export const matrixGsMaths: SkillMatrix = {
  id: "gs_maths_matrix_v4",
  classe: "gs",
  matiere: "maths",
  microSkillIndex: [...microSkillIndexGsMaths],
  matrix: buildMatrixFromMicroSkills(microSkills, {}),
};
