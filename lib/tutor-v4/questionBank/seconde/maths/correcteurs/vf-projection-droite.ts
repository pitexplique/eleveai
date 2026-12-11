// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de la projection sur une
// droite parallèlement à une autre (seconde) : on relit (d), la direction (δ) et
// les points du repère, on projette nous-mêmes, et on décide si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb, pointNomme } from "./vf-outils";

type P = { x: number; y: number };
const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrVfProj(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const p: string[] = [];
  if (cv.titre !== "(d) en bleu, direction (δ) en rouge") p.push("le dessin doit dire quelle droite est (d)");
  const cd = (cv.courbes ?? []).find((c: any) => c.id === "d"), cw = (cv.courbes ?? []).find((c: any) => c.id === "delta");
  if (!cd || !cw) return ["il faut (d) et (δ)"];
  const D0: P = cd.points[0], D1: P = cd.points[cd.points.length - 1];
  const u = { x: D1.x - D0.x, y: D1.y - D0.y };
  const w = { x: cw.points[1].x - cw.points[0].x, y: cw.points[1].y - cw.points[0].y };
  const det = u.x * w.y - u.y * w.x;
  if (eg(det, 0)) return ["(δ) est parallèle à (d) : pas de projection"];
  /** P + t w sur (d) : (P + t w − D0) × u = 0. */
  const proj = (X: P): P => {
    const t = ((D0.x - X.x) * u.y - (D0.y - X.y) * u.x) / (w.x * u.y - w.y * u.x);
    return { x: X.x + t * w.x, y: X.y + t * w.y };
  };
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if (/\$M'\$ est le projeté de \$M\$ sur \$\(d\)\$ parallèlement à \$\(\\delta\)\$/.test(t)) {
    const M = pointNomme(cv, "M"), M1 = pointNomme(cv, "M'");
    if (!M || !M1) return ["il faut M et M'"];
    const J = proj(M);
    vrai = eg(J.x, M1.x) && eg(J.y, M1.y);
  } else if (/\$A\$ et \$B\$ ont le même projeté sur \$\(d\)\$/.test(t)) {
    const A = pointNomme(cv, "A"), B = pointNomme(cv, "B");
    if (!A || !B) return ["il faut A et B"];
    const [A1, B1] = [proj(A), proj(B)];
    vrai = eg(A1.x, B1.x) && eg(A1.y, B1.y);
  } else if ((m = t.match(new RegExp(`les projetés de \\$A\\$ et \\$B\\$ sont distants de \\$${N}\\$`)))) {
    const A = pointNomme(cv, "A"), B = pointNomme(cv, "B");
    if (!A || !B) return ["il faut A et B"];
    const [A1, B1] = [proj(A), proj(B)];
    vrai = eg(Math.hypot(A1.x - B1.x, A1.y - B1.y), nb(m[1]));
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_projection_parallele_tpl_vf_image": corrVfProj,
  "2de_projection_parallele_tpl_vf_meme": corrVfProj,
  "2de_projection_parallele_tpl_vf_longueur": corrVfProj,
};
