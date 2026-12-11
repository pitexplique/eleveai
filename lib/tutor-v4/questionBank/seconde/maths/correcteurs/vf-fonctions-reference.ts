// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « fonctions de
// référence » (seconde) : on vérifie que la courbe tracée est bien la fonction
// annoncée (points relus), puis on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, fonctionDeCourbe, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

/** La courbe `id` du dessin suit-elle g sur ses points (ou sa formule) ? */
function suit(cv: any, id: string, g: (x: number) => number, xs: number[]): boolean {
  const f = fonctionDeCourbe(cv, id);
  return !!f && xs.every((x) => Math.abs(f(x) - g(x)) < 0.05);
}
const pas = (a: number, b: number) => Array.from({ length: 21 }, (_, i) => a + ((b - a) * i) / 20);

function corrVfRef(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère avec la courbe"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  const carre = (x: number) => x * x;
  if ((m = t.match(new RegExp(`la fonction carré est (croissante|décroissante) sur \\$\\[${N} ; ${N}\\]\\$`)))) {
    if (!suit(cv, "f", carre, pas(-4, 4))) return ["la courbe n'est pas la parabole x²"];
    const a = nb(m[2]), b = nb(m[3]);
    const v = pas(a, b).map(carre);
    const d = v.slice(1).map((y, i) => y - v[i]);
    vrai = m[1] === "croissante" ? d.every((x) => x > 0) : d.every((x) => x < 0);
  } else if ((m = t.match(new RegExp(`l'équation \\$x\\^2 = ${N}\\$ a (aucune solution|une seule solution|deux solutions)`)))) {
    if (!suit(cv, "f", carre, pas(-4, 4))) return ["la courbe n'est pas la parabole x²"];
    const k = nb(m[1]);
    // On compte, de 0,01 en 0,01 sur la courbe tracée, les passages à la hauteur k.
    const f = fonctionDeCourbe(cv, "f")!;
    const v = Array.from({ length: 801 }, (_, i) => f(-4 + i / 100) - k);
    let sols = v.filter((y) => eg(y, 0)).length;
    for (let i = 0; i + 1 < v.length; i++) if (v[i] * v[i + 1] < 0 && !eg(v[i], 0) && !eg(v[i + 1], 0)) sols++;
    const n = ({ "aucune solution": 0, "une seule solution": 1, "deux solutions": 2 } as Record<string, number>)[m[2]];
    vrai = sols === n;
  } else if ((m = t.match(new RegExp(`\\$\\\\sqrt\\{${N}\\} ([<>]) ${N}\\$`)))) {
    if (!suit(cv, "r", Math.sqrt, pas(0, 5)) || !suit(cv, "i", (x) => x, pas(0, 5))) return ["il faut la courbe racine et la droite y = x"];
    const a = nb(m[1]);
    if (!eg(a, nb(m[3]))) return conclure(q, null, ["on compare √a à a"]);
    vrai = m[2] === "<" ? Math.sqrt(a) < a : Math.sqrt(a) > a;
  } else if ((m = t.match(new RegExp(`\\$\\|${N}\\| = ${N}\\$`)))) {
    if (!suit(cv, "f", Math.abs, pas(-5, 5))) return ["la courbe n'est pas celle de |x|"];
    vrai = eg(Math.abs(nb(m[1])), nb(m[2]));
  } else if (/fonction inverse/.test(cv.titre ?? "")) {
    if (!suit(cv, "f1", (x) => 1 / x, pas(-5, -0.2)) || !suit(cv, "f2", (x) => 1 / x, pas(0.2, 5))) return ["la courbe n'est pas l'hyperbole 1/x"];
    if ((m = t.match(new RegExp(`\\$f\\(${N}\\) ([<>]) f\\(${N}\\)\\$`)))) {
      const u = 1 / nb(m[1]), w = 1 / nb(m[3]);
      vrai = m[2] === "<" ? u < w : u > w;
    }
  } else if (/fonction cube/.test(cv.titre ?? "")) {
    const cube = (x: number) => x * x * x;
    if (!suit(cv, "f", cube, pas(-1.6, 1.6))) return ["la courbe n'est pas celle de x³"];
    if ((m = t.match(new RegExp(`\\$f\\(${N}\\) ([<>]) 0\\$`)))) {
      const u = cube(nb(m[1]));
      vrai = m[2] === "<" ? u < 0 : u > 0;
    } else if ((m = t.match(new RegExp(`\\$f\\(${N}\\) ([<>]) f\\(${N}\\)\\$`)))) {
      const u = cube(nb(m[1])), w = cube(nb(m[3]));
      vrai = m[2] === "<" ? u < w : u > w;
    }
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_ref_tpl_vf_carre_sens: corrVfRef,
  seconde_ref_tpl_vf_carre_resoudre: corrVfRef,
  seconde_ref_tpl_vf_inverse: corrVfRef,
  seconde_ref_tpl_vf_racine_comparer: corrVfRef,
  seconde_ref_tpl_vf_cube: corrVfRef,
  seconde_ref_tpl_vf_abs: corrVfRef,
};
