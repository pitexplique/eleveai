// ⭐ 11/12/2026 — TRIER ET CLASSER CM1 : vrai ou faux courts sur les ensembles (voir vf-outils.ts).
// (Micros masquées en France, lib/tutor-v4/micros-masquees.ts : Belgique et voisins.)
// Les éléments se placent par leurs propriétés (../../tri-donnees.ts). Pièges : un
// élément dans un seul cercle dit « dans les deux », l'intersection oubliée (« seulement »),
// un élément dehors. Correcteur : correcteurs/vf-trier-classer.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type Critere, type Objet, domaine, essayer, figureEnsembles, repartir, sat, tientSurLaFigure } from "../../tri-donnees";
import { type QVf, gabVf, melange, pile, un, vf } from "./vf-outils";

const L = ["A", "B", "C"];
const zoneDe = (x: Objet, cs: Critere[]) => cs.flatMap((k, i) => (sat(x, k) ? [L[i]] : []));
const dire = (z: string[]) => (z.length === 0 ? "n’est dans aucun cercle" : z.length === 1 ? `est seulement dans ${z[0]}` : z.length === 2 ? `est dans ${z[0]} et dans ${z[1]}` : "est dans A, B et C");
/** n ensembles (2 ou 3) nommés A, B, C ; un élément ; une zone dite, juste ou voisine. */
function gen(n: 2 | 3): QVf {
  const { cs, l } = essayer(() => {
    const d = domaine();
    if (d.id === "nombres" || d.criteres.length < n) return null;
    const cs = melange([...d.criteres]).slice(0, n);
    const l = repartir(d, cs, n === 2 ? 6 : 8, 10, 2);
    return l.length >= 5 && tientSurLaFigure(figureEnsembles(l, cs, cs.map((k, i) => `${L[i]} : ${k.label}`))) && { cs, l };
  });
  const x = un(l);
  const z = zoneDe(x, cs);
  const vrai = pile();
  let dit = z;
  if (!vrai) {
    const toutes: string[][] = n === 2 ? [[], ["A"], ["B"], ["A", "B"]] : [[], ["A"], ["B"], ["C"], ["A", "B"], ["A", "C"], ["B", "C"], ["A", "B", "C"]];
    // Une zone voisine : un cercle de plus ou de moins.
    dit = un(toutes.filter((t) => t.join() !== z.join() && Math.abs(t.length - z.length) === 1 && (t.every((a) => z.includes(a)) || z.every((a) => t.includes(a)))));
  }
  return vf(`${x.le} ${dire(dit)}.`, vrai, `Méthode : on regarde dans quels cercles se trouve l’élément ; l’intersection, c’est là où les cercles se croisent.\n\n${x.le[0].toUpperCase() + x.le.slice(1)} ${dire(z)} : ${cs.map((k, i) => `${sat(x, k) ? k.label : k.neg} (${L[i]})`).join(", ")}.`,
    figureEnsembles(l, cs, cs.map((k, i) => `${L[i]} : ${k.label}`)));
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, f: () => QVf) => gabVf("trier_classer", id, micro, d, hint, f);
export const vfTrierClasserBank: TutorBankItemV4[] = [
  g("tri_deux", "tri_ensembles_intersection", 1, "L’intersection : là où les deux cercles se croisent.", () => gen(2)),
  g("tri_trois", "tri_ensembles_intersection", 2, "Regarde dans quels cercles se trouve l’élément.", () => gen(3)),
];
