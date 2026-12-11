// Correcteurs des vrai/faux SUR LE DESSIN de affine.bank.ts (11/12/2026) : on relit la
// courbe du dessin (type, a, b), puis la phrase, et on décide nous-mêmes. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { formeVraiFaux, verdict, nb, NB, egal } from "./vf-commun";

/** « 2x + 1 », « −x − 3 », « 3x » → { a, b }. */
function lireExpr(s: string): { a: number; b: number } | null {
  const m = s.match(new RegExp(String.raw`^([−-]?)(\d+)?x(?: ([+−]) (\d+))?$`));
  if (!m) return null;
  return { a: (m[1] ? -1 : 1) * (m[2] ? nb(m[2]) : 1), b: m[3] ? (m[3] === "+" ? 1 : -1) * nb(m[4]) : 0 };
}

function corrVfAffine(q: TutorGeneratedQuestionV4): string[] {
  const cv = q.canvas as any;
  const p = formeVraiFaux(q);
  if (!cv) return p;
  if (cv.kind !== "fonctionGraphique") return [...p, `dessin ${cv.kind}`];
  const c = cv.courbes?.[0];
  if (!c || cv.courbes.length !== 1) return [...p, "une seule courbe attendue"];
  if ((cv.points ?? []).length || (cv.misesEnEvidence ?? []).length) p.push("le dessin montre trop (points, pointillés)");
  const droite = c.type === "affine" || c.type === "lineaire";
  const a = c.a ?? 1, b = c.type === "affine" ? c.b ?? 0 : 0;
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(String.raw`l'ordonnée à l'origine vaut (${NB})\.$`)))) {
    if (!droite) return [...p, "pas une droite"];
    if (b < cv.ymin || b > cv.ymax) p.push("ordonnée à l'origine hors du cadre");
    vrai = egal(nb(m[1]), b);
  } else if ((m = t.match(new RegExp(String.raw`le coefficient directeur vaut (${NB})\.$`)))) {
    if (!droite) return [...p, "pas une droite"];
    if (!Number.isInteger(a) || !Number.isInteger(b)) p.push("droite qui ne passe pas par des nœuds");
    vrai = egal(nb(m[1]), a);
  } else if ((m = t.match(/cette droite représente f\(x\) = (.+)\.$/))) {
    if (!droite) return [...p, "pas une droite"];
    const e = lireExpr(m[1]);
    if (!e) return [...p, `expression non lue : ${m[1]}`];
    vrai = egal(e.a, a) && egal(e.b, b);
  } else if ((m = t.match(/cette fonction (est|n'est pas) affine\.$/))) {
    let est = droite;
    if (c.type === "points") {
      const pts = c.points as { x: number; y: number }[];
      const pente = (i: number) => (pts[i + 1].y - pts[i].y) / (pts[i + 1].x - pts[i].x);
      est = pts.slice(0, -1).every((_, i) => egal(pente(i), pente(0)));
    }
    vrai = m[1] === "est" ? est : !est;
  }
  return [...p, ...verdict(q, vrai)];
}

export const CORRECTEURS: CorrecteursMaths = {
  affine_ordonnee_origine_tpl_vf_lire: corrVfAffine,
  affine_coeff_directeur_tpl_vf_lire: corrVfAffine,
  affine_expression_tpl_vf_droite: corrVfAffine,
  affine_reconnaitre_tpl_vf_droite: corrVfAffine,
};
