// Correcteurs des vrai ou faux de probleme.bank.ts (CE1, 11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet } from "./vrai-faux";

const parNom = (q: Q) => new Map(compteObjets(q).els.map((e) => [e.label ?? "", e.n]));
export const CORRECTEURS: CorrecteursMaths = {
  ce1_probleme_comparaison_tpl_vf_deplus: (q: Q) => {
    const m = q.text.match(/: (\S+) a (\d+) .+ de plus que (\S+)\.$/), t = parNom(q);
    const a = m && t.get(m[1]), b = m && t.get(m[3]);
    if (!a || !b || t.size !== 2) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m![2]) === a - b)];
  },
  ce1_probleme_add_sous_tpl_vf_ensemble: (q: Q) => {
    const m = q.text.match(/il y a (\d+) /), t = [...parNom(q).values()];
    if (!m || t.length !== 2) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[1]) === t[0] + t[1])];
  },
};
