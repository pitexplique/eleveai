// Correcteurs des gabarits ajoutés depuis le 05/11/2026 (contrat : 6e/maths/correcteurs/types.ts).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";

import { CORRECTEURS as statistiquesClasses } from "./statistiques-classes";
import { CORRECTEURS as croisementVariables } from "./croisement-variables";
import { CORRECTEURS as logiqueRaisonnement } from "./logique-raisonnement";
import { CORRECTEURS as vecteurCombinaison } from "./vecteur-combinaison";
import { CORRECTEURS as fonctionModeliser } from "./fonction-modeliser";
import { CORRECTEURS as demiPlansSystemes } from "./demi-plans-systemes";
import { CORRECTEURS as systemesDeterminant } from "./systemes-determinant";
import { CORRECTEURS as courbesAssociees } from "./courbes-associees";
import { CORRECTEURS as polynomesDivision } from "./polynomes-division";
import { CORRECTEURS as projectionDroite } from "./projection-droite";
import { CORRECTEURS as espacePosition } from "./espace-position";
import { CORRECTEURS as composeesTransformations } from "./composees-transformations";
import { CORRECTEURS as encadrementsOperations } from "./encadrements-operations";
import { CORRECTEURS as racineDenominateur } from "./racine-denominateur";
import { CORRECTEURS as valeurAbsolueEquations } from "./valeur-absolue-equations";
import { CORRECTEURS as homographiquePartieEntiere } from "./homographique-partie-entiere";
import { CORRECTEURS as fonctionsParIntervalles } from "./fonctions-par-intervalles";
import { CORRECTEURS as droitesPerpendiculaires } from "./droites-perpendiculaires";

// ⭐ 11/12/2026 — vrai/faux sur le dessin (un fichier vf-<banque>.ts par banque).
import { CORRECTEURS as vfFonctionVocabulaire } from "./vf-fonction-vocabulaire";
import { CORRECTEURS as vfFonctionVariations } from "./vf-fonction-variations";
import { CORRECTEURS as vfFonctionsAffines } from "./vf-fonctions-affines";
import { CORRECTEURS as vfFonctionsReference } from "./vf-fonctions-reference";
import { CORRECTEURS as vfSignesExpression } from "./vf-signes-expression";
import { CORRECTEURS as vfCourbesAssociees } from "./vf-courbes-associees";
import { CORRECTEURS as vfFonctionsParIntervalles } from "./vf-fonctions-par-intervalles";
import { CORRECTEURS as vfFonctionModeliser } from "./vf-fonction-modeliser";
import { CORRECTEURS as vfHomographiquePartieEntiere } from "./vf-homographique-partie-entiere";
import { CORRECTEURS as vfPolynomesDivision } from "./vf-polynomes-division";
import { CORRECTEURS as vfRacineCarree } from "./vf-racine-carree";
import { CORRECTEURS as vfEquationsInequations } from "./vf-equations-inequations";
import { CORRECTEURS as vfValeurAbsolueEquations } from "./vf-valeur-absolue-equations";
import { CORRECTEURS as vfRepereCoordonnees } from "./vf-repere-coordonnees";
import { CORRECTEURS as vfVecteursPlan } from "./vf-vecteurs-plan";
import { CORRECTEURS as vfDroitesPlan } from "./vf-droites-plan";
import { CORRECTEURS as vfGeometrieProblemesPlan } from "./vf-geometrie-problemes-plan";
import { CORRECTEURS as vfVecteurCombinaison } from "./vf-vecteur-combinaison";
import { CORRECTEURS as vfDroitesPerpendiculaires } from "./vf-droites-perpendiculaires";
import { CORRECTEURS as vfProjectionDroite } from "./vf-projection-droite";
import { CORRECTEURS as vfDemiPlansSystemes } from "./vf-demi-plans-systemes";
import { CORRECTEURS as vfSystemesDeterminant } from "./vf-systemes-determinant";
import { CORRECTEURS as vfEspacePosition } from "./vf-espace-position";
import { CORRECTEURS as vfComposeesTransformations } from "./vf-composees-transformations";
import { CORRECTEURS as vfStatistiquesDescriptives } from "./vf-statistiques-descriptives";
import { CORRECTEURS as vfStatistiquesClasses } from "./vf-statistiques-classes";
import { CORRECTEURS as vfCroisementVariables } from "./vf-croisement-variables";
import { CORRECTEURS as vfProbabilites } from "./vf-probabilites";
import { CORRECTEURS as vfProbabilitesConditionnelles } from "./vf-probabilites-conditionnelles";
import { CORRECTEURS as vfEchantillonnage } from "./vf-echantillonnage";
import { CORRECTEURS as vfInformationChiffree } from "./vf-information-chiffree";
import { CORRECTEURS as vfReelsIntervalles } from "./vf-reels-intervalles";
import { CORRECTEURS as vfEncadrementsOperations } from "./vf-encadrements-operations";
import { CORRECTEURS as vfLogiqueEnsembles } from "./vf-logique-ensembles";
import { CORRECTEURS as vfLogiqueRaisonnement } from "./vf-logique-raisonnement";
import { CORRECTEURS as vfIdentitesRemarquables } from "./vf-identites-remarquables";
import { CORRECTEURS as vfDeveloppementFactorisation } from "./vf-developpement-factorisation";
import { CORRECTEURS as vfExpressionsLitterales } from "./vf-expressions-litterales";
import { CORRECTEURS as vfPuissances } from "./vf-puissances";
import { CORRECTEURS as vfArithmetiqueEntiers } from "./vf-arithmetique-entiers";

