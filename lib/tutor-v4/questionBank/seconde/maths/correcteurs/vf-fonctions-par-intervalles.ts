// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « fonctions par
// intervalles » (seconde) : on relit la ligne brisée, les paliers de l'escalier
// (point plein, point creux) ou le V de |ax + b|, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, fonctionDeCourbe, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function repere(q: Q): any {
  const cv = q.canvas as any;
  return cv?.kind === "fonctionGraphique" ? cv : null;
}

/** f(x0) = y lu sur la ligne brisée. */
function corrImage(q: Q): string[] {
  const cv = repere(q);
  if (!cv) return ["il faut un repère"];
  const f = fonctionDeCourbe(cv, "f");
  const m = q.text.match(new RegExp(`\\$f\\(${N}\\) = ${N}\\$`));
  if (!f || !m) return conclure(q, null);
  const y = f(nb(m[1]));
  if (Number.isNaN(y)) return conclure(q, null, ["x hors du tracé"]);
  return conclure(q, eg(y, nb(m[2])));
}

/** f(x) lu sur l'escalier : le point plein à la borne, sinon le palier au-dessus de x. */
function corrPalier(q: Q): string[] {
  const cv = repere(q);
  if (!cv) return ["il faut un repère"];
  const m = q.text.match(new RegExp(`\\$f\\(${N}\\) = ${N}\\$`));
  if (!m) return conclure(q, null);
  const x = nb(m[1]);
  const pts: any[] = cv.points ?? [];
  const p: string[] = [];
  // Chaque palier : horizontal, creux à gauche, plein à droite.
  for (const c of cv.courbes ?? []) {
    const [g, d] = c.points ?? [];
    if (!g || !d || g.y !== d.y) return ["un palier doit être horizontal"];
    if (!pts.some((k) => k.x === g.x && k.y === g.y && k.ouvert) || !pts.some((k) => k.x === d.x && k.y === d.y && !k.ouvert)) p.push("palier sans point creux à gauche et plein à droite");
  }
  const pleins = pts.filter((k) => !k.ouvert && eg(k.x, x));
  let y: number;
  if (pleins.length > 1) return ["deux points pleins à la même abscisse"];
  if (pleins.length === 1) y = pleins[0].y;
  else {
    const c = (cv.courbes ?? []).find((c: any) => c.points[0].x < x && x < c.points[1].x);
    if (!c) return conclure(q, null, ["x hors des paliers"]);
    y = c.points[0].y;
  }
  return conclure(q, eg(y, nb(m[2])), p);
}

/** Le coefficient directeur du segment [a ; b] de la ligne brisée. */
function corrCoef(q: Q): string[] {
  const cv = repere(q);
  if (!cv) return ["il faut un repère"];
  const m = q.text.match(new RegExp(`sur \\$\\[${N}\\\\,;${N}\\]\\$, le coefficient directeur vaut \\$${N}\\$`));
  const pts: { x: number; y: number }[] = (cv.courbes ?? []).find((c: any) => c.id === "f")?.points ?? [];
  if (!m) return conclure(q, null);
  const a = nb(m[1]), b = nb(m[2]);
  const i = pts.findIndex((k) => k.x === a);
  if (i < 0 || pts[i + 1]?.x !== b) return conclure(q, null, ["[a ; b] n'est pas un segment du tracé"]);
  return conclure(q, eg((pts[i + 1].y - pts[i].y) / (b - a), nb(m[3])));
}

/** Le minimum du V : la plus basse des extrémités de ses segments. */
function corrSommet(q: Q): string[] {
  const cv = repere(q);
  if (!cv) return ["il faut un repère"];
  const pts: { x: number; y: number }[] = (cv.courbes ?? []).find((c: any) => c.id === "f")?.points ?? [];
  if (pts.length !== 3 || !(pts[1].y < pts[0].y && pts[1].y < pts[2].y)) return ["il faut un V pointe en bas"];
  const s = pts[1];
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = q.text.match(new RegExp(`\\$f\\$ atteint son minimum en \\$x = ${N}\\$`)))) vrai = eg(s.x, nb(m[1]));
  else if ((m = q.text.match(new RegExp(`le minimum de \\$f\\$ vaut \\$${N}\\$`)))) vrai = eg(s.y, nb(m[1]));
  return conclure(q, vrai);
}

/** f(x) = |px + q| : on compare la formule au V tracé, en plusieurs abscisses. */
function corrExpression(q: Q): string[] {
  const cv = repere(q);
  if (!cv) return ["il faut un repère"];
  const f = fonctionDeCourbe(cv, "f");
  const pts: { x: number; y: number }[] = (cv.courbes ?? []).find((c: any) => c.id === "f")?.points ?? [];
  const m = q.text.match(/\$f\(x\) = \|(\d*)x ([+-]) (\d+)\|\$/);
  if (!f || !m || pts.length < 2) return conclure(q, null);
  const p = m[1] === "" ? 1 : Number(m[1]);
  const r = (m[2] === "-" ? -1 : 1) * Number(m[3]);
  const g = (x: number) => Math.abs(p * x + r);
  const a = pts[0].x, b = pts[pts.length - 1].x;
  let vrai = true;
  for (let i = 0; i <= 20; i++) {
    const x = a + ((b - a) * i) / 20;
    if (!eg(f(x), g(x))) vrai = false;
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_fct_par_intervalles_tpl_vf_image": corrImage,
  "2de_fct_par_intervalles_tpl_vf_palier": corrPalier,
  "2de_fct_par_intervalles_tpl_vf_coef": corrCoef,
  "2de_abs_affine_morceaux_tpl_vf_sommet": corrSommet,
  "2de_abs_affine_morceaux_tpl_vf_expression": corrExpression,
};
