// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « statistique à deux
// variables » (stmg) : on relit le nuage (points du repère), la droite tracée et
// la phrase, et on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, fonctionDeCourbe, nb } from "../../../seconde/maths/correcteurs/vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
type P = { x: number; y: number };

function stats(p: P[]) {
  const n = p.length, gx = p.reduce((s, q) => s + q.x, 0) / n, gy = p.reduce((s, q) => s + q.y, 0) / n;
  const c = p.reduce((s, q) => s + (q.x - gx) * (q.y - gy), 0), vx = p.reduce((s, q) => s + (q.x - gx) ** 2, 0), vy = p.reduce((s, q) => s + (q.y - gy) ** 2, 0);
  return { gx, gy, r: vy === 0 ? 0 : c / Math.sqrt(vx * vy) };
}

/** « y = 0{,}5x - 3 », « -x + 9 », « 2x » → (a, b). */
function lireEquation(s: string): { a: number; b: number } | null {
  const m = s.match(/^(-?\d*(?:\{,\}\d+)?)x(?: ([+-]) (\d+(?:\{,\}\d+)?))?$/);
  if (!m) return null;
  const a = m[1] === "" ? 1 : m[1] === "-" ? -1 : nb(m[1]);
  const b = m[2] ? (m[2] === "-" ? -1 : 1) * nb(m[3]) : 0;
  return { a, b };
}

function corrVfStat2(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère avec le nuage"];
  const p: P[] = (cv.points ?? []).map((k: any) => ({ x: k.x, y: k.y }));
  if (p.length < 4) return ["il faut un nuage d'au moins 4 points"];
  if ((cv.points ?? []).some((k: any) => k.label)) return ["le nuage ne doit pas écrire de nom ni de valeur"];
  const dc = (cv.courbes ?? []).find((c: any) => c.id === "d");
  const d = dc ? fonctionDeCourbe(cv, "d") : null;
  const t = q.text;
  const st = stats(p);
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`le point d'abscisse \\$${N}\\$ a pour ordonnée \\$${N}\\$`)))) {
    const k = p.filter((r) => eg(r.x, nb(m![1])));
    if (k.length !== 1) return conclure(q, null, ["un seul point doit avoir cette abscisse"]);
    vrai = eg(k[0].y, nb(m[2]));
  } else if ((m = t.match(new RegExp(`le point \\$\\(${N}\\\\,;${N}\\)\\$ fait partie du nuage`)))) {
    vrai = p.some((r) => eg(r.x, nb(m![1])) && eg(r.y, nb(m![2])));
  } else if ((m = t.match(/\$y\$ a tendance à (augmenter|diminuer)/))) {
    if (Math.abs(st.r) < 0.8) return conclure(q, null, [`tendance peu nette (r = ${st.r.toFixed(2)})`]);
    vrai = (m[1] === "augmenter") === st.r > 0;
  } else if ((m = t.match(/la droite tracée a pour équation \$y = ([^$]+)\$/))) {
    const e = lireEquation(m[1]);
    if (!dc || dc.type !== "affine" || !e) return conclure(q, null, ["droite ou équation illisible"]);
    vrai = eg(e.a, dc.a) && eg(e.b, dc.b);
  } else if (/la droite tracée ajuste bien le nuage/.test(t)) {
    if (!d || !dc) return ["pas de droite tracée"];
    const ecart = Math.abs(d(st.gx) - st.gy);
    const memeSens = Math.sign(dc.a) === Math.sign(st.r);
    if (Math.abs(st.r) < 0.8) return conclure(q, null, ["nuage peu net"]);
    if (memeSens && ecart <= 1.5) vrai = true;
    else if (!memeSens || ecart >= 2.5) vrai = false;
    else return conclure(q, null, [`cas limite : écart ${ecart.toFixed(2)} au point moyen`]);
  } else if ((m = t.match(new RegExp(`le point moyen du nuage est \\$G\\(${N}\\\\,;${N}\\)\\$`)))) {
    vrai = eg(st.gx, nb(m[1])) && eg(st.gy, nb(m[2]));
  } else if ((m = t.match(new RegExp(`pour \\$x = ${N}\\$, la droite donne \\$y = ${N}\\$`)))) {
    if (!d) return ["pas de droite tracée"];
    vrai = eg(d(nb(m[1])), nb(m[2]));
  } else if ((m = t.match(new RegExp(`la droite atteint \\$y = ${N}\\$ pour \\$x = ${N}\\$`)))) {
    if (!d) return ["pas de droite tracée"];
    vrai = eg(d(nb(m[2])), nb(m[1]));
  } else if ((m = t.match(new RegExp(`estimer \\$y\\$ pour \\$x = ${N}\\$ est une (interpolation|extrapolation)`)))) {
    const x0 = nb(m[1]);
    const xs = p.map((r) => r.x);
    const dedans = x0 >= Math.min(...xs) && x0 <= Math.max(...xs);
    vrai = (m[2] === "interpolation") === dedans;
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_stat_nuage_lire_tpl_vf_ordonnee: corrVfStat2,
  stmg_stat_nuage_representer_tpl_vf_point: corrVfStat2,
  stmg_stat_nuage_tendance_tpl_vf_tendance: corrVfStat2,
  stmg_stat_equation_tpl_vf_equation: corrVfStat2,
  stmg_stat_au_juge_tpl_vf_juge: corrVfStat2,
  stmg_stat_ajust_calculer_tpl_vf_point_moyen: corrVfStat2,
  stmg_stat_interpoler_tpl_vf_lire: corrVfStat2,
  stmg_stat_interpoler_tpl_vf_antecedent: corrVfStat2,
  stmg_stat_extrapoler_tpl_vf_extra: corrVfStat2,
};
