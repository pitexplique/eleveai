// Correcteurs des vrai ou faux de figures-planes.bank.ts (CE1, 11/12/2026) :
// mesurent les côtés et les angles du polygone dessiné, et le nomment.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, decide, nombreDit } from "./vrai-faux";

function mesure(q: Q) {
  const c = q.canvas as any;
  if (c?.kind !== "construction" || c.polygones?.length !== 1 || c.angles?.length || (c.points ?? []).some((p: any) => p.nom)) return null;
  const P = c.polygones[0].sommets.map((id: string) => c.points.find((p: any) => p.id === id));
  const n = P.length;
  const cotes = P.map((p: any, k: number) => Math.hypot(P[(k + 1) % n].x - p.x, P[(k + 1) % n].y - p.y));
  let droits = 0;
  for (let k = 0; k < n; k++) {
    const a = P[(k + n - 1) % n], s = P[k], b = P[(k + 1) % n];
    const u = [a.x - s.x, a.y - s.y], v = [b.x - s.x, b.y - s.y];
    if (Math.abs((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]))) < 0.02) droits++;
  }
  const egaux = cotes.every((x: number) => Math.abs(x - cotes[0]) < 0.05 * cotes[0]);
  const nom = n === 3 ? (droits ? "un triangle rectangle" : "un triangle") : n === 4 ? (egaux && droits === 4 ? "un carré" : droits === 4 ? "un rectangle" : egaux ? "un losange" : "?") : "?";
  return { n, droits, nom };
}
export const CORRECTEURS: CorrecteursMaths = {
  ce1_figure_reconnaitre_tpl_vf_nom: (q: Q) => {
    const m = mesure(q), t = q.text.match(/est (un .+)\.$/);
    if (!m || !t || m.nom === "?") return ["figure ou phrase illisible"];
    if (m.nom === "un carré" && /rectangle|losange/.test(t[1])) return ["un carré est aussi un rectangle et un losange : phrase ambiguë"];
    return decide(q, t[1] === m.nom);
  },
  ce1_figure_proprietes_tpl_vf_cotes: (q: Q) => { const m = mesure(q); return m ? decide(q, nombreDit(q.text) === m.n) : ["figure illisible"]; },
  ce1_angle_droit_tpl_vf_compter: (q: Q) => { const m = mesure(q); return m ? decide(q, nombreDit(q.text) === m.droits) : ["figure illisible"]; },
};
