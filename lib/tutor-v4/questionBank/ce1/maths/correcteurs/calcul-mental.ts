// Correcteurs des vrai ou faux de calcul-mental.bank.ts (CE1, 11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet } from "./vrai-faux";

const tas = (q: Q) => { const o = compteObjets(q); return o.par.size === 1 && !o.marques ? o.els.map((e) => e.n) : []; };
export const CORRECTEURS: CorrecteursMaths = {
  ce1_calcul_doubles_moities_tpl_vf_double: (q: Q) => {
    const t = tas(q), m = q.text.match(/double de (\d+), c'est (\d+)\./);
    if (t.length !== 2 || t[0] !== t[1] || !m || Number(m[1]) !== t[0]) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[2]) === t[0] + t[1])];
  },
  ce1_calcul_moitie_nombre_pair_tpl_vf_moitie: (q: Q) => {
    const t = tas(q), m = q.text.match(/moitié de (\d+), c'est (\d+)\./);
    if (t.length !== 1 || !m || Number(m[1]) !== t[0] || t[0] % 2) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, 2 * Number(m[2]) === t[0])];
  },
  ce1_calcul_ajouter_9_19_29_39_tpl_vf_plus9: (q: Q) => {
    const t = tas(q), m = q.text.match(/(\d+) \+ 9 = (\d+)\./);
    if (t.length !== 2 || t[1] !== 9 || !m || Number(m[1]) !== t[0]) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[2]) === t[0] + 9)];
  },
};
