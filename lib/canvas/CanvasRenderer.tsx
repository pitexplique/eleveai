// lib/canvas/CanvasRenderer.tsx
"use client";

import type { CanvasFigure } from "@/lib/tutor-v4/types";

import TriangleCanvas from "./TriangleCanvas";
import GsEspaceCanvas from "./GsEspaceCanvas";
import GsTempsCanvas from "./GsTempsCanvas";
import QuadrilatereCanvas from "./QuadrilatereCanvas";
import FigureLibreCanvas from "./FigureLibreCanvas";
import DroiteGradueeCanvas from "./DroiteGradueeCanvas";
import ThalesCanvas from "./ThalesCanvas";
import Solide3DCanvas from "./Solide3DCanvas";
import StatGraphCanvas from "./StatGraphCanvas";
import DiagrammeBoiteCanvas from "./DiagrammeBoiteCanvas";
import CanvasProbabilites from "./ProbabilitesCanvas";
import ArbreProbabilitesCanvas from "./ArbreProbabilitesCanvas";
import Repere3dCanvas from "./Repere3dCanvas";
import AngleCanvas from "./AngleCanvas";
import DeuxAnglesCanvas from "./DeuxAnglesCanvas";
import ConstructionCanvas from "./ConstructionCanvas";
import PatronsCubeCanvas from "./PatronsCubeCanvas";
import EnsemblesCanvas from "./EnsemblesCanvas";
import PatronSolideCanvas from "./PatronSolideCanvas";
import ArbreTriCanvas from "./ArbreTriCanvas";
import FonctionGraphiqueCanvas from "./FonctionGraphiqueCanvas";
import FonctionTableauCanvas from "./FonctionTableauCanvas";
import TransformationCanvas from "./TransformationCanvas";
import HomothetieCanvas from "./HomothetieCanvas";
import TableauDonneesCanvas from "./TableauDonneesCanvas";
import CalculPoseCanvas from "./CalculPoseCanvas";
import FractionCanvas from "./FractionCanvas";
import TableauProportionnaliteCanvas from "./TableauProportionnaliteCanvas";
import ScratchCanvas from "./ScratchCanvas";
import SectionSolideCanvas from "./SectionSolideCanvas";
import PythagoreSolideCanvas from "./PythagoreSolideCanvas";
import AlgebreCanvas from "./AlgebreCanvas";
import SuiteCanvas from "./SuiteCanvas";
import DureeCanvas from "./DureeCanvas";
import ReperageCanvas from "./ReperageCanvas";
import DroitesCanvas from "./DroitesCanvas";
import CercleCanvas from "./CercleCanvas";
import CercleTrigoCanvas from "./CercleTrigoCanvas";
import DemiPlanCanvas from "./DemiPlanCanvas";
import MasseCanvas from "./MasseCanvas";
import ContenanceCanvas from "./ContenanceCanvas";
import EchelleCanvas from "./EchelleCanvas";
import SchemaBarreCanvas from "./SchemaBarreCanvas";
import TableauSignesCanvas from "./TableauSignesCanvas";
import TableauVariationsCanvas from "./TableauVariationsCanvas";
import PhraseCanvas from "./PhraseCanvas";
import ConjugaisonCanvas from "./ConjugaisonCanvas";
import PersonnageCanvas from "./PersonnageCanvas";
import ObjetsCanvas from "./ObjetsCanvas";
import MonnaieCanvas from "./MonnaieCanvas";
import AnimauxCanvas from "./AnimauxCanvas";
import GsSceneCanvas from "./GsSceneCanvas";
import GsGrandeursCanvas from "./GsGrandeursCanvas";
import BaseDixCanvas from "./BaseDixCanvas";
import ConstellationCanvas from "./ConstellationCanvas";
import GsFormesCanvas from "./GsFormesCanvas";
import GsFileCanvas from "./GsFileCanvas";
import ReglureCanvas from "./ReglureCanvas";


type Props = {
  figure?: CanvasFigure | null;
};

