// lib/tutor-v4/questionBank/ce2/maths/vrai-faux/outils-vf-ce2.ts
//
// ⭐ 11/12/2026 — LES VRAI OU FAUX COURTS SUR LE DESSIN DU CE2.
// Frédéric, après la 6e, la 5e et la 4e : « on a refait coach 6e, on peut faire
// pareil pour toutes les classes de primaire ». Les élèves lisent mal, et il y a
// des élèves faibles : une phrase de 6 à 8 mots, « vrai » ou « faux », et un
// DESSIN d'objets calmes (fruits, ours, animaux, cubes rangés) sur lequel on
// vérifie. Un piège classique par question ; la valeur n'est jamais écrite sur
// le dessin. Surtout du ★1, un peu de ★2.
//
// Chaque notion a son fichier ici ; ses correcteurs sont dans ../correcteurs/,
// ils relisent le DESSIN et la phrase (500 tirages justes par gabarit).

import type { ObjetId, ObjetsCanvasData, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

export type Q = TutorGeneratedQuestionV4;

export const rint = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
export const pick = <T>(t: readonly T[]): T => t[Math.floor(Math.random() * t.length)];
export const pile = () => Math.random() < 0.5;

/** Un faux tiré parmi les pièges (positifs, différents du juste). */
export function piege(juste: number, pieges: readonly number[]): number {
  const f = pieges.filter((x) => x > 0 && x !== juste && Number.isInteger(x));
  return f.length ? pick(f) : juste + 1;
}

/** La question vrai ou faux : deux choix, mélangés, corrigés au texte exact. */
export function vf(text: string, vrai: boolean, explication: string, canvas: unknown): Q {
  const juste = vrai ? "vrai" : "faux";
  return {
    text,
    format: "qcm",
    choices: pile() ? ["vrai", "faux"] : ["faux", "vrai"],
    expected: [juste],
    comparator: "mcq_exact",
    explanation: `${explication}\n\nC'est ${vrai ? "VRAI" : "FAUX"}.`,
    canvas,
  } as Q;
}

export function gabVf(id: string, notionId: string, microId: string, difficulty: 1 | 2, hint: string, generate: () => Q): TutorBankItemV4 {
  return {
    kind: "template",
    id,
    niveau: "ce2",
    matiere: "maths",
    notionId,
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["ce2", notionId, "vrai_faux", "canvas", "template"],
    generate,
  } as TutorBankItemV4;
}

/** Les objets à compter (fruits, ours, billes…). */
export const FRUITS = [
  { quoi: "pomme", mots: "pommes" },
  { quoi: "orange", mots: "oranges" },
  { quoi: "fraise", mots: "fraises" },
  { quoi: "ananas", mots: "ananas" },
  { quoi: "banane", mots: "bananes" },
  { quoi: "ours", mots: "ours" },
  { quoi: "bille", mots: "billes" },
  { quoi: "ballon", mots: "ballons" },
] as const satisfies readonly { quoi: ObjetId; mots: string }[];
export type Chose = (typeof FRUITS)[number];

export const chose = (sauf: readonly string[] = []): Chose => pick(FRUITS.filter((f) => !sauf.includes(f.quoi)));

/** Une ou plusieurs collections à compter, rangées par 5 (20 au plus chacune).
 *  `label` : le mot (jamais un nombre). */
export function aCompter(groupes: readonly { quoi: ObjetId; nombre: number; label?: string }[], colonnes?: number): ObjetsCanvasData {
  return {
    kind: "objets",
    compter: true,
    mode: "couleur",
    elements: groupes.map((g) => ({ quoi: g.quoi, nombre: g.nombre, ...(g.label ? { label: g.label } : {}) })),
    ...(colonnes ? { colonnes } : {}),
  };
}

/** Relit les collections d'un canvas `objets` (correcteurs). */
export function lireObjets(c: any): { quoi: string; nombre: number; label?: string }[] | null {
  if (c?.kind !== "objets" || c.compter !== true || !Array.isArray(c.elements)) return null;
  return c.elements.map((e: any) => ({ quoi: e.quoi, nombre: e.nombre ?? 1, label: e.label }));
}

/** Correcteur commun : choix exacts, attendu cohérent avec ce que le correcteur a relu. */
export function verdict(q: Q, vrai: boolean | string): string[] {
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  if (typeof vrai === "string") return [...p, vrai];
  const mots = q.text.replace(/^Vrai ou faux : /, "").split(/\s+/).length;
  if (mots > 9) p.push(`phrase trop longue (${mots} mots) : ${q.text}`);
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

/** Des animaux calmes, rangés en grille de `colonnes` (multiplication, division). */
export const ANIMAUX_RANGES = ["poule", "canard", "lapin", "mouton", "poisson", "coccinelle", "escargot", "poussin"] as const;
export function enRangees(animal: string, nombre: number, colonnes: number, graine = rint(1, 999_999)) {
  return { kind: "animaux", groupes: [{ animal, nombre }], colonnes, disposition: "grille", melange: false, graine, description: "des animaux rangés" } as const;
}
/** Relit une grille d'animaux : nombre total et colonnes. */
export function lireRangees(c: any): { n: number; col: number; pluriel?: string } | null {
  if (c?.kind !== "animaux" || !Array.isArray(c.groupes) || c.groupes.length !== 1 || c.disposition !== "grille") return null;
  return { n: c.groupes[0].nombre, col: c.colonnes ?? 5 };
}
/** Cadres de dix : `nombre` jetons rouges, `ajout` bleus, `cadres` cadres. */
export const cadres = (nombre: number, nbCadres: number, ajout?: number) =>
  ({ kind: "base_dix", variante: "cadres", nombre, cadres: nbCadres, ...(ajout ? { ajout } : {}) }) as const;
