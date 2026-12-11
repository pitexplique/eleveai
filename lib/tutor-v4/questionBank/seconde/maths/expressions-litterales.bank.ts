// lib/tutor-v4/questionBank/seconde/maths/expressions-litterales.bank.ts
//
// Chapitre : Expressions litterales (notion expressions_litterales_2de)
// microSkills (>= 10 items chacun, difficultes 1->5, templates pour la variete) :
//   expr_modeliser          — Modeliser une situation par une expression
//   expr_exprimer_variable  — Exprimer une variable en fonction des autres (formules)
//   expr_reduire_substituer — Reduire une expression et substituer une valeur
//
// PERIMETRE BO (exprimer une variable : U=RI, d=vt, V=abc, V=pi r^2 h, ax+by=c).
// Conventions : LaTeX, regle QCM.

import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";
import * as V from "./vf-dessin";
import { FOND_AIRE, grilleAires, polyL } from "./identites-remarquables.bank";

function shuffle<T>(arr: readonly T[]): T[] {
  return melangeEnPlace([...arr]);
}

// Les propositions d'un gabarit sont écrites à la main, et deux d'entre elles
// finissent par coïncider dès qu'un paramètre tombe sur une valeur particulière
// (a = b, un coefficient nul, une fraction qui se simplifie…). L'élève voyait
// alors deux fois la même ligne. On met la bonne réponse de côté, on tire trois
// pièges réellement distincts, puis on mélange l'ensemble.
function makeChoices(correct: string, wrongs: readonly string[]) {
  const distracteurs = shuffle(
    Array.from(new Set(wrongs)).filter((w) => w !== correct),
  ).slice(0, 3);
  return shuffle([correct, ...distracteurs]);
}


function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function exp(definition: string, methode: string, calcul: string, conclusion: string) {
  return (
    `Définition : ${definition}\n\n` +
    `Méthode : ${methode}\n\n` +
    `Calcul / Observation : ${calcul}\n\n` +
    `Conclusion : ${conclusion}`
  );
}

/* =====================================================================
 * ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN (comme du CP à la 4e).
 * Frédéric : « trop de phrases ; il manque des questions courtes, style vrai
 * ou faux, avec dessin » ; « il y a des élèves faibles » ; « adapte le même
 * système de la terminale jusqu'au CP ». Un rectangle dont les côtés sont des
 * expressions ; périmètre, aire, valeur pour un x donné se LISENT sur le dessin.
 * Aides : ./vf-dessin.ts, grilleAires et polyL de ./identites-remarquables.bank.ts ;
 * correcteur : correcteurs/vf-expressions-litterales.ts.
 * ===================================================================== */
const gabVfEl = V.gabaritVf("seconde", "expressions_litterales_2de");
/** Un rectangle de côtés x + k et (x ou m). */
function rectExpr(hauteurX: boolean) {
  const k = V.ent(1, 7);
  const m = V.ent(2, 6);
  const cv = grilleAires([{ l: `x + ${k}`, w: 6 }], [{ l: hauteurX ? "x" : String(m), h: hauteurX ? 4 : V.r6(1.5 + 0.4 * m) }], [[FOND_AIRE.bleue]], "Un rectangle");
  return { k, m, cv };
}
/** ★1 : le périmètre ? Pièges : le demi-périmètre, un côté compté une seule fois. */
function genVfElPerimetre() {
  const hx = V.pile();
  const { k, m, cv } = rectExpr(hx);
  const juste = hx ? polyL(0, 4, 2 * k) : polyL(0, 2, 2 * k + 2 * m);
  const faux = (hx ? [polyL(0, 2, k), polyL(0, 4, k), polyL(0, 2, 2 * k), polyL(1, k, 0)] : [polyL(0, 1, k + m), polyL(0, 2, k + m), polyL(0, 2, 2 * k + m), polyL(0, m, m * k)]).filter((e) => e !== juste);
  const vrai = V.pile();
  const e = vrai ? juste : V.un(faux);
  const h = hx ? "x" : String(m);
  return V.vf(`Vrai ou faux : le périmètre vaut $${e}$.`, vrai, `Le périmètre fait le tour : $2 \\times (x + ${k}) + 2 \\times ${h} = ${juste}$.`, cv);
}
/** ★1 : l'aire m(x + k) ? Pièges : ne multiplier qu'un terme, additionner les côtés. */
function genVfElAire() {
  const { k, m, cv } = rectExpr(false);
  const juste = V.pile() ? polyL(0, m, m * k) : `${m}(x + ${k})`;
  const faux = [polyL(0, m, k), polyL(0, 1, m * k), polyL(0, 1, k + m), polyL(0, 2, 2 * k + 2 * m)];
  const vrai = V.pile();
  const e = vrai ? juste : V.un(faux);
  return V.vf(`Vrai ou faux : l'aire vaut $${e}$.`, vrai, `L'aire est longueur × largeur : $${m}(x + ${k}) = ${polyL(0, m, m * k)}$.`, cv);
}
/** ★2 : pour x = v, l'aire vaut A ? Pièges : le périmètre, oublier les parenthèses (v + k × h), additionner. */
function genVfElValeur() {
  const hx = V.pile();
  const { k, m, cv } = rectExpr(hx);
  const v = V.ent(2, 6);
  const h = hx ? v : m;
  const juste = (v + k) * h;
  const faux = [2 * (v + k + h), v + k * h, v + k + h, v * h + k].filter((n) => n !== juste);
  const vrai = V.pile();
  const n = vrai ? juste : V.un(faux);
  return V.vf(
    `Vrai ou faux : pour $x = ${v}$, l'aire vaut $${n}$.`,
    vrai,
    `Pour $x = ${v}$ : les côtés mesurent $${v} + ${k} = ${v + k}$ et $${h}$, l'aire vaut $${v + k} \\times ${h} = ${juste}$.`,
    cv,
  );
}

