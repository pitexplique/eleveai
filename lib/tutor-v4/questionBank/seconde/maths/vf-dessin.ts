// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN, seconde et première STMG.
//
// Frédéric, sur la scène planche du coach : « j'aime le style mais il y a trop
// de phrases, il manque des questions courtes, style vrai ou faux, avec dessin » ;
// « il y a des élèves faibles » ; le 11/12 au soir : « adapte le même système de
// la terminale jusqu'au CP ». Au lycée la phrase reste courte mais du niveau :
// lire une courbe, un tableau, un vecteur, un arbre, un diagramme.
//
// Les aides communes aux banques de seconde et de STMG : la question vrai/faux,
// le gabarit, les repères. Chaque banque garde ses générateurs, et son correcteur
// (correcteurs/vf-<banque>.ts) relit le dessin et la phrase pour décider lui-même.

import type { CanvasFigure, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

/** Un entier au hasard entre a et b compris. */
export const ent = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
/** Un élément au hasard. */
export const un = <T,>(t: readonly T[]): T => t[Math.floor(Math.random() * t.length)];
/** Vrai une fois sur deux. */
export const pile = () => Math.random() < 0.5;
/** Arrondi à 10⁻⁶ (supprime le bruit des flottants). */
export const r6 = (x: number) => Math.round(x * 1e6) / 1e6;

/** Un nombre écrit en LaTeX à la française : 2{,}5 ; −3 ; 0{,}25. */
export function nbL(x: number): string {
  const v = r6(x);
  return String(v).replace(".", "{,}");
}
/** Un nombre écrit en texte à la française (hors $…$) : 2,5. */
export function nbT(x: number): string {
  return String(r6(x)).replace(".", ",");
}

/** La question vrai/faux : deux choix, la réponse se lit sur le dessin (canvas obligatoire). */
export function vf(text: string, vrai: boolean, explication: string, canvas: CanvasFigure): TutorGeneratedQuestionV4 {
  return {
    text,
    format: "qcm",
    choices: melangeEnPlace(["vrai", "faux"]),
    expected: [vrai ? "vrai" : "faux"],
    comparator: "mcq_exact",
    explanation: `${vrai ? "Vrai" : "Faux"}. ${explication}`,
    canvas,
  };
}

/** Le gabarit vrai/faux d'une notion : `gab(id, microId, difficulty, hint, generate)`. */
export function gabaritVf(niveau: "seconde" | "stmg", notionId: string) {
  return (id: string, microId: string, difficulty: 1 | 2, hint: string, generate: () => TutorGeneratedQuestionV4): TutorBankItemV4 =>
    ({
      kind: "template",
      id,
      niveau,
      matiere: "maths",
      notionId,
      microId,
      difficulty,
      theme: "neutral",
      hint,
      tags: [niveau, "maths", "vrai_faux", "canvas", "template"],
      generate,
    }) as TutorBankItemV4;
}

export const BLEU = "#2563eb";
export const ORANGE = "#b45309";
export const ROUGE = "#dc2626";
export const VERT = "#059669";

type PointRepere = { x: number; y: number; label?: string; couleur?: string; ouvert?: boolean; labelGauche?: boolean };
type CourbeRepere = { id: string; type: "lineaire" | "affine" | "quadratique" | "points"; a?: number; b?: number; c?: number; couleur?: string; points?: { x: number; y: number }[] };

/** Un repère quadrillé, gradué d'unité en unité, avec ses courbes et ses points. */
export function repere(
  xmin: number,
  xmax: number,
  ymin: number,
  ymax: number,
  courbes: CourbeRepere[] = [],
  points: PointRepere[] = [],
): CanvasFigure {
  return { kind: "fonctionGraphique", size: { width: 300, height: 280 }, xmin, xmax, ymin, ymax, grille: true, courbes, points } as CanvasFigure;
}

/** Une courbe tracée par points : la fonction f échantillonnée de a à b (n segments). */
export function courbePoints(id: string, f: (x: number) => number, a: number, b: number, couleur = BLEU, n = 60): CourbeRepere {
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const x = r6(a + ((b - a) * i) / n);
    points.push({ x, y: r6(f(x)) });
  }
  return { id, type: "points", couleur, points };
}

/** Une ligne brisée passant par des sommets entiers (courbe « en zigzag » lisible). */
export function ligneBrisee(id: string, sommets: { x: number; y: number }[], couleur = BLEU): CourbeRepere {
  return { id, type: "points", couleur, points: sommets.map((p) => ({ x: p.x, y: p.y })) };
}

/**
 * Des sommets entiers pour une ligne brisée de x = a à x = b (pas 1), qui monte
 * ou descend d'au plus `saut` à chaque pas et reste entre ymin + 1 et ymax − 1.
 */
export function sommetsAuHasard(a: number, b: number, ymin: number, ymax: number, saut = 2): { x: number; y: number }[] {
  const s: { x: number; y: number }[] = [];
  let y = ent(ymin + 1, ymax - 1);
  for (let x = a; x <= b; x++) {
    s.push({ x, y });
    let ny = y;
    while (ny === y || ny < ymin + 1 || ny > ymax - 1) ny = y + ent(-saut, saut);
    y = ny;
  }
  return s;
}
