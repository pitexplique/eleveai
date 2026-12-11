// Correcteurs des vrai ou faux de droites-segments.bank.ts (CE1, 11/12/2026) :
// relisent les traits (segment ou droite), les points, et la règle graduée.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, decide } from "./vrai-faux";

const ROUGE = "#dc2626", BLEU = "#2563eb";
/** La règle : la valeur de chaque point, par son nom. */
function regle(q: Q): Map<string, number> | null {
  const c = q.canvas as any;
  if (c?.kind !== "number_line" || c.min !== 0 || c.step !== 1) return null;
  return new Map((c.points ?? []).map((p: any) => [p.label, p.value]));
}
export const CORRECTEURS: CorrecteursMaths = {
  ce1_droite_segment_reconnaitre_tpl_vf_trait: (q: Q) => {
    const c = q.canvas as any, m = q.text.match(/le trait (rouge|bleu) est (un segment|une droite)\.$/);
    if (c?.kind !== "construction" || !m || c.segments?.length !== 1 || c.droites?.length !== 1) return ["dessin ou phrase illisible"];
    const coul = m[1] === "rouge" ? ROUGE : BLEU;
    const estSeg = c.segments[0].couleur === coul, estDr = c.droites[0].couleur === coul;
    if (estSeg === estDr) return ["couleurs des traits illisibles"];
    if ((c.points ?? []).some((p: any) => p.nom && p.nom.trim())) return ["un point est nommé"];
    return decide(q, (m[2] === "un segment") === estSeg);
  },
  ce1_droite_alignement_regle_tpl_vf_alignes: (q: Q) => {
    const c = q.canvas as any, m = q.text.match(/les points (\S+), (\S+) et (\S+) sont alignés\.$/);
    if (c?.kind !== "construction" || !m) return ["dessin ou phrase illisible"];
    const P = [m[1], m[2], m[3]].map((n) => c.points.find((p: any) => p.nom === n));
    if (P.some((p) => !p)) return ["point introuvable"];
    const [a, b, d] = P, ux = d.x - a.x, uy = d.y - a.y;
    const ecart = Math.abs(ux * (b.y - a.y) - uy * (b.x - a.x)) / Math.hypot(ux, uy);
    if (ecart > 0.02 && ecart < 0.8) return [`écart ambigu : ${ecart.toFixed(2)}`];
    return decide(q, ecart <= 0.02);
  },
  ...Object.fromEntries(["ce1_droite_segment_tracer_tpl_vf_longueur", "ce1_droite_segment_tracer_tpl_vf_regle"].map((id) => [id, (q: Q) => {
    const r = regle(q), m = q.text.match(/le segment de (\S+) à (\S+) mesure (\d+) cm\.$/);
    if (!r || !m || r.size !== 2 || !r.has(m[1]) || !r.has(m[2])) return ["dessin ou phrase illisible"];
    return decide(q, Number(m[3]) === Math.abs(r.get(m[2])! - r.get(m[1])!));
  }])),
  ce1_droite_milieu_tpl_vf_milieu: (q: Q) => {
    const r = regle(q), m = q.text.match(/: (\S+) est le milieu du segment\.$/);
    if (!r || !m || r.size !== 3 || !r.has(m[1])) return ["dessin ou phrase illisible"];
    const autres = [...r.entries()].filter(([k]) => k !== m[1]).map(([, v]) => v), x = r.get(m[1])!;
    return decide(q, Math.abs(x - autres[0]) === Math.abs(autres[1] - x) && (x - autres[0]) * (autres[1] - x) > 0);
  },
};
