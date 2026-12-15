// lib/tutor-v4/knowledge/maths/gs/actives.ts
//
// ⭐ 15/12/2026 — CE QUE LE COACH DE GS MONTRE VRAIMENT. Les 11 notions et les
// 56 micros sont déclarées d'un coup (`notions.ts`, `microSkills.ts`), mais les
// banques arrivent notion par notion. Une micro sans aucune question ouvrirait
// une série vide : on ne montre donc que les micros qui ont une banque, et les
// notions qui ont au moins une de ces micros. Une banque ajoutée dans
// `questionBank/gs/maths/index.ts` fait apparaître sa notion, sans rien toucher ici.

import { mathsGsQuestionBank } from "@/lib/tutor-v4/questionBank/gs/maths";
import { microSkills } from "./microSkills";
import { notions } from "./notions";

const couvertes = new Set(mathsGsQuestionBank.map((item) => item.microId));

// Un prérequis vers une micro encore cachée est retiré (sinon buildKnowledge
// refuse une micro inconnue) ; il revient seul quand sa banque arrive.
export const microSkillsActives = microSkills
  .filter((m) => couvertes.has(m.id))
  .map((m) => ({ ...m, prerequis: m.prerequis.filter((p) => couvertes.has(p)) }));

const notionsCouvertes = new Set(microSkillsActives.map((m) => m.notionId));

export const notionsActives = notions
  .filter((n) => notionsCouvertes.has(n.id))
  .map((n) => ({ ...n, prerequis: n.prerequis.filter((p) => notionsCouvertes.has(p)) }));
