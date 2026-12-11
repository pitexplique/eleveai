// Correcteur des vrai ou faux sur le dessin, longueurs CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { NBRE, choixVraiFaux, lire, proche, verdictVraiFaux } from "./vf-outils";

const EN_MM: Record<string, number> = { mm: 1, cm: 10, m: 1000, km: 1000000 };
function corrVfLongueur(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVraiFaux(q);
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c?.kind === "number_line" && (m = q.text.match(/(?:le segment AB mesure|de A à B, il y a) (\d+) cm/))) {
    const A = c.points.find((x: any) => x.label === "A"), B = c.points.find((x: any) => x.label === "B");
    if (!A || !B || A.value === 0) p.push("A et B mal posés");
    vrai = Number(m[1]) === B.value - A.value;
  } else if (c?.kind === "schema_barre" && (m = q.text.match(new RegExp(`cette barre mesure ${NBRE} (mm|cm|m|km)\.`)))) {
    const v = String(c.parts[0].value).match(new RegExp(`^${NBRE} (mm|cm|m|km)$`));
    if (!v) return [...p, "cote illisible"];
    vrai = proche(lire(m[1]) * EN_MM[m[2]], lire(v[1]) * EN_MM[v[2]]);
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = { cm1_vf_longueur_regle: corrVfLongueur, cm1_vf_longueur_convertir: corrVfLongueur };
