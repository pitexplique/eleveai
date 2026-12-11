// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, décimaux CM2 :
// il relit la droite graduée (point, pas, entiers écrits) ou la grille.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { choixVf, eq, finVf, nb } from "./vf-outils";

const NB = /(\d+(?:,\d+)?)/g;
function corrVfDecimal(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  const v = [...t.matchAll(NB)].map((m) => nb(m[1]));
  let vrai: boolean | null = null;
  if (c?.kind === "number_line") {
    if ((c.valeursEcrites ?? []).some((x: number) => !Number.isInteger(x))) p.push("une graduation décimale est écrite");
    if (!eq(c.step, 0.1)) p.push(`pas ${c.step} au lieu de 0,1`);
    const A = (c.points ?? []).find((x: any) => x.label === "A");
    if (/arrondi/.test(t) && A && v.length === 1) {
      if (eq(A.value % 1, 0.5)) p.push("A au milieu : arrondi ambigu");
      vrai = v[0] === Math.round(A.value);
    } else if (/plus grand que/.test(t) && v.length === 2) {
      const pts = (c.points ?? []).map((x: any) => x.value);
      if (!v.every((x) => pts.some((y: number) => eq(x, y)))) p.push("les nombres du texte ne sont pas sur la droite");
      vrai = v[0] > v[1];
    } else if (A && v.length === 1) vrai = eq(v[0], A.value);
  } else if (c?.kind === "fraction" && c.model === "grid" && /coloriée vaut/.test(t) && v.length === 1) {
    if (c.display?.showFraction !== false) p.push("le dessin écrit la fraction");
    vrai = eq(v[0], c.grid.shaded / (c.grid.rows * c.grid.cols));
  }
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  decimal_droite_tpl_vf_point: corrVfDecimal,
  decimal_arrondir_tpl_vf_droite: corrVfDecimal,
  decimal_comparer_tpl_vf_droite: corrVfDecimal,
  decimal_fraction_tpl_vf_grille: corrVfDecimal,
};
