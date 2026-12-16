import { buildKnowledge } from "@/lib/tutor-v4/knowledge/buildKnowledge";

import { bo } from "./bo";
import { microSkillsActives, notionsActives } from "./actives";

export function buildKnowledgePsMaths() {
  return buildKnowledge({ id: "ps-maths", classe: "ps", matiere: "maths", bo, notions: notionsActives, microSkills: microSkillsActives });
}
