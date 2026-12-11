// Correcteur des vrai ou faux sur le dessin, division CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, corrVfBarre, corrVfPose, verdictVraiFaux } from "./vf-outils";
import { corrVfRectangle } from "./vf-tables";

function corrVfReste(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "fraction" || c.model !== "grid") return ["il faut des jetons rangés"];
  const p = choixVraiFaux(q);
  const { rows, cols, shaded } = c.grid;
  if (shaded <= (rows - 1) * cols || shaded >= rows * cols) p.push("jetons mal rangés");
  const m = q.text.match(/^Vrai ou faux : (\d+) ÷ (\d+), il reste (\d+)\.$/);
  if (m && (Number(m[1]) !== shaded || Number(m[2]) !== cols)) p.push("les jetons ne sont pas ceux de la phrase");
  return verdictVraiFaux(q, m ? Number(m[3]) === shaded % cols : null, p);
}
export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_division_partage: corrVfBarre,
  cm1_vf_division_rectangle: corrVfRectangle,
  cm1_vf_division_reste: corrVfReste,
  cm1_vf_division_posee: corrVfPose,
};
