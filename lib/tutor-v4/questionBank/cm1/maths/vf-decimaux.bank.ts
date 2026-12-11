// ⭐ 11/12/2026 — NOMBRES DÉCIMAUX CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges : 0,7 au lieu de 0,07, le pas de la droite pris pour 0,01, « plus de
// chiffres = plus grand », l'arrondi par troncature.
// Correcteur : correcteurs/vf-decimaux.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, nb, pile, piege, un, vf } from "./vf-outils";

const droite = (min: number, max: number, step: number, points: { value: number; label: string }[]) => ({
  kind: "number_line", size: { width: 360, height: 90 }, min, max, step, valeursEcrites: [min, max], points,
  display: { showTicks: true, showValues: true, showPoints: true, showPointLabels: true, showZero: true },
});

/** ★1 decimal_lire : grille de 100 carreaux, k coloriés. Pièges : 0,k ; la partie blanche. */
function genGrille(): QVf {
  const k = hasard(1, 99);
  const vrai = pile();
  const dit = vrai ? k / 100 : piege(k / 100, [k / 10, (100 - k) / 100, k / 1000], (x) => x < 10);
  return vf(un([`la partie coloriée vaut ${nb(dit)}.`, `on a colorié ${nb(dit)} de la grille.`]), vrai,
    `Méthode : la grille entière vaut 1 ; elle a 100 carreaux, un carreau vaut 0,01.\n\nCalcul : ${k} carreaux, c’est ${k} centièmes : ${nb(k / 100)}.`,
    { kind: "fraction", model: "grid", grid: { rows: 10, cols: 10, shaded: k }, display: { showLabel: false, showFraction: false }, size: { width: 240, height: 220 } });
}
/** ★1 decimal_fraction : bande de 10 parts, j coloriées. Piège : 0,0j ; j. */
function genDixiemes(): QVf {
  const j = hasard(1, 9);
  const vrai = pile();
  const dit = vrai ? j / 10 : piege(j / 10, [j / 100, (10 - j) / 10, (j + 1) / 10]);
  return vf(`la partie coloriée vaut ${nb(dit)}.`, vrai,
    `Méthode : la bande vaut 1, partagée en 10 : une part vaut 0,1.\n\nCalcul : ${j} parts, c’est ${j} dixièmes : ${nb(j / 10)}.`,
    { kind: "fraction", model: "bar", fraction: { numerator: j, denominator: 10 }, display: { showFraction: false, showLabel: false, showParts: true }, size: { width: 320, height: 80 } });
}
/** ★1 decimal_droite : seuls a et a + 1 sont écrits. Pièges : une graduation de trop, a,0j. */
function genDroite(): QVf {
  const a = hasard(0, 9), j = hasard(1, 9);
  const x = a + j / 10;
  const vrai = pile();
  const dit = vrai ? x : piege(x, [x + 0.1, x - 0.1, a + j / 100], (y) => y > a && y < a + 1);
  return vf(`le point A est à ${nb(dit)}.`, vrai,
    `Méthode : de ${a} à ${a + 1}, 10 intervalles : une graduation vaut 0,1.\n\nCalcul : A est à ${j} graduations de ${a} : ${nb(x)}.`, droite(a, a + 1, 0.1, [{ value: x, label: "A" }]));
}
/** ★1 decimal_comparer : deux nombres posés sur la droite. Piège : plus de chiffres = plus grand. */
function genComparer(): QVf {
  const a = hasard(0, 8);
  for (;;) {
    const x = a + hasard(1, 9) / 10, y = a + hasard(1, 99) / 100;
    if (Math.abs(x - y) < 0.08 || hasard(0, 1) && String(y).length < 4) continue;
    const [g, d] = pile() ? [x, y] : [y, x];
    return vf(`${nb(g)} est plus grand que ${nb(d)}.`, g > d,
      `Méthode : sur la droite, le plus grand est le plus à droite.\n\nCalcul : on compare les dixièmes : ${nb(Math.max(x, y))} > ${nb(Math.min(x, y))}.`,
      droite(a, a + 1, 0.1, [{ value: x, label: nb(x) }, { value: y, label: nb(y) }]));
  }
}
/** ★2 decimal_arrondir : A sur la droite, son arrondi à l'unité. Piège : couper les décimales. */
function genArrondir(): QVf {
  const a = hasard(0, 9);
  let j = hasard(1, 9);
  if (j === 5) j = un([4, 6]);
  const x = a + j / 10, juste = j > 5 ? a + 1 : a;
  const vrai = pile();
  const dit = vrai ? juste : j > 5 ? a : a + 1;
  return vf(`A arrondi à l’unité donne ${dit}.`, vrai,
    `Méthode : on cherche l’unité la plus proche de A.\n\nCalcul : A = ${nb(x)} est plus près de ${juste} que de ${juste === a ? a + 1 : a}.`, droite(a, a + 1, 0.1, [{ value: x, label: "A" }]));
}

const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("nombre_decimal", id, micro, diff, hint, gen);
export const vfDecimauxBank: TutorBankItemV4[] = [
  g("decimal_grille", "decimal_lire", 1, "Un carreau, c’est un centième : 0,01.", genGrille),
  g("decimal_dixiemes", "decimal_fraction", 1, "Une part sur dix, c’est 0,1.", genDixiemes),
  g("decimal_droite", "decimal_droite", 1, "Entre deux nombres écrits, compte les intervalles.", genDroite),
  g("decimal_comparer", "decimal_comparer", 1, "Le plus grand est le plus à droite.", genComparer),
  g("decimal_arrondir", "decimal_arrondir", 2, "Regarde de quel nombre entier A est le plus près.", genArrondir),
];
