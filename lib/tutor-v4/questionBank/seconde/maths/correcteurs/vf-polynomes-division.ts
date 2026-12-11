// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « polynômes : racine,
// facteur, division » (seconde) : on relit la courbe de P (ses passages par
// l'axe, son signe, sa hauteur en a), et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, domaineDeCourbe, eg, fonctionDeCourbe, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

/** La courbe de P et son domaine tracé. */
function courbe(q: Q) {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return null;
  const f = fonctionDeCourbe(cv, "P");
  return f ? { f, dom: domaineDeCourbe(cv, "P") } : null;
}
/** P(t), NaN hors du tracé. */
const lire = (c: NonNullable<ReturnType<typeof courbe>>, t: number) => (t < c.dom[0] - 1e-9 || t > c.dom[1] + 1e-9 ? NaN : c.f(t));
/** « x - 2 » → 2 ; « x + 3 » → −3. */
function racineDe(s: string): number | null {
  const m = s.match(/^x ([+-]) (\d+)$/);
  return m ? (m[1] === "-" ? 1 : -1) * Number(m[2]) : null;
}

function corrRacine(q: Q): string[] {
  const c = courbe(q);
  const m = q.text.match(new RegExp(`\\$${N}\\$ est une racine de \\$P\\$`));
  if (!c || !m) return conclure(q, null);
  const y = lire(c, nb(m[1]));
  if (Number.isNaN(y)) return conclure(q, null, ["nombre hors du tracé"]);
  return conclure(q, eg(y, 0));
}

function corrFacteur(q: Q): string[] {
  const c = courbe(q);
  const m = q.text.match(/\$(x [+-] \d+)\$ est un facteur de \$P\(x\)\$/);
  const t = m ? racineDe(m[1]) : null;
  if (!c || t === null) return conclure(q, null);
  const y = lire(c, t);
  if (Number.isNaN(y)) return conclure(q, null, ["a hors du tracé"]);
  return conclure(q, eg(y, 0));
}

function corrSigne(q: Q): string[] {
  const c = courbe(q);
  const m = q.text.match(new RegExp(`\\$P\\(x\\) ([<>]) 0\\$ sur \\$\\]${N}\\\\,;${N}\\[\\$`));
  if (!c || !m) return conclure(q, null);
  const g = nb(m[2]), d = nb(m[3]);
  const ys = Array.from({ length: 19 }, (_, i) => lire(c, g + ((d - g) * (i + 1)) / 20));
  if (ys.some(Number.isNaN)) return conclure(q, null, ["intervalle hors du tracé"]);
  return conclure(q, m[1] === ">" ? ys.every((y) => y > 1e-9) : ys.every((y) => y < -1e-9));
}

function corrReste(q: Q): string[] {
  const c = courbe(q);
  const m = q.text.match(new RegExp(`le reste de la division de \\$P\\$ par \\$(x [+-] \\d+)\\$ vaut \\$${N}\\$`));
  const t = m ? racineDe(m[1]) : null;
  if (!c || !m || t === null) return conclure(q, null);
  const y = lire(c, t);
  if (Number.isNaN(y)) return conclure(q, null, ["a hors du tracé"]);
  return conclure(q, eg(y, nb(m[2])));
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_poly_racine_factoriser_tpl_vf_racine": corrRacine,
  "2de_poly_racine_factoriser_tpl_vf_facteur": corrFacteur,
  "2de_poly_racine_factoriser_tpl_vf_signe": corrSigne,
  "2de_poly_division_tpl_vf_reste": corrReste,
};
