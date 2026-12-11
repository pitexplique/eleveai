// Correcteurs des vrai ou faux de suite-nombre.bank.ts (CE1, 11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet, nombreDit } from "./vrai-faux";

/** Les rangées, et leur pas s'il est constant. */
function pas(q: Q) {
  const o = compteObjets(q), ns = o.els.map((e) => e.n);
  if (o.par.size !== 1 || ns.length !== 3 || ns[1] - ns[0] !== ns[2] - ns[1] || ns[1] <= ns[0]) return null;
  return { ns, p: ns[1] - ns[0] };
}
export const CORRECTEURS: CorrecteursMaths = {
  ce1_suite_continuer_tpl_vf_suivante: (q: Q) => { const s = pas(q); return s ? [...dessinMuet(q), ...decide(q, nombreDit(q.text) === s.ns[2] + s.p)] : ["rangées illisibles"]; },
  ce1_suite_pas_tpl_vf_pas: (q: Q) => { const s = pas(q); return s ? [...dessinMuet(q), ...decide(q, nombreDit(q.text) === s.p)] : ["rangées illisibles"]; },
};
