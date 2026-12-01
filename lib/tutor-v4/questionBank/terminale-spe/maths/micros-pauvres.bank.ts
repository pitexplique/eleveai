// GABARITS POUR LES 8 MICROS TROP PAUVRES DE TERMINALE SPÉ (01/12/2026).
// Mesuré par `scripts/verifier-robustesse-coach-tle.ts` : tvi_unicite, tvi_rediger, ln_definition,
// ln_limite, ln_defi, python_simulation_proba, python_defi et equadiff_reconnaitre n'avaient que
// 10 ou 11 énoncés distincts (surtout des items figés) : l'élève revoyait vite les mêmes.
// Chaque gabarit tire ses nombres ; tous les cas limites (racine entière, valeur égale à une
// borne, seuil atteint pile) sont écartés au tirage. Correcteurs : correcteurs/micros-pauvres.ts.

import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { court, entre, expl, fabrique, fr, nL, pgcd, qcm, un } from "../../lycee-commun";
import { aff, poly } from "./courbes-commun";

const tvi = fabrique("terminale-spe", "continuite_tvi", "tle_r_");
const ln = fabrique("terminale-spe", "fonction_logarithme", "tle_r_");
const algo = fabrique("terminale-spe", "algorithmique_python", "tle_r_");
const eqd = fabrique("terminale-spe", "equation_differentielle", "tle_r_");

/* ───────────────── écritures ───────────────── */

const I = (a: number | string, b: number | string) => `[${a}\\,;${b}]`;
const nonNulEntre = (a: number, b: number) => {
  for (;;) {
    const v = entre(a, b);
    if (v !== 0) return v;
  }
};
const signe = () => (Math.random() < 0.5 ? 1 : -1);
const frac = (p: number, q: number) => {
  const g = pgcd(p, q);
  const [a, b] = [p / g, q / g];
  return b === 1 ? `${a}` : `\\dfrac{${a}}{${b}}`;
};
const NB_SOL = ["aucune solution", "exactement une solution", "exactement deux solutions", "exactement trois solutions"];
const PRENOMS = ["Léa", "Nathan", "Inès", "Hugo", "Maëlle", "Yanis", "Chloé", "Rayan", "Lina", "Tom"];
const py = (lignes: string[]) => "```python\n" + lignes.join("\n") + "\n```";

/** x³ + px + c avec p > 0 : strictement croissante, une seule racine, jamais entière ni au dixième près. */
function cubique() {
  for (;;) {
    const p = entre(1, 6);
    const c = nonNulEntre(-9, 9);
    const f = (x: number) => x ** 3 + p * x + c;
    let lo = -10, hi = 10;
    for (let k = 0; k < 200; k++) {
      const m = (lo + hi) / 2;
      if (f(m) < 0) lo = m;
      else hi = m;
    }
    const r = (lo + hi) / 2;
    // Loin d'un entier et d'un dixième : l'encadrement est sans ambiguïté.
    if (Math.abs(r * 10 - Math.round(r * 10)) < 1e-3) continue;
    return { p, c, r, f, ecrit: poly([1, "x^{3}"], [p, "x"], [c, ""]) };
  }
}

/* ═══════════ tvi_unicite ═══════════ */

const U1 = tvi("tvi_unicite", 1, 2, "Continue et strictement monotone : f prend chaque valeur entre f(a) et f(b) une seule fois, et aucune autre.", () => {
  const croit = Math.random() < 0.5;
  const a = entre(-5, 2);
  const b = a + entre(2, 6);
  const bas = entre(-9, -1);
  const haut = entre(1, 9);
  const [fa, fb] = croit ? [bas, haut] : [haut, bas];
  const dedans = Math.random() < 0.6;
  const k = dedans ? entre(bas + 1, haut - 1) : un([bas - entre(1, 5), haut + entre(1, 5)]);
  const sens = croit ? "croissante" : "décroissante";
  const text = `La fonction $f$ est continue et strictement ${sens} sur $${I(a, b)}$, avec $f(${a}) = ${fa}$ et $f(${b}) = ${fb}$. Combien de solutions l'équation $f(x) = ${k}$ admet-elle sur $${I(a, b)}$ ?`;
  const juste = dedans ? NB_SOL[1] : NB_SOL[0];
  return qcm(text, juste, NB_SOL, expl(
    "Si $f$ est continue et strictement monotone sur $[a\\,;b]$, elle prend une fois et une seule chaque valeur comprise entre $f(a)$ et $f(b)$, et aucune autre.",
    `On regarde si $${k}$ est compris entre $${bas}$ et $${haut}$.`,
    dedans ? `$${bas} < ${k} < ${haut}$ : la valeur est atteinte, et une seule fois car $f$ est strictement ${sens}.` : `$${k}$ n'est pas compris entre $${bas}$ et $${haut}$ : sur $${I(a, b)}$, $f$ ne prend que des valeurs entre $${bas}$ et $${haut}$.`,
    `L'équation admet ${juste}.`,
  ));
});

const U2 = tvi("tvi_unicite", 2, 3, "Étudie le signe de f'(x), puis les limites en -∞ et +∞.", () => {
  const { p, ecrit } = cubique();
  const k = un([0, 0, entre(-9, 9)]);
  const text = `${un(["Soit", "On considère"])} la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${ecrit}$. Combien de solutions l'équation $f(x) = ${k}$ admet-elle sur $\\mathbb{R}$ ?`;
  return qcm(text, NB_SOL[1], NB_SOL, expl(
    "Corollaire du TVI : une fonction continue et strictement monotone sur un intervalle prend une seule fois chaque valeur de son image.",
    "On étudie le signe de $f'$, puis les limites aux bornes.",
    `$f'(x) = 3x^{2} + ${p} > 0$, donc $f$ est strictement croissante sur $\\mathbb{R}$. Ses limites sont $-\\infty$ en $-\\infty$ et $+\\infty$ en $+\\infty$, donc $${k}$ est atteint.`,
    `L'équation admet ${NB_SOL[1]}.`,
  ));
});

