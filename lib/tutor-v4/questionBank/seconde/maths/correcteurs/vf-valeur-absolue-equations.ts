// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « équations et
// inéquations avec valeur absolue » (seconde) : on relit le V (sa pointe donne a)
// et la droite orange y = r, on vérifie la phrase, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
/** « x - 2 », « x + 3 », « x » → a. */
function lireA(e: string): number | null {
  if (e === "x") return 0;
  const m = e.match(/^x ([+-]) (\d+)$/);
  return m ? (m[1] === "-" ? 1 : -1) * Number(m[2]) : null;
}

function corrVfVa(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const V = (cv.courbes ?? []).find((c: any) => c.id === "v"), D = (cv.courbes ?? []).find((c: any) => c.id === "r");
  if (V?.type !== "points" || V.points.length !== 3 || D?.type !== "affine" || D.a !== 0) return ["il faut le V et la droite horizontale"];
  const pointe = V.points[1];
  if (pointe.y !== 0 || !eg(V.points[0].y - 0, pointe.x - V.points[0].x) || !eg(V.points[2].y, V.points[2].x - pointe.x)) return ["le V n'est pas celui de |x − a|"];
  const a = pointe.x, r = D.b;
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  const verifier = (e: string, k: string) => lireA(e) === a && eg(nb(k), r);
  if ((m = t.match(new RegExp(`\\$x = ${N}\\$ est solution de \\$\\|(.+)\\| = ${N}\\$`)))) {
    if (!verifier(m[2], m[3])) return ["la phrase et le dessin ne disent pas la même équation"];
    vrai = eg(Math.abs(nb(m[1]) - a), r);
  } else if ((m = t.match(new RegExp(`\\$\\|(.+)\\| = ${N}\\$ a (aucune solution|une seule solution|deux solutions)`)))) {
    if (!verifier(m[1], m[2])) return ["la phrase et le dessin ne disent pas la même équation"];
    // On compte les points communs au V et à la droite : les x de la grille fine où |x − a| = r.
    let n = 0;
    for (let i = -1400; i <= 1400; i++) if (eg(Math.abs(i / 100 - a), r)) n++;
    vrai = n === ({ "aucune solution": 0, "une seule solution": 1, "deux solutions": 2 } as Record<string, number>)[m[3]];
  } else if ((m = t.match(new RegExp(`\\$${N}\\$ est solution de \\$\\|(.+)\\| (<|\\\\leq) ${N}\\$`)))) {
    if (!verifier(m[2], m[4])) return ["la phrase et le dessin ne disent pas la même inéquation"];
    const d = Math.abs(nb(m[1]) - a);
    vrai = m[3] === "<" ? d < r - 1e-9 : d <= r + 1e-9;
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_va_equation_affine_tpl_vf_solution": corrVfVa,
  "2de_va_equation_affine_tpl_vf_nombre": corrVfVa,
  "2de_va_inequation_affine_tpl_vf_solution": corrVfVa,
};
