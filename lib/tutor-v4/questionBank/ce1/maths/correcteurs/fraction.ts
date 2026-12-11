// Correcteurs des vrai ou faux de fraction.bank.ts (CE1, 11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet } from "./vrai-faux";

const NOMS: Record<string, number> = { "un demi": 2, "un tiers": 3, "un quart": 4 };
const f = (q: Q) => q.canvas as any;
export const CORRECTEURS: CorrecteursMaths = {
  ce1_fraction_demi_tpl_vf_moitie: (q: Q) => {
    const o = compteObjets(q), n = [...o.par.values()][0];
    if (o.par.size !== 1 || !/la moitié des .+ est entourée\.$/.test(q.text)) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, 2 * o.marques === n)];
  },
  ce1_fraction_unitaires_tpl_vf_colorie: (q: Q) => {
    const c = f(q), m = q.text.match(/: (un \S+) est colorié\.$/);
    if (c?.kind !== "fraction" || c.fraction?.numerator !== 1 || c.display?.showFraction !== false || c.display?.unequalParts || !m || !NOMS[m[1]]) return ["dessin ou phrase illisible"];
    return decide(q, NOMS[m[1]] === c.fraction.denominator);
  },
  ce1_fraction_partage_tpl_vf_egales: (q: Q) => {
    const c = f(q), m = q.text.match(/les (\d) parts sont égales\.$/);
    if (c?.kind !== "fraction" || c.model !== "bar" || !m || Number(m[1]) !== c.fraction?.denominator) return ["dessin ou phrase illisible"];
    return decide(q, !c.display?.unequalParts);
  },
};