export default function CanvasRenderer({ figure }: Props) {
  if (!figure) return null;

  switch (figure.kind) {
    // Se repérer dans l'espace et le temps (grande section) : sur, sous, gauche, droite, flèches ; jours, date, saisons, sablier.
    case "gs_espace":
      return <GsEspaceCanvas figure={figure} />;
    case "gs_temps":
      return <GsTempsCanvas figure={figure} />;

    case "triangle":
      return <TriangleCanvas figure={figure} />;

    case "quadrilatere":
      return <QuadrilatereCanvas figure={figure} />;

    case "figure_libre":
      return <FigureLibreCanvas figure={figure} />;

    case "number_line":
      return <DroiteGradueeCanvas figure={figure} />;

    case "thales":
      return <ThalesCanvas figure={figure} />;

    case "solide_3d":
      return <Solide3DCanvas figure={figure} />;

    case "section_solide":
      return <SectionSolideCanvas figure={figure} />;

    // Le triangle rectangle caché dans un solide (Pythagore dans l'espace).
    case "pythagore_solide":
      return <PythagoreSolideCanvas figure={figure} />;

    case "stat_graph":
      return <StatGraphCanvas figure={figure} />;
    case "diagramme_boite":
      return <DiagrammeBoiteCanvas figure={figure} />;

    case "probabilites":
      return <CanvasProbabilites figure={figure} />;

    case "arbre_proba":
      return <ArbreProbabilitesCanvas figure={figure} />;

    case "repere3d":
      return <Repere3dCanvas figure={figure} />;

    case "angle":
      return <AngleCanvas figure={figure} />;

    // Comparer des angles sans les mesurer (CM2).
    case "deux_angles":
      return <DeuxAnglesCanvas figure={figure} />;

    // La figure de géométrie tracée : médianes, cercle inscrit, angles inscrits…
    case "construction":
      return <ConstructionCanvas figure={figure} />;

    // Lequel est un patron de cube ? (CM2)
    case "patrons_cube":
      return <PatronsCubeCanvas figure={figure} />;
    case "patron_solide":
      return <PatronSolideCanvas figure={figure} />;
    case "ensembles":
      return <EnsemblesCanvas figure={figure} />;
    case "arbre_tri":
      return <ArbreTriCanvas figure={figure} />;

    case "fonctionGraphique":
      return <FonctionGraphiqueCanvas figure={figure} />;

    case "fonction_tableau":
      return <FonctionTableauCanvas figure={figure} />;

    case "transformation":
      return <TransformationCanvas figure={figure} />;
    case "homothetie":
      return <HomothetieCanvas figure={figure} />;

    case "tableau_donnees":
      return <TableauDonneesCanvas figure={figure} />;

    case "tableau_proportionnalite":
      return <TableauProportionnaliteCanvas figure={figure} />;

    case "calcul_pose":
      return <CalculPoseCanvas figure={figure} />;

    case "fraction":
      return <FractionCanvas figure={figure} />;

    case "scratch":
      return <ScratchCanvas canvas={figure} />;

    case "algebre":
      return <AlgebreCanvas figure={figure} />;

    case "suite":
      return <SuiteCanvas figure={figure} />;

    case "duree":
      return <DureeCanvas figure={figure} />;

    case "reperage":
      return <ReperageCanvas figure={figure} />;

    case "droites":
      return <DroitesCanvas figure={figure} />;

    case "cercle":
      return <CercleCanvas figure={figure} />;

    // Le cercle trigonométrique : décrit en fractions de π, il calcule
    // lui-même les cosinus et sinus qu'il écrit.
    case "cercle_trigo":
      return <CercleTrigoCanvas figure={figure} />;

    case "demi_plan":
      return <DemiPlanCanvas figure={figure} />;

    case "masse":
      return <MasseCanvas figure={figure} />;

    case "contenance":
      return <ContenanceCanvas figure={figure} />;

    case "echelle":
      return <EchelleCanvas figure={figure} />;

    case "schema_barre":
      return <SchemaBarreCanvas  figure={figure} />;      

    case "tableau_signes":
      return <TableauSignesCanvas figure={figure} />;

    case "tableau_variations":
      return <TableauVariationsCanvas figure={figure} />;

    case "number_line":
    return <DroiteGradueeCanvas figure={figure} />;

    // Le premier canvas non mathématique : la phrase analysée (français).
    case "phrase":
      return <PhraseCanvas figure={figure} />;

    case "conjugaison":
      return <ConjugaisonCanvas figure={figure} />;

    // Le premier canvas ILLUSTRATIF : la troupe du cycle 2, à colorier.
    case "personnage":
      return <PersonnageCanvas figure={figure} />;

    // La bibliothèque d'objets : nommer, compter, classer.
    case "objets":
      return <ObjetsCanvas figure={figure} />;

    // Les pièces et billets en euros (cycle 2) : compter, payer, rendre.
    case "monnaie":
      return <MonnaieCanvas figure={figure} />;

    // Les animaux à compter (cycle 2) : dénombrer, comparer, grouper, partager.
    case "animaux":
      return <AnimauxCanvas figure={figure} />;

    // Les problèmes de grande section : boîtes, assiettes, flèches, bande numérique.
    case "gs_scene":
      return <GsSceneCanvas figure={figure} />;

    // Longueurs et masses de grande section : bandes, bande témoin, balance de Roberval.
    case "gs_grandeurs":
      return <GsGrandeursCanvas figure={figure} />;

    // Plaques, barres, cubes, cadres de dix (cycle 2) : la numération.
    case "base_dix":
      return <BaseDixCanvas figure={figure} />;

    // Les doigts et le dé (grande section) : voir sans compter un par un.
    case "constellation":
      return <ConstellationCanvas figure={figure} />;

    // Formes planes, colliers, sons (grande section, les formes et les motifs).
    case "gs_formes":
      return <GsFormesCanvas figure={figure} />;

    // La file, la bande numérique, la piste (grande section, le rang).
    case "gs_file":
      return <GsFileCanvas figure={figure} />;

    // La réglure Seyès : le seul canvas qui ne montre rien — il se remplit.
    case "reglure":
      return <ReglureCanvas figure={figure} />;

    default:
      return null;
  }
}