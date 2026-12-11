// lib/tutor-v4/questionBank/seconde/maths/fonction-variations.bank.ts
//
// Chapitre : Variations et extremums (notion fonction_variations_extremums)
//
// REGLE DE DESIGN (option D) : fixed=remarquable/definition, templates dominants,
// QCM-raisonnement, short numerique (calculatrice dispo), pas d'open.
// Canvas : "fonctionGraphique" (courbe quadratique = parabole) pour lire variations/extremum.
//
// microSkills (>= 10 items chacun, difficultes 1->5) :
//   variation_tableau   — Lire un tableau de variations
//   variation_croissance— Croissance / decroissance sur un intervalle
//   variation_extremum  — Identifier minimum et maximum

import type { TutorBankItemV4, CanvasFigure } from "@/lib/tutor-v4/types";
import { ent, gabaritVf, ligneBrisee, nbL, pile, repere, sommetsAuHasard, un, vf } from "./vf-dessin";

function shuffle<T>(arr: readonly T[]): T[] {
  const copie = [...arr];
  for (let i = copie.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

/** Quatre propositions distinctes, melangees. */
function makeChoices(correct: string, wrongs: readonly string[]) {
  const distracteurs = shuffle(
    Array.from(new Set(wrongs)).filter((w) => w !== correct),
  ).slice(0, 3);
  return shuffle([correct, ...distracteurs]);
}

/**
 * Une parabole dont on CHOISIT le sommet : $f(x) = a(x - \alpha)^2 + \beta$.
 *
 * ⛔ Les bornes du canvas sont fixes (x de -5 a 5, y de -6 a 6) : le sommet doit
 * y tenir, sinon le changement de sens sort du cadre et le dessin ne montre plus
 * ce que l'enonce demande de lire.
 */
function paraboleSommet(a: number, alpha: number, beta: number): CanvasFigure {
  return parabole(a, -2 * a * alpha, a * alpha * alpha + beta, {
    x: alpha,
    y: beta,
    label: "S",
  });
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

// Parabole y = a x^2 + b x + c, avec sommet mis en evidence.
function parabole(
  a: number,
  b: number,
  c: number,
  sommet?: { x: number; y: number; label?: string }
): CanvasFigure {
  const convexe = a > 0;
  return {
    kind: "fonctionGraphique",
    size: { width: 300, height: 300 },
    xmin: -5,
    xmax: 5,
    ymin: convexe ? -2 : -6,
    ymax: convexe ? 6 : 6,
    grille: true,
    courbes: [{ id: "f", type: "quadratique", a, b, c, couleur: "#2563eb" }],
    misesEnEvidence: sommet
      ? [{ point: { x: sommet.x, y: sommet.y, label: sommet.label ?? "S", couleur: "#dc2626" } }]
      : undefined,
  };
}

// =====================================================================
// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN (comme du CP à la 4e).
// Frédéric : « trop de phrases ; il manque des questions courtes, style vrai
// ou faux, avec dessin » ; « il y a des élèves faibles » ; « adapte le même
// système de la terminale jusqu'au CP ». Une phrase courte, la réponse se LIT
// sur la courbe (ligne brisée à sommets entiers) ou sur le tableau de variations.
// Aides : ./vf-dessin.ts ; correcteur : correcteurs/vf-fonction-variations.ts.
// =====================================================================
const gabVfVar = gabaritVf("seconde", "fonction_variations_extremums");
type Sommet = { x: number; y: number };
const dessinVar = (s: Sommet[]) => ({ ...repere(-5, 5, -5, 5, [ligneBrisee("f", s)]), titre: "Courbe de f" }) as CanvasFigure;
/** Le sens de la ligne brisée entre a et b : « croissante », « décroissante » ou « aucun ». */
function sensBrisee(s: Sommet[], a: number, b: number): string {
  const y = (x: number) => s.find((p) => p.x === x)!.y;
  const pas: number[] = [];
  for (let x = a; x < b; x++) pas.push(y(x + 1) - y(x));
  return pas.every((d) => d > 0) ? "croissante" : pas.every((d) => d < 0) ? "décroissante" : "aucun";
}
/** ★1 : f croissante (ou décroissante) sur [a ; b] ? Pièges : le sens contraire, un intervalle qui passe un sommet. */
function genVfVarSens() {
  const s = sommetsAuHasard(-4, 4, -5, 5);
  const cas: { a: number; b: number; sens: string }[] = [];
  for (let a = -4; a <= 3; a++) for (let b = a + 1; b <= Math.min(4, a + 3); b++) cas.push({ a, b, sens: sensBrisee(s, a, b) });
  const vrai = pile();
  const c = vrai ? un(cas.filter((k) => k.sens !== "aucun")) : un(cas);
  const mot = vrai ? c.sens : c.sens === "croissante" ? "décroissante" : c.sens === "décroissante" ? "croissante" : un(["croissante", "décroissante"]);
  const dit = c.sens === "aucun" ? "monte puis descend (ou l'inverse)" : c.sens === "croissante" ? "monte tout le long" : "descend tout le long";
  return vf(`Vrai ou faux : $f$ est ${mot} sur $[${nbL(c.a)} ; ${nbL(c.b)}]$.`, vrai, `De $x = ${nbL(c.a)}$ à $x = ${nbL(c.b)}$, la courbe ${dit}.`, dessinVar(s));
}
/** ★1-★2 : le maximum (minimum) vaut k ? atteint en x = a ? Pièges : l'abscisse pour la valeur, l'autre extremum. */
function genVfVarExtremum() {
  const s = sommetsAuHasard(-4, 4, -5, 5);
  const ys = s.map((p) => p.y);
  const max = pile();
  const mot = max ? "maximum" : "minimum";
  const juste = max ? Math.max(...ys) : Math.min(...ys);
  const autre = max ? Math.min(...ys) : Math.max(...ys);
  const ou = s.filter((p) => p.y === juste).map((p) => p.x);
  const vrai = pile();
  const expl = `Le point le plus ${max ? "haut" : "bas"} de la courbe a pour ordonnée $${nbL(juste)}$, atteinte en $x = ${ou.map(nbL).join("$ et $x = ")}$.`;
  if (pile()) {
    // La valeur du maximum.
    const faux = [ou[0], autre, max ? juste - 1 : juste + 1].filter((v) => v !== juste);
    const k = vrai ? juste : un(faux);
    return vf(`Vrai ou faux : le ${mot} de $f$ sur $[-4 ; 4]$ est $${nbL(k)}$.`, vrai, expl, dessinVar(s));
  }
  // Où il est atteint.
  const faux = [juste, ...s.filter((p) => p.y === autre).map((p) => p.x), ent(-4, 4)].filter((x) => Math.abs(x) <= 4 && !ou.includes(x));
  const a = vrai || !faux.length ? un(ou) : un(faux);
  return vf(`Vrai ou faux : $f$ atteint son ${mot} en $x = ${nbL(a)}$.`, ou.includes(a), expl, dessinVar(s));
}
/** Un tableau de variations à 4 bornes, sens alternés. */
function tableauVar() {
  const bornes = [-5, ent(-3, -1), ent(1, 3), 5];
  let v = ent(-3, 3);
  const monte0 = pile();
  const valeurs = [v];
  for (let i = 0; i < 3; i++) {
    const monte = i % 2 === 0 ? monte0 : !monte0;
    v = monte ? v + ent(2, 5) : v - ent(2, 5);
    valeurs.push(v);
  }
  const cv = { kind: "tableau_variations", titre: "Variations de f", bornes: bornes.map(nbL), variations: { label: "f(x)", valeurs: valeurs.map(nbL) } } as CanvasFigure;
  return { bornes, valeurs, cv };
}
/** ★1 : lire le sens sur le tableau. Piège : le sens contraire. */
function genVfVarTabSens() {
  const { bornes, valeurs, cv } = tableauVar();
  const i = ent(0, 2);
  const sens = valeurs[i + 1] > valeurs[i] ? "croissante" : "décroissante";
  const vrai = pile();
  const mot = vrai ? sens : sens === "croissante" ? "décroissante" : "croissante";
  return vf(
    `Vrai ou faux : $f$ est ${mot} sur $[${nbL(bornes[i])} ; ${nbL(bornes[i + 1])}]$.`,
    vrai,
    `Sur $[${nbL(bornes[i])} ; ${nbL(bornes[i + 1])}]$, la flèche ${sens === "croissante" ? "monte" : "descend"} : $f$ y est ${sens}.`,
    cv,
  );
}
/** ★2 : comparer f(u) et f(w) dans un même intervalle. Piège : garder l'ordre quand f décroît. */
function genVfVarTabComparer() {
  const { bornes, valeurs, cv } = tableauVar();
  const i = ent(0, 2);
  const u = ent(bornes[i], bornes[i + 1] - 1);
  const w = ent(u + 1, bornes[i + 1]);
  const monte = valeurs[i + 1] > valeurs[i];
  const signe = pile() ? "<" : ">";
  const vrai = signe === "<" ? monte : !monte;
  return vf(
    `Vrai ou faux : $f(${nbL(u)}) ${signe} f(${nbL(w)})$.`,
    vrai,
    `$${nbL(u)}$ et $${nbL(w)}$ sont dans $[${nbL(bornes[i])} ; ${nbL(bornes[i + 1])}]$, où $f$ est ${monte ? "croissante : elle garde l'ordre, $f(" + nbL(u) + ") < f(" + nbL(w) + ")$" : "décroissante : elle renverse l'ordre, $f(" + nbL(u) + ") > f(" + nbL(w) + ")$"}.`,
    cv,
  );
}

export const fonctionVariationsBank: TutorBankItemV4[] = [
  gabVfVar("seconde_var_tpl_vf_sens", "variation_croissance", 1, "Suis la courbe de gauche à droite : si elle monte tout le long, f est croissante.", genVfVarSens),
  gabVfVar("seconde_var_tpl_vf_extremum", "variation_extremum", 2, "Le maximum est l'ordonnée du point le plus haut ; il est atteint à son abscisse.", genVfVarExtremum),
  gabVfVar("seconde_var_tpl_vf_tab_sens", "variation_tableau", 1, "Une flèche qui monte : f est croissante sur cet intervalle.", genVfVarTabSens),
  gabVfVar("seconde_var_tpl_vf_tab_comparer", "variation_tableau", 2, "Croissante : l'ordre est gardé. Décroissante : l'ordre est renversé.", genVfVarTabComparer),
  /* ===================== VARIATION_TABLEAU ===================== */

  {
    kind: "fixed",
    id: "seconde_var_tab_fixed_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 1,
    theme: "neutral",
    text: "Dans un tableau de variations, une flèche qui monte signifie que la fonction est :",
    format: "qcm",
    choices: ["croissante", "décroissante", "constante", "nulle"],
    expected: ["croissante"],
    comparator: "mcq_exact",
    hint: "La flèche monte → les valeurs augmentent.",
    explanation: exp(
      "Le tableau de variations résume le sens de variation avec des flèches.",
      "Une flèche montante indique que $f(x)$ augmente quand $x$ augmente.",
      "C'est la définition d'une fonction croissante.",
      "La fonction est croissante."
    ),
    tags: ["seconde", "maths", "fonctions", "variations", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_tab_fixed_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 1,
    theme: "neutral",
    text: "Dans un tableau de variations, une flèche qui descend signifie que la fonction est :",
    format: "qcm",
    choices: ["décroissante", "croissante", "constante", "positive"],
    expected: ["décroissante"],
    comparator: "mcq_exact",
    hint: "La flèche descend → les valeurs diminuent.",
    explanation: exp(
      "Une flèche descendante indique que $f(x)$ diminue quand $x$ augmente.",
      "On lit le sens de la flèche.",
      "C'est la définition d'une fonction décroissante.",
      "La fonction est décroissante."
    ),
    tags: ["seconde", "maths", "fonctions", "variations", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_tab_fixed_3",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 3,
    theme: "neutral",
    text: "Une fonction est croissante puis décroissante. Au point de changement, elle admet un :",
    format: "qcm",
    choices: ["maximum", "minimum", "antécédent", "zéro"],
    expected: ["maximum"],
    comparator: "mcq_exact",
    hint: "Elle monte puis descend : le sommet est en haut.",
    explanation: exp(
      "Le changement de sens correspond à un extremum.",
      "Croissante puis décroissante : la courbe atteint un sommet.",
      "C'est un maximum.",
      "Elle admet un maximum."
    ),
    tags: ["seconde", "maths", "fonctions", "variations", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_tab_fixed_4",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 3,
    theme: "neutral",
    text: "Une fonction est décroissante puis croissante. Au point de changement, elle admet un :",
    format: "qcm",
    choices: ["minimum", "maximum", "antécédent", "zéro"],
    expected: ["minimum"],
    comparator: "mcq_exact",
    hint: "Elle descend puis monte : le sommet est en bas.",
    explanation: exp(
      "Le changement de sens correspond à un extremum.",
      "Décroissante puis croissante : la courbe atteint un creux.",
      "C'est un minimum.",
      "Elle admet un minimum."
    ),
    tags: ["seconde", "maths", "fonctions", "variations", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_tab_fixed_5",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 3,
    theme: "neutral",
    text: "D'après la courbe ci-dessous, la fonction est-elle croissante ou décroissante sur $[0\\,;5]$ ?",
    format: "qcm",
    choices: ["Croissante", "Décroissante", "Constante", "Les deux"],
    expected: ["Croissante"],
    comparator: "mcq_exact",
    canvas: parabole(1, 0, 0, { x: 0, y: 0, label: "S" }),
    hint: "À droite du sommet $(0\\,;0)$, la parabole monte.",
    explanation: exp(
      "On lit le sens de variation sur la courbe.",
      "À droite du sommet $(0\\,;0)$, la courbe de $x^2$ monte.",
      "Sur $[0\\,;5]$, elle est donc croissante.",
      "La fonction est croissante sur $[0\\,;5]$."
    ),
    tags: ["seconde", "maths", "fonctions", "variations", "canvas", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_tab_fixed_6",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 2,
    theme: "neutral",
    text: "À quoi sert un tableau de variations ?",
    format: "qcm",
    choices: [
      "À résumer le sens de variation et les extremums d'une fonction",
      "À calculer une moyenne",
      "À tracer un cercle",
      "À factoriser une expression",
    ],
    expected: ["À résumer le sens de variation et les extremums d'une fonction"],
    comparator: "mcq_exact",
    hint: "Flèches montantes/descendantes + valeurs aux bornes.",
    explanation: exp(
      "Le tableau de variations synthétise le comportement de la fonction.",
      "Il indique où elle croît, décroît, et ses extremums.",
      "C'est un résumé visuel pratique.",
      "Il résume le sens de variation et les extremums."
    ),
    tags: ["seconde", "maths", "fonctions", "variations", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_tab_fixed_7",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 3,
    theme: "neutral",
    text: "Une fonction est croissante sur $]-\\infty\\,;2]$ puis décroissante sur $[2\\,;+\\infty[$. En $x = 2$, que vaut-il mieux dire ?",
    format: "qcm",
    choices: ["$f$ admet un maximum en $2$", "$f$ admet un minimum en $2$", "$f$ s'annule en $2$", "$f$ est constante"],
    expected: ["$f$ admet un maximum en $2$"],
    comparator: "mcq_exact",
    hint: "Croissante puis décroissante → sommet en haut.",
    explanation: exp(
      "On lit le changement de sens à $x = 2$.",
      "Croissante avant, décroissante après : la courbe culmine en $2$.",
      "C'est un maximum.",
      "$f$ admet un maximum en $2$."
    ),
    tags: ["seconde", "maths", "fonctions", "variations", "raisonnement", "qcm"],
  },

  {
    kind: "template",
    id: "seconde_var_tab_tpl_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 3,
    theme: "neutral",
    hint: "Croissante puis décroissante → maximum ; l'inverse → minimum.",
    tags: ["seconde", "maths", "fonctions", "variations", "template"],
    generate: () => {
      const maxi = Math.random() < 0.5;
      const correct = maxi ? "un maximum" : "un minimum";
      const choices = ["un maximum", "un minimum", "un antécédent", "un zéro"];
      const sens = maxi ? "croissante puis décroissante" : "décroissante puis croissante";
      return {
        text: `Une fonction est ${sens}. Au changement de sens, elle admet :`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Un changement de sens donne un extremum.",
          `${sens.charAt(0).toUpperCase() + sens.slice(1)} : on regarde la forme.`,
          maxi ? "Le sommet est en haut → maximum." : "Le creux est en bas → minimum.",
          `Elle admet ${correct}.`
        ),
      };
    },
  },

  {
    kind: "fixed",
    id: "seconde_var_tab_fixed_8",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 4,
    theme: "neutral",
    text: "D'après la courbe ci-dessous, sur quel intervalle la fonction est-elle décroissante ?",
    format: "qcm",
    choices: ["$]-\\infty\\,;0]$", "$[0\\,;+\\infty[$", "$\\mathbb{R}$", "Nulle part"],
    expected: ["$]-\\infty\\,;0]$"],
    comparator: "mcq_exact",
    canvas: parabole(1, 0, 0, { x: 0, y: 0, label: "S" }),
    hint: "À gauche du sommet $(0\\,;0)$, la parabole descend.",
    explanation: exp(
      "On lit le sens de variation à gauche du sommet.",
      "Avant $0$, la courbe de $x^2$ descend.",
      "Elle est donc décroissante sur $]-\\infty\\,;0]$.",
      "Décroissante sur $]-\\infty\\,;0]$."
    ),
    tags: ["seconde", "maths", "fonctions", "variations", "canvas", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_tab_fixed_9",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 2,
    theme: "neutral",
    text: "Une fonction constante sur un intervalle se représente dans le tableau de variations par :",
    format: "qcm",
    choices: ["une flèche horizontale (ou un trait)", "une flèche montante", "une flèche descendante", "deux flèches"],
    expected: ["une flèche horizontale (ou un trait)"],
    comparator: "mcq_exact",
    hint: "Constante = ne monte ni ne descend.",
    explanation: exp(
      "Une fonction constante garde la même valeur.",
      "Elle ne monte ni ne descend.",
      "On la représente par un trait horizontal.",
      "Une flèche horizontale."
    ),
    tags: ["seconde", "maths", "fonctions", "variations", "raisonnement", "qcm"],
  },

  /* ===================== VARIATION_CROISSANCE ===================== */

  {
    kind: "fixed",
    id: "seconde_var_cr_fixed_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_croissance",
    difficulty: 1,
    theme: "neutral",
    text: "Une fonction est croissante sur un intervalle si, quand $x$ augmente :",
    format: "qcm",
    choices: ["$f(x)$ augmente", "$f(x)$ diminue", "$f(x)$ reste constant", "$f(x)$ devient nul"],
    expected: ["$f(x)$ augmente"],
    comparator: "mcq_exact",
    hint: "Croissante = monte.",
    explanation: exp(
      "La croissance décrit le lien entre $x$ et $f(x)$.",
      "Croissante : à $x$ plus grand correspond $f(x)$ plus grand.",
      "Donc $f(x)$ augmente avec $x$.",
      "$f(x)$ augmente."
    ),
    tags: ["seconde", "maths", "fonctions", "croissance", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_cr_fixed_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_croissance",
    difficulty: 1,
    theme: "neutral",
    text: "Une fonction est décroissante sur un intervalle si, quand $x$ augmente :",
    format: "qcm",
    choices: ["$f(x)$ diminue", "$f(x)$ augmente", "$f(x)$ reste constant", "$f(x)$ double"],
    expected: ["$f(x)$ diminue"],
    comparator: "mcq_exact",
    hint: "Décroissante = descend.",
    explanation: exp(
      "La décroissance décrit le lien entre $x$ et $f(x)$.",
      "Décroissante : à $x$ plus grand correspond $f(x)$ plus petit.",
      "Donc $f(x)$ diminue quand $x$ augmente.",
      "$f(x)$ diminue."
    ),
    tags: ["seconde", "maths", "fonctions", "croissance", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_cr_fixed_3",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_croissance",
    difficulty: 2,
    theme: "neutral",
    text: "Sur quel intervalle la fonction carré $f(x) = x^2$ est-elle croissante ?",
    format: "qcm",
    choices: ["$[0\\,;+\\infty[$", "$]-\\infty\\,;0]$", "$\\mathbb{R}$", "$[-1\\,;1]$"],
    expected: ["$[0\\,;+\\infty[$"],
    comparator: "mcq_exact",
    canvas: parabole(1, 0, 0, { x: 0, y: 0, label: "S" }),
    hint: "À droite de $0$, la parabole monte.",
    explanation: exp(
      "On observe la parabole $y = x^2$.",
      "À droite du sommet $(0\\,;0)$, elle monte.",
      "Elle est croissante sur $[0\\,;+\\infty[$.",
      "Croissante sur $[0\\,;+\\infty[$."
    ),
    tags: ["seconde", "maths", "fonctions", "croissance", "canvas", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_cr_fixed_4",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_croissance",
    difficulty: 2,
    theme: "neutral",
    text: "Sur quel intervalle la fonction carré $f(x) = x^2$ est-elle décroissante ?",
    format: "qcm",
    choices: ["$]-\\infty\\,;0]$", "$[0\\,;+\\infty[$", "$\\mathbb{R}$", "Nulle part"],
    expected: ["$]-\\infty\\,;0]$"],
    comparator: "mcq_exact",
    canvas: parabole(1, 0, 0, { x: 0, y: 0, label: "S" }),
    hint: "À gauche de $0$, la parabole descend.",
    explanation: exp(
      "On observe la parabole $y = x^2$.",
      "À gauche du sommet $(0\\,;0)$, elle descend.",
      "Elle est décroissante sur $]-\\infty\\,;0]$.",
      "Décroissante sur $]-\\infty\\,;0]$."
    ),
    tags: ["seconde", "maths", "fonctions", "croissance", "canvas", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_cr_fixed_5",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_croissance",
    difficulty: 3,
    theme: "neutral",
    text: "Une fonction affine $f(x) = ax + b$ est croissante lorsque :",
    format: "qcm",
    choices: ["$a > 0$", "$a < 0$", "$b > 0$", "$b < 0$"],
    expected: ["$a > 0$"],
    comparator: "mcq_exact",
    hint: "Le signe du coefficient directeur donne le sens.",
    explanation: exp(
      "Pour une fonction affine, le sens dépend du coefficient directeur $a$.",
      "Si $a > 0$, la droite monte.",
      "Donc $f$ est croissante quand $a > 0$.",
      "$f$ est croissante lorsque $a > 0$."
    ),
    tags: ["seconde", "maths", "fonctions", "croissance", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_cr_fixed_6",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_croissance",
    difficulty: 3,
    theme: "neutral",
    text: "La fonction $f(x) = -x^2$ (parabole tournée vers le bas) est croissante sur :",
    format: "qcm",
    choices: ["$]-\\infty\\,;0]$", "$[0\\,;+\\infty[$", "$\\mathbb{R}$", "Nulle part"],
    expected: ["$]-\\infty\\,;0]$"],
    comparator: "mcq_exact",
    canvas: parabole(-1, 0, 0, { x: 0, y: 0, label: "S" }),
    hint: "Avant le sommet $(0\\,;0)$, la courbe monte.",
    explanation: exp(
      "La parabole $-x^2$ monte puis descend (sommet en haut).",
      "Avant $0$, elle monte.",
      "Elle est croissante sur $]-\\infty\\,;0]$.",
      "Croissante sur $]-\\infty\\,;0]$."
    ),
    tags: ["seconde", "maths", "fonctions", "croissance", "canvas", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_cr_fixed_7",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_croissance",
    difficulty: 2,
    theme: "neutral",
    text: "« Monotone sur un intervalle » signifie que la fonction :",
    format: "qcm",
    choices: [
      "garde le même sens de variation (toujours croissante ou toujours décroissante)",
      "change de sens plusieurs fois",
      "est constante",
      "est positive",
    ],
    expected: ["garde le même sens de variation (toujours croissante ou toujours décroissante)"],
    comparator: "mcq_exact",
    hint: "Monotone = un seul sens.",
    explanation: exp(
      "« Monotone » qualifie une variation d'un seul tenant.",
      "La fonction est soit croissante, soit décroissante sur tout l'intervalle.",
      "Elle ne change pas de sens.",
      "Elle garde le même sens de variation."
    ),
    tags: ["seconde", "maths", "fonctions", "croissance", "raisonnement", "qcm"],
  },

  {
    kind: "template",
    id: "seconde_var_cr_tpl_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_croissance",
    difficulty: 3,
    theme: "neutral",
    hint: "Affine : croissante si $a>0$, décroissante si $a<0$.",
    tags: ["seconde", "maths", "fonctions", "croissance", "template"],
    generate: () => {
      const a = randomInt(-5, 5) || 2;
      const croissante = a > 0;
      const correct = croissante ? "croissante" : "décroissante";
      const choices = ["croissante", "décroissante", "constante", "ni l'une ni l'autre"];
      const b = randomInt(-4, 4);
      const sb = b >= 0 ? `+ ${b}` : `- ${-b}`;
      return {
        text: `La fonction affine $f(x) = ${a}x ${sb}$ est :`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Le sens d'une fonction affine dépend du signe de $a$.",
          `Ici $a = ${a}$, qui est ${croissante ? "positif" : "négatif"}.`,
          croissante ? "Donc la droite monte." : "Donc la droite descend.",
          `$f$ est ${correct}.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_var_cr_tpl_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_croissance",
    difficulty: 2,
    theme: "neutral",
    hint: "Croissante : $f(x)$ augmente avec $x$.",
    tags: ["seconde", "maths", "fonctions", "croissance", "raisonnement", "template"],
    generate: () => {
      const croissante = Math.random() < 0.5;
      const correct = croissante ? "$f(x)$ augmente" : "$f(x)$ diminue";
      const choices = ["$f(x)$ augmente", "$f(x)$ diminue", "$f(x)$ est constant", "$f(x)$ s'annule"];
      const mot = croissante ? "croissante" : "décroissante";
      return {
        text: `Si $f$ est ${mot} sur un intervalle, alors quand $x$ augmente :`,
        format: "qcm",
        choices,
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "On traduit le sens de variation.",
          `${mot.charAt(0).toUpperCase() + mot.slice(1)} décrit le comportement de $f(x)$.`,
          croissante ? "$f(x)$ augmente avec $x$." : "$f(x)$ diminue quand $x$ augmente.",
          correct + "."
        ),
      };
    },
  },

  /* ===================== VARIATION_EXTREMUM ===================== */

  {
    kind: "fixed",
    id: "seconde_var_ext_fixed_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 2,
    theme: "neutral",
    text: "Le minimum d'une fonction sur un intervalle est :",
    format: "qcm",
    choices: [
      "la plus petite valeur prise par $f(x)$",
      "la plus petite valeur de $x$",
      "le point d'intersection avec l'axe des abscisses",
      "la pente la plus faible",
    ],
    expected: ["la plus petite valeur prise par $f(x)$"],
    comparator: "mcq_exact",
    hint: "Extremum = valeur de $f(x)$, pas de $x$.",
    explanation: exp(
      "Un extremum est une valeur prise par la fonction.",
      "Le minimum est la plus petite ordonnée atteinte.",
      "C'est une valeur de $f(x)$, pas de $x$.",
      "C'est la plus petite valeur prise par $f(x)$."
    ),
    tags: ["seconde", "maths", "fonctions", "extremum", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_ext_fixed_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 2,
    theme: "neutral",
    text: "La fonction carré $f(x) = x^2$ admet un minimum. Quelle est sa valeur ?",
    format: "short",
    expected: ["0"],
    comparator: "number_equal",
    canvas: parabole(1, 0, 0, { x: 0, y: 0, label: "S" }),
    hint: "Le sommet de la parabole est en $(0\\,;0)$.",
    explanation: exp(
      "Le minimum est l'ordonnée du sommet.",
      "Le sommet de $y = x^2$ est $(0\\,;0)$.",
      "Le minimum vaut donc $0$.",
      "Le minimum est $0$."
    ),
    tags: ["seconde", "maths", "fonctions", "extremum", "canvas", "short"],
  },

  {
    kind: "fixed",
    id: "seconde_var_ext_fixed_3",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 2,
    theme: "neutral",
    text: "Pour quelle valeur de $x$ la fonction $f(x) = x^2$ atteint-elle son minimum ?",
    format: "short",
    expected: ["0"],
    comparator: "number_equal",
    hint: "Abscisse du sommet.",
    explanation: exp(
      "Le minimum est atteint à l'abscisse du sommet.",
      "Le sommet de $y = x^2$ est en $x = 0$.",
      "Donc le minimum est atteint en $0$.",
      "En $x = 0$."
    ),
    tags: ["seconde", "maths", "fonctions", "extremum", "short"],
  },

  {
    kind: "fixed",
    id: "seconde_var_ext_fixed_4",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 3,
    theme: "neutral",
    text: "La fonction $f(x) = -x^2 + 4$ admet un maximum. Quelle est sa valeur ?",
    format: "short",
    expected: ["4"],
    comparator: "number_equal",
    canvas: parabole(-1, 0, 4, { x: 0, y: 4, label: "S" }),
    hint: "Le sommet est en $(0\\,;4)$.",
    explanation: exp(
      "La parabole est tournée vers le bas : elle a un maximum.",
      "Le sommet de $-x^2 + 4$ est $(0\\,;4)$.",
      "Le maximum vaut donc $4$.",
      "Le maximum est $4$."
    ),
    tags: ["seconde", "maths", "fonctions", "extremum", "canvas", "short"],
  },

  {
    kind: "fixed",
    id: "seconde_var_ext_fixed_5",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 3,
    theme: "neutral",
    text: "Une parabole tournée vers le haut ($a > 0$) admet :",
    format: "qcm",
    choices: ["un minimum", "un maximum", "ni l'un ni l'autre", "les deux"],
    expected: ["un minimum"],
    comparator: "mcq_exact",
    hint: "Vers le haut = creux en bas.",
    explanation: exp(
      "Une parabole vers le haut a la forme d'une vallée.",
      "Son sommet est le point le plus bas.",
      "Elle admet donc un minimum.",
      "Elle admet un minimum."
    ),
    tags: ["seconde", "maths", "fonctions", "extremum", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_ext_fixed_6",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 3,
    theme: "neutral",
    text: "Une parabole tournée vers le bas ($a < 0$) admet :",
    format: "qcm",
    choices: ["un maximum", "un minimum", "ni l'un ni l'autre", "les deux"],
    expected: ["un maximum"],
    comparator: "mcq_exact",
    hint: "Vers le bas = sommet en haut.",
    explanation: exp(
      "Une parabole vers le bas a la forme d'une colline.",
      "Son sommet est le point le plus haut.",
      "Elle admet donc un maximum.",
      "Elle admet un maximum."
    ),
    tags: ["seconde", "maths", "fonctions", "extremum", "raisonnement", "qcm"],
  },

  {
    kind: "fixed",
    id: "seconde_var_ext_fixed_7",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 4,
    theme: "neutral",
    text: "La fonction $f(x) = (x - 2)^2$ admet un minimum. En quelle valeur de $x$ ?",
    format: "short",
    expected: ["2"],
    comparator: "number_equal",
    canvas: parabole(1, -4, 4, { x: 2, y: 0, label: "S" }),
    hint: "Le carré est minimal quand $x - 2 = 0$.",
    explanation: exp(
      "$(x-2)^2 \\ge 0$, minimal quand la parenthèse est nulle.",
      "$x - 2 = 0 \\Rightarrow x = 2$.",
      "Le minimum est atteint en $x = 2$.",
      "En $x = 2$."
    ),
    tags: ["seconde", "maths", "fonctions", "extremum", "canvas", "short"],
  },

  {
    kind: "template",
    id: "seconde_var_ext_tpl_1",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 4,
    theme: "neutral",
    hint: "$(x - h)^2$ est minimal quand $x = h$.",
    tags: ["seconde", "maths", "fonctions", "extremum", "template"],
    generate: () => {
      const h = randomInt(1, 5);
      return {
        text: `La fonction $f(x) = (x - ${h})^2$ admet un minimum. En quelle valeur de $x$ ?`,
        format: "short",
        expected: [String(h)],
        comparator: "number_equal",
        explanation: exp(
          "Un carré est minimal (nul) quand la parenthèse s'annule.",
          `$(x - ${h})^2 = 0 \\Rightarrow x = ${h}$.`,
          `Le minimum est atteint en $x = ${h}$.`,
          `En $x = ${h}$.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_var_ext_tpl_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 3,
    theme: "neutral",
    hint: "Sommet d'une parabole $y = x^2 + k$ : $(0\\,;k)$.",
    tags: ["seconde", "maths", "fonctions", "extremum", "template"],
    generate: () => {
      const k = randomInt(1, 6);
      return {
        text: `La fonction $f(x) = x^2 + ${k}$ admet un minimum. Quelle est sa valeur ?`,
        format: "short",
        expected: [String(k)],
        comparator: "number_equal",
        canvas: parabole(1, 0, k, { x: 0, y: k, label: "S" }),
        explanation: exp(
          "Le minimum est l'ordonnée du sommet.",
          `$x^2 \\ge 0$, donc $f(x) \\ge ${k}$, avec égalité en $x = 0$.`,
          `Le minimum vaut $${k}$.`,
          `Le minimum est $${k}$.`
        ),
      };
    },
  },

  {
    kind: "fixed",
    id: "seconde_var_ext_fixed_8",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 2,
    theme: "neutral",
    text: "Un extremum d'une fonction est :",
    format: "qcm",
    choices: ["un minimum ou un maximum", "toujours égal à $0$", "l'abscisse du sommet", "la pente"],
    expected: ["un minimum ou un maximum"],
    comparator: "mcq_exact",
    hint: "« Extremum » regroupe deux cas.",
    explanation: exp(
      "Le mot « extremum » désigne une valeur extrême.",
      "Cela peut être un minimum (le plus bas) ou un maximum (le plus haut).",
      "C'est donc un minimum ou un maximum.",
      "Un minimum ou un maximum."
    ),
    tags: ["seconde", "maths", "fonctions", "extremum", "raisonnement", "qcm"],
  },

  /* ---- les gabarits qui manquaient aux variations ---- */

  {
    kind: "template",
    id: "seconde_var_tab_tpl_2",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 3,
    theme: "neutral",
    hint: "Le sens change AU SOMMET : lis son abscisse.",
    tags: ["seconde", "maths", "fonctions", "variations", "canvas", "template", "qcm"],
    generate: () => {
      const versLeHaut = Math.random() < 0.5;
      const a = versLeHaut ? 1 : -1;
      const alpha = randomInt(-3, 3);
      const beta = versLeHaut ? randomInt(-1, 2) : randomInt(0, 4);
      // Une parabole tournee vers le haut DESCEND avant son sommet.
      const avant = versLeHaut ? "décroissante" : "croissante";
      const apres = versLeHaut ? "croissante" : "décroissante";
      const correct = `${avant} sur $]-\\infty\\,;\\,${alpha}]$ puis ${apres} sur $[${alpha}\\,;\\,+\\infty[$`;
      return {
        text: "Quel est le sens de variation de la fonction représentée ?",
        format: "qcm",
        choices: makeChoices(correct, [
          `${apres} sur $]-\\infty\\,;\\,${alpha}]$ puis ${avant} sur $[${alpha}\\,;\\,+\\infty[$`,
          `${avant} sur $\\mathbb{R}$`,
          `${apres} sur $\\mathbb{R}$`,
          `${avant} sur $]-\\infty\\,;\\,0]$ puis ${apres} sur $[0\\,;\\,+\\infty[$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        canvas: paraboleSommet(a, alpha, beta),
        explanation: exp(
          "Une parabole change de sens exactement à son sommet.",
          "On lit l'abscisse du sommet, puis on regarde de quel côté la courbe monte.",
          `Le sommet $S$ a pour abscisse $${alpha}$, et la parabole est tournée vers le ${versLeHaut ? "HAUT" : "BAS"}.`,
          `La fonction est donc ${avant} sur $]-\\infty\\,;\\,${alpha}]$, puis ${apres} sur $[${alpha}\\,;\\,+\\infty[$.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_var_tab_tpl_3",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 4,
    theme: "neutral",
    hint: "Une fonction croissante range les images DANS LE MÊME ORDRE que les antécédents.",
    tags: ["seconde", "maths", "fonctions", "variations", "template", "qcm"],
    generate: () => {
      const croissante = Math.random() < 0.5;
      const a = randomInt(-4, 0);
      const b = a + randomInt(4, 8);
      const x1 = a + randomInt(1, 2);
      const x2 = x1 + randomInt(1, 3);
      const correct = croissante ? `$f(${x1}) < f(${x2})$` : `$f(${x1}) > f(${x2})$`;
      return {
        text: `Une fonction $f$ est ${croissante ? "croissante" : "décroissante"} sur $[${a}\\,;\\,${b}]$. Que peut-on dire de $f(${x1})$ et $f(${x2})$ ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          croissante ? `$f(${x1}) > f(${x2})$` : `$f(${x1}) < f(${x2})$`,
          `$f(${x1}) = f(${x2})$`,
          "on ne peut pas les comparer",
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Le sens de variation dit comment la fonction range les images par rapport aux antécédents.",
          `On vérifie d'abord que $${x1}$ et $${x2}$ sont bien dans $[${a}\\,;\\,${b}]$, puis on applique le sens.`,
          croissante
            ? `Comme $${x1} < ${x2}$ et que $f$ croît, l'ordre est CONSERVÉ.`
            : `Comme $${x1} < ${x2}$ et que $f$ décroît, l'ordre est INVERSÉ.`,
          `${correct} — c'est toute l'utilité d'un tableau de variations : comparer sans calculer.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_var_tab_tpl_4",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_tableau",
    difficulty: 4,
    theme: "neutral",
    hint: "Compare les images successives, pas les antécédents.",
    tags: ["seconde", "maths", "fonctions", "variations", "canvas", "template", "qcm"],
    generate: () => {
      const x0 = randomInt(-3, 0);
      const xs = [x0, x0 + 1, x0 + 2, x0 + 3, x0 + 4];
      const sommet = randomInt(1, 3); // indice du maximum
      const ys = xs.map((_, i) => 10 - 2 * Math.abs(i - sommet) - randomInt(0, 1));
      const correct = `croissante puis décroissante, avec un maximum en $x = ${xs[sommet]}$`;
      return {
        text: "D'après ce tableau de valeurs, comment la fonction varie-t-elle ?",
        format: "qcm",
        choices: makeChoices(correct, [
          `décroissante puis croissante, avec un minimum en $x = ${xs[sommet]}$`,
          "croissante sur tout l'intervalle",
          "décroissante sur tout l'intervalle",
          `croissante puis décroissante, avec un maximum en $x = ${xs[0]}$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        canvas: {
          kind: "fonction_tableau",
          titre: "Tableau de valeurs",
          xValues: xs,
          yValues: ys,
          highlightIndex: sommet,
          size: { width: 320, height: 120 },
        },
        explanation: exp(
          "Un tableau de valeurs se lit en comparant chaque image à la suivante.",
          "On parcourt la ligne des images de gauche à droite et on note où elle cesse de monter.",
          `Les images montent jusqu'à $${ys[sommet]}$ en $x = ${xs[sommet]}$, puis redescendent.`,
          `La fonction croît puis décroît, avec un maximum en $x = ${xs[sommet]}$ — le tableau de variations résumerait cela par deux flèches.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_var_ext_tpl_3",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 4,
    theme: "neutral",
    hint: "L'extremum est une IMAGE : c'est l'ordonnée du sommet, pas son abscisse.",
    tags: ["seconde", "maths", "fonctions", "extremum", "canvas", "template", "qcm"],
    generate: () => {
      const versLeHaut = Math.random() < 0.5;
      const a = versLeHaut ? 1 : -1;
      const alpha = randomInt(-3, 3);
      const beta = versLeHaut ? randomInt(-1, 2) : randomInt(0, 4);
      const nature = versLeHaut ? "minimum" : "maximum";
      const correct = `un ${nature} égal à $${beta}$, atteint en $x = ${alpha}$`;
      return {
        text: "Que peut-on dire de l'extremum de la fonction représentée ?",
        format: "qcm",
        choices: makeChoices(correct, [
          `un ${versLeHaut ? "maximum" : "minimum"} égal à $${beta}$, atteint en $x = ${alpha}$`,
          `un ${nature} égal à $${alpha}$, atteint en $x = ${beta}$`,
          `un ${nature} égal à $${alpha}$, atteint en $x = ${alpha}$`,
          "elle n'admet pas d'extremum",
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        canvas: paraboleSommet(a, alpha, beta),
        explanation: exp(
          "Un extremum est la VALEUR extrême prise par la fonction, donc une ordonnée.",
          "On repère le sommet, puis on distingue son abscisse (où) de son ordonnée (combien).",
          `Le sommet est $S(${alpha}\\,;\\,${beta})$, et la parabole est tournée vers le ${versLeHaut ? "haut" : "bas"}.`,
          `La fonction admet donc un ${nature} égal à $${beta}$, atteint en $x = ${alpha}$ — confondre les deux nombres est l'erreur la plus fréquente.`
        ),
      };
    },
  },

  {
    kind: "template",
    id: "seconde_var_ext_tpl_4",
    niveau: "seconde",
    matiere: "maths",
    notionId: "fonction_variations_extremums",
    microId: "variation_extremum",
    difficulty: 3,
    theme: "neutral",
    hint: "Regarde le signe du coefficient de $x^2$.",
    tags: ["seconde", "maths", "fonctions", "extremum", "template", "qcm"],
    generate: () => {
      const a = randomInt(1, 4) * (Math.random() < 0.5 ? -1 : 1);
      const nature = a > 0 ? "un minimum" : "un maximum";
      return {
        text: `La fonction $f(x) = ${a}x^2 + ${randomInt(-4, 4)}x + ${randomInt(-3, 3)}$ admet :`,
        format: "qcm",
        choices: makeChoices(nature, [
          a > 0 ? "un maximum" : "un minimum",
          "un maximum et un minimum",
          "aucun extremum",
        ]),
        expected: [nature],
        comparator: "mcq_exact",
        explanation: exp(
          "Le signe du coefficient de $x^2$ décide du sens dans lequel la parabole est tournée.",
          "On regarde ce seul signe, sans avoir besoin de calculer le sommet.",
          `Ici le coefficient vaut $${a}$, il est ${a > 0 ? "POSITIF" : "NÉGATIF"} : la parabole est tournée vers le ${a > 0 ? "haut" : "bas"}.`,
          `Elle admet donc ${nature}, atteint à son sommet.`
        ),
      };
    },
  },
];
