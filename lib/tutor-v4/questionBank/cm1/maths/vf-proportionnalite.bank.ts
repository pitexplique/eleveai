// ⭐ 11/12/2026 — PROPORTIONNALITÉ CM1 : vrai ou faux courts sur le tableau (voir vf-outils.ts).
// Pièges : ajouter le même nombre (tableau « + k »), le coefficient pris pour
// l'écart, la case « ? » remplie en ajoutant. Correcteur : correcteurs/vf-proportionnalite.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, melange, nb, pile, piege, un, vf } from "./vf-outils";

const LIGNES: [string, string][] = [
  ["Paquets", "Biscuits"], ["Tickets de bus", "Prix (€)"], ["Boîtes", "Crayons"], ["Tours de piste", "Mètres"],
  ["Sachets", "Billes"], ["Kilos de pommes", "Prix (€)"], ["Équipes", "Joueurs"], ["Litres d’essence", "Prix (€)"],
  ["Cartons", "Bouteilles"], ["Semaines", "Jours"], ["Rangées", "Chaises"], ["Bouquets", "Fleurs"],
];
function tableau(haut: (number | string)[], bas: (number | string)[]) {
  const [l1, l2] = un(LIGNES);
  return {
    kind: "tableau_proportionnalite", rows: 2, cols: haut.length, rowLabels: [l1, l2],
    values: [haut.map((x) => (typeof x === "number" ? nb(x) : x)), bas.map((x) => (typeof x === "number" ? nb(x) : x))],
    missing: [], display: { showRowLabels: true, showColLabels: false, showMissing: false, showGrid: true },
  };
}
const troisNombres = () => melange([2, 3, 4, 5, 6, 7, 8, 10]).slice(0, 3).sort((a, b) => a - b);

/** ★1 prop_reconnaitre : × k ou + k ? */
function genReconnaitre(): QVf {
  const h = troisNombres(), k = hasard(2, 9);
  const vrai = pile();
  const b = h.map((x) => (vrai ? x * k : x + k));
  return vf(un(["c’est un tableau de proportionnalité.", "ce tableau est un tableau de proportionnalité."]), vrai,
    `Méthode : on cherche un même nombre par lequel MULTIPLIER chaque nombre du haut.\n\nCalcul : ${vrai ? `chaque nombre est multiplié par ${k}` : `on AJOUTE ${k} : ${h[0]} × ? = ${b[0]} et ${h[1]} × ? = ${b[1]} ne donnent pas le même nombre`}.`, tableau(h, b));
}
/** ★1 prop_coefficient : le coefficient. Piège : l'écart de la première colonne. */
function genCoefficient(): QVf {
  const h = troisNombres(), k = hasard(2, 9);
  const vrai = pile();
  const dit = vrai ? k : piege(k, [k + 1, k - 1, h[0] * k - h[0]], (x) => x > 1);
  return vf(`on multiplie par ${dit} pour descendre.`, vrai, `Méthode : on divise un nombre du bas par celui du dessus.\n\nCalcul : ${h[0] * k} ÷ ${h[0]} = ${k}.`, tableau(h, h.map((x) => x * k)));
}
/** ★2 prop_tableau : la case « ? ». Piège : ajouter l'écart. */
function genCase(): QVf {
  const h = troisNombres(), k = hasard(2, 9), i = hasard(1, 2), x = h[i] * k;
  const vrai = pile();
  const dit = vrai ? x : piege(x, [h[i] + (h[0] * k - h[0]), x + k, x - k], (y) => y > 0);
  return vf(`la case « ? » vaut ${nb(dit)}.`, vrai, `Méthode : on trouve le coefficient avec la première colonne : × ${k}.\n\nCalcul : ${h[i]} × ${k} = ${x}.`,
    tableau(h, h.map((y, j) => (j === i ? "?" : y * k))));
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("proportionnalite", id, micro, diff, hint, gen);
export const vfProportionnaliteBank: TutorBankItemV4[] = [
  g("prop_reconnaitre", "prop_reconnaitre", 1, "On multiplie toujours par le même nombre ?", genReconnaitre),
  g("prop_coefficient", "prop_coefficient", 1, "Nombre du bas ÷ nombre du haut.", genCoefficient),
  g("prop_case", "prop_tableau", 2, "Trouve d’abord par combien on multiplie.", genCase),
];
