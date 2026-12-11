// Correcteurs des vrai ou faux du CP, algorithmique (11/12/2026) : on retrouve le
// plus court motif qui se répète dans la file dessinée (montré deux fois au
// moins), on en déduit l'objet suivant, on relit la phrase.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { objetNomme, phrase, reglesVf, verdict, type Q } from "./outils-vf";

function corrMotif(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "objets" || c.compter) return [...p, "une file d'objets attendue"];
  const f: string[] = (c.elements ?? []).map((e: any) => e.quoi);
  const per = [1, 2, 3, 4].find((k) => 2 * k <= f.length && f.every((x, i) => i < k || x === f[i - k]));
  if (!per || per === 1) return [...p, "aucun motif montré deux fois"];
  const suivant = f[f.length - per];
  const t = phrase(q);
  const dits = [...new Set(f)].filter((x) => objetNomme(t, x));
  if (!/^ensuite vient /.test(t) || dits.length !== 1) return [...p, `phrase non lue : ${t}`];
  return [...p, ...verdict(q, dits[0] === suivant)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_algo_suite_logique_tpl_vf_motif: corrMotif,
};
