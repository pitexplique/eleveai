// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, suites CM2 :
// il relit les nombres de la frise, vérifie que l'écart est constant et
// recalcule le suivant, l'écart ou le sens.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { choixVf, eq, finVf, nb } from "./vf-outils";

function corrVfSuite(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c?.kind !== "suite") return [...p, "il faut une frise"];
  if (c.display?.showArrows || c.display?.showRule || c.arrows || c.phrase) p.push("la règle est écrite sur la frise");
  const brut: string[] = c.terms ?? [];
  const connus = brut.filter((x) => x !== "?").map(nb);
  if (connus.length < 4 || connus.some((x) => Number.isNaN(x))) return [...p, "frise illisible"];
  const k = connus[1] - connus[0];
  if (connus.some((x, i) => i > 0 && !eq(x - connus[i - 1], k))) p.push("l’écart n’est pas constant");
  const next = connus[connus.length - 1] + k;
  if ((m = t.match(/(?:suivant est|« \? », ) ?([\d\s ]+(?:,\d+)?)\.$/))) {
    if (brut[brut.length - 1] !== "?" || c.missingIndex !== brut.length - 1) p.push("le « ? » n’est pas à la fin");
    if (brut.some((x) => x !== "?" && eq(nb(x), nb(m![1])) && eq(nb(x), next))) p.push("la réponse est écrite sur la frise");
    vrai = eq(nb(m[1]), next);
  } else if ((m = t.match(/on ajoute (\d+) à chaque fois\.$/))) vrai = eq(Number(m[1]), k);
  else if ((m = t.match(/cette suite est (croissante|décroissante)\.$/))) vrai = m[1] === "croissante" ? k > 0 : k < 0;
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  suite_continuer_tpl_vf_suivant: corrVfSuite,
  suite_regle_tpl_vf_ecart: corrVfSuite,
  suite_croissante_decroissante_tpl_vf_sens: corrVfSuite,
  suite_defi_tpl_vf_suivant: corrVfSuite,
};
