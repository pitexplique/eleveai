// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : droites CM2 (voir vf-outils.ts).
// Canvas `droites` sur quadrillage (un carreau = 40 px), droites tracées de
// nœud en nœud : l'élève compte les carreaux (ou pose son équerre). AUCUN
// codage d'angle droit ni de parallèles : il donnerait la réponse.
// Pièges : « presque » parallèles (un carreau d'écart), « presque »
// perpendiculaires, deux droites qui ne se coupent pas SUR LE DESSIN mais se
// couperaient plus loin, segment / demi-droite / droite confondus.
// Correcteur : correcteurs/vf-droite.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fabriqueVf, pileOuFace, rnd, tirer, vf, type QVf } from "./vf-outils";

type Pt = { x: number; y: number };
/** Nœud (x ; y) du quadrillage 8 × 6 → pixels (y vers le haut). */
const G = (x: number, y: number): Pt => ({ x: 40 * x, y: 240 - 40 * y });
const NOMS: [string, string, string][] = [["(d)", "(e)", "(f)"], ["(a)", "(b)", "(c)"], ["(d₁)", "(d₂)", "(d₃)"], ["(x)", "(y)", "(z)"]];
const COUL = ["#2563eb", "#dc2626", "#16a34a"];

type Ligne = { id: string; type: "droite" | "segment" | "demi_droite"; from: Pt; to: Pt; label?: string; color?: string };
const figure = (lines: Ligne[], points: { x: number; y: number; label: string }[] = []) => ({
  kind: "droites",
  size: { width: 320, height: 240 },
  grid: { show: true, rows: 6, cols: 8 },
  lines,
  points,
  intersections: [],
  display: { showGrid: true, showLabels: true, showPoints: true, showIntersections: false, showRightAngleMarkers: false, showParallelMarkers: false },
});

/** Une droite passant par le nœud (x ; y), de direction (dx ; dy), coupée aux bords du quadrillage. */
function droite(id: string, x: number, y: number, dx: number, dy: number, label: string, color: string): Ligne | null {
  // On recule et on avance tant qu'on reste dans la grille : extrémités sur des nœuds.
  let a = { x, y }, b = { x, y };
  const dansG = (p: Pt) => p.x >= 0 && p.x <= 8 && p.y >= 0 && p.y <= 6;
  while (dansG({ x: a.x - dx, y: a.y - dy })) a = { x: a.x - dx, y: a.y - dy };
  while (dansG({ x: b.x + dx, y: b.y + dy })) b = { x: b.x + dx, y: b.y + dy };
  if (a.x === b.x && a.y === b.y) return null;
  if (Math.hypot(b.x - a.x, b.y - a.y) < 3) return null; // trop courte pour être lue
  return { id, type: "droite", from: G(a.x, a.y), to: G(b.x, b.y), label, color };
}
/** Directions « de carreau en carreau » lisibles au CM2. */
const DIRS: [number, number][] = [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [1, -2], [3, 1], [1, 3]];
const perp = ([a, b]: [number, number]): [number, number] => [-b, a];
const presque = ([a, b]: [number, number]): [number, number][] =>
  ([[a + 1, b], [a, b + 1], [a - 1, b], [a, b - 1]] as [number, number][]).filter(([x, y]) => (x || y) && Math.abs(x) <= 4 && Math.abs(y) <= 4 && x * b !== y * a);

/** Deux droites (d) et (e) de directions u et w, placées pour être lisibles. */
function deux(u: [number, number], w: [number, number], noms: [string, string, string], memePoint: boolean) {
  for (let k = 0; k < 200; k++) {
    const p = { x: rnd(1, 7), y: rnd(1, 5) };
    const q = memePoint ? p : { x: rnd(1, 7), y: rnd(1, 5) };
    const d = droite("d", p.x, p.y, u[0], u[1], noms[0], COUL[0]);
    const e = droite("e", q.x, q.y, w[0], w[1], noms[1], COUL[1]);
    if (!d || !e) continue;
    // Deux parallèles ne doivent pas être confondues : au moins un carreau d'écart.
    if (!memePoint && u[0] * w[1] === u[1] * w[0] && (q.x - p.x) * u[1] === (q.y - p.y) * u[0]) continue;
    return [d, e];
  }
  return null;
}

/** ★1 droite_parallele : (d) et (e) sont-elles parallèles ? Piège : presque parallèles. */
function genParallele(): QVf {
  for (;;) {
    const noms = tirer(NOMS);
    const u = tirer(DIRS);
    const vrai = pileOuFace();
    const w: [number, number] = vrai ? u : tirer(presque(u));
    const l = deux(u, w, noms, false);
    if (!l) continue;
    return vf(`Vrai ou faux : ${noms[0]} et ${noms[1]} sont parallèles.`, vrai,
      vrai ? `Méthode : on compte les carreaux : les deux droites avancent pareil, l’écart reste le même.\n\nCalcul : ${noms[0]} et ${noms[1]} ont le même « pas » sur le quadrillage.`
        : `Méthode : on compte les carreaux : l’écart entre les deux droites change, elles finiraient par se couper.\n\nCalcul : ${noms[0]} et ${noms[1]} n’ont pas le même « pas » sur le quadrillage.`,
      figure(l));
  }
}

