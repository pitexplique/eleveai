// Correcteurs des vrai ou faux du CP, monnaie (11/12/2026) : on refait la somme
// des pièces et billets dessinés, on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { phrase, reglesVf, verdict, type Q } from "./outils-vf";

/** Somme en euros d'éléments de monnaie ; NaN pour des centimes. */
function somme(els: any[]): number {
  return els.reduce((s, e) => {
    const m = String(e.valeur).match(/^(\d+)e$/);
    return s + (m ? Number(m[1]) * (e.nombre ?? 1) : NaN);
  }, 0);
}

function corrSomme(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "monnaie" || !c.elements?.length || c.groupes) return [...p, "un tas de monnaie attendu"];
  if (c.elements.some((e: any) => e.cache)) p.push("une valeur cachée");
  const s = somme(c.elements);
  const m = phrase(q).match(/^il y a (\d+) euros\.$/);
  if (!m || Number(m[1]) < 2 || Number.isNaN(s)) return [...p, `phrase ou dessin non lu : ${phrase(q)}`];
  return [...p, ...verdict(q, Number(m[1]) === s)];
}

function corrPlusArgent(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "monnaie" || c.groupes?.length !== 2) return [...p, "deux porte-monnaie attendus"];
  const m = phrase(q).match(/^(\S+) a plus d'argent\.$/);
  const i = c.groupes.findIndex((g: any) => g.nom === m?.[1]);
  if (!m || i < 0) return [...p, `phrase non lue : ${phrase(q)}`];
  const [sa, sb] = [somme(c.groupes[i].elements), somme(c.groupes[1 - i].elements)];
  if (sa === sb || Number.isNaN(sa + sb)) return [...p, `sommes ${sa} et ${sb}`];
  return [...p, ...verdict(q, sa > sb)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_monnaie_valeur_tpl_vf_somme: corrSomme,
  cp_monnaie_comparer_tpl_vf_plus: corrPlusArgent,
};
