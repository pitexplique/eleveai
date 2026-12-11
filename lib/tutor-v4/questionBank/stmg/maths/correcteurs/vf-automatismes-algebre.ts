// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// automatismes-algebre (STMG). Droite et parabole : moteur commun
// (vf-automatismes-graphiques.ts). Tableau de signes : on lit la ligne du
// produit à l'endroit demandé ET on recalcule le produit lui-même ; les deux
// doivent dire la même chose (un tableau faux serait refusé).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, nb } from "../../../seconde/maths/correcteurs/vf-outils";
import { INTER, N, corrVfCourbe, echantillon, exprEnFonction, lireIntervalle } from "./vf-automatismes-graphiques";

function corrTableauSignes(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_signes") return ["il faut un tableau de signes"];
  const t = q.text;
  const m1 = t.match(new RegExp(`\\$(.+) (>|<) 0\\$ pour \\$x = ${N}\\$`));
  const m2 = t.match(new RegExp(`\\$(.+) (>|<) 0\\$ pour tout \\$x\\$ de \\$${INTER}\\$`));
  const m = m1 ?? m2;
  if (!m) return conclure(q, null);
  const ligne = (cv.lignes as any[]).find((l) => l.label === m[1]);
  const g = exprEnFonction(m[1]);
  if (!ligne || !g) return conclure(q, null, ["l'expression n'est pas une ligne du tableau"]);
  const bornes = (cv.bornes as string[]).slice(1, -1).map(nb);
  const signeLu = (x: number) => {
    if (bornes.some((b) => Math.abs(b - x) < 1e-9)) return 0;
    const i = bornes.filter((b) => b < x).length;
    return ligne.signes[i] === "+" ? 1 : -1;
  };
  const xs = m1 ? [nb(m1[3])] : echantillon(...lireIntervalle(m2!.slice(3, 7), [-50, 50]), 0.01);
  const voulu = m[2] === ">" ? 1 : -1;
  const p: string[] = [];
  if (xs.some((x) => signeLu(x) !== Math.sign(g(x)))) p.push("le tableau ne correspond pas à l'expression");
  return conclure(q, xs.every((x) => Math.sign(g(x)) === voulu), p);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_alg_tpl_vf_signe_droite: corrVfCourbe,
  stmg_alg_tpl_vf_signe_tableau: corrTableauSignes,
  stmg_alg_tpl_vf_signe_intervalle: corrTableauSignes,
  stmg_alg_tpl_vf_equation_zero: corrVfCourbe,
  stmg_alg_tpl_vf_equation_k: corrVfCourbe,
  stmg_alg_tpl_vf_produit_nul: corrVfCourbe,
};
