// lib/tutor-v4/questionBank/gs/maths/outils-problemes.ts
//
// ⭐ 15/12/2026 — La boîte à outils des banques de GS « Ajouter et enlever »
// (probleme.bank.ts), « Partager et grouper » (partage.bank.ts) et « Longueurs
// et masses » (grandeurs.bank.ts). Mêmes formats de réponse que la banque
// pilote (quantite.bank.ts, voir ses règles en tête) : la rangée 1 → 10, ou
// un DESSIN à toucher (`choixDessins`).

import type {
  CanvasFigure,
  TutorBankItemV4,
  TutorGeneratedQuestionV4,
} from "@/lib/tutor-v4/types";
import type { AnimalId } from "@/lib/canvas/animaux/dessins";
import { FICHES } from "@/lib/canvas/animaux/dessins";
import type { GsChose, GsObjetId, GsSceneCanvasData, GsZone } from "@/lib/canvas/gs-problemes-types";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { entre, unParmi } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

export { entre, unParmi };
export type Q = TutorGeneratedQuestionV4;
export type Niveau = 1 | 2 | 3;

export const melange = <T,>(t: readonly T[]): T[] => melangeEnPlace([...t]);
export const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// ─── Les formats de réponse ───────────────────────────────────────────────────

/** On touche le nombre dans la rangée 1 → 10 (au-delà, le pavé de l'enfant). */
export function auxNombres(text: string, n: number, explanation: string, canvas?: CanvasFigure): Q {
  return { text, format: "short", expected: [String(n)], comparator: "number_equal", saisie: "pave", explanation, canvas };
}

/** On touche un DESSIN. `choix` : le nom dit par la voix → le dessin du bouton. */
export function auxDessins(text: string, bonne: string, choix: Record<string, CanvasFigure>, explanation: string, canvas?: CanvasFigure): Q {
  const choices = melange(Object.keys(choix));
  return { text, format: "qcm", choices, expected: [bonne], comparator: "mcq_exact", explanation, choixDessins: choix, canvas };
}

// ─── Les gabarits ─────────────────────────────────────────────────────────────

const NOTION_DE: Record<string, string> = Object.fromEntries(microSkills.map((m) => [m.id, m.notionId]));

export function gab(microId: string, difficulty: Niveau, hint: string, famille: (niv: Niveau) => Q): TutorBankItemV4 {
  const notionId = NOTION_DE[microId];
  if (!notionId) throw new Error(`micro de GS inconnue : ${microId}`);
  return {
    kind: "template",
    id: `${microId}_${difficulty}`,
    niveau: "gs",
    matiere: "maths",
    notionId,
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["gs", notionId, "canvas", "template"],
    generate: () => famille(difficulty),
  };
}

/** Trois étoiles par micro : ★1 « à partir de 4 ans », ★2 « 5 ans », ★3 « voire au-delà ». */
export function troisEtoiles(microId: string, hints: [string, string, string], famille: (niv: Niveau) => Q): TutorBankItemV4[] {
  return [gab(microId, 1, hints[0], famille), gab(microId, 2, hints[1], famille), gab(microId, 3, hints[2], famille)];
}

// ─── Les mots des choses ──────────────────────────────────────────────────────

const OBJETS: Record<GsObjetId, { un: string; pluriel: string }> = {
  bille: { un: "une bille", pluriel: "billes" },
  cube: { un: "un cube", pluriel: "cubes" },
  jeton: { un: "un jeton", pluriel: "jetons" },
  gateau: { un: "un gâteau", pluriel: "gâteaux" },
  pomme: { un: "une pomme", pluriel: "pommes" },
  fraise: { un: "une fraise", pluriel: "fraises" },
  carotte: { un: "une carotte", pluriel: "carottes" },
  oeuf: { un: "un œuf", pluriel: "œufs" },
  bonbon: { un: "un bonbon", pluriel: "bonbons" },
  ballon: { un: "un ballon", pluriel: "ballons" },
  fleur: { un: "une fleur", pluriel: "fleurs" },
  velo: { un: "un vélo", pluriel: "vélos" },
  poupee: { un: "une poupée", pluriel: "poupées" },
  enfant: { un: "un enfant", pluriel: "enfants" },
  biscuit: { un: "un biscuit", pluriel: "biscuits" },
  os: { un: "un os", pluriel: "os" },
  chapeau: { un: "un chapeau", pluriel: "chapeaux" },
};

