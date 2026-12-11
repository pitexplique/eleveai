// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des demi-plans (seconde) :
// on relit les droites, leurs côtés hachurés (sens), les points du dessin et la
// phrase, et on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg } from "./vf-outils";

type Dr = { a: number; b: number; c: number; sens?: string };
const verifie = (d: Dr, x: number, y: number) => {
  const v = d.a * x + d.b * y + d.c;
  return d.sens === "<=" ? v <= 0 : d.sens === ">=" ? v >= 0 : d.sens === "<" ? v < 0 : d.sens === ">" ? v > 0 : true;
};
/** « 2x - y + 3 », « -x », « 4 » : les coefficients [x, y, constante]. */
function lineaire(s: string): [number, number, number] | null {
  const t = s.replace(/\s/g, "");
  if (!t || !/^[-+0-9xy]+$/.test(t)) return null;
  const r: [number, number, number] = [0, 0, 0];
  const termes = t.match(/[+-]?[^+-]+/g) ?? [];
  if (termes.join("") !== t) return null;
  for (const k of termes) {
    const m = k.match(/^([+-]?)(\d*)([xy]?)$/);
    if (!m || (!m[2] && !m[3])) return null;
    const v = (m[1] === "-" ? -1 : 1) * (m[2] ? Number(m[2]) : 1);
    r[m[3] === "x" ? 0 : m[3] === "y" ? 1 : 2] += v;
  }
  return r;
}
/** L'inéquation écrite, ramenée à « A x + B y + C op 0 ». */
function inequation(s: string): { A: number; B: number; C: number; op: string } | null {
  const m = s.match(/^(.+?) (\\leq|\\geq|<|>) (.+)$/);
  if (!m) return null;
  const g = lineaire(m[1]), d = lineaire(m[3]);
  if (!g || !d) return null;
  const op = { "\\leq": "<=", "\\geq": ">=", "<": "<", ">": ">" }[m[2]]!;
  return { A: g[0] - d[0], B: g[1] - d[1], C: g[2] - d[2], op };
}
const RETOURNE: Record<string, string> = { "<=": ">=", ">=": "<=", "<": ">", ">": "<" };

function corrVfDp(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "demi_plan") return ["il faut le demi-plan"];
  const p: string[] = [];
  if (!/^Zone hachurée : les solutions/.test(cv.legende ?? "")) p.push("la légende doit dire que la zone hachurée est celle des solutions");
  const D: Dr[] = cv.droites ?? [];
  if (!D.length || D.some((d) => !d.sens)) return ["il faut des droites hachurées"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if (/le point \$A\$ est dans la zone des solutions/.test(t)) {
    const A = (cv.points ?? []).find((k: any) => k.nom === "A");
    if (!A) return ["pas de point A"];
    if (D.some((d) => eg(d.a * A.x + d.b * A.y + d.c, 0))) return conclure(q, null, ["A est sur la frontière"]);
    vrai = D.every((d) => verifie(d, A.x, A.y));
  } else if (/les points de la droite frontière sont solutions/.test(t)) {
    if (D.length !== 1) return ["une seule droite attendue"];
    vrai = D[0].sens === "<=" || D[0].sens === ">=";
  } else if ((m = t.match(/la zone hachurée représente \$([^$]+)\$/))) {
    if (D.length !== 1) return ["une seule droite attendue"];
    const e = inequation(m[1]);
    if (!e) return conclure(q, null, [`inéquation illisible : ${m[1]}`]);
    const d = D[0];
    // Même droite : (A, B, C) = λ (a, b, c) ; λ < 0 retourne le sens.
    const ref = [d.a, d.b, d.c], cl = [e.A, e.B, e.C];
    const i = ref.findIndex((v) => v !== 0);
    const lambda = cl[i] / ref[i];
    if (!lambda || cl.some((v, k) => !eg(v, lambda * ref[k]))) vrai = false;
    else vrai = (lambda > 0 ? e.op : RETOURNE[e.op]) === d.sens;
  } else if ((m = t.match(/le couple \$\((-?\d+)\\,;(-?\d+)\)\$ est solution du système/))) {
    if (D.length !== 2 || cv.zone !== "commune") return ["il faut deux droites et leur zone commune"];
    const [x, y] = [Number(m[1]), Number(m[2])];
    if (Math.abs(x) > 6 || Math.abs(y) > 6) p.push("le point sort du dessin");
    vrai = D.every((d) => verifie(d, x, y));
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_demi_plan_couple_solution_tpl_vf_point": corrVfDp,
  "2de_demi_plan_representer_tpl_vf_frontiere": corrVfDp,
  "2de_demi_plan_representer_tpl_vf_inequation": corrVfDp,
  "2de_demi_plan_systeme_tpl_vf_couple": corrVfDp,
};
