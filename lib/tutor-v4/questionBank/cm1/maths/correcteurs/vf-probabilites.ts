// Correcteur des vrai ou faux sur le sac ou la roue, probabilités CM1 (11/12/2026) : recompte billes et parts.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

const MASC: Record<string, string> = { rouge: "rouge", bleue: "bleu", verte: "vert", jaune: "jaune", bleu: "bleu", vert: "vert" };
const HEX: Record<string, string> = { "#ef4444": "rouge", "#3b82f6": "bleu", "#22c55e": "vert", "#eab308": "jaune" };
function corrVfProba(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "probabilites") return ["il faut un sac ou une roue"];
  const p = choixVraiFaux(q);
  const t = q.text;
  const billes = (coul: string) => (c.billes?.elements ?? []).filter((b: any) => b.couleur === MASC[coul]).length;
  const N = (c.billes?.elements ?? []).length;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/tirer une bille (\p{L}+) est (impossible|certain)\.$/u))) {
    if (c.variant !== "billes") p.push("il faut un sac");
    const n = billes(m[1]);
    vrai = m[2] === "impossible" ? n === 0 : n === N && N > 0;
  } else if ((m = t.match(/le (\p{L}+) a plus de chances que le (\p{L}+)\.$/u))) {
    const [a, b] = [m[1], m[2]];
    if (!billes(a) || !billes(b)) p.push("couleur absente du sac");
    if (billes(a) === billes(b)) p.push("autant de billes : ni vrai ni faux net");
    vrai = billes(a) > billes(b);
  } else if ((m = t.match(/la flèche tombe plus souvent sur le (\p{L}+)\.$/u))) {
    if (c.variant !== "roue") return [...p, "il faut une roue"];
    const part = new Map<string, number>();
    for (const s of c.roue.segments) part.set(HEX[s.couleur], (part.get(HEX[s.couleur]) ?? 0) + s.poids);
    if (part.size !== 2) p.push("il faut deux couleurs");
    if (c.roue.segments.some((s: any) => s.label)) p.push("les cases sont écrites");
    const moi = part.get(m[1]) ?? 0, autre = [...part.entries()].filter(([k]) => k !== m![1]).reduce((a, [, v]) => a + v, 0);
    if (moi === autre) p.push("parts égales");
    vrai = moi > autre;
  } else if ((m = t.match(/le (\p{L}+) et le (\p{L}+) ont autant de chances\.$/u))) {
    if (!billes(m[1]) || !billes(m[2])) p.push("couleur absente du sac");
    vrai = billes(m[1]) === billes(m[2]);
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = {
  cm1_vf_proba_vocabulaire: corrVfProba, cm1_vf_proba_comparer: corrVfProba, cm1_vf_proba_roue: corrVfProba, cm1_vf_proba_autant: corrVfProba,
};
