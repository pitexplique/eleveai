// Correcteurs des gabarits ajoutés depuis le 05/11/2026 (contrat : 6e/maths/correcteurs/types.ts).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";

import { CORRECTEURS as paraboleImageEgale } from "./parabole-image-egale";
import { CORRECTEURS as statCorrelation } from "./stat-correlation";

// ⭐ 11/12/2026 — vrai/faux sur le dessin (un fichier vf-<banque>.ts par banque).
import { CORRECTEURS as vfAutomatismesGraphiques } from "./vf-automatismes-graphiques";
import { CORRECTEURS as vfFonctionsRepresentation } from "./vf-fonctions-representation";
import { CORRECTEURS as vfFonctionsPolynomes } from "./vf-fonctions-polynomes";
import { CORRECTEURS as vfParaboleImageEgale } from "./vf-parabole-image-egale";
import { CORRECTEURS as vfDerivation } from "./vf-derivation";
import { CORRECTEURS as vfFonctionInverse } from "./vf-fonction-inverse";
import { CORRECTEURS as vfExponentielles } from "./vf-exponentielles";
import { CORRECTEURS as vfLogarithme } from "./vf-logarithme";
import { CORRECTEURS as vfAutomatismesTerminale } from "./vf-automatismes-terminale";
import { CORRECTEURS as vfAutomatismesAlgebre } from "./vf-automatismes-algebre";
import { CORRECTEURS as vfAutomatismesCalcul } from "./vf-automatismes-calcul";
import { CORRECTEURS as vfStatistiqueDeuxVariables } from "./vf-statistique-deux-variables";
import { CORRECTEURS as vfStatCorrelation } from "./vf-stat-correlation";
import { CORRECTEURS as vfDonneesCroisees } from "./vf-donnees-croisees";
import { CORRECTEURS as vfProbabilitesConditionnelles } from "./vf-probabilites-conditionnelles";
import { CORRECTEURS as vfVariablesAleatoires } from "./vf-variables-aleatoires";
import { CORRECTEURS as vfProportionsEvolutions } from "./vf-proportions-evolutions";
import { CORRECTEURS as vfSuitesPremiere } from "./vf-suites-premiere";
import { CORRECTEURS as vfSuitesTerminale } from "./vf-suites-terminale";
import { CORRECTEURS as vfAlgorithmique } from "./vf-algorithmique";

export const CORRECTEURS_STMG: CorrecteursMaths = {
  ...paraboleImageEgale,
  ...statCorrelation,
  // vrai/faux sur le dessin (11/12/2026)
  ...vfAutomatismesGraphiques,
  ...vfFonctionsRepresentation,
  ...vfFonctionsPolynomes,
  ...vfParaboleImageEgale,
  ...vfDerivation,
  ...vfFonctionInverse,
  ...vfExponentielles,
  ...vfLogarithme,
  ...vfAutomatismesTerminale,
  ...vfAutomatismesAlgebre,
  ...vfAutomatismesCalcul,
  ...vfStatistiqueDeuxVariables,
  ...vfStatCorrelation,
  ...vfDonneesCroisees,
  ...vfProbabilitesConditionnelles,
  ...vfVariablesAleatoires,
  ...vfProportionsEvolutions,
  ...vfSuitesPremiere,
  ...vfSuitesTerminale,
  ...vfAlgorithmique,
};
