// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : nombres décimaux CM2 (voir vf-outils.ts).
// Pièges : 0,03 lu pour 0,3, les dixièmes comptés comme des unités, « 2,15 > 2,7
// car 15 > 7 », l'arrondi à l'unité du dessous. Seuls les entiers sont écrits sur
// la droite. Correcteur : correcteurs/vf-nombre-decimal.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fabriqueVf, fr, pileOuFace, piege, rnd, tirer, vf, type QVf } from "./vf-outils";

const droite = (min: number, max: number, step: number, points: { value: number; label: string; below?: string }[]) => ({
  kind: "number_line", min, max, step, valeursEcrites: Array.from({ length: Math.round(max - min) + 1 }, (_, i) => min + i),
  points: points.map((p) => ({ ...p, color: "#e11d48" })),
  display: { showTicks: true, showValues: true, showPoints: true, showPointLabels: true, showZero: true },
});
const r1 = (x: number) => Math.round(x * 10) / 10;

/** ★1 decimal_droite : A est-il à e,d ? Graduations au dixième, entiers écrits. */
function genDroite(): QVf {
  const e = rnd(0, 8), k = rnd(1, 9);
  const v = r1(e + k / 10);
  const vrai = pileOuFace();
  const dit = vrai ? v : piege(v, [Math.round((e + k / 100) * 100) / 100, r1(e + 1 + k / 10), r1(v + 0.1), r1(v - 0.1)]);
  return vf(tirer([`Vrai ou faux : le point A est à ${fr(dit)}.`, `Vrai ou faux : A est placé à ${fr(dit)}.`]), vrai,
    `Méthode : de ${e} à ${e + 1}, il y a 10 petits pas de 0,1. On compte ${k} pas après ${e}.\n\nCalcul : A est à ${fr(v)}.`,
    droite(e, e + 1, 0.1, [{ value: v, label: "A" }]));
}
/** ★1 decimal_arrondir : A est-il plus près de e ou de e + 1 ? */
function genArrondi(): QVf {
  const e = rnd(1, 8);
  let k = rnd(1, 9); if (k === 5) k = tirer([3, 7]);
  const v = r1(e + k / 10);
  const juste = k > 5 ? e + 1 : e;
  const vrai = pileOuFace();
  const dit = vrai ? juste : (juste === e ? e + 1 : e);
  return vf(`Vrai ou faux : l’arrondi de A à l’unité est ${dit}.`, vrai,
    `Méthode : on regarde de quel nombre entier A est le plus près.\n\nCalcul : A = ${fr(v)}, plus près de ${juste}.`,
    droite(e, e + 1, 0.1, [{ value: v, label: "A" }]));
}
/** ★1 decimal_comparer : deux nombres placés sur la droite ; piège « 2,15 > 2,7 ». */
function genComparer(): QVf {
  const e = rnd(0, 8);
  const a = r1(e + rnd(1, 9) / 10);
  let b = e + rnd(11, 99) / 100; while (Math.abs(b - a) < 0.15 || Math.round(b * 100) % 10 === 0) b = e + rnd(11, 99) / 100;
  b = Math.round(b * 100) / 100;
  const [x, y] = pileOuFace() ? [a, b] : [b, a];
  return vf(`Vrai ou faux : ${fr(x)} est plus grand que ${fr(y)}.`, x > y,
    `Méthode : sur la droite, le plus grand est le plus à droite. On compare d’abord les dixièmes.\n\nCalcul : ${fr(Math.max(x, y))} > ${fr(Math.min(x, y))}.`,
    droite(e, e + 1, 0.1, [{ value: a, label: fr(a) }, { value: b, label: fr(b) }]));
}
/** ★1 decimal_fraction : bande de 10 ou grille de 100 ; la partie coloriée vaut 0,3 ? */
function genGrille(): QVf {
  const cent = pileOuFace();
  const n = cent ? rnd(11, 89) : rnd(1, 9);
  const v = n / (cent ? 100 : 10);
  const vrai = pileOuFace();
  const dit = vrai ? v : piege(v, cent ? [n / 10, n / 1000, (100 - n) / 100] : [n / 100, n, (10 - n) / 10]);
  return vf(`Vrai ou faux : la partie coloriée vaut ${fr(dit)}.`, vrai,
    `Méthode : ${cent ? "100 cases : une case vaut 0,01" : "10 cases : une case vaut 0,1"}. On compte les cases coloriées (${n}).\n\nCalcul : ${fr(v)}.`,
    { kind: "fraction", model: "grid", grid: { rows: cent ? 10 : 1, cols: 10, shaded: n }, display: { showFraction: false, showLabel: false } });
}

const gab = fabriqueVf("nombre_decimal");
export const vfNombreDecimalCm2: TutorBankItemV4[] = [
  gab("decimal_droite_tpl_vf_point", "decimal_droite", 1, "Compte les petits pas de 0,1 après le nombre entier.", genDroite),
  gab("decimal_arrondir_tpl_vf_droite", "decimal_arrondir", 1, "De quel nombre entier A est-il le plus près ?", genArrondi),
  gab("decimal_comparer_tpl_vf_droite", "decimal_comparer", 1, "Le plus grand est le plus à droite.", genComparer),
  gab("decimal_fraction_tpl_vf_grille", "decimal_fraction", 1, "Une case sur 10 vaut 0,1 ; une case sur 100 vaut 0,01.", genGrille),
];
