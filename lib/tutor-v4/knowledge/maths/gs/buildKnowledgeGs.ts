import { buildKnowledge } from "@/lib/tutor-v4/knowledge/buildKnowledge";

import { bo } from "./bo";
import { microSkillsActives, notionsActives } from "./actives";

export function buildKnowledgeGsMaths() {
  return buildKnowledge({
    id: "gs-maths",
    classe: "gs",
    matiere: "maths",
    bo,
    notions: notionsActives,
    microSkills: microSkillsActives,
  });
}
