// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « probabilités sur
// un ensemble fini » (seconde) : on recompte les billes, les faces du dé, on
// multiplie les branches de l'arbre, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const NOM_HEX: Record<string, string> = { "#ef4444": "rouge", "#3b82f6": "bleu", "#22c55e": "vert" };
const FR = "\\$\\\\dfrac\\{(\\d+)\\}\\{(\\d+)\\}\\$";

function corrVfPrBilles(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "probabilites" || cv.variant !== "billes") return ["il faut le sac de billes"];
  const p: string[] = [];
  const el: { couleur: string; label?: string }[] = cv.billes?.elements ?? [];
  if (el.some((e) => e.label)) p.push("une bille porte une étiquette");
  const compte: Record<string, number> = {};
  for (const e of el) {
    const nom = NOM_HEX[e.couleur];
    if (!nom) return [`couleur inconnue ${e.couleur}`];
    compte[nom] = (compte[nom] ?? 0) + 1;
  }
  const T = el.length;
  let m = q.text.match(new RegExp(`^Vrai ou faux : \\$P\\(\\\\text\\{(rouge|bleu|vert)\\}\\) = \\\\dfrac\\{(\\d+)\\}\\{(\\d+)\\}\\$\\.$`));
  if (m) {
    if (!compte[m[1]]) p.push(`aucune bille ${m[1]}`);
    return conclure(q, eg(Number(m[2]) / Number(m[3]), (compte[m[1]] ?? 0) / T), p);
  }
  m = q.text.match(new RegExp(`^Vrai ou faux : la probabilité de ne pas tirer (rouge|bleu|vert) est ${FR}\\.$`));
  if (m) {
    if (!compte[m[1]]) p.push(`aucune bille ${m[1]}`);
    return conclure(q, eg(Number(m[2]) / Number(m[3]), (T - (compte[m[1]] ?? 0)) / T), p);
  }
  return conclure(q, null, p);
}

function corrVfPrDe(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "probabilites" || cv.variant !== "de") return ["il faut le dé"];
  const faces: number[] = cv.de?.faces ?? [];
  const p: string[] = [];
  if (faces.join() !== "1,2,3,4,5,6") p.push("le dé doit montrer ses six faces");
  if (cv.de?.surligne?.length) p.push("le dé ne doit surligner aucune face");
  const m = q.text.match(new RegExp(`^Vrai ou faux : la probabilité d'un nombre (pair|impair) (ou|et) (\\$\\\\geqslant (\\d)\\$|multiple de \\$3\\$) est ${FR}\\.$`));
  if (!m) return conclure(q, null, p);
  const A = (x: number) => (m[1] === "pair" ? x % 2 === 0 : x % 2 === 1);
  const B = (x: number) => (m[4] ? x >= Number(m[4]) : x % 3 === 0);
  const n = faces.filter((x) => (m[2] === "ou" ? A(x) || B(x) : A(x) && B(x))).length;
  return conclure(q, eg(Number(m[5]) / Number(m[6]), n / faces.length), p);
}

function corrVfPrArbre(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "arbre_proba") return ["il faut l'arbre"];
  const n1: { label: string; proba?: string; enfants?: { label: string; proba?: string }[] }[] = cv.racineEnfants ?? [];
  const p: string[] = [];
  const s = (l: { proba?: string }[]) => l.reduce((t, x) => t + nb(x.proba ?? "NaN"), 0);
  if (!eg(s(n1), 1)) p.push("niveau 1 : la somme n'est pas 1");
  for (const a of n1) if (!eg(s(a.enfants ?? []), 1)) p.push(`sous ${a.label} : la somme n'est pas 1`);
  const m = q.text.match(/^Vrai ou faux : la probabilité de « (\S+) puis (\S+) » est \$(.+)\$\.$/);
  if (!m) return conclure(q, null, p);
  const a = n1.find((x) => x.label === m[1]);
  const b = a?.enfants?.find((x) => x.label === m[2]);
  if (!a || !b) return conclure(q, null, [...p, "chemin introuvable"]);
  return conclure(q, eg(nb(m[3]), nb(a.proba!) * nb(b.proba!)), p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_proba_tpl_vf_billes: corrVfPrBilles,
  seconde_proba_tpl_vf_contraire: corrVfPrBilles,
  seconde_proba_tpl_vf_de: corrVfPrDe,
  seconde_proba_tpl_vf_arbre: corrVfPrArbre,
};
