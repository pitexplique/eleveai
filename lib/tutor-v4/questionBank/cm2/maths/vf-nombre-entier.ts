// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : nombres entiers CM2 (voir vf-outils.ts).
// Pièges : un pas de 100 compté comme un pas de 10, 3 070 pour 3 700, l'arrondi
// pris au millier du dessous, « 4 580 > 4 850 » (mêmes chiffres), la dernière
// rangée incomplète oubliée. Seuls les deux bouts de la droite sont écrits.
// Correcteur : correcteurs/vf-nombre-entier.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fabriqueVf, fr, pileOuFace, piege, rnd, tirer, vf, type QVf } from "./vf-outils";

const droite = (min: number, max: number, step: number, points: { value: number; label: string }[]) => ({
  kind: "number_line", min, max, step, valeursEcrites: [min, max],
  points: points.map((p) => ({ ...p, color: "#e11d48" })),
  display: { showTicks: true, showValues: true, showPoints: true, showPointLabels: true, showZero: true },
});

/** ★1 entier_droite : A est-il à m + k × 100 ? Graduations de 100, bouts écrits. */
function genDroite(): QVf {
  const m = rnd(1, 9) * 1000, k = rnd(1, 9);
  const v = m + 100 * k;
  const vrai = pileOuFace();
  const dit = vrai ? v : piege(v, [m + 10 * k, v + 100, v - 100, m + 1000 - 100 * k]);
  return vf(tirer([`Vrai ou faux : le point A est à ${fr(dit)}.`, `Vrai ou faux : A est placé à ${fr(dit)}.`]), vrai,
    `Méthode : de ${fr(m)} à ${fr(m + 1000)}, 10 pas : chaque pas vaut 100. On compte ${k} pas.\n\nCalcul : A est à ${fr(v)}.`,
    droite(m, m + 1000, 100, [{ value: v, label: "A" }]));
}
/** ★1 entier_arrondir : l'arrondi de A au millier. */
function genArrondi(): QVf {
  const m = rnd(1, 9) * 1000;
  let k = rnd(1, 9); if (k === 5) k = tirer([2, 8]);
  const v = m + 100 * k;
  const juste = k > 5 ? m + 1000 : m;
  const vrai = pileOuFace();
  const dit = vrai ? juste : juste === m ? m + 1000 : m;
  return vf(`Vrai ou faux : l’arrondi de A au millier est ${fr(dit)}.`, vrai,
    `Méthode : de quel millier A est-il le plus près ?\n\nCalcul : A = ${fr(v)}, plus près de ${fr(juste)}.`,
    droite(m, m + 1000, 100, [{ value: v, label: "A" }]));
}
/** ★1 entier_comparer : deux nombres aux mêmes chiffres, placés sur la droite. */
function genComparer(): QVf {
  const m = rnd(1, 9) * 1000;
  let a = rnd(1, 9), b = rnd(1, 9); while (b === a) b = rnd(1, 9);
  const x = m + 100 * a + 10 * b, y = m + 100 * b + 10 * a;
  const [g, d] = pileOuFace() ? [x, y] : [y, x];
  return vf(`Vrai ou faux : ${fr(g)} est plus grand que ${fr(d)}.`, g > d,
    `Méthode : même milliers ; on compare les centaines. Sur la droite, le plus grand est le plus à droite.\n\nCalcul : ${fr(Math.max(x, y))} > ${fr(Math.min(x, y))}.`,
    droite(m, m + 1000, 100, [{ value: x, label: fr(x) }, { value: y, label: fr(y) }]));
}
/** ★1 entier_multiple : n billes rangées par k ; n est-il un multiple de k ? */
function genMultiple(): QVf {
  const k = rnd(3, 5), r = rnd(3, 6);
  const plein = pileOuFace();
  const reste = plein ? 0 : rnd(1, k - 1);
  const n = k * (r - (plein ? 0 : 1)) + reste;
  const quoi = tirer(["bille", "pomme", "fleur", "etoile", "coquillage"] as const);
  const elements = Array.from({ length: Math.floor(n / k) }, () => ({ quoi, nombre: k }));
  if (reste) elements.push({ quoi, nombre: reste });
  return vf(`Vrai ou faux : ${n} est un multiple de ${k}.`, plein,
    `Méthode : on range par ${k}. Multiple de ${k} : toutes les rangées sont pleines.\n\nCalcul : ${Math.floor(n / k)} rangées de ${k}${reste ? `, reste ${reste}` : ", reste 0"}.`,
    { kind: "objets", mode: "couleur", colonnes: 1, elements, consigne: `${n} objets rangés par ${k}` });
}

const gab = fabriqueVf("nombre_entier");
export const vfNombreEntierCm2: TutorBankItemV4[] = [
  gab("entier_droite_tpl_vf_point", "entier_droite", 1, "Combien vaut un pas ? Compte les pas jusqu’à A.", genDroite),
  gab("entier_arrondir_tpl_vf_droite", "entier_arrondir", 1, "De quel millier A est-il le plus près ?", genArrondi),
  gab("entier_comparer_tpl_vf_droite", "entier_comparer", 1, "Le plus grand est le plus à droite.", genComparer),
  gab("entier_multiple_tpl_vf_rangees", "entier_multiple", 1, "Multiple : toutes les rangées sont pleines.", genMultiple),
];
