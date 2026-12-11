// ⭐ 11/12/2026 — VRAI OU FAUX COURTS SUR LE DESSIN, CM2 (comme la 6e, la 5e
// et la 4e le même jour). Frédéric : « trop de phrases ; il manque des questions
// courtes, style vrai ou faux, avec dessin » ; « il y a des élèves faibles » ;
// puis « on a refait coach 6e, on peut faire pareil pour CM2 ».
// Une phrase de 8 mots environ, « Vrai ou faux : … », la réponse se LIT sur le
// dessin, qui n'écrit jamais la valeur demandée. Moitié vrai, moitié faux ; le
// faux est un piège classique. Un fichier vf-<notion>.ts par notion, ses
// correcteurs dans correcteurs/vf-<notion>.ts (ils relisent le dessin).
import type { TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

export type QVf = TutorGeneratedQuestionV4;
export const rnd = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
export const tirer = <T,>(l: readonly T[]): T => l[Math.floor(Math.random() * l.length)];
export const pileOuFace = () => Math.random() < 0.5;
/** Un piège tiré parmi ceux qui ne retombent pas sur la bonne valeur. */
export const piege = (juste: number, faux: number[]) => {
  const f = [...new Set(faux)].filter((x) => x > 0 && Math.abs(x - juste) > 1e-9);
  return f[Math.floor(Math.random() * f.length)];
};
/** Nombre à la française : 3,5 et 12 500. */
export const fr = (x: number) => {
  const r = Math.round(x * 1000) / 1000;
  const [e, d] = String(Math.abs(r)).split(".");
  return (r < 0 ? "−" : "") + e.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? "," + d : "");
};

export function vf(text: string, vrai: boolean, explication: string, canvas: unknown): QVf {
  return {
    text,
    format: "qcm",
    choices: melangeEnPlace([vrai ? "vrai" : "faux", vrai ? "faux" : "vrai"]),
    expected: [vrai ? "vrai" : "faux"],
    comparator: "mcq_exact",
    explanation: `${explication}\n\nConclusion : ${vrai ? "vrai" : "faux"}.`,
    canvas,
  } as QVf;
}

/** Fabrique de gabarits pour une notion : gab(id, micro, ★, indice, générateur). */
export const fabriqueVf = (notionId: string) =>
  (id: string, microId: string, difficulty: number, hint: string, generate: () => QVf): TutorBankItemV4 =>
    ({ kind: "template", id, niveau: "cm2", matiere: "maths", notionId, microId, difficulty, theme: "neutral", hint, tags: [notionId, "vrai_faux", "canvas", "template"], generate }) as unknown as TutorBankItemV4;

/** ⭐ Reprendre tels quels des vrai ou faux de la 6e du même jour, rangés dans
 *  les micros du CM2. table : [id 6e, id CM2, micro CM2]. Le correcteur 6e suit
 *  (correcteurs/vf-outils.ts, correcteursRepris). */
export function reprendre6e(source: TutorBankItemV4[], table: [string, string, string][], notionId: string): TutorBankItemV4[] {
  return table.map(([id6e, id, microId]) => {
    const g = source.find((x) => x.id === id6e);
    if (!g) throw new Error(`gabarit 6e ${id6e} introuvable`);
    return { ...g, id, niveau: "cm2", notionId, microId, tags: [notionId, "vrai_faux", "canvas", "template"] } as TutorBankItemV4;
  });
}
