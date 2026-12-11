// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : repérage CM2 (voir vf-outils.ts).
// Le quadrillage gradué de 0 à 8 sur 0 à 6 (nœuds « (3 ; 2) », x puis y) ou les
// cases A1 → F5 (colonne en lettre, ligne en nombre). Les coordonnées ne sont
// JAMAIS écrites sur le dessin : l'élève les lit sur les axes.
// Pièges : x et y inversés, compter à partir de 1 (un de trop), le point voisin,
// colonne et ligne inversées (C2 lu B3). Correcteur : correcteurs/vf-reperage.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fabriqueVf, pileOuFace, rnd, tirer, vf, type QVf } from "./vf-outils";

type P = { x: number; y: number };
const XM = 8, YM = 6;
const dans = (p: P) => p.x >= 0 && p.y >= 0 && p.x <= XM && p.y <= YM;
const co = (p: P) => `(${p.x} ; ${p.y})`;
const meme = (a: P, b: P) => a.x === b.x && a.y === b.y;
const COUL = ["#e11d48", "#2563eb", "#16a34a"];
const LETTRES = ["A", "B", "C", "D", "E", "K", "M", "N", "R", "S", "T"];

type Dir = "droite" | "gauche" | "haut" | "bas";
const DX: Record<Dir, P> = { droite: { x: 1, y: 0 }, gauche: { x: -1, y: 0 }, haut: { x: 0, y: 1 }, bas: { x: 0, y: -1 } };

function grille(points: (P & { label: string; color?: string })[], path?: { start: P & { label: string }; steps: { direction: Dir; count: number }[] }) {
  return {
    kind: "reperage",
    grid: { rows: YM, cols: XM },
    points,
    ...(path ? { path: { ...path, showArrows: true, color: "#8b5cf6" } } : {}),
    display: { showGrid: true, showAxes: true, showCoordinates: true, showPointLabels: true, showTarget: false },
    size: { width: 380, height: 300 },
  };
}
/** Un point de la grille avec x ≠ y (pour que l'inversion soit un vrai piège). */
const unPoint = (): P => {
  for (;;) {
    const p = { x: rnd(1, XM), y: rnd(1, YM) };
    if (p.x !== p.y) return p;
  }
};
/** Les pièges sur un point : inversé, compté à partir de 1, voisins. */
const piegesDe = (p: P): P[] =>
  [{ x: p.y, y: p.x }, { x: p.x + 1, y: p.y + 1 }, { x: p.x + 1, y: p.y }, { x: p.x, y: p.y - 1 }, { x: p.x - 1, y: p.y }].filter((q) => dans(q) && !meme(q, p));

/** ★1 reperage_coordonnees : le point A est-il en (x ; y) ? */
function genCoord(): QVf {
  const p = unPoint();
  const L = tirer(LETTRES);
  const vrai = pileOuFace();
  const dit = vrai ? p : tirer(piegesDe(p));
  return vf(tirer([`Vrai ou faux : le point ${L} est en ${co(dit)}.`, `Vrai ou faux : ${L} a pour coordonnées ${co(dit)}.`]), vrai,
    `Méthode : on lit d’abord l’axe horizontal (x), puis l’axe vertical (y), en partant de 0.\n\nCalcul : ${L} est en ${co(p)}.`,
    grille([{ ...p, label: L, color: COUL[0] }]));
}

/** ★2 reperage_placer_point : trois points ; le point (x ; y) est-il L ? Piège : le point aux coordonnées inversées. */
function genPlacer(): QVf {
  for (;;) {
    const t = unPoint();
    const inv = { x: t.y, y: t.x };
    if (!dans(inv)) continue;
    const autre = unPoint();
    if (meme(autre, t) || meme(autre, inv)) continue;
    const [a, b, c] = [...LETTRES].sort(() => Math.random() - 0.5);
    const vrai = pileOuFace();
    const L = vrai ? a : tirer([b, b, c]);
    return vf(`Vrai ou faux : le point ${co(t)} est ${L}.`, vrai,
      `Méthode : on avance de ${t.x} sur l’axe horizontal, puis on monte de ${t.y}.\n\nCalcul : le point ${co(t)} est ${a}${vrai ? "" : ` ; ${b} est en ${co(inv)} (x et y inversés)`}.`,
      grille([{ ...t, label: a, color: COUL[0] }, { ...inv, label: b, color: COUL[1] }, { ...autre, label: c, color: COUL[2] }].sort(() => Math.random() - 0.5)));
  }
}

