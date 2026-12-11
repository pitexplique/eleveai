// Correcteurs des gabarits de maths de CM1 (05/11/2026) : même contrat que la 6e
// (voir lib/tutor-v4/questionBank/6e/maths/correcteurs/types.ts). Seuls les gabarits
// ajoutés depuis ont un correcteur : le vérificateur se lance donc en CM1 sur des
// micros nommées, pas sur toute la classe.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { CORRECTEURS as nombresEntiers } from "./nombres-entiers-trous";
import { CORRECTEURS as fractionsDecimaux } from "./fractions-decimaux-trous";
import { CORRECTEURS as calcul } from "./calcul-trous";
import { CORRECTEURS as geometrie } from "./geometrie-trous";
import { CORRECTEURS as trierClasser } from "./trier-classer";
import { CORRECTEURS as vfFractions } from "./vf-fractions";
import { CORRECTEURS as vfTrierClasser } from "./vf-trier-classer";
import { CORRECTEURS as vfAlgorithmique } from "./vf-algorithmique";
import { CORRECTEURS as vfSolides } from "./vf-solides";
import { CORRECTEURS as vfFiguresPlanes } from "./vf-figures-planes";
import { CORRECTEURS as vfSymetrie } from "./vf-symetrie";
import { CORRECTEURS as vfProbabilites } from "./vf-probabilites";
import { CORRECTEURS as vfGraphiques } from "./vf-graphiques";
import { CORRECTEURS as vfTableaux } from "./vf-tableaux";
import { CORRECTEURS as vfDroites } from "./vf-droites";
import { CORRECTEURS as vfReperage } from "./vf-reperage";
import { CORRECTEURS as vfAngles } from "./vf-angles";
import { CORRECTEURS as vfAires } from "./vf-aires";
import { CORRECTEURS as vfPerimetres } from "./vf-perimetres";
import { CORRECTEURS as vfDurees } from "./vf-durees";
import { CORRECTEURS as vfContenance } from "./vf-contenance";
import { CORRECTEURS as vfMasse } from "./vf-masse";
import { CORRECTEURS as vfLongueur } from "./vf-longueur";
import { CORRECTEURS as vfSuites } from "./vf-suites";
import { CORRECTEURS as vfProportionnalite } from "./vf-proportionnalite";
import { CORRECTEURS as vfAlgebre } from "./vf-algebre";
import { CORRECTEURS as vfProblemes } from "./vf-problemes";
import { CORRECTEURS as vfCalcul } from "./vf-calcul";
import { CORRECTEURS as vfDivision } from "./vf-division";
import { CORRECTEURS as vfMultiplication } from "./vf-multiplication";
import { CORRECTEURS as vfTables } from "./vf-tables";
import { CORRECTEURS as vfEntiers } from "./vf-entiers";
import { CORRECTEURS as vfDecimaux } from "./vf-decimaux";
import { correcteursAngleReconnaitre } from "@/lib/tutor-v4/questionBank/cm2/maths/correcteurs/angle-reconnaitre";
import { correcteursAnglesRepere } from "@/lib/tutor-v4/questionBank/cm2/maths/correcteurs/angles-repere-droit";
import { correcteursPropRenfort } from "@/lib/tutor-v4/questionBank/cm2/maths/correcteurs/proportionnalite-renfort";

export const CORRECTEURS_CM1: CorrecteursMaths = {
  ...nombresEntiers,
  ...fractionsDecimaux,
  ...calcul,
  ...geometrie,
  ...trierClasser,
  ...vfFractions,
  ...vfTrierClasser,
  ...vfAlgorithmique,
  ...vfSolides,
  ...vfFiguresPlanes,
  ...vfSymetrie,
  ...vfProbabilites,
  ...vfGraphiques,
  ...vfTableaux,
  ...vfDroites,
  ...vfReperage,
  ...vfAngles,
  ...vfAires,
  ...vfPerimetres,
  ...vfDurees,
  ...vfContenance,
  ...vfMasse,
  ...vfLongueur,
  ...vfSuites,
  ...vfProportionnalite,
  ...vfAlgebre,
  ...vfProblemes,
  ...vfCalcul,
  ...vfDivision,
  ...vfMultiplication,
  ...vfTables,
  ...vfEntiers,
  ...vfDecimaux,
  ...correcteursAngleReconnaitre("cm1"),
  ...correcteursAnglesRepere("cm1"),
  ...correcteursPropRenfort("cm1"),
};
