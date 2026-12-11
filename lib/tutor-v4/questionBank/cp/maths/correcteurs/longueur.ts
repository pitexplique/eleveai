// Correcteurs des vrai ou faux du CP, longueurs (11/12/2026) : on recompte les
// carreaux coloriés ou on relit le segment sur la règle, on relit la phrase.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { nombres, phrase, reglesVf, verdict, type Q } from "./outils-vf";

const carreaux = (c: any, row: number) => (c?.grid?.filledCells ?? []).filter(([r]: number[]) => r === row).length;

function corrRubans(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "figure_libre" || c.grid?.rows !== 3) return [...p, "deux rubans attendus"];
  const [h, b] = [carreaux(c, 0), carreaux(c, 2)];
  if (h === b || !h || !b) return [...p, `rubans de ${h} et ${b} carreaux`];
  const m = phrase(q).match(/ du (haut|bas) est plus longu?e?\.$/);
  if (!m) return [...p, `phrase non lue : ${phrase(q)}`];
  return [...p, ...verdict(q, m[1] === "haut" ? h > b : b > h)];
}

function corrCarreaux(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "figure_libre" || c.grid?.rows !== 1) return [...p, "une bande attendue"];
  const m = phrase(q).match(/^la bande mesure (\d+) carreaux\.$/);
  if (!m) return [...p, `phrase non lue : ${phrase(q)}`];
  return [...p, ...verdict(q, Number(m[1]) === carreaux(c, 0))];
}

function corrRegle(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  const iv = c?.intervalles?.[0];
  if (c?.kind !== "number_line" || c.intervalles?.length !== 1 || c.step !== 1) return [...p, "une règle et un segment attendus"];
  const ns = nombres(phrase(q));
  if (!/ mesure \d+ cm\.$/.test(phrase(q)) || ns.length !== 1) return [...p, `phrase non lue : ${phrase(q)}`];
  return [...p, ...verdict(q, ns[0] === iv.a - iv.de)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_longueur_comparer_tpl_vf_rubans: corrRubans,
  cp_longueur_mesurer_unite_tpl_vf_carreaux: corrCarreaux,
  cp_longueur_regle_tpl_vf_cm: corrRegle,
};
