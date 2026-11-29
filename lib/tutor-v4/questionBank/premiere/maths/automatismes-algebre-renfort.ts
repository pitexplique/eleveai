// lib/tutor-v4/questionBank/premiere/maths/automatismes-algebre-renfort.ts
//
// LES SECONDS ITEMS DES AUTOMATISMES D'ALGÈBRE · premiere · maths (28/11/2026)
//
// ⭐⭐ POURQUOI CE FICHIER (accord de Frédéric, 28/11).
// Mesuré par `scripts/mesurer-items-par-micro.ts premiere maths` : 101 des 210
// micros de la classe n'ont QU'UN générateur. En mode complet, le builder
// oppose DEUX énoncés — un seul item ne peut pas former de paire, et le coach
// servait deux tirages du même gabarit (réglage `ACCEPTER_GABARIT_UNIQUE`,
// 28/11) ou, avant lui, un 500 muet. Deux énoncés qui partagent la même PHRASE
// ne sont pas un choix : il faut un second item, écrit.
//
// Ce lot couvre les 8 micros d'algèbre des automatismes — `auto_developper_factoriser`
// et `auto_equations` —, le gisement de la PREMIÈRE PARTIE de l'épreuve
// anticipée (6 points, QCM, 8 à 12 questions).
//
// ⭐ CHAQUE SECOND ITEM ATTAQUE LA MICRO PAR UN AUTRE GESTE que le premier.
// Sinon on écrit un jumeau, et le mode complet proposerait deux fois la même
// question sous deux habillages :
//
//   micro                          | item 1 (banque)              | ici, le second
//   -------------------------------|------------------------------|---------------------------
//   auto_alg_developper            | développer (ax+b)(cx+d)      | CIBLER le coefficient de x
//   auto_alg_identites             | développer (ax±b)²           | (ax−b)(ax+b) = a²x² − b²
//   auto_alg_factoriser_commun     | facteur commun kax² + kbx    | facteur commun PARENTHÉSÉ
//   auto_alg_factoriser_identite   | a²x² − b² (diff. de carrés)  | CARRÉ PARFAIT a²x²−2abx+b²
//   auto_alg_equation_premier_degre| ax + b = cx + d              | SITUATION à deux tarifs
//   auto_alg_equation_carre        | ensemble solutions de x² = a | COMBIEN de solutions
//   auto_alg_equation_quotient     | a/x = b                      | la VALEUR INTERDITE
//   auto_alg_inequation            | ax + b > c                   | diviser par un NÉGATIF
//
// ── LOT 2 (29/11/2026) : `auto_signe_expression` et `auto_formules` ──────────
//   auto_alg_produit_nul           | (ax+b)(cx−d) = 0             | le facteur $x$ SEUL
//   auto_alg_signe_premier_degre   | où ax+b est-elle positive ?  | où elle S'ANNULE
//   auto_alg_signe_factorisee      | l'intervalle où c'est négatif| TESTER quatre valeurs
//   auto_alg_litteral              | un trinôme en $x$            | DEUX lettres, dont une < 0
//   auto_alg_application_formule   | $R = U^2/P$ (Antilles)       | $E = \frac{1}{2}mv^2$, deux pièges
//
// ⛔ LES RÈGLES DE LA MAISON, toutes vérifiées à l'exécution ensuite :
// · toute réponse qui est une EXPRESSION passe en QCM — « 4x^2-20x+25 » et
//   « 25-20x+4x² » sont la même réponse pour un élève et deux chaînes pour la
//   machine. Seuls les NOMBRES passent en `short` (`number_equal` normalise la
//   virgule) ;
// · sans calculatrice : tout se calcule de tête ;
// · ⛔ pas de discriminant, il n'est pas au programme — les racines se lisent
//   sur une forme factorisée ;
// · les quatre choix d'un QCM doivent S'EXCLURE : aucun ne peut être « aussi
//   juste » que le bon ;
// · et la bonne réponse n'est pas systématiquement la plus longue — le piège de
//   devinabilité. Ici deux leurres courts et deux longs à chaque fois.
//
// Les helpers viennent de `automatismes-algebre.bank.ts`, qui les exporte
// désormais : ils ne sont PAS recopiés ici.

import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import {
  exp,
  fr,
  makeChoices,
  pick,
  trinome,
} from "./automatismes-algebre.bank";

const TAGS = ["premiere", "maths", "automatisme", "renfort", "template"];

