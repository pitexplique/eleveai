// ⭐ 11/12/2026 — MULTIPLICATION CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges : additionner au lieu de multiplier, un morceau de trop ou de moins,
// la retenue oubliée. Correcteur : correcteurs/vf-multiplication.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, PHRASES_POSE, barre, gabVf, hasard, mulOubli, nb, pile, piege, pose, rectangle, un, vf } from "./vf-outils";

/** ★1 multiplication_table : un rectangle, a × b = ? */
function genRect(): QVf {
  const a = hasard(3, 9), b = hasard(3, 9), n = a * b;
  const vrai = pile();
  const dit = vrai ? n : piege(n, [a + b, n + a, n - b]);
  return vf(`${a} × ${b} = ${dit}.`, vrai, `Méthode : ${a} rangées de ${b} carreaux.\n\nCalcul : ${a} × ${b} = ${n}.`, rectangle(a, b));
}
/** ★1 multiplication_mental : k morceaux de v bout à bout. Pièges : k + v, un morceau de trop ou de moins. */
function genBarre(): QVf {
  const k = hasard(3, 6), v = un([11, 12, 15, 20, 21, 25, 30, 50, 101]);
  const n = k * v;
  const vrai = pile();
  const dit = vrai ? n : piege(n, [k + v, n + v, n - v]);
  return vf(un([`la barre entière vaut ${nb(dit)}.`, `en tout, cela fait ${nb(dit)}.`]), vrai,
    `Méthode : ${k} morceaux de ${v} : c’est ${k} × ${v}.\n\nCalcul : ${k} × ${v} = ${nb(n)}.`, barre("?", Array(k).fill(v)));
}
/** ★2 multiplication_posee : le résultat posé est-il juste ? Pièges : retenues oubliées, une fois de trop. */
function genPose(): QVf {
  let a = 0, k = 0;
  do { a = hasard(23, 389); k = hasard(3, 9); } while (mulOubli(a, k) === a * k);
  const s = a * k;
  const vrai = pile();
  const dit = vrai ? s : piege(s, [mulOubli(a, k), mulOubli(a, k), s + a, s - a]);
  return vf(un(PHRASES_POSE), vrai, `Méthode : on multiplie chaque chiffre en partant des unités, avec les retenues.\n\nCalcul : ${nb(a)} × ${k} = ${nb(s)}${vrai ? "" : `, et non ${nb(dit)}`}.`, pose("multiplication", a, k, nb(dit)));
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("multiplication", id, micro, diff, hint, gen);
export const vfMultiplicationBank: TutorBankItemV4[] = [
  g("multiplication_rectangle", "multiplication_table", 1, "Rangées × carreaux par rangée.", genRect),
  g("multiplication_barre", "multiplication_mental", 1, "Combien de morceaux ? Combien vaut chacun ?", genBarre),
  g("multiplication_posee", "multiplication_posee", 2, "Refais le calcul en partant des unités, avec les retenues.", genPose),
];