export const expressionsLitteralesBank: TutorBankItemV4[] = [
  gabVfEl("seconde_expr_tpl_vf_perimetre", "expr_modeliser", 1, "Le périmètre : deux longueurs + deux largeurs.", genVfElPerimetre),
  gabVfEl("seconde_expr_tpl_vf_aire", "expr_modeliser", 1, "L'aire : longueur × largeur, avec des parenthèses.", genVfElAire),
  gabVfEl("seconde_expr_tpl_vf_valeur", "expr_reduire_substituer", 2, "Remplace x par sa valeur dans chaque côté, puis multiplie.", genVfElValeur),
  /* ===================== EXPR_MODELISER ===================== */

  {
    kind: "fixed",
    id: "seconde_expr_mod_fixed_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 1,
    theme: "neutral",
    text: "Un carré a pour côté $x$. Quelle expression donne son périmètre ?",
    format: "qcm",
    choices: ["$4x$", "$x^2$", "$2x$", "$x + 4$"],
    expected: ["$4x$"],
    comparator: "mcq_exact",
    hint: "Le périmètre d'un carré est $4 \\times$ côté.",
    explanation: exp(
      "Le périmètre d'un carré est la somme de ses quatre côtés égaux.",
      "On multiplie le côté par $4$.",
      "$4 \\times x = 4x$.",
      "Le périmètre est $4x$."
    ),
    tags: ["seconde", "maths", "expressions", "modeliser", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_mod_fixed_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 2,
    theme: "neutral",
    text: "Un rectangle a pour longueur $x$ et pour largeur $5$. Quelle expression donne son aire ?",
    format: "qcm",
    choices: ["$5x$", "$x + 5$", "$2x + 10$", "$x^2$"],
    expected: ["$5x$"],
    comparator: "mcq_exact",
    hint: "L'aire d'un rectangle est longueur $\\times$ largeur.",
    explanation: exp(
      "L'aire d'un rectangle est le produit de la longueur par la largeur.",
      "On multiplie $x$ par $5$.",
      "$x \\times 5 = 5x$.",
      "L'aire est $5x$."
    ),
    tags: ["seconde", "maths", "expressions", "modeliser", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_mod_fixed_3",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 2,
    theme: "neutral",
    text: "Comment s'écrit « le double de $x$ » ?",
    format: "qcm",
    choices: ["$2x$", "$x + 2$", "$x^2$", "$\\dfrac{x}{2}$"],
    expected: ["$2x$"],
    comparator: "mcq_exact",
    hint: "Doubler, c'est multiplier par $2$.",
    explanation: exp(
      "« Le double » signifie multiplier par $2$.",
      "On multiplie $x$ par $2$.",
      "$2 \\times x = 2x$.",
      "« Le double de $x$ » s'écrit $2x$."
    ),
    tags: ["seconde", "maths", "expressions", "modeliser", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_mod_fixed_4",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 3,
    theme: "neutral",
    text: "Comment s'écrit « le triple de $x$ augmenté de $4$ » ?",
    format: "qcm",
    choices: ["$3x + 4$", "$3(x + 4)$", "$x + 3 + 4$", "$3x \\times 4$"],
    expected: ["$3x + 4$"],
    comparator: "mcq_exact",
    hint: "Triple de $x$ = $3x$, puis on ajoute $4$.",
    explanation: exp(
      "On traduit étape par étape.",
      "« Le triple de $x$ » = $3x$ ; « augmenté de $4$ » = $+ 4$.",
      "$3x + 4$.",
      "L'expression est $3x + 4$."
    ),
    tags: ["seconde", "maths", "expressions", "modeliser", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_mod_fixed_5",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 3,
    theme: "neutral",
    text: "Comment s'écrit « le double de la somme de $x$ et $3$ » ?",
    format: "qcm",
    choices: ["$2(x + 3)$", "$2x + 3$", "$2x + 6x$", "$x + 6$"],
    expected: ["$2(x + 3)$"],
    comparator: "mcq_exact",
    hint: "On forme d'abord la somme $(x+3)$, puis on double.",
    explanation: exp(
      "« La somme de $x$ et $3$ » se met entre parenthèses : $(x+3)$.",
      "« Le double » multiplie le tout par $2$.",
      "$2 \\times (x + 3) = 2(x + 3)$.",
      "L'expression est $2(x + 3)$."
    ),
    tags: ["seconde", "maths", "expressions", "modeliser", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_mod_fixed_6",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 3,
    theme: "neutral",
    text: "Un rectangle a pour longueur $x$ et pour largeur $3$. Quelle expression donne son périmètre ?",
    format: "qcm",
    choices: ["$2x + 6$", "$3x$", "$x + 3$", "$2x + 3$"],
    expected: ["$2x + 6$"],
    comparator: "mcq_exact",
    hint: "Périmètre $= 2 \\times (\\text{longueur} + \\text{largeur})$.",
    explanation: exp(
      "Le périmètre d'un rectangle est $2(L + l)$.",
      "$2(x + 3) = 2x + 6$.",
      "On développe pour obtenir la forme réduite.",
      "Le périmètre est $2x + 6$."
    ),
    tags: ["seconde", "maths", "expressions", "modeliser", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_mod_fixed_7",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 4,
    theme: "neutral",
    text: "Quelle expression représente la somme de trois entiers consécutifs dont le premier est $n$ ?",
    format: "qcm",
    choices: ["$3n + 3$", "$3n$", "$n + 3$", "$3n + 6$"],
    expected: ["$3n + 3$"],
    comparator: "mcq_exact",
    hint: "Les trois entiers sont $n$, $n+1$ et $n+2$.",
    explanation: exp(
      "Trois entiers consécutifs s'écrivent $n$, $n+1$, $n+2$.",
      "On additionne : $n + (n+1) + (n+2)$.",
      "$= 3n + 3$.",
      "La somme est $3n + 3$."
    ),
    tags: ["seconde", "maths", "expressions", "modeliser", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_mod_fixed_8",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 4,
    theme: "neutral",
    text: "On choisit un nombre $x$, on le multiplie par $2$ puis on ajoute $5$. Quelle expression obtient-on ?",
    format: "qcm",
    choices: ["$2x + 5$", "$2(x + 5)$", "$x^2 + 5$", "$5x + 2$"],
    expected: ["$2x + 5$"],
    comparator: "mcq_exact",
    hint: "On suit l'ordre : $\\times 2$ puis $+ 5$.",
    explanation: exp(
      "On traduit chaque opération dans l'ordre.",
      "« Multiplié par $2$ » → $2x$ ; « ajoute $5$ » → $+ 5$.",
      "$2x + 5$.",
      "L'expression est $2x + 5$."
    ),
    tags: ["seconde", "maths", "expressions", "modeliser", "qcm"],
  },

  {
    kind: "template",
    id: "seconde_expr_mod_tpl_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 3,
    theme: "neutral",
    hint: "On multiplie d'abord, puis on ajoute.",
    tags: ["seconde", "maths", "expressions", "modeliser", "template"],
    generate: () => {
      const k = randomInt(2, 6);
      // Le coefficient et la constante doivent différer : sinon « on a
      // interverti les deux nombres » s'écrit comme la bonne réponse.
      const b = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== k))[0];
      const correct = `$${k}x + ${b}$`;
      const choices = makeChoices(correct, [
        `$${k}(x + ${b})$`,
        `$${b}x + ${k}$`,
        `$x + ${k + b}$`,
      ]);
      return {
        text: `Comment s'écrit « le produit de ${k} par $x$, augmenté de ${b} » ?`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "On traduit chaque opération dans l'ordre.",
          `« Le produit de ${k} par $x$ » → $${k}x$ ; « augmenté de ${b} » → $+ ${b}$.`,
          `$${k}x + ${b}$.`,
          `L'expression est $${k}x + ${b}$.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_expr_mod_tpl_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 2,
    theme: "neutral",
    hint: "Aire d'un rectangle = longueur × largeur.",
    tags: ["seconde", "maths", "expressions", "modeliser", "template"],
    generate: () => {
      const l = randomInt(2, 9);
      const correct = `$${l}x$`;
      const choices = [correct, `$x + ${l}$`, `$${2 * l}x$`, `$x^2$`];
      return {
        text: `Un rectangle a pour longueur $x$ et pour largeur ${l}. Quelle expression donne son aire ?`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "L'aire d'un rectangle est le produit longueur × largeur.",
          `On multiplie $x$ par ${l}.`,
          `$x \\times ${l} = ${l}x$.`,
          `L'aire est $${l}x$.`
        ),
      };
    },
  },

  /* ===================== EXPR_EXPRIMER_VARIABLE ===================== */

  {
    kind: "fixed",
    id: "seconde_expr_var_fixed_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 2,
    theme: "neutral",
    text: "Dans la formule $U = RI$, exprime $I$ en fonction de $U$ et $R$.",
    format: "qcm",
    choices: ["$I = \\dfrac{U}{R}$", "$I = U R$", "$I = \\dfrac{R}{U}$", "$I = U - R$"],
    expected: ["$I = \\dfrac{U}{R}$"],
    comparator: "mcq_exact",
    hint: "On divise les deux membres par $R$.",
    explanation: exp(
      "Pour isoler $I$, on divise par le facteur qui le multiplie.",
      "$U = RI$, on divise les deux membres par $R$.",
      "$\\dfrac{U}{R} = I$.",
      "$I = \\dfrac{U}{R}$."
    ),
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_var_fixed_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 2,
    theme: "neutral",
    text: "Dans la formule $d = vt$, exprime $t$ en fonction de $d$ et $v$.",
    format: "qcm",
    choices: ["$t = \\dfrac{d}{v}$", "$t = dv$", "$t = \\dfrac{v}{d}$", "$t = d - v$"],
    expected: ["$t = \\dfrac{d}{v}$"],
    comparator: "mcq_exact",
    hint: "On divise par $v$.",
    explanation: exp(
      "Pour isoler $t$, on divise par le facteur qui le multiplie.",
      "$d = vt$, on divise les deux membres par $v$.",
      "$\\dfrac{d}{v} = t$.",
      "$t = \\dfrac{d}{v}$."
    ),
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_var_fixed_3",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 3,
    theme: "neutral",
    text: "Dans la formule $V = abc$, exprime $c$ en fonction de $V$, $a$ et $b$.",
    format: "qcm",
    choices: ["$c = \\dfrac{V}{ab}$", "$c = Vab$", "$c = \\dfrac{ab}{V}$", "$c = V - ab$"],
    expected: ["$c = \\dfrac{V}{ab}$"],
    comparator: "mcq_exact",
    hint: "On divise par le produit $ab$.",
    explanation: exp(
      "Pour isoler $c$, on divise par tout ce qui le multiplie.",
      "$V = abc$, on divise les deux membres par $ab$.",
      "$\\dfrac{V}{ab} = c$.",
      "$c = \\dfrac{V}{ab}$."
    ),
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_var_fixed_4",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 3,
    theme: "neutral",
    text: "Dans $y = 2x + 3$, exprime $x$ en fonction de $y$.",
    format: "qcm",
    choices: ["$x = \\dfrac{y - 3}{2}$", "$x = \\dfrac{y}{2} - 3$", "$x = \\dfrac{y + 3}{2}$", "$x = 2y - 3$"],
    expected: ["$x = \\dfrac{y - 3}{2}$"],
    comparator: "mcq_exact",
    hint: "On soustrait $3$, puis on divise par $2$.",
    explanation: exp(
      "On isole $x$ en effectuant les opérations inverses.",
      "$y = 2x + 3 \\Rightarrow y - 3 = 2x$.",
      "On divise par $2$ : $x = \\dfrac{y - 3}{2}$.",
      "$x = \\dfrac{y - 3}{2}$."
    ),
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_var_fixed_5",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 4,
    theme: "neutral",
    text: "Dans la formule de l'aire d'un triangle $A = \\dfrac{b h}{2}$, exprime $h$.",
    format: "qcm",
    choices: ["$h = \\dfrac{2A}{b}$", "$h = \\dfrac{A}{2b}$", "$h = \\dfrac{2b}{A}$", "$h = 2Ab$"],
    expected: ["$h = \\dfrac{2A}{b}$"],
    comparator: "mcq_exact",
    hint: "Multiplie par $2$, puis divise par $b$.",
    explanation: exp(
      "On isole $h$ en deux étapes.",
      "$A = \\dfrac{bh}{2} \\Rightarrow 2A = bh$.",
      "On divise par $b$ : $h = \\dfrac{2A}{b}$.",
      "$h = \\dfrac{2A}{b}$."
    ),
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_var_fixed_6",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 4,
    theme: "neutral",
    text: "Dans le périmètre d'un cercle $C = 2\\pi r$, exprime $r$.",
    format: "qcm",
    choices: ["$r = \\dfrac{C}{2\\pi}$", "$r = \\dfrac{2\\pi}{C}$", "$r = 2\\pi C$", "$r = \\dfrac{C}{\\pi}$"],
    expected: ["$r = \\dfrac{C}{2\\pi}$"],
    comparator: "mcq_exact",
    hint: "On divise par $2\\pi$.",
    explanation: exp(
      "Pour isoler $r$, on divise par le facteur $2\\pi$.",
      "$C = 2\\pi r$, on divise les deux membres par $2\\pi$.",
      "$\\dfrac{C}{2\\pi} = r$.",
      "$r = \\dfrac{C}{2\\pi}$."
    ),
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_var_fixed_7",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 5,
    theme: "neutral",
    text: "Dans $ax + by = c$ (avec $b \\neq 0$), exprime $y$ en fonction de $x$.",
    format: "qcm",
    choices: ["$y = \\dfrac{c - ax}{b}$", "$y = \\dfrac{c + ax}{b}$", "$y = \\dfrac{c - ax}{a}$", "$y = c - ax$"],
    expected: ["$y = \\dfrac{c - ax}{b}$"],
    comparator: "mcq_exact",
    hint: "On isole $by$, puis on divise par $b$.",
    explanation: exp(
      "On isole le terme contenant $y$, puis on divise.",
      "$ax + by = c \\Rightarrow by = c - ax$.",
      "On divise par $b$ : $y = \\dfrac{c - ax}{b}$.",
      "$y = \\dfrac{c - ax}{b}$."
    ),
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_var_fixed_8",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 3,
    theme: "neutral",
    text: "Dans le périmètre d'un rectangle $P = 2(L + l)$, exprime $l$.",
    format: "qcm",
    choices: ["$l = \\dfrac{P}{2} - L$", "$l = P - 2L$", "$l = \\dfrac{P - L}{2}$", "$l = 2P - L$"],
    expected: ["$l = \\dfrac{P}{2} - L$"],
    comparator: "mcq_exact",
    hint: "Divise d'abord par $2$, puis soustrais $L$.",
    explanation: exp(
      "On isole $l$ étape par étape.",
      "$P = 2(L + l) \\Rightarrow \\dfrac{P}{2} = L + l$.",
      "On soustrait $L$ : $l = \\dfrac{P}{2} - L$.",
      "$l = \\dfrac{P}{2} - L$."
    ),
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "qcm"],
  },

  {
    kind: "template",
    id: "seconde_expr_var_tpl_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 4,
    theme: "neutral",
    hint: "Soustrais la constante, puis divise par le coefficient.",
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "template"],
    generate: () => {
      const a = randomInt(2, 6);
      const b = randomInt(1, 9);
      const correct = `$x = \\dfrac{y - ${b}}{${a}}$`;
      const choices = [
        correct,
        `$x = \\dfrac{y + ${b}}{${a}}$`,
        `$x = \\dfrac{y}{${a}} - ${b}$`,
        `$x = ${a}y - ${b}$`,
      ];
      return {
        text: `Dans $y = ${a}x + ${b}$, exprime $x$ en fonction de $y$.`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "On isole $x$ en effectuant les opérations inverses.",
          `$y = ${a}x + ${b} \\Rightarrow y - ${b} = ${a}x$.`,
          `On divise par ${a} : $x = \\dfrac{y - ${b}}{${a}}$.`,
          `$x = \\dfrac{y - ${b}}{${a}}$.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_expr_var_tpl_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_exprimer_variable",
    difficulty: 3,
    theme: "neutral",
    hint: "On divise par le facteur qui multiplie la variable cherchée.",
    tags: ["seconde", "maths", "expressions", "exprimer_variable", "template"],
    generate: () => {
      const correct = "$b = \\dfrac{A}{L}$";
      const choices = [correct, "$b = AL$", "$b = \\dfrac{L}{A}$", "$b = A - L$"];
      return {
        text: "Dans la formule de l'aire d'un rectangle $A = L \\times b$, exprime $b$.",
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Pour isoler $b$, on divise par le facteur qui le multiplie.",
          "$A = L \\times b$, on divise les deux membres par $L$.",
          "$\\dfrac{A}{L} = b$.",
          "$b = \\dfrac{A}{L}$."
        ),
      };
    },
  },

  /* ===================== EXPR_REDUIRE_SUBSTITUER ===================== */

  {
    kind: "fixed",
    id: "seconde_expr_red_fixed_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 1,
    theme: "neutral",
    text: "Réduis l'expression $3x + 2x$.",
    format: "qcm",
    choices: ["$5x$", "$6x$", "$5x^2$", "$6x^2$"],
    expected: ["$5x$"],
    comparator: "mcq_exact",
    hint: "On additionne les coefficients de $x$.",
    explanation: exp(
      "Réduire, c'est regrouper les termes semblables.",
      "$3x$ et $2x$ sont semblables : on ajoute les coefficients.",
      "$3 + 2 = 5$, donc $3x + 2x = 5x$.",
      "$3x + 2x = 5x$."
    ),
    tags: ["seconde", "maths", "expressions", "reduire", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_red_fixed_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 2,
    theme: "neutral",
    text: "Réduis l'expression $2x + 3 + x - 1$.",
    format: "qcm",
    choices: ["$3x + 2$", "$3x + 4$", "$2x + 2$", "$3x - 2$"],
    expected: ["$3x + 2$"],
    comparator: "mcq_exact",
    hint: "On regroupe les termes en $x$ d'un côté, les nombres de l'autre.",
    explanation: exp(
      "On regroupe les termes semblables.",
      "Termes en $x$ : $2x + x = 3x$ ; nombres : $3 - 1 = 2$.",
      "$3x + 2$.",
      "$2x + 3 + x - 1 = 3x + 2$."
    ),
    tags: ["seconde", "maths", "expressions", "reduire", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_red_fixed_3",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 2,
    theme: "neutral",
    text: "Réduis l'expression $5x - 2x + x$.",
    format: "qcm",
    choices: ["$4x$", "$3x$", "$8x$", "$4x^2$"],
    expected: ["$4x$"],
    comparator: "mcq_exact",
    hint: "$5 - 2 + 1 = 4$.",
    explanation: exp(
      "On additionne et soustrait les coefficients de $x$.",
      "$5 - 2 + 1 = 4$.",
      "$5x - 2x + x = 4x$.",
      "$5x - 2x + x = 4x$."
    ),
    tags: ["seconde", "maths", "expressions", "reduire", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_red_fixed_4",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 3,
    theme: "neutral",
    text: "Réduis l'expression $4x + 3 - x + 2$.",
    format: "qcm",
    choices: ["$3x + 5$", "$3x + 1$", "$5x + 5$", "$3x - 5$"],
    expected: ["$3x + 5$"],
    comparator: "mcq_exact",
    hint: "Termes en $x$ : $4x - x$ ; nombres : $3 + 2$.",
    explanation: exp(
      "On regroupe les termes semblables.",
      "Termes en $x$ : $4x - x = 3x$ ; nombres : $3 + 2 = 5$.",
      "$3x + 5$.",
      "$4x + 3 - x + 2 = 3x + 5$."
    ),
    tags: ["seconde", "maths", "expressions", "reduire", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_red_fixed_5",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 2,
    theme: "neutral",
    text: "Que vaut l'expression $3x + 1$ lorsque $x = 2$ ?",
    format: "short",
    expected: ["7"],
    comparator: "number_equal",
    hint: "On remplace $x$ par $2$.",
    explanation: exp(
      "Substituer, c'est remplacer la lettre par sa valeur.",
      "On remplace $x$ par $2$ : $3 \\times 2 + 1$.",
      "$= 6 + 1 = 7$.",
      "L'expression vaut $7$."
    ),
    tags: ["seconde", "maths", "expressions", "substituer", "short"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_red_fixed_6",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 3,
    theme: "neutral",
    text: "Que vaut l'expression $x^2 + 2x$ lorsque $x = -1$ ?",
    format: "short",
    expected: ["-1"],
    comparator: "number_equal",
    hint: "$(-1)^2 = 1$ et $2 \\times (-1) = -2$.",
    explanation: exp(
      "On remplace $x$ par $-1$ en respectant les signes.",
      "$(-1)^2 + 2 \\times (-1) = 1 - 2$.",
      "$= -1$.",
      "L'expression vaut $-1$."
    ),
    tags: ["seconde", "maths", "expressions", "substituer", "short"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_red_fixed_7",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 3,
    theme: "neutral",
    text: "Que vaut l'expression $2x^2 - 5$ lorsque $x = 3$ ?",
    format: "short",
    expected: ["13"],
    comparator: "number_equal",
    hint: "$x^2 = 9$, puis $2 \\times 9 - 5$.",
    explanation: exp(
      "On remplace $x$ par $3$.",
      "$2 \\times 3^2 - 5 = 2 \\times 9 - 5$.",
      "$= 18 - 5 = 13$.",
      "L'expression vaut $13$."
    ),
    tags: ["seconde", "maths", "expressions", "substituer", "short"],
  },

  {
    kind: "fixed",
    id: "seconde_expr_red_fixed_8",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 4,
    theme: "neutral",
    text: "Que vaut l'expression $x^2 - 3x$ lorsque $x = -2$ ?",
    format: "short",
    expected: ["10"],
    comparator: "number_equal",
    hint: "$(-2)^2 = 4$ et $-3 \\times (-2) = +6$.",
    explanation: exp(
      "On remplace $x$ par $-2$ en respectant les signes.",
      "$(-2)^2 - 3 \\times (-2) = 4 + 6$.",
      "$= 10$.",
      "L'expression vaut $10$."
    ),
    tags: ["seconde", "maths", "expressions", "substituer", "short"],
  },

  {
    kind: "template",
    id: "seconde_expr_red_tpl_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 2,
    theme: "neutral",
    hint: "On remplace $x$ par sa valeur.",
    tags: ["seconde", "maths", "expressions", "substituer", "template"],
    generate: () => {
      const a = randomInt(2, 6);
      const b = randomInt(1, 9);
      const v = randomInt(2, 6);
      const valeur = a * v + b;
      return {
        text: `Que vaut l'expression $${a}x + ${b}$ lorsque $x = ${v}$ ?`,
        format: "short",
        expected: [String(valeur)],
        comparator: "number_equal",
        explanation: exp(
          "Substituer, c'est remplacer la lettre par sa valeur.",
          `On remplace $x$ par $${v}$ : $${a} \\times ${v} + ${b}$.`,
          `$= ${a * v} + ${b} = ${valeur}$.`,
          `L'expression vaut $${valeur}$.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_expr_red_tpl_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 2,
    theme: "neutral",
    hint: "On additionne les coefficients de $x$.",
    tags: ["seconde", "maths", "expressions", "reduire", "template"],
    generate: () => {
      const a = randomInt(2, 6);
      // $2 + 2$ et $2 \times 2$ valent tous deux 4 : le piège « on a multiplié
      // au lieu d'additionner » devenait la bonne réponse.
      let b = randomInt(2, 6);
      while (a === 2 && b === 2) b = randomInt(2, 6);
      const correct = `$${a + b}x$`;
      const choices = makeChoices(correct, [
        `$${a * b}x$`,
        `$${a + b}x^2$`,
        `$${a + b}$`,
      ]);
      return {
        text: `Réduis l'expression $${a}x + ${b}x$.`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "On regroupe les termes semblables en additionnant les coefficients.",
          `$${a} + ${b} = ${a + b}$.`,
          `$${a}x + ${b}x = ${a + b}x$.`,
          `$${a}x + ${b}x = ${a + b}x$.`
        ),
      };
    },
  },

  /* ================= RENFORTS DU 10/09/2026 =================
   *
   * ⛔ LA NOTION LA PLUS MAIGRE DE LA SECONDE : 272 énoncés, contre 1 094 pour
   * les affines et 2 720 pour les vecteurs. Les trois micros passaient les
   * seuils, avec deux gabarits chacun — et deux GESTES DU PROGRAMME manquaient
   * entièrement :
   *
   * 1. ⛔ LE PROGRAMME DE CALCUL. Un seul item figé, alors que c'est l'exercice
   *    type du chapitre : on choisit un nombre, on enchaîne des opérations, et
   *    on démontre que le résultat suit une règle — quelle que soit la valeur
   *    de départ. C'est là que l'expression littérale montre à quoi elle sert.
   *
   * 2. ⛔ PROUVER OU RÉFUTER UNE ÉGALITÉ. Zéro item. Or c'est le geste logique
   *    du programme : une égalité vraie POUR TOUT x se démontre en réduisant
   *    les deux membres ; une égalité fausse se réfute par UN SEUL
   *    CONTRE-EXEMPLE. Les deux moitiés sont asymétriques, et c'est ce que
   *    l'élève doit comprendre.
   *
   * ⚠️ Et la substitution ne se généra it qu'en `ax + b` : jamais de carré, jamais
   * de valeur négative — alors que $x^2$ avec $x = -2$ est LE piège de signe.
   */

  {
    kind: "template",
    id: "seconde_expr_programme_calcul",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 4,
    theme: "neutral",
    hint: "On traduit chaque étape l'une après l'autre, en gardant $x$ comme nombre de départ.",
    tags: ["seconde", "maths", "expressions", "programme_calcul", "template"],
    generate: () => {
      const k = randomInt(2, 5);
      const b = randomInt(2, 9);
      const c = randomInt(1, 6);
      // « multiplier par k, ajouter b, puis retirer c » -> kx + (b - c)
      const d = b - c;
      const ecrire = (p: number, q: number) =>
        q === 0 ? `$${p}x$` : `$${p}x ${q < 0 ? "-" : "+"} ${Math.abs(q)}$`;
      const correct = ecrire(k, d);
      const choices = makeChoices(correct, [
        ecrire(k, b + c),
        ecrire(k, b),
        ecrire(k + b, -c),
        ecrire(k, c - b),
      ]);
      return {
        text:
          `Programme de calcul : « choisir un nombre, le multiplier par $${k}$, ` +
          `ajouter $${b}$, puis retirer $${c}$ ». ` +
          `Si le nombre choisi est $x$, quelle expression donne le résultat ?`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Un programme de calcul se traduit ÉTAPE PAR ÉTAPE, en gardant la lettre du nombre choisi.",
          "On écrit ce que devient $x$ après chaque instruction, sans jamais sauter d'étape.",
          `Multiplier par $${k}$ : $${k}x$. Ajouter $${b}$ : $${k}x + ${b}$. ` +
            `Retirer $${c}$ : $${k}x + ${b} - ${c}$, soit ${correct}.`,
          `Le résultat s'écrit ${correct}. ⭐ Une seule expression décrit le programme pour TOUTES les valeurs de départ.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_expr_programme_conclusion",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 5,
    theme: "neutral",
    hint: "Écrire l'expression du programme, la réduire, et regarder ce qu'il reste.",
    tags: ["seconde", "maths", "expressions", "programme_calcul", "raisonnement", "template"],
    generate: () => {
      // « ajouter a, multiplier par k, retirer k*a » -> k(x+a) - ka = kx.
      // Le programme rend donc TOUJOURS k fois le nombre de depart.
      const k = randomInt(2, 5);
      const a = randomInt(2, 8);
      const correct = `on obtient toujours $${k}$ fois le nombre choisi`;
      const choices = makeChoices(correct, [
        `on obtient toujours le nombre choisi augmenté de $${k}$`,
        `on obtient toujours $${k * a}$`,
        "le résultat dépend du nombre choisi, sans règle",
        `on obtient toujours $${k}$ fois le nombre choisi, augmenté de $${a}$`,
      ]);
      return {
        text:
          `Programme : « choisir un nombre, ajouter $${a}$, multiplier par $${k}$, ` +
          `puis retirer $${k * a}$ ». Que peut-on affirmer du résultat ?`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Pour démontrer qu'un programme suit une règle, on ne teste pas des exemples : on le traduit en expression littérale et on réduit.",
          "Quelques essais font DEVINER la règle ; seul le calcul littéral la DÉMONTRE, parce que $x$ représente n'importe quel nombre.",
          `Avec $x$ au départ : $x + ${a}$, puis $${k}(x + ${a}) = ${k}x + ${k * a}$, ` +
            `puis on retire $${k * a}$ : il reste $${k}x$.`,
          `On obtient toujours $${k}x$, c'est-à-dire $${k}$ fois le nombre choisi — quel que soit ce nombre.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_expr_contre_exemple",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 5,
    theme: "neutral",
    hint: "Pour montrer qu'une égalité est fausse, une seule valeur de $x$ suffit.",
    tags: ["seconde", "maths", "expressions", "contre_exemple", "raisonnement", "template"],
    generate: () => {
      // (x + a)^2 = x^2 + a^2 est FAUSSE : il manque le double produit.
      // On demande la valeur qui le prouve, et 0 ne le prouve PAS.
      const a = randomInt(2, 6);
      const v = randomInt(1, 5);
      const correct = `$x = ${v}$ : les deux membres ne donnent pas le même nombre`;
      const choices = makeChoices(correct, [
        "$x = 0$ : les deux membres donnent le même nombre",
        "aucune valeur ne peut le montrer, l'égalité est vraie",
        "il faudrait tester toutes les valeurs de $x$",
      ]);
      return {
        text:
          `On veut montrer que l'égalité $(x + ${a})^2 = x^2 + ${a * a}$ est FAUSSE. ` +
          `Quelle démarche convient ?`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Une égalité annoncée « pour tout $x$ » est fausse dès qu'UNE SEULE valeur la met en défaut.",
          "On cherche donc un contre-exemple : une valeur de $x$ pour laquelle les deux membres diffèrent.",
          `Avec $x = ${v}$ : à gauche $(${v} + ${a})^2 = ${(v + a) ** 2}$, à droite $${v * v} + ${a * a} = ${v * v + a * a}$. ` +
            `Les deux nombres diffèrent. ⚠️ $x = 0$ n'aurait rien prouvé : les deux membres y valent $${a * a}$.`,
          "Un seul contre-exemple suffit à réfuter. ⛔ En revanche, aucun nombre d'exemples ne suffirait à DÉMONTRER une égalité : pour cela, il faut le calcul littéral."
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_expr_prouver_egalite",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 4,
    theme: "neutral",
    hint: "On réduit les deux membres et on compare ce qu'on obtient.",
    tags: ["seconde", "maths", "expressions", "preuve", "raisonnement", "template"],
    generate: () => {
      const a = randomInt(2, 6);
      const b = randomInt(2, 7);
      // a(x + b) = ax + ab : VRAIE pour tout x. Une fois sur deux on propose la
      // version FAUSSE, ou le second terme est ax + b.
      const vraie = Math.random() < 0.5;
      const droite = vraie ? `${a}x + ${a * b}` : `${a}x + ${b}`;
      const correct = vraie
        ? "vraie pour tout $x$, et le calcul littéral le démontre"
        : "fausse : un contre-exemple suffit à le montrer";
      const choices = makeChoices(correct, [
        vraie
          ? "fausse : un contre-exemple suffit à le montrer"
          : "vraie pour tout $x$, et le calcul littéral le démontre",
        "vraie seulement pour $x = 0$",
        "on ne peut pas savoir sans connaître $x$",
      ]);
      return {
        text: `L'égalité $${a}(x + ${b}) = ${droite}$ est-elle vraie pour tout $x$ ?`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Une égalité littérale est vraie « pour tout $x$ » quand les deux membres se réduisent à la même expression.",
          "On développe le membre de gauche, puis on compare terme à terme.",
          `$${a}(x + ${b}) = ${a}x + ${a * b}$. ` +
            (vraie
              ? `C'est exactement le membre de droite : l'égalité tient pour tout $x$.`
              : `Or à droite on lit $${a}x + ${b}$, et $${a * b} \\neq ${b}$ : les deux membres diffèrent.`),
          vraie
            ? "Vraie pour tout $x$. ⭐ La distributivité multiplie le $b$ par $a$ lui aussi — c'est ce que l'écriture littérale rend visible."
            : `Fausse. ⛔ L'erreur est d'oublier de multiplier $${b}$ par $${a}$. Un contre-exemple, par exemple $x = 0$, donne $${a * b}$ contre $${b}$.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_expr_reduire_long",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 3,
    theme: "neutral",
    hint: "On regroupe d'un côté les termes en $x$, de l'autre les nombres seuls.",
    tags: ["seconde", "maths", "expressions", "reduire", "template"],
    generate: () => {
      const a = randomInt(2, 7);
      const b = randomInt(1, 9);
      const c = randomInt(1, 6);
      const d = randomInt(1, 8);
      const x = a - c;
      const n = b + d;
      // ⛔ ON N'ÉCRIT NI « 1x » NI « -1x ». Le coefficient 1 ne se note pas, et
      // le coefficient -1 s'écrit « -x ». Repéré en relisant les tirages : le
      // gabarit produisait « $-1x + 8$ », qui n'est pas une écriture de
      // mathématicien — et un élève qui recopie ça se le verra corriger.
      const terme = (p: number) => (p === 1 ? "x" : p === -1 ? "-x" : `${p}x`);
      const ecrire = (p: number, q: number) =>
        p === 0 ? `$${q}$` : `$${terme(p)} ${q < 0 ? "-" : "+"} ${Math.abs(q)}$`;
      const correct = ecrire(x, n);
      const choices = makeChoices(correct, [
        ecrire(a + c, n),
        ecrire(x, b - d),
        ecrire(a - c, b - d),
        `$${a + b - c + d}x$`,
      ]);
      return {
        text: `Réduis l'expression $${a}x + ${b} - ${c}x + ${d}$.`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Réduire, c'est regrouper les termes SEMBLABLES : les $x$ avec les $x$, les nombres avec les nombres.",
          "On additionne les coefficients des termes en $x$, puis les nombres seuls, séparément.",
          `Termes en $x$ : $${a}x - ${c}x = ${x}x$. Nombres : $${b} + ${d} = ${n}$.`,
          `${correct}. ⛔ On n'additionne JAMAIS un terme en $x$ avec un nombre seul : ils ne sont pas semblables.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_expr_substituer_carre",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_reduire_substituer",
    difficulty: 4,
    theme: "neutral",
    hint: "On met la valeur ENTRE PARENTHÈSES avant de l'élever au carré.",
    tags: ["seconde", "maths", "expressions", "substituer", "template"],
    generate: () => {
      // ⛔ La valeur est NEGATIVE une fois sur deux : c'est le piege de signe du
      // chapitre, et le gabarit d'origine ne tirait que des positifs.
      const v = [-4, -3, -2, -1, 2, 3, 4][randomInt(0, 6)];
      const k = randomInt(2, 5);
      const val = v * v + k * v;
      const correct = `$${val}$`;
      const choices = makeChoices(correct, [
        `$${-(v * v) + k * v}$`,
        `$${v * v - k * v}$`,
        `$${2 * v + k * v}$`,
        `$${v * v + k}$`,
      ]);
      return {
        text: `Que vaut l'expression $x^2 + ${k}x$ lorsque $x = ${v}$ ?`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Substituer, c'est remplacer la lettre par sa valeur — en gardant les parenthèses.",
          `On écrit $(${v})^2 + ${k} \\times (${v})$, et on calcule dans l'ordre.`,
          `$(${v})^2 = ${v * v}$` +
            (v < 0 ? " — un carré est POSITIF, même pour un nombre négatif" : "") +
            `, et $${k} \\times (${v}) = ${k * v}$. Total : $${val}$.`,
          `L'expression vaut $${val}$.` +
            (v < 0
              ? " ⛔ Sans les parenthèses, on écrirait $-" + String(v * v) + "$ au lieu de $" + String(v * v) + "$."
              : "")
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_expr_modeliser_aire",
    niveau: "seconde",
    matiere: "maths",
    notionId: "expressions_litterales_2de",
    microId: "expr_modeliser",
    difficulty: 4,
    theme: "neutral",
    hint: "L'aire d'un rectangle est le produit de ses deux dimensions — développer vient après.",
    tags: ["seconde", "maths", "expressions", "aire", "template"],
    generate: () => {
      const a = randomInt(2, 7);
      const correct = `$x^2 + ${a}x$`;
      const choices = makeChoices(correct, [
        `$x^2 + ${a}$`,
        `$2x + ${a}$`,
        `$${a}x$`,
        `$2x + ${2 * a}$`,
      ]);
      return {
        text:
          `Un rectangle a pour largeur $x$ et pour longueur $x + ${a}$. ` +
          `Quelle expression donne son AIRE, une fois développée ?`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "L'aire d'un rectangle est le produit de sa longueur par sa largeur.",
          "On écrit d'abord le produit, puis on développe.",
          `Aire $= x(x + ${a}) = x^2 + ${a}x$.`,
          `L'aire vaut $x^2 + ${a}x$. ⛔ Le piège est de répondre $2x + ${2 * a}$, qui est le PÉRIMÈTRE : lire l'énoncé décide, pas l'habitude.`
        ),
      };
    },
  },
];
