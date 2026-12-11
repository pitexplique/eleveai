// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : fractions plus grandes que 1,
// CM2 (voir vf-outils.ts). Une droite graduée : seuls les entiers sont écrits,
// l'unité est coupée en d parts égales ; le point A n'a pas d'abscisse écrite.
// Pièges : 2 + 3/4 écrit 5/4 (l'entier ajouté au numérateur), l'entier ± 1,
// le reste compté depuis l'entier suivant (1/4 au lieu de 3/4), le nombre de
// traits pris pour le dénominateur, l'encadrement décalé d'un cran.
// Correcteur : correcteurs/vf-fraction-mixte.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fabriqueVf, pileOuFace, rnd, tirer, vf, type QVf } from "./vf-outils";

const DENS = [2, 3, 4, 5, 6, 8, 10];
/** n/d = e + r/d, avec 1 ≤ e ≤ 3 et 1 ≤ r < d. */
const tirage = () => {
  const d = tirer(DENS), e = rnd(1, 3), r = rnd(1, d - 1);
  return { d, e, r, n: e * d + r };
};
const droiteG = (max: number, d: number, A?: number) => ({
  kind: "number_line",
  min: 0,
  max,
  step: 1 / d,
  valeursEcrites: Array.from({ length: max + 1 }, (_, i) => i),
  points: A === undefined ? [] : [{ value: A, label: "A", color: "#e11d48" }],
  display: { showTicks: true, showValues: true, showPoints: A !== undefined, showPointLabels: true, showZero: true },
});

/** ★1 fraction_mixte_ecrire : A est-il à e + r/d ? */
function genEcrire(): QVf {
  const { d, e, r, n } = tirage();
  const vrai = pileOuFace();
  const pieges: [number, number, number][] = [[e + 1, r, d], [e - 1, r, d], [e, d - r, d], [e, r, d - 1]];
  const [a, b, c] = vrai ? [e, r, d] : tirer(pieges.filter(([x, y, z]) => x >= 1 && y >= 1 && z > y && z >= 2 && (x * z + y) * d !== n * z));
  return vf(`Vrai ou faux : A est à ${a} + ${b}/${c}.`, vrai,
    `Méthode : on compte les entiers avant A, puis les parts après le dernier entier (l’unité est coupée en ${d} parts).\n\nCalcul : A est à ${e} + ${r}/${d}.`,
    droiteG(e + 1, d, n / d));
}

/** ★1 fraction_mixte_regrouper : A est-il à n/d ? Piège : l'entier ajouté au numérateur. */
function genRegrouper(): QVf {
  const { d, e, r, n } = tirage();
  const vrai = pileOuFace();
  const faux = [e + r, n + 1, n - 1, n + d].filter((x) => x > 0 && x !== n);
  const dit = vrai ? n : tirer(faux);
  return vf(tirer([`Vrai ou faux : A est à ${dit}/${d}.`, `Vrai ou faux : le point A est à ${dit}/${d}.`]), vrai,
    `Méthode : 1 = ${d}/${d} ; on compte toutes les parts de 0 jusqu’à A.\n\nCalcul : ${e} × ${d} + ${r} = ${n}, donc A est à ${n}/${d}.`,
    droiteG(e + 1, d, n / d));
}

/** ★2 fraction_encadrer : n/d est-il entre e et e + 1 ? (pas de point : on compte les parts) */
function genEncadrer(): QVf {
  const { d, e, n } = tirage();
  const vrai = pileOuFace();
  const bas = vrai ? e : tirer([e + 1, e - 1].filter((x) => x >= 0));
  return vf(`Vrai ou faux : ${n}/${d} est entre ${bas} et ${bas + 1}.`, vrai,
    `Méthode : ${d} parts font 1 ; on compte ${n} parts sur la droite.\n\nCalcul : ${e} × ${d} = ${e * d} et ${e + 1} × ${d} = ${(e + 1) * d} ; ${n}/${d} est entre ${e} et ${e + 1}.`,
    droiteG(e + 2, d));
}

const gab = fabriqueVf("fraction_mixte");
export const vfFractionMixteCm2: TutorBankItemV4[] = [
  gab("fraction_mixte_ecrire_tpl_vf_droite", "fraction_mixte_ecrire", 1, "Compte les entiers, puis les parts qui restent.", genEcrire),
  gab("fraction_mixte_regrouper_tpl_vf_droite", "fraction_mixte_regrouper", 1, "Compte toutes les parts depuis 0.", genRegrouper),
  gab("fraction_encadrer_tpl_vf_droite", "fraction_encadrer", 2, "Combien de parts font 1 ? Et 2 ?", genEncadrer),
];
