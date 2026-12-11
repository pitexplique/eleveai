// ⭐ 11/12/2026 — ALGÈBRE CM1 : vrai ou faux courts sur la barre (voir vf-outils.ts).
// Le nombre inconnu est un morceau « ? » de la barre. Pièges : ajouter au lieu de
// retrancher, partager sans retirer le morceau connu. Correcteur : correcteurs/vf-algebre.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, barre, gabVf, hasard, melange, nb, pile, piege, vf } from "./vf-outils";

/** ★1 algebre_nombre_inconnu : ? + a = N sur la barre. Piège : N + a. */
function genInconnu(): QVf {
  const a = hasard(5, 60), x = hasard(5, 60), n = a + x;
  const vrai = pile();
  const dit = vrai ? x : piege(x, [n + a, x + 1, x - 1], (y) => y > 0);
  return vf(`le nombre caché vaut ${dit}.`, vrai, `Méthode : ? + ${a} = ${n}, donc ? = ${n} − ${a}.\n\nCalcul : ${n} − ${a} = ${x}.`, barre(nb(n), pile() ? [null, a] : [a, null]));
}
/** ★2 algebre_schema_barre : k fois ? plus a = N. Pièges : N ÷ k (a oublié), N − a. */
function genPlusieurs(): QVf {
  const k = hasard(2, 4), x = hasard(3, 15), a = hasard(2, 20), n = k * x + a;
  const vrai = pile();
  const dit = vrai ? x : piege(x, [n - a, x + 1, x - 1, Math.floor(n / k)], (y) => y > 0);
  return vf(`chaque « ? » vaut ${dit}.`, vrai, `Méthode : on retire d’abord ${a}, puis on partage en ${k}.\n\nCalcul : ${n} − ${a} = ${n - a} ; ${n - a} ÷ ${k} = ${x}.`, barre(nb(n), melange([...Array(k).fill(null), a])));
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("algebre", id, micro, diff, hint, gen);
export const vfAlgebreBank: TutorBankItemV4[] = [
  g("algebre_inconnu", "algebre_nombre_inconnu", 1, "Le morceau caché : le tout moins ce qu’on connaît.", genInconnu),
  g("algebre_barre", "algebre_schema_barre", 2, "Retire d’abord le morceau connu, puis partage.", genPlusieurs),
];
