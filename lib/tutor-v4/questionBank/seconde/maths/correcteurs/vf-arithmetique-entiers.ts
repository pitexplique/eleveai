// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « multiples,
// diviseurs » (seconde) : on compte nous-mêmes les points, les carreaux du
// rectangle quadrillé, les parts bleues de la bande, et on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure } from "./vf-outils";

function corrVfArMultiple(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "construction" || !cv.cercles?.length) return ["il faut les points"];
  const n = cv.cercles.length;
  const m = q.text.match(/^Vrai ou faux : le nombre de points est un multiple de \$(\d+)\$\.$/);
  if (!m) return conclure(q, null);
  const k = Number(m[1]);
  const p: string[] = [];
  // Rangées de k : chaque rangée pleine sauf peut-être la dernière.
  const parRangee = new Map<number, number>();
  for (const pt of cv.points) parRangee.set(pt.y, (parRangee.get(pt.y) ?? 0) + 1);
  const rangees = [...parRangee.entries()].sort((a, b) => b[0] - a[0]).map((e) => e[1]);
  if (rangees.slice(0, -1).some((x) => x !== k) || rangees[rangees.length - 1] > k) p.push(`les points ne sont pas rangés par ${k}`);
  return conclure(q, n % k === 0, p);
}

function corrVfArDiviseur(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "construction" || cv.polygones?.length !== 1) return ["il faut le rectangle quadrillé"];
  const P = new Map<string, any>(cv.points.map((p: any) => [p.id, p]));
  const s = cv.polygones[0].sommets.map((id: string) => P.get(id));
  const c = Math.max(...s.map((p: any) => p.x)) - Math.min(...s.map((p: any) => p.x));
  const r = Math.max(...s.map((p: any) => p.y)) - Math.min(...s.map((p: any) => p.y));
  const p: string[] = [];
  if ((cv.segments ?? []).length !== r - 1 + c - 1) p.push("le quadrillage n'est pas complet");
  const m = q.text.match(/^Vrai ou faux : \$(\d+)\$ est un diviseur du nombre de carreaux\.$/);
  if (!m) return conclure(q, null, p);
  return conclure(q, (r * c) % Number(m[1]) === 0, p);
}

function corrVfArFraction(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "construction" || !cv.polygones?.length) return ["il faut la bande partagée"];
  const P = new Map<string, any>(cv.points.map((p: any) => [p.id, p]));
  const largeurs = cv.polygones.map((g: any) => {
    const xs = g.sommets.map((id: string) => P.get(id).x);
    return Math.max(...xs) - Math.min(...xs);
  });
  const p: string[] = [];
  if (largeurs.some((l: number) => l !== largeurs[0])) p.push("les parts ne sont pas égales");
  const total = cv.polygones.length;
  const bleues = cv.polygones.filter((g: any) => g.fond !== "#ffffff").length;
  const m = q.text.match(/^Vrai ou faux : la part bleue vaut \$\\dfrac\{(\d+)\}\{(\d+)\}\$\.$/);
  if (!m) return conclure(q, null, p);
  const [a, b] = [Number(m[1]), Number(m[2])];
  const pg = (x: number, y: number): number => (y ? pg(y, x % y) : x);
  if (pg(a, b) !== 1) p.push("la fraction de la phrase doit être irréductible");
  return conclure(q, a * total === b * bleues, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_arith_tpl_vf_multiple: corrVfArMultiple,
  seconde_arith_tpl_vf_diviseur: corrVfArDiviseur,
  seconde_arith_tpl_vf_fraction: corrVfArFraction,
};
