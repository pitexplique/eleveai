// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, fractions plus
// grandes que 1 (CM2) : il relit la droite graduée (pas, point A, entiers
// écrits) et recalcule l'abscisse ou l'encadrement.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { choixVf, eq, finVf } from "./vf-outils";

function corrVfFractionMixte(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c?.kind !== "number_line" || !c.step) return [...p, "il faut une droite graduée"];
  const ecrits: number[] = c.valeursEcrites ?? [];
  if (ecrits.some((v) => !Number.isInteger(v))) p.push("une graduation non entière est écrite");
  const parts = Math.round(1 / c.step);
  if (!eq(c.step * parts, 1)) p.push("le pas ne partage pas l’unité");
  const A = (c.points ?? []).find((x: any) => x.label === "A");
  if ((m = t.match(/A est à (\d+) \+ (\d+)\/(\d+)\.$/))) {
    if (!A) return [...p, "point A absent"];
    if (Number(m[2]) >= Number(m[3])) p.push("la fraction après l’entier dépasse 1");
    vrai = eq(Number(m[1]) + Number(m[2]) / Number(m[3]), A.value);
  } else if ((m = t.match(/A est à (\d+)\/(\d+)\.$/))) {
    if (!A) return [...p, "point A absent"];
    vrai = eq(Number(m[1]) / Number(m[2]), A.value);
  } else if ((m = t.match(/: (\d+)\/(\d+) est entre (\d+) et (\d+)\.$/))) {
    const x = Number(m[1]) / Number(m[2]);
    if (Number(m[2]) !== parts) p.push("la droite n’est pas graduée dans le dénominateur du texte");
    if (x >= c.max) p.push("la fraction sort de la droite");
    vrai = Number(m[3]) < x && x < Number(m[4]) && Number(m[4]) === Number(m[3]) + 1;
  }
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  fraction_mixte_ecrire_tpl_vf_droite: corrVfFractionMixte,
  fraction_mixte_regrouper_tpl_vf_droite: corrVfFractionMixte,
  fraction_encadrer_tpl_vf_droite: corrVfFractionMixte,
};
