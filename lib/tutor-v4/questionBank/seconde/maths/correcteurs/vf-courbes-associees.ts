// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « courbes
// associées » (seconde) : on relit Cf (noire) et la courbe g (bleue), on lit la
// formule annoncée, et on vérifie nous-mêmes, point par point, si g la suit.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, domaineDeCourbe, fonctionDeCourbe } from "./vf-outils";

/** La formule lue → la fonction h(x) et son domaine, à partir de f définie sur [a ; b]. */
function lireFormule(e: string, f: (x: number) => number, a: number, b: number): { h: (x: number) => number; d: [number, number] } | null {
  let m: RegExpMatchArray | null;
  if ((m = e.match(/^f\(x\) ([+-]) (\d+)$/))) {
    const k = (m[1] === "-" ? -1 : 1) * Number(m[2]);
    return { h: (x) => f(x) + k, d: [a, b] };
  }
  if ((m = e.match(/^f\(x ([+-]) (\d+)\)$/))) {
    const k = (m[1] === "-" ? -1 : 1) * Number(m[2]);
    return { h: (x) => f(x + k), d: [a - k, b - k] };
  }
  if (e === "-f(x)") return { h: (x) => -f(x), d: [a, b] };
  if (e === "|f(x)|") return { h: (x) => Math.abs(f(x)), d: [a, b] };
  if (e === "f(-x)") return { h: (x) => f(-x), d: [-b, -a] };
  if ((m = e.match(/^(-?\d+)f\(x\)$/))) {
    const k = Number(m[1]);
    return { h: (x) => k * f(x), d: [a, b] };
  }
  if ((m = e.match(/^f\((\d+)x\)$/))) {
    const k = Number(m[1]);
    return { h: (x) => f(k * x), d: [a / k, b / k] };
  }
  return null;
}

function corrVfCa(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const f = fonctionDeCourbe(cv, "f"), g = fonctionDeCourbe(cv, "g");
  if (!f || !g) return ["il faut Cf et la courbe g"];
  const m = q.text.match(/\$g\(x\) = (.+)\$\./);
  if (!m) return conclure(q, null);
  const [a, b] = domaineDeCourbe(cv, "f");
  const lu = lireFormule(m[1], f, a, b);
  if (!lu) return conclure(q, null, [`formule non lue : ${m[1]}`]);
  const [ga, gb] = domaineDeCourbe(cv, "g");
  let vrai = Math.abs(ga - lu.d[0]) < 1e-9 && Math.abs(gb - lu.d[1]) < 1e-9;
  for (let i = 0; i <= 200 && vrai; i++) {
    const x = ga + ((gb - ga) * i) / 200;
    if (Math.abs(g(x) - lu.h(x)) > 1e-6) vrai = false;
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_courbe_translation_tpl_vf_vertical": corrVfCa,
  "2de_courbe_translation_tpl_vf_horizontal": corrVfCa,
  "2de_courbe_dilatation_abs_tpl_vf_symetrie": corrVfCa,
  "2de_courbe_dilatation_abs_tpl_vf_dilatation": corrVfCa,
};
