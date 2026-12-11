// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « statistiques
// descriptives » (seconde) : on relit le diagramme (bâtons ou boîte) et la
// phrase, et on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

/** Diagramme en bâtons : on relit la hauteur du bâton de la valeur nommée. */
function corrVfSdBaton(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "stat_graph" || cv.graphType !== "batons") return ["il faut le diagramme en bâtons"];
  const p: string[] = [];
  if (cv.display?.showValues !== false || !cv.display?.showAxis) p.push("le diagramme doit se lire sur l'axe, sans valeurs écrites");
  const m = q.text.match(new RegExp(`^Vrai ou faux : la valeur \\$${N}\\$ a pour effectif \\$${N}\\$\\.$`));
  if (!m) return conclure(q, null, p);
  const d = (cv.data ?? []).find((x: any) => x.label === m[1]);
  if (!d) return conclure(q, null, [...p, `pas de bâton ${m[1]}`]);
  return conclure(q, eg(d.value, nb(m[2])), p);
}

/** Boîte à moustaches : on relit les cinq nombres et on recalcule. */
function corrVfSdBoite(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "diagramme_boite" || cv.series?.length !== 1) return ["il faut une boîte à moustaches"];
  const s = cv.series[0];
  const p: string[] = [];
  if (cv.display?.showValues !== false || cv.display?.showInfo) p.push("la boîte ne doit écrire aucune valeur");
  if (!(s.min < s.q1 && s.q1 < s.mediane && s.mediane < s.q3 && s.q3 < s.max)) p.push("cinq nombres mal rangés");
  const pas = cv.step ?? 0;
  if (!pas || [s.min, s.q1, s.mediane, s.q3, s.max].some((v: number) => Math.abs(v / pas - Math.round(v / pas)) > 1e-9)) p.push("une valeur tombe entre deux graduations");
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`^Vrai ou faux : la médiane vaut \\$${N}\\$\\.$`)))) vrai = eg(nb(m[1]), s.mediane);
  else if ((m = t.match(new RegExp(`^Vrai ou faux : l'écart interquartile vaut \\$${N}\\$\\.$`)))) vrai = eg(nb(m[1]), s.q3 - s.q1);
  else if ((m = t.match(new RegExp(`^Vrai ou faux : au moins \\$(\\d+)\\$ % des valeurs sont \\$\\\\leqslant ${N}\\$\\.$`)))) {
    const v = nb(m[2]);
    const g = eg(v, s.q1) ? 25 : eg(v, s.mediane) ? 50 : eg(v, s.q3) ? 75 : null;
    if (g === null) return conclure(q, null, [...p, "la valeur n'est ni Q1, ni la médiane, ni Q3"]);
    vrai = Number(m[1]) <= g;
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_stat_tpl_vf_baton: corrVfSdBaton,
  seconde_stat_tpl_vf_mediane: corrVfSdBoite,
  seconde_stat_tpl_vf_eiq: corrVfSdBoite,
  seconde_stat_tpl_vf_pourcent: corrVfSdBoite,
};
