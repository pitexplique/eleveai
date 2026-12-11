// Outils communs des correcteurs vrai/faux SUR LE DESSIN de 3e (11/12/2026).
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

/** « −3 », « 2,5 » → nombre. */
export const nb = (s: string) => Number(String(s).replace(/[−–]/g, "-").replace(",", "."));
export const NB = String.raw`[−-]?\d+(?:,\d+)?`;
export const egal = (a: number, b: number) => Math.abs(a - b) < 1e-9;

/** Les règles de forme d'un vrai/faux : choix « vrai|faux », dessin présent, phrase courte. */
export function formeVraiFaux(q: TutorGeneratedQuestionV4): string[] {
  const p: string[] = [];
  if (!q.canvas) p.push("il faut un dessin");
  const ch = (q.choices ?? []).map((c) => String(c).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  if (q.comparator !== "mcq_exact") p.push(`comparateur ${q.comparator}`);
  const m = q.text.match(/^Vrai ou faux : (.+)$/);
  if (!m) p.push(`la phrase ne commence pas par « Vrai ou faux : » : ${q.text}`);
  else {
    const mots = m[1].split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
    if (mots < 2 || mots > 9) p.push(`${mots} mots après « Vrai ou faux : » (9 au plus)`);
  }
  return p;
}
/** Compare la réponse attendue au verdict recalculé (null = phrase non lue). */
export function verdict(q: TutorGeneratedQuestionV4, vrai: boolean | null): string[] {
  if (vrai === null) return [`phrase non lue : ${q.text}`];
  return q.expected[0] === (vrai ? "vrai" : "faux") ? [] : [`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`];
}
