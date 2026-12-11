// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « réels et
// intervalles » (seconde) : on relit la droite graduée (intervalle et crochets,
// point placé) et la phrase, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
type Iv = { de?: number; a?: number; deInclus?: boolean; aInclus?: boolean };

const dans = (iv: Iv, x: number) =>
  (iv.de === undefined || x > iv.de || (x === iv.de && !!iv.deInclus)) && (iv.a === undefined || x < iv.a || (x === iv.a && !!iv.aInclus));

/** Lit « [2\,;5[ », « ]-\infty\,;3] », « [1\,;+\infty[ ». */
function lireIv(s: string): Iv | null {
  const m = s.match(/^([[\]])(-?\d+|-\\infty)\\,;(-?\d+|\+\\infty)([[\]])$/);
  if (!m) return null;
  const iv: Iv = {};
  if (m[2] !== "-\\infty") { iv.de = Number(m[2]); iv.deInclus = m[1] === "["; } else if (m[1] !== "]") return null;
  if (m[3] !== "+\\infty") { iv.a = Number(m[3]); iv.aInclus = m[4] === "]"; } else if (m[4] !== "[") return null;
  return iv;
}

function corrVfRi(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "number_line") return ["il faut la droite graduée"];
  const p: string[] = [];
  const t = q.text;
  let m: RegExpMatchArray | null;
  const iv: Iv | undefined = cv.intervalles?.[0];
  if ((m = t.match(/^Vrai ou faux : \$(-?\d+) \\in I\$\.$/))) {
    if (!iv || cv.intervalles[0].label !== "I") return ["il faut l'intervalle I dessiné"];
    return conclure(q, dans(iv, Number(m[1])), p);
  }
  if ((m = t.match(/^Vrai ou faux : l'intervalle bleu est \$(.+)\$\.$/))) {
    if (!iv) return ["il faut l'intervalle dessiné"];
    const dit = lireIv(m[1]);
    if (!dit) return conclure(q, null, [...p, `intervalle non lu : ${m[1]}`]);
    const meme = dit.de === iv.de && dit.a === iv.a && (iv.de === undefined || !!dit.deInclus === !!iv.deInclus) && (iv.a === undefined || !!dit.aInclus === !!iv.aInclus);
    return conclure(q, meme, p);
  }
  if ((m = t.match(new RegExp(`^Vrai ou faux : le point \\$A\\$ a pour abscisse \\$${N}\\$\\.$`)))) {
    const A = (cv.points ?? []).find((x: any) => x.label === "A");
    if (!A) return ["il faut le point A"];
    if (A.below) p.push("le dessin écrit l'abscisse de A");
    const pas = cv.minorStep;
    if (!pas || Math.abs(A.value / pas - Math.round(A.value / pas)) > 1e-9) p.push("A n'est pas sur une graduation");
    return conclure(q, eg(nb(m[1]), A.value), p);
  }
  if ((m = t.match(/^Vrai ou faux : le segment bleu, ce sont les \$x\$ tels que \$\|x ([+-]) (\d+)\| \\leqslant (\d+)\$\.$/))) {
    if (!iv || iv.de === undefined || iv.a === undefined || !iv.deInclus || !iv.aInclus) return ["il faut un segment fermé"];
    const c = (m[1] === "-" ? 1 : -1) * Number(m[2]);
    const r = Number(m[3]);
    return conclure(q, eg(c - r, iv.de) && eg(c + r, iv.a), p);
  }
  return conclure(q, null, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_reels_tpl_vf_appartient: corrVfRi,
  seconde_reels_tpl_vf_ecriture: corrVfRi,
  seconde_reels_tpl_vf_abscisse: corrVfRi,
  seconde_reels_tpl_vf_absolue: corrVfRi,
};
