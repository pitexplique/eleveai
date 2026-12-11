// Correcteurs des vrai ou faux du CP, nombres entiers (11/12/2026) : on recompte
// les objets ou le matériel dessinés, on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { lireCollections, nombres, objetNomme, phrase, reglesVf, verdict, type Q } from "./outils-vf";

function corrDenombre(q: Q): string[] {
  const p = reglesVf(q);
  const { groupes, p: pc } = lireCollections(q);
  p.push(...pc);
  if (groupes.length !== 1) return [...p, `une collection attendue, lu ${groupes.length}`];
  const t = phrase(q);
  const m = t.match(/^il y a (\d+) (.+)\.$/);
  if (!m || !objetNomme(t, groupes[0].quoi)) return [...p, `phrase non lue : ${t}`];
  return [...p, ...verdict(q, Number(m[1]) === groupes[0].n)];
}

function corrComparer(q: Q): string[] {
  const p = reglesVf(q);
  const { groupes, p: pc } = lireCollections(q);
  p.push(...pc);
  if (groupes.length !== 2) return [...p, `deux collections attendues, lu ${groupes.length}`];
  if (groupes[0].n === groupes[1].n) p.push("deux collections égales");
  const t = phrase(q);
  const i = groupes.findIndex((g) => objetNomme(t, g.quoi));
  if (!/^il y a plus d/.test(t) || i < 0 || objetNomme(t, groupes[1 - i].quoi)) return [...p, `phrase non lue : ${t}`];
  return [...p, ...verdict(q, groupes[i].n > groupes[1 - i].n)];
}

function corrDizaines(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "base_dix" || c.variante === "cadres" || c.centaines) return [...p, "matériel base dix attendu"];
  const n = 10 * (c.dizaines ?? 0) + (c.unites ?? 0);
  const t = phrase(q);
  const ns = nombres(t);
  if (!/^il y a \d+ cubes\.$/.test(t)) return [...p, `phrase non lue : ${t}`];
  return [...p, ...verdict(q, ns[0] === n)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_entier_denombre_tpl_vf_il_y_a: corrDenombre,
  cp_entier_comparer_tpl_vf_plus: corrComparer,
  cp_entier_dizaine_unite_tpl_vf_cubes: corrDizaines,
};
