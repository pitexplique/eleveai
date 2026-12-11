// ⭐ 11/12/2026 — LONGUEURS CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges : lire le nombre sous B au lieu de compter les centimètres de A à B,
// compter les traits ; × 10 au lieu de × 100. Correcteur : correcteurs/vf-longueur.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, nb, pile, piege, un, vf } from "./vf-outils";

/** ★1 longueur_mesurer : A et B posés sur une règle graduée en cm. Pièges : lire B, compter les traits. */
function genRegle(): QVf {
  const a = hasard(1, 4), l = hasard(3, 8), b = a + l;
  const vrai = pile();
  const dit = vrai ? l : piege(l, [b, l + 1, l - 1]);
  return vf(un([`le segment AB mesure ${dit} cm.`, `de A à B, il y a ${dit} cm.`]), vrai,
    `Méthode : A n’est pas sur le 0 : on compte les centimètres de A à B (les espaces, pas les traits).\n\nCalcul : ${b} − ${a} = ${l} cm.`,
    { kind: "number_line", size: { width: 380, height: 90 }, min: 0, max: 12, step: 1, points: [{ value: a, label: "A" }, { value: b, label: "B" }], display: { showTicks: true, showValues: true, showPoints: true, showPointLabels: true, showZero: true } });
}
const UNITES: [string, string, number][] = [["m", "cm", 100], ["cm", "mm", 10], ["km", "m", 1000], ["m", "mm", 1000]];
/** ★2 longueur_convertir : une corde cotée ; sa longueur dans une autre unité. Pièges : × 10 de trop ou de moins. */
function genConvertir(): QVf {
  const [u, v, k] = un(UNITES), x = hasard(2, 9), juste = x * k;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [juste / 10, juste * 10]);
  return vf(`cette barre mesure ${nb(dit)} ${v}.`, vrai, `Méthode : 1 ${u} = ${nb(k)} ${v}.\n\nCalcul : ${x} × ${nb(k)} = ${nb(juste)} ${v}.`,
    { kind: "schema_barre", total: "", parts: [{ label: "", value: `${x} ${u}` }], display: { showTotal: false, showPartLabels: false, showValues: true, showQuestion: false } });
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("longueur", id, micro, diff, hint, gen);
export const vfLongueurBank: TutorBankItemV4[] = [
  g("longueur_regle", "longueur_mesurer", 1, "A n’est pas sur le 0 : compte les centimètres de A à B.", genRegle),
  g("longueur_convertir", "longueur_convertir", 2, "1 m = 100 cm ; 1 cm = 10 mm ; 1 km = 1 000 m.", genConvertir),
];
