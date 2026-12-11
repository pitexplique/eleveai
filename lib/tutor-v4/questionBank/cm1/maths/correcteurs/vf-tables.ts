// Correcteur des vrai ou faux sur le dessin, tables CM1 (11/12/2026) : recompte le rectangle.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

export function corrVfRectangle(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "fraction" || c.model !== "grid") return ["il faut un rectangle de carreaux"];
  const p = choixVraiFaux(q);
  const { rows, cols, shaded } = c.grid;
  if (shaded !== rows * cols) p.push("rectangle pas plein");
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/(?:ce rectangle a|il y a) (\d+) carreaux/))) vrai = Number(m[1]) === shaded;
  else if ((m = t.match(/(\d+) × (\d+) = (\d+)\./))) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    if (!((a === rows && b === cols) || (a === cols && b === rows))) p.push("le produit n'est pas celui du rectangle");
    vrai = Number(m[3]) === shaded;
  } else if ((m = t.match(/(\d+) ÷ (\d+) = (\d+)\./))) {
    if (Number(m[1]) !== shaded || (Number(m[2]) !== rows && Number(m[2]) !== cols)) p.push("la division n'est pas celle du rectangle");
    vrai = Number(m[3]) * Number(m[2]) === shaded;
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(
  ["table_2", "table_3", "table_4", "table_5", "table_6", "table_7", "table_8", "table_9", "tables_melangees"].map((k) => [`cm1_vf_${k}`, corrVfRectangle]),
);
