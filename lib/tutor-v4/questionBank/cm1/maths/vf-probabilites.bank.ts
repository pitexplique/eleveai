// ⭐ 11/12/2026 — PROBABILITÉS CM1 : vrai ou faux courts sur le sac ou la roue (voir vf-outils.ts).
// Pièges : « possible » pris pour « certain », une couleur absente dite possible,
// la couleur nommée en premier prise pour la plus probable, compter les cases de la
// roue sans regarder leur taille. Correcteur : correcteurs/vf-probabilites.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, melange, pile, un, vf } from "./vf-outils";

const COUL = ["rouge", "bleu", "vert", "jaune"] as const;
type C = (typeof COUL)[number];
const FEM: Record<C, string> = { rouge: "rouge", bleu: "bleue", vert: "verte", jaune: "jaune" };
const HEX: Record<C, string> = { rouge: "#ef4444", bleu: "#3b82f6", vert: "#22c55e", jaune: "#eab308" };
const sac = (ns: [C, number][]) => ({ kind: "probabilites", variant: "billes", billes: { elements: melange(ns.flatMap(([c, n]) => Array.from({ length: n }, () => ({ couleur: c })))) } });
/** k couleurs, des nombres de billes DISTINCTS de 1 à 6. */
function contenu(k: number): [C, number][] {
  const cs = melange([...COUL]).slice(0, k), ns = melange([1, 2, 3, 4, 5, 6]).slice(0, k);
  return cs.map((c, i) => [c, ns[i]]);
}
const s = (n: number) => (n > 1 ? "s" : "");

/** ★1 probabilite_vocabulaire : impossible ou certain. Pièges : une couleur présente dite impossible ; « possible » pris pour « certain ». */
function genVocabulaire(): QVf {
  const vrai = pile();
  const mot = un(["impossible", "certain"] as const);
  let ct: [C, number][], c: C;
  if (mot === "impossible") { ct = contenu(hasard(2, 3)); c = vrai ? un(COUL.filter((x) => !ct.some(([y]) => y === x))) : un(ct)[0]; }
  else { const seule = un(COUL); ct = vrai ? [[seule, hasard(3, 7)]] : contenu(2); c = vrai ? seule : un(ct)[0]; }
  const n = ct.find(([x]) => x === c)?.[1] ?? 0, N = ct.reduce((a, [, x]) => a + x, 0);
  return vf(`tirer une bille ${FEM[c]} est ${mot}.`, vrai, `Méthode : impossible, ça ne peut pas arriver ; certain, ça arrive à coup sûr.\n\nIl y a ${n} bille${s(n)} ${FEM[c]}${s(n)} sur ${N}.`, sac(ct));
}
/** ★1 probabilite_comparer : quelle couleur a le plus de chances ? On compte les billes. */
function genComparer(): QVf {
  const ct = contenu(hasard(2, 3));
  const [a, b] = melange([...ct]).slice(0, 2);
  return vf(`le ${a[0]} a plus de chances que le ${b[0]}.`, a[1] > b[1], `Méthode : la couleur qui a le plus de billes a le plus de chances.\n\n${a[1]} bille${s(a[1])} ${FEM[a[0]]}${s(a[1])} contre ${b[1]} ${FEM[b[0]]}${s(b[1])}.`, sac(ct));
}
/** ★1 probabilite_roue_de_sac : une grande part d'une couleur, deux ou trois petites de l'autre.
 *  Piège : compter les cases sans regarder leur taille (la grande part gagne toujours). */
function genRoue(): QVf {
  const [a, b] = melange([...COUL]).slice(0, 2);
  const nb = hasard(2, 3), pa = nb + hasard(1, 2);
  const segs = melange([{ c: a, poids: pa }, ...Array.from({ length: nb }, () => ({ c: b, poids: 1 }))]);
  const x = pile() ? a : b;
  return vf(`la flèche tombe plus souvent sur le ${x}.`, x === a, `Méthode : on regarde la place que prend chaque couleur sur la roue, pas le nombre de cases.

Le ${a} n’a qu’une case, mais elle prend plus de la moitié de la roue ; les ${nb} cases du ${b} sont petites.`,
    { kind: "probabilites", variant: "roue", roue: { segments: segs.map((g) => ({ label: "", poids: g.poids, couleur: HEX[g.c] })) } });
}
/** ★2 probabilite_hasard : autant de chances ? Piège : deux couleurs à effectifs voisins. */
function genAutant(): QVf {
  const [a, b, c] = melange([...COUL]).slice(0, 3);
  const n = hasard(2, 5), egal = pile();
  const ct: [C, number][] = [[a, n], [b, egal ? n : n + un([-1, 1])], [c, hasard(1, 6)]];
  return vf(`le ${a} et le ${b} ont autant de chances.`, egal, `Méthode : autant de billes, autant de chances.\n\n${ct[0][1]} bille${s(ct[0][1])} ${FEM[a]}${s(ct[0][1])} et ${ct[1][1]} ${FEM[b]}${s(ct[1][1])}.`, sac(ct));
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("probabilite", id, micro, d, hint, gen);
export const vfProbabilitesBank: TutorBankItemV4[] = [
  g("proba_vocabulaire", "probabilite_vocabulaire", 1, "Regarde s’il y a des billes de cette couleur.", genVocabulaire),
  g("proba_comparer", "probabilite_comparer", 1, "Compte les billes de chaque couleur.", genComparer),
  g("proba_roue", "probabilite_roue_de_sac", 1, "Regarde la place de chaque couleur, pas le nombre de cases.", genRoue),
  g("proba_autant", "probabilite_hasard", 2, "Autant de billes, autant de chances.", genAutant),
];
