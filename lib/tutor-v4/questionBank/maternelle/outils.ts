// lib/tutor-v4/questionBank/maternelle/outils.ts
//
// ⭐ 16/12/2026 — La boîte à outils de la petite section (3 ans) et de la moyenne
// section (4 ans). Plan : manim/PLAN-petite-moyenne-section.md.
//
// ⭐ ON NE RECOPIE PAS LA GRANDE SECTION : ses étoiles 1 et 2 sont déjà calées sur
// les âges du BO (★1 jusqu'à 3, parfois 4 ; ★2 jusqu'à 6). `gs()` tire une
// question de GS, la garde si elle respecte la borne demandée, et `reduire`
// retire des choix (deux dessins seulement en petite section).
//
// ⭐ L'ENFANT NE LIT PAS LES CHIFFRES : « combien ? » se répond avec des CARTES À
// POINTS (`enCartes`). La rangée de chiffres 1 → 6 ne vient qu'à ★3, en moyenne
// section. Le nom d'une carte (« la carte rouge ») ne dit jamais la réponse.

import type { GsFormeElement } from "@/lib/canvas/gs-formes";
import type { GsObjetId } from "@/lib/canvas/gs-problemes-types";
import { mathsGsQuestionBank } from "@/lib/tutor-v4/questionBank/gs/maths";
import { auxDessins, COULEURS, des, melange, scene, tas, type Niveau, type Q } from "@/lib/tutor-v4/questionBank/gs/maths/outils-problemes";
import type { CanvasFigure, SchoolLevel, TutorBankItemV4 } from "@/lib/tutor-v4/types";

export * from "@/lib/tutor-v4/questionBank/gs/maths/outils-problemes";

// ─── Reprendre une question de grande section ─────────────────────────────────

/** La réponse attendue, en nombre. */
export const val = (q: Q) => Number(q.expected?.[0]);

/** Garde la bonne réponse et `k - 1` pièges. */
export function reduire(q: Q, k: number): Q {
  if (!q.choices || q.choices.length <= k) return q;
  const bonne = String(q.expected?.[0]);
  const choices = melange([bonne, ...melange(q.choices.filter((c) => c !== bonne)).slice(0, k - 1)]);
  const dessins = q.choixDessins;
  return { ...q, choices, ...(dessins ? { choixDessins: Object.fromEntries(choices.map((c) => [c, dessins[c]])) } : {}) };
}

/** Une question de la banque de GS (`gs_quantite_voir_1`…) qui respecte `ok`. */
export function gs(id: string, ok: (q: Q) => boolean = () => true): Q {
  const item = mathsGsQuestionBank.find((i) => i.id === id);
  if (!item || item.kind !== "template") throw new Error(`question de GS inconnue : ${id}`);
  for (let essai = 0; essai < 2000; essai++) {
    const q = item.generate();
    if (ok(q)) return q;
  }
  throw new Error(`aucune question de GS ne convient : ${id}`);
}

// ─── Les cartes à points ──────────────────────────────────────────────────────

/** Les points du dé, dans une grille de 3 × 3. */
const FACES: readonly (readonly (readonly [number, number])[])[] = [
  [],
  [[1, 1]],
  [[0, 0], [2, 2]],
  [[0, 0], [1, 1], [2, 2]],
  [[0, 0], [2, 0], [0, 2], [2, 2]],
  [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]],
  [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]],
];

export function carte(n: number, cadre: string): CanvasFigure {
  const elements: GsFormeElement[] = FACES[n].map(([x, y]) => ({ forme: "disque", couleur: "#334155", x: x + 0.5, y: y + 0.5, largeur: 0.8, hauteur: 0.8 }));
  return { kind: "gs_formes", disposition: "libre", elements, grille: { largeur: 3, hauteur: 3 }, case: 34, cadre, description: "une carte avec des points" };
}

/** Deux dés côte à côte (le dessin de GS n'en montre qu'un jusqu'à six points). */
export function deuxDes(a: number, b: number): CanvasFigure {
  const de = (n: number, x0: number): GsFormeElement[] => [
    { forme: "carre", couleur: "#ffffff", x: x0 + 1.6, y: 1.6, largeur: 3.2, hauteur: 3.2 },
    ...FACES[n].map(([x, y]): GsFormeElement => ({ forme: "disque", couleur: "#dc2626", x: x0 + x + 0.6, y: y + 0.6, largeur: 0.75, hauteur: 0.75 })),
  ];
  return { kind: "gs_formes", disposition: "libre", elements: [...de(a, 0), ...de(b, 4)], grille: { largeur: 7.2, hauteur: 3.2 }, case: 40, description: "deux dés" };
}

