// Correcteurs des vrai ou faux de donnees.bank.ts (CE1, 11/12/2026) : relisent
// les barres (valeurs non affichées) ou recomptent le pictogramme.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet } from "./vrai-faux";
import { A_COMPTER } from "../vrai-faux-ce1";

const barres = (q: Q) => { const c = q.canvas as any; return c?.kind === "stat_graph" && c.display?.showValues === false ? new Map<string, number>(c.data.map((d: any) => [d.label, d.value])) : null; };
export const CORRECTEURS: CorrecteursMaths = {
  ce1_donnees_lire_graphique_tpl_vf_barre: (q: Q) => {
    const b = barres(q), m = q.text.match(/il y a (\d+) (.+)\.$/);
    const v = m && b?.get(m[2]);
    return v ? decide(q, Number(m![1]) === v) : ["barres ou phrase illisibles"];
  },
  ce1_donnees_lire_graphique_tpl_vf_ecart: (q: Q) => {
    const b = barres(q), m = q.text.match(/il y a (\d+) (.+) de plus\.$/);
    if (!b || !m || !b.has(m[2])) return ["barres ou phrase illisibles"];
    const vs = [...b.values()].sort((x, y) => y - x);
    if (b.get(m[2]) !== vs[0] || vs[0] === vs[1]) return ["la barre nommée n'est pas la plus haute"];
    return decide(q, Number(m[1]) === vs[0] - vs[1]);
  },
  ce1_donnees_interpreter_tpl_vf_nombreux: (q: Q) => {
    const o = compteObjets(q), m = q.text.match(/: les (.+) sont les plus nombreu(?:x|ses)\.$/);
    const quoi = m && A_COMPTER.find((c) => c.pl === m[1])?.quoi;
    const n = quoi && o.par.get(quoi);
    if (!n || o.els.length !== 3) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, n === Math.max(...o.par.values()))];
  },
};