export const automatismesAlgebreRenfortBank: TutorBankItemV4[] = [
  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_developper — CIBLER UN COEFFICIENT, sans tout développer
     ═══════════════════════════════════════════════════════════════════
     L'item 1 fait développer le produit en entier. Celui-ci demande le seul
     coefficient de $x$ : c'est le geste de l'épreuve, où l'on n'a pas le temps
     de tout écrire. Réponse NUMÉRIQUE, donc `short`. */
  {
    kind: "template",
    id: "premiere_auto_developper_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_developper_factoriser",
    microId: "auto_alg_developper",
    difficulty: 3,
    theme: "neutral",
    hint: "Le terme en $x$ vient de DEUX produits : le premier terme par le second nombre, et le premier nombre par le second terme.",
    tags: [...TAGS, "developper", "short"],
    generate: () => {
      const a = pick([2, 3, 4] as const);
      const b = pick([-5, -3, -2, 3, 4] as const);
      const c = pick([1, 2, 3] as const);
      const d = pick([-4, -2, 2, 5] as const);
      // (ax + b)(cx + d) : le coefficient de x vaut ad + bc.
      const coef = a * d + b * c;
      const gauche = `(${a}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)})`;
      const droite = `(${c === 1 ? "" : c}x ${d >= 0 ? "+" : "-"} ${Math.abs(d)})`;
      return {
        text:
          `On développe $${gauche}${droite}$. ` +
          `Quel est le coefficient de $x$ ? (réponds par un nombre)`,
        format: "short",
        expected: [fr(coef)],
        comparator: "number_equal",
        explanation: exp(
          "Dans un produit de deux binômes, le terme en $x$ est la somme de DEUX produits croisés.",
          "On ne développe pas tout : on repère les deux produits qui donnent un $x$, et on les ajoute.",
          `$${a}x \\times ${d >= 0 ? "" : "("}${fr(d)}${d >= 0 ? "" : ")"} = ${fr(a * d)}x$ et ` +
            `$${b >= 0 ? "" : "("}${fr(b)}${b >= 0 ? "" : ")"} \\times ${c === 1 ? "" : c}x = ${fr(b * c)}x$, ` +
            `donc le terme en $x$ vaut $${fr(a * d)}x ${b * c >= 0 ? "+" : "-"} ${fr(Math.abs(b * c))}x = ${fr(coef)}x$.`,
          `Le coefficient de $x$ est $${fr(coef)}$. Le développement entier serait $${trinome(a * c, coef, b * d)}$.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_identites — LA DEUXIÈME IDENTITÉ : (a−b)(a+b) = a² − b²
     ═══════════════════════════════════════════════════════════════════
     L'item 1 ne traite que le carré $(ax \pm b)^2$. La différence de deux
     carrés est l'autre identité du programme, et c'est elle qu'on confond avec
     le carré : les leurres portent exactement cette confusion. */
  {
    kind: "template",
    id: "premiere_auto_identites_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_developper_factoriser",
    microId: "auto_alg_identites",
    difficulty: 3,
    theme: "neutral",
    hint: "$(a - b)(a + b) = a^2 - b^2$ : ici, PAS de double produit — les deux termes en $x$ s'annulent.",
    tags: [...TAGS, "identites", "qcm"],
    generate: () => {
      const a = pick([1, 2, 3, 5] as const);
      const b = pick([2, 3, 4, 7] as const);
      const ax = `${a === 1 ? "" : a}x`;
      // (ax − b)(ax + b) = a²x² − b². Ordre des facteurs tiré au hasard : la
      // forme (ax + b)(ax − b) doit se reconnaître aussi.
      const ordreMoinsDabord = Math.random() < 0.5;
      const produit = ordreMoinsDabord
        ? `(${ax} - ${b})(${ax} + ${b})`
        : `(${ax} + ${b})(${ax} - ${b})`;
      const correct = `$${trinome(a * a, 0, -b * b)}$`;
      return {
        text: `Développe et réduis $${produit}$.`,
        format: "qcm",
        choices: makeChoices(correct, [
          // Le signe du carré de b : l'erreur la plus fréquente.
          `$${trinome(a * a, 0, b * b)}$`,
          // On a cru voir un carré et ajouté un double produit.
          `$${trinome(a * a, -2 * a * b, b * b)}$`,
          `$${trinome(a * a, 2 * a * b, -b * b)}$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Le produit d'une différence par la somme des mêmes termes vaut la différence de leurs carrés : $(a - b)(a + b) = a^2 - b^2$.",
          "On peut le vérifier en développant : les deux produits croisés sont opposés, donc ils s'annulent.",
          `$${ax} \\times ${ax} = ${fr(a * a)}x^2$, puis $+${fr(a * b)}x$ et $-${fr(a * b)}x$ qui s'annulent, ` +
            `et enfin $-${b} \\times ${b} = ${fr(-b * b)}$.`,
          `Le résultat est $${trinome(a * a, 0, -b * b)}$ : il n'y a AUCUN terme en $x$.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_factoriser_commun — LE FACTEUR COMMUN EST UNE PARENTHÈSE
     ═══════════════════════════════════════════════════════════════════
     L'item 1 factorise $kax^2 + kbx$, où le facteur commun est un monôme. Ici
     le facteur commun est une parenthèse entière — le cas que les élèves ne
     voient pas, et qui prépare les produits nuls. */
  {
    kind: "template",
    id: "premiere_auto_factoriser_commun_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_developper_factoriser",
    microId: "auto_alg_factoriser_commun",
    difficulty: 3,
    theme: "neutral",
    hint: "Ce qui se répète ici n'est pas un nombre ni un $x$ : c'est une parenthèse entière.",
    tags: [...TAGS, "factoriser", "qcm"],
    generate: () => {
      const k = pick([2, 3, 4, 5] as const);
      const a = pick([2, 3, 5] as const);
      /* ⚠️ On écarte les coefficients trop proches : avec $a = 5$ et $b = 4$,
         le leurre « on a soustrait » devient `(x-2)(1)`, que personne ne
         choisirait. Un leurre qu'on écarte d'un coup d'œil ne mesure rien. */
      const b = pick(([4, 6, 7] as const).filter((v) => Math.abs(a - v) >= 2));
      const signeK = pick([1, -1] as const);
      const par = `(x ${signeK > 0 ? "+" : "-"} ${k})`;
      // a(x+k) + b(x+k) = (x+k)(a+b)
      const correct = `$${par}(${a + b})$`;
      return {
        text: `Factorise $${a}${par} + ${b}${par}$.`,
        format: "qcm",
        choices: makeChoices(correct, [
          /* On a soustrait au lieu d'ajouter. La différence est gardée SIGNÉE :
             `(x+k)(-2)` est l'erreur telle qu'un élève la commet, là où
             `(x+k)(1)` ne ressemblerait à rien. */
          `$${par}(${fr(a - b)})$`,
          // On a multiplié les coefficients.
          `$${par}(${a * b})$`,
          // On a distribué au lieu de factoriser, et perdu le $k$.
          `$${a + b}x ${signeK > 0 ? "+" : "-"} ${k}$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Factoriser, c'est écrire une somme sous la forme d'un produit, en sortant ce qui est commun aux deux termes.",
          "Ici le facteur commun est la parenthèse $" + par + "$ : on la sort, et on additionne ce qui la multipliait.",
          `$${a}${par} + ${b}${par} = ${par}(${a} + ${b}) = ${par}(${a + b})$.`,
          `La forme factorisée est $${par}(${a + b})$. Contrôle : en développant, on retrouve bien ` +
            `$${fr(a + b)}x ${signeK * k * (a + b) >= 0 ? "+" : "-"} ${fr(Math.abs(k * (a + b)))}$.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_factoriser_identite — LE CARRÉ PARFAIT
     ═══════════════════════════════════════════════════════════════════
     L'item 1 factorise une différence de deux carrés. Celui-ci factorise un
     trinôme carré parfait — et c'est l'identité la plus tombée en juin 2026 :
     $(2x-5)^2$ aux Antilles, $(2x+5)^2$ en Asie, $(x-4)^2$ aux Centres
     étrangers, trois sujets sur six. */
  {
    kind: "template",
    id: "premiere_auto_factoriser_identite_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_developper_factoriser",
    microId: "auto_alg_factoriser_identite",
    difficulty: 4,
    theme: "neutral",
    hint: "Trois termes, dont deux carrés : $a^2 - 2ab + b^2 = (a - b)^2$. Vérifie le DOUBLE produit avant de conclure.",
    tags: [...TAGS, "factoriser", "identites", "qcm"],
    generate: () => {
      const a = pick([1, 2, 3] as const);
      const b = pick([3, 4, 5, 7] as const);
      const signe = pick([-1, 1] as const);
      // (ax + signe·b)² = a²x² + 2·a·signe·b·x + b²
      const milieu = 2 * a * signe * b;
      const ax = `${a === 1 ? "" : a}x`;
      const correct = `$(${ax} ${signe > 0 ? "+" : "-"} ${b})^2$`;
      return {
        text: `Factorise $${trinome(a * a, milieu, b * b)}$.`,
        format: "qcm",
        choices: makeChoices(correct, [
          // Le signe du carré : le piège central.
          `$(${ax} ${signe > 0 ? "-" : "+"} ${b})^2$`,
          // On a pris la différence de deux carrés, en oubliant le terme en x.
          `$(${ax} - ${b})(${ax} + ${b})$`,
          // Le double produit mal interprété : b au lieu de 2b.
          `$(${ax} ${signe > 0 ? "+" : "-"} ${2 * b})^2$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Un trinôme dont les termes extrêmes sont des carrés et dont le terme du milieu est le double produit se factorise en un carré.",
          "On identifie $a$ et $b$ sur les deux carrés, puis ON VÉRIFIE le double produit : c'est lui qui donne le signe.",
          `$${fr(a * a)}x^2 = (${ax})^2$ et $${fr(b * b)} = ${b}^2$. Le double produit vaut ` +
            `$2 \\times ${ax} \\times ${b} = ${fr(2 * a * b)}x$, et l'énoncé porte $${fr(milieu)}x$ : ` +
            `le signe est donc « ${signe > 0 ? "+" : "−"} ».`,
          `La forme factorisée est $(${ax} ${signe > 0 ? "+" : "-"} ${b})^2$.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_equation_premier_degre — DEUX TARIFS QUI SE RATTRAPENT
     ═══════════════════════════════════════════════════════════════════
     L'item 1 donne l'équation toute faite. Ici l'élève doit la POSER à partir
     d'une situation, ce que le BO demande explicitement pour cette classe
     (« des graphiques, des tableaux et des situations concrètes »). Les
     coefficients sont choisis pour que la solution soit un entier. */
  {
    kind: "template",
    id: "premiere_auto_equation_premier_degre_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_equations",
    microId: "auto_alg_equation_premier_degre",
    difficulty: 3,
    theme: "neutral",
    hint: "Écris le prix de chaque formule en fonction du nombre de séances, puis rends les deux prix égaux.",
    tags: [...TAGS, "equation", "situation", "short"],
    generate: () => {
      const SITUATIONS = [
        { quoi: "séances", a: "Le club A", b: "Le club B", unite: "séance" },
        { quoi: "mois", a: "L'offre Liberté", b: "L'offre Tranquille", unite: "mois" },
        { quoi: "trajets", a: "Le tarif Zen", b: "Le tarif Flex", unite: "trajet" },
        { quoi: "heures", a: "L'atelier du port", b: "L'atelier du centre", unite: "heure" },
      ] as const;
      const s = pick(SITUATIONS);
      // Prix A : f + p·n   ·   Prix B : q·n     avec q > p, solution entière.
      const p = pick([5, 6, 8] as const);
      const ecart = pick([2, 3, 4] as const);
      const q = p + ecart;
      /* ⚠️ On évite que l'abonnement tombe sur le tarif de l'autre formule
         (« 8 € d'abonnement puis 6 €, contre 8 € par trajet ») : deux fois le
         même nombre dans l'énoncé, et l'élève relit trois fois pour savoir
         lequel est lequel. */
      const n = pick(([3, 4, 5, 6, 8] as const).filter((v) => ecart * v !== q && ecart * v !== p));
      const f = ecart * n; // f + p·n = q·n  ⇔  f = (q − p)·n
      return {
        text:
          `${s.a} demande un abonnement de ${f} € puis ${p} € par ${s.unite}. ` +
          `${s.b} ne prend pas d'abonnement mais ${q} € par ${s.unite}. ` +
          `Pour combien de ${s.quoi} les deux formules coûtent-elles le même prix ? ` +
          `(réponds par un nombre)`,
        format: "short",
        expected: [fr(n)],
        comparator: "number_equal",
        explanation: exp(
          "Deux formules coûtent le même prix quand les deux expressions de ce prix sont égales : c'est une équation.",
          "On écrit chaque prix en fonction du nombre de " + s.quoi + ", on pose l'égalité, puis on résout.",
          `Prix A $= ${f} + ${p}n$ et prix B $= ${q}n$. L'égalité $${f} + ${p}n = ${q}n$ donne ` +
            `$${f} = ${fr(q - p)}n$, donc $n = ${fr(n)}$.`,
          `Les deux formules se rejoignent à ${fr(n)} ${s.quoi}, pour ${fr(q * n)} €. ` +
            `Au-delà, ${s.a} devient plus avantageux.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_equation_carre — COMBIEN DE SOLUTIONS ?
     ═══════════════════════════════════════════════════════════════════
     L'item 1 demande l'ensemble des solutions de $x^2 = a$ avec $a > 0$. Ici
     le second membre est tiré positif, nul OU négatif : c'est le nombre de
     solutions qui est en jeu, et $x^2 = -9$ sans solution est le piège que le
     premier item ne peut pas poser. ⭐ La bonne réponse change à chaque
     tirage : impossible de deviner par habitude. */
  {
    kind: "template",
    id: "premiere_auto_equation_carre_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_equations",
    microId: "auto_alg_equation_carre",
    difficulty: 3,
    theme: "neutral",
    hint: "Un carré n'est jamais négatif. Et $x^2 = 0$ n'a qu'une solution, pas deux.",
    tags: [...TAGS, "equation", "qcm"],
    generate: () => {
      const cas = pick(["positif", "nul", "negatif"] as const);
      const valeur =
        cas === "positif" ? pick([4, 9, 16, 25, 49] as const) : cas === "nul" ? 0 : -pick([1, 4, 9, 16] as const);
      const correct =
        cas === "positif" ? "Deux solutions" : cas === "nul" ? "Une seule solution" : "Aucune solution";
      const racine = Math.sqrt(Math.abs(valeur));
      return {
        text: `Combien l'équation $x^2 = ${fr(valeur)}$ a-t-elle de solutions ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          "Deux solutions",
          "Une seule solution",
          "Aucune solution",
          "Une infinité de solutions",
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Résoudre $x^2 = a$ revient à chercher les nombres dont le carré vaut $a$. Un carré est toujours positif ou nul.",
          "On regarde le SIGNE du second membre : positif, il y a deux solutions opposées ; nul, une seule ; négatif, aucune.",
          cas === "positif"
            ? `$${fr(valeur)} > 0$, et $${fr(racine)}^2 = ${fr(valeur)}$ comme $(-${fr(racine)})^2 = ${fr(valeur)}$.`
            : cas === "nul"
            ? "$x^2 = 0$ n'est vrai que pour $x = 0$ : zéro est son propre opposé, les deux solutions se confondent."
            : `$${fr(valeur)} < 0$, et aucun carré n'est négatif : $x^2 \\geqslant 0$ pour tout $x$.`,
          cas === "positif"
            ? `Deux solutions : $x = ${fr(racine)}$ et $x = -${fr(racine)}$.`
            : cas === "nul"
            ? "Une seule solution : $x = 0$."
            : "Aucune solution. L'équation n'a pas de solution réelle."
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_equation_quotient — LA VALEUR INTERDITE
     ═══════════════════════════════════════════════════════════════════
     L'item 1 résout $\dfrac{a}{x} = b$. Ici on ne résout rien : on cherche la
     valeur qui rend le quotient impossible. ⭐ Le leurre central est la racine
     du NUMÉRATEUR — celui qui confond « le quotient est nul » et « le quotient
     n'existe pas » le choisit. */
  {
    kind: "template",
    id: "premiere_auto_equation_quotient_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_equations",
    microId: "auto_alg_equation_quotient",
    difficulty: 3,
    theme: "neutral",
    hint: "Un quotient n'existe pas quand son DÉNOMINATEUR est nul. Le numérateur, lui, décide seulement si le quotient vaut zéro.",
    tags: [...TAGS, "equation", "quotient", "qcm"],
    generate: () => {
      const a = pick([2, 3, 4, 5] as const);
      const interdite = pick([-5, -3, -2, 2, 3, 4, 6] as const);
      /* ⚠️ `zeroNum` ne doit pas tomber sur l'OPPOSÉ de la valeur interdite :
         sinon deux choix deviennent identiques, `makeChoices` dédoublonne, et
         le QCM n'offre plus que TROIS réponses. Rien ne le signalerait — c'est
         l'angle mort des vérificateurs de banque.
         (Tomber sur la valeur interdite elle-même est impossible : les deux
         listes sont disjointes, et `tsc` l'a confirmé en refusant le test.) */
      const zeroNum = pick(
        ([-4, -1, 1, 5, 7] as const).filter((z) => z !== -interdite),
      );
      // Numérateur a(x − zeroNum), dénominateur (x − interdite).
      const num = `${a}x ${a * -zeroNum >= 0 ? "+" : "-"} ${Math.abs(a * zeroNum)}`;
      const den = `x ${interdite <= 0 ? "+" : "-"} ${Math.abs(interdite)}`;
      const correct = `$x = ${fr(interdite)}$`;
      return {
        text:
          `Pour quelle valeur de $x$ le quotient $\\dfrac{${num}}{${den}}$ n'est-il PAS défini ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          // La racine du numérateur : le quotient y vaut 0, il est bien défini.
          `$x = ${fr(zeroNum)}$`,
          `$x = ${fr(-interdite)}$`,
          "$x = 0$",
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Une division par zéro n'a pas de sens : un quotient n'est défini que si son dénominateur est non nul.",
          "On cherche donc la valeur qui ANNULE LE DÉNOMINATEUR, et elle seule.",
          `$${den} = 0$ donne $x = ${fr(interdite)}$. ` +
            `Pour $x = ${fr(zeroNum)}$, c'est le NUMÉRATEUR qui s'annule : le quotient vaut $0$, il existe très bien.`,
          `Le quotient n'est pas défini pour $x = ${fr(interdite)}$.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_inequation — DIVISER PAR UN NÉGATIF RENVERSE LE SENS
     ═══════════════════════════════════════════════════════════════════
     L'item 1 résout $ax + b > c$ avec $a$ qui peut être négatif. Celui-ci
     FORCE le coefficient négatif et une inégalité large : le renversement du
     sens est le seul enjeu, et le leurre n°1 est la même borne avec le sens
     non renversé. */
  {
    kind: "template",
    id: "premiere_auto_inequation_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_equations",
    microId: "auto_alg_inequation",
    difficulty: 4,
    theme: "neutral",
    hint: "On divise par un nombre NÉGATIF : le sens de l'inégalité s'inverse.",
    tags: [...TAGS, "inequation", "qcm"],
    generate: () => {
      const a = pick([2, 3, 4, 5] as const); // on utilisera −a
      const borne = pick([-3, -2, -1, 1, 2, 3, 4] as const);
      const b = pick([1, 5, 7, 11] as const);
      // −a·x + b ≥ c  ⇔  −a·x ≥ c − b  ⇔  x ≤ (c − b)/(−a) = borne
      const c = b - a * borne;
      const large = pick([true, false] as const);
      const signeEnonce = large ? "\\geqslant" : ">";
      const signeSolution = large ? "\\leqslant" : "<";
      const signeFaux = large ? "\\geqslant" : ">";
      const correct = `$x ${signeSolution} ${fr(borne)}$`;
      /* ⚠️ La valeur du contrôle final ne doit pas tomber sur 0 ni 1 : le
         calcul resterait juste, mais « $-2 \times 1 + 5$ » se lit mal et
         n'apprend rien. Trouvé par `scripts/relire-seconds-items.ts --controle`
         dès son premier passage. Toute valeur sous la borne convient. */
      const controle = borne - 1 === 0 || borne - 1 === 1 ? borne - 4 : borne - 1;
      return {
        text: `Résous l'inéquation $-${a}x + ${b} ${signeEnonce} ${fr(c)}$.`,
        format: "qcm",
        choices: makeChoices(correct, [
          // Le sens n'a pas été renversé : l'erreur que l'item teste.
          `$x ${signeFaux} ${fr(borne)}$`,
          // Le signe de la borne en plus du sens.
          `$x ${signeFaux} ${fr(-borne)}$`,
          `$x ${signeSolution} ${fr(-borne)}$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Une inéquation se résout comme une équation, à une règle près : multiplier ou diviser par un nombre négatif renverse le sens de l'inégalité.",
          "On isole le terme en $x$, puis on divise par son coefficient — et on surveille son signe.",
          `$-${a}x ${signeEnonce} ${fr(c)} - ${b}$, soit $-${a}x ${signeEnonce} ${fr(c - b)}$. ` +
            `On divise par $-${a}$, qui est NÉGATIF : le sens s'inverse, et $x ${signeSolution} ${fr(borne)}$.`,
          `L'ensemble des solutions est $x ${signeSolution} ${fr(borne)}$. ` +
            `Contrôle : pour $x = ${fr(controle)}$, $-${a} \\times (${fr(controle)}) + ${b} = ${fr(-a * controle + b)}$, ` +
            `bien ${large ? "supérieur ou égal" : "supérieur"} à $${fr(c)}$.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_produit_nul — LE FACTEUR $x$ TOUT SEUL
     ═══════════════════════════════════════════════════════════════════
     L'item 1 résout $(ax+b)(cx-d) = 0$ : deux binômes, deux solutions, et
     l'élève les cherche toutes les deux. Ici l'un des facteurs est $x$ seul —
     et c'est la solution $x = 0$ qu'on oublie, parce qu'elle ne demande aucun
     calcul. Le leurre n°1 est exactement cet oubli. */
  {
    kind: "template",
    id: "premiere_auto_produit_nul_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_signe_expression",
    microId: "auto_alg_produit_nul",
    difficulty: 3,
    theme: "neutral",
    hint: "Il y a bien DEUX facteurs : $x$ en est un. Un produit est nul dès que l'un des deux s'annule.",
    tags: [...TAGS, "produit-nul", "qcm"],
    generate: () => {
      const a = pick([2, 3, 4, 5] as const);
      const racine = pick([-4, -3, -2, 2, 3, 6] as const);
      // x(ax − a·racine) = 0 : solutions 0 et racine.
      const b = -a * racine;
      const facteur = `${a}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)}`;
      const correct = `$\\{0 \\, ; \\, ${fr(racine)}\\}$`;
      return {
        text: `Résous l'équation $x(${facteur}) = 0$.`,
        format: "qcm",
        choices: makeChoices(correct, [
          // On a oublié que $x = 0$ annule le produit : LE piège.
          `$\\{${fr(racine)}\\}$`,
          // On a vu le facteur x et arrêté là.
          "$\\{0\\}$",
          // Le signe de la racine.
          `$\\{0 \\, ; \\, ${fr(-racine)}\\}$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul.",
          "On traite les DEUX facteurs, y compris celui qui s'écrit simplement $x$.",
          `Soit $x = 0$, soit $${facteur} = 0$, c'est-à-dire $${a}x = ${fr(-b)}$ donc $x = ${fr(racine)}$.`,
          `Les solutions sont $0$ et $${fr(racine)}$. Oublier $0$ coûte la moitié de la réponse : ` +
            `le facteur $x$ est un facteur comme un autre.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_signe_premier_degre — OÙ L'EXPRESSION S'ANNULE
     ═══════════════════════════════════════════════════════════════════
     L'item 1 demande l'intervalle de positivité (un raisonnement sur le signe
     de $a$). Celui-ci demande la racine elle-même : c'est le calcul qui vient
     AVANT, et il se fait de tête. Réponse numérique, donc `short` — aucun
     risque de frappe. */
  {
    kind: "template",
    id: "premiere_auto_signe_premier_degre_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_signe_expression",
    microId: "auto_alg_signe_premier_degre",
    difficulty: 2,
    theme: "neutral",
    hint: "On résout $ax + b = 0$ : c'est la valeur où l'expression change de signe.",
    tags: [...TAGS, "signe", "short"],
    generate: () => {
      const a = pick([2, 3, 4, 5, -2, -3, -4] as const);
      const racine = pick([-5, -3, -2, -1, 1, 2, 3, 4] as const);
      // ax + b = 0 en x = racine  ⇔  b = −a·racine
      const b = -a * racine;
      /* Le coefficient est toujours écrit : il ne vaut jamais ±1 dans la liste
         ci-dessus, et `tsc` refuse le test qui le prétendrait. */
      const expr = `${fr(a)}x ${b >= 0 ? "+" : "-"} ${Math.abs(b)}`;
      return {
        text:
          `Pour quelle valeur de $x$ l'expression $${expr}$ s'annule-t-elle ? ` +
          `(réponds par un nombre)`,
        format: "short",
        expected: [fr(racine)],
        comparator: "number_equal",
        explanation: exp(
          "Une expression du premier degré $ax + b$ s'annule en une seule valeur, et c'est là qu'elle change de signe.",
          "On pose $ax + b = 0$, on isole $x$, on divise par $a$ — sans oublier son signe.",
          `$${expr} = 0$ donne $${fr(a)}x = ${fr(-b)}$, donc $x = \\dfrac{${fr(-b)}}{${fr(a)}} = ${fr(racine)}$.`,
          `L'expression s'annule en $x = ${fr(racine)}$. ` +
            `Elle est ${a > 0 ? "NÉGATIVE avant et POSITIVE après" : "POSITIVE avant et NÉGATIVE après"}, ` +
            `puisque $a = ${fr(a)}$ est ${a > 0 ? "positif" : "négatif"}.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_signe_factorisee — TESTER, PLUTÔT QUE RAISONNER
     ═══════════════════════════════════════════════════════════════════
     L'item 1 fait donner l'intervalle où le produit est négatif. Ici on part de
     quatre valeurs et on cherche celle qui convient : un geste de contrôle, pas
     de résolution — exactement ce qu'on fait en QCM quand on doute.
     ⭐ Un des leurres est une RACINE : le produit y vaut zéro, qui n'est pas
     négatif. C'est la confusion que l'intervalle fermé entretient. */
  {
    kind: "template",
    id: "premiere_auto_signe_factorisee_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_signe_expression",
    microId: "auto_alg_signe_factorisee",
    difficulty: 3,
    theme: "neutral",
    hint: "Un produit de deux facteurs est négatif quand les deux facteurs sont de SIGNES CONTRAIRES. Et zéro n'est pas négatif.",
    tags: [...TAGS, "signe", "qcm"],
    generate: () => {
      // Deux racines entières, écartées d'au moins 3 pour qu'il reste une
      // valeur entière STRICTEMENT à l'intérieur, et deux à l'extérieur.
      const r1 = pick([-5, -4, -3, -2, -1] as const);
      /* ⚠️ On écarte l'écart qui ferait tomber la seconde racine sur zéro :
         le facteur s'écrirait « (x - 0) », qu'aucun énoncé ne devrait montrer. */
      const r2 = r1 + pick(([3, 4, 5, 6] as const).filter((e) => r1 + e !== 0));
      const dedans = r1 + 1 + Math.floor(Math.random() * (r2 - r1 - 1));
      const ecrire = (r: number) => `(x ${r >= 0 ? "-" : "+"} ${Math.abs(r)})`;
      const produit = `${ecrire(r1)}${ecrire(r2)}`;
      const correct = `$x = ${fr(dedans)}$`;
      return {
        text:
          `Pour laquelle de ces valeurs le produit $${produit}$ est-il NÉGATIF ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          // Une racine : le produit y vaut 0, donc il n'est PAS négatif.
          `$x = ${fr(r2)}$`,
          // À gauche des deux racines : les deux facteurs sont négatifs.
          `$x = ${fr(r1 - 2)}$`,
          // À droite des deux : les deux facteurs sont positifs.
          `$x = ${fr(r2 + 2)}$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Un produit de deux nombres est négatif exactement quand ces deux nombres sont de signes contraires.",
          "Pour chaque valeur proposée, on regarde le signe des DEUX facteurs — ou l'on se souvient que le produit n'est négatif qu'ENTRE les deux racines.",
          `Les facteurs s'annulent en $${fr(r1)}$ et $${fr(r2)}$. Pour $x = ${fr(dedans)}$ : ` +
            `$${fr(dedans)} ${r1 >= 0 ? "-" : "+"} ${Math.abs(r1)} = ${fr(dedans - r1)}$ (positif) et ` +
            `$${fr(dedans)} ${r2 >= 0 ? "-" : "+"} ${Math.abs(r2)} = ${fr(dedans - r2)}$ (négatif) : ` +
            `le produit est négatif.`,
          `Seul $x = ${fr(dedans)}$ convient : le produit est négatif pour $${fr(r1)} < x < ${fr(r2)}$. ` +
            `En $x = ${fr(r2)}$ il vaut $0$, et $0$ n'est pas négatif.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_litteral — DEUX LETTRES, ET L'UNE EST NÉGATIVE
     ═══════════════════════════════════════════════════════════════════
     L'item 1 évalue un trinôme en $x$ : une seule lettre, et le piège est le
     carré d'un négatif. Ici il y a deux lettres à remplacer, dont une valeur
     négative derrière un signe « − » : c'est le double signe qui se joue, et
     les formules littérales du BO en sont pleines. */
  {
    kind: "template",
    id: "premiere_auto_litteral_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_formules",
    microId: "auto_alg_litteral",
    difficulty: 3,
    theme: "neutral",
    hint: "Soustraire un nombre négatif, c'est ajouter son opposé. Mets les valeurs entre parenthèses avant de calculer.",
    tags: [...TAGS, "litteral", "short"],
    generate: () => {
      const p = pick([2, 3, 4, 5] as const);
      const q = pick([2, 3, 4, 6] as const);
      const a = pick([2, 3, 4, 5, 7] as const);
      const b = pick([-6, -5, -4, -3, -2] as const); // toujours négatif : c'est le piège
      const valeur = p * a - q * b;
      return {
        text:
          `Calcule la valeur de $${p}a - ${q}b$ pour $a = ${fr(a)}$ et $b = ${fr(b)}$. ` +
          `(réponds par un nombre)`,
        format: "short",
        expected: [fr(valeur)],
        comparator: "number_equal",
        explanation: exp(
          "Évaluer une expression littérale, c'est remplacer chaque lettre par sa valeur, puis calculer.",
          "On écrit les valeurs ENTRE PARENTHÈSES : cela évite de perdre un signe quand elles sont négatives.",
          `$${p}a - ${q}b = ${p} \\times ${fr(a)} - ${q} \\times (${fr(b)}) = ${fr(p * a)} - (${fr(q * b)}) = ` +
            `${fr(p * a)} + ${fr(-q * b)} = ${fr(valeur)}$.`,
          `La valeur est $${fr(valeur)}$. ⚠️ Soustraire $${fr(q * b)}$, qui est négatif, AUGMENTE le résultat : ` +
            `l'erreur courante donne $${fr(p * a + q * b)}$.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_alg_application_formule — DEUX PIÈGES DANS LA MÊME FORMULE
     ═══════════════════════════════════════════════════════════════════
     L'item 1 applique $R = \dfrac{U^2}{P}$, la formule des Antilles : un seul
     piège, le carré. Ici $E = \frac{1}{2}mv^2$ en porte deux — le carré ET le
     facteur $\frac{1}{2}$ —, et l'ordre des opérations compte. Tous les
     nombres sont choisis pour un calcul de tête, l'épreuve étant sans
     calculatrice. */
  {
    kind: "template",
    id: "premiere_auto_application_formule_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_formules",
    microId: "auto_alg_application_formule",
    difficulty: 3,
    theme: "neutral",
    hint: "On élève au carré d'abord, on multiplie ensuite, et on divise par 2 en dernier.",
    tags: [...TAGS, "formule", "short"],
    generate: () => {
      /* ⚠️ CHAQUE MOBILE PORTE SES MASSES PLAUSIBLES. En tirant la masse
         indépendamment, on obtenait « un ballon de 20 kg » : juste au calcul,
         faux au monde. Un énoncé invraisemblable fait douter l'élève de sa
         lecture, pas de son calcul. */
      const MOBILES = [
        { quoi: "un ballon", unite: "kg", masses: [2, 4] },
        { quoi: "un vélo chargé", unite: "kg", masses: [20] },
        { quoi: "un chariot", unite: "kg", masses: [10, 20] },
        { quoi: "un drone", unite: "kg", masses: [2, 4, 6] },
      ] as const;
      const m = pick(MOBILES);
      const masse = pick(m.masses);
      const v = pick([2, 4, 6, 10] as const);
      const e = 0.5 * masse * v * v;
      return {
        text:
          `L'énergie cinétique d'un objet vaut $E = \\dfrac{1}{2}mv^2$, ` +
          `où $m$ est la masse en kilogrammes et $v$ la vitesse en mètres par seconde. ` +
          `Combien vaut $E$ pour ${m.quoi} de $${masse}$ ${m.unite} lancé à $${v}$ m/s ? ` +
          `(réponds par un nombre, en joules)`,
        format: "short",
        expected: [fr(e)],
        comparator: "number_equal",
        explanation: exp(
          "Appliquer une formule, c'est remplacer chaque lettre par sa valeur en respectant les priorités de calcul.",
          "D'abord le carré de la vitesse, puis le produit par la masse, et la division par 2 en dernier.",
          `$E = \\dfrac{1}{2} \\times ${masse} \\times ${v}^2 = \\dfrac{1}{2} \\times ${masse} \\times ${v * v} = ` +
            `\\dfrac{${masse * v * v}}{2} = ${fr(e)}$.`,
          `L'énergie vaut $${fr(e)}$ joules. ⚠️ Deux pièges : $v^2$ n'est pas $2v$ ` +
            `(on aurait trouvé $${fr(0.5 * masse * 2 * v)}$), et le $\\frac{1}{2}$ ne s'oublie pas ` +
            `(on aurait trouvé $${fr(masse * v * v)}$).`
        ),
      };
    },
  },
];