const U3 = tvi("tvi_unicite", 3, 4, "Compte les solutions sur chaque intervalle où f est strictement monotone.", () => {
  for (;;) {
    const a = entre(-6, -2);
    const b = entre(-1, 2);
    const c = entre(3, 7);
    const montee = Math.random() < 0.5;
    // montee : croît jusqu'au maximum M en b ; sinon décroît jusqu'au minimum m en b.
    const ext = montee ? entre(3, 9) : entre(-9, -3);
    const u = montee ? entre(-9, ext - 1) : entre(ext + 1, 9);
    const w = montee ? entre(-9, ext - 1) : entre(ext + 1, 9);
    const k = entre(-10, 10);
    if (k === u || k === w || k === ext) continue;
    const n = montee ? Number(u < k && k < ext) + Number(w < k && k < ext) : Number(ext < k && k < u) + Number(ext < k && k < w);
    const s1 = montee ? "croissante" : "décroissante";
    const s2 = montee ? "décroissante" : "croissante";
    const text = `La fonction $f$ est continue sur $${I(a, c)}$, strictement ${s1} sur $${I(a, b)}$ et strictement ${s2} sur $${I(b, c)}$. On a $f(${a}) = ${u}$, $f(${b}) = ${ext}$ et $f(${c}) = ${w}$. Combien de solutions l'équation $f(x) = ${k}$ admet-elle sur $${I(a, c)}$ ?`;
    const juste = NB_SOL[n];
    const sur = (x: number, y: number) => (Math.min(x, y) < k && k < Math.max(x, y) ? "une solution" : "aucune solution");
    return qcm(text, juste, NB_SOL, expl(
      "Sur un intervalle où $f$ est continue et strictement monotone, chaque valeur entre les images des bornes est atteinte une seule fois.",
      "On découpe $[a\\,;c]$ en deux intervalles de stricte monotonie et on compte sur chacun.",
      `Sur $${I(a, b)}$, $f$ va de $${u}$ à $${ext}$ : ${sur(u, ext)}. Sur $${I(b, c)}$, $f$ va de $${ext}$ à $${w}$ : ${sur(ext, w)}.`,
      `L'équation admet ${juste}.`,
    ));
  }
});

const U4 = tvi("tvi_unicite", 4, 5, "Calcule f aux entiers voisins et cherche le changement de signe.", () => {
  for (;;) {
    const a = entre(1, 4);
    const b = entre(2, 12);
    const f = (x: number) => Math.exp(x) + a * x - b;
    let lo = -10, hi = 10;
    for (let i = 0; i < 200; i++) {
      const m = (lo + hi) / 2;
      if (f(m) < 0) lo = m;
      else hi = m;
    }
    const r = (lo + hi) / 2;
    const n = Math.floor(r);
    if (Math.abs(f(n)) < 0.01 || Math.abs(f(n + 1)) < 0.01) continue;
    const d = un([-2, -1, 0]);
    const choix = [0, 1, 2, 3].map((j) => `$${I(n + d + j, n + d + j + 1)}$`);
    const juste = `$${I(n, n + 1)}$`;
    const ecrit = poly([1, "\\mathrm{e}^{x}"], [a, "x"], [-b, ""]);
    const text = `Soit $f(x) = ${ecrit}$ sur $\\mathbb{R}$. On admet que $f$ est strictement croissante et que l'équation $f(x) = 0$ admet une unique solution $\\alpha$. Dans quel intervalle se trouve $\\alpha$ ?`;
    return qcm(text, juste, choix, expl(
      "Si $f$ est continue et strictement croissante, $\\alpha$ est entre deux réels où $f$ change de signe.",
      "On calcule $f$ aux entiers voisins.",
      `$f(${n}) \\approx ${nL(Math.round(f(n) * 100) / 100)} < 0$ et $f(${n + 1}) \\approx ${nL(Math.round(f(n + 1) * 100) / 100)} > 0$.`,
      `$\\alpha \\in ${I(n, n + 1)}$.`,
    ));
  }
});

/* ═══════════ tvi_rediger ═══════════ */

const R1 = tvi("tvi_rediger", 1, 3, "Une rédaction complète cite trois choses : continuité, stricte monotonie, valeur comprise entre les images.", () => {
  const a = entre(-4, 1);
  const b = a + entre(2, 5);
  const croit = Math.random() < 0.5;
  const bas = entre(-9, -1);
  const haut = entre(1, 9);
  const [fa, fb] = croit ? [bas, haut] : [haut, bas];
  const k = entre(bas + 1, haut - 1);
  const sens = croit ? "croissante" : "décroissante";
  const qui = un(PRENOMS);
  const manque = un(["continuite", "monotonie", "encadrement"] as const);
  const hyp =
    manque === "continuite" ? `$f$ est strictement ${sens} sur $${I(a, b)}$, $f(${a}) = ${fa}$, $f(${b}) = ${fb}$, et $${k}$ est compris entre $${bas}$ et $${haut}$.`
    : manque === "monotonie" ? `$f$ est continue sur $${I(a, b)}$, $f(${a}) = ${fa}$, $f(${b}) = ${fb}$, et $${k}$ est compris entre $${bas}$ et $${haut}$.`
    : `$f$ est continue et strictement ${sens} sur $${I(a, b)}$, avec $f(${a}) = ${fa}$ et $f(${b}) = ${fb}$.`;
  const text = `${qui} rédige : « ${hyp} Donc l'équation $f(x) = ${k}$ admet une unique solution sur $${I(a, b)}$. » Quel argument manque dans cette rédaction ?`;
  const C = `la continuité de $f$ sur $${I(a, b)}$`;
  const M = `la stricte monotonie de $f$ sur $${I(a, b)}$`;
  const E = `que $${k}$ est compris entre $f(${a})$ et $f(${b})$`;
  const juste = manque === "continuite" ? C : manque === "monotonie" ? M : E;
  return qcm(text, juste, [C, M, E, "la parité de $f$"], expl(
    "Pour conclure à une UNIQUE solution, on cite : $f$ continue, $f$ strictement monotone, et la valeur visée comprise entre $f(a)$ et $f(b)$.",
    "On cherche lequel des trois arguments n'est pas écrit.",
    manque === "continuite" ? "La continuité n'est pas citée : sans elle, le TVI ne s'applique pas." : manque === "monotonie" ? "La stricte monotonie n'est pas citée : elle seule donne l'unicité." : `Les images sont calculées, mais il n'est pas dit que $${k}$ est compris entre elles.`,
    `Il manque ${juste}.`,
  ));
});

