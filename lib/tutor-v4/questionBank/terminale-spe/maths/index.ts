// lib/tutor-v4/question-banks/maths/terminale-spe/index.ts

import { tenir375 } from "@/lib/tutor-v4/questionBank/tenir-375";
import type { ComparatorName, TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { compareAnswer } from "@/lib/tutor/evaluation/comparators";
import { fonctionReciproqueBank } from "./fonction-reciproque.bank";
import { exposantsFractionnairesBank } from "./exposants-fractionnaires.bank";
import { logExpBaseABank } from "./log-exp-base-a.bank";
import { composeeEcrireBank } from "./composee-ecrire.bank";
import { systemes3x3Bank } from "./systemes-3x3.bank";
import { nombresComplexesBank } from "./nombres-complexes.bank";
import { nombresComplexesExpBank } from "./nombres-complexes-exp.bank";
import { nombresComplexesGeometrieBank } from "./nombres-complexes-geometrie.bank";
import { asymptotesSymetriesBank } from "./asymptotes-symetries.bank";
import { gaucheDroiteApproximationBank } from "./gauche-droite-approximation.bank";
import { equadiffSecondOrdreBank } from "./equadiff-second-ordre.bank";

import { suitesBank } from "./suites.bank";
import { limitesSuitesBank } from "./limites-suites.bank";
import { limitesFonctionsBank } from "./limites-fonctions.bank";
import { continuiteTviBank } from "./continuite-tvi.bank";
import { derivationBank } from "./derivation.bank";
import { exponentielleBank } from "./exponentielle.bank";
import { logarithmeBank } from "./logarithme.bank";
import { primitivesIntegralesBank } from "./primitives-integrales.bank";
import { convexiteBank } from "./convexite.bank";
import { probabilitesConditionnellesBank } from "./probabilites-conditionnelles.bank";
import { variablesAleatoiresBank } from "./variables-aleatoires.bank";
import { loiBinomialeBank } from "./loi-binomiale.bank";
import { denombrementBank } from "./denombrement.bank";
import { geometrieEspaceBank } from "./geometrie-espace.bank";
import { produitScalaireEspaceBank } from "./produit-scalaire-espace.bank";
import { algorithmiquePythonBank } from "./algorithmique-python.bank";
import { equationsDifferentiellesBank } from "./equations-differentielles.bank";
// Banques « concours » : items calibrés sur l'épreuve du Concours Avenir
// (QCU strict à 4 propositions, difficulté >= 3, traitables en 2 minutes).
// Elles enrichissent aussi le coach, qui y voit des items de difficulté 3 à 5.
import { equationsDifferentiellesConcoursBank } from "./equations-differentielles-concours.bank";
import { primitivesIntegralesConcoursBank } from "./primitives-integrales-concours.bank";
import { suitesConcoursBank } from "./suites-concours.bank";
import { geometrieEspaceConcoursBank } from "./geometrie-espace-concours.bank";
import { concentrationBank } from "./concentration.bank";
import { integrationPartiesBank } from "./integration-parties.bank";
import { integralesEncadrementBank } from "./integrales-encadrement.bank";
import { sinusCosinusBank } from "./sinus-cosinus.bank";
// 01/12/2026 : gabarits pour les 8 micros qui n'avaient que 10 ou 11 énoncés distincts.
import { microsPauvresBank } from "./micros-pauvres.bank";
// ⭐ 11/12/2026 : vrai ou faux courts sur le dessin (Frédéric), en tête de chaque notion.
import { vraiFauxDessinTleBank } from "./vrai-faux-dessin.bank";

/* ⛔ LA BONNE RÉPONSE S'AFFICHE UNE FOIS (01/12/2026). L'écran de correction
   joint TOUT `expected` par « ou » : on lisait « 0,045 ou 0.045 ou 4,5 % ou
   4,5% ou 9/200 », point décimal compris. Une variante que le comparateur
   accepte déjà à partir des précédentes n'apprend rien à l'élève : elle quitte
   `expected`. La correction ne change pas — chaque variante retirée est, par
   construction, acceptée par celles qui restent. Les QCM ne sont pas touchés
   (corrigés au texte exact). */
function sansVariantesRedondantes(e: string[], c: ComparatorName): string[] {
  const gardees: string[] = [];
  for (const v of e) {
    if (!gardees.length || !compareAnswer({ comparator: c, answer: String(v), expected: gardees })) gardees.push(v);
  }
  return gardees;
}
function uneReponseAffichee(banque: TutorBankItemV4[]): TutorBankItemV4[] {
  return banque.map((item) => {
    if (item.kind === "fixed") {
      if (item.format === "qcm" || !item.expected || item.expected.length < 2) return item;
      return { ...item, expected: sansVariantesRedondantes(item.expected, item.comparator) };
    }
    const generate = item.generate;
    return {
      ...item,
      generate: (...a: Parameters<typeof generate>) => {
        const q = generate(...a);
        if (q.format === "qcm" || !q.expected || q.expected.length < 2) return q;
        return { ...q, expected: sansVariantesRedondantes(q.expected, q.comparator) };
      },
    };
  });
}

export const mathsTerminaleSpeQuestionBank: TutorBankItemV4[] = uneReponseAffichee([
  ...vraiFauxDessinTleBank,
  ...suitesBank,
  ...limitesSuitesBank,
  ...limitesFonctionsBank,
  ...continuiteTviBank,
  ...derivationBank,
  ...exponentielleBank,
  ...logarithmeBank,
  ...primitivesIntegralesBank,
  ...convexiteBank,
  ...probabilitesConditionnellesBank,
  ...variablesAleatoiresBank,
  ...loiBinomialeBank,
  ...denombrementBank,
  ...geometrieEspaceBank,
  ...produitScalaireEspaceBank,
  ...algorithmiquePythonBank,
  ...equationsDifferentiellesBank,
  ...concentrationBank,
  ...equationsDifferentiellesConcoursBank,
  ...primitivesIntegralesConcoursBank,
  ...suitesConcoursBank,
  ...geometrieEspaceConcoursBank,
  ...integrationPartiesBank,
  ...integralesEncadrementBank,
  ...sinusCosinusBank,
  ...microsPauvresBank,
  ...fonctionReciproqueBank,
  ...exposantsFractionnairesBank,
  ...logExpBaseABank,
  ...composeeEcrireBank,
  ...systemes3x3Bank,
  ...tenir375(nombresComplexesBank),
  ...tenir375(nombresComplexesExpBank),
  ...tenir375(nombresComplexesGeometrieBank),
  ...tenir375(asymptotesSymetriesBank),
  ...tenir375(gaucheDroiteApproximationBank),
  ...tenir375(equadiffSecondOrdreBank),
]);

export function getMathTerminaleSpeQuestionBank(args?: {
  notionId?: string | null;
  microId?: string | null;
}): TutorBankItemV4[] {
  let bank = mathsTerminaleSpeQuestionBank;

  if (args?.notionId) {
    bank = bank.filter((item) => item.notionId === args.notionId);
  }

  if (args?.microId) {
    bank = bank.filter((item) => item.microId === args.microId);
  }

  return bank;
}