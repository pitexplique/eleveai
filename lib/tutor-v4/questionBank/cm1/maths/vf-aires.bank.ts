// ⭐ 11/12/2026 — AIRES CM1 : vrai ou faux courts sur le quadrillage (voir vf-outils.ts).
// Pièges : compter le tour (le périmètre), L + l, une rangée oubliée.
// Correcteur : correcteurs/vf-aires.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, pile, piege, polyomino, quadrillage, rectCarreaux, un, vf } from "./vf-outils";

function tour(cells: [number, number][]) {
  const s = new Set(cells.map((x) => x.join(",")));
  let P = 0;
  for (const [r, c] of cells) for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) if (!s.has(`${r + dr},${c + dc}`)) P++;
  return P;
}
/** ★1 aire_comprendre : une figure de carreaux. Piège : le tour. */
function genFigure(): QVf {
  const cells = polyomino(hasard(4, 9));
  const A = cells.length, P = tour(cells);
  const vrai = pile();
  const dit = vrai ? A : piege(A, [P, A + 1, A - 1]);
  return vf(un([`l’aire est de ${dit} carreaux.`, `cette figure couvre ${dit} carreaux.`]), vrai, `Méthode : l’aire, c’est la place à l’intérieur : on compte les carreaux.\n\nCalcul : ${A} carreaux. (${P} côtés de carreau, c’est le périmètre.)`, quadrillage(cells));
}
/** ★1 aire_carre_rectangle : un rectangle de carreaux. Pièges : L + l, le tour, une rangée oubliée. */
function genRectangle(): QVf {
  const L = hasard(2, 6), l = hasard(2, 5), A = L * l;
  const vrai = pile();
  const dit = vrai ? A : piege(A, [L + l, 2 * (L + l), A - L]);
  return vf(`l’aire du rectangle est de ${dit} carreaux.`, vrai, `Méthode : ${l} rangées de ${L} carreaux.\n\nCalcul : ${l} × ${L} = ${A} carreaux.`, quadrillage(rectCarreaux(l, L, hasard(0, 6 - l), hasard(0, 7 - L)), 7, 8));
}
const g = (id: string, micro: string, hint: string, gen: () => QVf) => gabVf("aire", id, micro, 1, hint, gen);
export const vfAiresBank: TutorBankItemV4[] = [
  g("aire_figure", "aire_comprendre", "L’aire : on compte les carreaux à l’intérieur.", genFigure),
  g("aire_rectangle", "aire_carre_rectangle", "Rangées × carreaux par rangée.", genRectangle),
];