const R2 = tvi("tvi_rediger", 2, 2, "Remplace x par la borne dans l'expression de f.", () => {
  const { p, c, ecrit } = cubique();
  const a = entre(-3, 0);
  const b = a + entre(2, 3);
  const borne = un([a, b]);
  const v = borne ** 3 + p * borne + c;
  const text = `On veut appliquer le TVI à $f(x) = ${ecrit}$ sur $${I(a, b)}$. ${un(["On commence par calculer les images des bornes.", "La rédaction commence par les images des bornes."])} Que vaut $f(${borne})$ ?`;
  return court(text, v, expl(
    "Les images des bornes servent à vérifier que la valeur visée est comprise entre elles.",
    `On remplace $x$ par $${borne}$.`,
    `$f(${borne}) = (${borne})^{3} + ${p === 1 ? "" : `${p} \\times `}(${borne}) ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${v}$.`,
    `$f(${borne}) = ${v}$.`,
  ));
});

const R3 = tvi("tvi_rediger", 3, 4, "Balaye de 0,1 en 0,1 et cherche le changement de signe de f.", () => {
  for (;;) {
  const { r, f, ecrit } = cubique();
  const n = Math.floor(r);
  const t = Math.floor(r * 10);
  if (Math.abs(f(t / 10)) < 0.001 || Math.abs(f((t + 1) / 10)) < 0.001) continue;
  const d = un([-2, -1, 0]);
  const choix = [0, 1, 2, 3].map((j) => `$${nL((t + d + j) / 10)} < \\alpha < ${nL((t + d + j + 1) / 10)}$`);
  const juste = `$${nL(t / 10)} < \\alpha < ${nL((t + 1) / 10)}$`;
  const text = `L'équation $${ecrit} = 0$ admet une unique solution $\\alpha$, et $\\alpha \\in ${I(n, n + 1)}$. Quel encadrement de $\\alpha$ d'amplitude $0{,}1$ est juste ?`;
  const g = (x: number) => nL(Math.round(f(x) * 1000) / 1000);
  return qcm(text, juste, choix, expl(
    "Avec une fonction continue strictement croissante, $\\alpha$ est entre deux valeurs où elle change de signe.",
    "On calcule $f$ de $0{,}1$ en $0{,}1$, par exemple au tableur de la calculatrice.",
    `$f(${nL(t / 10)}) \\approx ${g(t / 10)} < 0$ et $f(${nL((t + 1) / 10)}) \\approx ${g((t + 1) / 10)} > 0$.`,
    `${juste}.`,
  ));
  }
});

const R4 = tvi("tvi_rediger", 4, 5, "Dérive f, puis regarde si f'(x) garde un signe constant.", () => {
  const p = entre(1, 9);
  const c = nonNulEntre(-9, 9);
  const croit = Math.random() < 0.5;
  const ecrit = croit ? poly([1, "x^{3}"], [p, "x"], [c, ""]) : poly([-1, "x^{3}"], [-p, "x"], [c, ""]);
  const d = croit ? `3x^{2} + ${p}` : `-3x^{2} - ${p}`;
  const s = croit ? "> 0" : "< 0";
  const sens = croit ? "croissante" : "décroissante";
  const autre = croit ? "décroissante" : "croissante";
  const faux3 = croit ? `3x + ${p}` : `-3x - ${p}`;
  const text = `Pour justifier l'unicité de la solution de $f(x) = 0$, avec $f(x) = ${ecrit}$ sur $\\mathbb{R}$, quelle phrase est juste ?`;
  const juste = `$f'(x) = ${d} ${s}$ pour tout réel $x$, donc $f$ est strictement ${sens}`;
  return qcm(text, juste, [
    `$f'(x) = ${d}$, donc $f$ est strictement ${autre}`,
    `$f'(x) = ${faux3} ${s}$ pour tout réel $x$, donc $f$ est strictement ${sens}`,
    `$f(0) = ${c}$, donc $f$ est strictement ${sens}`,
  ], expl(
    "L'unicité vient de la stricte monotonie, qui se lit sur le signe de la dérivée.",
    "On dérive terme à terme : $(x^{3})' = 3x^{2}$ et $(x)' = 1$.",
    `$f'(x) = ${d}$ : un carré est positif, donc $f'(x) ${s}$ pour tout $x$.`,
    `${juste}.`,
  ));
});

/* ═══════════ ln_definition ═══════════ */

const L1 = ln("ln_definition", 1, 1, "ln(k) est le nombre dont l'exponentielle vaut k.", () => {
  const k = entre(2, 40);
  const text = un([`Quel est l'unique réel $x$ tel que $\\mathrm{e}^{x} = ${k}$ ?`, `Résous dans $\\mathbb{R}$ l'équation $\\mathrm{e}^{x} = ${k}$.`, `Pour quel réel $x$ a-t-on $\\mathrm{e}^{x} = ${k}$ ?`]);
  return qcm(text, `$x = \\ln(${k})$`, [`$x = \\mathrm{e}^{${k}}$`, `$x = \\dfrac{${k}}{\\mathrm{e}}$`, `$x = \\ln(${k}) - 1$`, `$x = \\dfrac{1}{${k}}$`], expl(
    "Pour $k > 0$, $\\ln(k)$ est l'unique réel dont l'exponentielle vaut $k$.",
    "On applique $\\ln$ aux deux membres.",
    `$\\mathrm{e}^{x} = ${k} \\iff x = \\ln(${k})$.`,
    `$x = \\ln(${k})$.`,
  ));
});

const L2 = ln("ln_definition", 2, 1, "ln et exp se défont l'une l'autre.", () => {
  const forme = un([0, 1, 2]);
  if (forme === 0) {
    const n = nonNulEntre(-9, 9);
    const L = `$\\ln(\\mathrm{e}^{${n}})$`;
    return court(un([`Que vaut ${L} ?`, `Calcule ${L}.`, `Simplifie ${L} sans calculatrice.`]), n, expl("Pour tout réel $a$, $\\ln(\\mathrm{e}^{a}) = a$.", "ln défait l'exponentielle.", `$\\ln(\\mathrm{e}^{${n}}) = ${n}$.`, `${n}.`));
  }
  if (forme === 1) {
    const k = entre(2, 40);
    return court(`${un(["Que vaut", "Calcule", "Simplifie"])} $\\mathrm{e}^{\\ln(${k})}$ ?`, k, expl("Pour tout $a > 0$, $\\mathrm{e}^{\\ln(a)} = a$.", "L'exponentielle défait ln.", `$\\mathrm{e}^{\\ln(${k})} = ${k}$.`, `${k}.`));
  }
  const n = nonNulEntre(-6, 6);
  const m = nonNulEntre(-6, 6);
  return court(`Calcule $${poly([1, `\\ln(\\mathrm{e}^{${n}})`], [m, ""])}$.`, n + m, expl("Pour tout réel $a$, $\\ln(\\mathrm{e}^{a}) = a$.", "On simplifie d'abord le logarithme.", `$\\ln(\\mathrm{e}^{${n}}) = ${n}$, puis $${n} ${m < 0 ? "-" : "+"} ${Math.abs(m)} = ${n + m}$.`, `${n + m}.`));
});

