// Correcteur des vrai ou faux sur le tableau, CM1 (11/12/2026) : relit les cases.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

function corrVfTableau(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "tableau_donnees") return ["il faut un tableau"];
  const p = choixVraiFaux(q);
  const rows: { label: string; values: number[] }[] = c.rows;
  const t = q.text;
  const ligne = (j: string) => rows.find((r) => r.label.toLowerCase() === j);
  const col1 = rows.map((r) => r.values[0]);
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^Vrai ou faux : (\d+) (filles|garçons) font (?:du |de la |de l’)([a-zé]+)\.$/))) {
    const r = rows.find((x) => x.label.toLowerCase() === m![2]), k = c.headers.findIndex((h: string) => h.toLowerCase() === m![3]);
    if (!r || k < 0) return [...p, "ligne ou colonne absente"];
    if (new Set(rows.flatMap((x) => x.values)).size !== rows.length * c.headers.length) p.push("deux cases égales : la lecture est ambiguë");
    vrai = r.values[k] === Number(m[1]);
  } else if ((m = t.match(/: ([a-z]+), il y a eu le plus (?:de |d’)[a-z]+\.$/))) {
    const r = ligne(m[1]);
    if (!r) return [...p, "jour absent"];
    if (new Set(col1).size !== col1.length) p.push("deux jours égaux");
    vrai = r.values[0] === Math.max(...col1);
  } else if ((m = t.match(/(?:en tout, il y a|sur les quatre jours :) (\d+) [a-z]+\.$/))) {
    if (rows.length !== 4) p.push("il faut quatre jours");
    vrai = col1.reduce((a, b) => a + b, 0) === Number(m[1]);
  } else if ((m = t.match(/: ([a-z]+) : (\d+) [a-z]+ de plus que ([a-z]+)\.$/))) {
    const a = ligne(m[1]), b = ligne(m[3]);
    if (!a || !b) return [...p, "jour absent"];
    vrai = a.values[0] - b.values[0] === Number(m[2]);
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_tableau_croise: corrVfTableau, cm1_vf_tableau_max: corrVfTableau, cm1_vf_tableau_total: corrVfTableau, cm1_vf_tableau_ecart: corrVfTableau,
};
