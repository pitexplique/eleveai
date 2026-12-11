// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, fractions CM2 :
// il relit la figure (parts, grille, barres, droite graduée) et la phrase.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { choixVf, eq, finVf, fractionsDe } from "./vf-outils";

function corrVfFraction(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  const f = fractionsDe(t);
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c?.kind === "number_line") {
    const A = (c.points ?? []).find((x: any) => x.label === "A");
    if (!A || !c.step) return [...p, "point A ou pas illisible"];
    const ecrits: number[] = c.valeursEcrites ?? [];
    if (ecrits.some((v) => !Number.isInteger(v))) p.push("une graduation non entière est écrite");
    const parts = Math.round(1 / c.step);
    if (!eq(c.step * parts, 1)) p.push("le pas ne partage pas l’unité");
    if (f.length === 1) vrai = eq(f[0][0] / f[0][1], A.value);
  } else if (c?.kind === "fraction" && c.model === "compare") {
    const d = (c.fractions ?? []).map((x: any) => [x.numerator, x.denominator]);
    if (JSON.stringify(d) !== JSON.stringify(f)) p.push("les barres ne montrent pas les fractions du texte");
    if (f.length === 2) {
      const [x, y] = f.map(([a, b]) => a / b);
      if (/plus grand/.test(t)) vrai = x > y + 1e-9;
      else if (/=|égales/.test(t)) vrai = eq(x, y);
    }
  } else if (c?.kind === "fraction") {
    if (c.display?.showFraction !== false || c.display?.unequalParts) p.push("le dessin écrit la fraction ou a des parts inégales");
    const [n, d] = c.model === "grid" ? [c.grid.shaded, c.grid.rows * c.grid.cols] : [c.fraction.numerator, c.fraction.denominator];
    if ((m = t.match(/le (dénominateur|numérateur) est (\d+)/))) vrai = Number(m[2]) === (m[1] === "dénominateur" ? d : n);
    else if (f.length === 1 && /colori/.test(t)) {
      // Au CM2, « colorié 2/4 » quand on voit 1/2 serait juste : le gabarit ne le tire pas, on le vérifie.
      vrai = f[0][0] === n && f[0][1] === d;
      if (!vrai && eq(f[0][0] / f[0][1], n / d)) p.push("fraction égale mais écrite autrement : ambigu");
    }
  }
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  fraction_representer_tpl_vf_colorie: corrVfFraction,
  fraction_lire_tpl_vf_termes: corrVfFraction,
  fraction_droite_tpl_vf_point: corrVfFraction,
  fraction_comparer_tpl_vf_barres: corrVfFraction,
  fraction_equivalente_tpl_vf_barres: corrVfFraction,
  fraction_decimale_tpl_vf_grille: corrVfFraction,
};
