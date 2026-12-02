// ─── Fiche d'exercices : x ↦ aˣ, variations et courbe (1re, sans spé) ────────
//                              20 exercices corrigés
//
// Chapitre « Variation exponentielle » (BOP1VE) de la première SANS
// spécialité (28/09/2026), quatrième feuille : le sens de variation selon la
// base, la courbe qu'on LIT, et le lien suite géométrique → fonction qui la
// prolonge. Alignée sur
// `lib/tutor-v4/questionBank/premiere/maths/fonction-exponentielle.bank.ts`.
//
// ⛔ x ↦ aˣ avec a > 0 et x ⩾ 0 : pas d'exponentielle eˣ, pas de logarithme.
// Une équation aˣ = k se résout par LECTURE graphique, vérifiée par le calcul.
//
// ⭐⭐ LE FIL : LA BASE DÉCIDE DU SENS, LA COURBE N'EST PAS UNE DROITE. Les
// pièges nommés : f(0) lu 0 (2, 3), la moyenne de deux termes prise pour la
// valeur entre eux (6, 15), l'ordre des images renversé quand a < 1 (7), la
// perte fixe au lieu de la perte en pourcentage (9, 17), x compté en années
// quand il compte les décennies (11), la taille de départ qui ne décide pas
// à long terme (18).
//
// ⭐ Dessins : une courbe dans l'énoncé de chaque lecture — les courbes sont
// des points échantillonnés, écrits EN CLAIR, que le script recalcule.
// Contextes : économie (voiture 9, placement 16, vélo électrique 19), physique
// (lumière sous l'eau 15, pression en montagne 17), histoire-géo
// (recensements 11, deux villes et l'exode rural 18), sport (fréquence
// cardiaque 10, sortie longue 12), écologie (CO₂ 13, truites 20), nature
// (moisissure 14). Faits réels cités : la pression au niveau de la mer
// (environ 1 013 hPa), l'altitude du mont Blanc (environ 4,8 km) et de
// l'Everest (environ 8,8 km), exercice 17.
//
// ⭐ Recalcul : `scripts/verifier-exercices-premiere-expo-fonction-lecture.mjs`.
//
// Micro-compétences : expo_fct_variations (1, 2, 4, 7, 8, 9, 10, 12, 13, 14,
// 15, 16, 17, 18, 19, 20), expo_fct_graphique (3, 4, 5, 9, 10, 11, 12, 13,
// 14, 16, 17, 18, 19, 20), expo_fct_prolonger_suite (6, 8, 11, 15, 19, 20).
// 3/3.

import type { ReactNode } from "react";
import type { FicheExercicesData } from "@/lib/fiches-exercices/types";
import { ORANGE, repere, tableau, tableauVariations } from "@/lib/fiches-exercices/figures";

/** Un dessin d'appoint, montré à l'écran et pas sur papier : le PDF doit tenir
 *  en 12 pages. Les courbes qu'on LIT restent imprimées. */
const ecranSeulement = (dessin: ReactNode) => <div className="print:hidden">{dessin}</div>;

