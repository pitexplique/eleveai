// Correcteurs des vrai ou faux de nombres-entiers.bank.ts (CE1, 11/12/2026) :
// recomptent les objets ou le matériel du dessin, relisent la phrase, décident.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet, nombreDit } from "./vrai-faux";
import { A_COMPTER } from "../vrai-faux-ce1";

const quoiDe = (pl: string) => A_COMPTER.find((c) => c.pl === pl)?.quoi;
const bd = (q: Q) => { const c = q.canvas as any; return c?.kind === "base_dix" ? { c: c.centaines ?? 0, d: c.dizaines ?? 0, u: c.unites ?? 0 } : null; };

function compter(q: Q) {
  const m = q.text.match(/il y a (\d+) (.+)\.$/);
  const o = compteObjets(q);
  if (!m || o.els.length !== 1 || quoiDe(m[2]) !== o.els[0].quoi) return [`phrase ou dessin illisible : ${q.text}`];
  return [...dessinMuet(q), ...decide(q, Number(m[1]) === o.els[0].n)];
}
function plus(q: Q) {
  const m = q.text.match(/plus de (.+) que (?:de |d')(.+)\.$/);
  const o = compteObjets(q);
  const a = m && o.par.get(quoiDe(m[1]) ?? ""), b = m && o.par.get(quoiDe(m[2]) ?? "");
  if (!a || !b || o.els.length !== 2) return [`phrase ou dessin illisible : ${q.text}`];
  return [...dessinMuet(q), ...decide(q, a > b)];
}
function materiel(q: Q) {
  const b = bd(q);
  return b ? decide(q, nombreDit(q.text) === 100 * b.c + 10 * b.d + b.u) : ["matériel absent"];
}
function dizaines(q: Q) {
  const b = bd(q);
  return b && b.d < 10 && b.u < 10 ? decide(q, nombreDit(q.text) === b.d) : ["matériel absent"];
}

export const CORRECTEURS: CorrecteursMaths = {
  ce1_entier_denombrer_tpl_vf_compter: compter,
  ce1_entier_comparer_tpl_vf_plus: plus,
  ce1_entier_representations_tpl_vf_materiel: materiel,
  ce1_entier_valeur_position_tpl_vf_dizaines: dizaines,
};
