// ⭐ 11/12/2026 — ANGLES CM1 : vrai ou faux courts sur le dessin (voir vf-outils.ts).
// Pièges : aigu et obtus échangés, un angle presque droit pris pour droit, les longs
// côtés pris pour un grand angle, un point d'un côté pris pour le sommet.
// Aucune mesure, aucun petit carré sur le dessin. Correcteur : correcteurs/vf-angles.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, melange, pile, un, vf } from "./vf-outils";

/** Un angle seul, sans mesure ni codage. */
const seul = (deg: number, l?: { vertex: string; left: string; right: string }) => ({
  kind: "angle",
  angle: {
    angleDeg: deg,
    labels: { vertex: l?.vertex ?? "", left: l?.left ?? "", right: l?.right ?? "", angle: "" },
    display: { showLabels: !!l, showMeasure: false, showArc: true, showRightAngle: false, placeholder: "" },
  },
});
const cote = (angles: { deg: number; nom: string; longueur: number }[]) => ({
  kind: "deux_angles", mode: "cote_a_cote", angles: angles.map((a) => ({ ...a, rotation: un([0, 10, 350]) })),
});
/** Une ouverture de 25° à 155°, jamais 90° (le dessin mettrait son petit carré). */
const ouv = () => { let x = 90; while (x === 90) x = 5 * hasard(5, 31); return x; };
const FRANCS = [25, 30, 35, 40, 45, 50, 55, 60, 120, 125, 130, 135, 140, 145, 150, 155];

/** ★1 angle_type : aigu ou obtus, à l'œil. Piège : les deux mots échangés. */
function genNature(): QVf {
  const v = un(FRANCS);
  const juste = v < 90 ? "aigu" : "obtus";
  const vrai = pile();
  const dit = vrai ? juste : juste === "aigu" ? "obtus" : "aigu";
  return vf(un([`cet angle est ${dit}.`, `l’angle dessiné est ${dit}.`]), vrai, `Méthode : on compare au coin de l’équerre.\n\nIci l’angle est ${v < 90 ? "plus fermé" : "plus ouvert"} que l’angle droit : il est ${juste}. Aigu : plus petit qu’un angle droit ; obtus : plus grand.`, seul(v));
}
/** ★1 angle_droit : droit ou pas (sans petit carré). Piège : un angle presque droit. */
function genDroit(): QVf {
  const droit = pile();
  const v = droit ? 90 : un([55, 60, 65, 70, 110, 115, 120, 125]);
  return vf(un(["cet angle est droit.", "l’angle dessiné est un angle droit."]), droit, droit ? "Méthode : on pose le coin de l’équerre sur le sommet.\n\nLes deux côtés collent à l’équerre : l’angle est droit." : `Méthode : on pose le coin de l’équerre sur le sommet.\n\nUn côté ne colle pas : l’angle est ${v < 90 ? "plus fermé, il est aigu" : "plus ouvert, il est obtus"}.`, seul(v));
}
/** ★1 angle_comparer : deux angles ; souvent le plus petit a les plus longs côtés. */
function genComparer(): QVf {
  let a = ouv(), b = ouv();
  while (Math.abs(a - b) < 30) b = ouv();
  const piegeL = pile();
  const [la, lb] = piegeL ? (a < b ? [95, 55] : [55, 95]) : [75, 75];
  const [x, y] = un([["A", "B"], ["B", "A"]]);
  const dx = x === "A" ? a : b, dy = x === "A" ? b : a;
  const grand = un(["plus grand", "plus ouvert"]);
  return vf(`l’angle ${x} est ${grand} que l’angle ${y}.`, dx > dy, `Méthode : on compare l’ouverture, pas la longueur des côtés.\n\nL’angle ${a > b ? "A" : "B"} est le plus ouvert.`, cote([{ deg: a, nom: "A", longueur: la }, { deg: b, nom: "B", longueur: lb }]));
}
/** ★2 angle_comparer : trois angles ; le plus fermé a parfois les plus longs côtés. */
function genTrois(): QVf {
  let d: number[];
  do d = [0, 1, 2].map(ouv); while (d.some((x, i) => d.some((y, j) => i !== j && Math.abs(x - y) < 25)));
  const noms = ["A", "B", "C"];
  const max = d.indexOf(Math.max(...d)), min = d.indexOf(Math.min(...d));
  const vrai = pile();
  const dit = vrai ? noms[max] : un([noms[min], noms[3 - max - min]]);
  return vf(`l’angle le plus ouvert est l’angle ${dit}.`, vrai, `Méthode : on regarde l’ouverture, pas les côtés.\n\nL’angle ${noms[max]} est le plus ouvert, l’angle ${noms[min]} le plus fermé.`, cote(d.map((x, i) => ({ deg: x, nom: noms[i], longueur: i === min ? 95 : 65 }))));
}
/** ★1 angle_reconnaitre : quel point est le sommet ? Piège : un point d'un côté. */
function genSommet(): QVf {
  const [s, g, dr] = melange(["A", "B", "C", "E", "O", "R", "S", "T"]).slice(0, 3);
  const vrai = pile();
  const dit = vrai ? s : un([g, dr]);
  return vf(un([`le sommet de cet angle est le point ${dit}.`, `cet angle a pour sommet le point ${dit}.`]), vrai, `Méthode : le sommet est le point d’où partent les deux côtés.\n\nIci c’est le point ${s} ; ${g} et ${dr} sont sur les côtés.`, seul(un(FRANCS), { vertex: s, left: g, right: dr }));
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("angle", id, micro, d, hint, gen);
export const vfAnglesBank: TutorBankItemV4[] = [
  g("angle_nature", "angle_type", 1, "Compare au coin de ton équerre.", genNature),
  g("angle_droit", "angle_droit", 1, "Pose le coin de l’équerre sur le sommet.", genDroit),
  g("angle_comparer", "angle_comparer", 1, "Regarde l’ouverture, pas la longueur des côtés.", genComparer),
  g("angle_trois", "angle_comparer", 2, "Le plus ouvert, pas celui aux plus longs côtés.", genTrois),
  g("angle_sommet", "angle_reconnaitre", 1, "Le sommet : le point d’où partent les deux côtés.", genSommet),
];
