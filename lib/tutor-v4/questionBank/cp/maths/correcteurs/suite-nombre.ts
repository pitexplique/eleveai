// Correcteurs des vrai ou faux du CP, suites de nombres (11/12/2026) : on
// recompte les paquets pareils de 2, 5 ou 10, on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { lireCollections, objetNomme, phrase, reglesVf, verdict, type Q } from "./outils-vf";

function corrDeNenN(q: Q): string[] {
  const p = reglesVf(q);
  const { groupes, p: pc } = lireCollections(q);
  p.push(...pc);
  if (groupes.length < 2 || ![2, 5, 10].includes(groupes[0].n) || groupes.some((g) => g.n !== groupes[0].n || g.quoi !== groupes[0].quoi))
    return [...p, "des paquets pareils de 2, 5 ou 10 attendus"];
  const t = phrase(q);
  const m = t.match(/^en tout, il y a (\d+) .+\.$/);
  if (!m || !objetNomme(t, groupes[0].quoi)) return [...p, `phrase non lue : ${t}`];
  return [...p, ...verdict(q, Number(m[1]) === groupes.length * groupes[0].n)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_suite_2_5_10_tpl_vf_paquets: corrDeNenN,
};
