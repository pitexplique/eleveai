// ⭐ 11/12/2026 — Les outils communs des correcteurs « vrai ou faux sur le dessin »
// (seconde et STMG) : relire la question, le dessin, un nombre écrit en LaTeX, et
// conclure. Chaque correcteur RELIT le canvas et la phrase et recalcule lui-même
// si la phrase est vraie ; il ne fait jamais confiance au générateur.
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

export type Q = TutorGeneratedQuestionV4;

/** Le nombre d'une écriture LaTeX ou française : « 2{,}5 », « -3 », « 0,25 », « \dfrac{1}{2} ». */
export function nb(s: string): number {
  const t = s.replace(/\{,\}/g, ".").replace(/,/g, ".").replace(/−/g, "-").replace(/\s/g, "");
  const f = t.match(/^(-?)\\dfrac\{(-?\d+)\}\{(\d+)\}$/);
  if (f) return (f[1] ? -1 : 1) * (Number(f[2]) / Number(f[3]));
  return t === "" ? NaN : Number(t);
}

/** Égalité à 10⁻⁶ près. */
export const eg = (a: number, b: number) => Math.abs(a - b) < 1e-6;

/** Les contrôles de forme : deux choix « vrai », « faux », un dessin, la phrase « Vrai ou faux : ». */
export function forme(q: Q): string[] {
  const p: string[] = [];
  if (!q.canvas) p.push("il faut un dessin");
  const ch = (q.choices ?? []).map((c) => String(c).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  if (!/^Vrai ou faux : /.test(q.text)) p.push(`la phrase doit commencer par « Vrai ou faux : » : ${q.text}`);
  // Court : au plus 14 mots hors formules (une formule compte pour un mot).
  const mots = q.text.replace(/\$[^$]*\$/g, "F").split(/\s+/).filter((w) => /\w/.test(w)).length;
  if (mots > 14) p.push(`phrase trop longue (${mots} mots) : ${q.text}`);
  return p;
}

/** La conclusion : la phrase relue est-elle vraie, et l'attendu le dit-il ? */
export function conclure(q: Q, vrai: boolean | null, p: string[] = []): string[] {
  const f = [...forme(q), ...p];
  if (vrai === null) return [...f, `phrase non lue : ${q.text}`];
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) f.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return f;
}

/** La courbe d'un repère (fonctionGraphique) comme une fonction : interpolation linéaire entre ses points, ou formule. */
export function fonctionDeCourbe(cv: any, id?: string): ((x: number) => number) | null {
  const c = (cv?.courbes ?? []).find((k: any) => (id ? k.id === id : true));
  if (!c) return null;
  if (c.type === "affine") return (x) => (c.a ?? 1) * x + (c.b ?? 0);
  if (c.type === "lineaire") return (x) => (c.a ?? 1) * x;
  if (c.type === "quadratique") return (x) => (c.a ?? 1) * x * x + (c.b ?? 0) * x + (c.c ?? 0);
  const pts: { x: number; y: number }[] = c.points ?? [];
  return (x) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1];
      if (x >= a.x - 1e-9 && x <= b.x + 1e-9) return b.x === a.x ? a.y : a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x);
    }
    return NaN;
  };
}

/** Le domaine [a ; b] tracé d'une courbe par points. */
export function domaineDeCourbe(cv: any, id?: string): [number, number] {
  const c = (cv?.courbes ?? []).find((k: any) => (id ? k.id === id : true));
  if (!c || c.type !== "points") return [cv.xmin, cv.xmax];
  return [c.points[0].x, c.points[c.points.length - 1].x];
}

/** Un point nommé d'un repère. */
export function pointNomme(cv: any, nom: string): { x: number; y: number } | null {
  return (cv?.points ?? []).find((p: any) => p.label === nom) ?? null;
}
