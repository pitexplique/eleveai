// Correcteurs des vrai ou faux de duree.bank.ts (CE1, 11/12/2026) : relisent les aiguilles.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, decide, nombreDit } from "./vrai-faux";

const c = (q: Q) => q.canvas as any;
export const CORRECTEURS: CorrecteursMaths = {
  ce1_duree_lire_heure_demi_tpl_vf_pile: (q: Q) => {
    const t = c(q)?.time;
    return t?.minute === 0 && /il est \d+ h\.$/.test(q.text) ? decide(q, nombreDit(q.text) === t.hour) : ["horloge ou phrase illisible"];
  },
  ce1_duree_lire_heure_demi_tpl_vf_demie: (q: Q) => {
    const t = c(q)?.time;
    return t?.minute === 30 && /h et demie\.$/.test(q.text) ? decide(q, nombreDit(q.text) === t.hour) : ["horloge ou phrase illisible"];
  },
  ce1_duree_calculer_simple_tpl_vf_duree: (q: Q) => {
    const { start: s, end: e, digital } = c(q) ?? {};
    if (!s || !e || s.minute || e.minute || digital || e.hour <= s.hour) return ["horloges illisibles"];
    return decide(q, nombreDit(q.text) === e.hour - s.hour);
  },
};
