// Correcteur des vrai ou faux sur le dessin, décimaux CM1 (11/12/2026) : relit la
// grille, la bande ou la droite et la phrase.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { NBRE, choixVraiFaux, lire, proche, verdictVraiFaux } from "./vf-outils";

function corrVfDecimal(q: Q): string[] {
  const c = q.canvas as any;
  if (!c) return ["il faut un dessin"];
  const p = choixVraiFaux(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c.kind === "fraction") {
    if (c.display?.showFraction || c.display?.showLabel) p.push("la valeur est écrite sur le dessin");
    const v = c.model === "grid" ? c.grid.shaded / (c.grid.rows * c.grid.cols) : c.fraction.numerator / c.fraction.denominator;
    if ((m = t.match(new RegExp(`(?:la partie coloriée vaut|on a colorié) ${NBRE}`)))) vrai = proche(lire(m[1]), v);
  } else if (c.kind === "number_line") {
    const pts: any[] = c.points ?? [];
    const ecrite = (x: number) => (c.valeursEcrites ?? []).some((v: number) => proche(v, x));
    if (!c.valeursEcrites?.length) p.push("toutes les graduations sont écrites");
    const A = pts.find((x) => x.label === "A");
    if (A && ecrite(A.value)) p.push("A est sur une graduation écrite");
    if ((m = t.match(new RegExp(`le point A est à ${NBRE}`)))) vrai = !!A && proche(lire(m[1]), A.value);
    else if ((m = t.match(new RegExp(`A arrondi à l’unité donne ${NBRE}`)))) vrai = !!A && lire(m[1]) === Math.round(A.value);
    else if ((m = t.match(new RegExp(`${NBRE} est plus grand que ${NBRE}`)))) {
      const [x, y] = [lire(m[1]), lire(m[2])];
      for (const v of [x, y]) if (!pts.some((u) => proche(u.value, v) && lire(u.label) === v)) p.push(`${v} n'est pas placé sur la droite`);
      vrai = x > y;
    }
  }
  return verdictVraiFaux(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(
  ["decimal_grille", "decimal_dixiemes", "decimal_droite", "decimal_comparer", "decimal_arrondir"].map((k) => [`cm1_vf_${k}`, corrVfDecimal]),
);
