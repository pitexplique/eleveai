import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { testsGrandsNombresBank } from "./tests-grands-nombres.bank";

// Banques par notion du module spécifique de Première (élèves sans spé maths).
//
// ⚠️ VIDE AU 14/08/2026. La structure (bo → notions → micro-compétences) est
// posée, les banques restent à écrire, notion par notion. Tant que ce tableau
// est vide, la classe n'est branchée ni au coach ni aux pages programme : on
// n'annonce pas ce qui n'a rien derrière.
//
// ─────────────────────────────────────────────────────────────────────────────
// À QUI ON ÉCRIT (Frédéric, 14/08/2026)
//
// Ces élèves n'ont pas pris la spécialité, et pour beaucoup d'entre eux les
// maths se sont mal passées jusqu'ici. Ce n'est pas une raison pour baisser le
// niveau — le programme est le programme — mais ça décide de la FORME :
//
//   · un GRAPHIQUE ou un TABLEAU dès qu'une question peut en porter un. On lit
//     avant de calculer ; une valeur relevée soi-même sur une courbe est une
//     prise, une valeur donnée dans un énoncé n'est qu'un nombre de plus ;
//   · des SITUATIONS CONCRÈTES, jamais « soit f(x) = 2x² − 3x + 1 » tout seul :
//     un prix, une population, un capital, des adhérents, une substance dans le
//     sang. Le programme fournit lui-même ces situations, elles sont rangées
//     par notion dans knowledge/maths/premiere/situations.ts ;
//   · le MAXIMUM de générateurs — et ce programme s'y prête presque partout.
//
// Canvas disponibles et déjà utilisés ici : `fonctionGraphique` (nuage de
// points d'une suite, courbe d'évolution, droite), `tableau_donnees` (tableau
// croisé à double entrée), `arbre_proba` (arbre pondéré, branche effaçable).
// ─────────────────────────────────────────────────────────────────────────────
//
// EN ÉCRIVANT : DES GÉNÉRATEURS, PAS DES ITEMS FIGÉS (rappel de Frédéric)
//
//   template → tout ce qui se calcule. Un générateur bat dix items figés :
//              il ne s'épuise pas, l'élève peut refaire la notion en boucle.
//   fixed    → réservé aux PIÈGES, à ce qui ne se paramètre pas : une baisse
//              de 10 % suivie d'une hausse de 10 % ne ramène pas au prix
//              initial ; P_A(B) confondu avec P_B(A) sur un test médical ;
//              « ils sont indépendants » quand ils sont incompatibles.
//
// Cette classe s'y prête particulièrement : taux d'évolution, termes d'une
// suite, dérivée d'un polynôme, racines d'une forme factorisée, fréquences
// dans un tableau croisé — tout cela se génère.
//
// ⛔ Deux interdits du programme, à tenir dans CHAQUE item :
//    pas de discriminant (racines par la forme factorisée seulement) ;
//    suites géométriques à termes strictement positifs.
// ─────────────────────────────────────────────────────────────────────────────

import { automatismesCalculBank } from "./automatismes-calcul.bank";
import { automatismesCalculRenfortBank } from "./automatismes-calcul-renfort";
import { puissancesAutomatismesPremiere } from "@/lib/tutor-v4/questionBank/puissances-automatismes-lycee";
import { automatismesAlgebreBank } from "./automatismes-algebre.bank";
import { automatismesAlgebreRenfortBank } from "./automatismes-algebre-renfort";
import { automatismesProportionsStatsBank } from "./automatismes-proportions-stats.bank";
import { automatismesStatsRenfortBank } from "./automatismes-stats-renfort";
import { automatismesProbabilitesBank } from "./automatismes-probabilites.bank";
import { evolutionsBank } from "./evolutions.bank";
import { lectureGraphiqueBank } from "./lecture-graphique.bank";
import { lectureGraphiqueRenfortBank } from "./lecture-graphique-renfort";
import { suitesArithmetiquesBank } from "./suites-arithmetiques.bank";
import { fonctionsAffinesBank } from "./fonctions-affines.bank";
import { suitesGeometriquesBank } from "./suites-geometriques.bank";
import { fonctionExponentielleBank } from "./fonction-exponentielle.bank";
import { ajustementAffineBank } from "./ajustement-affine.bank";
import { informationChiffreeBank } from "./information-chiffree.bank";
import { deriveeLectureBank } from "./derivee-lecture.bank";
import { deriveeCalculBank } from "./derivee-calcul.bank";
import { paraboleBank } from "./parabole.bank";
import { probabilitesConditionnellesBank } from "./probabilites-conditionnelles.bank";
import { arbresPonderesBank } from "./arbres-ponderes.bank";
import { bernoulliBank } from "./bernoulli.bank";
// ⭐ 11/12/2026 : vrai ou faux courts sur le dessin (Frédéric), en tête de chaque notion.
import { vraiFauxDessinPremiereBank } from "./vrai-faux-dessin.bank";