const L3 = ln("ln_definition", 3, 3, "ln(u) n'existe que si u > 0.", () => {
  const r = entre(-6, 6);
  const a = signe() * entre(1, 4);
  const u = aff(a, -a * r);
  const juste = a > 0 ? `$]${r}\\,;+\\infty[$` : `$]-\\infty\\,;${r}[$`;
  const text = `${un(["Sur quel ensemble", "Sur quel intervalle"])} la fonction $f$ définie par $f(x) = \\ln(${u})$ est-elle définie ?`;
  return qcm(text, juste, [
    a > 0 ? `$]-\\infty\\,;${r}[$` : `$]${r}\\,;+\\infty[$`,
    a > 0 ? `$[${r}\\,;+\\infty[$` : `$]-\\infty\\,;${r}]$`,
    `$]${-r}\\,;+\\infty[$`,
    `$]0\\,;+\\infty[$`,
  ], expl(
    "$\\ln(u)$ existe si et seulement si $u > 0$.",
    `On résout $${u} > 0$.`,
    a > 0 ? `$${u} > 0 \\iff x > ${r}$.` : `$${u} > 0 \\iff x < ${r}$ (on divise par un nombre négatif : le sens change).`,
    `$f$ est définie sur ${juste}.`,
  ));
});

const L4 = ln("ln_definition", 4, 2, "ln(x) < 0 si 0 < x < 1, ln(1) = 0, ln(x) > 0 si x > 1.", () => {
  const x = un(["0{,}1", "0{,}2", "0{,}5", "0{,}8", "0{,}9", "\\dfrac{1}{3}", "\\dfrac{2}{7}", "\\dfrac{3}{4}", "1", "1", "1{,}2", "1{,}5", "2", "3", "\\dfrac{5}{4}", "10", "\\dfrac{7}{3}", "0{,}99", "1{,}01"]);
  const v = Number(x.replace("{,}", ".").replace(/\\dfrac\{(\d+)\}\{(\d+)\}/, (_, p, q) => String(Number(p) / Number(q))));
  const juste = v < 1 ? "strictement négatif" : v === 1 ? "nul" : "strictement positif";
  return qcm(`Quel est le signe de $\\ln(${x})$ ?`, juste, ["strictement négatif", "nul", "strictement positif"], expl(
    "ln est strictement croissante sur $]0\\,;+\\infty[$ et $\\ln(1) = 0$.",
    "On compare le nombre à 1.",
    v < 1 ? `$${x} < 1$, donc $\\ln(${x}) < \\ln(1) = 0$.` : v === 1 ? "$\\ln(1) = 0$." : `$${x} > 1$, donc $\\ln(${x}) > \\ln(1) = 0$.`,
    `$\\ln(${x})$ est ${juste}.`,
  ));
});

const L5 = ln("ln_definition", 5, 3, "ln est strictement croissante sur ]0 ; +∞[ : elle conserve l'ordre.", () => {
  for (;;) {
    const a = entre(1, 99) / 10;
    const b = entre(1, 99) / 10;
    if (a === b) continue;
    const A = `\\ln(${nL(a)})`, B = `\\ln(${nL(b)})`;
    const juste = a < b ? `$${A} < ${B}$` : `$${A} > ${B}$`;
    return qcm(`${un(["Compare", "Range dans l'ordre"])} $${A}$ et $${B}$.`, juste, [`$${A} < ${B}$`, `$${A} > ${B}$`, `$${A} = ${B}$`], expl(
      "ln est strictement croissante sur $]0\\,;+\\infty[$ : $a < b \\iff \\ln(a) < \\ln(b)$.",
      "On compare les deux nombres positifs.",
      `$${nL(a)} ${a < b ? "<" : ">"} ${nL(b)}$.`,
      `${juste}.`,
    ));
  }
});

/* ═══════════ ln_limite ═══════════ */

const INF = "$+\\infty$", MINF = "$-\\infty$";

const M1 = ln("ln_limite", 1, 2, "ln(x) tend vers +∞ en +∞ et vers -∞ en 0 (à droite).", () => {
  const a = signe() * entre(1, 6);
  const b = nonNulEntre(-9, 9);
  const en0 = Math.random() < 0.5;
  const e = poly([a, "\\ln(x)"], [b, ""]);
  const lim = en0 ? "\\lim\\limits_{x \\to 0^{+}}" : "\\lim\\limits_{x \\to +\\infty}";
  const plus = en0 ? a < 0 : a > 0;
  const juste = plus ? INF : MINF;
  return qcm(`${un(["Calcule", "Détermine"])} $${lim} (${e})$.`, juste, [INF, MINF, "$0$", `$${b}$`], expl(
    `$\\lim\\limits_{x \\to +\\infty} \\ln(x) = +\\infty$ et $\\lim\\limits_{x \\to 0^{+}} \\ln(x) = -\\infty$.`,
    `Le coefficient $${a}$ de $\\ln(x)$ décide du signe ; la constante $${b}$ ne change pas une limite infinie.`,
    `$\\ln(x) \\to ${en0 ? "-\\infty" : "+\\infty"}$, donc $${poly([a, "\\ln(x)"])} \\to ${plus ? "+\\infty" : "-\\infty"}$.`,
    `La limite vaut ${juste}.`,
  ));
});

