// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « variations et
// extremums » (seconde) : on relit la courbe (ligne brisée) ou le tableau de
// variations, et la phrase, et on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

/** Les sommets de la courbe f d'un repère. */
function sommets(cv: any): { x: number; y: number }[] | null {
  const c = (cv?.courbes ?? []).find((k: any) => k.id === "f");
  return c?.type === "points" ? c.points : null;
}
/** Le sens strict d'une suite de valeurs. */
function sens(v: number[]): string {
  const d = v.slice(1).map((y, i) => y - v[i]);
  return d.every((x) => x > 0) ? "croissante" : d.every((x) => x < 0) ? "décroissante" : "aucun";
}

function corrCourbe(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère avec la courbe"];
  const s = sommets(cv);
  if (!s) return ["pas de courbe f"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  const ys = s.map((p) => p.y);
  if ((m = t.match(new RegExp(`\\$f\\$ est (croissante|décroissante) sur \\$\\[${N} ; ${N}\\]\\$`)))) {
    const a = nb(m[2]), b = nb(m[3]);
    vrai = sens(s.filter((p) => p.x >= a && p.x <= b).map((p) => p.y)) === m[1];
  } else if ((m = t.match(new RegExp(`le (maximum|minimum) de \\$f\\$ sur \\$\\[-4 ; 4\\]\\$ est \\$${N}\\$`)))) {
    if (s[0].x !== -4 || s[s.length - 1].x !== 4) return ["la courbe doit aller de -4 à 4"];
    vrai = nb(m[2]) === (m[1] === "maximum" ? Math.max(...ys) : Math.min(...ys));
  } else if ((m = t.match(new RegExp(`\\$f\\$ atteint son (maximum|minimum) en \\$x = ${N}\\$`)))) {
    const ext = m[1] === "maximum" ? Math.max(...ys) : Math.min(...ys);
    const p = s.find((k) => k.x === nb(m![2]));
    vrai = !!p && p.y === ext;
  }
  return conclure(q, vrai);
}

function corrTableau(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_variations") return ["il faut un tableau de variations"];
  const b: number[] = cv.bornes.map(nb);
  const v: number[] = cv.variations.valeurs.map(nb);
  if (b.length !== v.length) return ["une valeur par borne"];
  // L'intervalle du tableau qui contient [u ; w].
  const ou = (u: number, w: number) => b.findIndex((x, i) => i + 1 < b.length && x <= u && w <= b[i + 1]);
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`\\$f\\$ est (croissante|décroissante) sur \\$\\[${N} ; ${N}\\]\\$`)))) {
    const i = ou(nb(m[2]), nb(m[3]));
    vrai = i >= 0 && sens([v[i], v[i + 1]]) === m[1];
  } else if ((m = t.match(new RegExp(`\\$f\\(${N}\\) ([<>]) f\\(${N}\\)\\$`)))) {
    const u = nb(m[1]), w = nb(m[3]);
    const i = ou(Math.min(u, w), Math.max(u, w));
    if (i < 0) return conclure(q, null, ["u et w pas dans un même intervalle du tableau"]);
    const monte = v[i + 1] > v[i];
    // f(u) < f(w) avec u < w : vrai si f croît.
    const fuPetit = u < w ? monte : !monte;
    vrai = m[2] === "<" ? fuPetit : !fuPetit;
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_var_tpl_vf_sens: corrCourbe,
  seconde_var_tpl_vf_extremum: corrCourbe,
  seconde_var_tpl_vf_tab_sens: corrTableau,
  seconde_var_tpl_vf_tab_comparer: corrTableau,
};
