// Correcteurs des vrai/faux SUR LE DESSIN de statistiques.bank.ts (11/12/2026) : on relit
// le diagramme en bâtons (valeurs en bas, effectifs), puis la phrase, et on refait le
// calcul (effectif, total, étendue, médiane). Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { formeVraiFaux, verdict, nb, NB, egal } from "./vf-commun";

function corrVfStat(q: TutorGeneratedQuestionV4): string[] {
  const cv = q.canvas as any;
  const p = formeVraiFaux(q);
  if (!cv) return p;
  if (cv.kind !== "stat_graph") return [...p, `dessin ${cv.kind}`];
  if (cv.display?.showValues) p.push("les effectifs sont écrits sur les bâtons");
  if (cv.display?.highlightIndex !== undefined) p.push("un bâton est surligné");
  const vals: number[] = cv.data.map((d: any) => nb(d.label));
  const effs: number[] = cv.data.map((d: any) => d.value);
  const step = cv.display?.step ?? 1;
  if (effs.some((e) => !Number.isInteger(e / step) || e <= 0)) p.push("un bâton entre deux graduations");
  if (vals.some((v, i) => i && v <= vals[i - 1])) p.push("valeurs non rangées");
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(String.raw`la valeur (${NB}) a un effectif de (${NB})\.$`)))) {
    const i = vals.findIndex((v) => egal(v, nb(m![1])));
    if (i < 0) return [...p, "valeur absente du dessin"];
    vrai = egal(effs[i], nb(m[2]));
  } else if ((m = t.match(new RegExp(String.raw`l'effectif total vaut (${NB})\.$`)))) {
    vrai = egal(effs.reduce((s, e) => s + e, 0), nb(m[1]));
  } else if ((m = t.match(new RegExp(String.raw`l'étendue de cette série vaut (${NB})\.$`)))) {
    vrai = egal(Math.max(...vals) - Math.min(...vals), nb(m[1]));
  } else if ((m = t.match(new RegExp(String.raw`la médiane de cette série vaut (${NB})\.$`)))) {
    const serie = vals.flatMap((v, j) => Array(effs[j]).fill(v)).sort((a, b) => a - b);
    const n = serie.length;
    const med = n % 2 ? serie[(n - 1) / 2] : (serie[n / 2 - 1] + serie[n / 2]) / 2;
    vrai = egal(med, nb(m[1]));
  }
  return [...p, ...verdict(q, vrai)];
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_stat_lire_graphique_vf_effectif": corrVfStat,
  "3e_stat_effectif_frequence_vf_total": corrVfStat,
  "3e_stat_etendue_vf_batons": corrVfStat,
  "3e_stat_mediane_vf_batons": corrVfStat,
};
