// lib/tutor-v4/questionBank/premiere/maths/automatismes-calcul-renfort.ts
//
// LES SECONDS ITEMS DU CALCUL NUMÉRIQUE · premiere · maths (29/11/2026)
// Lot 3 du chantier décrit dans `scripts/REPRISE-SECONDS-ITEMS-PREMIERE.md`.
//
// ⭐⭐ POURQUOI CE FICHIER. En mode complet, le coach oppose DEUX énoncés : une
// micro-compétence qui n'a qu'un générateur ne peut pas former de paire, et le
// coach sert alors deux tirages du même gabarit — mêmes mots, d'autres nombres.
// Ce n'est pas un choix pour l'élève. Les 8 micros de `automatismes-calcul.bank.ts`
// qui n'avaient qu'un item en reçoivent ici un second.
//
// ⭐ CHAQUE SECOND ITEM ATTAQUE LA MICRO PAR UN AUTRE GESTE que le premier :
//
//   micro                          | item 1 (banque)                | ici, le second
//   -------------------------------|--------------------------------|--------------------------------
//   auto_num_comparer_difference   | le SIGNE donné → l'ordre       | l'ORDRE donné → le signe
//   auto_num_comparer_quotient     | deux nombres POSITIFS          | deux nombres NÉGATIFS : ça s'inverse
//   auto_num_fractions_comparer    | même numérateur $1$            | comparer à un REPÈRE, $\frac{1}{2}$
//   auto_num_fractions_operations  | une soustraction               | l'autre opération : DIVISER
//   auto_num_ecritures             | fraction → pourcentage         | l'INTRUS parmi quatre écritures
//   auto_num_calcul_mental         | les priorités opératoires      | DÉCOMPOSER (× 99, × 101)
//   auto_num_ordre_grandeur        | estimer un PRODUIT             | estimer un QUOTIENT
//   auto_num_vraisemblance         | juger UN résultat              | TESTER quatre résultats
//
// ⛔ Les règles de la maison, vérifiées à l'exécution ensuite :
// · les quatre choix d'un QCM doivent S'EXCLURE — exactement une proposition
//   est vraie, aucune n'est « aussi juste » ;
// · sans calculatrice : tout se calcule de tête ;
// · la bonne réponse n'est ni la plus longue ni la plus courte ;
// · ⚠️ les paramètres d'un contexte sont LIÉS entre eux : un prix se tire avec
//   sa masse, sinon on écrit « un ballon de 20 kg » — juste au calcul, faux au
//   monde (piège payé au lot 2).
//
// Les helpers viennent de `automatismes-calcul.bank.ts`, qui les exporte
// désormais : ils ne sont PAS recopiés ici (une copie dérive). `nb` vient de la
// banque de stats, pour l'espace des milliers.

import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import {
  exp,
  fr,
  makeChoices,
  pick,
  reponsesFraction,
  shuffle,
} from "./automatismes-calcul.bank";
import { nb } from "./automatismes-proportions-stats.bank";

const TAGS = ["premiere", "maths", "automatisme", "renfort", "template"];

/* ─────────────────────────── contextes ───────────────────────────
   Deux grandeurs de même nature qu'on met en concurrence. La LETTRE suit la
   grandeur (p pour un prix, m pour un montant) : l'élève doit pouvoir relire
   l'énoncé dans la différence. */
const DUELS = [
  { intro: "Deux offres d'abonnement internet coûtent", unite: "€ par mois", la: "m_A", lb: "m_B", nomA: "l'offre A", nomB: "l'offre B", adjPlus: "plus chère", adjMoins: "moins chère" },
  { intro: "Deux stations-service affichent le litre de sans-plomb à", unite: "€", la: "p_A", lb: "p_B", nomA: "la station A", nomB: "la station B", adjPlus: "plus chère", adjMoins: "moins chère" },
  // ⚠️ L'ADJECTIF SUIT LE GENRE DU NOM (vu à la relecture, 29/11) : « le lycée A
  // est meilleure » n'était faux pour aucun vérificateur, et illisible pour un
  // élève. Chaque contexte porte donc ses deux adjectifs accordés.
  { intro: "Deux lycées ont une moyenne au bac de", unite: "points", la: "x_A", lb: "x_B", nomA: "le lycée A", nomB: "le lycée B", adjPlus: "meilleur", adjMoins: "moins bon" },
  { intro: "Deux parcelles de canne donnent un rendement de", unite: "tonnes par hectare", la: "r_A", lb: "r_B", nomA: "la parcelle A", nomB: "la parcelle B", adjPlus: "meilleure", adjMoins: "moins bonne" },
] as const;

