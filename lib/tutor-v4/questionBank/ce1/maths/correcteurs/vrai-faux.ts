// Outils des correcteurs « vrai ou faux sur le dessin » du CE1 (11/12/2026).
// Un correcteur relit le DESSIN (objets, pièces, horloge…) et la phrase, refait
// la décision, et la compare à la réponse attendue. Vide = juste.
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

export type Q = TutorGeneratedQuestionV4;

/** Le contrat commun : QCM vrai / faux, phrase courte, décision refaite. */
export function decide(q: Q, vrai: boolean | string): string[] {
  if (typeof vrai === "string") return [vrai];
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  if (q.comparator !== "mcq_exact") p.push(`comparateur ${q.comparator}`);
  const mots = q.text.replace(/^Vrai ou faux : /, "").split(/\s+/).filter(Boolean).length;
  if (mots > 10) p.push(`phrase trop longue (${mots} mots) : ${q.text}`);
  if (!q.canvas) p.push("pas de dessin");
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

/** Les objets du dessin `objets`, comptés par sorte (et entourés à part). */
export function compteObjets(q: Q): { par: Map<string, number>; marques: number; els: { quoi: string; n: number; label?: string; marque?: boolean }[] } {
  const c = q.canvas as any;
  const els = (c?.kind === "objets" ? c.elements : []).map((e: any) => ({ quoi: e.quoi, n: e.nombre ?? 1, label: e.label, marque: e.marque }));
  const par = new Map<string, number>();
  let marques = 0;
  for (const e of els) {
    par.set(e.quoi, (par.get(e.quoi) ?? 0) + e.n);
    if (e.marque) marques += e.n;
  }
  return { par, marques, els };
}

/** Le premier nombre de la phrase. */
export const nombreDit = (t: string) => Number(t.match(/(\d+)/)?.[1] ?? NaN);

/** Aucune écriture de la réponse sur le dessin `objets` (labels sans chiffres). */
export function dessinMuet(q: Q): string[] {
  const c = q.canvas as any;
  const textes = [c?.consigne, ...(c?.elements ?? []).map((e: any) => e.label)].filter(Boolean).join(" ");
  return /\d/.test(textes) ? [`un nombre est écrit sur le dessin : ${textes}`] : [];
}
