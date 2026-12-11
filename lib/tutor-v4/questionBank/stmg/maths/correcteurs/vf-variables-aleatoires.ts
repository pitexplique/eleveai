// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « variables
// aléatoires » (stmg) : on relit la loi dessinée (diagramme en bâtons sans valeur
// écrite, ou tableau à case « ? ») et la phrase ; on recalcule nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrVfVa(q: Q): string[] {
  const cv = q.canvas as any;
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if (cv?.kind === "tableau_donnees") {
    const x: number[] = cv.headers.slice(1).map((h: string) => nb(h));
    const v: string[] = cv.rows[0].values;
    const i = v.indexOf("?");
    if (i < 0 || v.filter((s) => s === "?").length !== 1) return ["il faut une seule case « ? »"];
    if (x.length !== v.length) return ["tableau mal formé"];
    const manque = 1 - v.reduce((s, w, k) => (k === i ? s : s + nb(w)), 0);
    if (!(manque > 0)) return ["les probabilités écrites dépassent 1"];
    if ((m = t.match(new RegExp(`la probabilité manquante vaut \\$${N}\\$`)))) vrai = eg(manque, nb(m[1]));
    return conclure(q, vrai);
  }
  if (cv?.kind !== "stat_graph") return ["il faut le diagramme de la loi"];
  if (cv.display?.showValues !== false || !cv.display?.showAxis) return ["le diagramme doit se lire sur l'axe, sans valeur écrite"];
  const x: number[] = cv.data.map((d: any) => nb(d.label));
  const p: number[] = cv.data.map((d: any) => d.value);
  const somme = p.reduce((s, v) => s + v, 0);
  const P = (k: number) => {
    const i = x.findIndex((v) => eg(v, k));
    return i < 0 ? 0 : p[i];
  };
  const E = x.reduce((s, v, i) => s + v * p[i], 0);
  const bern = x.length === 2 && eg(Math.min(...x), 0) && eg(Math.max(...x), 1) && eg(somme, 1);
  if (/ce diagramme est celui d'une loi de Bernoulli/.test(t)) return conclure(q, bern);
  if (!eg(somme, 1)) return ["la loi dessinée ne fait pas 1 en tout"];
  if ((m = t.match(new RegExp(`\\$P\\(X = ${N}\\) = ${N}\\$`)))) vrai = eg(P(nb(m[1])), nb(m[2]));
  else if ((m = t.match(new RegExp(`\\$P\\(X \\\\leqslant ${N}\\) = ${N}\\$`)))) {
    const k = nb(m[1]);
    vrai = eg(x.reduce((s, v, i) => (v <= k + 1e-9 ? s + p[i] : s), 0), nb(m[2]));
  } else if ((m = t.match(new RegExp(`\\$E\\(X\\) = ${N}\\$`)))) vrai = eg(E, nb(m[1]));
  else if ((m = t.match(/le jeu est (favorable|défavorable) au joueur/))) {
    if (eg(E, 0)) return conclure(q, null, ["jeu équitable"]);
    vrai = (m[1] === "favorable") === E > 0;
  } else if ((m = t.match(new RegExp(`suit la loi de Bernoulli de paramètre \\$${N}\\$`)))) {
    if (!bern) return ["ce n'est pas une loi de Bernoulli"];
    vrai = eg(P(1), nb(m[1]));
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_va_ecritures_tpl_vf_lire: corrVfVa,
  stmg_va_calculer_tpl_vf_inf: corrVfVa,
  stmg_va_somme_un_tpl_vf_manque: corrVfVa,
  stmg_va_esp_calculer_tpl_vf_esperance: corrVfVa,
  stmg_va_esp_equitable_tpl_vf_jeu: corrVfVa,
  stmg_va_bern_reconnaitre_tpl_vf_param: corrVfVa,
  stmg_va_bern_esperance_tpl_vf_esp: corrVfVa,
  stmg_va_bern_representer_tpl_vf_diag: corrVfVa,
};
