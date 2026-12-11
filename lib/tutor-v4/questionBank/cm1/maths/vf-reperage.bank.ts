// ⭐ 11/12/2026 — REPÉRAGE CM1 : vrai ou faux courts sur le quadrillage (voir vf-outils.ts).
// Pièges : les deux coordonnées échangées, un carreau de trop (compter le nœud de
// départ), gauche et droite (haut et bas) inversés. Les coordonnées demandées ne
// sont jamais écrites. Correcteur : correcteurs/vf-reperage.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, melange, pile, un, vf } from "./vf-outils";

type P = { x: number; y: number; label?: string; color?: string };
const XM = 6, YM = 5;
const grille = (points: P[], path?: { start: P; steps: { direction: string; count: number }[] }) => ({
  kind: "reperage", grid: { rows: YM, cols: XM }, points,
  ...(path ? { path: { ...path, showArrows: true, color: "#8b5cf6" } } : {}),
  display: { showGrid: true, showAxes: true, showCoordinates: true, showPointLabels: true, showTarget: false },
  size: { width: 340, height: 280 },
});
const co = (p: { x: number; y: number }) => `(${p.x} ; ${p.y})`;
const NOMS = ["A", "B", "C", "D", "E", "M", "R", "T"];
/** Un nœud dont les deux coordonnées diffèrent (l'échange se voit). */
function noeud(): P { for (;;) { const p = { x: hasard(1, XM), y: hasard(1, YM) }; if (p.x !== p.y) return p; } }

/** ★1 reperage_coordonnees : les coordonnées d'un point. Pièges : échange, ± 1. */
function genCoord(): QVf {
  const p = noeud(), n = un(NOMS);
  const vrai = pile();
  const faux = melange([{ x: p.y, y: p.x }, { x: p.x + 1, y: p.y }, { x: p.x, y: p.y - 1 }].filter((q) => q.x >= 0 && q.y >= 0 && q.x <= XM && q.y <= YM));
  const dit = vrai ? p : pile() && p.y <= XM ? { x: p.y, y: p.x } : faux[0];
  return vf(un([`le point ${n} a pour coordonnées ${co(dit)}.`, `les coordonnées de ${n} sont ${co(dit)}.`]), vrai, `Méthode : d’abord on avance (axe horizontal), puis on monte (axe vertical).\n\nLe point ${n} : ${p.x} vers la droite, ${p.y} vers le haut, donc ${co(p)}.`, grille([{ ...p, label: n }]));
}
/** ★1 reperage_placer_point : trois points ; lequel est en (x ; y) ? Piège : le point aux coordonnées échangées. */
function genPlacer(): QVf {
  let p = noeud();
  while (p.y > XM || p.x > YM) p = noeud();
  const ech = { x: p.y, y: p.x };
  let autre = noeud();
  while ([p, ech].some((q) => q.x === autre.x && q.y === autre.y)) autre = noeud();
  const noms = melange(NOMS).slice(0, 3);
  const pts = melange([p, ech, autre]).map((q, i) => ({ ...q, label: noms[i] }));
  const bon = pts.find((q) => q.x === p.x && q.y === p.y)!.label;
  const vrai = pile();
  const dit = vrai ? bon : pile() ? pts.find((q) => q.x === ech.x && q.y === ech.y)!.label : un(pts.filter((q) => q.label !== bon)).label;
  return vf(`le point de coordonnées ${co(p)} est ${dit}.`, vrai, `Méthode : on avance de ${p.x}, puis on monte de ${p.y}.\n\nOn arrive sur le point ${bon}. (En ${co(ech)}, on a échangé les deux nombres.)`, grille(pts));
}
const DIR = { droite: [1, 0], gauche: [-1, 0], haut: [0, 1], bas: [0, -1] } as const;
type Dir = keyof typeof DIR;
/** ★1 reperage_deplacement : un trajet dessiné ; où arrive-t-il ? Pièges : la flèche lue à l'envers, un carreau de trop. */
function genTrajet(): QVf {
  for (;;) {
    const s = { x: hasard(0, XM), y: hasard(0, YM) };
    const d1: Dir = un(["droite", "gauche"]), d2: Dir = un(["haut", "bas"]);
    const steps = melange([{ direction: d1, count: hasard(1, 4) }, { direction: d2, count: hasard(1, 3) }]);
    let e = { ...s };
    for (const st of steps) e = { x: e.x + DIR[st.direction as Dir][0] * st.count, y: e.y + DIR[st.direction as Dir][1] * st.count };
    if (e.x < 0 || e.y < 0 || e.x > XM || e.y > YM || e.x === s.x || e.y === s.y) continue;
    const faux = [{ x: 2 * s.x - e.x, y: e.y }, { x: e.x, y: 2 * s.y - e.y }, { x: e.x + Math.sign(e.x - s.x), y: e.y }, { x: e.y, y: e.x }]
      .filter((q) => q.x >= 0 && q.y >= 0 && q.x <= XM && q.y <= YM && (q.x !== e.x || q.y !== e.y));
    if (!faux.length) continue;
    const vrai = pile();
    const dit = vrai ? e : un(faux);
    return vf(un([`le trajet arrive au point ${co(dit)}.`, `en suivant les flèches, on arrive en ${co(dit)}.`]), vrai, `Méthode : on part de ${co(s)} et on suit chaque flèche, carreau par carreau.\n\nOn arrive en ${co(e)}.`, grille([], { start: { ...s, label: "Départ" }, steps }));
  }
}
/** ★2 reperage_deplacement : de A à B, combien à droite (gauche), en haut (bas) ? Pièges : un carreau de trop, le sens inversé. */
function genDeAaB(): QVf {
  for (;;) {
    const a = { x: hasard(0, XM), y: hasard(0, YM) }, b = { x: hasard(0, XM), y: hasard(0, YM) };
    const dx = b.x - a.x, dy = b.y - a.y;
    if (!dx || !dy) continue;
    const h = dx > 0 ? "à droite" : "à gauche", v = dy > 0 ? "en haut" : "en bas";
    const vrai = pile();
    const [nx, ny, hh, vv] = vrai ? [Math.abs(dx), Math.abs(dy), h, v] : un([
      [Math.abs(dx) + 1, Math.abs(dy), h, v], [Math.abs(dx), Math.abs(dy) + 1, h, v],
      [Math.abs(dx), Math.abs(dy), dx > 0 ? "à gauche" : "à droite", v], [Math.abs(dy), Math.abs(dx), h, v],
    ].filter((t) => !(t[0] === Math.abs(dx) && t[1] === Math.abs(dy) && t[2] === h)) as [number, number, string, string][]);
    return vf(`A → B : ${nx} ${hh}, ${ny} ${vv}.`, vrai, `Méthode : on compte les carreaux, pas les traits : de A à B on va ${Math.abs(dx)} ${h}, puis ${Math.abs(dy)} ${v}.`, grille([{ ...a, label: "A" }, { ...b, label: "B" }]));
  }
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("reperage", id, micro, d, hint, gen);
export const vfReperageBank: TutorBankItemV4[] = [
  g("reperage_coord", "reperage_coordonnees", 1, "D’abord on avance, puis on monte.", genCoord),
  g("reperage_placer", "reperage_placer_point", 1, "Le premier nombre : on avance ; le second : on monte.", genPlacer),
  g("reperage_trajet", "reperage_deplacement", 1, "Suis les flèches carreau par carreau.", genTrajet),
  g("reperage_de_a_a_b", "reperage_deplacement", 2, "Compte les carreaux, pas les traits.", genDeAaB),
];
