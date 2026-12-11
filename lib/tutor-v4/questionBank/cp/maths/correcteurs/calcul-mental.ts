// Correcteurs des vrai ou faux du CP, calcul mental (11/12/2026) : on recompte
// les objets ou les jetons dessinés, on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { lireCollections, objetNomme, phrase, reglesVf, verdict, type Q } from "./outils-vf";

function corrDouble(q: Q): string[] {
  const p = reglesVf(q);
  const { groupes, p: pc } = lireCollections(q);
  p.push(...pc);
  if (groupes.length !== 2 || groupes[0].n !== groupes[1].n || groupes[0].quoi !== groupes[1].quoi) return [...p, "deux collections pareilles attendues"];
  const m = phrase(q).match(/^le double de (\d+) fait (\d+)\.$/);
  if (!m) return [...p, `phrase non lue : ${phrase(q)}`];
  if (Number(m[1]) !== groupes[0].n) p.push(`la phrase dit ${m[1]}, le dessin montre ${groupes[0].n}`);
  return [...p, ...verdict(q, Number(m[2]) === 2 * groupes[0].n)];
}

function corrComplement(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "base_dix" || c.variante !== "cadres" || c.cadres !== 1 || c.ajout) return [...p, "un seul cadre de dix attendu"];
  const m = phrase(q).match(/^il en manque (\d+) pour 10\.$/);
  if (!m) return [...p, `phrase non lue : ${phrase(q)}`];
  return [...p, ...verdict(q, Number(m[1]) === 10 - c.nombre)];
}

function corrMoitie(q: Q): string[] {
  const p = reglesVf(q);
  const { groupes, p: pc } = lireCollections(q);
  p.push(...pc);
  if (groupes.length !== 1 || groupes[0].n % 2) return [...p, "une collection paire attendue"];
  const t = phrase(q);
  const m = t.match(/^la moitié, c'est (\d+) .+\.$/);
  if (!m || !objetNomme(t, groupes[0].quoi)) return [...p, `phrase non lue : ${t}`];
  return [...p, ...verdict(q, Number(m[1]) * 2 === groupes[0].n)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_calcul_doubles_tpl_vf_double: corrDouble,
  cp_calcul_complements_10_tpl_vf_manque: corrComplement,
  cp_calcul_moitie_tpl_vf_moitie: corrMoitie,
};
