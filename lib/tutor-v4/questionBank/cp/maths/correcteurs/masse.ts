// Correcteurs des vrai ou faux du CP, masses (11/12/2026) : on relit la balance
// (masses cachées de chaque plateau), on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { phrase, reglesVf, verdict, type Q } from "./outils-vf";

function corrBalance(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "masse" || c.variant !== "balance") return [...p, "une balance attendue"];
  if (c.display?.showMasses) p.push("les masses écrites sur le dessin");
  const { gauche: g, droite: d } = c;
  if (!(g?.grammes >= 0) || !(d?.grammes >= 0) || g.grammes === d.grammes) return [...p, "balance sans masses différentes"];
  const t = phrase(q);
  const m = t.match(/ est plus (lourde?|légère|léger)\.$/);
  const mots = (s: string) => new RegExp(`(^|[\\s'])${s}( |$)`);
  const x = [g, d].find((o) => mots(o.label).test(t.replace(m?.[0] ?? "", " ")));
  if (!m || !x) return [...p, `phrase non lue : ${t}`];
  const y = x === g ? d : g;
  return [...p, ...verdict(q, m[1].startsWith("lourd") ? x.grammes > y.grammes : x.grammes < y.grammes)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_masse_comparer_tpl_vf_balance: corrBalance,
};
