// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des droites perpendiculaires
// (seconde, a × a' = −1) : on relit les droites tracées dans le repère orthonormé
// et la phrase, et on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb, pointNomme } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?|-?\\\\dfrac\\{\\d+\\}\\{\\d+\\})";

function droite(cv: any, id: string): { a: number; b: number } | null {
  const c = (cv?.courbes ?? []).find((k: any) => k.id === id);
  if (!c || c.type !== "affine") return null;
  return { a: c.a ?? 1, b: c.b ?? 0 };
}

function corrVfPerp(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const p: string[] = [];
  // Orthonormé : même étendue sur les deux axes, cadre carré.
  if (cv.xmax - cv.xmin !== cv.ymax - cv.ymin || cv.size?.width !== cv.size?.height) p.push("le repère doit être orthonormé (cadre carré)");
  if (/=/.test(cv.titre ?? "")) p.push(`le titre écrit une équation : ${cv.titre}`);
  const d = droite(cv, "d");
  if (!d) return ["pas de droite d"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`une perpendiculaire à \\$d\\$ a pour coefficient directeur \\$${N}\\$`)))) vrai = eg(d.a * nb(m[1]), -1);
  else if (/les droites \$d\$ et \$d'\$ sont perpendiculaires/.test(t) || /\$d'\$ est la perpendiculaire à \$d\$ passant par \$A\$/.test(t)) {
    const d2 = droite(cv, "d'");
    if (!d2) return ["pas de droite d'"];
    if (cv.titre !== "d en bleu, d' en orange") p.push("le dessin doit dire quelle droite est d");
    vrai = eg(d.a * d2.a, -1);
    if (/passant par/.test(t)) {
      const A = pointNomme(cv, "A");
      if (!A) return ["pas de point A"];
      vrai = vrai && eg(d2.a * A.x + d2.b, A.y);
    }
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_droite_perpendiculaire_coeff_tpl_vf_lues": corrVfPerp,
  "2de_droite_perpendiculaire_coeff_tpl_vf_pente": corrVfPerp,
  "2de_droite_perpendiculaire_coeff_tpl_vf_par_a": corrVfPerp,
};