/** Les quatre fractions de la comparaison à 1/2 : une au-dessus, trois en dessous. */
const AU_DESSUS_DEMI = ["5/8", "4/7", "5/9", "3/5", "7/12", "7/13"] as const;
const AU_DESSOUS_DEMI = ["3/7", "4/9", "2/5", "3/8", "5/12", "4/11", "5/11", "6/13"] as const;

function latexFraction(f: string): string {
  const [n, d] = f.split("/");
  return `$\\dfrac{${n}}{${d}}$`;
}

export const automatismesCalculRenfortBank: TutorBankItemV4[] = [
  /* ═══════════════════════════════════════════════════════════════════
     auto_num_comparer_difference — LE SENS INVERSE : de l'ordre au SIGNE
     ═══════════════════════════════════════════════════════════════════
     L'item 1 donne le signe de $a - b$ et demande l'ordre. Celui-ci part de
     l'ordre et demande le signe de la différence : c'est le geste dont on a
     besoin pour ÉCRIRE une comparaison (« on sait que $x \leq 3$, donc
     $x - 3 \leq 0$ »), et il ne s'obtient pas en refaisant l'item 1. */
  {
    kind: "template",
    id: "premiere_auto_comparer_diff_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_comparer",
    microId: "auto_num_comparer_difference",
    difficulty: 2,
    theme: "neutral",
    hint: "Retirer un nombre PLUS GRAND que celui de départ donne un résultat négatif.",
    tags: [...TAGS, "comparer", "qcm"],
    generate: () => {
      const d = pick(DUELS);
      const aPlusGrand = Math.random() < 0.5;
      // Si A > B alors A − B > 0 ; si A < B alors A − B < 0. Le quatrième choix
      // porte l'erreur de SENS : on écrit la différence dans l'autre ordre.
      const correct = aPlusGrand ? `$${d.la} - ${d.lb} > 0$` : `$${d.la} - ${d.lb} < 0$`;
      return {
        text:
          `${d.intro} $${d.la}$ et $${d.lb}$ (en ${d.unite}). ` +
          `On sait que ${d.nomA} est ${aPlusGrand ? d.adjPlus : d.adjMoins} que ${d.nomB}. ` +
          `Que peut-on dire de la différence $${d.la} - ${d.lb}$ ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          aPlusGrand ? `$${d.la} - ${d.lb} < 0$` : `$${d.la} - ${d.lb} > 0$`,
          `$${d.la} - ${d.lb} = 0$`,
          aPlusGrand ? `$${d.lb} - ${d.la} > 0$` : `$${d.lb} - ${d.la} < 0$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Comparer deux nombres et étudier le signe de leur différence, c'est la même chose : $a > b$ équivaut à $a - b > 0$.",
          "On part de l'ordre connu, et l'on en déduit le signe — c'est le sens dont on a besoin pour RÉDIGER une comparaison.",
          `${d.nomA} est ${aPlusGrand ? d.adjPlus : d.adjMoins}, donc $${d.la} ${aPlusGrand ? ">" : "<"} ${d.lb}$. ` +
            `En retirant $${d.lb}$ des deux côtés : $${d.la} - ${d.lb} ${aPlusGrand ? ">" : "<"} 0$.`,
          `La différence est ${aPlusGrand ? "POSITIVE" : "NÉGATIVE"}. ⚠️ Écrite dans l'autre ordre, ` +
            `$${d.lb} - ${d.la}$ aurait le signe contraire : l'ordre des deux termes décide du signe.`
        ),
        choiceDiagnostics: [
          {
            choice: aPlusGrand ? `$${d.lb} - ${d.la} > 0$` : `$${d.lb} - ${d.la} < 0$`,
            cause: "a gardé le bon signe mais inversé les deux termes de la différence",
          },
        ],
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_num_comparer_quotient — LE CAS LIMITE : deux nombres NÉGATIFS
     ═══════════════════════════════════════════════════════════════════
     L'item 1 traite deux nombres STRICTEMENT POSITIFS et sa conclusion
     prévient : « avec des négatifs, elle s'inverse ». Personne ne le vérifiait.
     Deux températures négatives donnent le contexte, et l'explication descend
     sur un exemple concret — c'est ainsi que ces élèves se convainquent. */
  {
    kind: "template",
    id: "premiere_auto_comparer_quotient_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_comparer",
    microId: "auto_num_comparer_quotient",
    difficulty: 4,
    theme: "neutral",
    hint: "Essaie avec des nombres : si $b = -10$, que vaut $a$ ? Puis compare-les.",
    tags: [...TAGS, "comparer", "qcm"],
    generate: () => {
      const quotient = pick([0.5, 0.8, 1.25, 2] as const);
      // a = quotient × b, avec b < 0 : multiplier un NÉGATIF par un nombre
      // inférieur à 1 le rapproche de zéro, donc l'AUGMENTE. Tout s'inverse
      // par rapport au cas positif de l'item 1.
      const aPlusGrand = quotient < 1;
      const correct = aPlusGrand ? "$a > b$" : "$a < b$";
      const bExemple = -10;
      return {
        text:
          `Deux relevés de température sont tous les deux NÉGATIFS : $a$ °C et $b$ °C. ` +
          `On calcule leur quotient et l'on trouve $\\dfrac{a}{b} = ${fr(quotient)}$. Que peut-on en conclure ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          aPlusGrand ? "$a < b$" : "$a > b$",
          "$a = b$",
          "on ne peut pas conclure sans connaître les valeurs de $a$ et de $b$",
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Comparer deux nombres par leur quotient suppose qu'ils soient de MÊME SIGNE — et le sens de la conclusion dépend de ce signe.",
          "On remplace par des valeurs : le quotient fixe le rapport, quelles que soient les températures.",
          `$\\dfrac{a}{b} = ${fr(quotient)}$ signifie $a = ${fr(quotient)} \\times b$. ` +
            `Prenons $b = ${bExemple}$ °C : alors $a = ${fr(quotient)} \\times (${bExemple}) = ${fr(quotient * bExemple)}$ °C. ` +
            `Et $${fr(quotient * bExemple)} ${aPlusGrand ? ">" : "<"} ${bExemple}$.`,
          `Donc $a ${aPlusGrand ? ">" : "<"} b$. ⚠️ Avec deux nombres POSITIFS et le même quotient $${fr(quotient)}$, ` +
            `la conclusion serait l'INVERSE : c'est le signe commun qui décide du sens.`
        ),
        choiceDiagnostics: [
          {
            choice: aPlusGrand ? "$a < b$" : "$a > b$",
            cause: "a appliqué la règle des nombres positifs sans voir que les deux nombres sont négatifs",
          },
          {
            choice: "on ne peut pas conclure sans connaître les valeurs de $a$ et de $b$",
            cause: "le quotient suffit : il fixe le rapport entre les deux nombres, donc leur ordre",
          },
        ],
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_num_fractions_comparer — COMPARER À UN REPÈRE : $\frac{1}{2}$
     ═══════════════════════════════════════════════════════════════════
     L'item 1 compare des fractions de même numérateur. Ici les numérateurs ET
     les dénominateurs changent : on ne peut plus s'en sortir par le
     dénominateur, il faut passer par un repère — comparer le numérateur à la
     moitié du dénominateur. C'est l'automatisme qui sert vraiment en épreuve. */
  {
    kind: "template",
    id: "premiere_auto_comparer_fractions_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_comparer",
    microId: "auto_num_fractions_comparer",
    difficulty: 3,
    theme: "neutral",
    hint: "Une fraction dépasse $\\dfrac{1}{2}$ lorsque son numérateur dépasse la MOITIÉ de son dénominateur.",
    tags: [...TAGS, "fractions", "qcm"],
    generate: () => {
      const bonne = pick(AU_DESSUS_DEMI);
      const leurres = shuffle(AU_DESSOUS_DEMI).slice(0, 3);
      const [n, d] = bonne.split("/").map(Number);
      return {
        text: `Parmi ces quatre fractions, laquelle est SUPÉRIEURE à $\\dfrac{1}{2}$ ?`,
        format: "qcm",
        choices: makeChoices(latexFraction(bonne), leurres.map(latexFraction)),
        expected: [latexFraction(bonne)],
        comparator: "mcq_exact",
        explanation: exp(
          "Une fraction vaut $\\dfrac{1}{2}$ quand son numérateur est exactement la moitié de son dénominateur. Elle la dépasse quand le numérateur est plus grand que cette moitié.",
          "Pour chaque fraction, on calcule la moitié du dénominateur et on la compare au numérateur.",
          `Pour $\\dfrac{${n}}{${d}}$ : la moitié de $${d}$ vaut $${fr(d / 2)}$, et $${n} > ${fr(d / 2)}$. ` +
            `Les trois autres ont au contraire un numérateur plus petit que la moitié de leur dénominateur.`,
          `Seule $\\dfrac{${n}}{${d}}$ dépasse $\\dfrac{1}{2}$. ⚠️ Un grand dénominateur ne veut pas dire une petite fraction : ` +
            `c'est le RAPPORT des deux nombres qui compte.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_num_fractions_operations — L'AUTRE OPÉRATION : diviser
     ═══════════════════════════════════════════════════════════════════
     L'item 1 est une soustraction (mise au même dénominateur). La division est
     l'opération que l'on rate le plus : on divise les numérateurs entre eux au
     lieu de multiplier par l'inverse. Rien de commun avec le premier geste. */
  {
    kind: "template",
    id: "premiere_auto_fractions_op_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_fractions_puissances",
    microId: "auto_num_fractions_operations",
    difficulty: 3,
    theme: "neutral",
    hint: "Diviser par une fraction, c'est multiplier par son INVERSE : on retourne la seconde fraction.",
    tags: [...TAGS, "fractions", "short"],
    generate: () => {
      const a = pick([2, 3, 5] as const);
      const b = pick([3, 4, 5] as const);
      // ⛔ c ≠ a, sinon les numérateurs se neutralisent et le résultat se lit
      // sans méthode.
      const c = pick(([2, 3, 4] as const).filter((v) => v !== a));
      // ⛔ d ≠ c : diviser par 1 ne fait rien ; les deux fractions ne sont pas
      // égales (le quotient vaudrait 1, sans intérêt) ;
      // ⛔⛔ et d ≠ b : VU À LA RELECTURE (29/11). Avec $\frac{5}{3} \div
      // \frac{4}{3}$, les dénominateurs s'en vont et le résultat est $\frac{5}{4}$ :
      // l'élève peut diviser les numérateurs entre eux et tomber juste. Le
      // tirage enseignait alors exactement la règle que l'item dénonce — juste
      // au calcul, faux à l'enseignement.
      const d = pick(([3, 5, 7] as const).filter((v) => v !== c && v !== b && a * v !== b * c));
      const num = a * d;
      const den = b * c;
      return {
        text: `Combien vaut $\\dfrac{${a}}{${b}} \\div \\dfrac{${c}}{${d}}$ ?`,
        format: "short",
        expected: reponsesFraction(num, den),
        comparator: "fraction_decimal_equivalent",
        explanation: exp(
          "Diviser par une fraction non nulle revient à multiplier par son inverse : $\\dfrac{p}{q} \\div \\dfrac{r}{s} = \\dfrac{p}{q} \\times \\dfrac{s}{r}$.",
          "On retourne la SECONDE fraction, puis on multiplie numérateurs entre eux et dénominateurs entre eux.",
          `$\\dfrac{${a}}{${b}} \\div \\dfrac{${c}}{${d}} = \\dfrac{${a}}{${b}} \\times \\dfrac{${d}}{${c}} = \\dfrac{${a} \\times ${d}}{${b} \\times ${c}} = \\dfrac{${num}}{${den}}$.`,
          `Le résultat vaut $\\dfrac{${num}}{${den}}$. ⚠️ On ne divise JAMAIS les numérateurs entre eux : ` +
            `$\\dfrac{${a} \\div ${c}}{${b} \\div ${d}}$ ne veut rien dire ici.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_num_ecritures — L'INTRUS parmi quatre écritures
     ═══════════════════════════════════════════════════════════════════
     L'item 1 va de la fraction au pourcentage, dans un sens. Ici il faut
     circuler entre les TROIS écritures à la fois et repérer celle qui ne dit
     pas la même chose. L'intrus porte exactement l'erreur de l'item 1 — le
     $100$ oublié — mais pour la repérer il faut faire le chemin inverse. */
  {
    kind: "template",
    id: "premiere_auto_ecritures_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_fractions_puissances",
    microId: "auto_num_ecritures",
    difficulty: 3,
    theme: "neutral",
    hint: "Un pourcentage se lit « sur cent » : $12\\,\\%$ vaut $0{,}12$, et non $12$.",
    tags: [...TAGS, "ecritures", "qcm"],
    generate: () => {
      const cas = pick([
        { num: 1, den: 4 },
        { num: 3, den: 4 },
        { num: 2, den: 5 },
        { num: 3, den: 5 },
        { num: 1, den: 8 },
        { num: 7, den: 10 },
        { num: 9, den: 25 },
      ] as const);
      const decimal = cas.num / cas.den;
      const pourcent = decimal * 100;
      // L'intrus : l'écriture décimale affublée d'un signe %. Il vaut
      // decimal/100, donc il ne peut tomber sur aucune des trois autres.
      const intrus = `$${fr(decimal)}\\,\\%$`;
      return {
        text: `Trois de ces quatre écritures désignent le MÊME nombre. Laquelle est l'intruse ?`,
        format: "qcm",
        choices: makeChoices(intrus, [
          `$\\dfrac{${cas.num}}{${cas.den}}$`,
          `$${fr(decimal)}$`,
          `$${fr(pourcent)}\\,\\%$`,
        ]),
        expected: [intrus],
        comparator: "mcq_exact",
        explanation: exp(
          "Un même nombre s'écrit en fraction, en décimal et en pourcentage. Le signe $\\%$ vaut « divisé par cent » : $t\\,\\% = \\dfrac{t}{100}$.",
          "On ramène les quatre écritures au même format — le décimal, le plus simple à comparer.",
          `$\\dfrac{${cas.num}}{${cas.den}} = ${fr(decimal)}$, et $${fr(pourcent)}\\,\\% = \\dfrac{${fr(pourcent)}}{100} = ${fr(decimal)}$ : ` +
            `trois écritures du même nombre. Mais $${fr(decimal)}\\,\\% = \\dfrac{${fr(decimal)}}{100} = ${fr(decimal / 100)}$, ` +
            `cent fois plus petit.`,
          `L'intruse est $${fr(decimal)}\\,\\%$. ⚠️ Coller un $\\%$ derrière l'écriture décimale divise le nombre par cent — ` +
            `c'est l'erreur la plus fréquente sur les pourcentages.`
        ),
        choiceDiagnostics: [
          {
            choice: `$${fr(pourcent)}\\,\\%$`,
            cause: "est bien égal aux deux autres : c'est l'écriture en pourcentage correcte",
          },
        ],
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_num_calcul_mental — DÉCOMPOSER : multiplier par 99 ou 101
     ═══════════════════════════════════════════════════════════════════
     L'item 1 porte sur les priorités opératoires. Ici rien à prioriser : il
     faut DÉCOMPOSER le nombre pour que le calcul devienne faisable de tête.
     $\times 99$, c'est $\times 100$ puis une soustraction. */
  {
    kind: "template",
    id: "premiere_auto_calcul_mental_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_ordres_unites",
    microId: "auto_num_calcul_mental",
    difficulty: 3,
    theme: "neutral",
    hint: "$99 = 100 - 1$ et $101 = 100 + 1$ : passe par la centaine, puis corrige.",
    tags: [...TAGS, "calcul-mental", "short"],
    generate: () => {
      const ctx = pick([
        { intro: "Un grossiste reçoit", objet: "cartons", contenu: "bouteilles", parUnite: pick([12, 24, 25] as const) },
        { intro: "Une imprimerie prépare", objet: "paquets", contenu: "feuilles", parUnite: pick([35, 45, 50] as const) },
        { intro: "Une pépinière aligne", objet: "rangées", contenu: "plants", parUnite: pick([14, 15, 22] as const) },
      ] as const);
      const facteur = pick([99, 101] as const);
      const total = facteur * ctx.parUnite;
      return {
        text:
          `${ctx.intro} $${facteur}$ ${ctx.objet} de $${ctx.parUnite}$ ${ctx.contenu} chacun. ` +
          `Combien de ${ctx.contenu} au total ? (calcul mental, sans calculatrice)`,
        format: "short",
        expected: [fr(total)],
        comparator: "number_equal",
        explanation: exp(
          "Un calcul mental se mène en décomposant l'un des facteurs en nombres faciles à manipuler.",
          `On remplace $${facteur}$ par $100 ${facteur === 99 ? "- 1" : "+ 1"}$, puis on distribue.`,
          `$${facteur} \\times ${ctx.parUnite} = (100 ${facteur === 99 ? "-" : "+"} 1) \\times ${ctx.parUnite} = ` +
            `${100 * ctx.parUnite} ${facteur === 99 ? "-" : "+"} ${ctx.parUnite} = ${fr(total)}$.`,
          `Il y a $${fr(total)}$ ${ctx.contenu}. ⚠️ Poser la multiplication marche aussi, mais prend dix fois plus de temps : ` +
            `en épreuve, c'est la décomposition qu'on cherche.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_num_ordre_grandeur — ESTIMER UN QUOTIENT
     ═══════════════════════════════════════════════════════════════════
     L'item 1 estime un PRODUIT (prix × quantité). Une division ne s'arrondit
     pas de la même façon : il faut arrondir les deux nombres pour que la
     division tombe juste, et c'est un autre réflexe. */
  {
    kind: "template",
    id: "premiere_auto_ordre_grandeur_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_ordres_unites",
    microId: "auto_num_ordre_grandeur",
    difficulty: 3,
    theme: "neutral",
    hint: "Arrondis les DEUX nombres pour que la division tombe juste : $2\\,950 \\div 29 \\approx 3\\,000 \\div 30$.",
    tags: [...TAGS, "ordre-de-grandeur", "qcm"],
    generate: () => {
      // Chaque cas est tiré d'un bloc : le budget, l'effectif et l'estimation
      // vont ensemble. Tirer le budget et l'effectif séparément donnerait des
      // parts invraisemblables (piège payé au lot 2).
      const cas = pick([
        { intro: "Une association sportive partage un budget de", budget: 2950, n: 29, arrB: 3000, arrN: 30, estimation: 100, part: "bénévoles" },
        { intro: "Un comité des fêtes répartit une subvention de", budget: 5900, n: 31, arrB: 6000, arrN: 30, estimation: 200, part: "associations" },
        { intro: "Un collège répartit une dotation de", budget: 1980, n: 19, arrB: 2000, arrN: 20, estimation: 100, part: "classes" },
        { intro: "Une coopérative partage une recette de", budget: 8150, n: 39, arrB: 8000, arrN: 40, estimation: 200, part: "producteurs" },
        { intro: "Un club de rugby répartit un sponsoring de", budget: 12200, n: 61, arrB: 12000, arrN: 60, estimation: 200, part: "équipes" },
      ] as const);
      return {
        text:
          `${cas.intro} $${nb(cas.budget)}$ € entre ses $${cas.n}$ ${cas.part}, à parts égales. ` +
          `Quel est l'ordre de grandeur de la part de chacun ?`,
        format: "qcm",
        choices: makeChoices(`environ $${nb(cas.estimation)}$ €`, [
          `environ $${nb(cas.estimation * 10)}$ €`,
          `environ $${nb(cas.estimation / 10)}$ €`,
          `environ $${nb(cas.arrB - cas.arrN)}$ €`,
        ]),
        expected: [`environ $${nb(cas.estimation)}$ €`],
        comparator: "mcq_exact",
        explanation: exp(
          "Estimer un quotient, c'est remplacer les deux nombres par des valeurs proches CHOISIES pour que la division soit immédiate.",
          "On arrondit le dividende et le diviseur ensemble, puis on divise.",
          `$${nb(cas.budget)} \\approx ${nb(cas.arrB)}$ et $${cas.n} \\approx ${cas.arrN}$, donc la part vaut environ ` +
            `$${nb(cas.arrB)} \\div ${cas.arrN} = ${nb(cas.estimation)}$ € ` +
            `(le calcul exact donne $${fr(Math.round((cas.budget / cas.n) * 100) / 100)}$ €).`,
          `L'ordre de grandeur est $${nb(cas.estimation)}$ €. ⚠️ Pour un quotient, on n'arrondit pas « au plus proche » mais ` +
            `à des nombres qui se divisent bien entre eux.`
        ),
        choiceDiagnostics: [
          {
            choice: `environ $${nb(cas.arrB - cas.arrN)}$ €`,
            cause: "a soustrait au lieu de diviser : partager entre plusieurs personnes, c'est une division",
          },
        ],
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_num_vraisemblance — TESTER QUATRE RÉSULTATS
     ═══════════════════════════════════════════════════════════════════
     L'item 1 soumet UN résultat à juger. Ici on en propose quatre et un seul
     tient debout : le geste n'est plus de vérifier, mais de BALAYER — plus
     grand que le départ, du bon ordre, et pas dix fois trop. Aucun calcul
     exact n'est nécessaire, c'est tout l'intérêt. */
  {
    kind: "template",
    id: "premiere_auto_vraisemblance_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_ordres_unites",
    microId: "auto_num_vraisemblance",
    difficulty: 3,
    theme: "neutral",
    hint: "Une augmentation donne un résultat PLUS GRAND que le nombre de départ — mais à peine, si le pourcentage est petit.",
    tags: [...TAGS, "vraisemblance", "qcm"],
    generate: () => {
      const population = pick([8000, 12000, 24000] as const);
      const taux = pick([3, 5, 10] as const);
      const juste = population * (1 + taux / 100);
      const correct = `environ $${nb(juste)}$ habitants`;
      return {
        text:
          `Une commune compte $${nb(population)}$ habitants, et sa population augmente de $${taux}\\,\\%$ en un an. ` +
          `SANS faire le calcul exact, lequel de ces quatre résultats est le seul PLAUSIBLE ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          `environ $${nb(population * (1 - taux / 100))}$ habitants`,
          `environ $${nb((population * taux) / 100)}$ habitants`,
          `environ $${nb(population * taux)}$ habitants`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        explanation: exp(
          "Contrôler la vraisemblance, c'est encadrer le résultat AVANT de le calculer : on se demande entre quelles valeurs il doit tomber.",
          "Trois questions suffisent : le résultat est-il plus grand que le départ ? du même ordre de grandeur ? pas dix fois trop ?",
          `La population augmente, donc le résultat dépasse $${nb(population)}$ : cela écarte $${nb(population * (1 - taux / 100))}$. ` +
            `Elle augmente de $${taux}\\,\\%$ seulement, donc elle ne change pas d'ordre de grandeur : cela écarte ` +
            `$${nb((population * taux) / 100)}$ (c'est la HAUSSE seule, pas la population) et $${nb(population * taux)}$ ` +
            `(c'est la population multipliée par le taux).`,
          `Le seul résultat plausible est environ $${nb(juste)}$ habitants. Ce balayage prend cinq secondes et ` +
            `rattrape une erreur de calcul sans refaire le calcul.`
        ),
        choiceDiagnostics: [
          {
            choice: `environ $${nb((population * taux) / 100)}$ habitants`,
            cause: "a donné la HAUSSE (le nombre d'habitants gagnés), pas la population d'arrivée",
          },
          {
            choice: `environ $${nb(population * (1 - taux / 100))}$ habitants`,
            cause: "a fait baisser la population alors que l'énoncé annonce une augmentation",
          },
        ],
      };
    },
  },
];
