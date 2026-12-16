// PETITE SECTION (maternelle), maths. 16/12/2026, Frédéric : « lance la classe
// Ms et PS dans le coach ». Référence : BO n° 41 du 31/10/2024, colonne
// « À aborder avant 4 ans ». Plan : manim/PLAN-petite-moyenne-section.md.
// Une micro sans banque ouvrirait une série vide : elle n'est pas montrée.
import { mathsPsQuestionBank } from "@/lib/tutor-v4/questionBank/ps/maths";
import { microSkills } from "./microSkills";
import { notions } from "./notions";

const couvertes = new Set(mathsPsQuestionBank.map((item) => item.microId));
export const microSkillsActives = microSkills.filter((m) => couvertes.has(m.id));
const notionsCouvertes = new Set(microSkillsActives.map((m) => m.notionId));
export const notionsActives = notions.filter((n) => notionsCouvertes.has(n.id));