const M2 = ln("ln_limite", 2, 3, "Croissances comparées : en +∞, x l'emporte sur ln(x) ; en 0, x ln(x) tend vers 0.", () => {
  const a = entre(2, 9);
  const cas = un([
    { e: `\\dfrac{${a}\\ln(x)}{x}`, en: "+\\infty", l: "$0$", r: `$\\dfrac{\\ln(x)}{x} \\to 0$ en $+\\infty$ (croissances comparées), et $${a} \\times 0 = 0$.` },
    { e: `x - ${a}\\ln(x)`, en: "+\\infty", l: INF, r: `On factorise : $x\\left(1 - ${a}\\dfrac{\\ln(x)}{x}\\right)$, et $\\dfrac{\\ln(x)}{x} \\to 0$, donc la parenthèse tend vers 1.` },
    { e: `${a}x\\ln(x)`, en: "0^{+}", l: "$0$", r: `$x\\ln(x) \\to 0$ en $0^{+}$ (croissances comparées), et $${a} \\times 0 = 0$.` },
    { e: `\\ln(x) - ${a}x`, en: "+\\infty", l: MINF, r: `On factorise : $x\\left(\\dfrac{\\ln(x)}{x} - ${a}\\right)$, et la parenthèse tend vers $-${a}$.` },
    { e: `\\dfrac{x^{2}}{${a}\\ln(x)}`, en: "+\\infty", l: INF, r: `$\\dfrac{\\ln(x)}{x^{2}} \\to 0^{+}$ en $+\\infty$, donc son inverse tend vers $+\\infty$.` },
  ]);
  return qcm(`${un(["Calcule", "Détermine"])} $\\lim\\limits_{x \\to ${cas.en}} ${cas.e}$.`, cas.l, ["$0$", INF, MINF, `$${a}$`], expl(
    "Croissances comparées : $\\lim\\limits_{x \\to +\\infty} \\dfrac{\\ln(x)}{x^{n}} = 0$ et $\\lim\\limits_{x \\to 0^{+}} x^{n}\\ln(x) = 0$.",
    "On se ramène à une forme connue.",
    cas.r,
    `La limite vaut ${cas.l}.`,
  ));
});

const lnFrac = (p: number, q: number) => {
  const g = pgcd(p, q);
  const [a, b] = [p / g, q / g];
  return b === 1 ? `\\ln(${a})` : `\\ln\\left(\\dfrac{${a}}{${b}}\\right)`;
};

const M3 = ln("ln_limite", 3, 4, "Regroupe : ln(A) - ln(B) = ln(A/B), puis cherche la limite du quotient.", () => {
  for (;;) {
    const a = entre(1, 9), c = entre(1, 9);
    if (a === c) continue;
    const b = entre(1, 9), d = entre(1, 9);
    const juste = `$${lnFrac(a, c)}$`;
    return qcm(`${un(["Calcule", "Détermine"])} $\\lim\\limits_{x \\to +\\infty} \\left[\\ln(${aff(a, b)}) - \\ln(${aff(c, d)})\\right]$.`, juste, [`$${lnFrac(c, a)}$`, "$0$", INF, `$${frac(a, c)}$`], expl(
      "$\\ln(A) - \\ln(B) = \\ln\\left(\\dfrac{A}{B}\\right)$, et ln est continue.",
      "On regroupe, puis on cherche la limite du quotient (termes de plus haut degré).",
      `$\\dfrac{${aff(a, b)}}{${aff(c, d)}} \\to \\dfrac{${a}}{${c}}$ quand $x \\to +\\infty$.`,
      `La limite vaut ${juste}.`,
    ));
  }
});

const M4 = ln("ln_limite", 4, 5, "Pose X = a/x (ou X = ax) et pense à la limite de ln(1 + X)/X en 0.", () => {
  const a = entre(2, 9);
  const en0 = Math.random() < 0.5;
  const text = en0
    ? `${un(["Calcule", "Détermine"])} $\\lim\\limits_{x \\to 0} \\dfrac{\\ln(1 + ${a}x)}{x}$.`
    : `${un(["Calcule", "Détermine"])} $\\lim\\limits_{x \\to +\\infty} x\\ln\\left(1 + \\dfrac{${a}}{x}\\right)$.`;
  return qcm(text, `$${a}$`, ["$0$", "$1$", INF, `$\\ln(${a})$`], expl(
    "$\\lim\\limits_{X \\to 0} \\dfrac{\\ln(1 + X)}{X} = 1$ (nombre dérivé de ln en 1).",
    en0 ? `On écrit $\\dfrac{\\ln(1 + ${a}x)}{x} = ${a} \\times \\dfrac{\\ln(1 + X)}{X}$ avec $X = ${a}x \\to 0$.` : `On écrit $x\\ln\\left(1 + \\dfrac{${a}}{x}\\right) = ${a} \\times \\dfrac{\\ln(1 + X)}{X}$ avec $X = \\dfrac{${a}}{x} \\to 0$.`,
    `$${a} \\times 1 = ${a}$.`,
    `La limite vaut $${a}$.`,
  ));
});

/* ═══════════ ln_defi ═══════════ */

function fMin() {
  const a = entre(1, 4);
  const m = entre(2, 6);
  const b = a * m;
  return { a, b, m, ecrit: poly([a, "x"], [-b, "\\ln(x)"]) };
}

const D1 = ln("ln_defi", 1, 3, "Dérive, mets au même dénominateur et étudie le signe de f'(x).", () => {
  const { a, b, m, ecrit } = fMin();
  const text = `${un(["Soit", "On étudie"])} la fonction $f$ définie sur $]0\\,;+\\infty[$ par $f(x) = ${ecrit}$. En quelle valeur de $x$ la fonction $f$ atteint-elle son minimum ?`;
  return court(text, m, expl(
    "Un minimum est atteint là où $f'$ s'annule en passant du négatif au positif.",
    "On dérive : $(\\ln(x))' = \\dfrac{1}{x}$.",
    `$f'(x) = ${a} - \\dfrac{${b}}{x} = \\dfrac{${aff(a, -b)}}{x}$ : négatif avant $${m}$, positif après.`,
    `Le minimum est atteint en $x = ${m}$.`,
  ));
});

const D2 = ln("ln_defi", 2, 4, "Trouve d'abord où f' s'annule, puis calcule f en ce point.", () => {
  const { a, b, m, ecrit } = fMin();
  const text = `Soit $f(x) = ${ecrit}$ sur $]0\\,;+\\infty[$. On admet que $f$ admet un minimum. Quelle est la valeur de ce minimum ?`;
  const juste = `$${b} - ${b}\\ln(${m})$`;
  return qcm(text, juste, [`$${b}\\ln(${m})$`, `$${b} + ${b}\\ln(${m})$`, `$${a} - ${b}\\ln(${m})$`, `$${m} - ${b}\\ln(${m})$`], expl(
    "Le minimum est la valeur de $f$ là où $f'$ s'annule et change de signe.",
    `$f'(x) = \\dfrac{${aff(a, -b)}}{x}$ s'annule en $x = ${m}$.`,
    `$f(${m}) = ${a} \\times ${m} - ${b}\\ln(${m}) = ${b} - ${b}\\ln(${m})$.`,
    `Le minimum vaut ${juste}.`,
  ));
});

