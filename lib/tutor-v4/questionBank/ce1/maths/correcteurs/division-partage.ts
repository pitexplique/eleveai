// Correcteurs des vrai ou faux de division-partage.bank.ts (CE1, 11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet } from "./vrai-faux";

const total = (q: Q) => { const o = compteObjets(q); return o.els.length === 1 && !o.marques ? o.els[0].n : NaN; };
export const CORRECTEURS: CorrecteursMaths = {
  ce1_division_partage_tpl_vf_chacun: (q: Q) => {
    const n = total(q), m = q.text.match(/entre (\d+), chacun en a (\d+)\./);
    if (!m || Number.isNaN(n) || n % Number(m[1])) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[2]) * Number(m[1]) === n)];
  },
  ce1_division_groupement_tpl_vf_paquets: (q: Q) => {
    const n = total(q), m = q.text.match(/on fait (\d+) paquets de (\d+)\./);
    if (!m || Number.isNaN(n) || n % Number(m[2])) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[1]) * Number(m[2]) === n)];
  },
  ce1_division_reste_tpl_vf_reste: (q: Q) => {
    const n = total(q), m = q.text.match(/entre (\d+), il en reste (\d+)\./);
    if (!m || Number.isNaN(n)) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[2]) === n % Number(m[1]))];
  },
};
