// lib/tutor-v4/question-banks/maths/cm1/index.ts

import { choixDistinctsParValeur } from "../../choixDistinctsParValeur";
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { applyMathsKeyboardFree } from "../../mathsKeyboardFreeTransform";
import { trierClasserBank } from "./trier-classer.bank";
// ⭐ 11/12/2026 : vrai ou faux courts sur le dessin (vf-outils.ts), une banque par notion.
import { vfFractionsBank } from "./vf-fractions.bank";
import { vfTrierClasserBank } from "./vf-trier-classer.bank";
import { vfAlgorithmiqueBank } from "./vf-algorithmique.bank";
import { vfSolidesBank } from "./vf-solides.bank";
import { vfFiguresPlanesBank } from "./vf-figures-planes.bank";
import { vfSymetrieBank } from "./vf-symetrie.bank";
import { vfProbabilitesBank } from "./vf-probabilites.bank";
import { vfGraphiquesBank } from "./vf-graphiques.bank";
import { vfTableauxBank } from "./vf-tableaux.bank";
import { vfDroitesBank } from "./vf-droites.bank";
import { vfReperageBank } from "./vf-reperage.bank";
import { vfAnglesBank } from "./vf-angles.bank";
import { vfAiresBank } from "./vf-aires.bank";
import { vfPerimetresBank } from "./vf-perimetres.bank";
import { vfDureesBank } from "./vf-durees.bank";
import { vfContenanceBank } from "./vf-contenance.bank";
import { vfMasseBank } from "./vf-masse.bank";
import { vfLongueurBank } from "./vf-longueur.bank";
import { vfSuitesBank } from "./vf-suites.bank";
import { vfProportionnaliteBank } from "./vf-proportionnalite.bank";
import { vfAlgebreBank } from "./vf-algebre.bank";
import { vfProblemesBank } from "./vf-problemes.bank";
import { vfCalculBank } from "./vf-calcul.bank";
import { vfDivisionBank } from "./vf-division.bank";
import { vfMultiplicationBank } from "./vf-multiplication.bank";
import { vfTablesBank } from "./vf-tables.bank";
import { vfEntiersBank } from "./vf-entiers.bank";
import { vfDecimauxBank } from "./vf-decimaux.bank";

import { nombresEntiersBank } from "./nombres-entiers.bank";
import { suitesBank } from "./suites.bank";
import { MultiplicationTablesBank } from "./multiplication-table.bank";
import { multiplicationBank } from "./multiplication.bank";
import { divisionBank } from "./division.bank";
import { fractionsBank } from "./fractions.bank";
import { decimauxBank } from "./decimaux.bank";
import { calculBank } from "./calcul.bank";
import { problemesBank } from "./problemes.bank";
import { algebreBank } from "./algebre.bank";
import { proportionnaliteBank } from "./proportionnalite.bank";
import { longueurBank } from "./longueur.bank";
import { masseBank } from "./masse.bank";
import { contenanceBank } from "./contenance.bank";
import { dureesBank } from "./durees.bank";
import { perimetresBank } from "./perimetres.bank";
import { airesBank } from "./aires.bank";
import { anglesBank } from "./angles.bank";
import { reperageBank } from "./reperage.bank";
import { droitesBank } from "./droites.bank";

import { tableauxBank } from "./tableaux.bank";
import { graphiquesBank } from "./graphiques.bank";
import { probabilitesBank } from "./probabilites.bank";
import { symetrieBank } from "./symetrie.bank";
import { figuresPlanesBank } from "./figures-planes.bank";
import { solidesBank } from "./solides.bank";
import { algorithmiqueBank } from "./algorithmique.bank";
import { nombresEntiersTrousBank } from "./nombres-entiers-trous.bank";
import { fractionsDecimauxTrousBank } from "./fractions-decimaux-trous.bank";
import { calculTrousBank } from "./calcul-trous.bank";
import { geometrieTrousBank } from "./geometrie-trous.bank";

// Zéro clavier en CM1 : short numériques -> QCM, et open « Explique… » retirées
// (cf. applyMathsKeyboardFree). Appliqué à TOUTES les banques maths CM1.
export const mathsCm1QuestionBank: TutorBankItemV4[] = choixDistinctsParValeur([
  ...applyMathsKeyboardFree(nombresEntiersBank),
  ...applyMathsKeyboardFree(suitesBank),
  ...applyMathsKeyboardFree(MultiplicationTablesBank),
  ...applyMathsKeyboardFree(multiplicationBank),
  ...applyMathsKeyboardFree(divisionBank),
  ...applyMathsKeyboardFree(fractionsBank),
  ...applyMathsKeyboardFree(decimauxBank),
  ...applyMathsKeyboardFree(calculBank),
  ...applyMathsKeyboardFree(problemesBank),
  ...applyMathsKeyboardFree(algebreBank),
  ...applyMathsKeyboardFree(proportionnaliteBank),
  ...applyMathsKeyboardFree(longueurBank),
  ...applyMathsKeyboardFree(masseBank),
  ...applyMathsKeyboardFree(contenanceBank),
  ...applyMathsKeyboardFree(dureesBank),
  ...applyMathsKeyboardFree(perimetresBank),
  ...applyMathsKeyboardFree(airesBank),
  ...applyMathsKeyboardFree(anglesBank),
  ...applyMathsKeyboardFree(reperageBank),
  ...applyMathsKeyboardFree(droitesBank),

  ...applyMathsKeyboardFree(tableauxBank),
  ...applyMathsKeyboardFree(graphiquesBank),
  ...applyMathsKeyboardFree(probabilitesBank),
  ...applyMathsKeyboardFree(symetrieBank),
  ...applyMathsKeyboardFree(figuresPlanesBank),
  ...applyMathsKeyboardFree(solidesBank),
  ...applyMathsKeyboardFree(algorithmiqueBank),
  ...nombresEntiersTrousBank,
  ...fractionsDecimauxTrousBank,
  ...calculTrousBank,
  ...geometrieTrousBank,
  ...trierClasserBank,
  ...vfFractionsBank,
  ...vfTrierClasserBank,
  ...vfAlgorithmiqueBank,
  ...vfSolidesBank,
  ...vfFiguresPlanesBank,
  ...vfSymetrieBank,
  ...vfProbabilitesBank,
  ...vfGraphiquesBank,
  ...vfTableauxBank,
  ...vfDroitesBank,
  ...vfReperageBank,
  ...vfAnglesBank,
  ...vfAiresBank,
  ...vfPerimetresBank,
  ...vfDureesBank,
  ...vfContenanceBank,
  ...vfMasseBank,
  ...vfLongueurBank,
  ...vfSuitesBank,
  ...vfProportionnaliteBank,
  ...vfAlgebreBank,
  ...vfProblemesBank,
  ...vfCalculBank,
  ...vfDivisionBank,
  ...vfMultiplicationBank,
  ...vfTablesBank,
  ...vfEntiersBank,
  ...vfDecimauxBank,
]);

export function getMathCm1QuestionBank(args?: {
  notionId?: string | null;
  microId?: string | null;
}): TutorBankItemV4[] {
  let bank = mathsCm1QuestionBank;

  if (args?.notionId) {
    bank = bank.filter((item) => item.notionId === args.notionId);
  }

  if (args?.microId) {
    bank = bank.filter((item) => item.microId === args.microId);
  }

  return bank;
}