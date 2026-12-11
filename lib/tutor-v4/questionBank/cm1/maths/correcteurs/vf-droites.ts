// Correcteur des vrai ou faux sur le dessin, droites CM1 (11/12/2026) : relit la direction des droites.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

/** Angle entre deux droites, de 0 à 90°. */
function ecart(a: any, b: any): number {
  const da = Math.atan2(a.to.y - a.from.y, a.to.x - a.from.x), db = Math.atan2(b.to.y - b.from.y, b.to.x - b.from.x);
  let d = Math.abs(((da - db) * 180) / Math.PI) % 180;
  if (d > 90) d = 180 - d;
  return d;
}
function corrVfDroites(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "droites") return ["il faut des droites"];
  const p = choixVraiFaux(q);
  if (c.markers?.rightAngles?.length || c.markers?.parallels?.length || c.display?.showRightAngleMarkers || c.display?.showParallelMarkers) p.push("le dessin code la réponse");
  const L = (n: string) => c.lines.find((l: any) => l.label === `(${n})`);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/(?:les droites )?\(([a-z])\) et \(([a-z])\) (sont parallèles|ne se coupent jamais|sont perpendiculaires|forment un angle droit)\.$/))) {
    const a = L(m[1]), b = L(m[2]);
    if (!a || !b) return [...p, "droite absente"];
    const e = ecart(a, b);
    if (/parallèles|jamais/.test(m[3])) { if (e > 0.5 && e < 10) p.push(`presque parallèles, invisible (${e.toFixed(0)}°)`); vrai = e < 0.5; }
    else { if (Math.abs(e - 90) > 0.5 && Math.abs(e - 90) < 15) p.push(`presque perpendiculaires, invisible (${e.toFixed(0)}°)`); vrai = Math.abs(e - 90) < 0.5; }
  } else if ((m = t.match(/ce trait bleu est (une droite|un segment)\.$/))) {
    if (c.lines.length !== 1) return [...p, "il faut un seul trait"];
    const l = c.lines[0];
    if (l.type === "segment" && (c.points ?? []).length !== 2) p.push("un segment montre ses deux bouts");
    vrai = (m[1] === "une droite") === (l.type === "droite");
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_droite_parallele: corrVfDroites, cm1_vf_droite_perp: corrVfDroites, cm1_vf_droite_nature: corrVfDroites, cm1_vf_droite_trois: corrVfDroites,
};
