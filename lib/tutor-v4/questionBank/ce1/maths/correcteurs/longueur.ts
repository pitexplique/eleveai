// Correcteurs des vrai ou faux de longueur.bank.ts (CE1, 11/12/2026) : relisent le
// début et la fin du segment sur la règle.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, decide } from "./vrai-faux";

function lire(q: Q) {
  const pts = (q.canvas as any)?.points ?? [];
  const a = pts.find((p: any) => p.label === "début")?.value, b = pts.find((p: any) => p.label === "fin")?.value;
  const m = q.text.match(/mesure (\d+) (cm|m)\.$/);
  return a === undefined || b === undefined || !m ? null : { L: b - a, a, d: Number(m[1]), u: m[2] };
}
export const CORRECTEURS: CorrecteursMaths = {
  ce1_longueur_mesurer_cm_m_tpl_vf_regle: (q: Q) => { const r = lire(q); return r && r.a === 0 ? decide(q, r.u === "cm" && r.d === r.L) : ["règle illisible"]; },
  ce1_longueur_mesurer_cm_m_tpl_vf_decale: (q: Q) => { const r = lire(q); return r && r.a > 0 ? decide(q, r.u === "cm" && r.d === r.L) : ["règle illisible"]; },
};
