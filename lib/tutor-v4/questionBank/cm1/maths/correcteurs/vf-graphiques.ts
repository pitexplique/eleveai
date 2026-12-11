// Correcteur des vrai ou faux sur le graphique, CM1 (11/12/2026) : relit les barres et la courbe.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

const MOIS: Record<string, string> = { janvier: "Janv.", février: "Févr.", mars: "Mars", avril: "Avril", mai: "Mai", juin: "Juin" };
function corrVfGraphique(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "stat_graph") return ["il faut un graphique"];
  const p = choixVraiFaux(q);
  if (c.display?.showValues || c.display?.valeursParts) p.push("les valeurs sont écrites");
  if (!c.display?.showAxis) p.push("il faut l’axe gradué");
  const val = (l: string) => c.data.find((d: any) => d.label === l)?.value as number | undefined;
  const vs: number[] = c.data.map((d: any) => d.value);
  if (c.graphType === "barres" && new Set(vs).size !== vs.length) p.push("deux barres égales");
  if (vs.some((x) => x % (c.display?.step ?? 1) !== 0)) p.push("une valeur tombe entre deux graduations");
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/la barre (\p{L}+) monte à (\d+)\.$/u)) || (m = t.match(/: (\d+) \p{L}+ pour (\p{L}+)\.$/u))) {
    const [n, l] = /monte/.test(t) ? [Number(m[2]), m[1]] : [Number(m[1]), m[2]];
    const v = val(l);
    if (v === undefined) return [...p, "barre absente"];
    vrai = v === n;
  } else if ((m = t.match(/: (\p{L}+) a plus (?:de |d’)\p{L}+ que (\p{L}+)\.$/u))) {
    const a = val(m[1]), b = val(m[2]);
    if (a === undefined || b === undefined) return [...p, "barre absente"];
    vrai = a > b;
  } else if ((m = t.match(/: (\p{L}+) : (\d+) \p{L}+ de plus que (\p{L}+)\.$/u))) {
    const a = val(m[1]), b = val(m[3]);
    if (a === undefined || b === undefined) return [...p, "barre absente"];
    vrai = a - b === Number(m[2]);
  } else if ((m = t.match(/de (\p{L}+) à (\p{L}+), la courbe (monte|descend)\.$/u))) {
    if (c.graphType !== "courbe") p.push("il faut une courbe");
    const i = c.data.findIndex((d: any) => d.label === MOIS[m![1]]), j = c.data.findIndex((d: any) => d.label === MOIS[m![2]]);
    if (i < 0 || j !== i + 1) return [...p, "mois absents ou pas voisins"];
    if (vs[i] === vs[j]) p.push("courbe plate");
    vrai = m[3] === "monte" ? vs[j] > vs[i] : vs[j] < vs[i];
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_graphique_lire: corrVfGraphique, cm1_vf_graphique_comparer: corrVfGraphique, cm1_vf_graphique_ecart: corrVfGraphique, cm1_vf_graphique_courbe: corrVfGraphique,
};
