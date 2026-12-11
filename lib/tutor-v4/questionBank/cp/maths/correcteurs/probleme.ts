// Correcteurs des vrai ou faux du CP, problèmes (11/12/2026) : on recompte les
// paquets ou le tas dessinés, on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { lireCollections, objetNomme, phrase, reglesVf, verdict, type Q } from "./outils-vf";

function corrPaquets(q: Q): string[] {
  const p = reglesVf(q);
  const { groupes, p: pc } = lireCollections(q);
  p.push(...pc);
  if (groupes.length < 2 || groupes.some((g) => g.n !== groupes[0].n || g.quoi !== groupes[0].quoi)) return [...p, "des paquets pareils attendus"];
  const t = phrase(q);
  const m = t.match(/^en tout, il y a (\d+) .+\.$/);
  if (!m || !objetNomme(t, groupes[0].quoi)) return [...p, `phrase non lue : ${t}`];
  return [...p, ...verdict(q, Number(m[1]) === groupes.length * groupes[0].n)];
}

function corrPartage(q: Q): string[] {
  const p = reglesVf(q);
  const { groupes, p: pc } = lireCollections(q);
  p.push(...pc);
  if (groupes.length !== 1) return [...p, "un seul tas attendu"];
  const m = phrase(q).match(/^pour (\d) enfants : (\d+) chacun\.$/);
  if (!m) return [...p, `phrase non lue : ${phrase(q)}`];
  const e = Number(m[1]);
  if (groupes[0].n % e) return [...p, `${groupes[0].n} ne se partage pas en ${e}`];
  return [...p, ...verdict(q, Number(m[2]) * e === groupes[0].n)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_probleme_multiplicatif_tpl_vf_paquets: corrPaquets,
  cp_probleme_partage_tpl_vf_chacun: corrPartage,
};
