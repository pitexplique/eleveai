// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// automatismes-graphiques (STMG), et le MOTEUR commun des banques de fonctions
// de STMG (représentation, polynômes, dérivation, inverse, exponentielles,
// logarithme, automatismes) : on relit le dessin (courbe f, droite d, tangente,
// points nommés, tableau, diagramme) et la phrase, et on décide nous-mêmes si la
// phrase est vraie. Le générateur n'est jamais cru sur parole.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, fonctionDeCourbe, nb, pointNomme } from "../../../seconde/maths/correcteurs/vf-outils";

/** Un nombre écrit par les banques : 2{,}5 ; -3 ; \dfrac{1}{2} ; -\dfrac{1}{2}. */
export const N = "(-?(?:\\\\dfrac\\{\\d+\\}\\{\\d+\\}|\\d+(?:\\{,\\}\\d+)?))";
/** Un intervalle : [a\,;b], ]a\,;+\infty[… */
const BORNE = "(-\\\\infty|\\+\\\\infty|-?(?:\\\\dfrac\\{\\d+\\}\\{\\d+\\}|\\d+(?:\\{,\\}\\d+)?))";
export const INTER = `([\\[\\]])${BORNE}\\\\,;${BORNE}([\\[\\]])`;

/** Une expression LaTeX des banques (polynôme, a^x, k/x) comme une fonction de x. */
export function exprEnFonction(s: string): ((x: number) => number) | null {
  let t = s
    .replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))")
    .replace(/\{,\}/g, ".")
    .replace(/\\left|\\right/g, "")
    .replace(/\\times/g, "*")
    .replace(/−/g, "-")
    .replace(/\^\{([^{}]+)\}/g, "^($1)")
    .replace(/\s+/g, "");
  t = t.replace(/(\d|\))(?=[x(])/g, "$1*").replace(/x(?=[\d(])/g, "x*");
  t = t.replace(/\^/g, "**").replace(/(^|\()-/g, "$10-");
  if (/[^-+*/().\dx]/.test(t)) return null;
  try {
    const g = new Function("x", `return ${t};`) as (x: number) => number;
    g(1);
    return g;
  } catch {
    return null;
  }
}

/** Le domaine tracé d'une courbe. */
export function domaine(cv: any, id = "f"): [number, number] {
  const c = (cv?.courbes ?? []).find((k: any) => k.id === id);
  if (c?.type === "points") return [c.points[0].x, c.points[c.points.length - 1].x];
  return [cv.xmin, cv.xmax];
}

/** Les abscisses d'échantillonnage de [a ; b], au pas de 0,001, arrondies (les entiers en font partie). */
export function echantillon(a: number, b: number, pas = 0.001): number[] {
  const xs: number[] = [];
  const n = Math.floor((b - a) / pas + 1e-9);
  for (let i = 0; i <= n; i++) xs.push(Math.round((a + i * pas) * 1e6) / 1e6);
  if (xs[xs.length - 1] < b - 1e-9) xs.push(b);
  return xs;
}

/** Le nombre de solutions de g(x) = k sur [a ; b] (passages et contacts). */
export function nbSolutions(g: (x: number) => number, a: number, b: number, k: number): number {
  const xs = echantillon(a, b);
  let n = 0;
  let dansZero = false;
  for (let i = 0; i < xs.length; i++) {
    const v = g(xs[i]) - k;
    if (Math.abs(v) < 1e-9) {
      if (!dansZero) n++;
      dansZero = true;
      continue;
    }
    if (i > 0 && !dansZero) {
      const u = g(xs[i - 1]) - k;
      if (u * v < 0) n++;
    }
    dansZero = false;
  }
  return n;
}

/** Les solutions de g(x) = k sur [a ; b], estimées (arrondies à 10⁻³). */
export function solutions(g: (x: number) => number, a: number, b: number, k: number): number[] {
  const xs = echantillon(a, b);
  const s: number[] = [];
  let dansZero = false;
  for (let i = 0; i < xs.length; i++) {
    const v = g(xs[i]) - k;
    if (Math.abs(v) < 1e-9) {
      if (!dansZero) s.push(xs[i]);
      dansZero = true;
      continue;
    }
    if (i > 0 && !dansZero) {
      const u = g(xs[i - 1]) - k;
      if (u * v < 0) s.push(xs[i - 1] + (0.001 * u) / (u - v));
    }
    dansZero = false;
  }
  return s.map((x) => Math.round(x * 1000) / 1000);
}

/** Nombre dérivé lu sur la courbe : taux de variation symétrique, h petit. */
export function derivee(g: (x: number) => number, x: number, h = 0.01): number {
  return (g(x + h) - g(x - h)) / (2 * h);
}

function borne(s: string, dom: [number, number], gauche: boolean): number {
  if (s === "-\\infty") return dom[0];
  if (s === "+\\infty") return dom[1];
  return gauche ? Math.max(nb(s), dom[0]) : Math.min(nb(s), dom[1]);
}
/** L'intervalle lu dans la phrase, ramené au domaine tracé ; bornes ouvertes repoussées de 10⁻³. */
export function lireIntervalle(m: string[], dom: [number, number]): [number, number] {
  let a = borne(m[1], dom, true), b = borne(m[2], dom, false);
  if (m[0] === "]") a += 1e-3;
  if (m[3] === "[") b -= 1e-3;
  return [a, b];
}

const cmp = (op: string, u: number, v: number) =>
  op === ">" ? u > v + 1e-9 : op === "<" ? u < v - 1e-9 : op === "\\geq" ? u >= v - 1e-9 : op === "\\leq" ? u <= v + 1e-9 : eg(u, v);
const OP = "(>|<|\\\\geq|\\\\leq|=)";

/** Les points d'une courbe par points, ou null. */
const sommets = (cv: any, id = "f") => (cv?.courbes ?? []).find((k: any) => k.id === id && k.type === "points")?.points as { x: number; y: number }[] | undefined;

/** Extremum d'une courbe : quadratique (sur ℝ) ou par points (sur le domaine tracé). */
function extremum(cv: any, max: boolean): { x: number; y: number } | null {
  const c = (cv?.courbes ?? []).find((k: any) => k.id === "f");
  if (!c) return null;
  if (c.type === "quadratique") {
    const a = c.a ?? 1, b = c.b ?? 0, cc = c.c ?? 0;
    if ((max && a > 0) || (!max && a < 0)) return null;
    const x = -b / (2 * a);
    return { x, y: a * x * x + b * x + cc };
  }
  const pts = sommets(cv);
  if (!pts) return null;
  let best = pts[0];
  for (const p of pts) if (max ? p.y > best.y : p.y < best.y) best = p;
  // un extremum au bord du tracé n'en est pas un « vrai » sur la courbe
  if (best === pts[0] || best === pts[pts.length - 1]) return null;
  return best;
}

/**
 * Le moteur : une phrase sur la courbe f (et la droite d, la tangente T, les
 * points nommés). Renvoie vrai/faux, ou null si la phrase n'est pas reconnue.
 */
export function lirePhraseCourbe(q: Q): boolean | null | string {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return null;
  const t = q.text;
  const f = fonctionDeCourbe(cv, "f");
  const dom = domaine(cv, "f");
  const dansDom = (x: number) => x >= dom[0] - 1e-9 && x <= dom[1] + 1e-9;
  const fx = (x: number) => (dansDom(x) ? f!(x) : NaN);
  let m: RegExpMatchArray | null;
  // --- la droite d ---
  const d = (cv.courbes ?? []).find((k: any) => k.id === "d" && k.type === "affine");
  if (d) {
    const da = d.a ?? 1, db = d.b ?? 0;
    if ((m = t.match(new RegExp(`l'ordonnée à l'origine de la droite est \\$${N}\\$`)))) return eg(db, nb(m[1]));
    if ((m = t.match(new RegExp(`le coefficient directeur de la droite est \\$${N}\\$`)))) return eg(da, nb(m[1]));
    if ((m = t.match(/la droite a pour équation \$y = (.+)\$\./))) {
      const g = exprEnFonction(m[1]);
      if (!g) return "équation illisible";
      return [-2, 0, 1, 3].every((x) => eg(g(x), da * x + db));
    }
    if ((m = t.match(new RegExp(`le point \\$\\(${N}\\\\,;${N}\\)\\$ est sur la droite`)))) return eg(da * nb(m[1]) + db, nb(m[2]));
    if (/la droite tracée est la tangente en \$A\$/.test(t)) {
      const A = pointNomme(cv, "A");
      if (!A || !f) return "pas de point A ou de courbe";
      return eg(da * A.x + db, A.y) && Math.abs(da - derivee(f, A.x)) < 0.05;
    }
  }
  if (!f) return null;
  // --- la tangente en A (calculée sur la courbe, jamais lue sur T) ---
  const A = pointNomme(cv, "A");
  if (A && /tangente en \$A\$/.test(t)) {
    if (!eg(fx(A.x), A.y)) return "le point A n'est pas sur la courbe";
    const pente = derivee(f, A.x);
    const tg = (x: number) => A.y + pente * (x - A.x);
    if ((m = t.match(/la tangente en \$A\$ a pour équation \$y = (.+)\$\./))) {
      const g = exprEnFonction(m[1]);
      if (!g) return "équation illisible";
      return [-2, 0, 1, 3].every((x) => Math.abs(g(x) - tg(x)) < 0.05);
    }
    if ((m = t.match(new RegExp(`le point \\$\\(${N}\\\\,;${N}\\)\\$ est sur la tangente en \\$A\\$`)))) return Math.abs(tg(nb(m[1])) - nb(m[2])) < 0.05;
    if ((m = t.match(new RegExp(`le coefficient directeur de la tangente en \\$A\\$ est \\$${N}\\$`)))) return Math.abs(pente - nb(m[1])) < 0.05;
    if (/la tangente en \$A\$ est horizontale/.test(t)) return Math.abs(pente) < 0.05;
  }
  // --- nombre dérivé lu sur la courbe ---
  if ((m = t.match(new RegExp(`\\$f'\\(${N}\\) ${OP} ${N}\\$`)))) {
    const x = nb(m[1]);
    if (!dansDom(x)) return false;
    const p = derivee(f, x);
    return m[2] === "=" ? Math.abs(p - nb(m[3])) < 0.05 : cmp(m[2], p, nb(m[3]));
  }
  if ((m = t.match(new RegExp(`\\$f'\\(x\\) (>|<) 0\\$ pour tout \\$x\\$ de \\$${INTER}\\$`)))) {
    const [a, b] = lireIntervalle(m.slice(2, 6), dom);
    return echantillon(a, b, 0.01).every((x) => cmp(m![1], derivee(f, x, 0.001), 0));
  }
  // --- images, antécédents, points ---
  if ((m = t.match(new RegExp(`\\$f\\(${N}\\) ${OP} f\\(${N}\\)\\$`)))) return cmp(m[2], fx(nb(m[1])), fx(nb(m[3])));
  if ((m = t.match(new RegExp(`\\$f\\(${N}\\) ${OP} ${N}\\$`)))) return cmp(m[2], fx(nb(m[1])), nb(m[3]));
  if ((m = t.match(new RegExp(`\\$${N}\\$ est un antécédent de \\$${N}\\$ par \\$f\\$`)))) return eg(fx(nb(m[1])), nb(m[2]));
  if ((m = t.match(new RegExp(`le point \\$\\(${N}\\\\,;${N}\\)\\$ est sur la courbe`)))) return eg(fx(nb(m[1])), nb(m[2]));
  if ((m = t.match(new RegExp(`\\$${N}\\$ est une racine de \\$f\\$`)))) return Math.abs(fx(nb(m[1]))) < 1e-6;
  // --- équations ---
  if ((m = t.match(new RegExp(`l'équation \\$(?:f\\(x\\)|x\\^\\{[23]\\}) = ${N}\\$ a (\\d+) solution`)))) {
    if (/x\^\{/.test(t) && !estPuissance(cv, t)) return "la courbe tracée n'est pas celle de la puissance";
    return nbSolutions(f, dom[0], dom[1], nb(m[1])) === Number(m[2]);
  }
  if ((m = t.match(new RegExp(`l'équation \\$(?:f\\(x\\)|x\\^\\{[23]\\}) = ${N}\\$ a pour solution \\$${N}\\$`)))) {
    if (/x\^\{/.test(t) && !estPuissance(cv, t)) return "la courbe tracée n'est pas celle de la puissance";
    const s = solutions(f, dom[0], dom[1], nb(m[1]));
    return s.length === 1 && Math.abs(s[0] - nb(m[2])) < 2e-3;
  }
  if ((m = t.match(new RegExp(`les (?:racines de \\$f\\$|solutions de \\$(?:f\\(x\\)|x\\^\\{2\\}) = ${N}\\$) sont \\$${N}\\$ et \\$${N}\\$`)))) {
    if (/x\^\{/.test(t) && !estPuissance(cv, t)) return "la courbe tracée n'est pas celle de la puissance";
    const k = m[1] !== undefined ? nb(m[1]) : 0;
    const s = solutions(f, dom[0], dom[1], k).sort((u, v) => u - v);
    const lu = [nb(m[2]), nb(m[3])].sort((u, v) => u - v);
    return s.length === 2 && Math.abs(s[0] - lu[0]) < 2e-3 && Math.abs(s[1] - lu[1]) < 2e-3;
  }
  if ((m = t.match(/\$f\$ a (\d+) racines?/))) return nbSolutions(f, dom[0], dom[1], 0) === Number(m[1]);
  // --- variations, signe, extremums ---
  if ((m = t.match(new RegExp(`\\$f\\$ est (croissante|décroissante) sur \\$${INTER}\\$`)))) {
    const [a, b] = lireIntervalle(m.slice(2, 6), dom);
    const xs = echantillon(a, b, 0.01);
    const s = m[1] === "croissante" ? 1 : -1;
    return xs.every((x, i) => i === 0 || s * (f(x) - f(xs[i - 1])) > 1e-12);
  }
  if ((m = t.match(new RegExp(`\\$f\\(x\\) ${OP} ${N}\\$ pour tout \\$x\\$ de \\$${INTER}\\$`)))) {
    const [a, b] = lireIntervalle(m.slice(3, 7), dom);
    return echantillon(a, b).every((x) => cmp(m![1], f(x), nb(m![2])));
  }
  if ((m = t.match(new RegExp(`le (maximum|minimum) de \\$f\\$ est \\$${N}\\$`)))) {
    const e = extremum(cv, m[1] === "maximum");
    return e ? eg(e.y, nb(m[2])) : false;
  }
  if ((m = t.match(new RegExp(`\\$f\\$ (?:admet|a) un (maximum|minimum) en \\$x = ${N}\\$`)))) {
    const e = extremum(cv, m[1] === "maximum");
    return e ? Math.abs(e.x - nb(m[2])) < 1e-6 : false;
  }
  if ((m = t.match(new RegExp(`l'axe de symétrie de la courbe est la droite \\$x = ${N}\\$`)))) {
    const e = extremum(cv, true) ?? extremum(cv, false);
    return e ? eg(e.x, nb(m[1])) : null;
  }
  if ((m = t.match(new RegExp(`le sommet de la courbe est \\$\\(${N}\\\\,;${N}\\)\\$`)))) {
    const e = extremum(cv, true) ?? extremum(cv, false);
    return e ? eg(e.x, nb(m[1])) && eg(e.y, nb(m[2])) : null;
  }
  if ((m = t.match(/dans \$f\(x\) = ax\^\{2\} \+ bx \+ c\$, on a \$a (>|<) 0\$/))) {
    const c = cv.courbes.find((k: any) => k.id === "f");
    if (c.type !== "quadratique") return "il faut une parabole";
    return cmp(m[1], c.a ?? 1, 0);
  }
  // --- taux de variation, sécante ---
  if ((m = t.match(new RegExp(`le taux de variation de \\$f\\$ sur \\$\\[${N}\\\\,;${N}\\]\\$ est (?:\\$${N}\\$|(positif|négatif))`)))) {
    const a = nb(m[1]), b = nb(m[2]);
    const tv = (fx(b) - fx(a)) / (b - a);
    if (m[4]) return m[4] === "positif" ? tv > 1e-9 : tv < -1e-9;
    return Math.abs(tv - nb(m[3])) < 1e-6;
  }
  if ((m = t.match(new RegExp(`le coefficient directeur de la droite \\$\\(AB\\)\\$ est \\$${N}\\$`)))) {
    const B = pointNomme(cv, "B");
    if (!A || !B) return "il faut les points A et B";
    if (!eg(fx(A.x), A.y) || !eg(fx(B.x), B.y)) return "A et B doivent être sur la courbe";
    return eg((B.y - A.y) / (B.x - A.x), nb(m[1]));
  }
  // --- une expression de f ---
  if ((m = t.match(/(?:la courbe est celle de |)\$f\(x\) = (.+)\$\./))) {
    const g = exprEnFonction(m[1]);
    if (!g) return "expression illisible";
    const xs = echantillon(dom[0], dom[1], (dom[1] - dom[0]) / 7).slice(1, -1);
    return xs.every((x) => Math.abs(g(x) - f(x)) < 0.02 * Math.max(1, Math.abs(f(x))));
  }
  return null;
}

/** La courbe tracée est-elle bien x ↦ x² ou x ↦ x³ (selon la phrase) ? */
function estPuissance(cv: any, t: string): boolean {
  const n = /x\^\{3\}/.test(t) ? 3 : 2;
  const f = fonctionDeCourbe(cv, "f")!;
  const [a, b] = domaine(cv);
  return echantillon(a, b, (b - a) / 9).every((x) => Math.abs(f(x) - x ** n) < 0.05 * Math.max(1, Math.abs(x ** n)));
}

/** Le correcteur des phrases sur une courbe : le dessin ne doit pas écrire de formule dans son titre. */
export function corrVfCourbe(q: Q): string[] {
  const cv = q.canvas as any;
  const r = lirePhraseCourbe(q);
  const p: string[] = [];
  if (cv?.titre && /=/.test(cv.titre)) p.push(`le titre du dessin donne une formule : ${cv.titre}`);
  if (typeof r === "string") return conclure(q, null, [r, ...p]);
  return conclure(q, r, p);
}

// --- diagrammes (barres, boîte) ---
function corrVfStat(q: Q): string[] {
  const cv = q.canvas as any;
  const t = q.text;
  let m: RegExpMatchArray | null;
  if (cv?.kind === "stat_graph") {
    if (cv.display?.showValues !== false || cv.display?.showAxis !== true) return conclure(q, null, ["les valeurs ne doivent pas être écrites, l'axe doit être gradué"]);
    const val = (l: string) => cv.data.find((d: any) => d.label === l)?.value;
    if ((m = t.match(new RegExp(`la barre « ([^»]+) » monte à \\$${N}\\$`)))) return conclure(q, val(m[1]) === undefined ? null : eg(val(m[1]), nb(m[2])));
    if ((m = t.match(/la barre la plus haute est « ([^»]+) »/))) {
      const max = Math.max(...cv.data.map((d: any) => d.value));
      if (cv.data.filter((d: any) => d.value === max).length > 1) return conclure(q, null, ["deux barres les plus hautes"]);
      return conclure(q, val(m[1]) === undefined ? null : val(m[1]) === max);
    }
  }
  if (cv?.kind === "diagramme_boite") {
    if (cv.display?.showValues !== false || cv.display?.showEcartInterquartile) return conclure(q, null, ["les cinq nombres ne doivent pas être écrits"]);
    const s = cv.series[0];
    if ((m = t.match(new RegExp(`la médiane vaut \\$${N}\\$`)))) return conclure(q, eg(s.mediane, nb(m[1])));
    if ((m = t.match(new RegExp(`le premier quartile vaut \\$${N}\\$`)))) return conclure(q, eg(s.q1, nb(m[1])));
    if ((m = t.match(new RegExp(`l'écart interquartile vaut \\$${N}\\$`)))) return conclure(q, eg(s.q3 - s.q1, nb(m[1])));
    if ((m = t.match(new RegExp(`l'étendue vaut \\$${N}\\$`)))) return conclure(q, eg(s.max - s.min, nb(m[1])));
  }
  return conclure(q, null);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_graph_tpl_vf_image: corrVfCourbe,
  stmg_graph_tpl_vf_antecedent: corrVfCourbe,
  stmg_graph_tpl_vf_point: corrVfCourbe,
  stmg_graph_tpl_vf_seuil: corrVfCourbe,
  stmg_graph_tpl_vf_solutions: corrVfCourbe,
  stmg_graph_tpl_vf_signe: corrVfCourbe,
  stmg_graph_tpl_vf_variations: corrVfCourbe,
  stmg_graph_tpl_vf_ordonnee: corrVfCourbe,
  stmg_graph_tpl_vf_coef: corrVfCourbe,
  stmg_graph_tpl_vf_equation: corrVfCourbe,
  stmg_graph_tpl_vf_point_droite: corrVfCourbe,
  stmg_graph_tpl_vf_barre: corrVfStat,
  stmg_graph_tpl_vf_barre_max: corrVfStat,
  stmg_graph_tpl_vf_mediane: corrVfStat,
  stmg_graph_tpl_vf_ecart_iq: corrVfStat,
};
