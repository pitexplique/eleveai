// ⭐ 11/12/2026 — PROBLÈMES CM1 : vrai ou faux courts sur la barre (voir vf-outils.ts).
// Le schéma porte les données, la phrase propose le résultat. Pièges : ajouter
// quand il faut retrancher, oublier une étape. Correcteur : correcteurs/vf-problemes.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, barre, gabVf, hasard, nb, pile, piege, un, vf } from "./vf-outils";

/** ★1 probleme_une_etape : deux morceaux connus, le total « ? ». Piège : soustraire. */
function genTotal(): QVf {
  const a = hasard(15, 480), b = hasard(15, 480), s = a + b;
  const vrai = pile();
  const dit = vrai ? s : piege(s, [Math.abs(a - b), s + 10, s - 10, s + 100], (x) => x > 0);
  return vf(un([`la barre entière vaut ${nb(dit)}.`, `en tout, cela fait ${nb(dit)}.`]), vrai,
    `Méthode : le tout, c’est les deux morceaux réunis : on ajoute.\n\nCalcul : ${nb(a)} + ${nb(b)} = ${nb(s)}.`, barre("?", [a, b]));
}
/** ★1 probleme_choisir_operation : le total écrit, un morceau « ? ». Piège : ajouter. */
function genManque(): QVf {
  const n = hasard(60, 900), a = hasard(10, n - 10), x = n - a;
  const vrai = pile();
  const dit = vrai ? x : piege(x, [n + a, x + 10, x - 10], (y) => y > 0);
  const parts = pile() ? [a, null] : [null, a];
  return vf(un([`le morceau « ? » vaut ${nb(dit)}.`, `le nombre caché vaut ${nb(dit)}.`]), vrai,
    `Méthode : le morceau caché, c’est le tout moins le morceau connu : on soustrait.\n\nCalcul : ${nb(n)} − ${nb(a)} = ${nb(x)}.`, barre(nb(n), parts));
}
/** ★2 probleme_plusieurs_etapes : le total, deux morceaux connus, un « ? ». Piège : une seule soustraction. */
function genDeuxEtapes(): QVf {
  const a = hasard(10, 200), b = hasard(10, 200), x = hasard(10, 300), n = a + b + x;
  const vrai = pile();
  const dit = vrai ? x : piege(x, [n - a, n - b, x + 10], (y) => y > 0);
  return vf(`le morceau « ? » vaut ${nb(dit)}.`, vrai,
    `Méthode : on retire les deux morceaux connus du tout.\n\nCalcul : ${nb(n)} − ${nb(a)} − ${nb(b)} = ${nb(x)}.`, barre(nb(n), un([[a, b, null], [a, null, b], [null, a, b]])));
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("probleme", id, micro, diff, hint, gen);
export const vfProblemesBank: TutorBankItemV4[] = [
  g("probleme_total", "probleme_une_etape", 1, "Le tout, c’est les morceaux réunis.", genTotal),
  g("probleme_manque", "probleme_choisir_operation", 1, "Le morceau caché : le tout moins ce qu’on connaît.", genManque),
  g("probleme_deux_etapes", "probleme_plusieurs_etapes", 2, "Retire TOUS les morceaux connus du tout.", genDeuxEtapes),
];