const D3 = ln("ln_defi", 3, 5, "ln(A) = ln(B) équivaut à A = B, À CONDITION que A > 0 et B > 0.", () => {
  for (;;) {
    const s = entre(-5, 5);
    const a = signe() * entre(1, 5);
    const c = signe() * entre(1, 5);
    if (a === c) continue;
    const b = entre(-9, 9);
    const d = a * s + b - c * s;
    const valide = a * s + b > 0;
    if (!valide && Math.random() < 0.4) continue; // un peu plus de cas valides
    const A = aff(a, b), B = aff(c, d);
    const juste = valide ? `$x = ${s}$` : "aucune solution";
    const autre = s === 0 ? s + entre(1, 3) : -s;
    return qcm(`Résous dans $\\mathbb{R}$ l'équation $\\ln(${A}) = \\ln(${B})$.`, juste, [`$x = ${s}$`, "aucune solution", `$x = ${autre}$`, `$x = ${s + un([-2, 2, 3])}$`], expl(
      "$\\ln(A) = \\ln(B) \\iff A = B$, à condition que $A > 0$ et $B > 0$.",
      "On résout $A = B$, puis on vérifie que la valeur trouvée rend les deux expressions strictement positives.",
      `$${A} = ${B} \\iff x = ${s}$. Pour $x = ${s}$ : $${A} = ${a * s + b}$, ${valide ? "strictement positif : la solution est valable" : "qui n'est pas strictement positif : ln n'y est pas défini"}.`,
      valide ? `L'équation a pour solution $x = ${s}$.` : "L'équation n'a aucune solution.",
    ));
  }
});

const D4 = ln("ln_defi", 4, 3, "Applique exp, qui est strictement croissante, sans oublier que x > 0.", () => {
  const k = entre(-3, 4);
  const E = k === 0 ? "1" : k === 1 ? "\\mathrm{e}" : `\\mathrm{e}^{${k}}`;
  const inf = Math.random() < 0.5;
  const juste = inf ? `$]0\\,;${E}[$` : `$]${E}\\,;+\\infty[$`;
  const faux = [inf ? `$]${E}\\,;+\\infty[$` : `$]0\\,;${E}[$`, `$]-\\infty\\,;${E}[$`, k > 1 ? `$]0\\,;${k}[$` : `$]${k + 4}\\,;+\\infty[$`];
  return qcm(`Résous dans $]0\\,;+\\infty[$ l'inéquation $\\ln(x) ${inf ? "<" : ">"} ${k}$.`, juste, faux, expl(
    "exp est strictement croissante : $\\ln(x) < k \\iff x < \\mathrm{e}^{k}$, pour $x > 0$.",
    "On applique exp aux deux membres, puis on tient compte de $x > 0$.",
    `$\\ln(x) ${inf ? "<" : ">"} ${k} \\iff x ${inf ? "<" : ">"} ${E}$.`,
    `L'ensemble des solutions est ${juste}.`,
  ));
});

/* ═══════════ python_simulation_proba ═══════════ */

const ISSUES = [["gagné", "perdu"], ["rouge", "noir"], ["pile", "face"], ["panne", "ok"]] as const;

const P1 = algo("python_simulation_proba", 1, 2, "random.random() est uniforme sur [0 ; 1[ : P(x < p) = p.", () => {
  for (;;) {
    const p = un([0.1, 0.2, 0.25, 0.3, 0.4, 0.6, 0.7, 0.75, 0.8, 0.9, 0.15, 0.35, 0.65]);
    const inf = Math.random() < 0.5;
    const [oui, non] = un(ISSUES);
    const pr = inf ? p : Math.round((1 - p) * 100) / 100;
    const code = py(["import random", "x = random.random()", `if x ${inf ? "<" : ">"} ${p}:`, `    print("${oui}")`, "else:", `    print("${non}")`]);
    const pieges = [fr(Math.round((1 - pr) * 100) / 100), fr(Math.round((pr / 2) * 1000) / 1000), fr(Math.min(1, Math.round(pr * 200) / 100))];
    if (pieges.includes(fr(pr))) continue;
    return qcm(`${un(["On exécute ce programme.", "Voici un programme Python."])}\n\n${code}\n\nQuelle est la probabilité que le programme affiche « ${oui} » ?`, fr(pr), pieges, expl(
      "`random.random()` renvoie un nombre au hasard dans $[0\\,;1[$, uniformément.",
      "La probabilité que $x$ tombe dans un intervalle est sa longueur.",
      inf ? `$P(x < ${nL(p)}) = ${nL(p)}$.` : `$P(x > ${nL(p)}) = 1 - ${nL(p)} = ${nL(pr)}$.`,
      `La probabilité vaut ${fr(pr)}.`,
    ));
  }
});

const P2 = algo("python_simulation_proba", 2, 3, "Compte les valeurs de 1 à n qui vérifient la condition : chacune a la probabilité 1/n.", () => {
  for (;;) {
    const n = un([4, 6, 8, 10, 12, 20]);
    const cas = un(["sup", "inf", "pair", "egal"] as const);
    const k = entre(2, n - 1);
    const cond = cas === "sup" ? `d >= ${k}` : cas === "inf" ? `d <= ${k}` : cas === "pair" ? "d % 2 == 0" : `d == ${k}`;
    let nb = 0;
    for (let d = 1; d <= n; d++) nb += Number(cas === "sup" ? d >= k : cas === "inf" ? d <= k : cas === "pair" ? d % 2 === 0 : d === k);
    if (nb <= 0 || nb >= n) continue;
    const code = py(["import random", `d = random.randint(1, ${n})`, `if ${cond}:`, '    print("oui")', "else:", '    print("non")']);
    const juste = `$${frac(nb, n)}$`;
    const pieges = [nb + 1 < n ? `$${frac(nb + 1, n)}$` : `$${frac(nb, n + 1)}$`, nb > 1 ? `$${frac(nb - 1, n)}$` : `$${frac(nb + 2, n)}$`, `$${frac(nb, n + 1)}$`, `$${frac(n - nb, n)}$`];
    return qcm(`${code}\n\nQuelle est la probabilité que ce programme affiche « oui » ?`, juste, pieges.filter((x) => x !== juste), expl(
      `\`random.randint(1, ${n})\` tire un entier entre 1 et ${n} inclus, chacun avec la probabilité $\\dfrac{1}{${n}}$.`,
      "On compte les entiers qui vérifient la condition.",
      `${nb} entier${nb > 1 ? "s" : ""} sur ${n} vérifie${nb > 1 ? "nt" : ""} \`${cond}\`.`,
      `La probabilité vaut ${juste}.`,
    ));
  }
});