export const exercicesExpoFonctionLecturePremiere: FicheExercicesData = {
  matiere: "maths",
  matiereLabel: "Maths",
  classe: "premiere",
  notion: "expo-fonction-lecture",
  titre: "Fonction exponentielle : variations et courbe",
  accroche:
    "Vingt exercices pour lire la courbe d'une fonction x ↦ aˣ, trouver son sens de variation d'après sa base, et voir comment elle prolonge une suite géométrique. Des courbes à lire dans presque chaque énoncé, un rappel de cours avant chaque niveau, et une correction écrite étape par étape.",

  fichesCours: [],
  coachHref: "/coach-ia/maths?classe=premiere",

  series: [
    /* ───────────────────────── ★ Un seul geste ───────────────────────── */
    {
      niveau: 1,
      titre: "Un seul geste",
      consigne: "Une règle par exercice. On applique, on écrit le résultat.",
      rappel: [
        "$f(x) = a^x$, avec $a > 0$ et $x \\geq 0$. Si $a > 1$, $f$ est croissante ; si $0 < a < 1$, $f$ est décroissante ; si $a = 1$, $f$ est constante.",
        "Toutes ces courbes passent par le point $(0 ; 1)$, car $a^0 = 1$. Et $a^x > 0$ : la courbe reste au-dessus de l'axe des abscisses.",
        "La fonction $x \\mapsto a^x$ PROLONGE la suite géométrique $u_n = a^n$ : mêmes valeurs aux entiers, et des valeurs entre eux.",
      ],
      exercices: [
        {
          enonce: "Donner le sens de variation, pour $x \\geq 0$, de $f(x) = 1{,}8^x$, de $g(x) = 0{,}7^x$ et de $h(x) = 1^x$.",
          reponses: [
            { question: "f", attendu: "croissante" },
            { question: "g", attendu: "décroissante" },
            { question: "h", attendu: "constante" },
          ],
          correction:
            "On compare la base à $1$.\n$1{,}8 > 1$ : $f$ est croissante.\n$0 < 0{,}7 < 1$ : $g$ est décroissante.\n$1^x = 1$ pour tout $x$ : $h$ est constante.\n⚠️ $g$ décroît, mais reste strictement positive : $0{,}7^x$ n'atteint jamais $0$.\nSur le dessin : $f$ en bleu monte, $g$ en orange descend, $h$ en vert reste à $1$.",
          schema: ecranSeulement(repere([-1, 4, -1, 7], [{ pts: [[0, 1], [0.5, 1.34], [1, 1.8], [1.5, 2.41], [2, 3.24], [2.5, 4.35], [3, 5.83]] }, { pts: [[0, 1], [0.5, 0.84], [1, 0.7], [1.5, 0.59], [2, 0.49], [2.5, 0.41], [3, 0.34]], couleur: ORANGE }, { pts: [[0, 1], [3, 1]], couleur: "#16a34a" }])),
          micros: ["expo_fct_variations"],
        },
        {
          enonce: "Dresser le tableau de variations de $f(x) = 2^x$ sur l'intervalle $[0 ; 3]$.",
          correction:
            "$2 > 1$ : $f$ est croissante sur $[0 ; 3]$.\nAux bornes : $f(0) = 2^0 = 1$ et $f(3) = 2^3 = 8$.\nLe tableau a une seule flèche, qui monte de $1$ à $8$.\n⚠️ $f(0) = 1$, pas $0$.",
          schema: ecranSeulement(tableauVariations([0, 3], [1, 8], "f")),
          micros: ["expo_fct_variations"],
        },
        {
          enonce: "La courbe ci-dessous est celle de $f(x) = 2^x$ sur $[0 ; 3]$.\na) Lire $f(2)$.\nb) Lire une valeur approchée de $f(1{,}5)$.\nc) Calculer $f(1{,}5)$ au centième.\nd) Lire l'antécédent de $4$ par $f$.",
          figure: repere([-1, 4, -1, 9], [{ pts: [[0, 1], [0.5, 1.41], [1, 2], [1.5, 2.83], [2, 4], [2.5, 5.66], [3, 8]] }]),
          reponses: [
            { question: "a)", attendu: "4" },
            { question: "c)", attendu: "2,83", tolerance: 0.01 },
            { question: "d)", attendu: "2" },
          ],
          correction:
            "a) Le point d'abscisse $2$ a pour ordonnée $4$ : $f(2) = 4$.\nb) Au-dessus de $1{,}5$, la courbe est un peu en dessous de $3$ : on lit environ $2{,}8$.\nc) Le calcul donne $2^{1{,}5} \\approx 2{,}83$.\nd) On part de $4$ sur l'axe vertical, on rejoint la courbe, on descend : l'antécédent est $2$.\n⭐ Une lecture graphique donne une VALEUR APPROCHÉE ; le calcul la précise.",
          micros: ["expo_fct_graphique"],
        },
        {
          enonce: "Le repère montre les courbes de $f(x) = 1{,}5^x$ et de $g(x) = 0{,}5^x$ sur $[0 ; 4]$. Laquelle est la bleue ? Justifier sans calcul.",
          figure: repere([-1, 5, -1, 6], [
            { pts: [[0, 1], [0.5, 1.22], [1, 1.5], [1.5, 1.84], [2, 2.25], [2.5, 2.76], [3, 3.38], [3.5, 4.13], [4, 5.06]] },
            { pts: [[0, 1], [0.5, 0.71], [1, 0.5], [1.5, 0.35], [2, 0.25], [2.5, 0.18], [3, 0.13], [3.5, 0.09], [4, 0.06]], couleur: ORANGE },
          ]),
          reponses: [
            { attendu: ["f", "1,5^x"] },
          ],
          correction:
            "$1{,}5 > 1$ : $f$ est croissante. $0 < 0{,}5 < 1$ : $g$ est décroissante.\nLa courbe bleue monte : c'est celle de $f$. L'orange descend : c'est celle de $g$.\n⭐ Les deux se croisent en $(0 ; 1)$ : $1{,}5^0 = 0{,}5^0 = 1$.\n⚠️ L'orange s'approche de l'axe des abscisses sans jamais le toucher.",
          micros: ["expo_fct_variations", "expo_fct_graphique"],
        },
        {
          enonce: "a) Justifier que les courbes de toutes les fonctions $x \\mapsto a^x$ passent par un même point.\nb) Pour $x > 0$, lequel est le plus grand : $2^x$ ou $3^x$ ?\nc) Vérifier la réponse pour $x = 2$.",
          reponses: [
            { question: "a)", attendu: "(0 ; 1)", ordre: true },
            { question: "b)", attendu: "3^x" },
          ],
          correction:
            "a) $a^0 = 1$ pour tout $a > 0$ : toutes les courbes passent par le point $(0 ; 1)$.\nb) Pour $x > 0$, plus la base est grande, plus $a^x$ est grand : $3^x > 2^x$.\nc) Pour $x = 2$ : $3^2 = 9$ et $2^2 = 4$.\n⚠️ En $x = 0$, les deux valent $1$ : l'écart n'apparaît qu'ensuite.\nSur le dessin, $3^x$ en bleu, $2^x$ en orange.",
          schema: ecranSeulement(
            repere([-1, 3, -1, 10], [
              { pts: [[0, 1], [0.25, 1.32], [0.5, 1.73], [0.75, 2.28], [1, 3], [1.25, 3.95], [1.5, 5.2], [1.75, 6.84], [2, 9]] },
              { pts: [[0, 1], [0.5, 1.41], [1, 2], [1.5, 2.83], [2, 4]], couleur: ORANGE },
            ], [], undefined, true),
          ),
          micros: ["expo_fct_graphique"],
        },
        {
          enonce: "On considère la suite $u_n = 2^n$ et la fonction $f(x) = 2^x$.\na) Comparer $u_3$ et $f(3)$.\nb) Calculer $f(2{,}5)$ au centième.\nc) Entre quels termes de la suite se trouve $f(2{,}5)$ ?\nd) Que sait calculer la fonction, que la suite ne sait pas calculer ?",
          reponses: [
            { question: "a)", attendu: "8" },
            { question: "b)", attendu: "5,66", tolerance: 0.01 },
          ],
          correction:
            "a) $u_3 = 2^3 = 8$ et $f(3) = 2^3 = 8$ : les mêmes. Aux entiers, la fonction et la suite coïncident.\nb) $f(2{,}5) = 2^{2{,}5} \\approx 5{,}66$.\nc) $5{,}66$ est entre $u_2 = 4$ et $u_3 = 8$.\nd) La suite n'a de valeur qu'aux rangs entiers ; la fonction en a une pour tout $x \\geq 0$ : elle PROLONGE la suite.\n⚠️ $f(2{,}5)$ n'est pas la moyenne de $4$ et $8$, soit $6$ : entre deux points, la courbe n'est pas une droite.\nSur le dessin, les points rouges des rangs entiers sont ceux de la suite ; le point d'abscisse $2{,}5$ n'existe que pour la fonction.",
          schema: ecranSeulement(repere([-1, 4, -1, 9], [{ pts: [[0, 1], [0.5, 1.41], [1, 2], [1.5, 2.83], [2, 4], [2.5, 5.66], [3, 8]] }], [{ x: 0, y: 1 }, { x: 1, y: 2 }, { x: 2, y: 4 }, { x: 2.5, y: 5.66 }, { x: 3, y: 8 }])),
          micros: ["expo_fct_prolonger_suite"],
        },
        {
          enonce: "Sans calculatrice, comparer :\na) $0{,}8^{2{,}5}$ et $0{,}8^3$ ;\nb) $1{,}2^{1{,}5}$ et $1{,}2^2$.",
          correction:
            "a) $x \\mapsto 0{,}8^x$ est décroissante, car $0{,}8 < 1$. Comme $2{,}5 < 3$, les images sont rangées dans l'ordre CONTRAIRE : $0{,}8^{2{,}5} > 0{,}8^3$.\nb) $x \\mapsto 1{,}2^x$ est croissante, car $1{,}2 > 1$. Comme $1{,}5 < 2$ : $1{,}2^{1{,}5} < 1{,}2^2$.\n✔️ À la calculatrice : $0{,}8^{2{,}5} \\approx 0{,}572$ et $0{,}8^3 = 0{,}512$ ; $1{,}2^{1{,}5} \\approx 1{,}315$ et $1{,}2^2 = 1{,}44$.\nSur le dessin : $0{,}8^x$ en orange descend, donc le point en $2{,}5$ est plus haut que celui en $3$ ; $1{,}2^x$ en bleu monte, donc le point en $1{,}5$ est plus bas que celui en $2$.",
          schema: ecranSeulement(repere([-1, 4, -1, 2], [{ pts: [[0, 1], [0.5, 0.89], [1, 0.8], [1.5, 0.72], [2, 0.64], [2.5, 0.57], [3, 0.51]], couleur: ORANGE }, { pts: [[0, 1], [0.5, 1.1], [1, 1.2], [1.5, 1.31], [2, 1.44]] }], [{ x: 2.5, y: 0.57 }, { x: 3, y: 0.512 }, { x: 1.5, y: 1.31 }, { x: 2, y: 1.44 }])),
          micros: ["expo_fct_variations"],
        },
        {
          enonce: "On considère la suite géométrique $v_n = 3 \\times 0{,}5^n$.\na) Quelle fonction prolonge cette suite ?\nb) Calculer $f(1{,}5)$ au centième.\nc) Où se trouve le point $(1{,}5 ; f(1{,}5))$ par rapport aux points de la suite ?\nd) Cette fonction est-elle croissante ou décroissante ?",
          reponses: [
            { question: "a)", attendu: "3×0,5^x" },
            { question: "b)", attendu: "1,06", tolerance: 0.01 },
            { question: "d)", attendu: "décroissante" },
          ],
          correction:
            "a) $f(x) = 3 \\times 0{,}5^x$, pour $x \\geq 0$ : elle prend les mêmes valeurs que la suite aux entiers.\nb) $f(1{,}5) = 3 \\times 0{,}5^{1{,}5} \\approx 1{,}06$.\nc) Le point $(1{,}5 ; 1{,}06)$ est sur la courbe, entre les points de rangs $1$ et $2$.\nd) $0 < 0{,}5 < 1$ et $3 > 0$ : $f$ est décroissante, comme la suite.\nSur le dessin, les points rouges sont ceux de la suite, et la courbe les relie.",
          schema: ecranSeulement(
            repere([-1, 5, -1, 4], [{ pts: [[0, 3], [0.5, 2.12], [1, 1.5], [1.5, 1.06], [2, 0.75], [2.5, 0.53], [3, 0.38], [3.5, 0.27], [4, 0.19]] }], [
              { x: 0, y: 3 },
              { x: 1, y: 1.5 },
              { x: 1.5, y: 1.06 },
              { x: 2, y: 0.75 },
              { x: 3, y: 0.375 },
              { x: 4, y: 0.1875 },
            ]),
          ),
          micros: ["expo_fct_prolonger_suite", "expo_fct_variations"],
        },
      ],
    },

    /* ───────────────────────── ★★ Type devoir ───────────────────────── */
    {
      niveau: 2,
      titre: "Type devoir",
      consigne: "Lire sur la courbe, puis vérifier par le calcul, et conclure par une phrase.",
      rappel: [
        "Lire $f(a)$ : on part de $a$ sur l'axe horizontal, on monte jusqu'à la courbe, on lit l'ordonnée.",
        "Résoudre $f(x) = k$ : on part de $k$ sur l'axe vertical, on va jusqu'à la courbe, on lit l'abscisse. C'est une valeur approchée.",
        "Base plus grande que $1$ : la courbe monte de plus en plus vite. Base entre $0$ et $1$ : elle descend de moins en moins vite, sans toucher l'axe.",
      ],
      exercices: [
        {
          titre: "La valeur d'une voiture",
          enonce:
            "Une voiture neuve vaut $12\\,000$ €. Sa valeur, en milliers d'euros, au bout de $x$ années, est $V(x) = 12 \\times 0{,}8^x$ (modèle), représentée ci-dessous.\na) Quel est le sens de variation de $V$ ?\nb) Justifier la réponse avec la base.\nc) Lire une valeur approchée de $V(2)$.\nd) Calculer $V(2)$.\ne) Lire une valeur approchée du temps au bout duquel la voiture a perdu la moitié de sa valeur.\nf) Vaudra-t-elle un jour $0$ € selon ce modèle ?",
          figure: repere([-1, 6, -1, 13], [{ pts: [[0, 12], [0.5, 10.73], [1, 9.6], [1.5, 8.59], [2, 7.68], [2.5, 6.87], [3, 6.14], [3.5, 5.5], [4, 4.92], [4.5, 4.4], [5, 3.93]] }], [], undefined, true),
          reponses: [
            { question: "a)", attendu: "décroissante" },
            { question: "d)", attendu: ["7,68", "7 680 €"], tolerance: 0.1 },
            { question: "e)", attendu: "3", tolerance: 0.2 },
            { question: "f)", attendu: ["non", "faux"] },
          ],
          correction:
            "a) $V$ est décroissante.\nb) Sa base vérifie $0 < 0{,}8 < 1$. La voiture perd de la valeur chaque année.\nc) On lit environ $7{,}7$.\nd) Le calcul : $V(2) = 12 \\times 0{,}64 = 7{,}68$, soit $7\\,680$ €.\ne) La moitié, c'est $6$ milliers d'euros. On part de $6$ sur l'axe vertical : la courbe atteint cette hauteur pour $x$ un peu plus grand que $3$. Environ $3$ ans et un mois.\n✔️ $V(3) = 12 \\times 0{,}512 \\approx 6{,}14$ : encore un peu au-dessus de $6$.\nf) Non : $0{,}8^x$ reste strictement positif. La valeur s'approche de $0$ sans l'atteindre.\n⚠️ Elle ne perd pas $20$ % de $12\\,000$ €, soit $2\\,400$ €, chaque année : elle perd $20$ % de sa valeur DU MOMENT.",
          schema: ecranSeulement(
            repere([-1, 6, -1, 13], [{ pts: [[0, 12], [0.5, 10.73], [1, 9.6], [1.5, 8.59], [2, 7.68], [2.5, 6.87], [3, 6.14], [3.5, 5.5], [4, 4.92], [4.5, 4.4], [5, 3.93]] }], [
              { x: 3.11, y: 6 },
            ], 6, true),
          ),
          micros: ["expo_fct_graphique", "expo_fct_variations"],
        },
        {
          titre: "Le cœur après un sprint",
          enonce:
            "Après un sprint, on mesure l'écart entre la fréquence cardiaque d'une sportive et sa fréquence au repos. Cet écart, en dizaines de battements par minute, vaut $E(x) = 8 \\times 0{,}7^x$ au bout de $x$ minutes (modèle).\na) L'écart augmente-t-il ou diminue-t-il ?\nb) Justifier la réponse avec la base.\nc) Lire des valeurs approchées de $E(1)$ et $E(3)$.\nd) Calculer $E(1)$ et $E(3)$.\ne) Au bout de combien de minutes l'écart passe-t-il sous $20$ battements par minute ?",
          figure: repere([-1, 6, -1, 9], [{ pts: [[0, 8], [0.5, 6.69], [1, 5.6], [1.5, 4.69], [2, 3.92], [2.5, 3.28], [3, 2.74], [3.5, 2.3], [4, 1.92], [4.5, 1.61], [5, 1.34]] }]),
          reponses: [
            { question: "a)", attendu: ["diminue", "décroissante"] },
            { question: "d) E(1)", attendu: "5,6", tolerance: 0.01 },
            { question: "d) E(3)", attendu: "2,74", tolerance: 0.01 },
            { question: "e)", attendu: "4", tolerance: 0.2 },
          ],
          correction:
            "a) L'écart diminue.\nb) $0 < 0{,}7 < 1$ : $E$ est décroissante. Le cœur ralentit, et revient vers son rythme de repos.\nc) Sur la courbe, on lit environ $5{,}6$ pour $E(1)$ et environ $2{,}7$ pour $E(3)$.\nd) $E(1) = 8 \\times 0{,}7 = 5{,}6$ dizaines, soit $56$ battements par minute d'écart.\n$E(3) = 8 \\times 0{,}343 \\approx 2{,}74$ dizaines, soit environ $27$ battements.\ne) $20$ battements, c'est $2$ dizaines. La courbe passe sous la hauteur $2$ un peu avant $x = 4$ : $E(4) \\approx 1{,}92$. Réponse : un peu moins de $4$ minutes.\n⭐ Plus l'écart est petit, plus il diminue lentement : la courbe s'aplatit.",
          micros: ["expo_fct_variations", "expo_fct_graphique"],
        },
        {
          titre: "Les recensements d'une ville",
          enonce:
            "Une ville est recensée tous les dix ans. On modélise sa population, en dizaines de milliers d'habitants, par $P(x) = 5 \\times 1{,}2^x$, où $x$ compte les DÉCENNIES depuis 1900. Les points rouges sont les recensements ; la courbe bleue, la fonction $P$.\na) Donner les populations recensées en 1900, 1910 et 1920.\nb) Quelle suite forment ces trois populations ?\nc) Quelle population le modèle donne-t-il en 1925 ?\nd) À quoi sert la fonction, puisque les recensements n'ont lieu que tous les dix ans ?",
          figure: repere([-1, 5, -1, 12], [{ pts: [[0, 5], [0.5, 5.48], [1, 6], [1.5, 6.57], [2, 7.2], [2.5, 7.89], [3, 8.64], [3.5, 9.46], [4, 10.37]] }], [
            { x: 0, y: 5 },
            { x: 1, y: 6 },
            { x: 2, y: 7.2 },
            { x: 3, y: 8.64 },
            { x: 4, y: 10.37 },
          ], undefined, true),
          reponses: [
            { question: "a)", attendu: ["50 000 ; 60 000 ; 72 000", "5 ; 6 ; 7,2"], ordre: true },
            { question: "b)", attendu: ["géométrique", "suite géométrique"] },
            { question: "c)", attendu: "79 000", tolerance: 150 },
          ],
          correction:
            "a) $P(0) = 5$, $P(1) = 6$, $P(2) = 7{,}2$ : $50\\,000$, $60\\,000$ et $72\\,000$ habitants.\nb) Une suite géométrique de raison $1{,}2$ : on multiplie par $1{,}2$ à chaque décennie.\nc) 1925, c'est $x = 2{,}5$ décennies. $P(2{,}5) = 5 \\times 1{,}2^{2{,}5} \\approx 7{,}89$ dizaines de milliers, soit environ $79\\,000$ habitants.\nd) La fonction PROLONGE la suite : sa courbe passe par tous les points des recensements, et donne une estimation entre deux recensements.\n⚠️ 1925 n'est pas $x = 25$ : ici, $x$ compte les décennies, pas les années.",
          micros: ["expo_fct_prolonger_suite", "expo_fct_graphique"],
        },
        {
          titre: "La sortie longue",
          enonce:
            "Une coureuse augmente la distance de sa sortie longue de $10$ % par semaine (modèle). La courbe donne $D(x) = 6 \\times 1{,}1^x$, la distance en km, $x$ semaines après le début de sa préparation.\na) Quel est le sens de variation de $D$ ?\nb) Lire à partir de quelle semaine sa sortie dépasse $9$ km. Le vérifier par le calcul.\nc) Son entraîneur veut qu'elle ne dépasse pas $10$ km avant la semaine $6$. Le plan est-il respecté ?",
          figure: repere([-1, 7, -1, 12], [{ pts: [[0, 6], [1, 6.6], [2, 7.26], [3, 7.99], [4, 8.78], [5, 9.66], [6, 10.63]] }], [], undefined, true),
          reponses: [
            { question: "a)", attendu: "croissante" },
            { question: "b)", attendu: "5" },
            { question: "c)", attendu: ["oui", "vrai"] },
          ],
          correction:
            "a) $1{,}1 > 1$ : $D$ est croissante.\nb) On part de $9$ sur l'axe vertical : la courbe atteint cette hauteur entre $x = 4$ et $x = 5$. Les sorties ont lieu aux semaines entières : c'est à partir de la semaine $5$.\nCalcul : $D(4) = 6 \\times 1{,}1^4 \\approx 8{,}78$ et $D(5) \\approx 9{,}66$. ✔️\nc) $D(5) \\approx 9{,}66$, sous $10$, et $D(6) \\approx 10{,}63$, au-dessus : elle dépasse $10$ km à la semaine $6$, pas avant. Le plan est respecté.\n⭐ Chaque semaine, elle ajoute un peu plus que la précédente : $+0{,}6$ km, puis $+0{,}66$ km…",
          micros: ["expo_fct_graphique", "expo_fct_variations"],
        },
        {
          titre: "Deux scénarios pour le climat",
          enonce:
            "Deux scénarios de baisse des émissions de CO₂ d'une région, en indice (base $10$ en 2025) : scénario $A$, $-5$ % par an, $f(x) = 10 \\times 0{,}95^x$ (en bleu) ; scénario $B$, $-10$ % par an, $g(x) = 10 \\times 0{,}9^x$ (en orange). $x$ compte les années depuis 2025.\na) Justifier que les deux fonctions sont décroissantes.\nb) Laquelle des deux fonctions décroît le plus vite ?\nc) Lire en quelle année le scénario $B$ divise les émissions par deux. La ligne en pointillés marque la moitié.\nd) Le scénario $A$ y parvient-il en 2035 ?",
          figure: repere([-1, 11, -1, 11], [
            { pts: [[0, 10], [1, 9.5], [2, 9.03], [3, 8.57], [4, 8.15], [5, 7.74], [6, 7.35], [7, 6.98], [8, 6.63], [9, 6.3], [10, 5.99]] },
            { pts: [[0, 10], [1, 9], [2, 8.1], [3, 7.29], [4, 6.56], [5, 5.9], [6, 5.31], [7, 4.78], [8, 4.3], [9, 3.87], [10, 3.49]], couleur: ORANGE },
          ], [], 5, true),
          reponses: [
            { question: "b)", attendu: ["g", "B", "scénario B"] },
            { question: "c)", attendu: "2032" },
            { question: "d)", attendu: ["non", "faux"] },
          ],
          correction:
            "a) $0{,}95$ et $0{,}9$ sont entre $0$ et $1$ : les deux fonctions sont décroissantes.\nb) La base la plus petite, $0{,}9$, fait baisser le plus vite : la courbe orange passe en dessous.\nc) La courbe orange passe sous la hauteur $5$ entre $x = 6$ et $x = 7$ : $g(6) \\approx 5{,}31$ et $g(7) \\approx 4{,}78$. C'est en 2032, pour $x = 7$.\nd) En 2035, $x = 10$ : $f(10) = 10 \\times 0{,}95^{10} \\approx 5{,}99$. Encore au-dessus de $5$ : non.\n⚠️ Dix baisses de $5$ % ne font pas $-50$ % : il reste environ $60$ % des émissions.",
          micros: ["expo_fct_variations", "expo_fct_graphique"],
        },
        {
          titre: "Une tache de moisissure",
          enonce:
            "On mesure la surface d'une tache de moisissure, en cm², sur une tranche de pain. On la modélise par $f(x) = a^x$, où $x$ est le temps en jours et $a > 0$. La courbe passe par le point $A$.\na) Lire $f(0)$ et $f(1)$.\nb) En déduire $a$.\nc) La fonction est-elle croissante ?\nd) Calculer $f(2)$ et $f(3)$.\ne) Comparer ces deux valeurs à la courbe.\nf) Selon ce modèle, quelle surface au bout de $6$ jours ?\ng) Ce modèle est-il réaliste sur des semaines ?",
          figure: repere([-1, 4, -1, 5], [{ pts: [[0, 1], [0.5, 1.22], [1, 1.5], [1.5, 1.84], [2, 2.25], [2.5, 2.76], [3, 3.38]] }], [
            { x: 1, y: 1.5, label: "A" },
          ]),
          reponses: [
            { question: "a) f(0)", attendu: "1" },
            { question: "a) f(1)", attendu: "1,5" },
            { question: "b)", attendu: "1,5" },
            { question: "c)", attendu: ["oui", "vrai"] },
            { question: "d) f(2)", attendu: "2,25" },
            { question: "d) f(3)", attendu: "3,375" },
            { question: "f)", attendu: "11,4", tolerance: 0.1 },
          ],
          correction:
            "a) $f(0) = 1$ : normal, puisque $a^0 = 1$. Au point $A$, $f(1) = 1{,}5$.\nb) Or $f(1) = a^1 = a$ : donc $a = 1{,}5$.\nc) $1{,}5 > 1$ : $f$ est croissante.\nd) $f(2) = 1{,}5^2 = 2{,}25$ et $f(3) = 1{,}5^3 = 3{,}375$.\ne) Ce sont bien les hauteurs de la courbe en $2$ et en $3$.\nf) $f(6) = 1{,}5^6 \\approx 11{,}4$ cm².\ng) Possible sur quelques jours ; sur des semaines, la tache deviendrait plus grande que le pain : le modèle ne vaut qu'un temps.\n⭐ Sur la courbe de $x \\mapsto a^x$, le point d'abscisse $1$ donne directement la base : $f(1) = a$.",
          micros: ["expo_fct_graphique", "expo_fct_variations"],
        },
        {
          titre: "La lumière entre deux profondeurs",
          enonce:
            "Sous l'eau d'un lac, l'intensité lumineuse (en % de celle de la surface) est donnée, mètre par mètre, par la suite $u_n = 100 \\times 0{,}8^n$ (modèle).\na) Quelle fonction $f$ prolonge cette suite à toutes les profondeurs $x \\geq 0$ ?\nb) Calculer l'intensité à $2{,}5$ m de profondeur, au dixième.\nc) Quel est le sens de variation de $f$ ?\nd) Sans calcul, entre quelles valeurs se trouve l'intensité entre $2$ m et $3$ m ?",
          reponses: [
            { question: "a)", attendu: "100×0,8^x" },
            { question: "b)", attendu: "57,2", tolerance: 0.1 },
            { question: "c)", attendu: "décroissante" },
            { question: "d)", attendu: "51,2 ; 64" },
          ],
          correction:
            "a) $f(x) = 100 \\times 0{,}8^x$ : aux entiers, $f(n) = u_n$.\nb) $f(2{,}5) = 100 \\times 0{,}8^{2{,}5} \\approx 57{,}2$ %.\nc) $0 < 0{,}8 < 1$ : $f$ est décroissante.\nd) Entre $2$ m et $3$ m, l'intensité est donc comprise entre $u_3 = 51{,}2$ % et $u_2 = 64$ %.\n✔️ $57{,}2$ est bien entre les deux.\n⚠️ À $2{,}5$ m, l'intensité n'est pas la moyenne de $64$ et $51{,}2$, soit $57{,}6$ : la courbe n'est pas une droite.\nSur le dessin, l'intensité est en dizaines de %.",
          schema: ecranSeulement(
            repere([-1, 5, -1, 11], [{ pts: [[0, 10], [0.5, 8.94], [1, 8], [1.5, 7.16], [2, 6.4], [2.5, 5.72], [3, 5.12], [3.5, 4.58], [4, 4.1]] }], [
              { x: 0, y: 10 },
              { x: 1, y: 8 },
              { x: 2, y: 6.4 },
              { x: 2.5, y: 5.72 },
              { x: 3, y: 5.12 },
              { x: 4, y: 4.096 },
            ], undefined, true),
          ),
          micros: ["expo_fct_prolonger_suite", "expo_fct_variations"],
        },
        {
          titre: "Un placement sur dix ans",
          enonce:
            "Un capital de $5\\,000$ € est placé à $4$ % par an. Au bout de $x$ années, il vaut $C(x) = 5\\,000 \\times 1{,}04^x$ euros. Voici son tableau de variations sur $[0 ; 10]$.\na) Quel est le sens de variation de $C$ ?\nb) Justifier la réponse avec la base.\nc) Quel est le capital minimal sur $[0 ; 10]$ ?\nd) Quel est le capital maximal sur $[0 ; 10]$ ?\ne) Le capital dépasse-t-il $6\\,000$ € avant $10$ ans ?\nf) Justifier la réponse.\ng) Trouver à la calculatrice l'année où le capital dépasse $6\\,000$ €.",
          figure: tableauVariations([0, 10], ["5 000", "7 401,22"], "C"),
          reponses: [
            { question: "a)", attendu: "croissante" },
            { question: "c)", attendu: "5 000" },
            { question: "d)", attendu: "7 401,22", tolerance: 0.01 },
            { question: "e)", attendu: ["oui", "vrai"] },
            { question: "g)", attendu: "5" },
          ],
          correction:
            "a) $C$ est croissante.\nb) Sa base $1{,}04$ est supérieure à $1$. La flèche monte.\nc) Le minimum est au départ : $C(0) = 5\\,000$ €.\nd) Le maximum est à la fin : $C(10) \\approx 7\\,401{,}22$ €.\ne) Oui.\nf) $C$ est croissante et passe de $5\\,000$ à environ $7\\,401$ : elle franchit $6\\,000$ en chemin.\ng) À la calculatrice : $C(4) \\approx 5\\,849{,}29$ et $C(5) \\approx 6\\,083{,}26$. Le capital dépasse $6\\,000$ € au bout de $5$ ans.\n⭐ Le tableau ne donne pas les valeurs intermédiaires, mais il garantit que la fonction passe par toutes les valeurs entre ses bornes.",
          micros: ["expo_fct_variations", "expo_fct_graphique"],
        },
      ],
    },

    /* ───────────────────────── ★★★ Problèmes ───────────────────────── */
    {
      niveau: 3,
      titre: "Problèmes",
      consigne: "Un problème complet, avec ses questions qui s'enchaînent. Calculatrice autorisée.",
      rappel: [
        "On lit, puis on vérifie par le calcul : une lecture donne une valeur approchée.",
        "Le sens de variation se déduit de la base : $a > 1$, croissante ; $0 < a < 1$, décroissante.",
        "Une suite géométrique ne donne que les valeurs aux entiers ; la fonction qui la prolonge donne aussi toutes les valeurs entre eux.",
      ],
      exercices: [
        {
          titre: "L'air en montagne",
          enonce:
            "La pression de l'air diminue avec l'altitude. Dans un modèle simple, elle vaut $P(x) = 1\\,013 \\times 0{,}88^x$ hectopascals (hPa) à $x$ km d'altitude. La courbe la donne en centaines de hPa.\na) Que vaut $P(0)$ ?\nb) Quel est le sens de variation de $P$ ?\nc) Pourquoi $P$ a-t-elle ce sens de variation ?\nd) Le sommet du mont Blanc est à environ $4{,}8$ km d'altitude. Lire une valeur approchée de la pression à ce sommet.\ne) Calculer la pression au sommet du mont Blanc (à l'unité).\nf) Lire une valeur approchée de l'altitude où la pression est la moitié de celle du niveau de la mer.\ng) Le sommet de l'Everest est à environ $8{,}8$ km. Quelle fraction de la pression du niveau de la mer y reste-t-il ?",
          figure: repere([-1, 10, -1, 11], [{ pts: [[0, 10.13], [1, 8.91], [2, 7.84], [3, 6.9], [4, 6.07], [5, 5.35], [6, 4.7], [7, 4.14], [8, 3.64], [9, 3.21]] }], [], undefined, true),
          reponses: [
            { question: "a)", attendu: "1 013" },
            { question: "b)", attendu: "décroissante" },
            { question: "e)", attendu: "548", tolerance: 1 },
            { question: "f)", attendu: "5,4", tolerance: 0.1 },
            { question: "g)", attendu: ["0,325", "1/3"], tolerance: 0.01 },
          ],
          correction:
            "a) $P(0) = 1\\,013$ hPa : la pression au niveau de la mer.\nb) $P$ est décroissante : la pression baisse quand on monte.\nc) Sa base vérifie $0 < 0{,}88 < 1$.\nd) En $x = 4{,}8$, on lit un peu plus de $5$ centaines.\ne) Calcul : $P(4{,}8) = 1\\,013 \\times 0{,}88^{4{,}8} \\approx 548$ hPa.\nf) La moitié, c'est $506{,}5$ hPa, soit environ $5{,}1$ centaines. La courbe atteint cette hauteur pour $x \\approx 5{,}4$ : vers $5{,}4$ km d'altitude.\n✔️ $P(5{,}4) \\approx 508$ hPa, tout près de la moitié.\ng) $0{,}88^{8{,}8} \\approx 0{,}325$ : il reste environ un tiers de la pression du niveau de la mer.\n⭐ C'est pourquoi on respire mal en haute montagne : chaque inspiration apporte moins d'air.\n⚠️ La pression ne baisse pas de $12$ % de $1\\,013$ hPa à chaque kilomètre : elle baisse de $12$ % de sa valeur à l'altitude où l'on est.",
          micros: ["expo_fct_variations", "expo_fct_graphique"],
        },
        {
          titre: "Deux villes, deux rythmes",
          enonce:
            "Avec l'exode rural, deux villes grandissent. La ville $A$ compte $30\\,000$ habitants en 1950 et gagne $3$ % par an ; la ville $B$ en compte $20\\,000$ et gagne $5$ % par an (modèles). Le graphique donne leurs populations en dizaines de milliers ; l'abscisse compte les DÉCENNIES depuis 1950 ($A$ en bleu, $B$ en orange).\na) Exprimer les deux populations, en dizaines de milliers, en fonction du nombre $t$ d'années depuis 1950.\nb) Donner le sens de variation de ces deux fonctions.\nc) Lire vers quelle année $B$ dépasse $A$.\nd) Vérifier par le calcul que $A$ est encore devant en 1970.\ne) Vérifier par le calcul que $B$ est passée devant en 1975.\nf) La ville $B$ était plus petite au départ. Pourquoi finit-elle devant ?",
          figure: repere([-1, 4, -1, 10], [
            { pts: [[0, 3], [0.5, 3.48], [1, 4.03], [1.5, 4.67], [2, 5.42], [2.5, 6.28], [3, 7.28]] },
            { pts: [[0, 2], [0.5, 2.55], [1, 3.26], [1.5, 4.16], [2, 5.31], [2.5, 6.77], [3, 8.64]], couleur: ORANGE },
          ], [], undefined, true),
          reponses: [
            { question: "a) A", attendu: "3×1,03^t" },
            { question: "a) B", attendu: "2×1,05^t" },
            { question: "b)", attendu: "croissante" },
            { question: "c)", attendu: "1971", tolerance: 1 },
            { question: "d) A(20)", attendu: "5,42", tolerance: 0.01 },
            { question: "d) B(20)", attendu: "5,31", tolerance: 0.01 },
            { question: "e) A(25)", attendu: "6,28", tolerance: 0.01 },
            { question: "e) B(25)", attendu: "6,77", tolerance: 0.01 },
          ],
          correction:
            "a) $A(t) = 3 \\times 1{,}03^t$ et $B(t) = 2 \\times 1{,}05^t$.\nb) Les bases $1{,}03$ et $1{,}05$ sont plus grandes que $1$ : les deux fonctions sont croissantes.\nc) Les courbes se croisent un peu après l'abscisse $2$, soit un peu plus de $20$ ans après 1950 : vers 1971.\nd) En 1970, $t = 20$ : $A(20) \\approx 5{,}42$ et $B(20) \\approx 5{,}31$ : $A$ est encore devant.\ne) En 1975, $t = 25$ : $A(25) \\approx 6{,}28$ et $B(25) \\approx 6{,}77$ : $B$ est passée devant.\nf) $B$ a la plus grande base : sa courbe monte plus vite, et finit par rattraper $A$, quel que soit l'écart de départ.\n⭐ À long terme, c'est le TAUX qui décide, pas la taille de départ.\n⚠️ Sur le graphique, l'abscisse $2$ veut dire $20$ ans, pas $2$ ans.",
          micros: ["expo_fct_variations", "expo_fct_graphique"],
        },
        {
          titre: "Un vélo électrique d'occasion",
          enonce:
            "Un vélo électrique neuf coûte $1\\,000$ €. On estime qu'il perd $30$ % de sa valeur par an (modèle). Sa valeur au bout de $n$ années entières est $v_n = 1\\,000 \\times 0{,}7^n$ ; la courbe représente, en centaines d'euros, la fonction $V(x) = 1\\,000 \\times 0{,}7^x$.\na) Quelle différence y a-t-il entre $v_n$ et $V(x)$ ?\nb) Comparer $v_2$ et $V(2)$.\nc) Quel est le sens de variation de $V$ ?\nd) Lire au bout de combien de temps le vélo a perdu la moitié de sa valeur. Le vérifier avec $V(1{,}5)$ et $V(2)$.\ne) Un acheteur en propose $600$ € au bout de $18$ mois. Est-ce plus ou moins que la valeur du modèle ?",
          figure: repere([-1, 6, -1, 11], [{ pts: [[0, 10], [0.5, 8.37], [1, 7], [1.5, 5.86], [2, 4.9], [2.5, 4.1], [3, 3.43], [3.5, 2.87], [4, 2.4], [4.5, 2.01], [5, 1.68]] }], [], undefined, true),
          reponses: [
            { question: "b)", attendu: "490" },
            { question: "c)", attendu: "décroissante" },
            { question: "d)", attendu: "2", tolerance: 0.1 },
            { question: "d) V(1,5)", attendu: "585,66", tolerance: 0.01 },
            { question: "e)", attendu: "plus" },
          ],
          correction:
            "a) La suite ne donne la valeur qu'au bout d'années ENTIÈRES ; la fonction la donne à tout moment : elle prolonge la suite.\nb) $v_2 = V(2) = 1\\,000 \\times 0{,}49 = 490$ €.\nc) $0 < 0{,}7 < 1$ : $V$ est décroissante.\nd) La moitié, c'est $5$ centaines. La courbe passe sous $5$ un peu avant $x = 2$ : un peu moins de deux ans.\n✔️ $V(1{,}5) \\approx 585{,}66$ €, au-dessus de $500$ ; $V(2) = 490$ €, en dessous.\ne) $18$ mois, c'est $x = 1{,}5$ : le modèle donne environ $586$ €. Les $600$ € proposés sont un peu PLUS que la valeur du modèle : bonne affaire pour le vendeur.\n⚠️ $18$ mois ne s'écrit pas $x = 18$ : $x$ compte les années.",
          micros: ["expo_fct_prolonger_suite", "expo_fct_variations", "expo_fct_graphique"],
        },
        {
          titre: "Des truites et des quotas",
          enonce:
            "Dans un lac, on compte $8\\,000$ truites. Deux scénarios (modèles) : avec des quotas de pêche, la population augmente de $10$ % par an (courbe bleue) ; sans quotas, elle baisse de $15$ % par an (courbe orange). Les populations sont en milliers, et $x$ compte les années.\na) Écrire les deux fonctions.\nb) Associer chacune à sa courbe, en justifiant par la base.\nc) Lire une valeur approchée de l'écart entre les deux scénarios au bout de $3$ ans.\nd) Calculer cet écart.\ne) Sans quotas, au bout de combien de temps la population passe-t-elle sous $4\\,000$ truites ?\nf) Si l'on compte les truites une fois par an, quelles suites obtient-on ?\ng) Quel lien y a-t-il entre ces suites et les deux fonctions ?",
          figure: repere([-1, 6, -1, 14], [
            { pts: [[0, 8], [1, 8.8], [2, 9.68], [3, 10.65], [4, 11.71], [5, 12.88]] },
            { pts: [[0, 8], [1, 6.8], [2, 5.78], [3, 4.91], [4, 4.18], [5, 3.55]], couleur: ORANGE },
          ], [], undefined, true),
          reponses: [
            { question: "a) f", attendu: "8×1,1^x" },
            { question: "a) g", attendu: "8×0,85^x" },
            { question: "d)", attendu: "5,7", tolerance: 0.1 },
            { question: "e)", attendu: "4", tolerance: 0.3 },
            { question: "f) u", attendu: "8×1,1^n" },
            { question: "f) v", attendu: "8×0,85^n" },
          ],
          correction:
            "a) Avec quotas : $f(x) = 8 \\times 1{,}1^x$. Sans quotas : $g(x) = 8 \\times 0{,}85^x$.\nb) Base $1{,}1 > 1$, $f$ est croissante : c'est la courbe bleue, qui monte.\nBase $0{,}85 < 1$, $g$ est décroissante : c'est la courbe orange.\nc) En $x = 3$, on lit environ $10{,}6$ et environ $4{,}9$ : un écart d'environ $5{,}7$.\nd) Calcul : $f(3) = 8 \\times 1{,}331 \\approx 10{,}65$ et $g(3) = 8 \\times 0{,}614125 \\approx 4{,}91$. L'écart est d'environ $5{,}7$ milliers de truites.\ne) $4\\,000$ truites, c'est $4$ milliers. La courbe orange passe sous $4$ un peu après $x = 4$ : $g(4) \\approx 4{,}18$ et $g(5) \\approx 3{,}55$. Un peu plus de $4$ ans.\nf) Les suites $u_n = 8 \\times 1{,}1^n$ et $v_n = 8 \\times 0{,}85^n$ : des suites géométriques.\ng) Les fonctions les PROLONGENT entre deux comptages.\n⭐ Même départ, deux destins : c'est la base, au-dessus ou en dessous de $1$, qui décide.",
          micros: ["expo_fct_variations", "expo_fct_graphique", "expo_fct_prolonger_suite"],
        },
      ],
    },
  ],
};
