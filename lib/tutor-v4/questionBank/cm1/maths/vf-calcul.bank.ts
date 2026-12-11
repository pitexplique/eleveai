// ⭐ 11/12/2026 — CALCUL CM1 : vrai ou faux courts sur l'opération posée (voir vf-outils.ts).
// Le dessin est l'opération posée AVEC un résultat : juste, ou tombé dans l'erreur
// classique (retenue oubliée, « le petit chiffre ôté du grand », chiffres alignés
// à droite au lieu des virgules). Correcteur : correcteurs/vf-calcul.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, PHRASES_POSE, addOubli, gabVf, hasard, nb, petitDuGrand, pile, piege, pose, un, vf } from "./vf-outils";

/** ★1 calcul_addition_posee : au moins une retenue. Piège : retenue oubliée. */
function genAddition(): QVf {
  let a = 0, b = 0;
  do { a = hasard(105, 789); b = hasard(105, 789); } while (addOubli(a, b) === a + b);
  const s = a + b;
  const vrai = pile();
  const dit = vrai ? s : piege(s, [addOubli(a, b), addOubli(a, b), s + 10, s - 10]);
  return vf(un(PHRASES_POSE), vrai, `Méthode : on additionne colonne par colonne, en partant des unités, avec les retenues.\n\nCalcul : ${nb(a)} + ${nb(b)} = ${nb(s)}${vrai ? "" : `, et non ${nb(dit)}`}.`, pose("addition", a, b, nb(dit)));
}
/** ★1 calcul_soustraction_posee : avec une retenue. Piège : ôter le petit chiffre du grand. */
function genSoustraction(): QVf {
  let a = 0, b = 0;
  do { a = hasard(312, 987); b = hasard(105, a - 100); } while (petitDuGrand(a, b) === a - b);
  const d = a - b;
  const vrai = pile();
  const dit = vrai ? d : piege(d, [petitDuGrand(a, b), petitDuGrand(a, b), d + 10]);
  return vf(un(PHRASES_POSE), vrai, `Méthode : on vérifie que le résultat + le nombre du bas redonne le nombre du haut.\n\nCalcul : ${nb(a)} − ${nb(b)} = ${nb(d)} ; ${nb(d)} + ${nb(b)} = ${nb(a)}.`, pose("soustraction", a, b, nb(dit)));
}
/** ★2 calcul_decimal_addition : a,b + c,de. Piège : aligner les chiffres à droite. */
function genDecimal(): QVf {
  const x = hasard(11, 99) / 10, y = hasard(101, 999) / 100;
  const s = Math.round((x + y) * 100) / 100;
  const droite = (Math.round(x * 10) + Math.round(y * 100)) / 100;
  const vrai = pile();
  const dit = vrai ? s : droite;
  if (dit === s && !vrai) return genDecimal();
  return vf(un(PHRASES_POSE), vrai, `Méthode : on aligne les virgules : dixièmes sous dixièmes.\n\nCalcul : ${nb(x)} + ${nb(y)} = ${nb(s)}.`, { ...pose("addition", x, y, nb(dit)), numbers: [nb(x), nb(y)] });
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("calcul", id, micro, diff, hint, gen);
export const vfCalculBank: TutorBankItemV4[] = [
  g("calcul_addition", "calcul_addition_posee", 1, "Refais l’addition colonne par colonne : as-tu une retenue ?", genAddition),
  g("calcul_soustraction", "calcul_soustraction_posee", 1, "Vérifie : résultat + nombre du bas = nombre du haut ?", genSoustraction),
  g("calcul_decimal", "calcul_decimal_addition", 2, "Les virgules doivent être l’une sous l’autre.", genDecimal),
];