const P3 = algo("python_simulation_proba", 3, 3, "Le nombre de succès suit une loi binomiale : son espérance est n × p.", () => {
  const N = un([50, 100, 200, 300, 500, 1000]);
  const p = un([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9]);
  const e = Math.round(N * p);
  const code = py(["import random", "c = 0", `for i in range(${N}):`, `    if random.random() < ${p}:`, "        c = c + 1", "print(c)"]);
  return court(`${code}\n\nQuelle est l'espérance du nombre affiché par ce programme ?`, e, expl(
    `La boucle répète ${N} fois une épreuve de succès (probabilité ${fr(p)}) ; \`c\` compte les succès.`,
    `\`c\` suit la loi binomiale $\\mathcal{B}(${N}\\,;${nL(p)})$, d'espérance $np$.`,
    `$${N} \\times ${nL(p)} = ${e}$.`,
    `L'espérance vaut ${e}.`,
  ));
});

const P4 = algo("python_simulation_proba", 4, 4, "Deux dés : 36 couples équiprobables. Compte ceux qui conviennent.", () => {
  for (;;) {
    const egal = Math.random() < 0.5;
    const s = egal ? entre(2, 12) : entre(4, 11);
    let nb = 0;
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) nb += Number(egal ? a + b === s : a + b >= s);
    const juste = `$${frac(nb, 36)}$`;
    const pieges = [...new Set([`$${frac(nb + 1, 36)}$`, `$${frac(Math.max(1, nb - 1), 36)}$`, `$${frac(1, 11)}$`, `$${frac(nb, 12)}$`])].filter((x) => x !== juste);
    if (pieges.length < 3) continue;
    const code = py(["import random", "a = random.randint(1, 6)", "b = random.randint(1, 6)", `if a + b ${egal ? "==" : ">="} ${s}:`, '    print("oui")', "else:", '    print("non")']);
    return qcm(`${code}\n\nQuelle est la probabilité que ce programme affiche « oui » ?`, juste, pieges, expl(
      "Les deux dés donnent 36 couples $(a\\,;b)$ équiprobables.",
      `On compte les couples tels que $a + b ${egal ? "=" : "\\geqslant"} ${s}$.`,
      `Il y en a ${nb}.`,
      `La probabilité vaut ${juste}.`,
    ));
  }
});

/* ═══════════ python_defi ═══════════ */

const Y1 = algo("python_defi", 1, 3, "Déroule la boucle à la main : note u et n à chaque tour.", () => {
  for (;;) {
    const u0 = entre(1, 50);
    const geo = Math.random() < 0.5;
    const q = geo ? un([2, 3]) : entre(5, 40);
    const S = geo ? entre(100, 5000) : entre(100, 600);
    if (u0 >= S) continue;
    let u = u0, n = 0;
    while (u < S) { u = geo ? q * u : u + q; n++; }
    if (u === S) continue; // seuil atteint pile : on l'écarte
    const code = py([`u = ${u0}`, "n = 0", `while u < ${S}:`, geo ? `    u = ${q} * u` : `    u = u + ${q}`, "    n = n + 1", "print(n)"]);
    return court(`${un(["Quelle valeur affiche ce programme ?", "Qu'affiche ce programme ?"])}\n\n${code}`, n, expl(
      "La boucle `while` tourne tant que la condition est vraie ; `n` compte les tours.",
      `On calcule les valeurs successives de \`u\` jusqu'à dépasser ${S}.`,
      `Après ${n - 1} tour${n - 1 > 1 ? "s" : ""}, \`u\` est encore inférieur à ${S} ; après ${n} tours, \`u\` vaut ${u}.`,
      `Le programme affiche ${n}.`,
    ));
  }
});

const Y2 = algo("python_defi", 2, 4, "Fais un tableau : i, puis u après chaque tour.", () => {
  const a = un([2, 3, -1, -2]);
  const b = nonNulEntre(-5, 5);
  const u0 = entre(-3, 5);
  const k = entre(3, 5);
  let u = u0;
  const suite = [u0];
  for (let i = 0; i < k; i++) { u = a * u + b; suite.push(u); }
  const code = py([`u = ${u0}`, `for i in range(${k}):`, `    u = ${a} * u ${b < 0 ? "-" : "+"} ${Math.abs(b)}`, "print(u)"]);
  return court(`${un(["Quelle valeur affiche ce programme ?", "Qu'affiche ce programme ?"])}\n\n${code}`, u, expl(
    `\`range(${k})\` fait ${k} tours de boucle.`,
    "À chaque tour, on remplace `u` par sa nouvelle valeur.",
    `\`u\` prend successivement les valeurs ${suite.join(" ; ")}.`,
    `Le programme affiche ${u}.`,
  ));
});

const Y3 = algo("python_defi", 3, 4, "range(1, n + 1) parcourt 1, 2, …, n : additionne les termes un à un.", () => {
  const n = entre(4, 10);
  const terme = un([
    { c: "k", f: (k: number) => k },
    { c: "k ** 2", f: (k: number) => k * k },
    { c: "2 * k + 1", f: (k: number) => 2 * k + 1 },
    { c: "3 * k - 1", f: (k: number) => 3 * k - 1 },
  ]);
  let s = 0;
  const l: number[] = [];
  for (let k = 1; k <= n; k++) { s += terme.f(k); l.push(terme.f(k)); }
  const code = py(["s = 0", `for k in range(1, ${n + 1}):`, `    s = s + ${terme.c}`, "print(s)"]);
  return court(`${un(["Quelle valeur affiche ce programme ?", "Qu'affiche ce programme ?"])}\n\n${code}`, s, expl(
    `\`range(1, ${n + 1})\` parcourt les entiers de 1 à ${n} (la borne ${n + 1} est exclue).`,
    `On additionne \`${terme.c}\` pour k allant de 1 à ${n}.`,
    `${l.join(" + ")} = ${s}.`,
    `Le programme affiche ${s}.`,
  ));
});

