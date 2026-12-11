// ⭐ 11/12/2026 — GRAPHIQUES CM1 : vrai ou faux courts sur le graphique (voir vf-outils.ts).
// Les valeurs ne sont JAMAIS écrites : elles se lisent sur l'axe gradué.
// Pièges : la graduation voisine, la barre d'à côté, l'écart confondu avec la somme,
// une courbe qui descend lue comme montante. Correcteur : correcteurs/vf-graphiques.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, melange, pile, piege, un, vf } from "./vf-outils";

type Ctx = { titre: string; labels: string[]; unite: string; axe: string };
const CTX: Ctx[] = [
  { titre: "Sports préférés", labels: ["Foot", "Danse", "Judo", "Basket"], unite: "élèves", axe: "élèves" },
  { titre: "Livres empruntés", labels: ["Romans", "BD", "Contes", "Albums"], unite: "livres", axe: "livres" },
  { titre: "Oiseaux du parc", labels: ["Merles", "Moineaux", "Pigeons", "Mésanges"], unite: "oiseaux", axe: "oiseaux" },
  { titre: "Fruits préférés", labels: ["Pommes", "Mangues", "Fraises", "Kiwis"], unite: "élèves", axe: "élèves" },
  { titre: "Instruments choisis", labels: ["Piano", "Guitare", "Flûte", "Tambour"], unite: "élèves", axe: "élèves" },
];
const de = (u: string) => (/^[aeiouéè]/.test(u) ? `d’${u}` : `de ${u}`);
/** Des barres de valeurs paires distinctes, axe de 2 en 2, rien d'écrit. */
function barres() {
  const x = un(CTX);
  const s = new Set<number>();
  while (s.size < 4) s.add(2 * hasard(1, 9));
  const v = melange([...s]);
  const canvas = { kind: "stat_graph", graphType: "barres", title: x.titre, data: x.labels.map((label, i) => ({ label, value: v[i] })), display: { showLabels: true, showValues: false, showAxis: true, step: 2, axeY: x.axe } };
  return { x, v, canvas };
}
/** ★1 graphique_lire : la hauteur d'une barre. Pièges : la graduation voisine, une autre barre. */
function genLire(): QVf {
  const { x, v, canvas } = barres();
  const i = hasard(0, 3);
  const vrai = pile();
  const dit = vrai ? v[i] : piege(v[i], [v[i] + 2, v[i] - 2, ...v], (z) => z > 0);
  return vf(un([`la barre ${x.labels[i]} monte à ${dit}.`, `${dit} ${x.unite} pour ${x.labels[i]}.`]), vrai, `Méthode : on suit le haut de la barre jusqu’à l’axe gradué (de 2 en 2).\n\nLa barre ${x.labels[i]} monte à ${v[i]}.`, canvas);
}
/** ★1 graphique_interpreter : deux barres comparées. */
function genComparer(): QVf {
  const { x, v, canvas } = barres();
  const [i, j] = melange([0, 1, 2, 3]).slice(0, 2);
  return vf(`${x.labels[i]} a plus ${de(x.unite)} que ${x.labels[j]}.`, v[i] > v[j], `Méthode : la barre la plus haute a le plus de ${x.unite}.\n\n${x.labels[i]} : ${v[i]} ; ${x.labels[j]} : ${v[j]}.`, canvas);
}
/** ★2 graphique_interpreter : l'écart entre deux barres. Pièges : la somme, ± 2. */
function genEcart(): QVf {
  const { x, v, canvas } = barres();
  const [i, j] = melange([0, 1, 2, 3]).slice(0, 2);
  const [a, b] = v[i] > v[j] ? [i, j] : [j, i];
  const e = v[a] - v[b];
  const vrai = pile();
  const dit = vrai ? e : piege(e, [v[a] + v[b], e + 2, e - 2], (z) => z > 0);
  return vf(`${x.labels[a]} : ${dit} ${x.unite} de plus que ${x.labels[b]}.`, vrai, `Méthode : on lit les deux barres, puis on soustrait.\n\nCalcul : ${v[a]} − ${v[b]} = ${e}.`, canvas);
}
const MOIS = ["Janv.", "Févr.", "Mars", "Avril", "Mai", "Juin"];
const MOIS_LONG: Record<string, string> = { "Janv.": "janvier", "Févr.": "février", Mars: "mars", Avril: "avril", Mai: "mai", Juin: "juin" };
const COURBES = [
  { titre: "Taille de la plante (cm)", axe: "cm" },
  { titre: "Température à midi (°C)", axe: "°C" },
  { titre: "Poids du chiot (kg)", axe: "kg" },
];
/** ★1 graphique_interpreter : la courbe monte ou descend entre deux mois. Piège : le sens lu à l'envers. */
function genCourbe(): QVf {
  const c = un(COURBES);
  const v: number[] = [2 * hasard(3, 6)];
  // Des valeurs paires (axe de 2 en 2) qui changent à chaque mois.
  for (let k = 1; k < 6; k++) { let w = v[k - 1]; while (w === v[k - 1]) w = Math.max(2, Math.min(20, v[k - 1] + 2 * un([-2, -1, 1, 2]))); v.push(w); }
  const k = hasard(0, 4);
  const mot = pile() ? "augmente" : "baisse";
  const vrai = mot === "augmente" ? v[k + 1] > v[k] : v[k + 1] < v[k];
  return vf(`de ${MOIS_LONG[MOIS[k]]} à ${MOIS_LONG[MOIS[k + 1]]}, la courbe ${mot === "augmente" ? "monte" : "descend"}.`, vrai, `Méthode : on regarde si le point de ${MOIS_LONG[MOIS[k + 1]]} est plus haut ou plus bas que celui de ${MOIS_LONG[MOIS[k]]}.\n\n${v[k]} puis ${v[k + 1]} : la courbe ${v[k + 1] > v[k] ? "monte" : "descend"}.`,
    { kind: "stat_graph", graphType: "courbe", title: c.titre, data: MOIS.map((label, i) => ({ label, value: v[i] })), display: { showLabels: true, showValues: false, showAxis: true, step: 2, axeY: c.axe } });
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("graphique", id, micro, d, hint, gen);
export const vfGraphiquesBank: TutorBankItemV4[] = [
  g("graphique_lire", "graphique_lire", 1, "Suis le haut de la barre jusqu’à l’axe.", genLire),
  g("graphique_comparer", "graphique_interpreter", 1, "Compare la hauteur des deux barres.", genComparer),
  g("graphique_ecart", "graphique_interpreter", 2, "Lis les deux barres, puis soustrais.", genEcart),
  g("graphique_courbe", "graphique_interpreter", 1, "Le point d’après est-il plus haut ou plus bas ?", genCourbe),
];