export const mathsPremiereQuestionBank: TutorBankItemV4[] = [
  ...vraiFauxDessinPremiereBank,
  // === AUTOMATISMES ===
  ...automatismesCalculBank, // comparer · fractions et puissances · ordres et unités
  // 29/11 (lot 3) : les SECONDS items des 8 micros du calcul numérique — un
  // autre GESTE à chaque fois (l'ordre vers le signe, le cas négatif, la
  // division de fractions, l'intrus, la décomposition, le quotient estimé).
  ...automatismesCalculRenfortBank,
  ...puissancesAutomatismesPremiere, // 04/11 : auto_num_puissances renforcé
  ...automatismesAlgebreBank, // développer-factoriser · équations · signe · formules
  // 28/11 : les SECONDS items des 8 micros d'algèbre — sans eux, le mode
  // complet ne pouvait pas former de paire (voir le fichier pour les angles).
  ...automatismesAlgebreRenfortBank,
  ...automatismesProportionsStatsBank, // proportions · partie et tout · stats · probabilités
  // 29/11 (lot 3) : les SECONDS items des 3 micros d'indicateurs — la valeur
  // manquante quand la moyenne est connue, la médiane dans un tableau
  // d'effectifs, et $Q_3$ avec un rang non entier.
  ...automatismesStatsRenfortBank,
  ...automatismesProbabilitesBank, // probabilités : encadrement · somme · contraire · équiprobabilité · lecture d'un tableau
  ...evolutionsBank, // coefficient multiplicateur · taux d'évolution
  ...lectureGraphiqueBank, // lire · résoudre graphiquement · droites
  // 29/11 (lot 3) : les SECONDS items des 9 micros graphiques — lire des
  // coordonnées, tester quatre points, un seuil franchi vers le BAS, le signe
  // d'une parabole, tout le tableau de variations, une baisse et ses trois
  // allures, proportionnel ou pas, la pente comme déplacement, et les deux cas
  // limites de l'équation réduite ($a = 0$, $b = 0$).
  ...lectureGraphiqueRenfortBank,
  // === VARIATION LINÉAIRE ===
  ...suitesArithmetiquesBank, // suite arithmétique · terme général
  ...fonctionsAffinesBank, // fonction affine · lecture · modéliser · seuil
  // === VARIATION EXPONENTIELLE ===
  ...suitesGeometriquesBank, // suite géométrique · terme général
  ...fonctionExponentielleBank, // fonction a^x · taux moyen · modéliser · seuil
  // === ANALYSE DE L'INFORMATION CHIFFRÉE ===
  ...informationChiffreeBank, // tableau croisé · fréquences · diagrammes · tableur · filtres
  ...ajustementAffineBank, // nuage · point moyen · ajustement · interpoler
  // === PHÉNOMÈNES ALÉATOIRES ===
  ...probabilitesConditionnellesBank, // conditionnelle · calcul · indépendance
  ...arbresPonderesBank, // arbre pondéré · calcul sur l'arbre
  ...bernoulliBank, // épreuves de Bernoulli · répétition (n ⩽ 4)
  // === MODÉLISATION QUADRATIQUE ===
  ...paraboleBank, // parabole · sommet et axe · variations · racines et signe
  // === DÉRIVATION ===
  ...deriveeLectureBank, // lire un graphique · nombre dérivé et tangente
  ...deriveeCalculBank, // formules · polynômes · signe · variations
  // === Programme 2026 : trous bouchés le 05/11/2026 ===
  ...testsGrandsNombresBank, // faux négatifs · loi des grands nombres · histogramme
];

export function getMathsPremiereQuestionBank(args?: {
  notionId?: string | null;
  microId?: string | null;
}): TutorBankItemV4[] {
  let bank = mathsPremiereQuestionBank;
  if (args?.notionId) bank = bank.filter((i) => i.notionId === args.notionId);
  if (args?.microId) bank = bank.filter((i) => i.microId === args.microId);
  return bank;
}
