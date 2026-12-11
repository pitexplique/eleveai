// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, durées CM2 :
// il relit les aiguilles (sans affichage numérique) ou les étapes de la frise.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { choixVf, finVf } from "./vf-outils";

/** « 1 h 05 min » → 65 ; « 45 min » → 45 ; « 2 h » → 120. */
const minutes = (s: string) => {
  const m = s.match(/^(?:(\d+) h)?\s*(?:(\d+) min)?$/);
  return m && (m[1] || m[2]) ? 60 * Number(m[1] ?? 0) + Number(m[2] ?? 0) : NaN;
};
function corrVfDuree(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c?.kind !== "duree") return [...p, "il faut une horloge ou une frise"];
  if (c.variant !== "frise" && c.display?.showDigital !== false) p.push("l’heure est écrite en chiffres : la réponse est donnée");
  if (c.variant === "horloge" && (m = t.match(/indique (\d+) h (\d+)\./))) vrai = Number(m[1]) === c.time.hour && Number(m[2]) === c.time.minute;
  else if (c.variant === "double_horloge" && (m = t.match(/(?:passé|de) ((?:\d+ h ?)?(?:\d+ min)?)\.$/))) {
    const d = (c.end.hour * 60 + c.end.minute) - (c.start.hour * 60 + c.start.minute);
    vrai = minutes(m[1].trim()) === d;
  } else if (c.variant === "frise") {
    const tot = c.frise.steps.reduce((s: number, x: any) => s + x.minutes, 0);
    if (c.frise.steps.some((x: any) => minutes(x.label) !== x.minutes)) p.push("une étiquette de la frise ne dit pas sa durée");
    if ((m = t.match(/: (.+) = (\d+) min\.$/))) { if (minutes(m[1]) !== tot) p.push("la frise ne montre pas la durée du texte"); vrai = Number(m[2]) === tot; }
    else if ((m = t.match(/cela dure (.+)\.$/))) vrai = minutes(m[1]) === tot;
  }
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  duree_lire_tpl_vf_horloge: corrVfDuree,
  duree_calculer_tpl_vf_horloges: corrVfDuree,
  duree_convertir_tpl_vf_frise: corrVfDuree,
  duree_probleme_tpl_vf_frise: corrVfDuree,
};
