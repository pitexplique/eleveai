// Correcteur des vrai ou faux sur le quadrillage, symétrie CM1 (11/12/2026) : replie la figure sur l'axe.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

type Pt = { x: number; y: number };
function reflet(p: Pt, a: any): Pt {
  if (a.type === "vertical") return { x: 2 * a.x - p.x, y: p.y };
  if (a.type === "horizontal") return { x: p.x, y: 2 * a.y - p.y };
  const dx = a.to.x - a.from.x, dy = a.to.y - a.from.y, n = dx * dx + dy * dy;
  const t = ((p.x - a.from.x) * dx + (p.y - a.from.y) * dy) / n;
  const hx = a.from.x + t * dx, hy = a.from.y + t * dy;
  return { x: 2 * hx - p.x, y: 2 * hy - p.y };
}
const ens = (l: Pt[]) => l.map((p) => `${Math.round(p.x * 1000) / 1000},${Math.round(p.y * 1000) / 1000}`).sort().join(" ");
function corrVfSymetrie(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "transformation" || c.transformation !== "symetrie_axiale" || !c.axis) return ["il faut une figure et un axe"];
  const p = choixVraiFaux(q);
  if (c.display?.showLabels || c.display?.showTransformationInfo) p.push("le dessin écrit des repères");
  const src: Pt[] = c.source.points;
  const t = q.text;
  let vrai: boolean | null = null;
  if (/(?:la figure rouge est la symétrique de la bleue|le rouge est le symétrique du bleu)\.$/.test(t)) {
    if (!c.image) return [...p, "il faut la figure rouge"];
    const img: Pt[] = c.image.points;
    if ([...src, ...img].some((q) => q.x < 0 || q.y < 0 || q.x > c.grid.cols || q.y > c.grid.rows)) p.push("figure hors du quadrillage");
    if (ens(src) === ens(src.map((x) => reflet(x, c.axis)))) p.push("figure bleue elle-même symétrique");
    vrai = ens(img) === ens(src.map((x) => reflet(x, c.axis)));
  } else if (/(?:la droite verte est un axe de symétrie|en pliant sur la droite, tout se superpose)\.$/.test(t)) {
    if (c.image) p.push("une seule figure attendue");
    if (c.axis.label) p.push("la droite est étiquetée « axe »");
    vrai = ens(src) === ens(src.map((x) => reflet(x, c.axis)));
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = { cm1_vf_sym_image: corrVfSymetrie, cm1_vf_sym_image_loin: corrVfSymetrie, cm1_vf_sym_axe: corrVfSymetrie };
