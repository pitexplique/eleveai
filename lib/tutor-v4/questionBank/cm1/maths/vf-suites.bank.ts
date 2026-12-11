// ⭐ 11/12/2026 — SUITES CM1 : vrai ou faux courts sur la frise (voir vf-outils.ts).
// La règle n'est jamais écrite, l'élève la lit entre les cases. Pièges : le pas
// de un de trop, le terme d'après le suivant, croissante/décroissante inversées.
// Correcteur : correcteurs/vf-suites.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, pile, piege, un, vf } from "./vf-outils";

const frise = (terms: (number | string)[], missingIndex?: number) => ({
  kind: "suite", terms, ...(missingIndex === undefined ? {} : { missingIndex }), display: { showArrows: false, showRule: false, showLabels: false, showIcons: false },
});
function termes(n: number, monte: boolean) {
  const pas = hasard(2, 12), u0 = monte ? hasard(1, 40) : hasard(pas * n + 1, pas * n + 60);
  return { pas, t: Array.from({ length: n }, (_, i) => (monte ? u0 + i * pas : u0 - i * pas)) };
}
/** ★1 suite_continuer : le terme « ? ». Pièges : pas ± 1, deux pas. */
function genContinuer(): QVf {
  const monte = Math.random() < 0.7;
  const { pas, t } = termes(5, monte);
  const x = t[4], s = monte ? 1 : -1;
  const vrai = pile();
  const dit = vrai ? x : piege(x, [x + s, x - s, x + s * pas], (y) => y > 0);
  return vf(`le nombre « ? » est ${dit}.`, vrai, `Méthode : on regarde de combien on passe d’une case à l’autre : ${monte ? "+" : "−"} ${pas}.\n\nCalcul : ${t[3]} ${monte ? "+" : "−"} ${pas} = ${x}.`, frise([...t.slice(0, 4), "?"], 4));
}
/** ★1 suite_regle : la règle lue entre les cases. Pièges : pas ± 1, le sens. */
function genRegle(): QVf {
  const monte = pile();
  const { pas, t } = termes(4, monte);
  const vrai = pile();
  const [sens, n] = vrai ? [monte, pas] : un([[monte, pas + 1], [monte, pas - 1], [!monte, pas]] as [boolean, number][]).map((x) => x) as [boolean, number];
  if (!vrai && n === pas && sens === monte) return genRegle();
  if (n < 1) return genRegle();
  return vf(`on ${sens ? "ajoute" : "retire"} ${n} à chaque fois.`, vrai, `Méthode : on calcule l’écart entre deux cases voisines.\n\nCalcul : ${t[0]} → ${t[1]} : on ${monte ? "ajoute" : "retire"} ${pas}.`, frise(t));
}
/** ★1 suite_croissante_decroissante. */
function genSens(): QVf {
  const monte = pile();
  const { t } = termes(5, monte);
  const dit = pile();
  return vf(`cette suite est ${dit ? "croissante" : "décroissante"}.`, dit === monte, `Méthode : croissante, les nombres grandissent ; décroissante, ils diminuent.\n\nCalcul : ${t[0]}, ${t[1]}, ${t[2]}… ${monte ? "grandissent" : "diminuent"}.`, frise(t));
}
const g = (id: string, micro: string, hint: string, gen: () => QVf) => gabVf("suite", id, micro, 1, hint, gen);
export const vfSuitesBank: TutorBankItemV4[] = [
  g("suite_continuer", "suite_continuer", "De combien avance-t-on d’une case à l’autre ?", genContinuer),
  g("suite_regle", "suite_regle", "Calcule l’écart entre deux cases voisines.", genRegle),
  g("suite_sens", "suite_croissante_decroissante", "Les nombres grandissent-ils ou diminuent-ils ?", genSens),
];
