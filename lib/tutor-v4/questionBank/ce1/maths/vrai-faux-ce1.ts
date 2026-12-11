// lib/tutor-v4/questionBank/ce1/maths/vrai-faux-ce1.ts
//
// ⭐ 11/12/2026 — VRAI OU FAUX COURTS SUR LE DESSIN, au CE1 (comme la 6e, la 5e
// et la 4e). Frédéric : « trop de phrases, il manque des questions courtes, vrai
// ou faux, avec dessin » ; « il y a des élèves faibles » ; « on peut faire pareil
// pour toutes les classes de primaire ».
// ⛔ CP → CE2 : CHAQUE question a des OBJETS dessinés, calmes (fruits, ours,
// rangés par 5), faciles à compter. La valeur n'est jamais écrite sur le dessin.
// Une phrase de 6 à 8 mots ; un piège d'enfant par question ; surtout du ★1.
// Les correcteurs (correcteurs/*.ts) relisent le dessin et refont la décision.

import type { DifficultyLevel, ObjetId, ObjetsCanvasData, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

export type Q = TutorGeneratedQuestionV4;

export const ri = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
export const rc = <T,>(t: readonly T[]): T => t[Math.floor(Math.random() * t.length)];
export const pile = () => Math.random() < 0.5;

/** Les objets calmes qu'on compte, avec leur nom au pluriel. */
export const A_COMPTER: readonly { quoi: ObjetId; pl: string; sg: string; f: boolean }[] = [
  { quoi: "pomme", pl: "pommes", sg: "pomme", f: true },
  { quoi: "orange", pl: "oranges", sg: "orange", f: true },
  { quoi: "fraise", pl: "fraises", sg: "fraise", f: true },
  { quoi: "ananas", pl: "ananas", sg: "ananas", f: false },
  { quoi: "banane", pl: "bananes", sg: "banane", f: true },
  { quoi: "ours", pl: "ours", sg: "ours", f: false },
  { quoi: "poisson", pl: "poissons", sg: "poisson", f: false },
  { quoi: "fleur", pl: "fleurs", sg: "fleur", f: true },
  { quoi: "etoile", pl: "étoiles", sg: "étoile", f: true },
  { quoi: "ballon", pl: "ballons", sg: "ballon", f: false },
];
export type Chose = (typeof A_COMPTER)[number];
export const uneChose = () => rc(A_COMPTER);
export function deuxChoses(): [Chose, Chose] {
  const a = uneChose();
  let b = uneChose();
  while (b.quoi === a.quoi) b = uneChose();
  return [a, b];
}
export const nomDe = (quoi: string) => A_COMPTER.find((c) => c.quoi === quoi);

/** Une phrase « vrai ou faux » en QCM corrigé au texte exact. */
export function vf(text: string, vrai: boolean, explanation: string, canvas: Q["canvas"]): Q {
  const bonne = vrai ? "vrai" : "faux";
  return {
    text,
    format: "qcm",
    choices: ["vrai", "faux"],
    expected: [bonne],
    comparator: "mcq_exact",
    explanation,
    canvas,
  } as Q;
}

/** Un faux proposé : un des pièges, jamais la bonne valeur ni un nombre ≤ 0. */
export function piege(juste: number, faux: readonly number[]): number {
  const f = faux.filter((x) => x > 0 && x !== juste && Number.isInteger(x));
  return f.length ? rc(f) : juste + 1;
}

/** Une ou plusieurs collections à compter, chacune rangée par 5 (20 au plus). */
export function collections(els: { quoi: ObjetId; n: number; label?: string; marque?: boolean }[], width = 330): ObjetsCanvasData {
  return {
    kind: "objets",
    mode: "couleur",
    compter: true,
    colonnes: 1,
    elements: els.map((e) => ({ quoi: e.quoi, nombre: e.n, ...(e.label ? { label: e.label } : {}), ...(e.marque ? { marque: true } : {}) })),
    size: { width },
  };
}

/** Des rangées égales : r rangées de c objets (c ≤ 5), une rangée par ligne. */
export function rangees(quoi: ObjetId, r: number, c: number): ObjetsCanvasData {
  return { kind: "objets", mode: "couleur", colonnes: 1, elements: Array.from({ length: r }, () => ({ quoi, nombre: c })), size: { width: 60 + 58 * c } };
}

/** Le gabarit vrai / faux du CE1. */
export function gabVf(notionId: string, microId: string, id: string, difficulty: DifficultyLevel, hint: string, generate: () => Q): TutorBankItemV4 {
  return { kind: "template", id, niveau: "ce1", matiere: "maths", notionId, microId, difficulty, theme: "neutral", hint, tags: ["ce1", notionId, "vrai_faux", "canvas", "template"], generate } as TutorBankItemV4;
}

/** « de pommes », « d'oranges », « d'ours ». */
export const de = (mot: string) => (/^[aeiouyéèh]/i.test(mot) ? `d'${mot}` : `de ${mot}`);

export function shuffleVf<T>(t: readonly T[]): T[] {
  const a = [...t];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
