// Correcteur des vrai ou faux sur le dessin, contenances CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { ESTIMATIONS } from "../vf-contenance.bank";
import { NBRE, choixVraiFaux, lire, verdictVraiFaux } from "./vf-outils";

const ML: Record<string, number> = { mL: 1, cL: 10, L: 1000 };
const enMl = (s: string) => { const m = s.match(new RegExp(`^${NBRE} (mL|cL|L)$`)); return m ? lire(m[1]) * ML[m[2]] : NaN; };
function corrVfContenance(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "contenance") return ["il faut un récipient"];
  const p = choixVraiFaux(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c.variant === "comparaison" && (m = t.match(/^Vrai ou faux : (.+), c’est plus que (.+)\.$/))) {
    const [x, y] = [enMl(m[1]), enMl(m[2])];
    if (c.gauche.millilitres !== x || c.droite.millilitres !== y || c.gauche.contenance !== m[1]) p.push("bouteilles et phrase différentes");
    vrai = x > y;
  } else if ((m = t.match(new RegExp(`ce récipient contient (${NBRE} (?:mL|cL))\.`)))) {
    vrai = enMl(m[1]) === enMl(c.objets[0].contenance);
  } else if ((m = t.match(/^Vrai ou faux : (.+) contient environ (.+)\.$/))) {
    const e = ESTIMATIONS.find((x) => x[1] === m![1]);
    if (!e || e[0] !== c.objets[0].label || c.objets[0].contenance) return [...p, "objet inconnu ou contenance écrite"];
    vrai = m[2] === e[2] ? true : m[2] === e[3] ? false : null;
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(["contenance_comparer", "contenance_estimer", "contenance_convertir"].map((k) => [`cm1_vf_${k}`, corrVfContenance]));
