// Correcteurs des vrai ou faux du CP, addition et soustraction (11/12/2026) : on
// recompte les deux collections dessinées, on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { lireCollections, objetNomme, phrase, reglesVf, verdict, type Q } from "./outils-vf";

function deuxGroupes(q: Q, memeObjet: boolean) {
  const p = reglesVf(q);
  const { groupes, p: pc } = lireCollections(q);
  p.push(...pc);
  if (groupes.length !== 2) p.push(`deux collections attendues, lu ${groupes.length}`);
  else if (memeObjet !== (groupes[0].quoi === groupes[1].quoi)) p.push(memeObjet ? "deux objets différents" : "le même objet deux fois");
  return { p, groupes };
}

function corrEnTout(q: Q): string[] {
  const { p, groupes } = deuxGroupes(q, true);
  if (p.length) return p;
  const t = phrase(q);
  const m = t.match(/^en tout, il y a (\d+) .+\.$/);
  if (!m || !objetNomme(t, groupes[0].quoi)) return [...p, `phrase non lue : ${t}`];
  return verdict(q, Number(m[1]) === groupes[0].n + groupes[1].n);
}

function corrEgalite(q: Q): string[] {
  const { p, groupes } = deuxGroupes(q, true);
  if (p.length) return p;
  const m = phrase(q).match(/^(\d+) \+ (\d+) = (\d+)\.$/);
  if (!m) return [`phrase non lue : ${phrase(q)}`];
  if (Number(m[1]) !== groupes[0].n || Number(m[2]) !== groupes[1].n) return [`la phrase dit ${m[1]} + ${m[2]}, le dessin montre ${groupes[0].n} et ${groupes[1].n}`];
  return verdict(q, Number(m[3]) === groupes[0].n + groupes[1].n);
}

function corrDePlus(q: Q): string[] {
  const { p, groupes } = deuxGroupes(q, false);
  if (p.length) return p;
  const t = phrase(q);
  const m = t.match(/^il y a (\d+) .+ de plus\.$/);
  const i = groupes.findIndex((g) => objetNomme(t, g.quoi));
  if (!m || i < 0) return [`phrase non lue : ${t}`];
  return verdict(q, Number(m[1]) === groupes[i].n - groupes[1 - i].n);
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_add_sens_tpl_vf_en_tout: corrEnTout,
  cp_signe_egal_tpl_vf_egalite: corrEgalite,
  cp_sous_sens_tpl_vf_de_plus: corrDePlus,
};