/** ★1 reperage_deplacement : le trajet violet (dessiné) arrive-t-il en (x ; y) ? */
function genTrajet(): QVf {
  for (;;) {
    const s = { x: rnd(0, XM), y: rnd(0, YM) };
    const h: Dir = tirer(["droite", "gauche"]), v: Dir = tirer(["haut", "bas"]);
    const nh = rnd(1, 4), nv = rnd(1, 3);
    const steps = pileOuFace() ? [{ direction: h, count: nh }, { direction: v, count: nv }] : [{ direction: v, count: nv }, { direction: h, count: nh }];
    const e = { x: s.x + DX[h].x * nh, y: s.y + DX[v].y * nv };
    if (!dans(e) || e.x === e.y) continue;
    const vrai = pileOuFace();
    const pieges = [{ x: e.y, y: e.x }, { x: e.x + DX[h].x, y: e.y }, { x: e.x, y: e.y + DX[v].y }, { x: s.x + DX[h].x * nh, y: s.y - DX[v].y * nv }].filter((q) => dans(q) && !meme(q, e));
    if (!pieges.length) continue;
    const dit = vrai ? e : tirer(pieges);
    return vf(tirer([`Vrai ou faux : le trajet arrive en ${co(dit)}.`, `Vrai ou faux : le trajet violet finit en ${co(dit)}.`]), vrai,
      `Méthode : on suit les flèches à partir de D, puis on lit x, puis y.\n\nCalcul : D est en ${co(s)} ; le trajet arrive en ${co(e)}.`,
      grille([], { start: { ...s, label: "D" }, steps }));
  }
}

/** ★1 reperage_quadrillage : l'objet est-il dans la case C2 ? Piège : colonne et ligne inversées. */
const NC = 6, NR = 5, COLS = "ABCDEF";
const OBJETS = ["🍎", "⭐", "🔑", "🐟", "⚽", "🌳", "🚗", "🎁", "🦋", "🏠"];
const nomCase = (c: number, r: number) => `${COLS[c]}${r}`;
function genCase(): QVf {
  for (;;) {
    const [o1, o2, o3] = [...OBJETS].sort(() => Math.random() - 0.5);
    const cs = [{ c: rnd(0, NC - 1), r: rnd(1, NR) }, { c: rnd(0, NC - 1), r: rnd(1, NR) }, { c: rnd(0, NC - 1), r: rnd(1, NR) }];
    if (new Set(cs.map((x) => nomCase(x.c, x.r))).size < 3) continue;
    const { c, r } = cs[0];
    const pieges = [[r - 1, c + 1], [c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]]
      .filter(([x, y]) => x >= 0 && x < NC && y >= 1 && y <= NR && (x !== c || y !== r))
      .map(([x, y]) => nomCase(x, y));
    const inverse = r - 1 !== c && r - 1 < NC && c + 1 <= NR ? nomCase(r - 1, c + 1) : null;
    const vrai = pileOuFace();
    const dit = vrai ? nomCase(c, r) : inverse && pileOuFace() ? inverse : tirer(pieges);
    const marques: Record<string, string> = { [nomCase(cs[0].c, cs[0].r)]: o1, [nomCase(cs[1].c, cs[1].r)]: o2, [nomCase(cs[2].c, cs[2].r)]: o3 };
    return vf(`Vrai ou faux : ${o1} est dans la case ${dit}.`, vrai,
      `Méthode : d’abord la lettre de la colonne, ensuite le nombre de la ligne.\n\nCalcul : ${o1} est dans la colonne ${COLS[c]}, ligne ${r} : case ${nomCase(c, r)}.`,
      {
        kind: "tableau_donnees",
        headers: COLS.split(""),
        coin: "",
        rows: Array.from({ length: NR }, (_, i) => ({ label: String(i + 1), values: Array.from({ length: NC }, (_, k) => marques[nomCase(k, i + 1)] ?? "") })),
        display: { compact: false },
      });
  }
}

const gab = fabriqueVf("reperage");
export const vfReperageCm2: TutorBankItemV4[] = [
  gab("reperage_coordonnees_tpl_vf_point", "reperage_coordonnees", 1, "D’abord x sur l’axe horizontal, puis y sur l’axe vertical.", genCoord),
  gab("reperage_quadrillage_tpl_vf_case", "reperage_quadrillage", 1, "La lettre de la colonne, puis le nombre de la ligne.", genCase),
  gab("reperage_deplacement_tpl_vf_trajet", "reperage_deplacement", 1, "Suis les flèches depuis D, puis lis x et y.", genTrajet),
  gab("reperage_placer_point_tpl_vf_trois_points", "reperage_placer_point", 2, "Avance de x, puis monte de y : ne les inverse pas.", genPlacer),
];
