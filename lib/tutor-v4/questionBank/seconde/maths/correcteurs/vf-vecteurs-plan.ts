// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des vecteurs (seconde) :
// on relit les points nommés et les flèches du repère, puis la phrase, et on
// décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb, pointNomme } from "./vf-outils";

export const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
export type P = { x: number; y: number };

/** La flèche `id` d'un repère : son origine et son extrémité (les deux premiers points). */
export function flecheLue(cv: any, id: string): { o: P; e: P } | null {
  const c = (cv?.courbes ?? []).find((k: any) => k.id === id);
  if (!c || c.type !== "points" || (c.points ?? []).length !== 5) return null;
  return { o: c.points[0], e: c.points[1] };
}
/** Le vecteur XY lu sur le dessin : les points X et Y, et la flèche tracée de X vers Y. */
function vecteur(cv: any, nom: string, p: string[]): P | null {
  const X = pointNomme(cv, nom[0]), Y = pointNomme(cv, nom[1]);
  if (!X || !Y) return null;
  const f = flecheLue(cv, nom);
  if (!f || !eg(f.o.x, X.x) || !eg(f.o.y, X.y) || !eg(f.e.x, Y.x) || !eg(f.e.y, Y.y)) p.push(`la flèche ${nom} ne va pas de ${nom[0]} à ${nom[1]}`);
  return { x: Y.x - X.x, y: Y.y - X.y };
}

function corrVfVec(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const p: string[] = (cv.points ?? []).filter((x: any) => !/^[A-Z]$/.test(x.label ?? "")).map((x: any) => `étiquette suspecte : ${x.label}`);
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`^Vrai ou faux : \\$\\\\overrightarrow\\{AB\\}\\$ a pour coordonnées \\$\\(${N}\\\\,;${N}\\)\\$`)))) {
    const u = vecteur(cv, "AB", p);
    if (!u) return ["il faut A et B"];
    vrai = eg(u.x, nb(m[1])) && eg(u.y, nb(m[2]));
  } else if (/\$\\overrightarrow\{AB\} = \\overrightarrow\{CD\}\$/.test(t)) {
    const u = vecteur(cv, "AB", p), w = vecteur(cv, "CD", p);
    if (!u || !w) return ["il faut A, B, C et D"];
    vrai = eg(u.x, w.x) && eg(u.y, w.y);
  } else if (/sont colinéaires/.test(t)) {
    const u = vecteur(cv, "AB", p), w = vecteur(cv, "CD", p);
    if (!u || !w) return ["il faut A, B, C et D"];
    vrai = eg(u.x * w.y - u.y * w.x, 0);
  } else if ((m = t.match(new RegExp(`\\$\\\\overrightarrow\\{AB\\} \\+ \\\\overrightarrow\\{BC\\}\\$ a pour coordonnées \\$\\(${N}\\\\,;${N}\\)\\$`)))) {
    const u = vecteur(cv, "AB", p), v = vecteur(cv, "BC", p);
    if (!u || !v) return ["il faut A, B et C"];
    vrai = eg(u.x + v.x, nb(m[1])) && eg(u.y + v.y, nb(m[2]));
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_vect_tpl_vf_coordonnees: corrVfVec,
  seconde_vect_tpl_vf_egalite: corrVfVec,
  seconde_vect_tpl_vf_colineaires: corrVfVec,
  seconde_vect_tpl_vf_somme: corrVfVec,
};
