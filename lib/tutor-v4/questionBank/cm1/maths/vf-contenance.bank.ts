// ⭐ 11/12/2026 — CONTENANCES CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges : « 750 > 1 » sans regarder l'unité, un zéro de trop ou de moins,
// l'unité absurde (un verre de 20 L). Correcteur : correcteurs/vf-contenance.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, nb, pile, piege, un, vf } from "./vf-outils";

const ML: Record<string, number> = { mL: 1, cL: 10, L: 1000 };
const ecrit = (ml: number, u: string) => `${nb(ml / ML[u])} ${u}`;
/** ★1 contenance_comparer : deux bouteilles, deux unités. Piège : 750 > 1. */
function genComparer(): QVf {
  const l = hasard(1, 3) * 1000;
  const autre = un([l - hasard(1, 9) * 50, l + hasard(1, 9) * 50, l - 250, l + 500].filter((x) => x > 0 && x !== l));
  const [ug, ud] = [`L`, un(["mL", "cL"])];
  const A = ecrit(l, ug), B = autre % 10 === 0 && ud === "cL" ? ecrit(autre, "cL") : ecrit(autre, "mL");
  const gauche = pile();
  const [x, y, gx, gy] = gauche ? [A, B, l, autre] : [B, A, autre, l];
  return vf(`${x}, c’est plus que ${y}.`, gx > gy, `Méthode : on met tout en mL : 1 L = 1 000 mL, 1 cL = 10 mL.\n\nCalcul : ${x} = ${nb(gx)} mL et ${y} = ${nb(gy)} mL.`,
    { kind: "contenance", variant: "comparaison", gauche: { label: "A", contenance: x, millilitres: gx }, droite: { label: "B", contenance: y, millilitres: gy }, display: { showContenances: true, showLabels: false, showComparison: false } });
}
/** ★2 contenance_convertir : k L en mL ou en cL. Pièges : un zéro de trop ou de moins. */
function genConvertir(): QVf {
  const k = hasard(2, 9), u = un(["mL", "cL"]), juste = (k * 1000) / ML[u];
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [juste / 10, juste * 10]);
  const [objet, icon] = un([["Bidon", "🛢️"], ["Seau", "🪣"], ["Bouteille", "🍾"], ["Carafe", "🫗"]]);
  return vf(`ce récipient contient ${nb(dit)} ${u}.`, vrai, `Méthode : 1 L = ${u === "mL" ? "1 000 mL" : "100 cL"}.\n\nCalcul : ${k} × ${u === "mL" ? "1 000" : "100"} = ${nb(juste)} ${u}.`,
    { kind: "contenance", variant: "objets", objets: [{ label: objet, icon, contenance: `${k} L`, millilitres: k * 1000 }], display: { showContenances: true, showLabels: true } });
}
export const ICONES: Record<string, string> = {"Verre": "🥛", "Baignoire": "🛁", "Cuillère": "🥄", "Seau": "🪣", "Bol": "🥣", "Bouteille": "🍾", "Canette": "🥫", "Piscine": "🏊", "Tasse": "☕"};
export const ESTIMATIONS: [string, string, string, string][] = [
  ["Verre", "ce verre", "20 cL", "20 L"], ["Baignoire", "cette baignoire", "150 L", "150 mL"], ["Cuillère", "cette cuillère", "5 mL", "5 L"],
  ["Seau", "ce seau", "10 L", "10 mL"], ["Bol", "ce bol", "30 cL", "30 L"], ["Bouteille", "cette bouteille", "1 L", "1 mL"],
  ["Canette", "cette canette", "33 cL", "33 L"], ["Piscine", "cette piscine", "50 000 L", "50 000 cL"], ["Tasse", "cette tasse", "15 cL", "15 L"],
];
/** ★1 contenance_estimer : l'unité plausible. Piège : la mauvaise unité. */
function genEstimer(): QVf {
  const [label, ce, juste, faux] = un(ESTIMATIONS);
  const vrai = pile();
  return vf(`${ce} contient environ ${vrai ? juste : faux}.`, vrai, `Méthode : on compare à ce qu’on connaît : 1 L, c’est une grande bouteille d’eau.\n\nCalcul : ${ce} contient environ ${juste}.`,
    { kind: "contenance", variant: "objets", objets: [{ label, icon: ICONES[label] }], display: { showContenances: false, showLabels: true } });
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("contenance", id, micro, diff, hint, gen);
export const vfContenanceBank: TutorBankItemV4[] = [
  g("contenance_comparer", "contenance_comparer", 1, "Mets tout dans la même unité : 1 L = 1 000 mL.", genComparer),
  g("contenance_estimer", "contenance_estimer", 1, "1 L : une grande bouteille d’eau.", genEstimer),
  g("contenance_convertir", "contenance_convertir", 2, "1 L = 100 cL = 1 000 mL.", genConvertir),
];
