// Correcteur des vrai ou faux sur le dessin, solides CM1 (11/12/2026) : relit le solide
// dessiné, et PLIE le patron en faisant rouler un cube carré par carré.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

const NOM: Record<string, string[]> = { cube: ["un cube"], pave_droit: ["un pavé droit"], prisme: ["un prisme droit"], pyramide: ["une pyramide"], cylindre: ["un cylindre"], cone: ["un cône"], boule: ["une boule"] };
const COMPTE: Record<string, { faces: number; sommets: number; arêtes: number }> = {
  cube: { faces: 6, sommets: 8, arêtes: 12 }, pave_droit: { faces: 6, sommets: 8, arêtes: 12 }, prisme: { faces: 5, sommets: 6, arêtes: 9 },
  pyramide: { faces: 5, sommets: 5, arêtes: 8 }, pyramideT: { faces: 4, sommets: 4, arêtes: 6 },
};
/** Fait rouler un cube sur les carrés : patron si les six carrés reçoivent six faces différentes. */
export function plie(cells: [number, number][]): boolean {
  if (cells.length !== 6) return false;
  const s = new Set(cells.map((c) => c.join(",")));
  type V = [number, number, number];
  const ROUL: Record<string, (v: V) => V> = { "0,1": ([x, y, z]) => [z, y, -x], "0,-1": ([x, y, z]) => [-z, y, x], "-1,0": ([x, y, z]) => [x, z, -y], "1,0": ([x, y, z]) => [x, -z, y] };
  const faces: V[] = [[0, 0, -1], [0, 0, 1], [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0]];
  const vu = new Map<string, V[]>([[cells[0].join(","), faces]]);
  const file = [cells[0]];
  const posees: number[] = [];
  while (file.length) {
    const [r, c] = file.shift()!;
    const o = vu.get(`${r},${c}`)!;
    posees.push(o.findIndex(([x, y, z]) => x === 0 && y === 0 && z === -1));
    for (const [dr, dc] of [[0, 1], [0, -1], [-1, 0], [1, 0]]) {
      const k = `${r + dr},${c + dc}`;
      if (!s.has(k) || vu.has(k)) continue;
      vu.set(k, o.map(ROUL[`${dr},${dc}`]));
      file.push([r + dr, c + dc]);
    }
  }
  return vu.size === 6 && new Set(posees).size === 6;
}
function corrVfSolide(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVraiFaux(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (/(?:ce dessin est un patron de cube|en pliant, on obtient un cube)\.$/.test(t)) {
    if (c?.kind !== "figure_libre") return ["il faut six carrés sur quadrillage"];
    if (c.display?.showPerimeter) p.push("le contour est compté");
    vrai = plie(c.grid.filledCells);
  } else {
    if (c?.kind !== "solide_3d") return ["il faut un solide"];
    if (c.display?.showLabels || c.display?.showDimensions) p.push("le dessin écrit le nom ou les mesures");
    if ((m = t.match(/ce solide est (un cube|un pavé droit|un prisme droit|une pyramide|un cylindre|un cône|une boule)\.$/))) vrai = NOM[c.solide]?.includes(m[1]) ?? null;
    else if ((m = t.match(/ce solide a (\d+) (faces|sommets|arêtes)\.$/))) {
      const k = COMPTE[c.solide === "pyramide" && c.baseTriangulaire ? "pyramideT" : c.solide];
      if (!k) return [...p, "solide sans faces planes à compter"];
      vrai = k[m[2] as "faces"] === Number(m[1]);
    }
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = { cm1_vf_solide_nom: corrVfSolide, cm1_vf_solide_compter: corrVfSolide, cm1_vf_solide_patron: corrVfSolide };
