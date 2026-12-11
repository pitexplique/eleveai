// Correcteur des vrai ou faux sur le dessin, nombres entiers CM1 (11/12/2026) :
// recompte le matériel, relit la droite ou les jetons rangés, et la phrase.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { NBRE, choixVraiFaux, lire, proche, verdictVraiFaux } from "./vf-outils";

function corrVfEntier(q: Q): string[] {
  const c = q.canvas as any;
  if (!c) return ["il faut un dessin"];
  const p = choixVraiFaux(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c.kind === "base_dix") {
    if (c.consigne) p.push("le dessin écrit quelque chose");
    const n = 1000 * (c.milliers ?? 0) + 100 * (c.centaines ?? 0) + 10 * (c.dizaines ?? 0) + (c.unites ?? 0);
    if ((m = t.match(new RegExp(`(?:ce nombre est|le matériel montre) ${NBRE}`)))) vrai = lire(m[1]) === n;
  } else if (c.kind === "number_line") {
    const pts: any[] = c.points ?? [];
    if (!c.valeursEcrites?.length) p.push("toutes les graduations sont écrites");
    const A = pts.find((x) => x.label === "A");
    if (A && (c.valeursEcrites ?? []).some((v: number) => proche(v, A.value))) p.push("A est sur une graduation écrite");
    if ((m = t.match(new RegExp(`le point A est à ${NBRE}`)))) vrai = !!A && lire(m[1]) === A.value;
    else if ((m = t.match(new RegExp(`A arrondi au millier donne ${NBRE}`)))) vrai = !!A && lire(m[1]) === Math.round(A.value / 1000) * 1000;
    else if ((m = t.match(new RegExp(`${NBRE} est plus grand que ${NBRE}`)))) {
      const [x, y] = [lire(m[1]), lire(m[2])];
      for (const v of [x, y]) if (!pts.some((u) => u.value === v && lire(u.label) === v)) p.push(`${v} n'est pas placé sur la droite`);
      vrai = x > y;
    }
  } else if (c.kind === "fraction" && c.model === "grid") {
    const { rows, cols, shaded } = c.grid;
    if (shaded <= (rows - 1) * cols || shaded > rows * cols) p.push("jetons mal rangés (dernière rangée vide ou débordée)");
    if ((m = t.match(/^Vrai ou faux : (\d+) est un multiple de (\d+)\.$/))) {
      if (Number(m[1]) !== shaded || Number(m[2]) !== cols) p.push("les jetons ne sont pas ceux de la phrase");
      vrai = shaded % cols === 0;
    } else if ((m = t.match(/^Vrai ou faux : (\d+) ÷ (\d+), il reste (\d+)\.$/))) {
      if (Number(m[1]) !== shaded || Number(m[2]) !== cols) p.push("les jetons ne sont pas ceux de la phrase");
      vrai = Number(m[3]) === shaded % cols;
    }
  }
  return verdictVraiFaux(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(
  ["entier_materiel", "entier_droite", "entier_comparer", "entier_arrondir", "entier_multiple", "entier_reste"].map((k) => [`cm1_vf_${k}`, corrVfEntier]),
);
