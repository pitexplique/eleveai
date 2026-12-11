// Correcteurs des vrai ou faux du CP, données (11/12/2026) : on recompte chaque
// collection du pictogramme, on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { lireCollections, objetNomme, phrase, reglesVf, verdict, type Q } from "./outils-vf";

function pictogramme(q: Q) {
  const p = reglesVf(q);
  const { groupes, p: pc } = lireCollections(q);
  p.push(...pc);
  if (groupes.length !== 3 || new Set(groupes.map((g) => g.quoi)).size !== 3 || new Set(groupes.map((g) => g.n)).size !== 3)
    p.push("trois sortes d'objets, d'effectifs différents, attendues");
  const t = phrase(q);
  const nommes = groupes.filter((g) => objetNomme(t, g.quoi));
  if (nommes.length !== 1) p.push(`phrase non lue : ${t}`);
  return { p, groupes, g: nommes[0], t };
}

function corrPlusNombreux(q: Q): string[] {
  const { p, groupes, g, t } = pictogramme(q);
  if (p.length) return p;
  if (!/^les .+ sont les plus nombreu(x|ses)\.$/.test(t)) return [`phrase non lue : ${t}`];
  return verdict(q, g.n === Math.max(...groupes.map((x) => x.n)));
}

function corrLireSorte(q: Q): string[] {
  const { p, g, t } = pictogramme(q);
  if (p.length) return p;
  const m = t.match(/^il y a (\d+) .+\.$/);
  if (!m) return [`phrase non lue : ${t}`];
  return verdict(q, Number(m[1]) === g.n);
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_donnees_interpreter_tpl_vf_plus_nombreux: corrPlusNombreux,
  cp_donnees_interpreter_tpl_vf_sorte: corrLireSorte,
};
