// ⭐ 11/12/2026 — SOLIDES CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges (ceux de solides-outils.ts) : cube et pavé, cylindre et cône, prisme et
// pyramide confondus ; ne compter que les faces VISIBLES (3 pour un cube), oublier
// la base ou la pointe d'une pyramide, arête et sommet confondus ; un assemblage de
// six carrés qui ne se referme pas. Dessins SANS étiquette. Correcteur : correcteurs/vf-solides.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, pile, piege, polyomino, un, vf } from "./vf-outils";

type Cle = "cube" | "pave" | "prisme" | "pyrC" | "pyrT" | "cyl" | "cone" | "boule";
const UN: Record<Cle, string> = { cube: "un cube", pave: "un pavé droit", prisme: "un prisme droit", pyrC: "une pyramide", pyrT: "une pyramide", cyl: "un cylindre", cone: "un cône", boule: "une boule" };
const VOISIN: Record<Cle, Cle[]> = { cube: ["pave"], pave: ["cube", "prisme"], prisme: ["pyrT", "pave"], pyrC: ["prisme", "cone"], pyrT: ["prisme"], cyl: ["cone", "prisme"], cone: ["cyl", "pyrC"], boule: ["cyl"] };
const dessin = (c: Cle) => ({
  kind: "solide_3d", solide: c === "pave" ? "pave_droit" : c === "pyrC" || c === "pyrT" ? "pyramide" : c === "cyl" ? "cylindre" : c,
  ...(c === "pyrT" ? { baseTriangulaire: true } : {}), highlight: { base: false, hauteur: false },
  display: { showLabels: false, showDimensions: false, showFormulaHint: false },
});
/** ★1 solide_reconnaitre : le nom du solide. Pièges : son voisin (cube/pavé, cylindre/cône, prisme/pyramide). */
function genNom(): QVf {
  const c = un(["cube", "pave", "prisme", "pyrC", "pyrT", "cyl", "cone", "boule"] as const);
  const vrai = pile();
  const dit = vrai ? UN[c] : UN[un(VOISIN[c])];
  return vf(`ce solide est ${dit}.`, vrai, `Méthode : on regarde ses faces : planes ou courbes, carrées, rectangulaires ou en triangle.\n\nC’est ${UN[c]}.`, dessin(c));
}
type Poly = "cube" | "pave" | "prisme" | "pyrC" | "pyrT";
const N: Record<Poly, { faces: number; sommets: number; arêtes: number }> = {
  cube: { faces: 6, sommets: 8, arêtes: 12 }, pave: { faces: 6, sommets: 8, arêtes: 12 }, prisme: { faces: 5, sommets: 6, arêtes: 9 },
  pyrC: { faces: 5, sommets: 5, arêtes: 8 }, pyrT: { faces: 4, sommets: 4, arêtes: 6 },
};
const PIEGES: Record<Poly, Record<"faces" | "sommets" | "arêtes", number[]>> = {
  cube: { faces: [3, 4, 8], sommets: [4, 6, 12], arêtes: [8, 9, 6] }, pave: { faces: [3, 4, 8], sommets: [4, 6, 12], arêtes: [8, 9, 6] },
  prisme: { faces: [3, 2, 6], sommets: [3, 5, 9], arêtes: [6, 5, 8] }, pyrC: { faces: [4, 8, 6], sommets: [4, 8, 1], arêtes: [4, 5, 12] },
  pyrT: { faces: [3, 6], sommets: [3, 6, 1], arêtes: [3, 4, 8] },
};
/** ★1 solide_sommet_arete_face : faces, sommets, arêtes. Pièges : faces visibles, la base ou la pointe oubliée, arête ↔ sommet. */
function genCompter(): QVf {
  const c = un(["cube", "pave", "prisme", "pyrC", "pyrT"] as const);
  const quoi = un(["faces", "sommets", "arêtes"] as const);
  const n = N[c][quoi];
  const vrai = pile();
  const dit = vrai ? n : piege(n, PIEGES[c][quoi]);
  const QUOI = { faces: "les faces cachées comptent aussi (dessous, derrière)", sommets: "un sommet est un coin, une pointe", arêtes: "une arête est un bord où deux faces se touchent" };
  return vf(`ce solide a ${dit} ${quoi}.`, vrai, `Méthode : ${QUOI[quoi]}.\n\n${UN[c][0].toUpperCase() + UN[c].slice(1)}${c === "pyrC" ? " à base carrée" : c === "pyrT" ? " à base triangulaire" : ""} a ${n} ${quoi}.`, dessin(c));
}
type Case = [number, number];
/** Les 11 patrons du cube, à une rotation ou un retournement près. */
const PATRONS: Case[][] = [
  ...[0, 1, 2, 3].flatMap((a) => [0, 1, 2, 3].map((b) => [[0, a], [1, 0], [1, 1], [1, 2], [1, 3], [2, b]] as Case[])),
  ...[1, 2, 3].map((k) => [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3], [2, k]] as Case[]),
  [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]],
  [[0, 0], [0, 1], [0, 2], [1, 2], [1, 3], [1, 4]],
];
const normer = (cs: Case[]): Case[] => { const r0 = Math.min(...cs.map((c) => c[0])), c0 = Math.min(...cs.map((c) => c[1])); return cs.map(([r, c]) => [r - r0, c - c0] as Case).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const cle = (cs: Case[]) => normer(cs).map((c) => c.join(",")).join(";");
const formes = (cs: Case[]) => [0, 1, 2, 3].flatMap((k) => { let t = cs; for (let i = 0; i < k; i++) t = t.map(([r, c]) => [c, -r] as Case); return [t, t.map(([r, c]) => [r, -c] as Case)]; });
const VALIDES = new Set(PATRONS.flatMap((p) => formes(p).map(cle)));
const surQuadrillage = (cs: Case[]) => {
  const n = normer(cs);
  return { kind: "figure_libre", grid: { rows: Math.max(...n.map((c) => c[0])) + 3, cols: Math.max(...n.map((c) => c[1])) + 3, filledCells: n.map(([r, c]) => [r + 1, c + 1]) }, display: { showGrid: true, showFilled: true, showPerimeter: false } };
};
/** ★2 solide_patron : six carrés, est-ce un patron de cube ? Pièges : 2 × 3, deux carrés du même côté, cinq en ligne. */
function genPatron(): QVf {
  const vrai = pile();
  let cs: Case[];
  if (vrai) cs = normer(un(formes(un(PATRONS))));
  else for (;;) { cs = normer(polyomino(6)); const H = Math.max(...cs.map((c) => c[0])), W = Math.max(...cs.map((c) => c[1])); if (Math.max(H, W) <= 4 && !VALIDES.has(cle(cs))) break; }
  return vf(un(["ce dessin est un patron de cube.", "en pliant, on obtient un cube."]), vrai, `Méthode : on imagine qu’on plie : chaque carré doit devenir une face différente, sans deux carrés l’un sur l’autre.\n\n${vrai ? "Les six carrés ferment le cube." : "Deux carrés tombent sur la même face : il reste un trou."}`, surQuadrillage(cs));
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("solide", id, micro, d, hint, gen);
export const vfSolidesBank: TutorBankItemV4[] = [
  g("solide_nom", "solide_reconnaitre", 1, "Regarde ses faces : planes ou courbes ? Quelle forme ?", genNom),
  g("solide_compter", "solide_sommet_arete_face", 1, "Compte aussi ce qui est caché.", genCompter),
  g("solide_patron", "solide_patron", 2, "Plie dans ta tête : six faces différentes.", genPatron),
];
