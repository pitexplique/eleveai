// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : fractions CM2 (voir vf-outils.ts).
// Pièges : la partie blanche, le numérateur pris pour le dénominateur, le
// nombre de traits compté au lieu des parts, « plus grand dénominateur = plus
// grand », 7/100 au lieu de 7/10. Correcteur : correcteurs/vf-fraction.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fabriqueVf, pileOuFace, piege, rnd, tirer, vf, type QVf } from "./vf-outils";

const SANS_ECRIT = { showFraction: false, showLabel: false } as const;
const frac = (model: "bar" | "circle", n: number, d: number) =>
  ({ kind: "fraction", model, fraction: { numerator: n, denominator: d }, display: SANS_ECRIT });

/** ★1 fraction_representer : la partie coloriée est-elle n/d ? */
function genColorie(): QVf {
  const d = rnd(2, 8), n = rnd(1, d - 1);
  const vrai = pileOuFace();
  let [a, b] = [n, d];
  if (!vrai) [a, b] = tirer([[d - n, d], [n, d - n], [n, d + 1]].filter(([x, y]) => x !== n || y !== d) as [number, number][]);
  if (!vrai && a * d === n * b) [a, b] = [n, d + 1];
  return vf(tirer([`Vrai ou faux : la partie coloriée est ${a}/${b}.`, `Vrai ou faux : on a colorié ${a}/${b} de la figure.`]), vrai,
    `Méthode : en bas, toutes les parts (${d}) ; en haut, les parts coloriées (${n}).\n\nCalcul : la partie coloriée est ${n}/${d}.`,
    frac(tirer(["bar", "circle"] as const), n, d));
}
/** ★1 fraction_lire : le dénominateur ou le numérateur lu sur la figure. */
function genLire(): QVf {
  const d = rnd(3, 9), n = rnd(1, d - 1);
  const quoi = tirer(["dénominateur", "numérateur"] as const);
  const juste = quoi === "dénominateur" ? d : n;
  const vrai = pileOuFace();
  const dit = vrai ? juste : piege(juste, [quoi === "dénominateur" ? n : d, d - n, juste + 1]);
  return vf(`Vrai ou faux : le ${quoi} est ${dit}.`, vrai,
    `Méthode : le dénominateur compte TOUTES les parts (${d}), le numérateur les parts coloriées (${n}).`,
    frac(tirer(["bar", "circle"] as const), n, d));
}
/** ★1 fraction_droite : le point A est-il à n/d ? Graduations muettes, seuls 0, 1 et 2 écrits. */
function genDroite(): QVf {
  const d = tirer([2, 3, 4, 5, 6, 8, 10]);
  const max = tirer([1, 2]);
  const n = rnd(1, max * d - 1);
  if (n % d === 0) return genDroite();
  const vrai = pileOuFace();
  let [a, b] = [n, d];
  if (!vrai) [a, b] = tirer([[n, d + 1], [n + 1, d], [n - 1, d], [n, d - 1]].filter(([x, y]) => x > 0 && y > 1 && x * d !== n * y) as [number, number][]);
  return vf(tirer([`Vrai ou faux : le point A est à ${a}/${b}.`, `Vrai ou faux : A est placé à ${a}/${b}.`]), vrai,
    `Méthode : l’unité est coupée en ${d} parts égales ; on compte les parts jusqu’à A.\n\nCalcul : A est à ${n}/${d}.`,
    { kind: "number_line", min: 0, max, step: 1 / d, valeursEcrites: Array.from({ length: max + 1 }, (_, i) => i), points: [{ value: n / d, label: "A", color: "#e11d48" }],
      display: { showTicks: true, showValues: true, showPoints: true, showPointLabels: true, showZero: true } });
}
/** ★2 fraction_comparer : deux barres, même dénominateur ou même numérateur. */
function genComparer(): QVf {
  const memeDen = pileOuFace();
  let x: [number, number], y: [number, number];
  if (memeDen) { const d = rnd(3, 9); let a = rnd(1, d - 1), b = rnd(1, d - 1); while (b === a) b = rnd(1, d - 1); x = [a, d]; y = [b, d]; }
  else { const n = rnd(1, 3); let a = rnd(n + 1, 8), b = rnd(n + 1, 8); while (b === a) b = rnd(n + 1, 8); x = [n, a]; y = [n, b]; }
  const plus = x[0] / x[1] > y[0] / y[1];
  return vf(`Vrai ou faux : ${x[0]}/${x[1]} est plus grand que ${y[0]}/${y[1]}.`, plus,
    memeDen ? `Méthode : même dénominateur, on compare les parts coloriées : ${Math.max(x[0], y[0])} parts, c’est plus.`
      : `Méthode : même numérateur ; plus on coupe en parts, plus chaque part est PETITE. On regarde les barres coloriées.`,
    { kind: "fraction", model: "compare", fractions: [{ numerator: x[0], denominator: x[1], label: `${x[0]}/${x[1]}` }, { numerator: y[0], denominator: y[1], label: `${y[0]}/${y[1]}` }] });
}
/** ★2 fraction_equivalente : deux barres coloriées pareil ? */
function genEgale(): QVf {
  const [a, b] = tirer([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]] as const);
  const k = tirer([2, 3]);
  const vrai = pileOuFace();
  const c = vrai ? a * k : tirer([a * k + 1, a * k - 1, a + k].filter((x) => x > 0 && x < b * k && x !== a * k));
  return vf(tirer([`Vrai ou faux : ${a}/${b} = ${c}/${b * k}.`, `Vrai ou faux : ${a}/${b} et ${c}/${b * k} sont égales.`]), vrai,
    `Méthode : les deux barres sont-elles coloriées sur la même longueur ?\n\nCalcul : ${a}/${b} = ${a * k}/${b * k}.`,
    { kind: "fraction", model: "compare", fractions: [{ numerator: a, denominator: b, label: `${a}/${b}` }, { numerator: c, denominator: b * k, label: `${c}/${b * k}` }] });
}
/** ★2 fraction_decimale : bande de 10 ou grille de 100 ; piège 7/100 ↔ 7/10. */
function genDecimale(): QVf {
  const cent = pileOuFace();
  const d = cent ? 100 : 10;
  const n = cent ? rnd(11, 89) : rnd(1, 9);
  const vrai = pileOuFace();
  const pieges = (cent ? [[n, 10], [100 - n, 100]] : [[n, 100], [10 - n, 10]]).filter(([x, y]) => x * d !== n * y);
  const [a, b] = vrai ? [n, d] : tirer(pieges);
  return vf(`Vrai ou faux : on a colorié ${a}/${b} ${cent ? "du carré" : "de la bande"}.`, vrai,
    `Méthode : on compte les cases en tout (${d}) et les cases coloriées (${n}).\n\nCalcul : ${n}/${d}.`,
    { kind: "fraction", model: "grid", grid: { rows: cent ? 10 : 1, cols: 10, shaded: n }, display: SANS_ECRIT });
}

const gab = fabriqueVf("fraction");
export const vfFractionCm2: TutorBankItemV4[] = [
  gab("fraction_representer_tpl_vf_colorie", "fraction_representer", 1, "En bas : toutes les parts. En haut : les parts coloriées.", genColorie),
  gab("fraction_lire_tpl_vf_termes", "fraction_lire", 1, "Le dénominateur compte TOUTES les parts.", genLire),
  gab("fraction_droite_tpl_vf_point", "fraction_droite", 1, "Compte les parts de l’unité, puis les parts jusqu’au point.", genDroite),
  gab("fraction_comparer_tpl_vf_barres", "fraction_comparer", 2, "Regarde quelle barre est la plus coloriée.", genComparer),
  gab("fraction_equivalente_tpl_vf_barres", "fraction_equivalente", 2, "Les deux barres sont-elles coloriées pareil ?", genEgale),
  gab("fraction_decimale_tpl_vf_grille", "fraction_decimale", 2, "Compte toutes les cases, puis les cases coloriées.", genDecimale),
];
