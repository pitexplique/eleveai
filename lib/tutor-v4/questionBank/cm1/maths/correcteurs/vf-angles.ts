// Correcteur des vrai ou faux sur le dessin, angles CM1 (11/12/2026) : relit les angles dessinés.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

/** Un angle seul : aigu, obtus, droit, ou son sommet. Rien d'écrit sur le dessin. */
function corrVfAngleSeul(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "angle") return ["il faut un angle"];
  const p = choixVraiFaux(q);
  const a = c.angle, v: number = a.angleDeg, d = a.display;
  if (d.showMeasure || d.showRightAngle || a.labels.angle) p.push("le dessin écrit la mesure ou le petit carré");
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = q.text.match(/(?:cet angle|l’angle dessiné) est (aigu|obtus)\.$/))) {
    if (Math.abs(v - 90) < 25) p.push(`angle trop proche de 90° (${v}°)`);
    vrai = (v < 90 ? "aigu" : "obtus") === m[1];
  } else if (/(?:cet angle est droit|l’angle dessiné est un angle droit)\.$/.test(q.text)) {
    if (v !== 90 && Math.abs(v - 90) < 20) p.push(`faux droit trop proche de 90° (${v}°)`);
    vrai = v === 90;
  } else if ((m = q.text.match(/(?:le sommet de cet angle est|cet angle a pour sommet) le point ([A-Z])\.$/))) {
    if (!d.showLabels || new Set([a.labels.vertex, a.labels.left, a.labels.right]).size !== 3) p.push("il faut trois points nommés");
    vrai = m[1] === a.labels.vertex;
  }
  return verdictVraiFaux(q, vrai, p);
}
/** Deux ou trois angles côte à côte : lequel est le plus ouvert. */
function corrVfAnglesCote(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "deux_angles" || c.mode !== "cote_a_cote") return ["il faut des angles côte à côte"];
  const p = choixVraiFaux(q);
  const deg = new Map<string, number>(c.angles.map((a: any) => [a.nom, a.deg]));
  const l = [...deg.values()];
  if (l.some((x, i) => l.some((y, j) => i !== j && Math.abs(x - y) < 25))) p.push("angles trop proches pour l’œil");
  if (l.includes(90)) p.push("un angle droit aurait son petit carré");
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = q.text.match(/l’angle ([A-C]) est plus (?:grand|ouvert) que l’angle ([A-C])\.$/))) vrai = deg.get(m[1])! > deg.get(m[2])!;
  else if ((m = q.text.match(/l’angle le plus ouvert est l’angle ([A-C])\.$/))) vrai = deg.get(m[1]) === Math.max(...l);
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_angle_nature: corrVfAngleSeul, cm1_vf_angle_droit: corrVfAngleSeul, cm1_vf_angle_sommet: corrVfAngleSeul,
  cm1_vf_angle_comparer: corrVfAnglesCote, cm1_vf_angle_trois: corrVfAnglesCote,
};
