// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, solides CM2 :
// il relit le solide dessiné (et recompte faces, sommets, arêtes dans sa
// propre table), ou PLIE le patron en faisant rouler un dé sur ses carrés
// (six faces différentes au sol = un patron de cube).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { choixVf, finVf } from "./vf-outils";

/** Le solide dessiné → [nom, faces, sommets, arêtes, faces toutes carrées, base]. */
function lire(c: any): [string, number, number, number, boolean, string] | null {
  switch (c.solide) {
    case "cube": return ["un cube", 6, 8, 12, true, ""];
    case "pave_droit": return ["un pavé droit", 6, 8, 12, false, ""];
    case "pyramide": return c.baseTriangulaire ? ["une pyramide", 4, 4, 6, false, "triangle"] : ["une pyramide", 5, 5, 8, false, "carré"];
    case "prisme": return ["un prisme", 5, 6, 9, false, "triangle"];
    case "cylindre": return ["un cylindre", NaN, NaN, NaN, false, ""];
    case "cone": return ["un cône", NaN, NaN, NaN, false, ""];
    case "boule": return ["une boule", NaN, NaN, NaN, false, ""];
  }
  return null;
}

/** Fait rouler un dé sur les carrés : la face posée au sol sur chaque carré. */
function seReplie(cases: [number, number][]): boolean {
  const cle = (r: number, k: number) => `${r},${k}`;
  const dans = new Set(cases.map(([r, k]) => cle(r, k)));
  type De = { h: number; b: number; n: number; s: number; e: number; o: number };
  const sol = new Map<string, number>();
  const file: [number, number, De][] = [[cases[0][0], cases[0][1], { h: 0, b: 1, n: 2, s: 3, e: 4, o: 5 }]];
  sol.set(cle(cases[0][0], cases[0][1]), 1);
  while (file.length) {
    const [r, k, d] = file.shift()!;
    const voisins: [number, number, De][] = [
      [r, k + 1, { b: d.e, e: d.h, h: d.o, o: d.b, n: d.n, s: d.s }],
      [r, k - 1, { b: d.o, o: d.h, h: d.e, e: d.b, n: d.n, s: d.s }],
      [r + 1, k, { b: d.s, s: d.h, h: d.n, n: d.b, e: d.e, o: d.o }],
      [r - 1, k, { b: d.n, n: d.h, h: d.s, s: d.b, e: d.e, o: d.o }],
    ];
    for (const [r2, k2, d2] of voisins) {
      if (!dans.has(cle(r2, k2)) || sol.has(cle(r2, k2))) continue;
      sol.set(cle(r2, k2), d2.b);
      file.push([r2, k2, d2]);
    }
  }
  return sol.size === 6 && new Set(sol.values()).size === 6;
}

function corrVfSolide(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c?.kind === "figure_libre" && /patron de cube|replie en cube/.test(t)) {
    const cs: [number, number][] = c.grid?.filledCells ?? [];
    if (cs.length !== 6) return [...p, "il faut six carrés"];
    vrai = seReplie(cs);
  } else if (c?.kind === "solide_3d") {
    if (c.display?.showLabels !== false || c.display?.showDimensions !== false) p.push("le dessin écrit le nom ou les cotes");
    const s = lire(c);
    if (!s) return [...p, `solide inconnu : ${c.solide}`];
    const [nom, f, so, ar, carres, base] = s;
    if ((m = t.match(/ce solide est (un cube|un pavé droit|une pyramide|un prisme|un cylindre|un cône|une boule)\.$/))) vrai = m[1] === nom;
    else if ((m = t.match(/ce solide a (\d+) (faces|sommets|arêtes)\.$/))) {
      const n = m[2] === "faces" ? f : m[2] === "sommets" ? so : ar;
      if (Number.isNaN(n)) return [...p, "on ne compte pas sur un solide courbe"];
      vrai = Number(m[1]) === n;
    } else if (/toutes ses faces sont des carrés/.test(t)) vrai = carres;
    else if ((m = t.match(/sa base est un (carré|triangle)\.$/))) vrai = base === m[1];
  }
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  solide_reconnaitre_tpl_vf_nom: corrVfSolide,
  solide_sommet_arete_face_tpl_vf_compter: corrVfSolide,
  solide_face_tpl_vf_forme: corrVfSolide,
  solide_patron_tpl_vf_cube: corrVfSolide,
};
