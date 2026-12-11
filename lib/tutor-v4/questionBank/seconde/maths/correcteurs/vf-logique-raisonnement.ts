// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « logique et
// raisonnement » (seconde) : on relit la courbe (ses sommets), la phrase
// (« pour tout », « il existe », contre-exemple) et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, domaineDeCourbe, fonctionDeCourbe } from "./vf-outils";

const REL: Record<string, (u: number, c: number) => boolean> = {
  "\\geqslant": (u, c) => u >= c,
  ">": (u, c) => u > c,
  "\\leqslant": (u, c) => u <= c,
  "<": (u, c) => u < c,
};
const R = "(\\\\geqslant|>|\\\\leqslant|<)";

function corrVfLr(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut la courbe"];
  const f = fonctionDeCourbe(cv, "f");
  const c0 = (cv.courbes ?? []).find((k: any) => k.id === "f");
  if (!f || !c0?.points) return ["il faut la courbe f tracée par points"];
  const [a, b] = domaineDeCourbe(cv, "f");
  const p: string[] = [];
  if (a !== -4 || b !== 4) p.push("la courbe doit aller de −4 à 4");
  if ((cv.points ?? []).length) p.push("aucun point ne doit être écrit");
  // Une ligne brisée : ses extrêmes sont à ses sommets.
  const ys: number[] = c0.points.map((s: any) => s.y);
  const min = Math.min(...ys), max = Math.max(...ys);
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(`^Vrai ou faux : \\$x = (-?\\d+)\\$ est un contre-exemple à « \\$f\\(x\\) ${R} (-?\\d+)\\$ pour tout \\$x\\$ »\\.$`)))) {
    const x = Number(m[1]);
    if (x < a || x > b) return conclure(q, null, [...p, "x hors de la courbe"]);
    return conclure(q, !REL[m[2]](f(x), Number(m[3])), p);
  }
  if ((m = t.match(new RegExp(`^Vrai ou faux : pour tout \\$x\\$ de \\$\\[-4\\\\,;4\\]\\$, \\$f\\(x\\) ${R} (-?\\d+)\\$\\.$`)))) {
    const ok = REL[m[1]];
    return conclure(q, ys.every((y) => ok(y, Number(m![2]))), p);
  }
  if ((m = t.match(/^Vrai ou faux : il existe \$x\$ de \$\[-4\\,;4\]\$ tel que \$f\(x\) = (-?\d+)\$\.$/))) {
    const c = Number(m[1]);
    return conclure(q, c >= min && c <= max, p);
  }
  return conclure(q, null, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_logique_tpl_vf_contre": corrVfLr,
  "2de_logique_tpl_vf_pourtout": corrVfLr,
  "2de_logique_tpl_vf_existe": corrVfLr,
};
