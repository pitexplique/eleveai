// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// automatismes-terminale (STMG) : la tangente se contrôle comme en dérivation
// (corrDer : f'(a) recalculé sur la courbe) ; le nuage des termes d'une suite
// se relit point par point (abscisse n, ordonnée u_n).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";
import { N } from "./vf-automatismes-graphiques";
import { corrDer } from "./vf-derivation";

function corrSuite(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique" || (cv.courbes ?? []).length) return ["il faut le nuage des termes, sans courbe"];
  const pts = [...(cv.points ?? [])].sort((a: any, b: any) => a.x - b.x);
  if (pts.some((p: any, i: number) => p.x !== i || p.label)) return conclure(q, null, ["les points doivent être u_0, u_1… sans étiquette"]);
  const u: number[] = pts.map((p: any) => p.y);
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(`\\$u_\\{(\\d+)\\} = ${N}\\$`)))) return conclure(q, u[Number(m[1])] === undefined ? null : eg(u[Number(m[1])], nb(m[2])));
  if ((m = t.match(/la suite \$\(u_n\)\$ est (croissante|décroissante)/))) {
    const s = m[1] === "croissante" ? 1 : -1;
    return conclure(q, u.every((v, i) => i === 0 || s * (v - u[i - 1]) > 0));
  }
  if ((m = t.match(new RegExp(`la suite est géométrique de raison \\$${N}\\$`)))) {
    const r = nb(m[1]);
    return conclure(q, u.every((v, i) => i === 0 || eg(v, u[i - 1] * r)));
  }
  return conclure(q, null);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_autoT_tpl_vf_derivee: corrDer,
  stmg_autoT_tpl_vf_coef: corrDer,
  stmg_autoT_tpl_vf_signe: corrDer,
  stmg_autoT_tpl_vf_terme: corrSuite,
  stmg_autoT_tpl_vf_sens: corrSuite,
  stmg_autoT_tpl_vf_geo: corrSuite,
};
