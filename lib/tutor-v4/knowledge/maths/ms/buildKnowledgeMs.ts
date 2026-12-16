import { buildKnowledge } from "@/lib/tutor-v4/knowledge/buildKnowledge";

import { bo } from "./bo";
import { microSkillsActives, notionsActives } from "./actives";

export function buildKnowledgeMsMaths() {
  return buildKnowledge({ id: "ms-maths", classe: "ms", matiere: "maths", bo, notions: notionsActives, microSkills: microSkillsActives });
}
