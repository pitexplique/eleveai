// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « expressions
// littérales » (seconde) : on relit les côtés écrits du rectangle, on recalcule
// périmètre, aire ou valeur pour le x donné, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg } from "./vf-outils";
import { lireGrille, memeExpr, valeurExpr } from "./vf-identites-remarquables";

function corrVfEl(q: Q): string[] {
  const cv = q.canvas as any;
  const g = lireGrille(cv);
  if (!g || g.cases.length !== 1) return ["il faut un rectangle, côtés écrits"];
  const P = new Map<string, any>(cv.points.map((p: any) => [p.id, p]));
  const leg = (cv.segments ?? []).filter((s: any) => s.texte);
  const lh = leg.find((s: any) => P.get(s.a).y === P.get(s.b).y);
  const lv = leg.find((s: any) => P.get(s.a).x === P.get(s.b).x);
  if (!lh || !lv) return ["il faut deux côtés écrits"];
  const aire = g.cases[0].aire;
  const perim = (x: number) => 2 * (valeurExpr(lh.texte, x) + valeurExpr(lv.texte, x));
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^Vrai ou faux : le périmètre vaut \$(.+)\$\.$/))) return conclure(q, memeExpr(perim, (x) => valeurExpr(m![1], x)), g.problemes);
  if ((m = t.match(/^Vrai ou faux : l'aire vaut \$(.+)\$\.$/))) return conclure(q, memeExpr(aire, (x) => valeurExpr(m![1], x)), g.problemes);
  if ((m = t.match(/^Vrai ou faux : pour \$x = (\d+)\$, l'aire vaut \$(\d+)\$\.$/))) return conclure(q, eg(aire(Number(m[1])), Number(m[2])), g.problemes);
  return conclure(q, null, g.problemes);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_expr_tpl_vf_perimetre: corrVfEl,
  seconde_expr_tpl_vf_aire: corrVfEl,
  seconde_expr_tpl_vf_valeur: corrVfEl,
};
