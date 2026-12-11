// Correcteurs des vrai ou faux « nombres entiers » du CE2 (11/12/2026) : on relit le matériel.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { verdict } from "../vrai-faux/outils-vf-ce2";

function corr(q: any): string[] {
  const c = q.canvas;
  if (c?.kind !== "base_dix") return verdict(q, "canvas base_dix attendu");
  const C = c.centaines ?? 0, D = c.dizaines ?? 0, U = c.unites ?? 0, n = 100 * C + 10 * D + U;
  if (C > 9 || D > 9 || U > 9) return verdict(q, "matériel non échangé");
  const t: string = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/ce nombre est (\d+)\.$/))) return verdict(q, Number(m[1]) === n);
  if ((m = t.match(/il y a (\d+) (dizaines|centaines|unités)\.$/))) return verdict(q, Number(m[1]) === (m[2] === "dizaines" ? D : m[2] === "centaines" ? C : U));
  if ((m = t.match(/ce nombre est (plus grand|plus petit) que (\d+)\.$/))) return verdict(q, m[1] === "plus grand" ? n > Number(m[2]) : n < Number(m[2]));
  return verdict(q, `phrase non lue : ${t}`);
}
export const CORRECTEURS: CorrecteursMaths = {
  ce2_entier_decomposer_tpl_vf_lire: corr,
  ce2_entier_milliers_tpl_vf_rang: corr,
  ce2_entier_comparer_tpl_vf_dessin: corr,
};
