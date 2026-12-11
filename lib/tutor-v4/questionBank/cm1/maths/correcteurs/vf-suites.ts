// Correcteur des vrai ou faux sur la frise, suites CM1 (11/12/2026) : retrouve le pas.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

function corrVfSuite(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "suite") return ["il faut une frise"];
  const p = choixVraiFaux(q);
  if (c.display?.showRule || c.display?.showArrows) p.push("la règle est écrite");
  const t: number[] = c.terms.filter((x: unknown) => typeof x === "number");
  const pas = t[1] - t[0];
  if (t.some((x, i) => i && x - t[i - 1] !== pas) || !pas) p.push("pas irrégulier");
  const s = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = s.match(/le nombre « [?] » est (\d+)/))) {
    if (c.terms[c.missingIndex] !== "?") p.push("pas de case « ? »");
    vrai = Number(m[1]) === t[0] + c.missingIndex * pas;
  } else if ((m = s.match(/on (ajoute|retire) (\d+) à chaque fois/))) vrai = (m[1] === "ajoute" ? 1 : -1) * Number(m[2]) === pas;
  else if ((m = s.match(/cette suite est (croissante|décroissante)/))) vrai = (m[1] === "croissante") === pas > 0;
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(["suite_continuer", "suite_regle", "suite_sens"].map((k) => [`cm1_vf_${k}`, corrVfSuite]));
