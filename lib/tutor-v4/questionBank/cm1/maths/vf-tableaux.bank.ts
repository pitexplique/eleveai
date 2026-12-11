// ⭐ 11/12/2026 — TABLEAUX CM1 : vrai ou faux courts sur le tableau (voir vf-outils.ts).
// Pièges : la case de la ligne (ou colonne) d'à côté, la dernière ligne prise pour
// la plus grande, un total à ± 1 ou ± 10, l'écart confondu avec la somme. Le total
// et l'écart demandés ne sont jamais écrits. Correcteur : correcteurs/vf-tableaux.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, melange, pile, piege, un, vf } from "./vf-outils";

const tab = (title: string, headers: string[], rows: { label: string; values: number[] }[]) => ({ kind: "tableau_donnees", title, headers, rows, display: { compact: true, striped: true } });
/** n nombres distincts entre a et b. */
function distincts(n: number, a: number, b: number): number[] {
  const s = new Set<number>();
  while (s.size < n) s.add(hasard(a, b));
  return melange([...s]);
}
type Ctx = { titre: string; entete: string; lignes: string[]; unite: string };
const CTX: Ctx[] = [
  { titre: "Visiteurs du musée", entete: "Visiteurs", lignes: ["Lundi", "Mardi", "Mercredi", "Jeudi"], unite: "visiteurs" },
  { titre: "Livres empruntés", entete: "Livres", lignes: ["Lundi", "Mardi", "Jeudi", "Vendredi"], unite: "livres" },
  { titre: "Repas servis à la cantine", entete: "Repas", lignes: ["Lundi", "Mardi", "Jeudi", "Vendredi"], unite: "repas" },
  { titre: "Colis livrés par la factrice", entete: "Colis", lignes: ["Lundi", "Mardi", "Mercredi", "Jeudi"], unite: "colis" },
  { titre: "Oiseaux comptés par l’ornithologue", entete: "Oiseaux", lignes: ["Lundi", "Mardi", "Mercredi", "Jeudi"], unite: "oiseaux" },
];
const SPORTS = [["judo", "danse", "foot"], ["basket", "natation", "tennis"], ["rugby", "escalade", "handball"]];
const du = (s: string) => (/^[aeiouéh]/.test(s) ? `de l’${s}` : s === "danse" || s === "natation" || s === "escalade" ? `de la ${s}` : `du ${s}`);

/** ★1 tableau_lire : le tableau à double entrée. Pièges : la case voisine en ligne ou en colonne. */
function genCroise(): QVf {
  const sp = un(SPORTS);
  const v = distincts(6, 3, 19);
  const rows = [{ label: "Filles", values: v.slice(0, 3) }, { label: "Garçons", values: v.slice(3) }];
  const r = hasard(0, 1), c = hasard(0, 2);
  const vrai = pile();
  const dit = vrai ? v[3 * r + c] : piege(v[3 * r + c], [v[3 * (1 - r) + c], v[3 * r + (c + 1) % 3], v[3 * r + (c + 2) % 3]]);
  return vf(`${dit} ${r ? "garçons" : "filles"} font ${du(sp[c])}.`, vrai, `Méthode : on prend la ligne ${rows[r].label} et la colonne ${sp[c]} ; on lit la case où elles se croisent.\n\nOn lit ${v[3 * r + c]}.`, tab("Sports choisis au club", sp.map((s) => s[0].toUpperCase() + s.slice(1)), rows));
}
/** ★1 tableau_interpreter : le jour le plus fort. Piège : la dernière ligne, le plus petit. */
function genMax(): QVf {
  const x = un(CTX);
  const v = distincts(4, 12, 48);
  const i = v.indexOf(Math.max(...v));
  const vrai = pile();
  const k = vrai ? i : un([0, 1, 2, 3].filter((j) => j !== i));
  return vf(`${x.lignes[k].toLowerCase()}, il y a eu le plus ${/^[aeiouéè]/.test(x.unite) ? "d’" : "de "}${x.unite}.`, vrai, `Méthode : on cherche le plus grand nombre du tableau.\n\nC’est ${v[i]}, le ${x.lignes[i].toLowerCase()}.`, tab(x.titre, [x.entete], x.lignes.map((label, j) => ({ label, values: [v[j]] }))));
}
/** ★1 tableau_completer : le total (non écrit). Pièges : ± 1, ± 10. */
function genTotal(): QVf {
  const x = un(CTX);
  const v = distincts(4, 4, 25);
  const T = v.reduce((a, b) => a + b, 0);
  const vrai = pile();
  const dit = vrai ? T : piege(T, [T + 1, T - 1, T + 10, T - 10]);
  return vf(un([`en tout, il y a ${dit} ${x.unite}.`, `sur les quatre jours : ${dit} ${x.unite}.`]), vrai, `Méthode : on additionne toutes les cases.\n\nCalcul : ${v.join(" + ")} = ${T}.`, tab(x.titre, [x.entete], x.lignes.map((label, j) => ({ label, values: [v[j]] }))));
}
/** ★2 tableau_interpreter : l'écart entre deux jours. Pièges : la somme, ± 1. */
function genEcart(): QVf {
  const x = un(CTX);
  const v = distincts(4, 8, 40);
  const [i, j] = melange([0, 1, 2, 3]).slice(0, 2);
  const [a, b] = v[i] > v[j] ? [i, j] : [j, i];
  const e = v[a] - v[b];
  const vrai = pile();
  const dit = vrai ? e : piege(e, [v[a] + v[b], e + 1, e - 1], (z) => z > 0);
  return vf(`${x.lignes[a].toLowerCase()} : ${dit} ${x.unite} de plus que ${x.lignes[b].toLowerCase()}.`, vrai, `Méthode : « de plus que », c’est l’écart : on soustrait.\n\nCalcul : ${v[a]} − ${v[b]} = ${e}.`, tab(x.titre, [x.entete], x.lignes.map((label, k) => ({ label, values: [v[k]] }))));
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("tableau", id, micro, d, hint, gen);
export const vfTableauxBank: TutorBankItemV4[] = [
  g("tableau_croise", "tableau_lire", 1, "Suis la ligne et la colonne jusqu’à leur croisement.", genCroise),
  g("tableau_max", "tableau_interpreter", 1, "Cherche le plus grand nombre du tableau.", genMax),
  g("tableau_total", "tableau_completer", 1, "Additionne toutes les cases.", genTotal),
  g("tableau_ecart", "tableau_interpreter", 2, "« De plus que » : on soustrait.", genEcart),
];
