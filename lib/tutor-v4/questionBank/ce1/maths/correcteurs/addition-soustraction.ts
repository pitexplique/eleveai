// Correcteurs des vrai ou faux de addition-soustraction.bank.ts (CE1, 11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet } from "./vrai-faux";

const unObjet = (q: Q) => { const o = compteObjets(q); return o.par.size === 1 ? o : null; };
export const CORRECTEURS: CorrecteursMaths = {
  ce1_addition_posee_tpl_vf_ensemble: (q: Q) => {
    const o = unObjet(q), m = q.text.match(/il y a (\d+) /);
    if (!o || o.els.length !== 2 || o.marques || !m) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[1]) === o.els[0].n + o.els[1].n)];
  },
  ce1_soustraction_posee_tpl_vf_reste: (q: Q) => {
    const o = unObjet(q), m = q.text.match(/il en reste (\d+)\./);
    if (!o || !o.marques || !m) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[1]) === [...o.par.values()][0] - o.marques)];
  },
  ce1_add_sous_complement_tpl_vf_manque: (q: Q) => {
    const o = unObjet(q), m = q.text.match(/il en manque (\d+) pour faire (\d+)\./);
    if (!o || o.els.length !== 1 || !m) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[1]) + o.els[0].n === Number(m[2]))];
  },
};