/** ★1 droite_perpendiculaire : (d) et (e) sont-elles perpendiculaires ? Piège : presque un angle droit. */
function genPerpendiculaire(): QVf {
  for (;;) {
    const noms = tirer(NOMS);
    const u = tirer(DIRS);
    const vrai = pileOuFace();
    const v = perp(u);
    const w: [number, number] = vrai ? v : tirer(presque(v).filter(([x, y]) => x * u[0] + y * u[1] !== 0));
    const l = deux(u, w, noms, true);
    if (!l) continue;
    return vf(`Vrai ou faux : ${noms[0]} et ${noms[1]} sont perpendiculaires.`, vrai,
      `Méthode : on pose l’équerre (ou on compte les carreaux) au point où elles se coupent.\n\nCalcul : ${vrai ? "elles forment un angle droit" : "elles se coupent, mais pas en formant un angle droit"}.`,
      figure(l));
  }
}

/** ★1 droite_reconnaitre : ce tracé est-il un segment, une demi-droite, une droite ? */
const SORTE = { segment: "un segment", demi_droite: "une demi-droite", droite: "une droite" } as const;
function genReconnaitre(): QVf {
  for (;;) {
    const type = tirer(["segment", "demi_droite", "droite"] as const);
    const a = { x: rnd(1, 3), y: rnd(1, 5) };
    const [dx, dy] = tirer(DIRS.filter(([x]) => x > 0));
    const k = tirer([2, 3]);
    const b = { x: a.x + k * dx, y: a.y + k * dy };
    if (b.x > 7 || b.y < 1 || b.y > 5) continue;
    const vrai = pileOuFace();
    const dit = vrai ? type : tirer((["segment", "demi_droite", "droite"] as const).filter((x) => x !== type));
    const [A, B] = tirer([["A", "B"], ["M", "N"], ["R", "S"], ["E", "F"]]);
    return vf(`Vrai ou faux : ce tracé est ${SORTE[dit]}.`, vrai,
      `Méthode : un segment s’arrête aux deux bouts ; une demi-droite part d’un point et ne s’arrête pas de l’autre côté (une flèche) ; une droite ne s’arrête d’aucun côté.\n\nCalcul : ce tracé est ${SORTE[type]}.`,
      figure([{ id: "t", type, from: G(a.x, a.y), to: G(b.x, b.y), color: COUL[0] }], [{ ...G(a.x, a.y), label: A }, { ...G(b.x, b.y), label: B }]));
  }
}

/** ★2 droite_defi : trois droites ; la relation entre deux d'entre elles (parallèles ou perpendiculaires). */
function genTrois(): QVf {
  for (;;) {
    const noms = tirer(NOMS);
    const u = tirer(DIRS);
    // (d) et (f) parallèles, (e) perpendiculaire aux deux : le piège « (d) et (e) parallèles ».
    const v = perp(u);
    const p = { x: rnd(1, 7), y: rnd(1, 5) };
    const q = { x: rnd(1, 7), y: rnd(1, 5) };
    if ((q.x - p.x) * u[1] === (q.y - p.y) * u[0]) continue;
    const r = { x: rnd(1, 7), y: rnd(1, 5) };
    const d = droite("d", p.x, p.y, u[0], u[1], noms[0], COUL[0]);
    const f = droite("f", q.x, q.y, u[0], u[1], noms[2], COUL[2]);
    const e = droite("e", r.x, r.y, v[0], v[1], noms[1], COUL[1]);
    if (!d || !e || !f) continue;
    const paire = tirer([[0, 2], [0, 1], [1, 2]] as const);
    const rel = tirer(["parallèles", "perpendiculaires"] as const);
    const juste = paire[0] === 0 && paire[1] === 2 ? "parallèles" : "perpendiculaires";
    return vf(`Vrai ou faux : ${noms[paire[0]]} et ${noms[paire[1]]} sont ${rel}.`, rel === juste,
      `Méthode : on compte les carreaux pour chaque droite.\n\nCalcul : ${noms[0]} et ${noms[2]} sont parallèles ; ${noms[1]} est perpendiculaire aux deux.`,
      figure([d, e, f]));
  }
}

const gab = fabriqueVf("droite");
export const vfDroiteCm2: TutorBankItemV4[] = [
  gab("droite_parallele_tpl_vf_quadrillage", "droite_parallele", 1, "Compte les carreaux : l’écart reste-t-il le même ?", genParallele),
  gab("droite_perpendiculaire_tpl_vf_quadrillage", "droite_perpendiculaire", 1, "Pose ton équerre là où elles se coupent.", genPerpendiculaire),
  gab("droite_reconnaitre_tpl_vf_trace", "droite_reconnaitre", 1, "Regarde les bouts : s’arrête-t-il ? une flèche ?", genReconnaitre),
  gab("droite_defi_tpl_vf_trois_droites", "droite_defi", 2, "Compare les droites deux par deux.", genTrois),
];
