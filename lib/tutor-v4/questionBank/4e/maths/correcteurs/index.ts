import type { CorrecteursMaths } from "./types";
import { CORRECTEURS as aires } from "./aires";
import { CORRECTEURS as algorithmique } from "./algorithmique";
import { CORRECTEURS as cosinus } from "./cosinus";
import { CORRECTEURS as distributivite } from "./distributivite";
import { CORRECTEURS as divisibilite } from "./divisibilite";
import { CORRECTEURS as echelles } from "./echelles";
import { CORRECTEURS as equations } from "./equations";
import { CORRECTEURS as expressionsLitterales } from "./expressions-litterales";
import { CORRECTEURS as factorisation } from "./factorisation";
import { CORRECTEURS as fonctions } from "./fonctions";
import { CORRECTEURS as fractions } from "./fractions";
import { CORRECTEURS as frequences } from "./frequences";
import { CORRECTEURS as grandeurs } from "./grandeurs";
import { CORRECTEURS as identitesRemarquables } from "./identites-remarquables";
import { CORRECTEURS as nombresPremiers } from "./nombres-premiers";
import { CORRECTEURS as operationsRelatifs } from "./operations-relatifs";
import { CORRECTEURS as ordresGrandeur } from "./ordres-grandeur";
import { CORRECTEURS as parallelogrammes } from "./parallelogrammes";
import { CORRECTEURS as perimetres } from "./perimetres";
import { CORRECTEURS as probabilites } from "./probabilites";
import { CORRECTEURS as proportionnalite } from "./proportionnalite";
import { CORRECTEURS as puissances } from "./puissances";
import { CORRECTEURS as pythagore } from "./pythagore";
import { CORRECTEURS as ratios } from "./ratios";
import { CORRECTEURS as reperage } from "./reperage";
import { CORRECTEURS as statistiques } from "./statistiques";
import { CORRECTEURS as statistiquesVisuel } from "./statistiques-visuel";
import { CORRECTEURS as thales } from "./thales";
import { CORRECTEURS as transformations } from "./transformations";
import { CORRECTEURS as triangles } from "./triangles";
import { CORRECTEURS as visionEspace } from "./vision-espace";
import { CORRECTEURS as volumes } from "./volumes";
import { CORRECTEURS as volumesPyramideCone } from "./volumes-pyramide-cone";
import { CORRECTEURS as statHistogramme } from "./stat-histogramme";
import { CORRECTEURS as pointsRemarquables } from "./points-remarquables";
import { CORRECTEURS as arcsSecteurs } from "./arcs-secteurs";
import { CORRECTEURS as distanceDroite } from "./distance-droite";
import { CORRECTEURS as droiteMilieux } from "./droite-milieux";
import { CORRECTEURS as tangenteCercle } from "./tangente-cercle";
import { CORRECTEURS as ordreInequations } from "./ordre-inequations";
import { CORRECTEURS as patronPyramide } from "./patron-pyramide";

// Un fichier par banque (proportionnalité le 07/10, le reste à partir du 08/10).
export const CORRECTEURS_4E: CorrecteursMaths = {
  ...patronPyramide,
  ...aires,
  ...algorithmique,
  ...cosinus,
  ...distributivite,
  ...divisibilite,
  ...echelles,
  ...equations,
  ...expressionsLitterales,
  ...factorisation,
  ...fonctions,
  ...fractions,
  ...frequences,
  ...grandeurs,
  ...identitesRemarquables,
  ...nombresPremiers,
  ...operationsRelatifs,
  ...ordresGrandeur,
  ...parallelogrammes,
  ...perimetres,
  ...probabilites,
  ...proportionnalite,
  ...puissances,
  ...pythagore,
  ...ratios,
  ...reperage,
  ...statistiques,
  ...statistiquesVisuel,
  ...thales,
  ...transformations,
  ...triangles,
  ...visionEspace,
  ...volumes,
  ...volumesPyramideCone,
  ...statHistogramme,
  ...pointsRemarquables,
  ...arcsSecteurs,
  ...distanceDroite,
  ...droiteMilieux,
  ...tangenteCercle,
  ...ordreInequations,
};
