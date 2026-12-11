// ⭐ 11/12/2026 — VRAI OU FAUX COURTS SUR LE DESSIN, AU CP (comme la 6e, la 5e et
// la 4e le même jour). Frédéric : « trop de phrases ; il manque des questions
// courtes, vrai ou faux, avec dessin » ; « il y a des élèves faibles » ; « on a
// refait coach 6e, on peut faire pareil pour toutes les classes de primaire ».
//
// ⛔ AU CP : une phrase de 4 à 6 mots après « Vrai ou faux : » (beaucoup ne
// lisent pas encore, le coach sonore la lit) ; surtout du ★1 ; UN piège
// classique par question ; la valeur demandée n'est JAMAIS écrite sur le dessin.
// ⛔ CP → CE2 : chaque question a des OBJETS dessinés, calmes (fruits, ours,
// billes), rangés par lignes de cinq (`compter: true`), faciles à compter.
//
// Les correcteurs relisent le DESSIN : correcteurs/*.ts (CORRECTEURS_CP),
// lancés par scripts/verifier-correcteurs-maths-cp.ts sur 500 tirages.

import type { CanvasFigure, ObjetId, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

export const entre = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
export const unDe = <T,>(t: readonly T[]): T => t[Math.floor(Math.random() * t.length)];
export const pileOuFace = () => Math.random() < 0.5;

/** Les objets calmes du CP : `mots` = le pluriel, `le` = « la pomme », `de` = « de pommes ». */
export type ObjCp = { quoi: ObjetId; mots: string; le: string; de: string };
export const OBJETS_CP: readonly ObjCp[] = [
  { quoi: "pomme", mots: "pommes", le: "la pomme", de: "de pommes" },
  { quoi: "orange", mots: "oranges", le: "l'orange", de: "d'oranges" },
  { quoi: "fraise", mots: "fraises", le: "la fraise", de: "de fraises" },
  { quoi: "ours", mots: "ours", le: "l'ours", de: "d'ours" },
  { quoi: "bille", mots: "billes", le: "la bille", de: "de billes" },
  { quoi: "ananas", mots: "ananas", le: "l'ananas", de: "d'ananas" },
  { quoi: "banane", mots: "bananes", le: "la banane", de: "de bananes" },
  { quoi: "coquillage", mots: "coquillages", le: "le coquillage", de: "de coquillages" },
  { quoi: "etoile", mots: "étoiles", le: "l'étoile", de: "d'étoiles" },
  { quoi: "fleur", mots: "fleurs", le: "la fleur", de: "de fleurs" },
  { quoi: "ballon", mots: "ballons", le: "le ballon", de: "de ballons" },
  { quoi: "poisson", mots: "poissons", le: "le poisson", de: "de poissons" },
];
export const objetCp = () => unDe(OBJETS_CP);
export function deuxObjetsCp(): [ObjCp, ObjCp] {
  const a = objetCp();
  let b = objetCp();
  while (b.quoi === a.quoi) b = objetCp();
  return [a, b];
}

/** Des collections à compter, côte à côte, rangées par lignes de cinq. Aucun nombre écrit. */
export function collections(groupes: { quoi: ObjetId; nombre: number }[]): CanvasFigure {
  return {
    kind: "objets",
    mode: "couleur",
    compter: true,
    colonnes: groupes.length,
    size: { width: Math.min(460, 200 * groupes.length) },
    elements: groupes.map((g) => ({ quoi: g.quoi, nombre: g.nombre })),
  };
}

/** Un nombre faux tiré parmi les pièges (positifs, différents du juste). */
export function autreQue(juste: number, faux: number[]): number {
  const f = [...new Set(faux)].filter((x) => Number.isInteger(x) && x > 0 && x !== juste);
  return f[Math.floor(Math.random() * f.length)];
}

/** La question : « Vrai ou faux : … », deux boutons, corrigée au texte exact. */
export function vfCp(phrase: string, vrai: boolean, explication: string, canvas: CanvasFigure): TutorGeneratedQuestionV4 {
  const juste = vrai ? "vrai" : "faux";
  return {
    text: `Vrai ou faux : ${phrase}`,
    format: "qcm",
    choices: melangeEnPlace(["vrai", "faux"]),
    expected: [juste],
    comparator: "mcq_exact",
    explanation: `C'est ${juste}. ${explication}`,
    canvas,
  };
}

export function gabVfCp(
  id: string,
  notionId: string,
  microId: string,
  difficulty: 1 | 2 | 3,
  hint: string,
  generate: () => TutorGeneratedQuestionV4,
): TutorBankItemV4 {
  return {
    kind: "template",
    id,
    niveau: "cp",
    matiere: "maths",
    notionId,
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["cp", notionId, "vrai_faux", "canvas", "template"],
    generate,
  } as TutorBankItemV4;
}
