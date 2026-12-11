// ⭐ 11/12/2026 — Vrai ou faux sur le dessin, notions de calcul du CE2 (suites,
// addition-soustraction, multiplication, division, calcul mental). Voir outils-vf-ce2.ts.
import { FICHES } from "@/lib/canvas/animaux/dessins";
import { ANIMAUX_RANGES, aCompter, cadres, chose, enRangees, FRUITS, gabVf, pick, piege, pile, rint, vf, type Q } from "./outils-vf-ce2";

const VRAIS_FRUITS = FRUITS.filter((f) => !["ours", "bille", "ballon"].includes(f.quoi));
const animal = () => { const a = pick(ANIMAUX_RANGES); return { a, mots: FICHES[a].pluriel }; };

// ─── SUITES ────────────────────────────────────────────────────────────────
/** ★1 Trois paquets qui grandissent de r : combien au suivant ? Piège : +1. */
function genSuiteSuivant(): Q {
  const r = rint(2, 4), a = rint(1, 5), f = chose();
  const juste = a + 3 * r;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [a + 2 * r + 1, juste + 1, juste - 1, juste + r]);
  return vf(`Vrai ou faux : ensuite, il y aura ${dit} ${f.mots}.`, vrai,
    `${a}, ${a + r}, ${a + 2 * r} : on ajoute ${r} à chaque fois. Ensuite : ${a + 2 * r} + ${r} = ${juste}.`,
    aCompter([a, a + r, a + 2 * r].map((n) => ({ quoi: f.quoi, nombre: n })), 3));
}
/** ★1 La suite augmente ou diminue ? */
function genSuiteSens(): Q {
  const r = rint(1, 4), a = rint(1, 5), f = chose();
  const monte = pile();
  const ns = monte ? [a, a + r, a + 2 * r] : [a + 2 * r, a + r, a];
  const dit = pick(["augmente", "diminue"] as const);
  return vf(`Vrai ou faux : le nombre de ${f.mots} ${dit}.`, (dit === "augmente") === monte,
    `On compte : ${ns.join(", ")}. Le nombre ${monte ? "augmente" : "diminue"}.`, aCompter(ns.map((n) => ({ quoi: f.quoi, nombre: n })), 3));
}
/** ★2 La règle : on ajoute (ou retire) r. Piège : r ± 1, le premier nombre. */
function genSuiteRegle(): Q {
  const r = rint(2, 4), a = rint(2, 5), f = chose();
  const monte = pile();
  const ns = monte ? [a, a + r, a + 2 * r] : [a + 2 * r, a + r, a];
  const vrai = pile();
  const dit = vrai ? r : piege(r, [r + 1, r - 1, a]);
  const verbe = monte ? "ajoute" : "retire";
  return vf(`Vrai ou faux : on ${verbe} ${dit} à chaque fois.`, vrai,
    `On compte : ${ns.join(", ")}. On ${verbe} ${r} à chaque fois.`, aCompter(ns.map((n) => ({ quoi: f.quoi, nombre: n })), 3));
}

// ─── ADDITION, SOUSTRACTION ────────────────────────────────────────────────
/** ★1 Deux sortes de fruits : combien en tout ? Pièges : ±1, ±10, une seule sorte. */
function genEnTout(): Q {
  const f1 = pick(VRAIS_FRUITS); const f2 = pick(VRAIS_FRUITS.filter((f) => f.quoi !== f1.quoi));
  const a = rint(4, 15), b = rint(3, 12), juste = a + b;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [juste + 1, juste - 1, juste + 10, a, b]);
  return vf(`Vrai ou faux : en tout, il y a ${dit} fruits.`, vrai, `${a} ${f1.mots} + ${b} ${f2.mots} = ${juste} fruits.`,
    aCompter([{ quoi: f1.quoi, nombre: a, label: f1.mots }, { quoi: f2.quoi, nombre: b, label: f2.mots }], 2));
}
/** ★1 Complément à 20 sur deux cadres de dix. Piège : le nombre de jetons, ±1. */
function genComplement20(): Q {
  const n = rint(11, 18), juste = 20 - n;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [juste + 1, juste - 1, 10 - (n - 10) + 1, n - 10]);
  return vf(`Vrai ou faux : il manque ${dit} jetons pour 20.`, vrai, `Il y a ${n} jetons. ${n} + ${juste} = 20 : il manque ${juste} jetons.`, cadres(n, 2));
}
/** ★2 Comparer deux collections : combien de plus ? Pièges : la somme, ±1. */
function genDePlus(): Q {
  const f = chose(); const [p1, p2] = (() => { const ps = ["Lou", "Téo", "Inès", "Malo", "Jade", "Yanis", "Naïa", "Sacha"]; const x = pick(ps); return [x, pick(ps.filter((y) => y !== x))]; })();
  const a = rint(7, 15), b = rint(2, a - 2), juste = a - b;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [juste + 1, juste - 1, a + b, b]);
  return vf(`Vrai ou faux : ${p1} a ${dit} ${f.mots} de plus.`, vrai, `${p1} : ${a}. ${p2} : ${b}. ${a} − ${b} = ${juste} de plus.`,
    aCompter([{ quoi: f.quoi, nombre: a, label: p1 }, { quoi: f.quoi, nombre: b, label: p2 }], 2));
}

