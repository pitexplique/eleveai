// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « modéliser par une
// fonction » (seconde) : on relit la droite du coût, la courbe de l'aire ou les
// deux droites des formules A et B, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, fonctionDeCourbe, nb, pointNomme } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function repere(q: Q): any {
  const cv = q.canvas as any;
  return cv?.kind === "fonctionGraphique" ? cv : null;
}

/** Le montant fixe = le coût lu en x = 0. */
function corrFixe(q: Q): string[] {
  const cv = repere(q);
  const f = cv && fonctionDeCourbe(cv, "f");
  const m = q.text.match(new RegExp(`le montant fixe vaut \\$${N}\\$ €`));
  if (!f || !m) return conclure(q, null);
  return conclure(q, eg(f(0), nb(m[1])));
}

/** f(x0) lu sur la droite du coût. */
function corrCout(q: Q): string[] {
  const cv = repere(q);
  const f = cv && fonctionDeCourbe(cv, "f");
  const m = q.text.match(new RegExp(`\\$f\\(${N}\\) = ${N}\\$`));
  if (!f || !m) return conclure(q, null);
  const y = f(nb(m[1]));
  if (Number.isNaN(y)) return conclure(q, null, ["x hors du tracé"]);
  return conclure(q, eg(y, nb(m[2])));
}

/** Le point le plus haut de la courbe de l'aire. */
function corrAire(q: Q): string[] {
  const cv = repere(q);
  const pts: { x: number; y: number }[] = (cv?.courbes ?? []).find((c: any) => c.id === "A")?.points ?? [];
  if (pts.length < 3) return ["il faut la courbe de l'aire"];
  const s = pts.reduce((h, p) => (p.y > h.y ? p : h));
  if (s === pts[0] || s === pts[pts.length - 1]) return ["le maximum doit être un sommet intérieur"];
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = q.text.match(new RegExp(`l'aire est maximale pour \\$x = ${N}\\$`)))) vrai = eg(s.x, nb(m[1]));
  else if ((m = q.text.match(new RegExp(`l'aire maximale vaut \\$${N}\\$ m²`)))) vrai = eg(s.y, nb(m[1]));
  return conclure(q, vrai);
}

/** Les droites A et B : même coût au croisement ; A moins chère si elle passe en dessous. */
function corrComparer(q: Q): string[] {
  const cv = repere(q);
  const fA = cv && fonctionDeCourbe(cv, "A"), fB = cv && fonctionDeCourbe(cv, "B");
  if (!fA || !fB) return ["il faut les droites A et B"];
  const p: string[] = [];
  for (const [nom, f] of [["A", fA], ["B", fB]] as const) {
    const k = pointNomme(cv, nom);
    if (!k || !eg(f(k.x), k.y)) p.push(`l'étiquette ${nom} doit être sur sa droite`);
  }
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = q.text.match(new RegExp(`les deux formules coûtent autant pour \\$x = ${N}\\$`)))) vrai = eg(fA(nb(m[1])), fB(nb(m[1])));
  else if ((m = q.text.match(new RegExp(`pour \\$x = ${N}\\$, la formule A est moins chère`)))) vrai = fA(nb(m[1])) < fB(nb(m[1])) - 1e-9;
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_fonction_modeliser_tpl_vf_fixe": corrFixe,
  "2de_fonction_modeliser_tpl_vf_cout": corrCout,
  "2de_fonction_modeliser_tpl_vf_aire": corrAire,
  "2de_fonction_modeliser_tpl_vf_comparer": corrComparer,
};
