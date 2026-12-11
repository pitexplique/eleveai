// Correcteur des vrai ou faux sur le quadrillage, repérage CM1 (11/12/2026) : relit points et trajet.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

const D: Record<string, [number, number]> = { droite: [1, 0], gauche: [-1, 0], haut: [0, 1], bas: [0, -1] };
function corrVfReperage(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "reperage") return ["il faut un quadrillage de repérage"];
  const p = choixVraiFaux(q);
  const pts: any[] = c.points ?? [];
  const lab = (l: string) => pts.find((x) => x.label === l);
  const dans = (x: any) => x.x >= 0 && x.y >= 0 && x.x <= c.grid.cols && x.y <= c.grid.rows;
  if (!pts.every(dans)) p.push("point hors du quadrillage");
  if (new Set(pts.map((x) => `${x.x},${x.y}`)).size !== pts.length) p.push("deux points au même endroit");
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/(?:le point ([A-Z]) a pour coordonnées|les coordonnées de ([A-Z]) sont) \((\d+) ; (\d+)\)\.$/))) {
    const P = lab(m[1] ?? m[2]);
    if (!P) return [...p, "point absent"];
    vrai = P.x === Number(m[3]) && P.y === Number(m[4]);
  } else if ((m = t.match(/le point de coordonnées \((\d+) ; (\d+)\) est ([A-Z])\.$/))) {
    const P = lab(m[3]);
    if (!P) return [...p, "point absent"];
    vrai = P.x === Number(m[1]) && P.y === Number(m[2]);
  } else if ((m = t.match(/(?:le trajet arrive au point|en suivant les flèches, on arrive en) \((\d+) ; (\d+)\)\.$/))) {
    if (!c.path) return [...p, "il faut un trajet"];
    let x = c.path.start.x, y = c.path.start.y;
    for (const s of c.path.steps) { x += D[s.direction][0] * s.count; y += D[s.direction][1] * s.count; if (!dans({ x, y })) p.push("trajet hors du quadrillage"); }
    vrai = x === Number(m[1]) && y === Number(m[2]);
  } else if ((m = t.match(/A → B : (\d+) (à droite|à gauche), (\d+) (en haut|en bas)\.$/))) {
    const A = lab("A"), B = lab("B");
    if (!A || !B) return [...p, "il faut A et B"];
    const dx = B.x - A.x, dy = B.y - A.y;
    vrai = Number(m[1]) === Math.abs(dx) && (dx > 0) === (m[2] === "à droite") && Number(m[3]) === Math.abs(dy) && (dy > 0) === (m[4] === "en haut") && dx !== 0 && dy !== 0;
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_reperage_coord: corrVfReperage, cm1_vf_reperage_placer: corrVfReperage, cm1_vf_reperage_trajet: corrVfReperage, cm1_vf_reperage_de_a_a_b: corrVfReperage,
};
