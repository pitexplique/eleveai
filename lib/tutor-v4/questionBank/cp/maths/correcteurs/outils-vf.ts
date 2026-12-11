// Outils des correcteurs « vrai ou faux » du CP (11/12/2026). Même contrat que la
// 6e (lib/tutor-v4/questionBank/6e/maths/correcteurs/types.ts) : un correcteur
// relit la question TIRÉE — la phrase et le DESSIN — sans faire confiance au
// gabarit, et rend la liste des problèmes (vide = juste).

import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { OBJETS_CP } from "../vrai-faux-cp";

export type Q = TutorGeneratedQuestionV4;

/** La phrase lue par l'élève, sans « Vrai ou faux : ». */
export const phrase = (q: Q) => q.text.replace(/^Vrai ou faux : /, "");

/** Règles communes : deux boutons « vrai » / « faux », phrase de 4 à 7 mots, un dessin. */
export function reglesVf(q: Q): string[] {
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  if (!q.text.startsWith("Vrai ou faux : ")) p.push("pas de « Vrai ou faux : »");
  const mots = phrase(q).replace(/[.?!]/g, " ").split(/[\s']+/).filter((m) => m && m !== "=" && m !== "+" && m !== "−").length;
  if (mots < 3 || mots > 8) p.push(`phrase de ${mots} mots : « ${phrase(q)} »`);
  if (!q.canvas) p.push("aucun dessin");
  return p;
}

/** Compare la réponse attendue à ce que le correcteur a décidé. */
export function verdict(q: Q, vrai: boolean): string[] {
  return q.expected[0] === (vrai ? "vrai" : "faux") ? [] : [`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`];
}

/** Les collections dessinées (`objets`, `compter: true`), sans aucun nombre écrit. */
export function lireCollections(q: Q): { groupes: { quoi: string; n: number }[]; p: string[] } {
  const c = q.canvas as any;
  const p: string[] = [];
  if (c?.kind !== "objets" || c.compter !== true) return { groupes: [], p: ["pas une collection à compter"] };
  const groupes = (c.elements ?? []).map((e: any) => ({ quoi: String(e.quoi), n: Number(e.nombre ?? 1) }));
  for (const e of c.elements ?? []) if (e.label != null) p.push(`une étiquette sur le dessin : « ${e.label} »`);
  for (const g of groupes) if (g.n < 1 || g.n > 20) p.push(`${g.n} ${g.quoi} : 1 à 20 par collection`);
  return { groupes, p };
}

/** L'objet nommé dans la phrase (« pommes », « l'ours »…), d'après la liste du CP. */
export function objetNomme(texte: string, quoi: string): boolean {
  const o = OBJETS_CP.find((x) => x.quoi === quoi);
  if (!o) return false;
  return new RegExp(`(^|[\\s'])(${o.mots}|${o.le.replace(/^(la |le |l')/, "")})([\\s.,]|$)`).test(texte);
}

/** Les nombres entiers de la phrase, dans l'ordre. */
export const nombres = (t: string) => (t.match(/\d+/g) ?? []).map(Number);
