// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque derivation
// (STMG). La courbe se relit avec le moteur commun (vf-automatismes-graphiques.ts) :
// f'(a) y est recalculé sur la COURBE (taux de variation symétrique), jamais lu
// sur la tangente dessinée ; on vérifie en plus que la tangente tracée T est
// bien la tangente en A. Les tableaux se relisent avec vf-fonctions-representation.ts.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, fonctionDeCourbe, pointNomme } from "../../../seconde/maths/correcteurs/vf-outils";
import { corrVfCourbe, derivee } from "./vf-automatismes-graphiques";
import { corrVfTableau } from "./vf-fonctions-representation";

export function corrDer(q: Q): string[] {
  const cv = q.canvas as any;
  const T = (cv?.courbes ?? []).find((k: any) => k.id === "T");
  if (T) {
    const f = fonctionDeCourbe(cv, "f");
    const A = pointNomme(cv, "A");
    if (!f || !A) return conclure(q, null, ["il faut la courbe et le point A"]);
    const pente = derivee(f, A.x);
    if (Math.abs((T.a ?? 0) - pente) > 0.05 || Math.abs((T.a ?? 0) * A.x + (T.b ?? 0) - A.y) > 1e-6) return conclure(q, null, ["la droite T n'est pas la tangente en A"]);
  }
  return corrVfCourbe(q);
}

const COURBE = ["lire", "signe", "horizontale", "reconnaitre", "secante", "taux", "equation", "point_tg", "coef_tg", "signe_courbe", "opt_x", "opt_max", "opt_signe"];
const TABLEAU = ["signe_tableau", "max_tableau", "extremum"];
export const CORRECTEURS: CorrecteursMaths = {
  ...Object.fromEntries(COURBE.map((i) => [`stmg_der_tpl_vf_${i}`, corrDer])),
  ...Object.fromEntries(TABLEAU.map((i) => [`stmg_der_tpl_vf_${i}`, corrVfTableau])),
};
