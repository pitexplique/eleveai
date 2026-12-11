// ⭐ 11/12/2026 — DROITES CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges : deux droites presque parallèles (elles se coupent plus loin), un angle
// presque droit, un segment appelé droite. Aucun codage (petit carré, marques de
// parallèles) sur le dessin. Correcteur : correcteurs/vf-droites.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, melange, pile, un, vf } from "./vf-outils";

type L = { id: string; type: "droite" | "segment"; from: { x: number; y: number }; to: { x: number; y: number }; label?: string; color?: string };
const W = 340, H = 240;
const COUL = ["#2563eb", "#16a34a", "#dc2626"];
/** Une droite passant par (cx, cy), de direction deg (degrés). */
function ligne(id: string, label: string, cx: number, cy: number, deg: number, color: string, decal = 0): L {
  const r = (deg * Math.PI) / 180, ux = Math.cos(r), uy = -Math.sin(r);
  // Le nom se pose au milieu de [from, to] : decal l'éloigne du croisement.
  return { id, type: "droite", from: { x: cx + (decal - 70) * ux, y: cy + (decal - 70) * uy }, to: { x: cx + (decal + 70) * ux, y: cy + (decal + 70) * uy }, label, color };
}
const fig = (lines: L[], points: { x: number; y: number; label: string }[] = []) => ({
  kind: "droites", size: { width: W, height: H }, grid: { show: false, rows: 6, cols: 8 }, lines, points, intersections: [],
  markers: { rightAngles: [], parallels: [] },
  display: { showGrid: false, showLabels: true, showPoints: true, showIntersections: false, showRightAngleMarkers: false, showParallelMarkers: false },
});
const N = ["(d)", "(e)", "(f)"];

/** ★1 droite_parallele : parallèles ou presque. Piège : elles se coupent hors du dessin. */
function genParallele(): QVf {
  const t = hasard(-40, 40), par = pile();
  const t2 = par ? t : t + un([-1, 1]) * hasard(12, 20);
  const nx = -Math.sin((t * Math.PI) / 180), ny = -Math.cos((t * Math.PI) / 180), e = hasard(30, 40);
  const lines = [ligne("d", N[0], W / 2 + nx * e, H / 2 + ny * e, t, COUL[0]), ligne("e", N[1], W / 2 - nx * e, H / 2 - ny * e, t2, COUL[1])];
  return vf(un(["les droites (d) et (e) sont parallèles.", "(d) et (e) ne se coupent jamais."]), par, par ? "Méthode : on mesure l’écart entre les deux droites à deux endroits.\n\nL’écart reste le même : elles sont parallèles, elles ne se coupent jamais." : "Méthode : on mesure l’écart entre les deux droites à deux endroits.\n\nL’écart change : si on les prolonge, elles se coupent. Elles ne sont pas parallèles.", fig(lines));
}
/** ★1 droite_perpendiculaire : un angle droit ou presque, sans petit carré. */
function genPerp(): QVf {
  const t = hasard(-30, 30), perp = pile();
  const a = perp ? 90 : un([60, 65, 70, 110, 115, 120]);
  const lines = melange([ligne("d", N[0], W / 2, H / 2, t, COUL[0], 75), ligne("e", N[1], W / 2, H / 2, t + a, COUL[1], 60)]);
  return vf(un(["les droites (d) et (e) sont perpendiculaires.", "(d) et (e) forment un angle droit."]), perp, `Méthode : on pose le coin de l’équerre là où les droites se coupent.\n\n${perp ? "Il colle aux deux droites : elles sont perpendiculaires." : "Il ne colle pas : l’angle n’est pas droit, elles ne sont pas perpendiculaires."}`, fig(lines));
}
/** ★1 droite_reconnaitre : droite (sans fin) ou segment (deux bouts). Piège : le segment appelé droite. */
function genNature(): QVf {
  const t = hasard(-35, 35), estDroite = pile();
  const l = ligne("d", "", W / 2, H / 2, t, COUL[0]);
  const lines: L[] = [{ ...l, type: estDroite ? "droite" : "segment" }];
  const pts = estDroite ? [] : [{ ...l.from, label: "A" }, { ...l.to, label: "B" }];
  const dit = pile() ? "une droite" : "un segment";
  const vrai = (dit === "une droite") === estDroite;
  return vf(`ce trait bleu est ${dit}.`, vrai, `Méthode : un segment a deux bouts ; une droite n’a pas de bout, elle continue des deux côtés.\n\nIci c’est ${estDroite ? "une droite (flèches : elle continue)" : "un segment : il s’arrête en A et en B"}.`, fig(lines, pts));
}
/** ★2 droite_parallele / perpendiculaire : trois droites, une paire parallèle, une perpendiculaire. */
function genTrois(): QVf {
  const t = hasard(-25, 25);
  const r = (t * Math.PI) / 180, nx = -Math.sin(r), ny = -Math.cos(r);
  const [a, b, c] = melange(["d", "e", "f"]);
  const lines = [ligne(a, `(${a})`, W / 2 - 40 + nx * 45, H / 2 + ny * 45, t, COUL[0]), ligne(b, `(${b})`, W / 2 - 40 - nx * 45, H / 2 - ny * 45, t, COUL[1]), ligne(c, `(${c})`, W / 2 + 60, H / 2, t + 90, COUL[2])]
    .sort((x, y) => x.id.localeCompare(y.id));
  const [x, y] = melange(["d", "e", "f"]).slice(0, 2).sort();
  const par = [x, y].includes(a) && [x, y].includes(b);
  const mot = pile() ? "parallèles" : "perpendiculaires";
  const vrai = mot === "parallèles" ? par : !par;
  return vf(`les droites (${x}) et (${y}) sont ${mot}.`, vrai, `Méthode : écart constant → parallèles ; angle droit à l’équerre → perpendiculaires.\n\n(${a}) et (${b}) sont parallèles ; (${c}) est perpendiculaire aux deux.`, fig(lines));
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("droite", id, micro, d, hint, gen);
export const vfDroitesBank: TutorBankItemV4[] = [
  g("droite_parallele", "droite_parallele", 1, "Mesure l’écart à deux endroits.", genParallele),
  g("droite_perp", "droite_perpendiculaire", 1, "Pose le coin de l’équerre au croisement.", genPerp),
  g("droite_nature", "droite_reconnaitre", 1, "Un segment a deux bouts, une droite n’en a pas.", genNature),
  g("droite_trois", "droite_perpendiculaire", 2, "Écart constant : parallèles. Angle droit : perpendiculaires.", genTrois),
];