// ─── MULTIPLICATION ────────────────────────────────────────────────────────
function rangees(cMin: number, cMax: number, rMax: number) {
  const c = rint(cMin, cMax), r = rint(2, Math.min(rMax, Math.floor(30 / c)));
  const an = animal();
  return { c, r, ...an, canvas: enRangees(an.a, r * c, c) };
}
/** ★1 « r fois c » : le sens de la multiplication. Piège : r + c, une rangée de plus. */
function genSens(): Q {
  const g = rangees(2, 5, 5);
  const vrai = pile();
  let [x, y] = [g.r, g.c];
  if (!vrai) [x, y] = pick([[g.r + 1, g.c], [g.r, g.c + 1], [g.r - 1 || g.r + 2, g.c]] as const);
  return vf(`Vrai ou faux : il y a ${x} rangées de ${y} ${g.mots}.`, vrai,
    `On compte ${g.r} rangées, et ${g.c} ${g.mots} dans chaque rangée : ${g.r} × ${g.c} = ${g.r * g.c}.`, g.canvas);
}
function genTable(cMin: number, cMax: number) {
  return (): Q => {
    const g = rangees(cMin, cMax, 5), juste = g.r * g.c;
    const vrai = pile();
    const dit = vrai ? juste : piege(juste, [g.r + g.c, juste + g.c, juste - g.c, juste + 1]);
    return vf(`Vrai ou faux : ${g.r} × ${g.c} = ${dit}.`, vrai, `${g.r} rangées de ${g.c} ${g.mots} : ${g.r} × ${g.c} = ${juste}.`, g.canvas);
  };
}

// ─── DIVISION ──────────────────────────────────────────────────────────────
/** ★1 n ÷ k = q en lisant les rangées de k. Pièges : q ± 1, n − k. */
function genDivSens(): Q {
  const k = rint(2, 5), q0 = rint(2, Math.floor(25 / k)), n = k * q0, an = animal();
  const vrai = pile();
  const dit = vrai ? q0 : piege(q0, [q0 + 1, q0 - 1, n - k, k === q0 ? q0 + 2 : k]);
  return vf(`Vrai ou faux : ${n} ÷ ${k} = ${dit}.`, vrai, `${n} ${an.mots} en rangées de ${k} : ${q0} rangées. ${n} ÷ ${k} = ${q0}.`, enRangees(an.a, n, k));
}
/** ★2 Le reste. Piège : ce qui MANQUE à la dernière rangée. */
function genReste(): Q {
  const k = rint(3, 5), q0 = rint(2, 4), r = rint(1, k - 1), n = k * q0 + r, an = animal();
  const vrai = pile();
  const dit = vrai ? r : piege(r, [k - r, r + 1, q0]);
  return vf(`Vrai ou faux : ${n} ÷ ${k}, il reste ${dit}.`, vrai,
    `${q0} rangées pleines de ${k}, soit ${q0 * k}. Il reste ${n} − ${q0 * k} = ${r}.`, enRangees(an.a, n, k));
}

