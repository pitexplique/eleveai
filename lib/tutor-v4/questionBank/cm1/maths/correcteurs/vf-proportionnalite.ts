// Correcteur des vrai ou faux sur le tableau, proportionnalité CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { NBRE, choixVraiFaux, lire, proche, verdictVraiFaux } from "./vf-outils";

function corrVfProp(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "tableau_proportionnalite") return ["il faut un tableau"];
  const p = choixVraiFaux(q);
  if (c.missing?.length) p.push("case à remplir dans le dessin");
  const [h, b] = c.values as string[][];
  const cols = h.map((x, i) => [lire(x), b[i] === "?" ? NaN : lire(b[i])]).filter(([, y]) => !Number.isNaN(y));
  const k = cols[0][1] / cols[0][0];
  const prop = cols.every(([x, y]) => proche(x * k, y));
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (/tableau de proportionnalité\.$/.test(t)) vrai = prop;
  else if ((m = t.match(/on multiplie par (\d+) pour descendre/))) {
    if (!prop) p.push("tableau non proportionnel");
    vrai = Number(m[1]) === k;
  } else if ((m = t.match(new RegExp(`la case « [?] » vaut ${NBRE}`)))) {
    const i = b.indexOf("?");
    if (i < 0 || !prop) p.push("pas de case « ? » ou tableau non proportionnel");
    vrai = proche(lire(h[i]) * k, lire(m[1]));
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(["prop_reconnaitre", "prop_coefficient", "prop_case"].map((k) => [`cm1_vf_${k}`, corrVfProp]));
