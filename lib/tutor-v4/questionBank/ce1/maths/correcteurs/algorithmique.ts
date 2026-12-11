// Correcteurs des vrai ou faux d'algorithmique.bank.ts (CE1, 11/12/2026) :
// relisent les blocs du programme (avancer, tourner, répéter) et le chemin fléché.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, decide, nombreDit } from "./vrai-faux";

/** Les cases avancées par une liste de blocs (« répéter » compris). */
function cases(blocs: any[]): number {
  return blocs.reduce((t, b) => t + (b.type === "move" ? Number(String(b.value).match(/^(\d+) case/)?.[1] ?? NaN) : b.type === "repeat" ? b.times * cases(b.children ?? []) : 0), 0);
}
const programme = (q: Q) => {
  const c = q.canvas as any;
  return c?.kind === "scratch" && c.blocks?.[0]?.type === "event" ? c.blocks.slice(1) : null;
};
const chemin = (q: Q) => {
  const c = q.canvas as any;
  return c?.kind === "reperage" && c.path?.steps?.length && c.display?.showCoordinates === false ? (c.path.steps as { direction: string; count: number }[]) : null;
};
const FL: Record<string, string> = { haut: "↑", bas: "↓", gauche: "←", droite: "→" };
const totalProgramme = (re: RegExp) => (q: Q) => {
  const b = programme(q);
  if (!b || !re.test(q.text) || b.some((x: any) => x.type === "turn" && /reculer/.test(x.text))) return ["dessin ou phrase illisible"];
  return decide(q, nombreDit(q.text) === cases(b));
};
export const CORRECTEURS: CorrecteursMaths = {
  ce1_algo_instruction_tpl_vf_cases: totalProgramme(/le robot avance de \d+ cases en tout\.$/),
  ce1_algo_repetition_tpl_vf_repeter: totalProgramme(/le robot avance de \d+ cases\.$/),
  ce1_algo_deplacement_tpl_vf_fleches: (q: Q) => {
    const s = chemin(q);
    if (!s || !/il faut \d+ flèches pour ce chemin\.$/.test(q.text)) return ["dessin ou phrase illisible"];
    return decide(q, nombreDit(q.text) === s.reduce((t, x) => t + x.count, 0));
  },
  ce1_algo_deplacement_tpl_vf_code: (q: Q) => {
    const s = chemin(q), m = q.text.match(/le code du chemin est ([↑↓←→ ]+)\.$/);
    if (!s || !m) return ["dessin ou phrase illisible"];
    const lu = m[1].replace(/ /g, ""), juste = s.map((x) => FL[x.direction].repeat(x.count)).join("");
    return decide(q, lu === juste);
  },
};
