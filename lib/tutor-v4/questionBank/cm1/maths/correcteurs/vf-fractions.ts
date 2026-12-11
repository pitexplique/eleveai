// Correcteur des vrai ou faux sur le dessin, fractions CM1 (11/12/2026) : relit la
// figure (parts, carreaux, point A, barres comparées) et la phrase.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux, proche } from "./vf-outils";

function corrVfFraction(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVraiFaux(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (!c) return ["il faut un dessin"];
  if (c.display?.showFraction || c.display?.showLabel) p.push("la fraction est écrite sur le dessin");
  if (c.kind === "fraction" && (c.model === "bar" || c.model === "circle")) {
    const { numerator: n, denominator: d } = c.fraction;
    if (!(n >= 1 && n < d)) p.push(`figure ${n}/${d}`);
    if ((m = t.match(/(?:la partie coloriée est|on a colorié) (\d+)\/(\d+)/))) vrai = Number(m[1]) * d === Number(m[2]) * n;
    else if ((m = t.match(/le (numérateur|dénominateur) est (\d+)/))) vrai = Number(m[2]) === (m[1] === "numérateur" ? n : d);
    else if ((m = t.match(/il manque (\d+) parts? pour faire l’unité/))) vrai = Number(m[1]) === d - n;
  } else if (c.kind === "fraction" && c.model === "grid") {
    const { rows, cols, shaded } = c.grid;
    if ((m = t.match(/la partie coloriée vaut (\d+)\/(\d+)/))) vrai = Number(m[1]) * rows * cols === Number(m[2]) * shaded;
  } else if (c.kind === "fraction" && c.model === "compare") {
    const [f1, f2] = c.fractions;
    if ((m = t.match(/(\d+)\/(\d+) (est plus grand que|et) (\d+)\/(\d+)/))) {
      const [a, b, x, y] = [m[1], m[2], m[4], m[5]].map(Number);
      if (f1.numerator !== a || f1.denominator !== b || f2.numerator !== x || f2.denominator !== y) p.push("les barres ne sont pas les fractions de la phrase");
      vrai = m[3] === "et" ? a * y === b * x : a * y > b * x;
    }
  } else if (c.kind === "number_line") {
    const A = (c.points ?? []).find((x: any) => x.label === "A");
    if (!A) return [...p, "pas de point A"];
    if ((c.valeursEcrites ?? []).some((v: number) => proche(v, A.value))) p.push("A est sur une graduation écrite");
    if (!proche(Math.round((A.value - c.min) / c.step), (A.value - c.min) / c.step)) p.push("A n'est pas sur une graduation");
    if ((m = t.match(/le point A est à (\d+)\/(\d+)/))) vrai = proche(Number(m[1]) / Number(m[2]), A.value);
  }
  return verdictVraiFaux(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(
  ["fraction_representer", "fraction_lire", "fraction_unite", "fraction_centiemes", "fraction_droite", "fraction_comparer", "fraction_egale"].map((k) => [`cm1_vf_${k}`, corrVfFraction]),
);