const Y4 = algo("python_defi", 4, 5, "Multiplie u par q à chaque tour et compte les tours jusqu'à passer sous le seuil.", () => {
  for (;;) {
    const u0 = un([100, 200, 500, 1000]);
    const q = un([0.5, 0.8, 0.9]);
    const S = entre(2, Math.floor(u0 / 3));
    let u = u0, n = 0, pile = false;
    while (u > S) { u = q * u; n++; if (Math.abs(u - S) < 1e-6) pile = true; }
    if (pile || n > 40) continue;
    const code = py([`u = ${u0}`, "n = 0", `while u > ${S}:`, `    u = ${q} * u`, "    n = n + 1", "print(n)"]);
    return court(`${un(["Quelle valeur affiche ce programme ?", "Qu'affiche ce programme ?"])}\n\n${code}`, n, expl(
      `\`u\` est la suite géométrique de premier terme ${u0} et de raison ${fr(q)} ; \`n\` compte les tours.`,
      `On cherche le premier $n$ tel que $${u0} \\times (${nL(q)})^{n} \\leqslant ${S}$.`,
      `$${u0} \\times (${nL(q)})^{${n}} \\approx ${nL(Math.round(u * 100) / 100)} \\leqslant ${S}$, alors qu'au tour précédent \`u\` valait environ ${fr(Math.round((u / q) * 100) / 100)}.`,
      `Le programme affiche ${n}.`,
    ));
  }
});

/* ═══════════ equadiff_reconnaitre ═══════════ */

const E1 = eqd("equadiff_reconnaitre", 1, 1, "Une équation différentielle fait intervenir une fonction ET sa dérivée.", () => {
  const a = nonNulEntre(-6, 6);
  const b = nonNulEntre(-9, 9);
  const juste = `$y' = ${aff(a, b, "y")}$`;
  return qcm(`${un(["Laquelle de ces égalités est une équation différentielle ?", "Parmi ces équations, laquelle est une équation différentielle ?"])}`, juste, [`$y = ${aff(a, b)}$`, `$${poly([1, "x^{2}"], [a, "x"], [b, ""])} = 0$`, `$y = ${Math.abs(a) === 1 ? (a < 0 ? "-" : "") : a}\\mathrm{e}^{x}$`], expl(
    "Une équation différentielle a pour inconnue une fonction $y$ et fait intervenir sa dérivée $y'$.",
    "On cherche l'égalité qui contient $y'$.",
    "Les autres sont une fonction affine, une équation du second degré et une fonction exponentielle : aucune ne contient de dérivée.",
    `${juste}.`,
  ));
});

const E2 = eqd("equadiff_reconnaitre", 2, 3, "Divise tout par le coefficient de y', puis isole y'.", () => {
  const k = entre(2, 5);
  const A = nonNulEntre(-5, 5);
  const B = nonNulEntre(-5, 5);
  const text = `On écrit l'équation différentielle $${poly([k, "y'"], [-k * A, "y"])} = ${k * B}$ sous la forme $y' = ay + b$. Que valent $a$ et $b$ ?`;
  const c = (x: number, y: number) => `$a = ${x}$ et $b = ${y}$`;
  const juste = c(A, B);
  return qcm(text, juste, [c(-A, B), c(k * A, k * B), c(A, k * B), c(A, -B)], expl(
    "La forme $y' = ay + b$ s'obtient en isolant $y'$.",
    `On isole $${k}y'$, puis on divise par $${k}$.`,
    `$${k}y' = ${aff(k * A, k * B, "y")}$, donc $y' = ${aff(A, B, "y")}$.`,
    `${juste}.`,
  ));
});

const ex = (r: number) => `\\mathrm{e}^{${poly([r, "x"])}}`;
const E3 = eqd("equadiff_reconnaitre", 3, 2, "Dérive chaque fonction et compare f'(x) avec a × f(x).", () => {
  for (;;) {
    const a = signe() * entre(2, 5);
    const C = entre(2, 9);
    if (C === Math.abs(a)) continue;
    const juste = `$f(x) = ${C}${ex(a)}$`;
    return qcm(`Laquelle de ces fonctions est solution de l'équation différentielle $y' = ${a}y$ ?`, juste, [`$f(x) = ${C}${ex(-a)}$`, `$f(x) = ${a}${ex(C)}$`, `$f(x) = ${C}${ex(a)} + 1$`], expl(
      `Les solutions de $y' = ${a}y$ sont les fonctions $x \\mapsto C${ex(a)}$.`,
      `On vérifie que $f'(x) = ${a}f(x)$.`,
      `$f(x) = ${C}${ex(a)}$ donne $f'(x) = ${C * a}${ex(a)} = ${a} \\times ${C}${ex(a)}$.`,
      `${juste}.`,
    ));
  }
});

const E4 = eqd("equadiff_reconnaitre", 4, 3, "Une fonction constante a une dérivée nulle : résous 0 = ay + b.", () => {
  const a = signe() * entre(1, 5);
  const c = nonNulEntre(-6, 6);
  const b = -a * c;
  const juste = `$y = ${c}$`;
  return qcm(`Quelle fonction constante est solution de l'équation différentielle $y' = ${aff(a, b, "y")}$ ?`, juste, [`$y = ${-c}$`, `$y = ${b}$`, `$y = ${a}$`, `$y = ${c + un([-1, 1])}$`], expl(
    "Une fonction constante a une dérivée nulle.",
    `On résout $0 = ${aff(a, b, "y")}$.`,
    `$y = ${c}$ convient : $${a} \\times (${c}) ${b < 0 ? "-" : "+"} ${Math.abs(b)} = 0$.`,
    `${juste}.`,
  ));
});

export const microsPauvresBank: TutorBankItemV4[] = [
  U1, U2, U3, U4,
  R1, R2, R3, R4,
  L1, L2, L3, L4, L5,
  M1, M2, M3, M4,
  D1, D2, D3, D4,
  P1, P2, P3, P4,
  Y1, Y2, Y3, Y4,
  E1, E2, E3, E4,
];
