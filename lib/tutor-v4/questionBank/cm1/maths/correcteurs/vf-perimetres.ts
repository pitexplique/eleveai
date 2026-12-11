// Correcteur des vrai ou faux sur le quadrillage, perimetres CM1 (11/12/2026) : recompte carreaux et contour.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { carreaux, choixVraiFaux, verdictVraiFaux } from "./vf-outils";

export function corrVfQuadrillage(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "figure_libre") return ["il faut un quadrillage"];
  const p = choixVraiFaux(q);
  const f = carreaux(c);
  if (!f.connexe) p.push("figure en plusieurs morceaux");
  if (c.grid.filledCells.some(([r, k]: number[]) => r < 0 || k < 0 || r >= c.grid.rows || k >= c.grid.cols)) p.push("carreau hors de la grille");
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = q.text.match(/(?:le tour fait|son périmètre est de|le contour compte) (\d+) côtés de carreau/))) vrai = Number(m[1]) === f.tour;
  else if ((m = q.text.match(/(?:l’aire est de|cette figure couvre|l’aire du rectangle est de) (\d+) carreaux/))) vrai = Number(m[1]) === f.aire;
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = { cm1_vf_perimetre_rectangle: corrVfQuadrillage, cm1_vf_perimetre_figure: corrVfQuadrillage };
