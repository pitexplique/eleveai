// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « proportions et
// évolutions » (stmg) : on relit les barres (valeurs ou indices, rien d'écrit
// dessus) ou le camembert, et la phrase ; on recalcule écart, taux, coefficient, part.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrVfEvo(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "stat_graph") return ["il faut le graphique"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if (cv.graphType === "camembert") {
    const tot = cv.data.reduce((s: number, d: any) => s + d.value, 0);
    if ((m = t.match(new RegExp(`« (.+?) » représente \\$${N}\\\\,\\\\%\\$ du total`)))) {
      const d = cv.data.find((k: any) => k.label === m![1]);
      if (!d) return ["catégorie inconnue"];
      vrai = eg((d.value / tot) * 100, nb(m[2]));
    }
    return conclure(q, vrai);
  }
  if (cv.display?.showValues !== false || !cv.display?.showAxis) return ["les barres se lisent sur l'axe, sans valeur écrite"];
  if (cv.data.some((d: any) => Math.abs(d.value / cv.display.step - Math.round(d.value / cv.display.step)) > 1e-9)) return ["une barre ne tombe pas sur une graduation"];
  const V = (an: string) => cv.data.find((d: any) => d.label === an)?.value as number | undefined;
  const ans = t.match(/de (\d{4}) à (\d{4}), /);
  if (!ans) return conclure(q, null, ["années illisibles"]);
  const a = V(ans[1]), b = V(ans[2]);
  if (a === undefined || b === undefined) return ["année absente du graphique"];
  if (/^Indice/.test(cv.title ?? "") && cv.data[0].value !== 100) return ["l'indice de l'année de base doit valoir 100"];
  if ((m = t.match(new RegExp(`la valeur a (augmenté|diminué) de \\$${N}\\$`)))) vrai = eg(Math.abs(b - a), nb(m[2])) && (m[1] === "augmenté") === b > a;
  else if ((m = t.match(new RegExp(`(hausse|baisse) de \\$${N}\\\\,\\\\%\\$`)))) {
    const taux = ((b - a) / a) * 100;
    vrai = eg(Math.abs(taux), nb(m[2])) && (m[1] === "hausse") === taux > 0;
  } else if ((m = t.match(new RegExp(`la valeur est multipliée par \\$${N}\\$`)))) vrai = eg(b / a, nb(m[1]));
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_evo_absolue_relative_tpl_vf_absolue: corrVfEvo,
  stmg_evo_taux_tpl_vf_taux: corrVfEvo,
  stmg_evo_additif_tpl_vf_coef: corrVfEvo,
  stmg_indice_interpreter_tpl_vf_base: corrVfEvo,
  stmg_indice_vers_taux_tpl_vf_hors_base: corrVfEvo,
  stmg_prop_calculer_tpl_vf_part: corrVfEvo,
};
