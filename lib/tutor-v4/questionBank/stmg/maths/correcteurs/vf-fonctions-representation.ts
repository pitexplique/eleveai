// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// fonctions-representation (STMG) : la courbe se relit avec le moteur de
// vf-automatismes-graphiques.ts ; les TABLEAUX (variations, signe de f')
// se relisent ici — et servent aussi à la dérivation.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";
import { INTER, N, corrVfCourbe } from "./vf-automatismes-graphiques";

/** Les segments d'un tableau : [borne gauche, borne droite, sens (+1 monte, −1 descend)]. */
function segments(cv: any): [number, number, number][] | null {
  const b = (cv.bornes as string[]).map(nb);
  if (b.some((x) => Number.isNaN(x))) return null;
  const s: [number, number, number][] = [];
  if (cv.kind === "tableau_variations") {
    const v = (cv.variations.valeurs as string[]).map(nb);
    for (let i = 0; i + 1 < b.length; i++) s.push([b[i], b[i + 1], Math.sign(v[i + 1] - v[i])]);
  } else {
    const l = cv.lignes?.[cv.lignes.length - 1];
    if (!/f'/.test(l?.label ?? "")) return null;
    for (let i = 0; i + 1 < b.length; i++) s.push([b[i], b[i + 1], l.signes[i] === "+" ? 1 : -1]);
  }
  return s;
}

/** Un tableau de variations ou de signe de f'(x) : sens, comparaison, extremum. */
export function corrVfTableau(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_variations" && cv?.kind !== "tableau_signes") return ["il faut un tableau"];
  const s = segments(cv);
  if (!s) return conclure(q, null, ["tableau illisible"]);
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(`\\$f\\$ est (croissante|décroissante) sur \\$${INTER}\\$`)))) {
    const a = nb(m[3]), b = nb(m[4]);
    const sens = m[1] === "croissante" ? 1 : -1;
    if (a < s[0][0] || b > s[s.length - 1][1]) return conclure(q, null, ["intervalle hors du tableau"]);
    return conclure(q, s.filter(([u, v]) => v > a && u < b).every(([, , d]) => d === sens));
  }
  if (cv.kind === "tableau_variations") {
    const bornes = (cv.bornes as string[]).map(nb);
    const vals = (cv.variations.valeurs as string[]).map(nb);
    if ((m = t.match(new RegExp(`\\$f\\(${N}\\) (<|>) f\\(${N}\\)\\$`)))) {
      const a = nb(m[1]), b = nb(m[3]);
      const seg = s.find(([u, v]) => a >= u && a <= v && b >= u && b <= v);
      if (!seg || eg(a, b)) return conclure(q, null, ["les deux nombres ne sont pas sur une même flèche"]);
      const fa_lt_fb = (a < b) === (seg[2] === 1);
      return conclure(q, m[2] === "<" ? fa_lt_fb : !fa_lt_fb);
    }
    if ((m = t.match(new RegExp(`le (maximum|minimum) de \\$f\\$ est \\$${N}\\$`)))) {
      const e = m[1] === "maximum" ? Math.max(...vals) : Math.min(...vals);
      return conclure(q, eg(e, nb(m[2])));
    }
    if ((m = t.match(new RegExp(`\\$f\\$ (?:admet|a) un (maximum|minimum) en \\$x = ${N}\\$`)))) {
      const e = m[1] === "maximum" ? Math.max(...vals) : Math.min(...vals);
      if (vals.filter((v) => eg(v, e)).length > 1) return conclure(q, null, ["extremum atteint deux fois"]);
      return conclure(q, eg(bornes[vals.findIndex((v) => eg(v, e))], nb(m[2])));
    }
  }
  return conclure(q, null);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_fct_rep_tpl_vf_image: corrVfCourbe,
  stmg_fct_rep_tpl_vf_point: corrVfCourbe,
  stmg_fct_rep_tpl_vf_antecedent: corrVfCourbe,
  stmg_fct_rep_tpl_vf_sens_tableau: corrVfTableau,
  stmg_fct_rep_tpl_vf_comparer: corrVfTableau,
  stmg_fct_rep_tpl_vf_sens_courbe: corrVfCourbe,
  stmg_fct_rep_tpl_vf_taux: corrVfCourbe,
  stmg_fct_rep_tpl_vf_secante: corrVfCourbe,
  stmg_fct_rep_tpl_vf_taux_signe: corrVfCourbe,
};
