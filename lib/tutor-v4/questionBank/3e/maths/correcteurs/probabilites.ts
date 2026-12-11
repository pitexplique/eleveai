// Correcteurs des vrai/faux SUR LE DESSIN de 3e (11/12/2026), banque correspondante
// dans ../ : chaque correcteur relit le canvas et la phrase, refait le calcul. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;
const eq = (a: number, b: number) => Math.abs(a - b) < 1e-9;

/** Règles communes : choix « vrai/faux », phrase courte (3 à 9 mots après « Vrai ou faux : »). */
function communVf(q: Q): string[] {
  const p: string[] = [];
  const ch = (q.choices ?? []).map((c) => String(c).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const m = q.text.match(/^Vrai ou faux : (.+)$/);
  if (!m) return [...p, `phrase non lue : ${q.text}`];
  const n = m[1].trim().split(/\s+/).length;
  if (n < 3 || n > 9) p.push(`${n} mots après « Vrai ou faux : »`);
  return p;
}
const verdict = (q: Q, vrai: boolean, info: string) =>
  q.expected[0] !== (vrai ? "vrai" : "faux") ? [`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"} (${info})`] : [];

/** Une fraction écrite « $\dfrac{a}{b}$ » ou « $a$ ». */
function lireFr(s: string): number | null {
  const m = s.match(/^\$\\dfrac\{(\d+)\}\{(\d+)\}\$$/) ?? s.match(/^\$(\d+)\$$/);
  if (!m) return null;
  return m[2] ? Number(m[1]) / Number(m[2]) : Number(m[1]);
}

const HEX_NOM: Record<string, string> = { "#ef4444": "rouge", "#3b82f6": "bleu", "#22c55e": "vert", "#eab308": "jaune" };

/** Sac de billes : on recompte les billes de chaque couleur sur le dessin. */
function corrVfBilles3e(q: Q): string[] {
  const p = communVf(q);
  const cv = q.canvas as any;
  if (!cv || cv.kind !== "probabilites" || cv.variant !== "billes") return [...p, "il faut le sac de billes"];
  const el: { couleur: string; label?: string }[] = cv.billes?.elements ?? [];
  if (el.some((e) => e.label)) p.push("une bille porte une étiquette");
  const compte: Record<string, number> = {};
  for (const e of el) {
    const nom = HEX_NOM[e.couleur];
    if (!nom) return [...p, `couleur inconnue ${e.couleur}`];
    compte[nom] = (compte[nom] ?? 0) + 1;
  }
  const T = el.length;
  const m = q.text.match(/^Vrai ou faux : P\((non )?(rouge|bleu|vert|jaune)\) = (.+)\.$/);
  if (!m) return [...p, `phrase non lue : ${q.text}`];
  const dit = lireFr(m[3]);
  if (dit === null) return [...p, `fraction non lue : ${m[3]}`];
  const n = compte[m[2]] ?? 0;
  if (!n) p.push(`aucune bille ${m[2]} dans le sac`);
  const juste = (m[1] ? T - n : n) / T;
  return [...p, ...verdict(q, eq(dit, juste), `${n} ${m[2]} sur ${T}`)];
}

/** Un nombre décimal français « 0,24 ». */
const dec = (s: string) => Number(s.replace(",", "."));

/** Arbre : on compte les feuilles, ou on multiplie les branches du chemin nommé. */
function corrVfArbre3e(q: Q): string[] {
  const p = communVf(q);
  const cv = q.canvas as any;
  if (!cv || cv.kind !== "arbre_proba") return [...p, "il faut l'arbre"];
  const n1: { label: string; proba?: string; enfants?: { label: string; proba?: string }[] }[] = cv.racineEnfants ?? [];
  const mi = q.text.match(/^Vrai ou faux : il y a (\d+) issues\.$/);
  if (mi) {
    if (n1.some((a) => a.proba || a.enfants?.some((b) => b.proba))) p.push("probabilités inutiles sur l'arbre");
    const feuilles = n1.reduce((s, a) => s + (a.enfants?.length || 1), 0);
    return [...p, ...verdict(q, Number(mi[1]) === feuilles, `${feuilles} feuilles`)];
  }
  const mp = q.text.match(/^Vrai ou faux : P\((\S+) puis (\S+)\) = (0,\d+)\.$/);
  if (!mp) return [...p, `phrase non lue : ${q.text}`];
  // Chaque niveau doit sommer à 1, sinon l'arbre ment.
  if (!eq(n1.reduce((s, a) => s + dec(a.proba ?? "NaN"), 0), 1)) p.push("niveau 1 : la somme n'est pas 1");
  for (const a of n1) if (!eq((a.enfants ?? []).reduce((s, b) => s + dec(b.proba ?? "NaN"), 0), 1)) p.push(`sous ${a.label} : la somme n'est pas 1`);
  const a = n1.find((x) => x.label === mp[1]);
  const b = a?.enfants?.find((x) => x.label === mp[2]);
  if (!a || !b) return [...p, "chemin introuvable sur l'arbre"];
  const juste = dec(a.proba!) * dec(b.proba!);
  return [...p, ...verdict(q, eq(dec(mp[3]), juste), `${a.proba} × ${b.proba}`)];
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_proba_calculer_tpl_vf_billes": corrVfBilles3e,
  "3e_proba_evenement_contraire_tpl_vf_billes": corrVfBilles3e,
  "3e_proba_deux_epreuve_tpl_vf_issues": corrVfArbre3e,
  "3e_proba_deux_epreuve_tpl_vf_produit": corrVfArbre3e,
};
