// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « fonctions
// homographiques et partie entière » (seconde) : on relit les deux branches de
// l'hyperbole (le trou entre elles = la valeur interdite) ou les marches de
// l'escalier (point plein, point creux), et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, domaineDeCourbe, eg, fonctionDeCourbe, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrHom(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const f1 = fonctionDeCourbe(cv, "f1"), f2 = fonctionDeCourbe(cv, "f2");
  if (!f1 || !f2) return ["il faut les deux branches"];
  const [, b1] = domaineDeCourbe(cv, "f1"), [a2] = domaineDeCourbe(cv, "f2");
  if (!(b1 < a2)) return ["les branches doivent être séparées"];
  // La valeur interdite : le milieu du trou, où les deux branches partent à l'infini en sens contraires.
  const al = (b1 + a2) / 2;
  if (!((f1(b1) - f1(b1 - 0.5)) * (f2(a2 + 0.5) - f2(a2)) > 0)) return ["les branches ne ressemblent pas à une hyperbole"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`\\$f\\$ n'est pas définie en \\$x = ${N}\\$`)))) vrai = eg(nb(m[1]), al);
  else if ((m = t.match(new RegExp(`\\$f\\(${N}\\) = ${N}\\$`)))) {
    const x = nb(m[1]);
    const y = x < al ? f1(x) : f2(x);
    if (Number.isNaN(y)) return conclure(q, null, ["x hors des branches tracées"]);
    vrai = eg(y, nb(m[2]));
  }
  return conclure(q, vrai);
}

function corrPartieEntiere(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const m = q.text.match(new RegExp(`\\$E\\(${N}\\) = ${N}\\$`));
  if (!m) return conclure(q, null);
  const v = nb(m[1]);
  // La marche au-dessus de v : un palier [p ; q[ du dessin, plein en p, creux en q.
  const marche = (cv.courbes ?? []).find((c: any) => c.points?.length === 2 && c.points[0].x <= v && v < c.points[1].x && c.points[0].y === c.points[1].y);
  if (!marche) return ["pas de marche au-dessus de v"];
  const [p, r] = marche.points;
  const pts = cv.points ?? [];
  if (!pts.some((k: any) => k.x === p.x && k.y === p.y && !k.ouvert) || !pts.some((k: any) => k.x === r.x && k.y === r.y && k.ouvert)) return ["la marche doit être pleine à gauche, creuse à droite"];
  // La marche du dessin doit être celle de la partie entière : hauteur = son début entier.
  if (!(Number.isInteger(p.x) && p.y === p.x && r.x === p.x + 1)) return ["l'escalier n'est pas celui de E(x)"];
  return conclure(q, eg(p.y, nb(m[2])));
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_fct_homographique_tpl_vf_interdite": corrHom,
  "2de_fct_homographique_tpl_vf_image": corrHom,
  "2de_fct_partie_entiere_tpl_vf_lire": corrPartieEntiere,
};
