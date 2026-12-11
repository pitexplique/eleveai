// ⭐ 11/12/2026 — FRACTIONS CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges : la partie blanche, coloriées sur blanches, compter les traits de la
// droite, k/10 au lieu de k/100, comparer les dénominateurs.
// Correcteur : correcteurs/vf-fractions.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, pile, piege, un, vf } from "./vf-outils";

const SANS = { showFraction: false, showLabel: false, showParts: true } as const;
const frac = (model: "bar" | "circle", n: number, d: number) => ({ kind: "fraction", model, fraction: { numerator: n, denominator: d }, display: SANS, size: { width: 300, height: model === "bar" ? 90 : 200 } });

/** ★1 fraction_representer : la partie coloriée est-elle n/d ? */
function genRepresenter(): QVf {
  const d = hasard(2, 8), n = hasard(1, d - 1);
  const vrai = pile();
  const [a, b] = vrai ? [n, d] : piege<[number, number]>([n, d], [[d - n, d], [n, d - n], [d, n], [n, d + 1]], ([x, y]) => x >= 1 && y >= 2 && x * d !== y * n);
  return vf(un([`la partie coloriée est ${a}/${b}.`, `on a colorié ${a}/${b} de la figure.`]), vrai,
    `Méthode : en bas, toutes les parts (${d}) ; en haut, les parts coloriées (${n}).\n\nCalcul : la partie coloriée est ${n}/${d}.`, frac(un(["bar", "circle"] as const), n, d));
}
/** ★1 fraction_lire : le numérateur ou le dénominateur lu sur la figure. */
function genLire(): QVf {
  const d = hasard(3, 9), n = hasard(1, d - 1);
  const quoi = un(["dénominateur", "numérateur"] as const);
  const juste = quoi === "dénominateur" ? d : n;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [quoi === "dénominateur" ? n : d, quoi === "dénominateur" ? d - n : d - n, juste + 1], (x) => x >= 1);
  return vf(`le ${quoi} est ${dit}.`, vrai,
    `Méthode : le dénominateur compte toutes les parts (${d}), le numérateur les parts coloriées (${n}).\n\nCalcul : le ${quoi} est ${juste}.`, frac(un(["bar", "circle"] as const), n, d));
}
/** ★1 fraction_unite : combien de parts manque-t-il pour faire l'unité ? */
function genUnite(): QVf {
  const d = hasard(3, 9), n = hasard(1, d - 1);
  const vrai = pile();
  const dit = vrai ? d - n : piege(d - n, [n, d, d - n + 1], (x) => x >= 1);
  return vf(`il manque ${dit} part${dit > 1 ? "s" : ""} pour faire l’unité.`, vrai,
    `Méthode : l’unité, c’est toute la figure : ${d} parts sur ${d}.\n\nCalcul : ${n} parts sont coloriées ; ${d} − ${n} = ${d - n} parts manquent.`, frac("bar", n, d));
}
/** ★1 fraction_decimale : une grille de 100 carreaux, k coloriés. Piège : k/10. */
function genCentiemes(): QVf {
  let k = hasard(11, 89);
  if (k % 10 === 0) k += 3;
  const vrai = pile();
  const [a, b] = vrai ? [k, 100] : un([[k, 10], [100 - k, 100]]);
  return vf(`la partie coloriée vaut ${a}/${b}.`, vrai,
    `Méthode : la grille a 10 × 10 = 100 carreaux, ${k} sont coloriés.\n\nCalcul : la partie coloriée vaut ${k}/100.`,
    { kind: "fraction", model: "grid", grid: { rows: 10, cols: 10, shaded: k }, display: { showLabel: false, showFraction: false }, size: { width: 240, height: 220 } });
}
/** ★1 fraction_droite : le point A sur une droite où seuls 0, 1, 2 sont écrits. Piège : compter les traits. */
function genDroite(): QVf {
  const d = hasard(2, 6), n = hasard(1, 2 * d - 1);
  if (n % d === 0) return genDroite();
  const vrai = pile();
  const [a, b] = vrai ? [n, d] : piege<[number, number]>([n, d], [[n, d + 1], [n + 1, d], [n - 1, d]], ([x, y]) => x >= 1 && x * d !== y * n);
  return vf(`le point A est à ${a}/${b}.`, vrai,
    `Méthode : entre 0 et 1, il y a ${d} intervalles : une graduation vaut 1/${d}.\n\nCalcul : A est à ${n} graduations de 0 : A est à ${n}/${d}.`,
    { kind: "number_line", size: { width: 360, height: 90 }, min: 0, max: 2, step: 1 / d, valeursEcrites: [0, 1, 2], points: [{ value: n / d, label: "A" }], display: { showTicks: true, showValues: true, showPoints: true, showPointLabels: true, showZero: true } });
}
/** ★2 fraction_comparer : deux barres de même dénominateur. */
function genComparer(): QVf {
  const d = hasard(3, 9);
  const a = hasard(1, d - 1);
  let b = hasard(1, d - 1);
  while (b === a) b = hasard(1, d - 1);
  return vf(`${a}/${d} est plus grand que ${b}/${d}.`, a > b,
    `Méthode : même dénominateur, on compare les parts coloriées.\n\nCalcul : ${Math.max(a, b)} parts, c’est plus que ${Math.min(a, b)} parts.`,
    { kind: "fraction", model: "compare", fractions: [{ numerator: a, denominator: d, label: `${a}/${d}` }, { numerator: b, denominator: d, label: `${b}/${d}` }], display: { showParts: true } });
}
/** ★2 fraction_equivalente : deux barres, les fractions sont-elles égales ? Piège : +1 en haut. */
function genEgale(): QVf {
  const [a, b] = un([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]] as const);
  const k = un([2, 3]);
  const vrai = pile();
  const c = vrai ? a * k : a * k + un([1, -1]), d = b * k;
  return vf(`${a}/${b} et ${c}/${d} sont égales.`, vrai,
    `Méthode : on regarde si les deux barres sont coloriées sur la même longueur.\n\nCalcul : ${a}/${b} = ${a * k}/${d}.`,
    { kind: "fraction", model: "compare", fractions: [{ numerator: a, denominator: b, label: `${a}/${b}` }, { numerator: c, denominator: d, label: `${c}/${d}` }], display: { showParts: true } });
}

const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("fraction", id, micro, diff, hint, gen);
export const vfFractionsBank: TutorBankItemV4[] = [
  g("fraction_representer", "fraction_representer", 1, "En bas : toutes les parts. En haut : les parts coloriées.", genRepresenter),
  g("fraction_lire", "fraction_lire", 1, "Le dénominateur compte toutes les parts.", genLire),
  g("fraction_unite", "fraction_unite", 1, "L’unité, c’est toutes les parts de la figure.", genUnite),
  g("fraction_centiemes", "fraction_decimale", 1, "Compte les carreaux de toute la grille.", genCentiemes),
  g("fraction_droite", "fraction_droite", 1, "Compte les intervalles entre 0 et 1.", genDroite),
  g("fraction_comparer", "fraction_comparer", 2, "Même dénominateur : compare les parts coloriées.", genComparer),
  g("fraction_egale", "fraction_equivalente", 2, "Regarde si les deux barres sont coloriées pareil.", genEgale),
];
