// ⭐ 11/12/2026 — outils des correcteurs des vrai ou faux sur le dessin (CM2).
import type { Q } from "./outils";

/** Les choix sont exactement « vrai » et « faux ». */
export const choixVf = (q: Q): string[] => {
  const ch = (q.choices ?? []).map((c) => String(c).trim()).sort().join("|");
  return ch === "faux|vrai" ? [] : [`choix : ${ch}`];
};
/** Fin commune : vrai === null → phrase non lue ; sinon l'attendue doit suivre. */
export function finVf(q: Q, vrai: boolean | null, p: string[]): string[] {
  if (vrai === null) return [...p, `phrase non lue : ${q.text}`];
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}
export const eq = (a: number, b: number) => Math.abs(a - b) < 1e-9;
/** « 3,5 » ou « 12 500 » → nombre. */
export const nb = (s: string) => Number(String(s).replace(/[\s  ]/g, "").replace("−", "-").replace(",", "."));
/** Les fractions a/b du texte. */
export const fractionsDe = (t: string) => [...t.matchAll(/(\d+)\/(\d+)/g)].map((m) => [Number(m[1]), Number(m[2])] as [number, number]);
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
/** Les correcteurs 6e des gabarits repris (voir reprendre6e). */
export const correcteursRepris = (c6e: CorrecteursMaths, table: [string, string, string][]): CorrecteursMaths =>
  Object.fromEntries(table.map(([id6e, id]) => {
    if (!c6e[id6e]) throw new Error(`correcteur 6e ${id6e} introuvable`);
    return [id, c6e[id6e]];
  }));
