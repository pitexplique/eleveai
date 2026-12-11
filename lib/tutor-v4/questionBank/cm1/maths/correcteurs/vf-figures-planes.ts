// Correcteur des vrai ou faux sur le dessin codé, figures planes CM1 (11/12/2026) :
// relit les codages ET vérifie qu'ils disent vrai sur la figure (angles, longueurs).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

type P = { x: number; y: number };
const d = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);
const droit = (s: P, a: P, b: P) => { const u = { x: a.x - s.x, y: a.y - s.y }, v = { x: b.x - s.x, y: b.y - s.y }; return Math.abs(((Math.acos((u.x * v.x + u.y * v.y) / (Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y))) * 180) / Math.PI) - 90); };
function corrVfQuad(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "quadrilatere") return ["il faut un quadrilatère"];
  const p = choixVraiFaux(q);
  const { A, B, C, D } = c.points;
  const S = [A, B, C, D];
  const angles = S.map((s, i) => droit(s, S[(i + 3) % 4], S[(i + 1) % 4]));
  const cotes = S.map((s, i) => d(s, S[(i + 1) % 4]));
  const tousDroits = angles.every((x) => x < 1.5), tousEgaux = Math.max(...cotes) - Math.min(...cotes) < 3;
  const codeDroits = (c.marks?.rightAnglesAt ?? []).length === 4, codeEgaux = (c.marks?.equalSides ?? []).length === 3;
  if (codeDroits !== tousDroits) p.push("le codage des angles ment");
  if (codeEgaux !== tousEgaux) p.push("le codage des côtés ment");
  if (!tousDroits && angles.some((x) => x < 12)) p.push("un angle presque droit non codé");
  if (!tousEgaux && Math.max(...cotes) / Math.min(...cotes) < 1.25 && !codeEgaux && tousDroits) p.push("rectangle trop proche d’un carré");
  if (c.display?.showLabels || c.sideLabels || c.angleLabels) p.push("le dessin écrit des mesures ou des noms");
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/(?:ce quadrilatère|cette figure) a 4 (angles droits|côtés égaux)\.$/))) vrai = m[1] === "angles droits" ? codeDroits : codeEgaux;
  else if (/(?:cette figure|ce quadrilatère|cette figure penchée) est un carré\.$/.test(t)) vrai = codeDroits && codeEgaux;
  return verdictVraiFaux(q, vrai, p);
}
function corrVfTriangle(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "triangle") return ["il faut un triangle"];
  const p = choixVraiFaux(q);
  const { A, B, C } = c.points;
  const S = [A, B, C];
  const angles = S.map((s, i) => droit(s, S[(i + 2) % 3], S[(i + 1) % 3]));
  const L = [d(A, B), d(B, C), d(C, A)];
  const nEgaux = L.filter((x, i) => L.some((y, j) => i !== j && Math.abs(x - y) < 3)).length;
  const codeDroit = !!c.marks?.rightAngleAt, eq = (c.marks?.equalSides ?? []).length;
  if (codeDroit !== angles.some((x) => x < 1)) p.push("le codage de l’angle droit ment");
  if (!codeDroit && angles.some((x) => x < 12)) p.push("un angle presque droit non codé");
  const codeEgaux = eq === 0 ? 0 : eq === 1 ? 2 : 3;
  if (codeEgaux !== nEgaux) p.push(`le codage des côtés ment (${codeEgaux} codés, ${nEgaux} égaux)`);
  if (c.display?.showLabels || c.sideLabels || c.angleLabels) p.push("le dessin écrit des mesures ou des noms");
  const m = q.text.match(/ce triangle est (rectangle|isocèle|équilatéral)\.$/);
  let vrai: boolean | null = null;
  if (m) {
    if (m[1] === "isocèle" && codeEgaux === 3) p.push("isocèle demandé sur un équilatéral (inclusion)");
    vrai = m[1] === "rectangle" ? codeDroit : m[1] === "isocèle" ? codeEgaux === 2 : codeEgaux === 3;
  }
  return verdictVraiFaux(q, vrai, p);
}
function corrVfCercle(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "cercle" || !c.circle) return ["il faut un cercle"];
  const p = choixVraiFaux(q);
  const pt = (id: string) => c.points.find((x: any) => x.id === id);
  const O = pt("O");
  if (!O || O.x !== c.circle.cx || O.y !== c.circle.cy) p.push("O n’est pas le centre");
  const m = q.text.match(/le segment \[([A-Z])([A-Z])\] est (un rayon|un diamètre|une corde) du cercle\.$/);
  if (!m) return verdictVraiFaux(q, null, p);
  const X = pt(m[1]), Y = pt(m[2]);
  if (!X || !Y) return [...p, "point absent"];
  if (c.segments.length !== 1 || ![c.segments[0].from + c.segments[0].to, c.segments[0].to + c.segments[0].from].includes(m[1] + m[2])) p.push("le segment nommé n’est pas celui tracé");
  const r = c.circle.r;
  const surC = (Z: any) => Math.abs(d(Z, { x: c.circle.cx, y: c.circle.cy }) - r) < 2;
  let nat: string;
  if ((X === O && surC(Y)) || (Y === O && surC(X))) nat = "un rayon";
  else if (surC(X) && surC(Y)) { const l = d(X, Y); nat = Math.abs(l - 2 * r) < 2 ? "un diamètre" : "une corde"; if (nat === "une corde" && l > 1.8 * r) p.push("corde trop proche d’un diamètre"); }
  else return [...p, "points hors du cercle"];
  return verdictVraiFaux(q, nat === m[3], p);
}
export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_fig_codages: corrVfQuad, cm1_vf_fig_carre: corrVfQuad, cm1_vf_fig_penche: corrVfQuad,
  cm1_vf_fig_triangle: corrVfTriangle, cm1_vf_fig_cercle: corrVfCercle,
};