/** `k` nombres différents entre 1 et `max`, les plus proches de `n`, dont `n`. */
export function autour(n: number, k: number, max: number): number[] {
  const autres = melange(Array.from({ length: max }, (_, i) => i + 1).filter((x) => x !== n)).sort((a, b) => Math.abs(a - n) - Math.abs(b - n));
  return melange([n, ...autres.slice(0, k - 1)]);
}

/** `k` cartes, dont une à `n` points. */
export function cartes(n: number, k: number, max: number) {
  const choix: Record<string, CanvasFigure> = {};
  const couleurs = melange(COULEURS);
  let bonne = "";
  autour(n, k, max).forEach((x, i) => {
    const nomCarte = `la carte ${couleurs[i].f}`;
    choix[nomCarte] = carte(x, couleurs[i].hex);
    if (x === n) bonne = nomCarte;
  });
  return { choix, bonne };
}

/** « Combien ? » : la question de nombre se répond en touchant une carte à points. */
export function enCartes(q: Q, k: number, max: number): Q {
  const { choix, bonne } = cartes(val(q), k, Math.max(max, val(q)));
  return auxDessins(`${q.text} Touche la bonne carte.`, bonne, choix, `${q.explanation} C'est ${bonne}.`, q.canvas);
}

// ─── Le panier, l'assiette, la boîte ──────────────────────────────────────────
// Trois contenants qui se nomment sans rien dire de la quantité.

const CONTENANTS = [
  { le: "le panier", contenant: "panier" },
  { le: "l'assiette", contenant: "assiette" },
  { le: "la boîte", contenant: "boite" },
] as const;

/** `k` contenants du même objet, dont un seul en a `n`. */
export function contenants(c: GsObjetId, n: number, k: number, max: number) {
  const choix: Record<string, CanvasFigure> = {};
  const ou = melange(CONTENANTS);
  let bonne = "";
  autour(n, k, max).forEach((x, i) => {
    choix[ou[i].le] = scene([tas(c, x, { contenant: ou[i].contenant, colonnes: 3 })], { taille: 78, description: `des ${des(c)}` });
    if (x === n) bonne = ou[i].le;
  });
  return { choix, bonne };
}

/** Ce que chacun attend : un objet pour chaque animal ou chaque enfant. */
export const BESOINS = [
  { p: "lapin", o: "carotte" }, { p: "chien", o: "os" }, { p: "cochon", o: "pomme" },
  { p: "enfant", o: "ballon" }, { p: "enfant", o: "chapeau" }, { p: "enfant", o: "gateau" }, { p: "poupee", o: "fleur" },
] as const;

export const GOURMANDISES: readonly GsObjetId[] = ["pomme", "fraise", "carotte", "biscuit", "gateau", "bonbon"];
export const JOUETS: readonly GsObjetId[] = ["bille", "cube", "ballon", "jeton"];

// ─── Les moments de la journée ────────────────────────────────────────────────

const NOM_MOMENT = {
  nuit: "dormir dans son lit",
  repas: "manger le repas",
  recreation: "jouer à la récréation",
  dents: "se brosser les dents",
  mains: "se laver les mains",
} as const;
type Moment = keyof typeof NOM_MOMENT;
/** `pieges` : seulement des images qu'un enfant ne peut pas défendre. */
export type QuestionMoment = { texte: string; bonne: Moment; pieges: readonly Moment[]; dire: string };

export function moment(m: QuestionMoment, k: number): Q {
  const choix: Record<string, CanvasFigure> = {};
  for (const a of [m.bonne, ...melange(m.pieges).slice(0, k - 1)]) choix[NOM_MOMENT[a]] = { kind: "gs_temps", variante: "activite", activite: a };
  return auxDessins(m.texte, NOM_MOMENT[m.bonne], choix, m.dire);
}

// ─── Les gabarits ─────────────────────────────────────────────────────────────

/** La fabrique d'une classe : trois étoiles par micro. */
export function fabrique(classe: SchoolLevel, micros: readonly { id: string; notionId: string }[]) {
  const notionDe = new Map(micros.map((m) => [m.id, m.notionId]));
  return (microId: string, hint: string, famille: (niv: Niveau) => Q): TutorBankItemV4[] => {
    const notionId = notionDe.get(microId);
    if (!notionId) throw new Error(`micro inconnue (${classe}) : ${microId}`);
    return ([1, 2, 3] as const).map((difficulty): TutorBankItemV4 => ({
      kind: "template",
      id: `${microId}_${difficulty}`,
      niveau: classe,
      matiere: "maths",
      notionId,
      microId,
      difficulty,
      theme: "neutral",
      hint,
      tags: [classe, notionId, "canvas", "template"],
      generate: () => famille(difficulty),
    }));
  };
}
