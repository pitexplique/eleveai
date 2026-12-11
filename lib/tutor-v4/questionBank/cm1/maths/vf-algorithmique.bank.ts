// ⭐ 11/12/2026 — ALGORITHMIQUE CM1 : vrai ou faux courts sur les blocs (voir vf-outils.ts).
// Le programme est dans les blocs (comme 6e/maths/algorithmique.bank.ts), la phrase
// fait 9 mots au plus. Pièges : un bloc oublié dans la somme, le bloc « répéter »
// oublié (le corps compté une fois), droite et gauche inversées, le programme lu
// de bas en haut. La distance totale n'est jamais écrite. Correcteur : correcteurs/vf-algorithmique.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, melange, pile, piege, un, vf } from "./vf-outils";

type B = { type: string; text?: string; value?: string | number; times?: number; children?: B[] };
const cases = (n: number) => `${n} case${n > 1 ? "s" : ""}`;
const AV = (n: number): B => ({ type: "move", value: cases(n) });
const TD: B = { type: "turn", text: "tourner à droite" }, TG: B = { type: "turn", text: "tourner à gauche" };
const prog = (blocks: B[], depart = "quand le drapeau vert est cliqué") => ({ kind: "scratch", title: "Le programme du robot", blocks: [{ type: "event", text: depart }, ...blocks], display: { showSprite: true, compact: true } });

/** ★1 algo_programme : 2 ou 3 blocs « avancer » (et des virages) ; la distance en tout. Pièges : un bloc oublié, ± 1. */
function genSomme(): QVf {
  const ns = Array.from({ length: hasard(2, 3) }, () => hasard(1, 5));
  const bl: B[] = [];
  ns.forEach((n, i) => { bl.push(AV(n)); if (i < ns.length - 1 && pile()) bl.push(un([TD, TG])); });
  const T = ns.reduce((a, b) => a + b, 0);
  const vrai = pile();
  const dit = vrai ? T : piege(T, [T - ns[ns.length - 1], T - ns[0], T + 1, T - 1], (x) => x > 0);
  return vf(un([`le robot avance de ${cases(dit)} en tout.`, `en tout, le robot avance de ${cases(dit)}.`]), vrai, `Méthode : on additionne tous les blocs « avancer » ; tourner n’avance pas.\n\nCalcul : ${ns.join(" + ")} = ${T} cases.`, prog(bl));
}
/** ★1 algo_repetition : répéter k fois « avancer de n ». Piège : le « répéter » oublié. */
function genRepeter(): QVf {
  const k = hasard(2, 5), n = hasard(1, 4);
  const corps = pile() ? [AV(n), un([TD, TG])] : [AV(n)];
  const T = k * n;
  const vrai = pile();
  const dit = vrai ? T : piege(T, [n, n + k, T + n, T - n], (x) => x > 0);
  return vf(un([`le robot avance de ${cases(dit)} en tout.`, `en tout, le robot avance de ${cases(dit)}.`]), vrai, `Méthode : ce qui est dans « répéter » se fait plusieurs fois.\n\nCalcul : ${k} × ${n} = ${T} cases.`, prog([{ type: "repeat", times: k, children: corps }]));
}
const DIRS = ["le haut", "la droite", "le bas", "la gauche"];
/** ★2 algo_deplacement : vers où regarde le robot à la fin ? Pièges : droite et gauche inversées, un virage oublié. */
function genRegard(): QVf {
  const tours = Array.from({ length: hasard(1, 3) }, () => un([1, -1]));
  const bl: B[] = [];
  tours.forEach((t) => { bl.push(AV(hasard(1, 4))); bl.push(t > 0 ? TD : TG); });
  const fin = (((tours.reduce((a, b) => a + b, 0)) % 4) + 4) % 4;
  const inv = (((-tours.reduce((a, b) => a + b, 0)) % 4) + 4) % 4;
  const oubli = (((tours.slice(0, -1).reduce((a, b) => a + b, 0)) % 4) + 4) % 4;
  const vrai = pile();
  const dit = vrai ? fin : piege(fin, [inv, oubli, (fin + 2) % 4]);
  return vf(`à la fin, le robot regarde vers ${DIRS[dit]}.`, vrai, `Méthode : on suit les virages un par un ; « à droite », c’est la droite du robot.\n\nIl regarde vers ${DIRS[fin]}.`, prog(bl, "départ : le robot regarde vers le haut"));
}
const MOTS = ["Bonjour !", "Hop !", "Me voilà !", "Bravo !", "C’est parti !"];
/** ★1 algo_instruction : l'ordre des blocs. Piège : lire de bas en haut. */
function genOrdre(): QVf {
  const m = un(MOTS);
  const dire: B = { type: "say", text: `« ${m} »` };
  const bl = melange([dire, AV(hasard(2, 5)), un([TD, TG])]);
  const iD = bl.indexOf(dire), iA = bl.findIndex((b) => b.type === "move");
  const avant = pile();
  return vf(`le robot dit « ${m} » ${avant ? "avant" : "après"} d’avancer.`, avant ? iD < iA : iD > iA, `Méthode : les blocs s’exécutent dans l’ordre, de haut en bas.\n\nLe bloc « dire » est ${iD < iA ? "au-dessus" : "au-dessous"} du bloc « avancer » : il parle ${iD < iA ? "avant" : "après"}.`, prog(bl));
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("algorithmique", id, micro, d, hint, gen);
export const vfAlgorithmiqueBank: TutorBankItemV4[] = [
  g("algo_somme", "algo_programme", 1, "Additionne tous les blocs « avancer ».", genSomme),
  g("algo_repeter", "algo_repetition", 1, "Ce qui est dans « répéter » se fait plusieurs fois.", genRepeter),
  g("algo_regard", "algo_deplacement", 2, "Suis les virages un par un, à la place du robot.", genRegard),
  g("algo_ordre", "algo_instruction", 1, "Les blocs se lisent de haut en bas.", genOrdre),
];
