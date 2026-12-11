// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « racine carrée »
// (seconde) : on vérifie que la courbe tracée est la bonne (points relus) ou on
// relit les sommets du triangle, puis on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, fonctionDeCourbe, nb, pointNomme } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

/** La courbe `id` suit-elle g sur [a ; b] ? */
function suit(cv: any, id: string, g: (x: number) => number, a: number, b: number): boolean {
  const f = fonctionDeCourbe(cv, id);
  if (!f) return false;
  for (let i = 0; i <= 20; i++) {
    const x = a + ((b - a) * i) / 20;
    if (Math.abs(f(x) - g(x)) > 0.1) return false;
  }
  return true;
}

function corrVfRac(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`\\$\\\\sqrt\\{(\\d+)\\}\\$ est entre \\$(\\d+)\\$ et \\$(\\d+)\\$`)))) {
    if (!suit(cv, "r", Math.sqrt, 1, 16)) return ["la courbe n'est pas celle de la racine"];
    const r = Math.sqrt(Number(m[1])), n = Number(m[2]);
    if (Number(m[3]) !== n + 1) return conclure(q, null, ["encadrement entre n et n + 1"]);
    if (Number.isInteger(r)) return conclure(q, null, ["k ne doit pas être un carré"]);
    vrai = n < r && r < n + 1;
  } else if ((m = t.match(new RegExp(`\\$\\\\sqrt\\{${N}\\}\\$ existe`)))) {
    if (!suit(cv, "r", Math.sqrt, 0, 9)) return ["la courbe n'est pas celle de la racine"];
    vrai = nb(m[1]) >= 0;
  } else if ((m = t.match(new RegExp(`\\$\\\\sqrt\\{\\(?${N}\\)?\\^2\\} = ${N}\\$`)))) {
    if (!suit(cv, "f", (x) => Math.sqrt(x * x), -5, 5)) return ["la courbe n'est pas celle de √(x²)"];
    vrai = eg(Math.sqrt(nb(m[1]) ** 2), nb(m[2]));
  } else if ((m = t.match(/\$OB = (?:\\sqrt\{(\d+)\}|(\d+))\$/))) {
    const O = pointNomme(cv, "O"), A = pointNomme(cv, "A"), B = pointNomme(cv, "B");
    if (!O || !A || !B) return ["il faut les points O, A, B"];
    if (!eg((A.x - O.x) * (B.x - A.x) + (A.y - O.y) * (B.y - A.y), 0)) return ["le triangle doit être rectangle en A"];
    const OB = Math.hypot(B.x - O.x, B.y - O.y);
    vrai = eg(OB, m[1] ? Math.sqrt(Number(m[1])) : Number(m[2]));
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_racine_tpl_vf_encadrer: corrVfRac,
  seconde_racine_tpl_vf_domaine: corrVfRac,
  seconde_racine_tpl_vf_carre_a2: corrVfRac,
  seconde_racine_tpl_vf_somme: corrVfRac,
};
