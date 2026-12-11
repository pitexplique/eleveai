// Correcteur des vrai ou faux sur l'horloge et la frise, durées CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

const heure = (s: string) => { const m = s.match(/^(\d+) h(?: (\d{2}))?$/); return m ? [Number(m[1]), Number(m[2] ?? 0)] : null; };
const duree = (s: string) => { const m = s.match(/^(?:(\d+) h)? ?(?:(\d+) min)?$/); return m && (m[1] || m[2]) ? 60 * Number(m[1] ?? 0) + Number(m[2] ?? 0) : NaN; };
function corrVfDuree(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "duree") return ["il faut une horloge"];
  const p = choixVraiFaux(q);
  if (c.display?.showDigital) p.push("l'heure est écrite en chiffres");
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c.variant === "horloge" && (m = t.match(/(?:il est|l’horloge indique|les aiguilles montrent) (.+)\.$/))) {
    const x = heure(m[1]);
    vrai = !!x && x[0] % 12 === c.time.hour % 12 && x[1] === c.time.minute;
  } else if (c.variant === "double_horloge" && (m = t.match(/(?:il s’est passé|la durée est de) (.+)\.$/))) {
    const d = c.end.hour * 60 + c.end.minute - c.start.hour * 60 - c.start.minute;
    vrai = duree(m[1]) === d;
  } else if (c.variant === "frise" && (m = t.match(/en tout, cela fait (\d+) min\./))) {
    for (const s of c.frise.steps) if (duree(s.label) !== s.minutes) p.push(`étape « ${s.label} » mal dessinée`);
    vrai = Number(m[1]) === c.frise.steps.reduce((s: number, x: any) => s + x.minutes, 0);
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(["duree_lire", "duree_aiguilles", "duree_horloges", "duree_convertir"].map((k) => [`cm1_vf_${k}`, corrVfDuree]));
