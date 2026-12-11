// ⭐ 11/12/2026 — NOMBRES ENTIERS CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges : lire le matériel à l'envers, oublier le zéro d'un rang vide, le pas
// de la droite, « 3 950 < 3 905 », la troncature, le reste oublié.
// Correcteur : correcteurs/vf-entiers.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, nb, pile, piege, un, vf } from "./vf-outils";

const droite = (min: number, max: number, step: number, points: { value: number; label: string }[]) => ({
  kind: "number_line", size: { width: 380, height: 90 }, min, max, step, valeursEcrites: [min, max], points,
  display: { showTicks: true, showValues: true, showPoints: true, showPointLabels: true, showZero: true },
});

/** ★1 entier_decomposer : plaques, barres, cubes. Pièges : à l'envers, zéro oublié, rangs échangés. */
function genMateriel(): QVf {
  const m = hasard(1, 3), c = hasard(0, 5), d = hasard(0, 5), u = hasard(1, 6);
  const n = 1000 * m + 100 * c + 10 * d + u;
  const vrai = pile();
  const faux = [1000 * u + 100 * d + 10 * c + m, 1000 * m + 100 * d + 10 * c + u, 1000 * m + 100 * c + 10 * u + d,
    Number(`${m}${c || ""}${d || ""}${u}`), 1000 * m + 100 * (c + 1) + 10 * d + u];
  const dit = vrai ? n : piege(n, faux);
  return vf(un([`ce nombre est ${nb(dit)}.`, `le matériel montre ${nb(dit)}.`]), vrai,
    `Méthode : on compte chaque rang : ${m} millier${m > 1 ? "s" : ""}, ${c} centaine${c > 1 ? "s" : ""}, ${d} dizaine${d > 1 ? "s" : ""}, ${u} unité${u > 1 ? "s" : ""}.\n\nCalcul : le nombre est ${nb(n)}.`,
    { kind: "base_dix", milliers: m, centaines: c, dizaines: d, unites: u, etiquettes: true });
}
/** ★1 entier_droite : seuls deux milliers sont écrits, A sur une centaine. */
function genDroite(): QVf {
  const a = hasard(1, 9) * 1000, j = hasard(1, 9);
  const x = a + 100 * j;
  const vrai = pile();
  const dit = vrai ? x : piege(x, [x + 100, x - 100, a + 10 * j], (y) => y > a && y < a + 1000);
  return vf(`le point A est à ${nb(dit)}.`, vrai,
    `Méthode : de ${nb(a)} à ${nb(a + 1000)}, 10 intervalles : une graduation vaut 100.\n\nCalcul : A est à ${j} graduations de ${nb(a)} : ${nb(x)}.`, droite(a, a + 1000, 100, [{ value: x, label: "A" }]));
}
/** ★1 entier_comparer : deux nombres posés sur la droite. Piège : mêmes chiffres, autre ordre. */
function genComparer(): QVf {
  const a = hasard(10, 98) * 100;
  for (;;) {
    const x = a + 10 * hasard(1, 9) + hasard(0, 9), d1 = Math.floor((x % 100) / 10), u1 = x % 10;
    if (d1 === u1) continue;
    const y = a + 10 * u1 + d1;
    const [g, d] = pile() ? [x, y] : [y, x];
    return vf(`${nb(g)} est plus grand que ${nb(d)}.`, g > d,
      `Méthode : sur la droite, le plus grand est le plus à droite.\n\nCalcul : mêmes centaines ; on compare les dizaines : ${nb(Math.max(x, y))} > ${nb(Math.min(x, y))}.`,
      droite(a, a + 100, 10, [{ value: x, label: nb(x) }, { value: y, label: nb(y) }]));
  }
}
/** ★2 entier_arrondir : A sur la droite, son arrondi au millier. Piège : couper. */
function genArrondir(): QVf {
  const a = hasard(1, 9) * 1000;
  let j = hasard(1, 9);
  if (j === 5) j = un([4, 6]);
  const juste = j > 5 ? a + 1000 : a;
  const vrai = pile();
  const dit = vrai ? juste : j > 5 ? a : a + 1000;
  return vf(`A arrondi au millier donne ${nb(dit)}.`, vrai,
    `Méthode : on cherche le millier le plus proche de A.\n\nCalcul : A = ${nb(a + 100 * j)} est plus près de ${nb(juste)}.`, droite(a, a + 1000, 100, [{ value: a + 100 * j, label: "A" }]));
}
/** ★1 entier_multiple : n jetons rangés par k. Piège : la dernière rangée incomplète. */
function genMultiple(): QVf {
  const k = hasard(2, 6), r = hasard(3, 6);
  const plein = pile();
  const n = plein ? k * r : k * (r - 1) + hasard(1, k - 1);
  return vf(`${n} est un multiple de ${k}.`, plein,
    `Méthode : on range ${n} jetons par ${k}. Si toutes les rangées sont pleines, ${n} est un multiple de ${k}.\n\nCalcul : ${plein ? `${r} rangées pleines : ${r} × ${k} = ${n}` : `il reste ${n % k} jeton${n % k > 1 ? "s" : ""} : ${n} = ${Math.floor(n / k)} × ${k} + ${n % k}`}.`,
    { kind: "fraction", model: "grid", grid: { rows: r, cols: k, shaded: n }, display: { showLabel: false, showFraction: false }, size: { width: 260, height: 240 } });
}
/** ★2 entier_diviseur : même rangement ; le reste. Piège : ce qui manque à la rangée. */
function genReste(): QVf {
  const k = hasard(3, 6), r = hasard(3, 6), reste = hasard(1, k - 1), n = k * (r - 1) + reste;
  const vrai = pile();
  const dit = vrai ? reste : piege(reste, [k - reste, r - 1, reste + 1], (x) => x >= 0 && x < 10);
  return vf(`${n} ÷ ${k}, il reste ${dit}.`, vrai,
    `Méthode : ${n} jetons rangés par ${k} : ${r - 1} rangées pleines.\n\nCalcul : ${n} = ${r - 1} × ${k} + ${reste} : il reste ${reste}.`,
    { kind: "fraction", model: "grid", grid: { rows: r, cols: k, shaded: n }, display: { showLabel: false, showFraction: false }, size: { width: 260, height: 240 } });
}

const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("nombre_entier", id, micro, diff, hint, gen);
export const vfEntiersBank: TutorBankItemV4[] = [
  g("entier_materiel", "entier_decomposer", 1, "Compte chaque groupe : milliers, centaines, dizaines, unités.", genMateriel),
  g("entier_droite", "entier_droite", 1, "Entre les deux nombres écrits, compte les intervalles.", genDroite),
  g("entier_comparer", "entier_comparer", 1, "Le plus grand est le plus à droite.", genComparer),
  g("entier_arrondir", "entier_arrondir", 2, "Regarde de quel millier A est le plus près.", genArrondir),
  g("entier_multiple", "entier_multiple", 1, "Toutes les rangées sont-elles pleines ?", genMultiple),
  g("entier_reste", "entier_diviseur", 2, "Le reste, ce sont les jetons de la rangée pas pleine.", genReste),
];
