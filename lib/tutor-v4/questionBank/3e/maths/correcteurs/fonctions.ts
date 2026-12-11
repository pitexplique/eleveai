// Correcteurs des vrai/faux SUR LE DESSIN de fonctions.bank.ts (11/12/2026) : on relit
// la courbe (type, a, b, c) ou le tableau de valeurs, puis la phrase, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { formeVraiFaux, verdict, nb, NB, egal } from "./vf-commun";

function corrVfFonction(q: TutorGeneratedQuestionV4): string[] {
  const cv = q.canvas as any;
  const p = formeVraiFaux(q);
  if (!cv) return p;
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (cv.kind === "fonctionGraphique") {
    const c = cv.courbes?.[0];
    if (!c || cv.courbes.length !== 1) return [...p, "une seule courbe attendue"];
    if ((cv.points ?? []).length) p.push("un point marqué écrirait la réponse");
    if ((cv.misesEnEvidence ?? []).some((e: any) => e.horizontale)) p.push("le pointillé horizontal donne la réponse");
    const f = (x: number) => (c.type === "quadratique" ? c.a * x * x + (c.b ?? 0) * x + (c.c ?? 0) : c.type === "affine" ? c.a * x + (c.b ?? 0) : c.type === "lineaire" ? c.a * x : NaN);
    const lisible = (x: number) => x >= cv.xmin && x <= cv.xmax && f(x) >= cv.ymin && f(x) <= cv.ymax && Number.isInteger(x) && Number.isInteger(f(x));
    if ((m = t.match(new RegExp(String.raw`f\((${NB})\) = (${NB})\.$|l'image de (${NB}) est (${NB})\.$`)))) {
      const x = nb(m[1] ?? m[3]), y = nb(m[2] ?? m[4]);
      if (!lisible(x)) p.push(`f(${x}) ne se lit pas sur le dessin`);
      vrai = egal(f(x), y);
    } else if ((m = t.match(new RegExp(String.raw`(${NB}) est un antécédent de (${NB})\.$`)))) {
      const x = nb(m[1]), y = nb(m[2]);
      if (y < cv.ymin || y > cv.ymax || x < cv.xmin || x > cv.xmax) p.push("hors du cadre");
      vrai = egal(f(x), y);
    } else if ((m = t.match(/cette fonction (est|n'est pas) linéaire\.$/))) {
      const lin = c.type === "lineaire" || (c.type === "affine" && !c.b);
      vrai = m[1] === "est" ? lin : !lin;
    }
  } else if (cv.kind === "fonction_tableau") {
    const xs: number[] = cv.xValues, ys: number[] = cv.yValues;
    if (ys.some((y) => typeof y !== "number")) p.push("case vide dans le tableau");
    if (cv.highlightIndex !== undefined) p.push("colonne mise en évidence");
    if ((m = t.match(new RegExp(String.raw`f\((${NB})\) = (${NB})\.$`)))) {
      const x = nb(m[1]), y = nb(m[2]);
      const i = xs.findIndex((v) => egal(v, x));
      if (i >= 0) vrai = egal(ys[i], y);
      else if (xs.some((v, k) => egal(v, y) && egal(ys[k], x))) vrai = false; // lu à l'envers
    }
  }
  return [...p, ...verdict(q, vrai)];
}

export const CORRECTEURS: CorrecteursMaths = {
  fonction_graphique_tpl_vf_image: corrVfFonction,
  fonction_antecedent_tpl_vf_courbe: corrVfFonction,
  fonction_tableau_tpl_vf_lire: corrVfFonction,
  fonction_affine_lineaire_tpl_vf_origine: corrVfFonction,
};