const estAnimal = (c: GsChose): c is AnimalId => c in FICHES;

/** « une poule », « un œuf ». */
export const un = (c: GsChose) => (estAnimal(c) ? FICHES[c].un : OBJETS[c].un);
/** « poules », « œufs ». */
export const des = (c: GsChose) => (estAnimal(c) ? FICHES[c].pluriel : OBJETS[c].pluriel);
/** « poule », « œuf ». */
export const nom = (c: GsChose) => un(c).replace(/^une? /, "");
export const feminin = (c: GsChose) => un(c).startsWith("une ");

const VOYELLE = /^[aeiouyàâéèêëîïôœh]/i;
/** « de poules », « d'œufs ». */
export const de = (mots: string) => (VOYELLE.test(mots) ? `d'${mots}` : `de ${mots}`);
/** « la poule », « l'œuf », « le chat ». */
export function le(c: GsChose): string {
  const n = nom(c);
  if (VOYELLE.test(n)) return `l'${n}`;
  return feminin(c) ? `la ${n}` : `le ${n}`;
}

/** Les nombres dits en lettres dans la correction (jamais de chiffres collés à un signe). */
export const EN_LETTRES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze"];

/** « un, et encore un, ça fait deux ; … » : le geste du BO, à partir de `depart`. */
export function etEncoreUn(depart: number, combien: number): string {
  const etapes: string[] = [];
  for (let k = 1; k <= Math.min(combien, 3); k++) etapes.push(`et encore un, ça fait ${depart + k}`);
  const suite = combien > 3 ? `… jusqu'à ${depart + combien}` : "";
  return `${depart}, ${etapes.join(", ")}${suite}.`;
}

/** « 6, encore un de moins, ça fait 5… » : le décompte. */
export function unDeMoins(depart: number, combien: number): string {
  const etapes: string[] = [];
  for (let k = 1; k <= Math.min(combien, 3); k++) etapes.push(`un de moins, ça fait ${depart - k}`);
  const suite = combien > 3 ? `… jusqu'à ${depart - combien}` : "";
  return `${depart}, ${etapes.join(", ")}${suite}.`;
}

/** Prénoms d'enfants, filles et garçons, d'ici et d'ailleurs. */
export const PRENOMS = ["Lou", "Téo", "Inès", "Malo", "Jade", "Yanis", "Naïa", "Sacha", "Emma", "Noé", "Lina", "Amir", "Chloé", "Hugo", "Maya", "Adam"];

/** Deux prénoms différents. */
export function deuxPrenoms(): [string, string] {
  const [a, b] = melange(PRENOMS);
  return [a, b];
}

// ─── Les couleurs qui nomment ─────────────────────────────────────────────────

export const COULEURS = [
  { hex: "#ef4444", m: "rouge", f: "rouge", mp: "rouges", fp: "rouges" },
  { hex: "#3b82f6", m: "bleu", f: "bleue", mp: "bleus", fp: "bleues" },
  { hex: "#eab308", m: "jaune", f: "jaune", mp: "jaunes", fp: "jaunes" },
  { hex: "#22c55e", m: "vert", f: "verte", mp: "verts", fp: "vertes" },
  // ⚠️ 15/12 : le violet se confondait avec le bleu sur la planche : du rose.
  { hex: "#ec4899", m: "rose", f: "rose", mp: "roses", fp: "roses" },
] as const;
export type Couleur = (typeof COULEURS)[number];

/** Des couleurs différentes. */
export const couleursDifferentes = (n: number): Couleur[] => melange(COULEURS).slice(0, n);

// ─── Le dessin ────────────────────────────────────────────────────────────────

export function scene(zones: GsZone[], o: { taille?: number; description?: string; bande?: GsSceneCanvasData["bande"]; empiler?: boolean } = {}): GsSceneCanvasData {
  return {
    kind: "gs_scene",
    zones,
    taille: o.taille ?? 40,
    graine: entre(1, 999_999),
    description: o.description ?? "une petite histoire en dessin",
    ...(o.bande ? { bande: o.bande } : {}),
    ...(o.empiler ? { empiler: true } : {}),
  };
}

/** Une zone d'un seul tas. */
export const tas = (chose: GsChose, nombre: number, o: Omit<GsZone, "tas"> & { couleur?: string } = {}): GsZone => {
  const { couleur, ...reste } = o;
  return { ...reste, tas: [{ chose, nombre, ...(couleur ? { couleur } : {}) }] };
};
