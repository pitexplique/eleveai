// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des composées de
// transformations (seconde) : on relit centres, axes, flèche et points du repère
// (et les rapports écrits dans le titre), on compose nous-mêmes, et on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, pointNomme } from "./vf-outils";
import { flecheLue } from "./vf-vecteurs-plan";

type P = { x: number; y: number };
const sym = (M: P, C: P): P => ({ x: 2 * C.x - M.x, y: 2 * C.y - M.y });
const meme = (a: P, b: P) => eg(a.x, b.x) && eg(a.y, b.y);

function corrVfComp(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const t = q.text;
  const p: string[] = [];
  const M = pointNomme(cv, "M"), N = pointNomme(cv, "N");
  let vrai: boolean | null = null;
  if (/\$s_J \\circ s_I\$ envoie \$M\$ sur \$N\$/.test(t)) {
    const I = pointNomme(cv, "I"), J = pointNomme(cv, "J");
    if (!I || !J || !M || !N) return ["il faut I, J, M et N"];
    if (!/^s_I puis s_J/.test(cv.titre ?? "")) p.push("le titre doit dire l'ordre des symétries");
    vrai = meme(sym(sym(M, I), J), N);
  } else if (/\$s_J \\circ s_I\$ est la translation de vecteur \$\\vec\{u\}\$/.test(t)) {
    const I = pointNomme(cv, "I"), J = pointNomme(cv, "J");
    const f = flecheLue(cv, "u");
    if (!I || !J || !f) return ["il faut I, J et la flèche u"];
    // L'image d'un point quelconque : M + u.
    const O = { x: 0, y: 0 };
    const img = sym(sym(O, I), J);
    vrai = meme(img, { x: f.e.x - f.o.x, y: f.e.y - f.o.y });
  } else if (/\$s_\{d'\} \\circ s_d\$ envoie \$M\$ sur \$N\$/.test(t)) {
    const axe = (id: string) => {
      const c = (cv.courbes ?? []).find((k: any) => k.id === id);
      return c && eg(c.points[0].x, c.points[c.points.length - 1].x) ? c.points[0].x : null;
    };
    const a = axe("d"), b = axe("d'");
    if (a === null || b === null || !M || !N) return ["il faut deux axes verticaux d, d', et M, N"];
    if (cv.titre !== "s_d puis s_d' : d en bleu, d' en orange") p.push("le titre doit dire quel axe est d");
    const M1 = { x: 2 * a - M.x, y: M.y };
    vrai = meme({ x: 2 * b - M1.x, y: M1.y }, N);
  } else if (/\$h_2 \\circ h_1\$ envoie \$M\$ sur \$N\$/.test(t)) {
    const O = pointNomme(cv, "O");
    const r = (cv.titre ?? "").replace(/−/g, "-").match(/^h₁ : centre O, rapport (-?\d+) ; h₂ : centre O, rapport (-?\d+)$/);
    if (!O || !M || !N || !r) return ["il faut O, M, N et les deux rapports dans le titre"];
    const k = Number(r[1]) * Number(r[2]);
    vrai = meme({ x: O.x + k * (M.x - O.x), y: O.y + k * (M.y - O.y) }, N);
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_composee_symetries_tpl_vf_centres": corrVfComp,
  "2de_composee_symetries_tpl_vf_translation": corrVfComp,
  "2de_composee_symetries_tpl_vf_axes": corrVfComp,
  "2de_composee_homotheties_tpl_vf_homotheties": corrVfComp,
};
