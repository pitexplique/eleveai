// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des droites (seconde) :
// on relit la ou les droites tracées sur le repère et la phrase, et on décide
// nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?|-?\\\\dfrac\\{\\d+\\}\\{\\d+\\})";

/** La droite `id` du repère : y = a x + b. */
function droite(cv: any, id: string): { a: number; b: number } | null {
  const c = (cv?.courbes ?? []).find((k: any) => k.id === id);
  if (!c || c.type !== "affine") return null;
  return { a: c.a ?? 1, b: c.b ?? 0 };
}
/** « y = 2x - 1 », « y = -\dfrac{1}{2}x + 3 », « y = -x » relue. */
function equation(s: string): { a: number; b: number } | null {
  const m = s.match(/^y = (-?)(\\dfrac\{(\d+)\}\{(\d+)\}|\d+)?x(?: ([+-]) (\d+))?$/);
  if (!m) return null;
  const v = m[2] ? (m[3] ? Number(m[3]) / Number(m[4]) : Number(m[2])) : 1;
  return { a: (m[1] ? -1 : 1) * v, b: m[5] ? (m[5] === "-" ? -1 : 1) * Number(m[6]) : 0 };
}

function corrVfDr(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const d = droite(cv, "d");
  if (!d) return ["pas de droite d"];
  const p: string[] = [];
  // Le dessin ne doit pas écrire l'équation.
  if (/=/.test(cv.titre ?? "")) p.push(`le titre écrit l'équation : ${cv.titre}`);
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`le coefficient directeur de \\$d\\$ est \\$${N}\\$`)))) vrai = eg(d.a, nb(m[1]));
  else if ((m = t.match(/\$d\$ a pour équation \$([^$]+)\$/))) {
    const e = equation(m[1]);
    if (!e) return conclure(q, null, [`équation illisible : ${m[1]}`]);
    vrai = eg(e.a, d.a) && eg(e.b, d.b);
  } else if (/les droites \$d\$ et \$d'\$ sont parallèles/.test(t) || (m = t.match(new RegExp(`se coupent au point \\$\\(${N}\\\\,;${N}\\)\\$`)))) {
    const d2 = droite(cv, "d'");
    if (!d2) return ["pas de droite d'"];
    if (cv.titre !== "d en bleu, d' en orange") p.push("le dessin doit dire quelle droite est d");
    if (!m) vrai = eg(d.a, d2.a) && !eg(d.b, d2.b);
    else {
      if (eg(d.a, d2.a)) return conclure(q, null, ["droites parallèles : pas de point d'intersection"]);
      const x = (d2.b - d.b) / (d.a - d2.a);
      vrai = eg(x, nb(m[1])) && eg(d.a * x + d.b, nb(m[2]));
    }
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_droite_tpl_vf_pente: corrVfDr,
  seconde_droite_tpl_vf_paralleles: corrVfDr,
  seconde_droite_tpl_vf_reduite: corrVfDr,
  seconde_droite_tpl_vf_intersection: corrVfDr,
};
