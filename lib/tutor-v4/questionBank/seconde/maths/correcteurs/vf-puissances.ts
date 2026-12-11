// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « puissances »
// (seconde) : on relit le point A de la droite graduée, le quadrillage, ou la
// part bleue du carré coupé en deux (aire calculée), et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg } from "./vf-outils";

function corrVfPuScientifique(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "number_line") return ["il faut la droite graduée"];
  const A = (cv.points ?? []).find((p: any) => p.label === "A");
  if (!A) return ["il faut le point A"];
  const p: string[] = [];
  if (A.below || (cv.valeursEcrites ?? [A.value]).includes(A.value)) p.push("le dessin écrit l'abscisse de A");
  if (Math.abs(A.value / cv.step - Math.round(A.value / cv.step)) > 1e-9) p.push("A n'est pas sur une graduation");
  const m = q.text.match(/^Vrai ou faux : \$A\$ a pour abscisse \$(\d+) \\times 10\^\{(\d+)\}\$\.$/);
  if (!m) return conclure(q, null, p);
  return conclure(q, eg(Number(m[1]) * 10 ** Number(m[2]), A.value), p);
}

const aire = (pts: { x: number; y: number }[]) => Math.abs(pts.reduce((s, p, i) => s + p.x * pts[(i + 1) % pts.length].y - pts[(i + 1) % pts.length].x * p.y, 0)) / 2;

function corrVfPuCarreaux(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "construction" || cv.polygones?.length !== 1) return ["il faut le carré quadrillé"];
  const P = new Map<string, any>(cv.points.map((p: any) => [p.id, p]));
  const sq = cv.polygones[0].sommets.map((id: string) => P.get(id));
  const xs = sq.map((p: any) => p.x), ys = sq.map((p: any) => p.y);
  const c = Math.max(...xs) - Math.min(...xs);
  const p: string[] = [];
  if (c !== Math.max(...ys) - Math.min(...ys) || !Number.isInteger(c)) p.push("ce n'est pas un carré de côté entier");
  if ((cv.segments ?? []).length !== 2 * (c - 1)) p.push("le quadrillage n'est pas complet");
  const m = q.text.match(/^Vrai ou faux : le carré compte \$(\d+)\^\{(\d+)\}\$ carreaux\.$/);
  if (!m) return conclure(q, null, p);
  return conclure(q, Number(m[1]) ** Number(m[2]) === c * c, p);
}

function corrVfPuMoities(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "construction" || cv.polygones?.length !== 2) return ["il faut le carré et sa part bleue"];
  const P = new Map<string, any>(cv.points.map((p: any) => [p.id, p]));
  const [tout, bleu] = cv.polygones.map((g: any) => aire(g.sommets.map((id: string) => P.get(id))));
  const m = q.text.match(/^Vrai ou faux : la part bleue vaut \$(-?)2\^\{(-?\d+)\}\$ du carré\.$/);
  if (!m) return conclure(q, null);
  const v = (m[1] ? -1 : 1) * 2 ** Number(m[2]);
  return conclure(q, eg(v, bleu / tout));
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_puiss_tpl_vf_scientifique: corrVfPuScientifique,
  seconde_puiss_tpl_vf_carreaux: corrVfPuCarreaux,
  seconde_puiss_tpl_vf_moities: corrVfPuMoities,
};
