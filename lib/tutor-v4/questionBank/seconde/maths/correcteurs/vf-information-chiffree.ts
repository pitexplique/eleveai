// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « information
// chiffrée » (seconde) : on relit les valeurs du graphique (barres ou courbe,
// rien d'écrit dessus) et la phrase, et on recalcule l'évolution nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrVfIc(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "stat_graph") return ["il faut le graphique"];
  const p: string[] = [];
  if (cv.display?.showValues !== false || !cv.display?.showAxis) p.push("le graphique doit se lire sur l'axe, sans valeurs écrites");
  const step = cv.display?.step;
  const data: { label: string; value: number }[] = cv.data;
  if (!step || data.some((d) => d.value % step)) p.push("une valeur tombe entre deux graduations");
  const val = (l: string) => data.find((d) => d.label === l)?.value ?? NaN;
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(`^Vrai ou faux : de (\\d{4}) à (\\d{4}), la variation absolue vaut \\$${N}\\$\\.$`))))
    return conclure(q, eg(nb(m[3]), val(m[2]) - val(m[1])), p);
  if ((m = t.match(new RegExp(`^Vrai ou faux : de (\\d{4}) à (\\d{4}), le taux d'évolution (?:global )?vaut \\$${N}\\$ %\\.$`)))) {
    const a = val(m[1]), c = val(m[2]);
    return conclure(q, eg(nb(m[3]), ((c - a) / a) * 100), p);
  }
  if ((m = t.match(new RegExp(`^Vrai ou faux : « (.+) » représente \\$${N}\\$ % du total\\.$`)))) {
    const T = data.reduce((s, d) => s + d.value, 0);
    return conclure(q, eg(nb(m[2]), (100 * val(m[1])) / T), p);
  }
  return conclure(q, null, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_info_tpl_vf_variation: corrVfIc,
  seconde_info_tpl_vf_taux: corrVfIc,
  seconde_info_tpl_vf_proportion: corrVfIc,
  seconde_info_tpl_vf_successives: corrVfIc,
};
