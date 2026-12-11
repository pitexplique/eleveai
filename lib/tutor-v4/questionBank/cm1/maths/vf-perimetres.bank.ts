// ⭐ 11/12/2026 — PÉRIMÈTRES CM1 : vrai ou faux courts sur le quadrillage (voir vf-outils.ts).
// Pièges : compter les carreaux (l'aire), L + l (la moitié du tour), un côté oublié.
// Correcteur : correcteurs/vf-perimetres.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, pile, piege, polyomino, quadrillage, rectCarreaux, un, vf } from "./vf-outils";

/** ★1 perimetre_comprendre : un rectangle de carreaux. Pièges : L × l, L + l, un côté oublié. */
function genRectangle(): QVf {
  const L = hasard(2, 5), l = hasard(1, 4), P = 2 * (L + l);
  const vrai = pile();
  const dit = vrai ? P : piege(P, [L * l, L + l, P - l, P - L]);
  return vf(un([`le tour fait ${dit} côtés de carreau.`, `son périmètre est de ${dit} côtés de carreau.`]), vrai,
    `Méthode : on compte les côtés de carreau tout autour, pas les carreaux.\n\nCalcul : ${L} + ${l} + ${L} + ${l} = ${P}.`, quadrillage(rectCarreaux(l, L, hasard(0, 5 - l), hasard(0, 5 - L))));
}
/** ★2 perimetre_polygone : une figure de carreaux. Piège : le nombre de carreaux. */
function genFigure(): QVf {
  const cells = polyomino(hasard(3, 6));
  const s = new Set(cells.map((x) => x.join(",")));
  let P = 0;
  for (const [r, c] of cells) for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) if (!s.has(`${r + dr},${c + dc}`)) P++;
  const vrai = pile();
  const dit = vrai ? P : piege(P, [cells.length, P + 2, P - 2]);
  return vf(`le contour compte ${dit} côtés de carreau.`, vrai, `Méthode : on suit le bord et on compte chaque côté de carreau.\n\nCalcul : ${P} côtés. (${cells.length} carreaux, c’est l’aire.)`, quadrillage(cells));
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("perimetre", id, micro, diff, hint, gen);
export const vfPerimetresBank: TutorBankItemV4[] = [
  g("perimetre_rectangle", "perimetre_comprendre", 1, "Le périmètre se compte sur le bord, pas à l’intérieur.", genRectangle),
  g("perimetre_figure", "perimetre_polygone", 2, "Suis le bord avec ton doigt et compte les côtés.", genFigure),
];
