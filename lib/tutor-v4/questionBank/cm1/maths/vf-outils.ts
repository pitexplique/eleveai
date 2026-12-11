// ⭐ 11/12/2026 — VRAI OU FAUX COURTS SUR LE DESSIN, CM1 (comme en 6e, 5e, 4e).
// Frédéric : « trop de phrases ; il manque des questions courtes, style vrai ou
// faux, avec dessin » ; « il y a des élèves faibles » ; « on peut faire pareil
// pour toutes les classes de primaire ». Une phrase de 9 mots au plus, la réponse
// se lit sur la figure, la valeur demandée n'y est jamais écrite. Surtout du ★1.
// Les correcteurs (correcteurs/vf-*.ts) relisent le dessin et la phrase.
import type { TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

export type QVf = TutorGeneratedQuestionV4;
export const hasard = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;
export const un = <T,>(t: readonly T[]): T => t[Math.floor(Math.random() * t.length)];
export const pile = () => Math.random() < 0.5;
/** Un faux parmi les pièges, différent du juste (et positif si demandé). */
export function piege<T>(juste: T, faux: T[], ok: (x: T) => boolean = () => true): T {
  const f = faux.filter((x) => x !== juste && ok(x));
  if (!f.length) throw new Error(`aucun piège pour ${String(juste)}`);
  return un(f);
}
/** « 1 234 » : espace fine entre les milliers, virgule décimale. */
export const nb = (x: number) => {
  const [e, d] = String(Math.round(x * 1000) / 1000).split(".");
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? `,${d}` : "");
};
export function vf(text: string, vrai: boolean, explication: string, canvas: unknown): QVf {
  return {
    text: `Vrai ou faux : ${text}`,
    format: "qcm",
    choices: melangeEnPlace(["vrai", "faux"]),
    expected: [vrai ? "vrai" : "faux"],
    comparator: "mcq_exact",
    explanation: `${explication}\n\nConclusion : ${vrai ? "vrai" : "faux"}.`,
    canvas,
  } as QVf;
}
export function gabVf(notionId: string, id: string, microId: string, difficulty: 1 | 2, hint: string, generate: () => QVf): TutorBankItemV4 {
  return { kind: "template", id: `cm1_vf_${id}`, niveau: "cm1", matiere: "maths", notionId, microId, difficulty, theme: "neutral", hint, tags: [notionId, "vrai_faux", "canvas", "template"], generate } as TutorBankItemV4;
}