// ─── CALCUL MENTAL ─────────────────────────────────────────────────────────
/** ★1 Le double : deux paquets égaux. Pièges : n + 2, 2n ± 1. */
function genDouble(): Q {
  const n = rint(5, 15), f = chose(), juste = 2 * n;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [n + 2, juste + 1, juste - 1, juste + 10]);
  return vf(`Vrai ou faux : le double de ${n} est ${dit}.`, vrai, `Deux paquets de ${n} : ${n} + ${n} = ${juste}.`,
    aCompter([{ quoi: f.quoi, nombre: n }, { quoi: f.quoi, nombre: n }], 2));
}
/** ★1 Complément à 10 sur un cadre. Piège : le nombre de jetons, ±1. */
function genComplement10(): Q {
  const n = rint(2, 8), juste = 10 - n;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [n, juste + 1, juste - 1]);
  return vf(`Vrai ou faux : il manque ${dit} jetons pour 10.`, vrai, `${n} jetons. ${n} + ${juste} = 10.`, cadres(n, 1));
}
/** ★2 Ajouter 9 : jetons rouges + 9 bleus. Pièges : + 10, + 8. */
function genAjouter9(): Q {
  const n = rint(12, 21), juste = n + 9;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [n + 10, n + 8, juste + 10]);
  return vf(`Vrai ou faux : ${n} + 9 = ${dit}.`, vrai, `Ajouter 9, c'est ajouter 10 puis enlever 1 : ${n} + 10 − 1 = ${juste}.`, cadres(n, Math.ceil(juste / 10), 9));
}

export const vfSuites = [
  gabVf("ce2_suite_continuer_tpl_vf_suivant", "suite_nombre", "ce2_suite_continuer", 1, "Compte chaque paquet. De combien ça grandit ?", genSuiteSuivant),
  gabVf("ce2_suite_croissante_decroissante_tpl_vf_sens", "suite_nombre", "ce2_suite_croissante_decroissante", 1, "Compte les paquets, de gauche à droite.", genSuiteSens),
  gabVf("ce2_suite_regle_tpl_vf_regle", "suite_nombre", "ce2_suite_regle", 2, "Calcule l'écart entre deux paquets.", genSuiteRegle),
];
export const vfAdditionSoustraction = [
  gabVf("ce2_addition_posee_tpl_vf_en_tout", "addition_soustraction", "ce2_addition_posee", 1, "Compte les deux sortes, puis ajoute.", genEnTout),
  gabVf("ce2_add_sous_complement_tpl_vf_vingt", "addition_soustraction", "ce2_add_sous_complement", 1, "Compte les cases vides.", genComplement20),
  gabVf("ce2_soustraction_posee_tpl_vf_de_plus", "addition_soustraction", "ce2_soustraction_posee", 2, "De plus : on calcule l'écart (−).", genDePlus),
];
export const vfMultiplication = [
  gabVf("ce2_multiplication_sens_tpl_vf_rangees", "multiplication", "ce2_multiplication_sens", 1, "Compte les rangées, puis une rangée.", genSens),
  gabVf("ce2_tables_2_3_4_5_10_tpl_vf_rangees", "multiplication", "ce2_tables_2_3_4_5_10", 1, "Rangées × animaux par rangée.", genTable(2, 5)),
  gabVf("ce2_tables_6_7_8_9_tpl_vf_rangees", "multiplication", "ce2_tables_6_7_8_9", 2, "Rangées × animaux par rangée.", genTable(6, 9)),
];
export const vfDivision = [
  gabVf("ce2_division_sens_tpl_vf_rangees", "division", "ce2_division_sens", 1, "Compte les rangées.", genDivSens),
  gabVf("ce2_division_reste_tpl_vf_reste", "division", "ce2_division_reste", 2, "Le reste : les animaux de la rangée pas finie.", genReste),
];
export const vfCalculMental = [
  gabVf("ce2_calcul_doubles_moities_tpl_vf_double", "calcul_mental", "ce2_calcul_doubles_moities", 1, "Le double : deux fois le même nombre.", genDouble),
  gabVf("ce2_calcul_complements_tpl_vf_dix", "calcul_mental", "ce2_calcul_complements", 1, "Compte les cases vides.", genComplement10),
  gabVf("ce2_calcul_ajouter_9_19_tpl_vf_neuf", "calcul_mental", "ce2_calcul_ajouter_9_19", 2, "+ 9, c'est + 10 − 1.", genAjouter9),
];
