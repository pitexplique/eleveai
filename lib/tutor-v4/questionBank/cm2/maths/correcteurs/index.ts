// Correcteurs des gabarits de maths de CM2 (05/11/2026) : même contrat que la 6e
// (voir lib/tutor-v4/questionBank/6e/maths/correcteurs/types.ts). Seuls les
// gabarits ajoutés depuis ont un correcteur : le vérificateur se lance donc en
// CM2 sur des micros nommées, pas sur toute la classe.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import { CORRECTEURS as entiersDiviseurs } from "./entiers-diviseurs";
import { CORRECTEURS as aiguillesPatronsProbas } from "./aiguilles-patrons-probas";
import { CORRECTEURS as figuresCodage } from "./figures-codage";
import { CORRECTEURS as anglesSansMesure } from "./angles-sans-mesure";
import { CORRECTEURS as airesUnites } from "./aires-unites";
import { CORRECTEURS as problemesRecherche } from "./problemes-recherche";
import { CORRECTEURS as operationsDecimales } from "./operations-decimales";
import { CORRECTEURS as calculMentalDecimal } from "./calcul-mental-decimal";
import { CORRECTEURS as decimauxFractionsDecimales } from "./decimaux-fractions-decimales";
import { CORRECTEURS as commercePrix } from "./commerce-prix";
import { CORRECTEURS as calculRapide } from "./calcul-rapide";
import { correcteursAngleReconnaitre } from "./angle-reconnaitre";
import { correcteursAnglesRepere } from "./angles-repere-droit";
import { correcteursPropRenfort } from "./proportionnalite-renfort";
// ⭐ 11/12/2026 — vrai ou faux courts sur le dessin (vf-<notion>.ts).
import { CORRECTEURS as c_vfMasseCm2 } from "./vf-masse";
import { CORRECTEURS as c_vfDivisionCm2 } from "./vf-division";
import { CORRECTEURS as c_vfMultiplicationCm2 } from "./vf-multiplication";
import { CORRECTEURS as c_vfProbabiliteCm2 } from "./vf-probabilite";
import { CORRECTEURS as c_vfGraphiqueCm2 } from "./vf-graphique";
import { CORRECTEURS as c_vfTableauCm2 } from "./vf-tableau";
import { CORRECTEURS as c_vfTriangleCm2 } from "./vf-triangle";
import { CORRECTEURS as c_vfQuadrilatereCm2 } from "./vf-quadrilatere";
import { CORRECTEURS as c_vfCercleCm2 } from "./vf-cercle";
import { CORRECTEURS as c_vfFractionCalculCm2 } from "./vf-fraction-calcul";
import { CORRECTEURS as c_vfAlgebreCm2 } from "./vf-algebre";
import { CORRECTEURS as c_vfAlgorithmiqueCm2 } from "./vf-algorithmique";
import { CORRECTEURS as c_vfPourcentageCm2 } from "./vf-pourcentage";
import { CORRECTEURS as c_vfProportionnaliteCm2 } from "./vf-proportionnalite";
import { CORRECTEURS as c_vfEchelleCm2 } from "./vf-echelle";
import { CORRECTEURS as c_vfAireCm2 } from "./vf-aire";
import { CORRECTEURS as c_vfPerimetreCm2 } from "./vf-perimetre";
import { CORRECTEURS as c_vfLongueurCm2 } from "./vf-longueur";
import { CORRECTEURS as c_vfDivisionMentalCm2 } from "./vf-division-mental";
import { CORRECTEURS as c_vfMultiplicationMentalCm2 } from "./vf-multiplication-mental";
import { CORRECTEURS as c_vfCalculDecimalCm2 } from "./vf-calcul-decimal";
import { CORRECTEURS as c_vfCalculMentalCm2 } from "./vf-calcul-mental";
import { CORRECTEURS as c_vfCalculCm2 } from "./vf-calcul";
import { CORRECTEURS as vfFraction } from "./vf-fraction";
import { CORRECTEURS as vfNombreDecimal } from "./vf-nombre-decimal";
import { CORRECTEURS as vfNombreEntier } from "./vf-nombre-entier";
import { CORRECTEURS as vfDuree } from "./vf-duree";
import { CORRECTEURS as vfAngle } from "./vf-angle";
import { CORRECTEURS as vfSymetrie } from "./vf-symetrie";
import { CORRECTEURS as vfReperage } from "./vf-reperage";
import { CORRECTEURS as vfDroite } from "./vf-droite";
import { CORRECTEURS as vfSolide } from "./vf-solide";
import { CORRECTEURS as vfSuite } from "./vf-suite";
import { CORRECTEURS as vfFractionMixte } from "./vf-fraction-mixte";

export const CORRECTEURS_CM2: CorrecteursMaths = {
  ...calculRapide,
  ...commercePrix,
  ...entiersDiviseurs,
  ...aiguillesPatronsProbas,
  ...figuresCodage,
  ...anglesSansMesure,
  ...airesUnites,
  ...problemesRecherche,
  ...operationsDecimales,
  ...calculMentalDecimal,
  ...decimauxFractionsDecimales,
  ...correcteursAngleReconnaitre("cm2"),
  ...correcteursAnglesRepere("cm2"),
  ...correcteursPropRenfort("cm2"),
  ...c_vfMasseCm2,
  ...c_vfDivisionCm2,
  ...c_vfMultiplicationCm2,
  ...c_vfProbabiliteCm2,
  ...c_vfGraphiqueCm2,
  ...c_vfTableauCm2,
  ...c_vfTriangleCm2,
  ...c_vfQuadrilatereCm2,
  ...c_vfCercleCm2,
  ...c_vfFractionCalculCm2,
  ...c_vfAlgebreCm2,
  ...c_vfAlgorithmiqueCm2,
  ...c_vfPourcentageCm2,
  ...c_vfProportionnaliteCm2,
  ...c_vfEchelleCm2,
  ...c_vfAireCm2,
  ...c_vfPerimetreCm2,
  ...c_vfLongueurCm2,
  ...c_vfDivisionMentalCm2,
  ...c_vfMultiplicationMentalCm2,
  ...c_vfCalculDecimalCm2,
  ...c_vfCalculMentalCm2,
  ...c_vfCalculCm2,
  ...vfFraction,
  ...vfNombreDecimal,
  ...vfNombreEntier,
  ...vfDuree,
  ...vfAngle,
  ...vfSymetrie,
  ...vfReperage,
  ...vfDroite,
  ...vfSolide,
  ...vfSuite,
  ...vfFractionMixte,
};
