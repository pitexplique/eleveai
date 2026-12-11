// ⭐ 11/12/2026 — MASSES CM1 : vrai ou faux courts sur la balance (voir vf-outils.ts).
// Pièges : le plateau du haut pris pour le plus lourd, une seule masse marquée
// comptée, un zéro de trop ou de moins. Correcteur : correcteurs/vf-masse.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, nb, pile, piege, un, vf } from "./vf-outils";

const OBJETS: [string, number, number][] = [
  ["le melon", 800, 1500], ["l’ananas", 900, 1600], ["le cartable", 1500, 4000], ["le dictionnaire", 900, 1800],
  ["le ballon", 300, 500], ["la trousse", 150, 400], ["le potiron", 1000, 2500], ["la pastèque", 2000, 5000],
  ["le livre", 300, 900], ["le chou", 600, 1200], ["la citrouille", 1500, 4000], ["le bocal", 300, 700],
];
const Maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const balance = (g: { label: string; grammes: number; masse?: string }, d: { label: string; grammes: number; masse?: string }, showMasses: boolean) =>
  ({ kind: "masse", variant: "balance", gauche: g, droite: d, display: { showMasses, showLabels: true, showComparison: false } });

/** ★1 masse_comparer : la balance penche ; qui pèse le plus ? Piège : le plateau du haut. */
function genComparer(): QVf {
  const i = hasard(0, OBJETS.length - 1);
  let j = hasard(0, OBJETS.length - 1);
  while (j === i) j = hasard(0, OBJETS.length - 1);
  const [a, b] = [OBJETS[i], OBJETS[j]];
  let ga = 10 * hasard(a[1] / 10, a[2] / 10), gb = 10 * hasard(b[1] / 10, b[2] / 10);
  if (Math.abs(ga - gb) < 100) gb = ga + un([-1, 1]) * 200;
  const dit = pile();
  const [x, y] = dit ? [a[0], b[0]] : [b[0], a[0]];
  const vrai = (x === a[0] ? ga > gb : gb > ga);
  return vf(`${x} pèse plus que ${y}.`, vrai, `Méthode : le plateau le plus lourd descend.\n\nCalcul : ${ga > gb ? a[0] : b[0]} est du côté qui descend.`,
    balance({ label: Maj(a[0].replace(/^l’|^le |^la /, "")), grammes: ga }, { label: Maj(b[0].replace(/^l’|^le |^la /, "")), grammes: gb }, false));
}
/** ★1 masse_mesurer : l'objet équilibré par deux masses marquées. Piège : une seule masse. */
function genMesurer(): QVf {
  const [nom] = un(OBJETS);
  const m1 = un([500, 200, 1000]), m2 = un([100, 50, 200, 20]);
  const tot = m1 + m2;
  const vrai = pile();
  const dit = vrai ? tot : piege(tot, [m1, m2, tot + 100], (x) => x !== m1 + m2);
  return vf(`${nom} pèse ${nb(dit)} g.`, vrai, `Méthode : la balance est en équilibre : l’objet pèse autant que les deux masses.\n\nCalcul : ${nb(m1)} g + ${m2} g = ${nb(tot)} g.`,
    balance({ label: Maj(nom.replace(/^l’|^le |^la /, "")), grammes: tot }, { label: "Masses marquées", grammes: tot, masse: `${nb(m1)} g + ${m2} g` }, true));
}
/** ★2 masse_convertir : un sac de k kg ; en grammes. Pièges : × 100, × 10 000. */
function genConvertir(): QVf {
  const k = hasard(2, 9), juste = 1000 * k;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [100 * k, 10000 * k]);
  const objet = un(["Sac de farine", "Sac de pommes de terre", "Pack d’eau", "Carton de livres", "Sac de terreau"]);
  return vf(`cet objet pèse ${nb(dit)} g.`, vrai, `Méthode : 1 kg = 1 000 g.\n\nCalcul : ${k} × 1 000 = ${nb(juste)} g.`,
    { kind: "masse", variant: "objets", objets: [{ label: objet, masse: `${k} kg`, grammes: juste }], display: { showMasses: true, showLabels: true } });
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("masse", id, micro, diff, hint, gen);
export const vfMasseBank: TutorBankItemV4[] = [
  g("masse_comparer", "masse_comparer", 1, "Le plateau le plus lourd descend.", genComparer),
  g("masse_mesurer", "masse_mesurer", 1, "Équilibre : l’objet pèse autant que toutes les masses.", genMesurer),
  g("masse_convertir", "masse_convertir", 2, "1 kg = 1 000 g.", genConvertir),
];
