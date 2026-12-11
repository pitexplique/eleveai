// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « fonctions :
// vocabulaire » (seconde) : on relit la courbe tracée (ligne brisée) et la phrase,
// et on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, fonctionDeCourbe, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrVfFv(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère avec la courbe"];
  const f = fonctionDeCourbe(cv, "f");
  if (!f) return ["pas de courbe f"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`\\$f\\(${N}\\) = ${N}\\$`)))) vrai = eg(f(nb(m[1])), nb(m[2]));
  else if ((m = t.match(new RegExp(`\\$${N}\\$ est un antécédent de \\$${N}\\$`)))) vrai = eg(f(nb(m[1])), nb(m[2]));
  else if ((m = t.match(new RegExp(`\\$f\\(x\\) = ${N}\\$ a (\\d+) solution`)))) {
    // On compte, de 0,01 en 0,01, les passages de la courbe par la hauteur k.
    const k = nb(m[1]);
    const pts: { x: number; y: number }[] = cv.courbes.find((c: any) => c.id === "f").points;
    let n = 0;
    for (const p of pts) if (eg(p.y, k)) n++;
    for (let i = 0; i + 1 < pts.length; i++) if ((pts[i].y - k) * (pts[i + 1].y - k) < 0) n++;
    if (pts.some((p, i) => i + 1 < pts.length && eg(p.y, k) && eg(pts[i + 1].y, k))) return conclure(q, null, ["palier à la hauteur k : infinité de solutions"]);
    vrai = n === Number(m[2]);
  } else if ((m = t.match(new RegExp(`\\$([fg])\\(${N}\\) > ([fg])\\(${N}\\)\\$`)))) {
    const g = fonctionDeCourbe(cv, "g");
    if (!g) return ["pas de courbe g"];
    const h = (n: string) => (n === "f" ? f : g);
    const a = h(m[1])(nb(m[2])), b = h(m[3])(nb(m[4]));
    if (eg(a, b)) return conclure(q, null, ["les deux images sont égales"]);
    if (cv.titre !== "f en bleu, g en orange") return ["le dessin doit dire quelle courbe est f"];
    vrai = a > b;
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_fct_voc_tpl_vf_image: corrVfFv,
  seconde_fct_voc_tpl_vf_antecedent: corrVfFv,
  seconde_fct_voc_tpl_vf_solutions: corrVfFv,
  seconde_fct_voc_tpl_vf_comparer: corrVfFv,
};