export const CORRECTEURS_SECONDE: CorrecteursMaths = {
  ...statistiquesClasses,
  ...croisementVariables,
  ...logiqueRaisonnement,
  ...vecteurCombinaison,
  ...fonctionModeliser,
  ...demiPlansSystemes,
  ...systemesDeterminant,
  ...courbesAssociees,
  ...polynomesDivision,
  ...projectionDroite,
  ...espacePosition,
  ...composeesTransformations,
  ...encadrementsOperations,
  ...racineDenominateur,
  ...valeurAbsolueEquations,
  ...homographiquePartieEntiere,
  ...fonctionsParIntervalles,
  ...droitesPerpendiculaires,
  // vrai/faux sur le dessin (11/12/2026)
  ...vfFonctionVocabulaire,
  ...vfFonctionVariations,
  ...vfFonctionsAffines,
  ...vfFonctionsReference,
  ...vfSignesExpression,
  ...vfCourbesAssociees,
  ...vfFonctionsParIntervalles,
  ...vfFonctionModeliser,
  ...vfHomographiquePartieEntiere,
  ...vfPolynomesDivision,
  ...vfRacineCarree,
  ...vfEquationsInequations,
  ...vfValeurAbsolueEquations,
  ...vfRepereCoordonnees,
  ...vfVecteursPlan,
  ...vfDroitesPlan,
  ...vfGeometrieProblemesPlan,
  ...vfVecteurCombinaison,
  ...vfDroitesPerpendiculaires,
  ...vfProjectionDroite,
  ...vfDemiPlansSystemes,
  ...vfSystemesDeterminant,
  ...vfEspacePosition,
  ...vfComposeesTransformations,
  ...vfStatistiquesDescriptives,
  ...vfStatistiquesClasses,
  ...vfCroisementVariables,
  ...vfProbabilites,
  ...vfProbabilitesConditionnelles,
  ...vfEchantillonnage,
  ...vfInformationChiffree,
  ...vfReelsIntervalles,
  ...vfEncadrementsOperations,
  ...vfLogiqueEnsembles,
  ...vfLogiqueRaisonnement,
  ...vfIdentitesRemarquables,
  ...vfDeveloppementFactorisation,
  ...vfExpressionsLitterales,
  ...vfPuissances,
  ...vfArithmetiqueEntiers,
};
