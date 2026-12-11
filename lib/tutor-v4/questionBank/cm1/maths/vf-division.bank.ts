// ⭐ 11/12/2026 — DIVISION CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges : soustraire au lieu de partager, une part de trop, le reste plus grand
// que le diviseur, ce qui manque à la rangée pris pour le reste.
// Correcteur : correcteurs/vf-division.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, barre, gabVf, hasard, nb, pile, piege, pose, rectangle, un, vf } from "./vf-outils";

/** ★1 division_sens : une barre de N partagée en k parts égales. */
function genPartage(): QVf {
  const k = hasard(2, 6), q = hasard(3, 25), n = k * q;
  const vrai = pile();
  const dit = vrai ? q : piege(q, [n - k, q + 1, q - 1, n + k], (x) => x > 0);
  return vf(un([`chaque part vaut ${dit}.`, `chaque morceau vaut ${dit}.`]), vrai,
    `Méthode : ${n} partagé en ${k} parts égales : ${n} ÷ ${k}.\n\nCalcul : ${n} ÷ ${k} = ${q}, car ${k} × ${q} = ${n}.`, barre(nb(n), Array(k).fill(null)));
}
/** ★1 division_lien_multiplication : un rectangle plein, N ÷ k = ? */
function genLien(): QVf {
  const r = hasard(3, 9), c = hasard(3, 9), n = r * c;
  const vrai = pile();
  const dit = vrai ? c : piege(c, [c + 1, c - 1, n - r]);
  return vf(`${n} ÷ ${r} = ${dit}.`, vrai, `Méthode : ${n} carreaux en ${r} rangées.\n\nCalcul : ${r} × ${c} = ${n}, donc ${n} ÷ ${r} = ${c}.`, rectangle(r, c));
}
/** ★2 division_reste : n jetons rangés par k ; le reste. */
function genReste(): QVf {
  const k = hasard(3, 6), r = hasard(3, 6), reste = hasard(1, k - 1), n = k * (r - 1) + reste;
  const vrai = pile();
  const dit = vrai ? reste : piege(reste, [k - reste, r - 1, reste + 1]);
  return vf(`${n} ÷ ${k}, il reste ${dit}.`, vrai, `Méthode : ${n} jetons rangés par ${k} : ${r - 1} rangées pleines.\n\nCalcul : ${n} = ${r - 1} × ${k} + ${reste} : il reste ${reste}.`, rectangle(r, k, n));
}
/** ★2 division_posee : la potence est-elle juste ? Pièges : reste trop grand, quotient de 1 de trop. */
function genPose(): QVf {
  const d = hasard(3, 9), q = hasard(12, 99), r = hasard(0, d - 1), a = d * q + r;
  const vrai = pile();
  const [qd, rd] = vrai ? [q, r] : un([[q - 1, r + d], [q + 1, r]]);
  return vf(un(["cette division posée est juste.", "l’opération posée est juste."]), vrai,
    `Méthode : dividende = diviseur × quotient + reste, avec un reste plus petit que le diviseur.\n\nCalcul : ${nb(a)} = ${d} × ${q} + ${r}.`, pose("division", a, d, "", { quotient: nb(qd), reste: nb(rd) }));
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("division", id, micro, diff, hint, gen);
export const vfDivisionBank: TutorBankItemV4[] = [
  g("division_partage", "division_sens", 1, "Partager en parts égales, c’est diviser.", genPartage),
  g("division_rectangle", "division_lien_multiplication", 1, "Combien de carreaux dans une rangée ?", genLien),
  g("division_reste", "division_reste", 2, "Le reste : les jetons de la rangée pas pleine.", genReste),
  g("division_posee", "division_posee", 2, "Vérifie : diviseur × quotient + reste = dividende ?", genPose),
];
