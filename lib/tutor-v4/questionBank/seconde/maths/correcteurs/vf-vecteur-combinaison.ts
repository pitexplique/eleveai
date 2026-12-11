// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des combinaisons de
// vecteurs (seconde) : on relit les flèches u, v, w du repère et la phrase, et
// on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";
import { N, flecheLue } from "./vf-vecteurs-plan";

type V = { x: number; y: number };
const lu = (cv: any, id: string): V | null => {
  const f = flecheLue(cv, id);
  return f ? { x: f.e.x - f.o.x, y: f.e.y - f.o.y } : null;
};
/** « 2\vec{u} - \vec{v} », « -\vec{u} », « 3\vec{u} » : les coefficients de u et de v. */
function coefficients(s: string): [number, number] | null {
  const m = s.trim().match(/^(-?)(\d*)\\vec\{u\}(?: ([+-]) (\d*)\\vec\{v\})?$/);
  if (!m) return null;
  const a = (m[1] ? -1 : 1) * (m[2] ? Number(m[2]) : 1);
  const b = m[3] ? (m[3] === "-" ? -1 : 1) * (m[4] ? Number(m[4]) : 1) : 0;
  return [a, b];
}

function corrVfComb(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const p: string[] = [];
  if (cv.titre !== "u en bleu, v en orange, w en vert") p.push("le dessin doit dire quelle flèche est u, v, w");
  const u = lu(cv, "u"), v = lu(cv, "v") ?? { x: 0, y: 0 }, w = lu(cv, "w");
  if (!u) return ["pas de flèche u"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(/^Vrai ou faux : \$\\vec\{w\} = ([^$]+)\$\.$/))) {
    const c = coefficients(m[1]);
    if (!c) return conclure(q, null, [`combinaison illisible : ${m[1]}`]);
    if (!w) return ["pas de flèche w"];
    if (c[1] && !lu(cv, "v")) return ["pas de flèche v"];
    vrai = eg(c[0] * u.x + c[1] * v.x, w.x) && eg(c[0] * u.y + c[1] * v.y, w.y);
  } else if ((m = t.match(new RegExp(`^Vrai ou faux : \\$([^$]+)\\$ a pour coordonnées \\$\\(${N}\\\\,;${N}\\)\\$`)))) {
    const c = coefficients(m[1]);
    if (!c) return conclure(q, null, [`combinaison illisible : ${m[1]}`]);
    if (!lu(cv, "v")) return ["pas de flèche v"];
    vrai = eg(c[0] * u.x + c[1] * v.x, nb(m[2])) && eg(c[0] * u.y + c[1] * v.y, nb(m[3]));
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_vecteur_combinaison_lineaire_tpl_vf_multiple": corrVfComb,
  "2de_vecteur_combinaison_lineaire_tpl_vf_somme": corrVfComb,
  "2de_vecteur_combinaison_lineaire_tpl_vf_combinaison": corrVfComb,
  "2de_vecteur_combinaison_lineaire_tpl_vf_coordonnees": corrVfComb,
};
