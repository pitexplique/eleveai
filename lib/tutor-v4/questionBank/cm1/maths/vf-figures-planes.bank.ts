// ⭐ 11/12/2026 — FIGURES PLANES CM1 : vrai ou faux courts sur le dessin codé (voir vf-outils.ts).
// La réponse se LIT sur les codages (petit carré, petits traits) : aucune mesure écrite.
// Pièges : le rectangle pris pour un carré, le losange pris pour un carré, le carré
// penché pris pour un losange, un triangle presque rectangle, la corde prise pour un
// diamètre, le rayon et le diamètre confondus. Correcteur : correcteurs/vf-figures-planes.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, pile, un, vf } from "./vf-outils";

type Nat = "carré" | "rectangle" | "losange" | "quelconque";
const QUATRE = ["A", "B", "C", "D"];
const COTES = [["AB", "BC"], ["BC", "CD"], ["CD", "DA"]];
/** Le quadrilatère dessiné et codé ; tourné de a degrés. Lettres non affichées. */
function quad(n: Nat, a = 0) {
  let pts: [number, number][];
  if (n === "carré") { const c = hasard(55, 70); pts = [[-c, c], [c, c], [c, -c], [-c, -c]]; }
  else if (n === "rectangle") { const L = hasard(85, 100), l = hasard(40, 55); pts = [[-L, l], [L, l], [L, -l], [-L, -l]]; }
  else if (n === "losange") { const d1 = hasard(90, 105), d2 = hasard(45, 60); pts = [[-d1, 0], [0, d2], [d1, 0], [0, -d2]]; }
  else for (;;) {
    // Quelconque : aucun angle presque droit.
    pts = [[-hasard(80, 100), hasard(40, 70)], [hasard(70, 95), hasard(55, 85)], [hasard(50, 80), -hasard(50, 80)], [-hasard(30, 60), -hasard(60, 85)]];
    const Q = pts.map(([x, y]) => ({ x, y }));
    if (Q.every((s, i) => ecartDroit(s, Q[(i + 3) % 4], Q[(i + 1) % 4]) > 15)) break;
  }
  const r = (a * Math.PI) / 180;
  const P = pts.map(([x, y]) => ({ x: Math.round(165 + x * Math.cos(r) - y * Math.sin(r)), y: Math.round(125 + x * Math.sin(r) + y * Math.cos(r)) }));
  const marks: any = {};
  if (n === "carré" || n === "rectangle") marks.rightAnglesAt = QUATRE;
  if (n === "carré" || n === "losange") marks.equalSides = COTES;
  return { kind: "quadrilatere", size: { width: 330, height: 250 }, points: { A: P[0], B: P[1], C: P[2], D: P[3] }, display: { showPoints: true, showLabels: false }, marks };
}
const PREUVE: Record<Nat, string> = {
  carré: "Quatre petits carrés ET quatre côtés codés égaux : c’est un carré.",
  rectangle: "Quatre angles droits, mais les côtés ne sont pas tous égaux : c’est un rectangle.",
  losange: "Quatre côtés égaux, mais aucun angle droit : c’est un losange.",
  quelconque: "Aucun angle droit, aucun côté égal : c’est un quadrilatère quelconque.",
};
/** ★1 figure_quadrilatere : 4 angles droits ? 4 côtés égaux ? lus sur les codages. */
function genCodages(): QVf {
  const n = un(["carré", "rectangle", "losange", "quelconque"] as const);
  const dit = un(["4 angles droits", "4 côtés égaux"] as const);
  const vrai = dit === "4 angles droits" ? n === "carré" || n === "rectangle" : n === "carré" || n === "losange";
  return vf(un([`ce quadrilatère a ${dit}.`, `cette figure a ${dit}.`]), vrai, `Méthode : petit carré = angle droit ; même petit trait = côtés égaux.\n\n${PREUVE[n]}`, quad(n, un([0, 0, 15, -20])));
}
/** ★1 figure_quadrilatere : est-ce un carré ? Pièges : le rectangle, le losange. */
function genCarre(): QVf {
  const n = un(["carré", "carré", "rectangle", "losange"] as const);
  return vf(un(["cette figure est un carré.", "ce quadrilatère est un carré."]), n === "carré", `Méthode : un carré a 4 angles droits ET 4 côtés égaux.\n\n${PREUVE[n]}`, quad(n, un([0, 0, 20, -15])));
}
/** ★2 figure_quadrilatere : un carré penché (posé sur une pointe) ou un losange. Piège : « penché, c'est un losange ». */
function genPenche(): QVf {
  const n = pile() ? "carré" : "losange";
  return vf(`cette figure penchée est un carré.`, n === "carré", `Méthode : on lit les codages, pas la position de la figure.\n\n${PREUVE[n]}${n === "carré" ? " Posé sur une pointe, il reste un carré." : ""}`, quad(n, n === "carré" ? 45 : un([0, 90])));
}
/** L'écart à 90° de l'angle de sommet s. */
function ecartDroit(s: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) {
  const u = { x: a.x - s.x, y: a.y - s.y }, v = { x: b.x - s.x, y: b.y - s.y };
  return Math.abs((Math.acos((u.x * v.x + u.y * v.y) / (Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y))) * 180) / Math.PI - 90);
}
/** Un triangle codé. */
function tri(n: "rectangle" | "isocèle" | "équilatéral" | "quelconque") {
  let P: { x: number; y: number }[];
  const marks: any = {};
  if (n === "rectangle") { const a = hasard(140, 190), b = hasard(90, 130); P = [{ x: 80, y: 200 }, { x: 80 + a, y: 200 }, { x: 80, y: 200 - b }]; marks.rightAngleAt = "A"; }
  else if (n === "isocèle") { let b = 0, h = 0; do { b = hasard(100, 160); h = hasard(130, 170); } while (Math.abs(Math.hypot(b / 2, h) - b) < 20); P = [{ x: 165 - b / 2, y: 210 }, { x: 165 + b / 2, y: 210 }, { x: 165, y: 210 - h }]; marks.equalSides = [["BC", "CA"]]; }
  else if (n === "équilatéral") { const c = hasard(150, 180); P = [{ x: 165 - c / 2, y: 205 }, { x: 165 + c / 2, y: 205 }, { x: 165, y: Math.round(205 - (c * Math.sqrt(3)) / 2) }]; marks.equalSides = [["AB", "BC"], ["BC", "CA"]]; }
  else {
    // Quelconque : aucun angle à moins de 15° du droit, aucun côté presque égal à un autre.
    for (;;) {
      P = [{ x: 60, y: 200 }, { x: 60 + hasard(200, 230), y: 200 }, { x: 60 + hasard(30, 80), y: 200 - hasard(90, 140) }];
      const L = [0, 1, 2].map((i) => Math.hypot(P[i].x - P[(i + 1) % 3].x, P[i].y - P[(i + 1) % 3].y));
      const ang = [0, 1, 2].map((i) => ecartDroit(P[i], P[(i + 1) % 3], P[(i + 2) % 3]));
      if (ang.every((x) => x > 15) && L.every((x, i) => L.every((y, j) => i === j || Math.abs(x - y) > 15))) break;
    }
  }
  return { kind: "triangle", size: { width: 330, height: 240 }, points: { A: P[0], B: P[1], C: P[2] }, display: { showPoints: true, showLabels: false }, marks };
}
/** ★1 figure_triangle : rectangle ? isocèle ? lu sur les codages. */
function genTriangle(): QVf {
  const n = un(["rectangle", "isocèle", "équilatéral", "quelconque"] as const);
  const dit = n === "équilatéral" ? un(["rectangle", "équilatéral"] as const) : un(["rectangle", "isocèle"] as const);
  const vrai = dit === n;
  const P: Record<string, string> = { rectangle: "un petit carré : il a un angle droit, il est rectangle.", isocèle: "deux côtés codés égaux : il est isocèle.", équilatéral: "trois côtés codés égaux : il est équilatéral.", quelconque: "aucun codage : il n’est ni rectangle ni isocèle." };
  return vf(`ce triangle est ${dit}.`, vrai, `Méthode : petit carré = angle droit ; même petit trait = côtés égaux.\n\nCe triangle a ${P[n]}`, tri(n));
}
/** ★1 figure_cercle : rayon, diamètre ou corde ? Pièges : la corde prise pour un diamètre, rayon et diamètre confondus. */
function genCercle(): QVf {
  const r = 85, cx = 165, cy = 120;
  const pt = (id: string, deg: number) => ({ id, x: Math.round(cx + r * Math.cos((deg * Math.PI) / 180)), y: Math.round(cy - r * Math.sin((deg * Math.PI) / 180)), label: id });
  const t = hasard(0, 359);
  const k = un(["rayon", "diametre", "corde"] as const);
  const A = pt("A", t);
  const B = k === "diametre" ? pt("B", t + 180) : pt("B", t + un([80, 100, 260, 280]));
  const seg = k === "rayon" ? { id: "s", kind: "rayon", from: "O", to: "A" } : { id: "s", kind: k, from: "A", to: "B" };
  const nom = k === "rayon" ? "[OA]" : "[AB]";
  const dit = un(["un rayon", "un diamètre", "une corde"]);
  const juste = { rayon: "un rayon", diametre: "un diamètre", corde: "une corde" }[k];
  const pourquoi = { rayon: "il va du centre O jusqu’au cercle : c’est un rayon", diametre: "il relie deux points du cercle en passant par le centre O : c’est un diamètre", corde: "il relie deux points du cercle sans passer par le centre : ce n’est pas un diamètre" }[k];
  return vf(`le segment ${nom} est ${dit} du cercle.`, dit === juste, `Méthode : rayon, du centre au cercle ; diamètre, d’un bord à l’autre par le centre.\n\n${nom} : ${pourquoi}.`,
    { kind: "cercle", size: { width: 330, height: 240 }, circle: { cx, cy, r }, points: [{ id: "O", x: cx, y: cy, label: "O" }, A, ...(k === "rayon" ? [] : [B])], segments: [{ ...seg, color: "#dc2626" }], display: { showLabels: true, showPoints: true, showCenter: true } });
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("figure_plane", id, micro, d, hint, gen);
export const vfFiguresPlanesBank: TutorBankItemV4[] = [
  g("fig_codages", "figure_quadrilatere", 1, "Petit carré : angle droit. Même petit trait : côtés égaux.", genCodages),
  g("fig_carre", "figure_quadrilatere", 1, "Un carré : 4 angles droits ET 4 côtés égaux.", genCarre),
  g("fig_penche", "figure_propriete", 2, "Lis les codages, pas la position.", genPenche),
  g("fig_triangle", "figure_triangle", 1, "Petit carré : angle droit. Même petit trait : côtés égaux.", genTriangle),
  g("fig_cercle", "figure_cercle", 1, "Le diamètre passe par le centre.", genCercle),
];
