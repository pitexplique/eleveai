// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « fonctions
// affines » (seconde) : on relit la droite tracée (a et b du dessin) et la
// phrase, et on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
const C = "(-?(?:\\\\dfrac\\{1\\}\\{2\\}|\\d+))";

/** ax + b lu en LaTeX : « 2x - 3 », « -x + 1 », « -\dfrac{1}{2}x + 2 ». */
function lireAff(e: string): [number, number] | null {
  const m = e.match(/^(-?)(\\dfrac\{1\}\{2\}|\d+)?x(?: ([+-]) (\d+))?$/);
  if (!m) return null;
  const a = (m[1] ? -1 : 1) * (m[2] ? nb(m[2]) : 1);
  const b = m[3] ? (m[3] === "-" ? -1 : 1) * Number(m[4]) : 0;
  return [a, b];
}

function corrVfAff(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère avec la droite"];
  const c = (cv.courbes ?? []).find((k: any) => k.id === "f");
  if (c?.type !== "affine") return ["pas de droite f"];
  if ((cv.points ?? []).length) return ["le dessin ne doit porter aucun point écrit"];
  const a: number = c.a, b: number = c.b;
  const f = (x: number) => a * x + b;
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`\\$f\\(${N}\\) = ${N}\\$`)))) vrai = eg(f(nb(m[1])), nb(m[2]));
  else if ((m = t.match(new RegExp(`le coefficient directeur de la droite est \\$${C}\\$`)))) vrai = eg(nb(m[1]), a);
  else if ((m = t.match(/c'est la droite de \$f\(x\) = (.+)\$\./))) {
    const e = lireAff(m[1]);
    if (!e) return conclure(q, null, [`expression non lue : ${m[1]}`]);
    vrai = eg(e[0], a) && eg(e[1], b);
  } else if ((m = t.match(new RegExp(`\\$f\\(x\\) ([<>]) 0\\$ pour tout \\$x ([<>]) ${N}\\$`)))) {
    // On teste la phrase sur la droite : tous les x du côté annoncé, de 0,01 en 0,01, jusqu'à 20 unités.
    const s = m[1] === ">" ? 1 : -1, d = m[2] === ">" ? 1 : -1, r = nb(m[3]);
    let ok = true;
    for (let k = 1; k <= 2000 && ok; k++) if (f(r + (d * k) / 100) * s <= 0) ok = false;
    vrai = ok;
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_aff_tpl_vf_image: corrVfAff,
  seconde_aff_tpl_vf_coef: corrVfAff,
  seconde_aff_tpl_vf_expression: corrVfAff,
  seconde_aff_tpl_vf_signe: corrVfAff,
};
