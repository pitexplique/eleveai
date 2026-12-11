// Correcteurs des vrai ou faux de multiplication.bank.ts (CE1, 11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet } from "./vrai-faux";

/** Rangées égales du dessin : [r, c], ou null. */
function rc(q: Q): [number, number] | null {
  const o = compteObjets(q);
  if (o.par.size !== 1 || !o.els.length || new Set(o.els.map((e) => e.n)).size !== 1) return null;
  return [o.els.length, o.els[0].n];
}
const table = (k: number) => (q: Q) => {
  const t = rc(q), m = q.text.match(/(\d+) × (\d+) = (\d+)\./);
  if (!t || t[1] !== k || !m || Number(m[1]) !== t[0] || Number(m[2]) !== k) return ["dessin ou phrase illisible"];
  return [...dessinMuet(q), ...decide(q, Number(m[3]) === t[0] * k)];
};
export const CORRECTEURS: CorrecteursMaths = {
  ce1_multiplication_symbole_tpl_vf_rangees: (q: Q) => {
    const t = rc(q), m = q.text.match(/il y a (\d+) ([×+]) (\d+) /);
    if (!t || !m) return ["dessin ou phrase illisible"];
    const a = Number(m[1]), b = Number(m[3]);
    return [...dessinMuet(q), ...decide(q, m[2] === "×" && ((a === t[0] && b === t[1]) || (a === t[1] && b === t[0])))];
  },
  ce1_multiplication_calculer_tpl_vf_total: (q: Q) => {
    const t = rc(q), m = q.text.match(/il y a (\d+) /);
    if (!t || !m) return ["dessin ou phrase illisible"];
    return [...dessinMuet(q), ...decide(q, Number(m[1]) === t[0] * t[1])];
  },
  ce1_nombre_parite_tpl_vf_pair: (q: Q) => {
    const o = compteObjets(q), m = q.text.match(/est (pair|impair)\./);
    if (o.par.size !== 1 || !m || o.els.some((e, i) => e.n !== 2 && !(e.n === 1 && i === o.els.length - 1))) return ["dessin ou phrase illisible"];
    const n = [...o.par.values()][0];
    return decide(q, (m[1] === "pair") === (n % 2 === 0));
  },
  ce1_table_2_tpl_vf_rangees: table(2),
  ce1_table_5_tpl_vf_rangees: table(5),
  ce1_table_10_tpl_vf_barres: (q: Q) => {
    const c = q.canvas as any, m = q.text.match(/(\d+) × 10 = (\d+)\./);
    if (c?.kind !== "base_dix" || c.unites || c.centaines || !m || Number(m[1]) !== c.dizaines) return ["dessin ou phrase illisible"];
    return decide(q, Number(m[2]) === 10 * c.dizaines);
  },
};
