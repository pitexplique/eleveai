"use client";

import CanvasRenderer from "@/lib/canvas/CanvasRenderer";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import Link from "next/link";
import { AIDE_IA } from "@/lib/tarifs";
import { saveResultat } from "@/lib/resultats";
import { useEleve } from "@/context/EleveContext";
import { horsClasse, niveauClasse } from "@/lib/moyenne/compteDansLaMoyenne";
import { signalerActivite } from "@/lib/activite";

type EleveSession = {
  acces_id?: string | null;
  code_etablissement?: string | null;
  code_eleve?: string | null;
  code_utilisateur?: string | null;
  nom?: string | null;
  type_utilisateur?: string | null;
  token?: string | null;
  classe?: string | null;
};

import {
  TriangleCanvas,
  QuadrilatereCanvas,
  FigureLibreCanvas,
  DroiteGradueeCanvas,
  ThalesCanvas,
  Solide3DCanvas,
  StatGraphCanvas,
  CanvasProbabilites,
  ArbreProbabilitesCanvas,
  Repere3dCanvas,
  AngleCanvas,
  DeuxAnglesCanvas,
  ConstructionCanvas,
  PatronsCubeCanvas,
  EnsemblesCanvas,
  PatronSolideCanvas,
  ArbreTriCanvas,
  FonctionGraphiqueCanvas,
  FonctionTableauCanvas,
  TransformationCanvas,
  TableauDonneesCanvas,
  CalculPoseCanvas,
  FractionCanvas,
  TableauProportionnaliteCanvas,
  ScratchCanvas,
  SectionSolideCanvas,
  AlgebreCanvas,
  SuiteCanvas,
  DureeCanvas,
  ReperageCanvas,
  DroitesCanvas,
  DemiPlanCanvas,
  MasseCanvas,
  ContenanceCanvas,
  EchelleCanvas,
  SchemaBarreCanvas
} from "@/lib/canvas";

import {
  getNotionMicroMap,
  getNotionOptions,
  notionLabel,
  microLabel,
  type Classe,
  type Matiere,
} from "@/lib/tutor-v4/catalog";
import {
  LIBELLE_CLASSE,
  LIBELLE_MATIERE,
  analyserDemandeCoach,
} from "@/lib/tutor-v4/combinaisons";
import {
  defaultDisplayModeForClasse,
  type TutorDisplayMode,
} from "@/lib/tutor-v4/displayMode";

import type {
  HiddenStarState,
  StarLevel,
  StartTutorV4Response,
  AnswerTutorV4Response,
  TutorMode,
  TutorQuestionOption,
  TutorQuestionPair,
  VisibleProgress,
  CanvasFigure,
  RevisionFocus,
} from "@/lib/tutor-v4/types";

import {
  lireQuestionsVues,
  retenirQuestionVue,
} from "@/lib/tutor-v4/memoireQuestions";
import { lireNiveauxGardes, retenirNiveau } from "@/lib/tutor-v4/memoireNiveaux";
// La leçon écrite est retirée du tutor : elle se construisait sur les items
// `fixed` et rendait mal. En attendant de revoir le principe, l'aide passe par
// l'explication IA proposée sur l'écran d'erreur (`CoachErrorHelp`).
import TutorSimpleView from "./TutorSimpleView";
import BravoCoach, { tirerBravo, tonDuBravo, type Bravo } from "./BravoCoach";
import ReactionDessin, {
  DUREE_REACTION_MS,
  jouerSon,
  mouvementReduit,
  reactionPrevue,
  type TypeReaction,
} from "./ReactionDessin";
import PaveNumerique from "./PaveNumerique";
import PaveLycee from "./PaveLycee";
import { clavierReponse, paveLycee } from "@/lib/tutor-v4/paveNumerique";
import {
  LIMITE_QUESTIONS_OFFERTES,
  compterQuestionOfferte,
  questionsOffertesEpuisees,
} from "@/lib/tutor-v4/questionsOffertes";
import BoutonVideoCompetence from "./BoutonVideoCompetence";
import BoutonSimulateurCompetence from "./BoutonSimulateurCompetence";

/* ⭐ 15/12/2026 — la grande section a le son d'office : l'enfant ne lit pas. */
const CYCLE_2_COACH = new Set(["ps", "ms", "gs", "cp", "ce1", "ce2"]);
import {
  ListenButton,
  speakText,
  stopSpeak,
  buildReadableQuestion,
  speechLangForMatiere,
  textePourLaVoix,
  type SpeechLang,
} from "./ListenButton";
import AudioBoost from "@/components/AudioBoost";
/* La fiche de cours de la notion, quand elle existe. Le coach l'affiche déjà à
   côté du titre de chaque notion (app/coach-ia/[matiere]/page.tsx) ; le tutor,
   lui, ne la proposait nulle part — un élève bloqué devait ressortir pour aller
   lire son cours. Le registre est la source de vérité, on ne recopie aucune
   table de correspondance. */
import { ficheClasseSource, ficheHrefPourCoach } from "@/lib/fiches/registre";
import NOTIONS_AVEC_CARTE from "@/lib/cartes/notions-avec-carte.json";
import { MarkdownMath } from "@/components/MarkdownMath";
import BoiteAOutils from "@/components/BoiteAOutils";
import AQuoiCaSert from "./AQuoiCaSert";
import Image from "next/image";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import EtatEnregistrementSeance, { ChoixSeance, REPONSES_AVANT_INVITATION, type EtatAuto } from "./EtatEnregistrementSeance";

type StartResponse = StartTutorV4Response;
type AnswerResponse = AnswerTutorV4Response;

type JumpResponse = {
  pair: TutorQuestionPair;
  mode: TutorMode;
  recommendedStar: StarLevel;
  recommendedDifficulty: 1 | 2 | 3 | 4 | 5;
  visibleProgress: VisibleProgress;
  mastery: {
    boMastery: Record<string, number>;
    notionMastery: Record<string, number>;
    microMastery: Record<string, number>;
  };
};

type MicroStatus = "idle" | "current" | "success" | "retry";

type MicroScore = {
  attempts: number;
  success: number;
  earnedPoints: number;
  possiblePoints: number;
};

function stars(level: number) {
  return "⭐".repeat(Math.max(1, Math.min(5, level)));
}

function starPoints(level: number) {
  return Math.max(1, Math.min(5, level));
}

function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function statusLabel(status: MicroStatus) {
  switch (status) {
    case "current":
      return "Mission en cours";
    case "success":
      return "Réussie";
    case "retry":
      return "À retravailler";
    default:
      return "Pas encore";
  }
}

function statusClasses(status: MicroStatus) {
  switch (status) {
    case "current":
      return "border-sky-300 bg-gradient-to-r from-sky-100 to-cyan-100 text-sky-900";
    case "success":
      return "border-emerald-300 bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-900";
    case "retry":
      return "border-amber-300 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-900";
    default:
      return "border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100 text-slate-700";
  }
}

function simpleEncouragement(args: {
  ok?: boolean;
  microId?: string;
  points?: number;
  mode: TutorMode;
  classe: Classe;
  matiere: Matiere;
}) {
  // ❌ plus de message par défaut
  if (args.ok === undefined || !args.microId) {
    return "";
  }

  // ✅ succès → court et impactant
  if (args.ok) {
    return `✅ ${microLabel(args.microId, args.classe, args.matiere)}${
      args.points ? ` +${args.points}` : ""
    }`;
  }

  // ⚠️ erreur → simple
  return args.mode === "coaching"
    ? `⚠️ ${microLabel(args.microId, args.classe, args.matiere)} (indice)`
    : `⚠️ ${microLabel(args.microId, args.classe, args.matiere)}`;
}

function visibleProgressText(text: string) {
  const t = text.toLowerCase();
  if (t.includes("débloquée")) return "⭐ Badge gagné";
  if (t.includes("progression solide")) return "🚀 Progression solide";
  return "";
}

function studentBadgeLabel(star: HiddenStarState) {
  switch (star.id) {
    case "starter":
      return "Départ";
    case "confidence":
      return "Confiance";
    case "regularity":
      return "Régulier";
    case "autonomy":
      return "Autonome";
    case "precision":
      return "Précis";
    case "perseverance":
      return "Persévérant";
    case "theme_explorer":
      return "Explorateur";
    case "micro_mastery":
      return "Maîtrise";
    default:
      return "Bravo";
  }
}

/* ⛔ 05/10/2026 — LA NOTE SUR 20 COMPTE LES QUESTIONS, PAS LES ÉTOILES.
   Elle valait points gagnés / points possibles, et une question vaut 1 à 5
   points selon ses étoiles. Le coach monte en difficulté quand l'élève réussit :
   3 justes (1 + 2 + 2 = 5 pts) puis une fausse à 3 étoiles donnaient 5/8,
   soit 12,5/20 au lieu de 15. Les élèves de Frédéric l'ont vu. La note est
   donc bonnes réponses / questions ; les points restent affichés à part.
   ⭐ 09/10/2026 — DEUX COMPTEURS, plus un : le Score /20 (les bonnes réponses)
   et les Points ⭐ (sans dénominateur : une question ratée n'en retire aucun,
   une question à 3 étoiles juste en rapporte 3). Écrit à la française :
   « 12,5/20 », « 15/20 ». */
function scoreOn20(bonnes: number, questions: number) {
  if (questions <= 0) return "—";
  return (Math.round((bonnes / questions) * 200) / 10).toString().replace(".", ",");
}

/** La bonne réponse à montrer : « 90° ou 90 ou 90 ° ou 90 degrés » est une seule réponse, écrite
 *  de plusieurs façons que le correcteur accepte. Deux vraies réponses restent toutes les deux. */
/** ⭐ 01/12/2026 — une réponse tapée au pavé du lycée (« -3e^(-5) », touche eˣ)
 *  s'affichait telle quelle : chapeau et parenthèses. On la compose en
 *  puissance, sans rien changer à la correction. */
function paveEnMath(s: string): string {
  const t = String(s);
  if (t.includes("$") || !/e\^\(/.test(t)) return t;
  return `$${t.replace(/e\^\(([^()]*)\)/g, "e^{$1}").replace(/,/g, "{,}")}$`;
}

function reponseAffichee(expected: string[]): string {
  const vues = new Set<string>();
  return expected
    .filter((e) => {
      const cle = String(e).replace(/\s*(°|degrés?)\s*$/, "").trim();
      if (vues.has(cle)) return false;
      vues.add(cle);
      return true;
    })
    .map(paveEnMath)
    .join(" ou ");
}

function renderCanvas(canvas?: CanvasFigure | null) {
  if (!canvas) return null;

  if (canvas.kind === "triangle") {
    return <TriangleCanvas figure={canvas} />;
  }

  if (canvas.kind === "quadrilatere") {
    return <QuadrilatereCanvas figure={canvas} />;
  }

  if (canvas.kind === "figure_libre") {
    return <FigureLibreCanvas figure={canvas} />;
  }

  if (canvas.kind === "number_line") {
    return <DroiteGradueeCanvas figure={canvas} />;
  }

  if (canvas.kind === "thales") {
    return <ThalesCanvas figure={canvas} />;
  }

  if (canvas.kind === "solide_3d") {
    return <Solide3DCanvas figure={canvas} />;
  }

  if (canvas.kind === "stat_graph") {
    return <StatGraphCanvas figure={canvas} />;
  }

  if (canvas.kind === "probabilites") {
    return <CanvasProbabilites figure={canvas} />;
  }

  if (canvas.kind === "arbre_proba") {
    return <ArbreProbabilitesCanvas figure={canvas} />;
  }

  if (canvas.kind === "repere3d") {
    return <Repere3dCanvas figure={canvas} />;
  }

  if (canvas.kind === "angle") {
    return <AngleCanvas figure={canvas} />;
  }

  if (canvas.kind === "deux_angles") {
    return <DeuxAnglesCanvas figure={canvas} />;
  }

  if (canvas.kind === "construction") {
    return <ConstructionCanvas figure={canvas} />;
  }

  if (canvas.kind === "patron_solide") {
    return <PatronSolideCanvas figure={canvas} />;
  }

  if (canvas.kind === "ensembles") {
    return <EnsemblesCanvas figure={canvas} />;
  }

  if (canvas.kind === "arbre_tri") {
    return <ArbreTriCanvas figure={canvas} />;
  }

  if (canvas.kind === "patrons_cube") {
    return <PatronsCubeCanvas figure={canvas} />;
  }

  if (canvas.kind === "fonctionGraphique") {
    return <FonctionGraphiqueCanvas figure={canvas} />;
  }

  if (canvas.kind === "fonction_tableau") {
    return <FonctionTableauCanvas figure={canvas} />;
  }

  if (canvas.kind === "transformation") {
    return <TransformationCanvas figure={canvas} />;
  }

if (canvas.kind === "tableau_donnees") {
  return <TableauDonneesCanvas figure={canvas} />;
}

if (canvas.kind === "tableau_proportionnalite") {
  return <TableauProportionnaliteCanvas figure={canvas} />;
}

  if (canvas.kind === "calcul_pose") {
    return <CalculPoseCanvas figure={canvas} />;
  }

  if (canvas.kind === "fraction") {
    return <FractionCanvas figure={canvas} />;
  }
  if (canvas.kind === "scratch") {
  return <ScratchCanvas canvas={canvas} />;
 }

 if (canvas.kind === "section_solide") {
  return <SectionSolideCanvas figure={canvas} />;
}

  if (canvas.kind === "algebre") {
    return <AlgebreCanvas figure={canvas} />;
  }

  if (canvas.kind === "suite") {
    return <SuiteCanvas figure={canvas} />;
  }
 
  if (canvas.kind === "duree") {
    return <DureeCanvas figure={canvas} />;
}

if (canvas.kind === "reperage") {
  return <ReperageCanvas figure={canvas} />;
}

if (canvas.kind === "droites") {
  return <DroitesCanvas figure={canvas} />;
}

if (canvas.kind === "demi_plan") {
  return <DemiPlanCanvas figure={canvas} />;
}

if (canvas.kind === "masse") {
  return <MasseCanvas figure={canvas} />;
}

if (canvas.kind === "contenance") {
  return <ContenanceCanvas figure={canvas} />;
}

if (canvas.kind === "echelle") {
  return <EchelleCanvas figure={canvas} />;
}

if (canvas.kind === "schema_barre") {
  return <SchemaBarreCanvas figure={canvas} />;
}

  /* ⛔ CE `return null` ÉTAIT UN TROU MUET (24/08/2026). Cette fonction redit,
     `kind` par `kind`, ce que `CanvasRenderer` sait déjà faire — et elle en
     oubliait DEUX : `phrase` et `conjugaison`, les deux canvas du français. Le
     coach y répondait en n'affichant rien, sans une erreur, sans une trace.

     ⚠️ Personne ne l'avait vu parce qu'aucun item de banque de français ne porte
     encore de dessin (vérifié : zéro `canvas:` dans les banques de français).
     Le jour où l'on en ajoute un — et c'est prévu, la phrase se dessine dans les
     vingt fiches —, la question se serait affichée sans son dessin.

     On délègue donc le reste à `CanvasRenderer`, qui est la liste complète et
     qui rend `null` de lui-même pour un `kind` inconnu. Les branches au-dessus
     restent : elles portent des réglages propres au coach. */
  return <CanvasRenderer figure={canvas} />;
}

/** Ce que l'adresse nomme explicitement : gardé même si c'est masqué. */
function garderDepuisAdresse(params: { get(nom: string): string | null }): string[] {
  return [
    params.get("notion"),
    params.get("microId"),
    ...(params.get("micros") ?? "").split(",").map((id) => id.trim()),
  ].filter((id): id is string => Boolean(id));
}

/* ⭐⭐ 27/11/2026 — `normalizeClasse` ET `normalizeMatiere` SONT PARTIES, ET
   C'EST LE CORRECTIF.
   Elles remplaçaient en silence tout ce qu'elles ne reconnaissaient pas :
   une classe inconnue devenait « 6e », une matière inconnue « maths ». Deux
   pannes en sortaient, mesurées sur la production le 27/11 :
   - `?classe=4eme` affichait « Classe : 6e » sans jamais dire que « 4eme »
     n'avait pas été lu ;
   - `?classe=terminale-spe&matiere=francais` passait les deux filtres (les
     deux valeurs EXISTENT) et servait le catalogue du CE1 sous le titre
     « Terminale spé › Français » — puis `POST /api/coach/start` répondait
     500, et le bouton « Commencer » ne faisait rien.
   `analyserDemandeCoach` (lib/tutor-v4/combinaisons.ts) rend maintenant soit
   une paire réellement servie, soit un refus que la page AFFICHE. */

function isPrimaryClasse(value: Classe) {
  return ["ps", "ms", "gs", "cp", "ce1", "ce2", "cm1", "cm2"].includes(value);
}

function normalizeDisplayMode(value: string | null): TutorDisplayMode | null {
  return value === "simple" || value === "complete" ? value : null;
}

function selectSimpleOption(pair: TutorQuestionPair): TutorQuestionOption {
  const options = [pair.optionA, pair.optionB];

  return options.sort((a, b) => {
    const distanceA = Math.abs(a.meta.starLevel - pair.recommendedStar);
    const distanceB = Math.abs(b.meta.starLevel - pair.recommendedStar);

    if (distanceA !== distanceB) return distanceA - distanceB;
    if (a.meta.starLevel !== b.meta.starLevel) {
      return a.meta.starLevel - b.meta.starLevel;
    }

    // À pertinence égale, on départage AU HASARD (et non par longueur de texte) :
    // sinon le mode simple choisissait toujours l'énoncé le plus court, donc
    // toujours le QCM, et n'affichait jamais les questions en saisie libre
    // (orthographe). Appelé dans un effet, pas au rendu → pas de souci d'hydratation.
    return Math.random() - 0.5;
  })[0];
}

/**
 * ⭐ LE COURS À PORTÉE DE MAIN, SANS AJOUTER UNE LIGNE (09/09/2026).
 *
 * Frédéric : « il faut, si la fiche du cours existe, la voir dans l'écran du
 * tutor, mode simple et mode complet, sans rajouter une ligne — on l'a dans le
 * coach mais pas dans tutor-v4 ». Cette pastille se glisse donc DANS des
 * rangées qui existent déjà : la ligne « Compétence : … » en mode complet, la
 * rangée de pastilles de l'énoncé en mode simple. Aucune hauteur en plus.
 *
 * ⚠️ `data-hors-apercu` : le script des aperçus la retire avant de
 * photographier, comme la pastille vidéo du mode simple. C'est un raccourci de
 * navigation, et les 768 captures ne montrent que l'exercice.
 */
function PastilleFiche({
  href,
  classeSource,
}: {
  href: string | null;
  classeSource?: string | null;
}) {
  if (!href) return null;

  return (
    <Link
      href={href}
      data-hors-apercu=""
      title={
        classeSource
          ? `Fiche de cours (écrite pour la ${classeSource.toUpperCase()})`
          : "Fiche de cours de cette notion"
      }
      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 hover:bg-sky-200"
    >
      📘 Fiche de cours
      {classeSource ? (
        <span className="font-black">· {classeSource.toUpperCase()}</span>
      ) : null}
    </Link>
  );
}

/**
 * ⭐ LA CARTE MENTALE À CÔTÉ DE LA FICHE (10/11/2026). Frédéric : « en haut il
 * y a un lien fiche cours et vidéos, tu peux rajouter le lien vers la carte
 * mentale ». Même règle que la fiche : dans les rangées existantes, aucune
 * ligne en plus. La liste des notions qui ont une carte est écrite par
 * scripts/generer-bilans-videos.mjs (les seules clés, pas les micros).
 */
const CARTES_MENTALES = new Set<string>(NOTIONS_AVEC_CARTE as string[]);

function PastilleCarte({
  matiere,
  classe,
  notion,
}: {
  matiere: string;
  classe: string;
  notion: string;
}) {
  if (matiere !== "maths" || !notion || !CARTES_MENTALES.has(`${classe}/${notion}`)) return null;

  return (
    <Link
      href={`/cartes-mentales/maths/${classe}/${notion}`}
      data-hors-apercu=""
      title="Carte mentale de cette notion : l'essentiel sur une feuille"
      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-800 hover:bg-violet-200"
    >
      {/* À 375 px, « Mission en cours » + les deux pastilles en entier
          passaient à la ligne : sur téléphone, le cerveau seul (le titre
          garde le nom). */}
      🧠<span className="hidden sm:inline">Carte mentale</span>
    </Link>
  );
}

const CLE_SEANCE_A_REPRENDRE = "tutorv4-seance-a-reprendre";
const DUREE_SEANCE_A_REPRENDRE_MS = 30 * 60 * 1000;

function nouvelIdSeance(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/* ⭐ 25/11/2026 — LA SÉANCE SURVIT AU RECHARGEMENT. Un téléphone verrouillé ou
   une page rechargée remettait tout à zéro : Questions, Score et Points
   repartaient de 0, et de petites notes (« 1/1 = 20 ») s'empilaient dans
   « Mes notes ». La séance en cours est gardée dans l'onglet (sessionStorage,
   30 min) avec son seance_id : startSession la reprend, et /api/resultats
   remplace la même ligne au lieu d'en créer une autre. */
const CLE_SEANCE_EN_COURS = "tutorv4-seance-en-cours";

type SeanceEnCours = {
  at: number;
  cle: string;
  seanceId: string;
  microId: string | null;
  results: boolean[];
  earnedPoints: number;
  possiblePoints: number;
  elapsed: number;
  microScores: Record<string, MicroScore>;
  microStatuses: Record<string, MicroStatus>;
  aReviser: RevisionFocus[];
  entrainement: boolean;
};

function cleSeanceEnCours(classe: string, matiere: string, notion: string) {
  return `${classe}|${matiere}|${notion}`;
}

function lireSeanceEnCours(): SeanceEnCours | null {
  try {
    const brut = sessionStorage.getItem(CLE_SEANCE_EN_COURS);
    const seance = brut ? (JSON.parse(brut) as SeanceEnCours) : null;
    if (!seance || !Array.isArray(seance.results) || !seance.seanceId) return null;
    if (Date.now() - seance.at > DUREE_SEANCE_A_REPRENDRE_MS) return null;
    return seance;
  } catch {
    return null;
  }
}

function effacerSeanceEnCours() {
  try {
    sessionStorage.removeItem(CLE_SEANCE_EN_COURS);
  } catch {
    /* Stockage indisponible : rien à effacer. */
  }
}

/* ⭐ 05/12/2026 — prévenir AVANT le mur : une pastille, 5 secondes, quand il
   reste 2 puis 1 question offerte. Ni prix ni offre : seulement le compte. */
function ResteQuestionsOffertes({ reste }: { reste: number }) {
  return (
    <p
      role="status"
      className="pointer-events-none fixed left-1/2 top-3 z-[90] -translate-x-1/2 rounded-full bg-emerald-700 px-4 py-2 text-center text-sm font-black text-white shadow-lg print:hidden"
    >
      {reste === 1
        ? "Encore 1 question offerte aujourd'hui"
        : `Encore ${reste} questions offertes aujourd'hui`}
    </p>
  );
}

/* ⭐ 25/11/2026 — LE MUR DES 10 QUESTIONS OFFERTES (Frédéric : « après 10
   questions il doit s'inscrire »). Visiteur sans compte seulement : la 10e
   réponse est corrigée, la 11e ouvre cette fenêtre. */
function MurQuestionsOffertes({ onFermer, inscrit = false }: { onFermer: () => void; inscrit?: boolean }) {
  // Après l'inscription ou la connexion, retour ici : la séance gardée dans
  // l'onglet (30 min) repart avec ses compteurs.
  const [retour, setRetour] = useState("");
  useEffect(() => {
    setRetour(`&next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
  }, []);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mur-questions-offertes-titre"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 print:hidden"
    >
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl ring-4 ring-lime-400">
        {/* ⭐ 05/12/2026 — une croix : l'élève peut relire sa dernière correction.
            Le mur revient dès qu'il veut répondre à une nouvelle question. */}
        <button
          type="button"
          onClick={onFermer}
          aria-label="Fermer et relire ma séance"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-lg font-black text-slate-500 hover:bg-slate-200"
        >
          ×
        </button>
        <Image
          src="/ti-margo/animations/bravo.png"
          alt="Ti Margo qui applaudit"
          width={160}
          height={160}
          className="mx-auto h-32 w-32 object-contain"
        />
        <h2 id="mur-questions-offertes-titre" className="mt-3 text-2xl font-black text-emerald-800">
          Bravo, tu as fait tes {LIMITE_QUESTIONS_OFFERTES} questions offertes aujourd&apos;hui&nbsp;!
        </h2>
        {inscrit ? (
          /* ⭐ 05/12/2026 — compte courriel sans abonnement (jamais un élève de
             classe) : il revient demain, ou ses parents lèvent la limite. */
          <>
            <p className="mt-2 text-lg font-semibold text-slate-700">Reviens demain : tu en auras {LIMITE_QUESTIONS_OFFERTES} nouvelles.</p>
            <p className="mt-1 text-sm font-bold text-slate-500">
              Pour continuer aujourd&apos;hui, montre cette page à tes parents : l&apos;abonnement enlève la limite.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/tarifs"
                className="rounded-full bg-emerald-600 px-6 py-3 text-lg font-black text-white shadow hover:bg-emerald-700"
              >
                Voir l&apos;abonnement
              </Link>
              <Link
                href="/dashboard-eleve"
                className="rounded-full bg-white px-6 py-3 text-lg font-black text-emerald-800 ring-2 ring-emerald-600 hover:bg-emerald-50"
              >
                Mon tableau de bord
              </Link>
            </div>
          </>
        ) : (
          <>
        <p className="mt-2 text-lg font-semibold text-slate-700">Crée ton compte pour continuer.</p>
        <p className="mt-1 text-sm font-bold text-slate-500">Ta séance est gardée : tu la retrouves juste après.</p>
        <div className="mt-5 flex flex-col gap-3">
          <Link
            href={`/auth/signin?mode=eleve&inscription=1${retour}`}
            className="rounded-full bg-emerald-600 px-6 py-3 text-lg font-black text-white shadow hover:bg-emerald-700"
          >
            Créer mon compte
          </Link>
          <Link
            href={`/auth/signin?mode=eleve${retour}`}
            className="rounded-full bg-white px-6 py-3 text-lg font-black text-emerald-800 ring-2 ring-emerald-600 hover:bg-emerald-50"
          >
            Se connecter
          </Link>
          {/* Ce qu'un compte apporte, montré avant de le créer (l'exemple « Léa »). */}
          <Link href="/dashboard-eleve" className="mt-1 text-sm font-bold text-emerald-700 underline hover:text-emerald-900">
            Vois ce que ça donne : le tableau de bord de Léa
          </Link>
          <Link href="/accueil" className="text-sm font-semibold text-slate-500 underline hover:text-slate-700">
            Revenir à l&apos;accueil
          </Link>
        </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function TutorV4Page() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const eleveContext = useEleve() as unknown as { eleve?: EleveSession | null; pret?: boolean };
  const eleve = eleveContext.eleve ?? null;
  // Visiteur sans compte (session lue, personne de connecté) : 10 questions par jour.
  const visiteur = Boolean(eleveContext.pret) && !eleve;
  /* ⭐ 05/12/2026 — L'INSCRIT SANS ABONNEMENT EST LIMITÉ AUSSI (Frédéric : « oui,
     limiter »). Seulement un compte courriel (INDEPENDANT) : le serveur décide
     (/api/coach/droits), et répond toujours « non » avant l'ouverture de la
     vente. Un élève de classe n'est jamais interrogé, donc jamais compté. */
  const [compteLimite, setCompteLimite] = useState(false);
  const jetonEleve = eleve?.token ?? null;
  const compteCourriel = eleve?.code_etablissement === "INDEPENDANT";
  useEffect(() => {
    if (!jetonEleve || !compteCourriel) {
      setCompteLimite(false);
      return;
    }
    let annule = false;
    fetch("/api/coach/droits", { headers: { Authorization: `Bearer ${jetonEleve}` } })
      .then((r) => r.json())
      .then((d) => {
        if (!annule) setCompteLimite(d?.limite === true);
      })
      .catch(() => {
        /* hors-ligne : pas de limite */
      });
    return () => {
      annule = true;
    };
  }, [jetonEleve, compteCourriel]);
  /** Qui est compté : le visiteur, ou le compte courriel sans abonnement. */
  const limite = visiteur || compteLimite;
  /** Le compteur du compte (le visiteur garde le compteur du navigateur). */
  const compteCompte = compteLimite ? eleve?.code_utilisateur ?? null : null;
  const [murOffert, setMurOffert] = useState(false);
  // ⭐ 05/12/2026 — « encore 2 questions » : prévenu avant le mur (visiteur seul).
  const [resteOffert, setResteOffert] = useState<number | null>(null);
  useEffect(() => {
    if (resteOffert === null) return;
    const t = window.setTimeout(() => setResteOffert(null), 5000);
    return () => window.clearTimeout(t);
  }, [resteOffert]);

  /* ⭐ CE QUE L'ADRESSE DEMANDE, LU UNE SEULE FOIS ET SANS REPLI MUET.
     `ok: false` = le coach ne sait pas servir cette paire ; la page le dit
     à l'écran (voir le garde juste avant le rendu) au lieu d'ouvrir le
     catalogue d'une autre classe sous le titre de celle qu'on a demandée. */
  const demande = useMemo(
    () =>
      analyserDemandeCoach(
        searchParams.get("classe"),
        searchParams.get("matiere"),
      ),
    [searchParams],
  );

  const [etatAuto, setEtatAuto] = useState<EtatAuto>(null);
  const [reprise, setReprise] = useState<{ nbReponses: number; ok: boolean } | null>(null);
  // 🏋️ ENTRAÎNEMENT OU SÉANCE QUI COMPTE (23/11/2026, Frédéric : « mode
  // entraînement, et mode on enregistre ma séance pour améliorer mes notes »).
  // La séance s'enregistre toujours (le prof voit le travail, les notions
  // avancent) ; en entraînement, sa note ne compte pas dans la moyenne.
  const [entrainement, setEntrainement] = useState(false);

  const [classe, setClasse] = useState<Classe>("6e");
  // ⭐ 24/11/2026 — RÈGLE DE CLASSE : un 6e qui teste le coach de 4e
  // s'entraîne. Sa séance s'enregistre, hors moyenne (calcul serveur :
  // lib/moyenne/compteDansLaMoyenne.ts). Classe inconnue : tout compte.
  const classeHors = horsClasse(classe, eleve?.classe) ? niveauClasse(classe) : null;

  const [matiere, setMatiere] = useState<Matiere>("maths");

  // ⛔ L'épreuve anticipée de mathématiques se passe SANS CALCULATRICE : deux
  // heures, coefficient 2, six points d'automatismes en QCM. En première
  // « maths spécifique », la boîte à outils reste donc fermée — on s'entraîne
  // dans les conditions de l'épreuve, et tous les items de cette classe sont
  // écrits pour se calculer de tête (les sujets, eux, fournissent un tableau
  // de puissances quand un calcul le demande).
  // ⛔ 15/12/2026 — pas de calculatrice non plus en grande section : l'enfant
  // apprend à compter, il ne lit pas encore les touches.
  const calculatriceAutorisee = matiere === "maths" && classe !== "premiere" && !["ps", "ms", "gs"].includes(classe);
  const [notion, setNotion] = useState("");
  const [urlInitDone, setUrlInitDone] = useState(false);
  const [displayMode, setDisplayMode] = useState<TutorDisplayMode>("simple");
  // Mode « affichage classe » : agrandit énoncé + réponses pour la projection
  // (plus besoin de zoomer le navigateur).
  const [classBoard, setClassBoard] = useState(false);
  // ⭐ 25/11/2026 — téléphone : outils secondaires repliés derrière « ⋯ ».
  const [outilsOuverts, setOutilsOuverts] = useState(false);
  // Micro-compétences repliées : on n'affiche le détail qu'au clic.
  const [expandedMicroId, setExpandedMicroId] = useState<string | null>(null);
  /* ⭐ 30/10/2026 — LES MICROS DU CONTRÔLE. Frédéric : « lors du contrôle j'ai
     fait 3 notions sur 8 dans fractions 6e, je veux les tester que sur
     trois ». Le prof coche les micro-compétences (une case = 0 ou 1) ; le
     coach, simple comme complet, ne sert plus que celles-là. `null` = toute la
     notion. L'adresse les porte (`?micros=id1,id2`) : le lien donné aux
     élèves ouvre directement sur les bonnes micros. */
  const [microsChoisis, setMicrosChoisis] = useState<string[] | null>(null);
  const [lienCopie, setLienCopie] = useState(false);

  const hasInitializedFromUrl = useRef(false);
  const hasStartedFromUrl = useRef(false);
const initialMicroIdRef = useRef<string | null>(null);
/* La séance gardée dans l'onglet (rechargement, téléphone verrouillé) : lue
   une fois à l'arrivée, consommée par le prochain startSession. */
const repriseRef = useRef<SeanceEnCours | null | undefined>(undefined);
if (repriseRef.current === undefined) {
  repriseRef.current = typeof window === "undefined" ? null : lireSeanceEnCours();
}
const initialMicrosRef = useRef<string[] | null>(null);
const initialUrlClasseRef = useRef<Classe | null>(null);
const initialUrlNotionRef = useRef<string | null>(null);
const hasPreservedInitialUrlNotionRef = useRef(false);
const lastUrlSelectionRef = useRef<string>("");

const questionTopRef = useRef<HTMLDivElement | null>(null);
/* Le bandeau vert « Mission réussie » : on a besoin de le MESURER après une
   bonne réponse pour savoir où remonter (voir `scrollToPageTop`). */
const successBannerRef = useRef<HTMLElement | null>(null);
const hasForcedTopScrollRef = useRef(false);
const autoActivatedPairRef = useRef<string | null>(null);
/* La bascule « téléphone → mode simple » ne se joue qu'une fois par visite :
   sinon elle reprendrait à l'élève le mode qu'il vient de choisir. */
const aBasculeModeRef = useRef(false);
// Garde synchrone contre le double-envoi : l'état `busy` se met à jour un
// rendu trop tard, donc un double-clic (fréquent sur mobile) peut lancer
// deux fois submitAnswer ; le 2e tombait sur « Aucune question choisie ».
const submitInFlightRef = useRef(false);

function scrollToQuestions() {
  window.setTimeout(() => {
    questionTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 80);
}
/**
 * ⭐ APRÈS UNE BONNE RÉPONSE, ON REMONTE EN HAUT DE PAGE (09/09/2026).
 *
 * Frédéric : « quand on a répondu juste on ne le sait pas, et il remonte juste à
 * "Choisis ta question" ». Les deux moitiés de la phrase sont le même bogue :
 * `scrollToQuestions` cale `questionTopRef` en haut de l'écran, or le bandeau
 * vert « Mission réussie » est rendu JUSTE AU-DESSUS de cette ancre. On le
 * poussait donc hors de l'écran par le haut — l'élève arrivait directement sur
 * la question suivante, sans avoir vu qu'il avait gagné.
 *
 * Le délai de 80 ms est celui de `scrollToQuestions` : il laisse React peindre
 * la nouvelle paire avant qu'on décide où est le haut.
 *
 * ⛔ ET LE HAUT DE PAGE NE SUFFIT PAS SUR TÉLÉPHONE — mesuré le 09/09/2026 :
 * à 375×812, une fois remonté à 0, le bandeau était à 826 px, soit 14 px SOUS
 * l'écran. Au-dessus de lui s'empilent la barre d'outils, le sélecteur de
 * notion, le bandeau MODE MISSION, le tableau de bord (qui vient justement
 * d'apparaître avec la première réponse) et la barre d'encouragement. Sur
 * ordinateur, en revanche, le haut de page le montre à 383 px sur 800.
 * On remonte donc tout en haut QUAND le bandeau y est visible, et sinon on
 * cale le bandeau lui-même en haut de l'écran. Un seul défilement dans les
 * deux cas : deux défilements fluides à la suite se voient.
 */
function scrollToPageTop() {
  window.setTimeout(() => {
    /* Lu DANS le délai, pas avant : le bandeau n'est pas encore peint au
       moment de l'appel. */
    const bandeau = successBannerRef.current;

    if (bandeau) {
      const hautAbsolu = bandeau.getBoundingClientRect().top + window.scrollY;

      if (hautAbsolu + bandeau.offsetHeight > window.innerHeight) {
        bandeau.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    /* ⭐ 24/11/2026 — LE MODE SIMPLE N'A PAS DE BANDEAU. Remonter à 0 y
       cachait la question suivante sur téléphone : à 375×812, l'énoncé
       arrivait vers 590 px et « Valider » sous l'écran, l'élève devait
       redescendre à chaque question. On cale donc la carte de la question
       (où s'écrit « Bonne réponse : … ») en haut de l'écran, sur téléphone
       seulement (moins de 640 px de large) ; sur ordinateur, le haut de page
       montre déjà la question. */
    const carte = document.querySelector<HTMLElement>("[data-carte-question]");
    if (!bandeau && carte && window.innerWidth < 640) {
      carte.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, 80);
}
function forceScrollTopOnArrival() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "auto",
  });

  window.requestAnimationFrame(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  });

  window.setTimeout(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, 120);
}
  /* Une micro ou une notion masquée (hors programme, hors France) n'est plus
     proposée ; mais si l'ADRESSE la nomme, elle reste : un ancien lien ne casse pas. */
  const garderDepuisUrl = useMemo(
    () => garderDepuisAdresse(searchParams),
    [searchParams]
  );
  const notionOptions = useMemo(
    () => getNotionOptions(classe, matiere, { garder: garderDepuisUrl }),
    [classe, matiere, garderDepuisUrl]
  );
  const notionMicroMap = useMemo(
    () => getNotionMicroMap(classe, matiere, { garder: garderDepuisUrl }),
    [classe, matiere, garderDepuisUrl]
  );

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [pair, setPair] = useState<TutorQuestionPair | null>(null);
  const [mode, setMode] = useState<TutorMode>("evaluation");
  const [recommendedStar, setRecommendedStar] = useState<StarLevel>(2);

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] =
    useState<TutorQuestionOption | null>(null);
  /* ⭐ 05/12/2026 — LE MUR ARRIVE AVANT LA 11e RÉPONSE, PLUS APRÈS. Il ne
     s'ouvrait qu'au moment de valider : le visiteur tapait sa réponse, puis
     la perdait. Il s'ouvre maintenant dès que la question suivante s'affiche,
     une fois les questions offertes du jour utilisées. Le contrôle à la
     validation reste (croix fermée, puis nouvelle réponse). */
  useEffect(() => {
    if (currentQuestion && limite && questionsOffertesEpuisees(compteCompte)) setMurOffert(true);
  }, [currentQuestion, limite, compteCompte]);

  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  /* ⭐⭐ 27/11/2026 — L'ÉCHEC DU DÉMARRAGE A SON PROPRE ÉTAT, ET IL EST VISIBLE.
     `feedback` ne pouvait pas faire ce travail : en vue simple (celle des
     petites classes, et le défaut), il n'est rendu QUE dans la branche
     « une question est à l'écran ». Quand `POST /api/coach/start` échouait,
     `currentQuestion` restait null : le message partait dans une branche
     jamais montée, et l'élève voyait un bouton « Commencer » qui ne faisait
     rien. Un démarrage raté doit DIRE quelque chose, même quand il n'y a
     aucune question à afficher. */
  const [erreurDemarrage, setErreurDemarrage] = useState<string | null>(null);
  /* ⭐ 14/11 : la réaction du dessin, liée à la question à laquelle on a répondu
     (elle s'éteint d'elle-même dès que la question change). */
  const [reactionDessin, setReactionDessin] = useState<{
    questionId: string;
    type: TypeReaction;
  } | null>(null);
  const [explanationText, setExplanationText] = useState("");
  const [wrongAnswerPanelOpen, setWrongAnswerPanelOpen] = useState(false);
  const [lastSubmittedAnswer, setLastSubmittedAnswer] = useState("");

  const [pendingNextPair, setPendingNextPair] = useState<TutorQuestionPair | null>(
    null
  );
  /* En vue simple, la question suivante est choisie par le serveur AU MOMENT DE
     LA CORRECTION. On la met de côté avec la paire, le temps que l'élève lise
     l'explication. */
  const [pendingNextChosenOptionId, setPendingNextChosenOptionId] = useState<
    string | null
  >(null);
  const [pendingNextMode, setPendingNextMode] = useState<TutorMode | null>(null);
  const [pendingNextRecommendedStar, setPendingNextRecommendedStar] =
    useState<StarLevel | null>(null);
  const [pendingNextVisibleProgress, setPendingNextVisibleProgress] =
    useState<VisibleProgress | null>(null);

  const [sessionResults, setSessionResults] = useState<boolean[]>([]);

  /* ⭐ NIVEAU GARDÉ (25/11/2026) — après chaque réponse, le niveau où l'élève
     en est sur la série en cours. Pas au démarrage (rien n'a été joué) : on
     n'écrase pas le niveau d'hier par celui de départ. */
  const microNiveau = pair?.microId;
  useEffect(() => {
    if (!microNiveau || sessionResults.length === 0) return;
    retenirNiveau(classe, matiere, microNiveau, recommendedStar);
  }, [classe, matiere, microNiveau, recommendedStar, sessionResults.length]);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [possiblePoints, setPossiblePoints] = useState(0);
  const [lastResult, setLastResult] = useState<{
    ok?: boolean;
    microId?: string;
    points?: number;
  }>({});

  const [microStatuses, setMicroStatuses] = useState<
    Record<string, MicroStatus>
  >({});
  const [microScores, setMicroScores] = useState<Record<string, MicroScore>>({});
  const [activeMicroId, setActiveMicroId] = useState<string | null>(null);

  // Prérequis signalés « à réviser » par la remédiation pendant la séance
  // (dédupliqués par micro, le plus récent en tête). Sauvés dans details.
  const [aReviserList, setAReviserList] = useState<RevisionFocus[]>([]);

  // Statut de remédiation EN COURS (bandeau persistant). null = pas en remédiation.
  const [remediationState, setRemediationState] = useState<{
    prereqLabel: string;
    targetLabel: string;
  } | null>(null);

  // ACCESSIBILITÉ — lecture auto à voix haute (pensé pour les élèves déficients
  // visuels). Préférence mémorisée dans localStorage.
  /* ⭐ 08/10/2026 — LE COACH EST « ÉCRIT ET ORAL ». Frédéric : « dans mes 6e,
     trois ou quatre élèves ont de gros problèmes pour lire […] des enfants qui
     ne savent pas lire peuvent quand même faire le coach de maths », puis le
     nom : « Coach sonore ». La lecture auto, pensée pour les malvoyants,
     devient le Coach sonore. `?sonore=1` dans l'adresse l'allume (et le
     retient) : le lien qu'un prof donne à l'élève qui lit mal ouvre
     directement en sonore. `?sonore=0` l'éteint. */
  /* ⭐ 28/11/2026 — SON ALLUMÉ PAR DÉFAUT DU CP AU CE2. Frédéric, après le
     test avec un enfant de 6 ans (27/11) : les petits lisent encore mal, le
     coach doit parler tout de suite. Ordre de priorité :
       1. `?sonore=1` / `?sonore=0` dans l'adresse (retenu, comme avant) ;
       2. le choix de l'élève (bouton), mémorisé dans localStorage ;
       3. à défaut, le défaut de la classe : allumé en CP, CE1, CE2, coupé
          ailleurs.
     ⛔ Le défaut n'est JAMAIS écrit dans localStorage : sinon un CE2 qui passe
     sur une notion de CM1 (ou un frère au CM1 sur le même ordinateur)
     hériterait d'un son qu'il n'a pas demandé. Seuls l'adresse et le bouton
     écrivent. `choixSonore` = null tant que personne n'a choisi. */
  const [choixSonore, setChoixSonore] = useState<"1" | "0" | null>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const oral = new URLSearchParams(window.location.search).get("sonore");
      if (oral === "1" || oral === "0") {
        window.localStorage.setItem("tutorv4-auto-read", oral);
      }
      const garde = window.localStorage.getItem("tutorv4-auto-read");
      if (garde === "1" || garde === "0") setChoixSonore(garde);
    } catch {
      /* localStorage indisponible : on garde le défaut de la classe. */
    }
  }, []);
  const sonoreParDefaut = CYCLE_2_COACH.has(classe);
  const autoRead =
    urlInitDone && (choixSonore === null ? sonoreParDefaut : choixSonore === "1");
  function toggleAutoRead() {
    const next = !autoRead;
    try {
      window.localStorage.setItem("tutorv4-auto-read", next ? "1" : "0");
    } catch {
      /* ignore : le choix vaut pour cette page. */
    }
    setChoixSonore(next ? "1" : "0");
    if (!next) {
      lecturEnAttenteRef.current = "";
      stopSpeak();
    }
  }

  /* ⛔ AUTOPLAY. Chrome refuse `speechSynthesis.speak()` tant que la page n'a
     reçu aucun geste (clic, touche) : un CP qui ouvre le coach depuis un lien
     ou un favori n'entendrait pas la première question, et rien ne le dirait.
     Sans geste encore, on garde le texte et on le lit au PREMIER geste, une
     seule fois. Si une nouvelle lecture part entre-temps, elle remplace celle
     en attente (pas de double lecture). */
  const lecturEnAttenteRef = useRef("");
  const lecturEnAttenteLangRef = useRef<SpeechLang>("fr");
  function lireOuAttendre(texte: string, lang: SpeechLang = "fr") {
    const activation = (navigator as Navigator & {
      userActivation?: { hasBeenActive: boolean };
    }).userActivation;
    if (activation && !activation.hasBeenActive) {
      lecturEnAttenteRef.current = texte;
      lecturEnAttenteLangRef.current = lang;
      return;
    }
    lecturEnAttenteRef.current = "";
    speakText(texte, lang);
  }
  useEffect(() => {
    if (!autoRead) return;
    function auPremierGeste() {
      const texte = lecturEnAttenteRef.current;
      lecturEnAttenteRef.current = "";
      if (texte) speakText(texte, lecturEnAttenteLangRef.current);
    }
    const opts = { once: true, capture: true } as const;
    window.addEventListener("pointerdown", auPremierGeste, opts);
    window.addEventListener("keydown", auPremierGeste, opts);
    return () => {
      window.removeEventListener("pointerdown", auPremierGeste, opts);
      window.removeEventListener("keydown", auPremierGeste, opts);
    };
  }, [autoRead]);

  // Langue de lecture : anglais/espagnol → voix cible, le reste → français.
  const speechLang = speechLangForMatiere(matiere);

  // Lit automatiquement la question + les choix dès qu'elle apparaît
  // (sauf sur l'écran de correction).
  // À l'oral, l'élève qui ne lit pas n'a que la voix pour savoir s'il a
  // réussi : le verdict de la réponse précédente précède la question suivante.
  const verdictOralRef = useRef("");
  useEffect(() => {
    if (!autoRead || wrongAnswerPanelOpen || !currentQuestion) return;
    const verdict = verdictOralRef.current;
    verdictOralRef.current = "";
    lireOuAttendre(
      verdict + buildReadableQuestion(currentQuestion, speechLang),
      speechLang,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRead, currentQuestion?.id, wrongAnswerPanelOpen]);

  // Lit automatiquement la correction quand l'écran « mauvaise réponse » s'ouvre.
  useEffect(() => {
    if (!autoRead || !wrongAnswerPanelOpen || !currentQuestion) return;
    const expected = reponseAffichee(currentQuestion.expected ?? []);
    const { brief } = extractConclusion(explanationText);
    // Lu par la voix française : les formules passent en mots.
    lireOuAttendre(textePourLaVoix(`Pas tout à fait. La bonne réponse était : ${expected}. ${brief}`));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRead, wrongAnswerPanelOpen]);

  const [visibleProgress, setVisibleProgress] = useState<VisibleProgress>({
    unlockedStars: [],
    lastUnlockedStar: undefined,
    encouragement: "Bienvenue. On avance étape par étape.",
    streak: 0,
    sessionStep: 0,
  });

  const [busy, setBusy] = useState(false);
  const [sessionStartedAt, setSessionStartedAt] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  /* ⭐⭐ 16/12/2026 — le grand « Bravo ! » vert d'une réponse juste (BravoCoach.tsx). */
  const [bravo, setBravo] = useState<Bravo | null>(null);

  const [successBanner, setSuccessBanner] = useState<{
    open: boolean;
    title: string;
    message?: string;
  }>({
    open: false,
    title: "",
    message: "",
  });

  function isValidNotionId(value: string, currentClasse: Classe): boolean {
    return getNotionOptions(currentClasse, matiere, { garder: garderDepuisUrl }).includes(value);
  }

useEffect(() => {
  if (hasInitializedFromUrl.current) return;

  /* Combinaison que le coach ne sert pas : on ne choisit NI classe NI notion
     de remplacement. La page affiche le refus ; sans ce retour, les effets
     d'en dessous repartaient sur le catalogue d'une autre classe. */
  if (!demande.ok) {
    hasInitializedFromUrl.current = true;
    setUrlInitDone(true);
    return;
  }

  const urlClasse = demande.classe;
  const urlMatiere = demande.matiere;
  const urlNotion = searchParams.get("notion");
  const urlMicroId = searchParams.get("microId");
  const urlDisplayMode = normalizeDisplayMode(searchParams.get("display"));
  const urlMicros = (searchParams.get("micros") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  const options = getNotionOptions(urlClasse, urlMatiere, {
    garder: garderDepuisAdresse(searchParams),
  });
  const initialNotion =
    urlNotion && options.includes(urlNotion) ? urlNotion : options[0] ?? "";

  initialUrlClasseRef.current = urlClasse;
  initialUrlNotionRef.current = urlNotion;

  setClasse(urlClasse);
  setMatiere(urlMatiere);
  setNotion(initialNotion);
  setDisplayMode(urlDisplayMode ?? defaultDisplayModeForClasse(urlClasse));

  initialMicroIdRef.current = urlMicroId;
  initialMicrosRef.current = urlMicros.length ? urlMicros : null;
  setMicrosChoisis(initialMicrosRef.current);
  hasInitializedFromUrl.current = true;
  setUrlInitDone(true);
}, [searchParams, demande]);

useEffect(() => {
  if (!urlInitDone) return;
  if (hasForcedTopScrollRef.current) return;

  hasForcedTopScrollRef.current = true;
  forceScrollTopOnArrival();
}, [urlInitDone]);


useEffect(() => {
  if (!urlInitDone) return;
  if (!notionOptions.length) return;

  const initialUrlNotion = initialUrlNotionRef.current;
  const shouldPreserveInitialUrlNotion =
    initialUrlClasseRef.current === classe &&
    initialUrlNotion !== null &&
    notionOptions.includes(initialUrlNotion) &&
    !hasPreservedInitialUrlNotionRef.current;

  if (shouldPreserveInitialUrlNotion) {
    if (notion !== initialUrlNotion) {
      setNotion(initialUrlNotion);
      return;
    }

    hasPreservedInitialUrlNotionRef.current = true;
  }

  if (!notion || !notionOptions.includes(notion)) {
    setNotion(notionOptions[0]);
  }
}, [classe, urlInitDone, notion, notionOptions]);

useEffect(() => {
  if (!urlInitDone) return;
  if (hasStartedFromUrl.current) return;
  if (!notion) return;
  /* L'adresse ne suit pas le changement de notion : rechargée, la page rouvre
     la 1re notion. Si l'adresse n'impose ni notion ni micro, on revient à la
     notion de la séance gardée (même classe, même matière). */
  const prefixeReprise = `${classe}|${matiere}|`;
  const notionReprise = repriseRef.current?.cle.startsWith(prefixeReprise)
    ? repriseRef.current.cle.slice(prefixeReprise.length)
    : null;
  if (
    notionReprise &&
    notionReprise !== notion &&
    notionOptions.includes(notionReprise) &&
    !initialUrlNotionRef.current &&
    !initialMicroIdRef.current &&
    !initialMicrosRef.current
  ) {
    setNotion(notionReprise);
    return;
  }
  // Une séance en cours sur cette notion (page rechargée) repart seule.
  const repriseIci =
    repriseRef.current?.cle === cleSeanceEnCours(classe, matiere, notion);
  if (!initialMicroIdRef.current && !initialMicrosRef.current && !repriseIci) return;

  hasStartedFromUrl.current = true;
  void startSession(initialMicroIdRef.current ?? undefined);
}, [urlInitDone, notion]);

  useEffect(() => {
    if (!sessionStartedAt) {
      setElapsedSeconds(0);
      return;
    }

    const interval = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - sessionStartedAt) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [sessionStartedAt]);

  /* ⚠️ 1 200 ms NE SUFFISAIT PAS, ET LE DÉFILEMENT EN MANGEAIT LA MOITIÉ
     (09/09/2026). Le bandeau s'ouvre au moment où la page remonte vers le
     haut : un défilement fluide dure à lui seul 300 à 500 ms, et il ne restait
     qu'un demi-battement de cœur pour lire « Mission réussie ». 2 600 ms, soit
     à peu près le temps de lire la phrase à voix haute. */
  useEffect(() => {
    if (!successBanner.open) return;

    const timeout = window.setTimeout(() => {
      closeSuccessBanner();
    }, 2600);

    return () => window.clearTimeout(timeout);
  }, [successBanner.open]);

  /**
   * ⭐ AU TÉLÉPHONE, LE MODE SIMPLE PASSE OUTRE L'ADRESSE (09/09/2026).
   *
   * Frédéric : « je pense qu'avec téléphone on pourrait mettre le mode simple
   * par défaut sur toutes les classes », puis « le téléphone passe outre ce
   * paramètre ». Le lien du coach écrit TOUJOURS `display=` d'après la classe
   * (`displayParamForClasse`) : sans cette bascule, une 5e sur son téléphone
   * reçoit le mode complet, c'est-à-dire un tableau de bord, deux énoncés au
   * choix, et du défilement avant de travailler — alors que sa colonne de
   * micro-compétences est de toute façon masquée sous `lg`. Le mode simple pose
   * la question, en grand.
   *
   * ⛔ MAIS LE CHOIX DE L'ÉLÈVE GAGNE. S'il appuie sur « Mode complet », on le
   * retient : sans ça on le lui reprendrait à chaque notion, et le bouton
   * n'aurait aucun effet durable.
   *
   * ⚠️ 768 px, et le script des aperçus photographie à 800 (`LARGEUR` dans
   * scripts/capturer-apercus-coach.ts) : les 768 captures ne sont pas
   * concernées, et la vue reste celle que `display=` demande.
   */
  useEffect(() => {
    if (!urlInitDone) return;
    if (aBasculeModeRef.current) return;

    aBasculeModeRef.current = true;

    try {
      if (localStorage.getItem("tutorv4-mode-choisi")) return;
    } catch {
      /* localStorage indisponible : on applique quand même la règle. */
    }

    if (window.matchMedia("(max-width: 767px)").matches) {
      setDisplayMode("simple");
    }
  }, [urlInitDone]);

  // L'« affichage classe » est une préférence du prof : on la garde d'une
  // notion à l'autre (et après rechargement) pour ne pas la réactiver sans
  // cesse en classe. Lecture après montage pour éviter un écart d'hydratation.
  useEffect(() => {
    try {
      if (localStorage.getItem("tutorv4-class-board") === "1") {
        setClassBoard(true);
      }
    } catch {
      /* localStorage indisponible : on reste sur l'affichage normal. */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("tutorv4-class-board", classBoard ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [classBoard]);

  // Flèches ← → pour enchaîner les notions (télécommande de présentation),
  // dans les deux modes (simple et complet), sauf focus dans un champ.
  useEffect(() => {
    function onKey(event: WindowEventMap["keydown"]) {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        shiftNotion(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        shiftNotion(-1);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayMode, notion, notionOptions, busy]);

  const bonnesReponses = sessionResults.filter(Boolean).length;
  const nbTentatives = sessionResults.length;

  /* La fiche de cours de la notion travaillée, ou null. Même appel que le
     coach, donc mêmes alias (Pythagore s'écrit en 4e et se révise en 3e) : la
     classe d'origine est annoncée, sinon l'élève croit à une erreur. */
  const ficheHref = notion ? ficheHrefPourCoach(matiere, classe, notion) : null;
  const ficheAutreClasse = notion ? ficheClasseSource(matiere, classe, notion) : null;

  // Bonnes réponses / questions, voir scoreOn20.
  const scoreSeanceSur20 =
    nbTentatives > 0 ? scoreOn20(bonnesReponses, nbTentatives) : "0";

  // Tailles agrandies en mode « affichage classe » (sinon valeurs normales).
  const boardQuestionClass = classBoard
    ? "text-2xl leading-relaxed sm:text-3xl"
    : "text-base";
  const boardChoiceClass = classBoard
    ? "py-5 text-xl sm:text-2xl"
    : "py-4 text-base";
  const boardInputClass = classBoard ? "text-xl sm:text-2xl" : "text-base";

  const notionMicros = useMemo(() => {
    if (!notion) return [];
    return notionMicroMap[notion] ?? [];
  }, [notion, notionMicroMap]);

  /* Lu par `startSession`, qui peut partir dans le même clic que la case
     cochée : l'état React, lui, n'est pas encore à jour. */
  const microsChoisisRef = useRef<string[] | null>(null);
  microsChoisisRef.current = microsChoisis;

  function microEstChoisie(microId: string) {
    return !microsChoisis || microsChoisis.includes(microId);
  }

  function basculerMicroChoisie(microId: string) {
    const base = microsChoisis ?? notionMicros;
    const suivant = base.includes(microId)
      ? base.filter((id) => id !== microId)
      : notionMicros.filter((id) => id === microId || base.includes(id));
    // Au moins une micro ; toutes cochées = toute la notion.
    if (suivant.length === 0) return;
    setMicrosChoisis(suivant.length === notionMicros.length ? null : suivant);
  }

  function toutesLesMicros(coche: boolean) {
    setMicrosChoisis(coche ? null : notionMicros.slice(0, 1));
  }

  /* L'adresse de la séance : classe, notion, micros cochées, vue. */
  function adresseAvecMicros(vue: TutorDisplayMode) {
    const params = new URLSearchParams();
    params.set("matiere", matiere);
    params.set("classe", classe);
    if (notion) params.set("notion", notion);
    if (microsChoisis) params.set("micros", microsChoisis.join(","));
    params.set("display", vue);
    return `${window.location.pathname}?${params.toString()}`;
  }

  /* Relance la mission sur les micros cochées et met l'adresse à jour : un
     rechargement, ou le lien copié, retombe sur les mêmes micros. */
  function lancerAvecMicrosChoisies() {
    router.replace(adresseAvecMicros(displayMode), { scroll: false });
    void startSession(
      activeMicroId && microEstChoisie(activeMicroId) ? activeMicroId : undefined
    );
  }

  async function copierLienEleves() {
    const lien = `${window.location.origin}${adresseAvecMicros("simple")}`;
    try {
      await navigator.clipboard.writeText(lien);
      setLienCopie(true);
      window.setTimeout(() => setLienCopie(false), 2000);
    } catch {
      window.prompt("Lien à donner aux élèves :", lien);
    }
  }

useEffect(() => {
  if (displayMode !== "simple") return;
  if (!sessionId || !pair || currentQuestion || busy || wrongAnswerPanelOpen) return;
  if (autoActivatedPairRef.current === pair.pairId) return;

  autoActivatedPairRef.current = pair.pairId;
  /* Une erreur réseau ne reste plus muette (promesse rejetée sans personne pour
     l'attraper) : on le dit, et la paire pourra être redemandée. */
  activateQuestion(sessionId, selectSimpleOption(pair)).catch((error) => {
    autoActivatedPairRef.current = null;
    setFeedback(
      error instanceof Error ? error.message : "Erreur pendant le choix de la question."
    );
  });
}, [displayMode, sessionId, pair, currentQuestion, busy, wrongAnswerPanelOpen]);

  function resetMicroStatusesForNotion(notionId: string) {
    const micros = notionMicroMap[notionId] ?? [];
    const initial: Record<string, MicroStatus> = {};
    micros.forEach((microId) => {
      initial[microId] = "idle";
    });
    setMicroStatuses(initial);
    setAReviserList([]);
    setRemediationState(null);
  }

  function initMicroScoresForNotion(notionId: string) {
    const micros = notionMicroMap[notionId] ?? [];
    const initial: Record<string, MicroScore> = {};
    micros.forEach((microId) => {
      initial[microId] = {
        attempts: 0,
        success: 0,
        earnedPoints: 0,
        possiblePoints: 0,
      };
    });
    setMicroScores(initial);
  }

  function randomSuccessTitle() {
    const items = ["Super !", "Magnifique !", "OK !"];
    return items[Math.floor(Math.random() * items.length)];
  }

  /* Changer de vue à la main, c'est une décision : on la retient, et elle tient
     tête à la bascule automatique du téléphone. */
  function choisirMode(mode: TutorDisplayMode) {
    setDisplayMode(mode);

    try {
      localStorage.setItem("tutorv4-mode-choisi", mode);
    } catch {
      /* localStorage indisponible : le choix vaut pour cette page seulement. */
    }
  }

  function openSuccessBanner(message?: string) {
    setSuccessBanner({
      open: true,
      title: randomSuccessTitle(),
      message,
    });
  }

  function closeSuccessBanner() {
    setSuccessBanner({
      open: false,
      title: "",
      message: "",
    });
  }

  function resetWrongAnswerFlow() {
    setFeedback("");
    setExplanationText("");
    setWrongAnswerPanelOpen(false);
    setLastSubmittedAnswer("");
    setPendingNextPair(null);
    setPendingNextChosenOptionId(null);
    setPendingNextMode(null);
    setPendingNextRecommendedStar(null);
    setPendingNextVisibleProgress(null);
  }

function continueAfterExplanation() {
  if (
    !pendingNextPair ||
    !pendingNextMode ||
    !pendingNextRecommendedStar ||
    !pendingNextVisibleProgress
  ) {
    return;
  }

  setPair(pendingNextPair);
  setMode(pendingNextMode);
  setRecommendedStar(pendingNextRecommendedStar);
  setVisibleProgress(pendingNextVisibleProgress);
  setActiveMicroId(pendingNextPair.microId);

  setMicroStatuses((prev) => ({
    ...prev,
    [pendingNextPair.microId]:
      prev[pendingNextPair.microId] === "success" ? "success" : "current",
  }));

  setSelectedOptionId(null);
  setCurrentQuestion(null);
  setAnswer("");
  resetWrongAnswerFlow();

  /* Le serveur avait déjà choisi la question suivante au moment de corriger
     (vue simple) : l'élève sort de l'explication directement sur l'énoncé,
     sans l'aller-retour d'activation. */
  activerQuestionServie(pendingNextPair, pendingNextChosenOptionId ?? undefined);

  scrollToQuestions();
}

  /* Poser la question à l'écran, une fois qu'on sait laquelle. Séparé de
     l'appel réseau parce que le serveur peut l'avoir DÉJÀ choisie : en vue
     simple, `start` renvoie `chosenOptionId` et il n'y a plus rien à demander
     (voir lib/tutor-v4/tutorEngineV4.ts). */
  function appliquerQuestionActive(option: TutorQuestionOption) {
    setSelectedOptionId(option.id);
    setCurrentQuestion(option);
    /* La question est SERVIE : on la retient ici, et pas à la réponse — une
       question vue puis abandonnée a quand même été vue. */
    retenirQuestionVue(classe, matiere, option.id);
    setAnswer("");
    resetWrongAnswerFlow();
    closeSuccessBanner();
    setActiveMicroId(option.microId);

    setMicroStatuses((prev) => ({
      ...prev,
      [option.microId]:
        prev[option.microId] === "success" ? "success" : "current",
    }));
  }

  /* La question suivante quand le serveur l'a déjà choisie (vue simple) : on la
     pose sans repasser par `/choose`. `autoActivatedPairRef` est marqué pour
     que l'effet d'activation automatique ne redemande pas ce qui est à
     l'écran. Rend `true` quand il y avait bien une question à poser. */
  function activerQuestionServie(
    pairServie: TutorQuestionPair,
    chosenOptionId?: string
  ): boolean {
    if (!chosenOptionId) return false;

    const option = [pairServie.optionA, pairServie.optionB].find(
      (candidate) => candidate.id === chosenOptionId
    );

    if (!option) return false;

    autoActivatedPairRef.current = pairServie.pairId;
    appliquerQuestionActive(option);
    return true;
  }

  async function activateQuestion(
    currentSessionId: string,
    option: TutorQuestionOption
  ) {
    const res = await fetch("/api/coach/choose", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: currentSessionId, optionId: option.id }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data?.error ?? "Erreur pendant l’activation de la question.");
    }

    appliquerQuestionActive(option);
  }

  async function startSession(
    targetMicroId?: string,
    notionOverride?: string,
    /** ⭐ 01/12/2026 — « Recommencer à zéro » (Entraînement) : on repart de ★1,
     *  sans le niveau gardé d'une séance à l'autre. */
    depuisZero = false,
  ) {
    // notionOverride permet de démarrer immédiatement sur une autre notion
    // sans attendre la mise à jour d'état (changement de notion par le prof).
    const activeNotion = notionOverride ?? notion;
    if (!activeNotion) return;
    if (limite && questionsOffertesEpuisees(compteCompte)) {
      setMurOffert(true);
      return;
    }
    // Les micros cochées appartiennent à LEUR notion : ailleurs, toute la notion.
    const microsSeance =
      activeNotion === notion ? microsChoisisRef.current ?? undefined : undefined;

    // Séance gardée dans l'onglet pour CETTE notion, de moins de 30 min : on la
    // reprend (mêmes compteurs, même seance_id). Sinon elle est oubliée.
    const gardee = repriseRef.current;
    repriseRef.current = null;
    const reprendre =
      gardee &&
      gardee.cle === cleSeanceEnCours(classe, matiere, activeNotion) &&
      Date.now() - gardee.at < DUREE_SEANCE_A_REPRENDRE_MS
        ? gardee
        : null;
    if (!reprendre) effacerSeanceEnCours();
    const microCible = targetMicroId ?? reprendre?.microId ?? undefined;

    try {
      // La séance qui se termine part avant d'être remise à zéro.
      enregistrerEnSilenceRef.current();
      seanceIdRef.current = reprendre ? reprendre.seanceId : nouvelIdSeance();
      chronoRef.current.garde = reprendre ? reprendre.elapsed : 0;
      // Reprise : 0 aussi. Le dernier envoi a pu se perdre au rechargement ;
      // la sortie suivante renvoie le cumul (même seance_id, même ligne).
      dernierEnregistreRef.current = 0;
      setEtatAuto(null);
      setBusy(true);
      setErreurDemarrage(null);
      setAnswer("");
      setSessionResults([]);
      setEarnedPoints(0);
      setPossiblePoints(0);
      setSelectedOptionId(null);
      setCurrentQuestion(null);
      setPair(null);
      setLastResult({});
      setSessionStartedAt(null);
      setElapsedSeconds(0);
      closeSuccessBanner();
      resetWrongAnswerFlow();
      resetMicroStatusesForNotion(activeNotion);
      initMicroScoresForNotion(activeNotion);
      setActiveMicroId(microCible ?? null);
      if (reprendre) {
        setSessionResults(reprendre.results);
        setEarnedPoints(reprendre.earnedPoints);
        setPossiblePoints(reprendre.possiblePoints);
        setMicroScores((prev) => ({ ...prev, ...reprendre.microScores }));
        // « current » est redonné plus bas à la série servie.
        setMicroStatuses((prev) => {
          const suite = { ...prev };
          Object.entries(reprendre.microStatuses ?? {}).forEach(([id, statut]) => {
            if (statut !== "current") suite[id] = statut;
          });
          return suite;
        });
        setAReviserList(reprendre.aReviser ?? []);
        setEntrainement(!!reprendre.entrainement);
      }

      const res = await fetch("/api/coach/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classe,
          matiere,
          notion: activeNotion,
          microId: microCible,
          micros: microsSeance,
          displayMode,
          /* Ce que cet élève a déjà vu, gardé d'une séance à l'autre : sans
             cela le coach lui reposerait les questions d'hier. */
          seenQuestionIds: lireQuestionsVues(classe, matiere),
          /* Le dernier niveau atteint par série (25/11/2026) : on repart de là. */
          niveauxParMicro: depuisZero ? {} : lireNiveauxGardes(classe, matiere),
        }),
      });

      /* Un 500 d'un proxy, une page d'erreur HTML, une coupure réseau : la
         réponse n'est pas toujours du JSON. Sans ce garde, `res.json()`
         jetait, et le `catch` d'en dessous affichait « Unexpected token < »
         à un élève de CP. */
      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setErreurDemarrage(
          typeof data?.error === "string"
            ? data.error
            : "Le coach n’a pas réussi à préparer la question. Réessaie dans un instant.",
        );
        return;
      }

      const typed = data as StartResponse;

      setSessionId(typed.sessionId);
      setRemediationState(null);
      setPair(typed.pair);
      setMode(typed.mode);
      setRecommendedStar(typed.recommendedStar);
      setVisibleProgress(typed.visibleProgress);
      // Reprise : le chrono continue là où il en était.
      setSessionStartedAt(Date.now() - (reprendre ? reprendre.elapsed * 1000 : 0));
      setNotion(typed.pair.notionId);
      setActiveMicroId(typed.pair.microId);

      setMicroStatuses((prev) => ({
        ...prev,
        [typed.pair.microId]: "current",
      }));

      /* ⭐ EN VUE SIMPLE, LA QUESTION ARRIVE AVEC LA PAIRE (09/09/2026).
         Le serveur a fait le choix — il n'y a plus de second appel à attendre.
         `autoActivatedPairRef` est marqué ici pour que l'effet d'activation
         automatique ne redemande pas ce qui est déjà à l'écran. */
      activerQuestionServie(typed.pair, typed.chosenOptionId);
    } catch (error) {
      /* Le détail technique part dans la console, pas sous les yeux de
         l'élève : il lit une phrase qui lui dit quoi faire. */
      console.error("Démarrage du coach impossible :", error);
      setErreurDemarrage(
        "Le coach n’a pas réussi à démarrer. Vérifie ta connexion, puis réessaie.",
      );
    } finally {
      setBusy(false);
    }
  }

  // Change de notion ET démarre directement une mission : pour un prof qui
  // passe d'une notion à l'autre en classe, plus besoin de recliquer « Démarrer ».
  function goToNotion(notionId: string) {
    if (!notionId) return;
    // Reclic sur la notion déjà en cours : on ne relance pas inutilement.
    if (notionId === notion && pair) return;
    setNotion(notionId);
    setMicrosChoisis(null);
    microsChoisisRef.current = null;
    setExpandedMicroId(null);
    void startSession(undefined, notionId);
  }

  // ⭐ LE RETOUR AU COACH RAMÈNE LA CLASSE (18/08/2026, signalé par Frédéric).
  //
  // Le bouton renvoyait vers `/coach-ia/<matiere>` tout court. Le coach, lui,
  // lit la classe dans `?classe=`, puis dans le compte de l'élève connecté,
  // puis retombe sur son repli — la 6e en maths, le CP en français. Un
  // professeur qui n'est pas connecté en tant qu'élève partait donc de sa
  // classe, entrait dans le tutor (qui la recevait bien), et revenait en 6e :
  // toute sa navigation était à refaire à chaque aller-retour.
  //
  // ⛔ LA CLASSE, ET RIEN D'AUTRE. On a d'abord renvoyé `?notion=` aussi, pour
  // revenir devant la notion qu'on travaillait. Mauvaise idée : côté coach ce
  // paramètre ne sélectionne pas une notion, il PRÉ-REMPLIT LA BARRE DE
  // RECHERCHE (usage venu de l'évaluation blanche, où il vaut « 2.3 »). On y
  // écrivait donc un identifiant technique — `fractions_rationnelles` — que le
  // filtre compare aux libellés affichés : il ne matche rien, et la liste des
  // notions revenait VIDE. Frédéric, 18/08 : « laisse le champ vide au retour ».
  //
  // ⭐ 26/11/2026 — ET LE MARQUEUR DE L'ACCUEIL. Arrivé de l'accueil
  // (`from=accueil`, transmis par le GO du coach), l'élève retrouve au retour
  // le coach SANS la colonne des classes, comme à l'aller. Lu une seule fois à
  // l'arrivée : changer de notion réécrit l'adresse du tutor.
  const [depuisAccueil] = useState(() => searchParams.get("from") === "accueil");
  function retourCoach() {
    router.push(
      `/coach-ia/${matiere}?classe=${encodeURIComponent(classe)}${depuisAccueil ? "&from=accueil" : ""}`,
    );
  }

  // Notion précédente / suivante (rebouclage), pour enchaîner au clic ou au clavier.
  function shiftNotion(delta: number) {
    if (busy || !notionOptions.length) return;
    const index = notionOptions.indexOf(notion);
    const base = index === -1 ? 0 : index;
    const nextIndex =
      (base + delta + notionOptions.length) % notionOptions.length;
    goToNotion(notionOptions[nextIndex]);
  }

  async function jumpToMicro(microId: string) {
    if (!sessionId) {
      await startSession(microId);
      return;
    }

    try {
      setBusy(true);
      resetWrongAnswerFlow();
      closeSuccessBanner();
      setSelectedOptionId(null);
      setCurrentQuestion(null);
      setAnswer("");

      const res = await fetch("/api/coach/jump", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, microId }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFeedback(
          data?.error ?? "Erreur pendant le changement de micro-compétence."
        );
        return;
      }

      const typed = data as JumpResponse;

      setPair(typed.pair);
      setMode(typed.mode);
      setRecommendedStar(typed.recommendedStar);
      setVisibleProgress(typed.visibleProgress);
      setActiveMicroId(typed.pair.microId);

      setMicroStatuses((prev) => ({
        ...prev,
        [typed.pair.microId]:
          prev[typed.pair.microId] === "success" ? "success" : "current",
      }));
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "Erreur pendant le changement de micro-compétence."
      );
    } finally {
      setBusy(false);
    }
  }

  async function chooseOption(option: TutorQuestionOption) {
    if (!sessionId) {
      setFeedback("Aucune session active.");
      return;
    }

    try {
      setBusy(true);
      await activateQuestion(sessionId, option);
      setFeedback("");
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "Erreur pendant le choix de la question."
      );
    } finally {
      setBusy(false);
    }
  }

  async function submitAnswer(submittedAnswer?: string) {
    if (submitInFlightRef.current) {
      return;
    }

    if (!sessionId) {
      setFeedback("Aucune session active.");
      return;
    }

    if (!currentQuestion) {
      setFeedback("Choisis d’abord une question.");
      return;
    }

    if (wrongAnswerPanelOpen) {
      return;
    }

    if (limite && questionsOffertesEpuisees(compteCompte)) {
      setMurOffert(true);
      return;
    }

    const finalAnswer = (submittedAnswer ?? answer).trim();

    if (!finalAnswer) {
      setFeedback("Entre une réponse ou clique sur un choix.");
      return;
    }

    submitInFlightRef.current = true;

    try {
      setBusy(true);

      const currentMicro = currentQuestion.microId;
      const currentMicroLabel = microLabel(currentMicro, classe, matiere);
      const pointsForQuestion = starPoints(currentQuestion.meta.starLevel);
      const currentExplanation = currentQuestion.explanation?.trim();
      const hasExplanation =
        typeof currentExplanation === "string" &&
        currentExplanation.length > 0;

      const res = await fetch("/api/coach/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, answer: finalAnswer }),
      });

      const data = await res.json();

      if (!res.ok) {
        const message = String(data?.error ?? "");

        // Le serveur a perdu le choix courant (course/persistance de session).
        // Plutôt que d'afficher une erreur bloquante, on relance la mission :
        // on réactive la question affichée si possible, sinon on redémarre.
        if (message.includes("Aucune question choisie")) {
          try {
            await activateQuestion(sessionId, currentQuestion);
            setFeedback("");
          } catch {
            await startSession(activeMicroId ?? undefined);
          }
          return;
        }

        /* ⭐ 24/11/2026 — Séance perdue côté serveur : le serveur répond
           404 « Session introuvable » (on passe ici, pas dans le catch).
           On relance une séance sur la même micro. */
        if (/Session introuvable/i.test(message)) {
          setSelectedOptionId(null);
          setAnswer("");
          // Les compteurs continuent : on reprend la séance gardée dans l'onglet.
          repriseRef.current = lireSeanceEnCours();
          await startSession(activeMicroId ?? undefined);
          setFeedback("Le coach a fait une pause. On repart avec une nouvelle question !");
          return;
        }

        setFeedback(data?.error ?? "Erreur pendant la correction.");
        return;
      }

      const typed = data as AnswerResponse;

      // Réponse corrigée : elle compte dans les questions offertes du visiteur.
      if (limite) {
        const reste = LIMITE_QUESTIONS_OFFERTES - compterQuestionOfferte(compteCompte);
        if (reste === 1 || reste === 2) setResteOffert(reste);
      }

      // Remédiation : on a été rerouté vers un prérequis → on le note « à réviser ».
      if (typed.aReviser) {
        const rev = typed.aReviser;
        setAReviserList((prev) =>
          [rev, ...prev.filter((r) => r.microId !== rev.microId)].slice(0, 8)
        );
      }

      // Bandeau persistant : présent tant qu'on est en remédiation, null sinon.
      setRemediationState(typed.remediation ?? null);

      // Pour la page « En direct » du prof (élèves d'une classe seulement).
      signalerActivite(eleve?.token, {
        type: "coach",
        ressource: currentMicro,
        libelle: currentMicroLabel,
        juste: typed.result.ok,
        // « Voir la question » du direct : l'énoncé (avec les choix d'un QCM)
        // et ce que l'élève a répondu.
        enonce: [
          currentQuestion.text,
          currentQuestion.canvas ? "*(avec une figure)*" : "",
          currentQuestion.choices?.length
            ? `**Choix :** ${currentQuestion.choices.join(" · ")}`
            : "",
        ]
          .filter(Boolean)
          .join("\n\n"),
        reponse: finalAnswer,
      });

      setSessionResults((prev) => [...prev, typed.result.ok]);
      setPossiblePoints((prev) => prev + pointsForQuestion);

      if (typed.result.ok) {
        setEarnedPoints((prev) => prev + pointsForQuestion);
      }

      setMicroScores((prev) => {
        const current = prev[currentMicro] ?? {
          attempts: 0,
          success: 0,
          earnedPoints: 0,
          possiblePoints: 0,
        };

        return {
          ...prev,
          [currentMicro]: {
            attempts: current.attempts + 1,
            success: current.success + (typed.result.ok ? 1 : 0),
            earnedPoints:
              current.earnedPoints + (typed.result.ok ? pointsForQuestion : 0),
            possiblePoints: current.possiblePoints + pointsForQuestion,
          },
        };
      });

      setLastResult({
        ok: typed.result.ok,
        microId: currentMicro,
        points: typed.result.ok ? pointsForQuestion : 0,
      });

      setMicroStatuses((prev) => ({
        ...prev,
        [currentMicro]: typed.result.ok ? "success" : "retry",
      }));

      /* ⭐ 14/11 — LA RÉACTION DU DESSIN : avant de passer à la suite (ou
         d'ouvrir le corrigé, qui remplace la question en vue simple), le dessin
         de la question réagit ~0,7 s. Sans dessin, ou si l'élève a demandé
         moins d'animations, rien ne change et rien n'attend. */
      const typeReaction: TypeReaction = typed.result.ok ? "juste" : "faux";
      jouerSon(typeReaction);
      if (
        reactionPrevue(currentQuestion.canvas, classe, typeReaction) &&
        !mouvementReduit()
      ) {
        setReactionDessin({
          questionId: currentQuestion.id,
          type: typeReaction,
        });
        await new Promise((r) => setTimeout(r, DUREE_REACTION_MS));
        // Éteinte tout de suite : une question revue plus tard ne doit pas
        // rejouer une réaction qui n'est pas la sienne.
        setReactionDessin(null);
      }

      if (typed.result.ok) {
        // Le grand « Bravo ! » : GS → 6e seulement (voir BravoCoach.tsx).
        const ton = tonDuBravo(classe);
        if (ton) {
          const { mot, emoji } = tirerBravo(ton);
          setBravo({ id: Date.now(), mot, emoji, ton });
          // Le coach sonore dit le même mot que l'écran.
          verdictOralRef.current = `${mot.replace(/[.!]\s*$/, "")}, c'est juste ! Question suivante. `;
        } else {
          verdictOralRef.current = "Bravo, c'est juste ! Question suivante. ";
        }
        setFeedback(`Bonne réponse : ${currentMicroLabel}`);
        setExplanationText("");
        setWrongAnswerPanelOpen(false);
        setLastSubmittedAnswer("");

        openSuccessBanner(
          `Mission réussie : ${currentMicroLabel}${
            pointsForQuestion > 0
              ? ` — +${pointsForQuestion} point${
                  pointsForQuestion > 1 ? "s" : ""
                }`
              : ""
          }`
        );

        /* Après le bandeau, pas avant : c'est lui qu'on va mesurer. */
        scrollToPageTop();

        setPair(typed.pair);
        setMode(typed.mode);
        setRecommendedStar(typed.recommendedStar);
        setVisibleProgress(typed.visibleProgress);
        setActiveMicroId(typed.pair.microId);

        setMicroStatuses((prev) => ({
          ...prev,
          [typed.pair.microId]:
            prev[typed.pair.microId] === "success" ? "success" : "current",
        }));

        setSelectedOptionId(null);
        setCurrentQuestion(null);
        setAnswer("");
        setPendingNextPair(null);
        setPendingNextChosenOptionId(null);
        setPendingNextMode(null);
        setPendingNextRecommendedStar(null);
        setPendingNextVisibleProgress(null);

        /* Vue simple : la question suivante est déjà choisie, elle se pose ici.
           En vue complète, `chosenOptionId` est absent et on retombe sur les
           deux énoncés au choix, comme avant. */
        activerQuestionServie(typed.pair, typed.chosenOptionId);
      } else {
        closeSuccessBanner();
        // Si la remédiation s'est déclenchée, on montre le message causal du
        // serveur (« c'est les tables qui bloquent… »), sinon message générique.
        setFeedback(
          typed.aReviser ? typed.feedback : "Ce n’est pas la bonne réponse…"
        );
        setLastSubmittedAnswer(finalAnswer);

        if (hasExplanation) {
          setExplanationText(currentExplanation);
          setWrongAnswerPanelOpen(true);

          setPendingNextPair(typed.pair);
          setPendingNextChosenOptionId(typed.chosenOptionId ?? null);
          setPendingNextMode(typed.mode);
          setPendingNextRecommendedStar(typed.recommendedStar);
          setPendingNextVisibleProgress(typed.visibleProgress);
        } else {
          verdictOralRef.current = "Ce n'est pas la bonne réponse. Question suivante. ";
          setExplanationText("");
          setWrongAnswerPanelOpen(false);

          setPair(typed.pair);
          setMode(typed.mode);
          setRecommendedStar(typed.recommendedStar);
          setVisibleProgress(typed.visibleProgress);
          setActiveMicroId(typed.pair.microId);

          setMicroStatuses((prev) => ({
            ...prev,
            [typed.pair.microId]:
              prev[typed.pair.microId] === "success" ? "success" : "current",
          }));

          setSelectedOptionId(null);
          setCurrentQuestion(null);
          setAnswer("");
          setPendingNextPair(null);
          setPendingNextChosenOptionId(null);
          setPendingNextMode(null);
          setPendingNextRecommendedStar(null);
          setPendingNextVisibleProgress(null);

          activerQuestionServie(typed.pair, typed.chosenOptionId);
        }
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      /* ⭐ 24/11/2026 — SÉANCE PERDUE CÔTÉ SERVEUR (expirée après 30 min sans
         réponse, ou serveur redémarré). L'élève restait devant « Session
         introuvable » et une réponse qui tournait sans fin : rien à cliquer.
         On relance une séance sur la même micro, avec une phrase qu'un élève
         de 6e comprend. */
      if (/Session introuvable/i.test(message)) {
        setSelectedOptionId(null);
        setAnswer("");
        submitInFlightRef.current = false;
        setBusy(false);
        repriseRef.current = lireSeanceEnCours();
        void startSession(activeMicroId ?? undefined).then(() =>
          setFeedback("Le coach a fait une pause. On repart avec une nouvelle question !")
        );
        return;
      }
      setFeedback(message || "Erreur pendant la correction.");
    } finally {
      setBusy(false);
      submitInFlightRef.current = false;
    }
  }

  async function handleQcmClick(choice: string) {
    setAnswer(choice);
    await submitAnswer(choice);
  }

function handleInputKeyDown(
  e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
) {
  if (currentQuestion?.format !== "short") return;

  if (e.key === "Enter" && !busy && !wrongAnswerPanelOpen) {
    e.preventDefault();
    void submitAnswer();
  }
}

  function handleMicroClick(microId: string) {
    void jumpToMicro(microId);
  }

  // ENREGISTREMENT AUTOMATIQUE DE LA SÉANCE (27/10/2026). Jusqu'ici, une
  // séance n'arrivait dans resultats_tutor que si l'élève cliquait
  // « Enregistrer » — presque jamais. Le bilan par micro du prof
  // (/prof/classes/bilan) restait vide. Désormais la séance s'enregistre
  // toute seule toutes les 5 réponses, quand l'élève change de notion, et
  // quand il quitte la page. Chaque envoi porte le CUMUL et le seance_id :
  // /api/resultats remplace la version précédente, jamais de doublon.
  const seanceIdRef = useRef<string>(nouvelIdSeance());
  const dernierEnregistreRef = useRef(0);

  // La séance en cours est gardée dans l'onglet après chaque réponse (voir
  // CLE_SEANCE_EN_COURS) : un rechargement la reprend avec ses compteurs.
  // Le chrono se lit à l'heure de l'écriture. Pendant une reprise, avant que
  // le serveur réponde, il n'a pas encore redémarré : on garde le temps repris.
  const chronoRef = useRef<{ depart: number | null; garde: number }>({ depart: null, garde: 0 });
  chronoRef.current.depart = sessionStartedAt;
  useEffect(() => {
    if (sessionResults.length === 0 || !notion) return;
    const seance: SeanceEnCours = {
      at: Date.now(),
      cle: cleSeanceEnCours(classe, matiere, notion),
      seanceId: seanceIdRef.current,
      microId: activeMicroId,
      results: sessionResults,
      earnedPoints,
      possiblePoints,
      elapsed: chronoRef.current.depart
        ? Math.floor((Date.now() - chronoRef.current.depart) / 1000)
        : chronoRef.current.garde,
      microScores,
      microStatuses,
      aReviser: aReviserList,
      entrainement,
    };
    try {
      sessionStorage.setItem(CLE_SEANCE_EN_COURS, JSON.stringify(seance));
    } catch {
      /* Stockage indisponible : la séance continue, sans reprise possible. */
    }
  }, [
    sessionResults,
    earnedPoints,
    possiblePoints,
    microScores,
    microStatuses,
    aReviserList,
    entrainement,
    classe,
    matiere,
    notion,
    activeMicroId,
  ]);

  function contenuSeance() {
    return {
      classe,
      matiere,
      notion_id: notion,
      mode,
      score_sur_20:
        nbTentatives > 0 ? parseFloat(((bonnesReponses / nbTentatives) * 20).toFixed(1)) : 0,
      earned_points: earnedPoints,
      possible_points: possiblePoints,
      bonnes_reponses: bonnesReponses,
      nb_tentatives: nbTentatives,
      temps_sec: elapsedSeconds,
      details: {
        seance_id: seanceIdRef.current,
        entrainement,
        notionLabel: notionLabel(notion, classe, matiere),
        microStatuses,
        microScores,
        aReviser: aReviserList,
        badges: visibleProgress.unlockedStars,
        savedAt: new Date().toISOString(),
      },
    };
  }

  // Lu par les écouteurs de sortie de page : toujours la séance du dernier rendu.
  const enregistrerEnSilenceRef = useRef<() => void>(() => {});
  enregistrerEnSilenceRef.current = () => {
    if (!eleve?.token || nbTentatives === 0 || nbTentatives === dernierEnregistreRef.current) return;
    const envoi = nbTentatives;
    const seance = seanceIdRef.current;
    dernierEnregistreRef.current = envoi;
    const signaler = (ok: boolean) => {
      // Une réponse tardive de la séance précédente ne parle pas de celle-ci.
      if (seanceIdRef.current !== seance) return;
      setEtatAuto(ok ? "ok" : "erreur");
      // Échec : le prochain envoi (5 réponses plus loin, ou la sortie) réessaie.
      if (!ok && dernierEnregistreRef.current === envoi) dernierEnregistreRef.current = 0;
    };
    // keepalive : l'envoi survit à la fermeture de l'onglet.
    fetch("/api/resultats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: eleve.token, type: "tutor", resultat: contenuSeance() }),
      keepalive: true,
    })
      .then((reponse) => signaler(reponse.ok))
      .catch(() => signaler(false));
  };

  useEffect(() => {
    if (nbTentatives > 0 && nbTentatives % 5 === 0) enregistrerEnSilenceRef.current();
  }, [nbTentatives]);

  // Après un changement « entraînement / ça compte », le rendu suivant porte
  // la nouvelle valeur : c'est lui qu'on envoie.
  const aRenvoyerRef = useRef(false);
  useEffect(() => {
    if (!aRenvoyerRef.current) return;
    aRenvoyerRef.current = false;
    enregistrerEnSilenceRef.current();
  }, [entrainement]);

  useEffect(() => {
    const quitter = () => enregistrerEnSilenceRef.current();
    const cache = () => {
      if (document.visibilityState === "hidden") quitter();
    };
    window.addEventListener("pagehide", quitter);
    document.addEventListener("visibilitychange", cache);
    return () => {
      window.removeEventListener("pagehide", quitter);
      document.removeEventListener("visibilitychange", cache);
      quitter(); // navigation dans le site : le composant se démonte
    };
  }, []);

  // SÉANCE SANS COMPTE : quitter la page pour se connecter la ferait perdre.
  // Au clic sur l'invitation, elle est gardée dans l'onglet (sessionStorage :
  // sur un poste partagé en classe, elle ne peut pas passer à un autre onglet ni
  // survivre longtemps), puis envoyée quand l'élève revient connecté.
  function garderSeanceAvantConnexion() {
    try {
      sessionStorage.setItem(
        CLE_SEANCE_A_REPRENDRE,
        JSON.stringify({ at: Date.now(), nbReponses: nbTentatives, resultat: contenuSeance() })
      );
    } catch {
      /* Stockage indisponible : l'élève se connecte quand même. */
    }
  }

  useEffect(() => {
    if (!eleve?.token) return;
    let gardee: { at: number; nbReponses: number; resultat: unknown } | null = null;
    try {
      const brut = sessionStorage.getItem(CLE_SEANCE_A_REPRENDRE);
      // Retirée avant l'envoi : jamais envoyée deux fois.
      sessionStorage.removeItem(CLE_SEANCE_A_REPRENDRE);
      gardee = brut ? JSON.parse(brut) : null;
    } catch {
      return;
    }
    if (!gardee || Date.now() - gardee.at > DUREE_SEANCE_A_REPRENDRE_MS) return;
    const nbReponses = gardee.nbReponses;
    saveResultat(eleve, "tutor", gardee.resultat as Record<string, unknown>).then(({ error }) =>
      setReprise({ nbReponses, ok: !error })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps -- une fois, à l'arrivée du jeton.
  }, [eleve?.token]);

  const etatEnregistrement = (surFondSombre = false) => (
    <EtatEnregistrementSeance
      connecte={!!eleve}
      sessionARenouveler={!!eleve && !eleve.token}
      nbReponses={nbTentatives}
      etatAuto={etatAuto}
      reprise={reprise}
      entrainement={entrainement || !!classeHors}
      lienConnexion={`/auth/signin?mode=eleve&next=${encodeURIComponent(
        `${pathname}?${searchParams.toString()}`
      )}`}
      onAvantConnexion={garderSeanceAvantConnexion}
      surFondSombre={surFondSombre}
    />
  );

  // Ressources internes proposées après la réponse de l'IA : on entraîne sur le
  // micro raté + quelques voisins de la même notion (liens vers le tutor ciblé).
  const choixSeance = (surFondSombre = false) => (
    <ChoixSeance
      connecte={!!eleve}
      sessionARenouveler={!!eleve && !eleve.token}
      entrainement={entrainement}
      onEntrainement={(v) => {
        setEntrainement(v);
        // La séance en cours change de nature : on la renvoie tout de suite.
        dernierEnregistreRef.current = 0;
        aRenvoyerRef.current = true;
      }}
      surFondSombre={surFondSombre}
      classeHors={classeHors}
      /* ⭐ 01/12/2026 — les élèves de Frédéric : « pouvoir recommencer à zéro »
         en Entraînement. Nouvelle séance, compteurs à 0, retour à ★1. */
      onRecommencer={
        pair && !busy
          ? () => {
              if (
                nbTentatives > 0 &&
                !window.confirm("Recommencer à zéro ? Ton score et ta série repartent de 0.")
              )
                return;
              repriseRef.current = null;
              void startSession(undefined, undefined, true);
            }
          : undefined
      }
    />
  );

  const coachSuggestions = currentQuestion
    ? (() => {
        const nId = currentQuestion.notionId;
        const micros = notionMicroMap[nId] ?? [];
        const ordered = [
          currentQuestion.microId,
          ...micros.filter((m) => m !== currentQuestion.microId),
        ];
        return ordered.slice(0, 3).map((mId) => ({
          label: microLabel(mId, classe, matiere),
          microId: mId,
        }));
      })()
    : [];

  // Contexte transmis à l'IA pour « Demande une explication » sur une
  // erreur. RGPD : classe oui, prénom/nom JAMAIS.
  const coachContext: CoachContext = {
    codeEtablissement: eleve?.code_etablissement?.trim() ?? "",
    codeUtilisateur:
      eleve?.code_eleve?.trim() ?? eleve?.code_utilisateur?.trim() ?? "",
    classe,
    notionLabel: currentQuestion
      ? notionLabel(currentQuestion.notionId, classe, matiere)
      : "",
    suggestions: coachSuggestions,
    onReviser: (microId) => {
      void jumpToMicro(microId);
      scrollToQuestions();
    },
  };

  const questionListenButton = currentQuestion ? (
    <ListenButton
      text={buildReadableQuestion(currentQuestion, speechLang)}
      lang={speechLang}
      label="Écouter la question"
      className="inline-flex items-center gap-1 rounded-full border border-sky-300 bg-white px-3 py-1.5 text-xs font-black text-sky-700 shadow-sm hover:bg-sky-50"
    />
  ) : null;

  const remediationBanner = remediationState ? (
    <div className="mb-4 flex items-start gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 shadow-sm">
      <span className="text-xl leading-none">🔧</span>
      <p className="text-sm font-bold text-amber-900">
        Remédiation en cours — on consolide d&apos;abord «&nbsp;{remediationState.prereqLabel}&nbsp;».
        <span className="font-semibold text-amber-700">
          {" "}On reviendra à «&nbsp;{remediationState.targetLabel}&nbsp;» juste après.
        </span>
      </p>
    </div>
  ) : null;

  /* ⭐⭐ LE REFUS VISIBLE, PLUTÔT QUE LE CATALOGUE D'UNE AUTRE CLASSE.
     Mesuré le 27/11 sur la production : `?classe=terminale-spe&matiere=francais`
     affichait « Terminale spé › Français » au-dessus des notions du CE1, et
     « Commencer » ne faisait rien (500). Aucune de ces 88 combinaisons n'est
     atteignable depuis l'accueil — ce sont des adresses écrites à la main ou
     des liens périmés — mais une page qui annonce une classe et en sert une
     autre ne laisse à personne, ni élève ni prof, la chance de s'en
     apercevoir. On nomme ce qui a été demandé, et on montre les portes qui
     existent. */
  if (!demande.ok) {
    const matiereLisible = demande.matiere ? LIBELLE_MATIERE[demande.matiere] : null;

    return (
      <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#dbeafe,_#f8fafc_45%,_#eef2ff_70%,_#ffffff)] px-4 py-10">
        <div className="mx-auto max-w-2xl rounded-3xl border border-amber-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="text-3xl" aria-hidden="true">
            🧭
          </div>
          <h1 className="mt-2 text-2xl font-black text-slate-900">
            Cette adresse ne mène à aucun entraînement
          </h1>

          <p className="mt-3 text-sm font-semibold text-slate-700">
            {demande.raison === "matiere-inconnue" ? (
              <>
                Le coach ne connaît pas la matière «&nbsp;
                <span className="font-black">{demande.matiereDemandee}</span>
                &nbsp;».
              </>
            ) : demande.raison === "classe-inconnue" ? (
              <>
                Le coach ne connaît pas la classe «&nbsp;
                <span className="font-black">{demande.classeDemandee}</span>
                &nbsp;»
                {matiereLisible ? <> en {matiereLisible}</> : null}.
              </>
            ) : (
              <>
                Il n&apos;y a pas encore d&apos;exercices de{" "}
                <span className="font-black">{matiereLisible}</span> pour{" "}
                <span className="font-black">
                  {demande.classeDemandee && demande.classeDemandee in LIBELLE_CLASSE
                    ? LIBELLE_CLASSE[demande.classeDemandee as Classe]
                    : demande.classeDemandee}
                </span>
                .
              </>
            )}
          </p>

          <p className="mt-2 text-sm text-slate-600">
            Rien n&apos;a été remplacé en douce : plutôt que de t&apos;ouvrir le
            programme d&apos;une autre classe, le coach préfère te le dire.
          </p>

          {demande.matiere && demande.classesPossibles.length ? (
            <div className="mt-6">
              <div className="text-sm font-black text-slate-800">
                En {matiereLisible}, ces classes sont ouvertes&nbsp;:
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {demande.classesPossibles.map((classePossible) => (
                  <Link
                    key={classePossible}
                    href={`/coach-ia/${demande.matiere}?classe=${encodeURIComponent(
                      classePossible,
                    )}`}
                    className="rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-black text-sky-800 hover:bg-sky-100"
                  >
                    {LIBELLE_CLASSE[classePossible]}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/coach-ia/maths"
              className="rounded-full bg-lime-500 px-5 py-2.5 text-sm font-black text-white shadow-sm hover:bg-lime-600"
            >
              Choisir ma classe en maths
            </Link>
            <Link
              href="/accueil"
              className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-black text-slate-700 hover:bg-slate-50"
            >
              Retour à l&apos;accueil
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (displayMode === "simple") {
    return (
      <>
        <TutorSimpleView
          erreurDemarrage={erreurDemarrage}
          remediationBanner={remediationBanner}
          questionListenButton={questionListenButton}
          ficheLink={
            <>
              <PastilleFiche href={ficheHref} classeSource={ficheAutreClasse} />
              <PastilleCarte matiere={matiere} classe={classe} notion={notion} />
            </>
          }
          autoRead={autoRead}
          onToggleAutoRead={toggleAutoRead}
          classe={classe}
          matiere={matiere}
          notionLabel={notion ? notionLabel(notion, classe, matiere) : "Entraînement"}
          microLabel={
            currentQuestion
              ? microLabel(currentQuestion.microId, classe, matiere)
              : activeMicroId
              ? microLabel(activeMicroId, classe, matiere)
              : undefined
          }
          currentQuestion={currentQuestion}
          answer={answer}
          setAnswer={setAnswer}
          busy={busy}
          feedback={feedback}
          wrongAnswerPanelOpen={wrongAnswerPanelOpen}
          wrongAnswerPanel={
            currentQuestion ? (
              <WrongAnswerPanel
                question={currentQuestion}
                userAnswer={lastSubmittedAnswer}
                explanation={explanationText}
                onContinue={continueAfterExplanation}
                coach={coachContext}
                boutonFlottant
              />
            ) : null
          }
          score={scoreSeanceSur20}
          points={earnedPoints}
          elapsedTime={formatDuration(elapsedSeconds)}
          questionsDone={nbTentatives}
          currentStar={recommendedStar}
          mode={mode}
          streak={visibleProgress.streak}
          classBoard={classBoard}
          onToggleClassBoard={() => setClassBoard((v) => !v)}
          notion={notion}
          notionOptions={notionOptions.map((id) => ({
            id,
            label: notionLabel(id, classe, matiere),
          }))}
          onSelectNotion={goToNotion}
          onPrevNotion={() => shiftNotion(-1)}
          onNextNotion={() => shiftNotion(1)}
          renderCanvas={(question) => (
            <ReactionDessin
              canvas={question.canvas}
              classe={classe}
              reaction={
                reactionDessin?.questionId === question.id
                  ? reactionDessin.type
                  : null
              }
            >
              {renderCanvas(question.canvas)}
            </ReactionDessin>
          )}
          renderFigure={(figure) => renderCanvas(figure)}
          onBackCoach={retourCoach}
          onSwitchToComplete={() => choisirMode("complete")}
          onStart={() => void startSession(activeMicroId ?? undefined)}
          onSubmit={() => void submitAnswer()}
          onQcmClick={(choice) => void handleQcmClick(choice)}
          onInputKeyDown={handleInputKeyDown}
          etatEnregistrement={etatEnregistrement()}
          choixSeance={choixSeance(true)}
          bravoResultats={!!eleve && etatAuto === "ok" && nbTentatives >= REPONSES_AVANT_INVITATION}
        />
        {/* ⭐ 27/10/2026 — Frédéric : « la calculatrice à gauche », « Question
            suivante » là où était « Demande à l'IA » (en bas à droite, les élèves
            la voient), et « Demande à l'IA » tout en bas. */}
        {calculatriceAutorisee && <BoiteAOutils aGauche />}
        {wrongAnswerPanelOpen && currentQuestion ? (
          <button
            type="button"
            onClick={continueAfterExplanation}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-lime-500 px-5 py-3 text-base font-black text-white shadow-2xl ring-2 ring-white/60 transition hover:scale-105 hover:bg-lime-600 print:hidden"
          >
            Question suivante →
          </button>
        ) : null}
        {/* ⛔ 12/11/2026 — Frédéric : « Demande à l'IA » retiré du coach (simple et
            complet) ; l'aide passe par « Ti Margo t’explique ton erreur ». */}
        {murOffert ? <MurQuestionsOffertes onFermer={() => setMurOffert(false)} inscrit={compteLimite} /> : null}
        {resteOffert !== null ? <ResteQuestionsOffertes reste={resteOffert} /> : null}
        <BravoCoach bravo={bravo} />
      </>
    );
  }

 return (
  <main
    /* ⭐ LE CYCLE 2 LIT DANS LA POLICE DE L'ÉCOLE (02/09/2026). Le coach faisait
       déchiffrer à un CP un `a` à DEUX ÉTAGES — la lettre qu'on venait de bannir
       des fiches pour cette raison exacte. Même attribut que sur les fiches, même
       règle dans `app/globals.css`. */
    data-cycle={CYCLE_2_COACH.has(classe) ? "2" : undefined}
    className="min-h-screen bg-[#f3f4f6] px-2 py-3 sm:px-4 sm:py-6"
  >
    {murOffert ? <MurQuestionsOffertes onFermer={() => setMurOffert(false)} inscrit={compteLimite} /> : null}
        {resteOffert !== null ? <ResteQuestionsOffertes reste={resteOffert} /> : null}
    <BravoCoach bravo={bravo} />
    <div className="mx-auto max-w-7xl">
       {remediationBanner}
      {/* ⛔ 10/11/2026 — plus de bandeau « Dis-nous ce que tu aimes » ici.
          Frédéric : « ça n'a rien à faire dans le coach ». Les passions restent
          sur /passions. */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* ⛔ `min-w-0` : SANS LUI LA PAGE EST PLUS LARGE QUE L'ÉCRAN
            (09/09/2026, signalé par Frédéric — « en mode téléphone l'écran est
            trop large », et « le footer n'a pas la même largeur que la page »).
            Mesuré à 375 px : la page faisait 390 px, le pied de page restait à
            375, d'où le décalage. Un enfant de grille a `min-width: auto` par
            défaut : il refuse de descendre sous la largeur de son contenu le
            plus rigide, et pousse toute la page. Vérifié en posant
            `min-width: 0` en direct dans le navigateur : 390 → 375 px. La vue
            simple, elle, n'a jamais débordé — son contenu tient. */}
        <div className="min-w-0 space-y-4">
          {/* Contrôles + notion sur une seule ligne pour garder la question
              dans l'écran sans avoir à scroller. */}
          {/* ⚠️ HORS APERÇU (27/08/2026) — scripts/capturer-apercus-coach.ts
              retire cette rangée avant de photographier l'exercice, APRÈS avoir
              cliqué. Elle est identique sur les 768 captures (« ← Retour Coach ·
              Classe : 5e · Mode simple »), elle ne dit rien de la notion, et
              elle coûtait 60 px sur les 500 d'un aperçu. Ce sont les commandes
              du tutor, pas l'exercice — et l'aperçu promet l'exercice. */}
          {/* ⭐ 25/11/2026 — SUR TÉLÉPHONE, UNE LIGNE : Retour, Coach sonore,
              « ⋯ » (parcours élève du 24/11 : il fallait défiler pour voir la
              question). « ⋯ » déplie Classe, Mode simple, Affichage classe, les
              notions et le bandeau Mission. Les `order-*` ne jouent que sous
              640 px : sur PC l'ordre et l'affichage restent ceux d'avant. */}
          <section
            className="flex flex-wrap items-center gap-2 sm:flex-nowrap"
            data-hors-apercu=""
          >
            <button
              onClick={retourCoach}
              className="flex items-center justify-center rounded-2xl bg-orange-500 px-4 py-2.5 text-sm font-black text-white shadow hover:bg-orange-600"
            >
              ← Retour<span className="hidden sm:inline">&nbsp;Coach</span>
            </button>

            <div className={`${outilsOuverts ? "" : "hidden"} order-3 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-center text-sm font-black text-slate-800 shadow-sm sm:order-none sm:block`}>
              Classe : {classe}
            </div>

            <button
              type="button"
              onClick={() => choisirMode("simple")}
              className={`${outilsOuverts ? "" : "hidden"} order-3 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-center text-sm font-black text-slate-800 shadow-sm hover:bg-slate-50 sm:order-none sm:block`}
            >
              Mode simple
            </button>


            <button
              type="button"
              onClick={() => setClassBoard((v) => !v)}
              aria-pressed={classBoard}
              className={`${outilsOuverts ? "" : "hidden"} order-3 rounded-2xl border px-4 py-2.5 text-center text-sm font-black shadow-sm sm:order-none sm:block ${
                classBoard
                  ? "border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-500"
                  : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              {classBoard ? "🔍 Affichage classe : on" : "🔍 Affichage classe"}
            </button>

            {/* Le Coach sonore, comme en vue simple (voir `autoRead`). */}
            <button
              type="button"
              onClick={toggleAutoRead}
              aria-pressed={autoRead}
              title="Le coach lit à voix haute les questions, les réponses possibles et les corrections"
              className={`order-1 ml-auto rounded-2xl border sm:order-none sm:ml-0 px-4 py-2.5 text-center text-sm font-black shadow-sm ${
                autoRead
                  ? "border-sky-600 bg-sky-600 text-white hover:bg-sky-500"
                  : "border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100"
              }`}
            >
              {autoRead ? "🔊 Coach sonore : on" : "🔊 Coach sonore"}
            </button>

            {/* Navigation rapide entre notions : ◀ ▶ (ou flèches clavier),
                et le changement démarre directement une mission. */}
            <button
              type="button"
              onClick={() => setOutilsOuverts((v) => !v)}
              aria-expanded={outilsOuverts}
              aria-label={outilsOuverts ? "Masquer les autres outils" : "Autres outils : mode, affichage, notions"}
              className={`order-2 rounded-2xl border px-4 py-2.5 text-sm font-black shadow-sm sm:hidden ${
                outilsOuverts
                  ? "border-slate-700 bg-slate-800 text-white"
                  : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              <span aria-hidden="true" className="inline-block min-w-[1.25rem] text-lg leading-5">{outilsOuverts ? "✕" : "⋯"}</span>
            </button>

            <div className={`${outilsOuverts ? "flex" : "hidden"} order-3 w-full min-w-0 flex-none items-stretch gap-2 sm:order-none sm:flex sm:w-auto sm:flex-1`}>
              <button
                type="button"
                onClick={() => shiftNotion(-1)}
                disabled={busy || notionOptions.length < 2}
                aria-label="Notion précédente"
                title="Notion précédente (←)"
                className="rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-black text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-40"
              >
                ◀
              </button>

              <select
                aria-label="Notion"
                value={notion}
                onChange={(e) => goToNotion(e.target.value)}
                disabled={busy}
                className="min-w-0 flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 outline-none focus:border-orange-500 disabled:opacity-60"
              >
                {notionOptions.map((notionId) => (
                  <option key={notionId} value={notionId}>
                    {notionLabel(notionId, classe, matiere)}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => shiftNotion(1)}
                disabled={busy || notionOptions.length < 2}
                aria-label="Notion suivante"
                title="Notion suivante (→)"
                className="rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-black text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-40"
              >
                ▶
              </button>
            </div>
          </section>

          {/* ⚠️ HORS APERÇU (27/08/2026), ET L'ORDRE COMPTE.
              Ce bandeau — « MODE MISSION · Tutor Maths V4 · Démarrer une
              mission » — est le même sur les 768 aperçus et mangeait 110 px des
              500. Il part donc avant la photo, mais SEULEMENT APRÈS LE CLIC :
              le bouton « Démarrer une mission » est DEDANS. Le cacher trop tôt,
              c'est supprimer ce qu'on venait chercher — c'est précisément le
              bogue du 27/08, quand le script cachait la balise `header` en bloc
              et échouait sur chaque notion sans dire pourquoi. */}
          <header
            className={`${outilsOuverts ? "" : "hidden"} overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-lg sm:block sm:rounded-[28px]`}
            data-hors-apercu=""
          >
            <div className="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-500 px-4 py-4 text-white sm:px-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                {/* Tout le bandeau mission sur une seule ligne. Les pastilles
                    sont masquées sur petit écran pour alléger l'affichage. */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold tracking-wide">
                    MODE MISSION
                  </div>
                  <h1 className="text-xl font-black tracking-tight sm:text-2xl">
                    {/* 24/11/2026 : plus « Tutor … V4 » (nom de version, vu par les élèves). */}
                    Le Coach · {matiere === "francais" ? "Français" : "Maths"}
                  </h1>
                  <div className="hidden flex-wrap items-center gap-2 sm:flex">
                    <GamePill>
                      🎮 {mode === "evaluation" ? "Évaluation" : "Coaching"}
                    </GamePill>
                    <GamePill>⭐ {stars(recommendedStar)}</GamePill>
                    <GamePill>🔥 Série {visibleProgress.streak}</GamePill>
                  </div>
                </div>

                {/* Score/Temps vivent désormais uniquement dans le Tableau de
                    bord à droite : ici on ne garde que les actions. */}
                <div className="hidden flex-col items-stretch gap-2 md:flex md:w-56">
                  <button
                    onClick={() => void startSession()}
                    disabled={busy || wrongAnswerPanelOpen || !notion}
                    className="rounded-2xl bg-white px-6 py-3 text-sm font-black text-slate-900 shadow hover:bg-slate-100 disabled:opacity-50"
                  >
                    {busy ? "Chargement..." : "Démarrer une mission"}
                  </button>

                  {choixSeance(true)}
                  {etatEnregistrement(true)}
                </div>
              </div>
            </div>
          </header>

          <section className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:hidden">
            {/* ⭐ PAS DE 0/20 AVANT LA PREMIÈRE RÉPONSE (09/09/2026).
                Sur téléphone ce bloc passe AVANT la question : le premier mot
                que l'élève lisait sur lui-même était « Score 0.0/20 », et il
                repoussait l'énoncé sous la ligne de flottaison. Un tableau de
                bord n'a rien à annoncer tant que rien n'a été joué ; il
                apparaît à la première réponse, quand ses chiffres veulent
                enfin dire quelque chose. */}
            {nbTentatives > 0 ? (
              <>
                <h2 className="text-base font-black text-slate-900">Tableau de bord</h2>

                <div className="grid grid-cols-3 gap-3">
                  <HeroStat title="Score" value={`${scoreSeanceSur20}/20`} icon="🎯" />
                  <HeroStat title="Points" value={`${earnedPoints}`} icon="⭐" />
                  <HeroStat title="Temps" value={formatDuration(elapsedSeconds)} icon="⏱️" />
                </div>
              </>
            ) : null}

            <button
              onClick={() => void startSession()}
              disabled={busy || wrongAnswerPanelOpen || !notion}
              className="mt-1 rounded-2xl bg-slate-900 px-5 py-4 text-base font-black text-white shadow hover:bg-slate-800 disabled:opacity-50"
            >
              {busy ? "Chargement..." : "Démarrer une mission"}
            </button>

            <div className="flex justify-center">{choixSeance()}</div>
            {etatEnregistrement()}
          </section>

          {(() => {
            // N'affiche la barre d'encouragement que si elle a un contenu :
            // sinon elle prenait une ligne vide et poussait la question hors écran.
            const encouragement = simpleEncouragement({
              ok: lastResult.ok,
              microId: lastResult.microId,
              points: lastResult.points,
              mode,
              classe,
              matiere,
            });
            const progressText = visibleProgressText(visibleProgress.encouragement);
            const hasContent =
              !!encouragement ||
              !!progressText ||
              visibleProgress.unlockedStars.length > 0;

            if (!hasContent) return null;

            return (
              <section className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="text-sm font-semibold text-slate-800">
                    {encouragement}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {progressText ? (
                      <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-900">
                        {progressText}
                      </span>
                    ) : null}

                    {visibleProgress.unlockedStars.map((star) => (
                      <span
                        key={star.id}
                        className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900"
                      >
                        ⭐ {studentBadgeLabel(star)}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            );
          })()}

          {successBanner.open ? (
            <section
              ref={successBannerRef}
              className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 shadow-sm"
            >
              <div className="text-lg font-black text-emerald-800">
                {successBanner.title}
              </div>
              {successBanner.message ? (
                <div className="mt-1 text-sm font-medium text-emerald-700">
                  {successBanner.message}
                </div>
              ) : null}
            </section>
          ) : null}

          {/* ⭐ Le démarrage raté se voit, et il se voit en premier : ce bloc
              est le seul qui s'affiche quand il n'y a aucune question. */}
          <div role="status" aria-live="assertive">
            {erreurDemarrage ? (
              <section className="rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-4 shadow-sm">
                <div className="text-sm font-black text-amber-900">
                  {erreurDemarrage}
                </div>
                <button
                  type="button"
                  onClick={() => void startSession()}
                  disabled={busy}
                  className="mt-3 rounded-full bg-amber-500 px-4 py-2 text-sm font-black text-white shadow-sm hover:bg-amber-600 disabled:opacity-60"
                >
                  {busy ? "Nouvel essai…" : "Réessayer"}
                </button>
              </section>
            ) : null}
          </div>

          {feedback && !wrongAnswerPanelOpen ? (
            <section className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm">
              <MarkdownMath className="text-sm font-semibold text-slate-700">{feedback}</MarkdownMath>
            </section>
          ) : null}

          <div ref={questionTopRef} />
          {pair && !currentQuestion ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-4 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="text-xl font-black text-slate-900">
                    Choisis ta question
                  </div>
                  <PastilleFiche href={ficheHref} classeSource={ficheAutreClasse} />
                  <PastilleCarte matiere={matiere} classe={classe} notion={notion} />
                </div>
                <p className="text-sm text-slate-500">
                  Compétence active :{" "}
                  <span className="font-semibold">
                    {microLabel(pair.microId, classe, matiere)}
                  </span>
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {[pair.optionA, pair.optionB].map((option, idx) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => void chooseOption(option)}
                    disabled={busy || wrongAnswerPanelOpen}
                    className={`group rounded-[24px] border p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 sm:p-5 ${
                      idx === 0
                        ? "border-sky-200 bg-gradient-to-b from-sky-50 to-white"
                        : "border-violet-200 bg-gradient-to-b from-violet-50 to-white"
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="text-base font-black text-slate-900">
                        Question {idx === 0 ? "A" : "B"}
                      </span>
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                        {stars(option.meta.starLevel)}
                      </span>
                    </div>

                    <div className="mb-3 flex flex-wrap gap-2">
                      <Tag>
                        {option.format === "qcm"
                          ? "QCM"
                          : option.format === "open"
                          ? "Réponse rédigée"
                          : "Réponse courte"}
                      </Tag>
                      <Tag>{microLabel(option.microId, classe, matiere)}</Tag>
                      <Tag>{starPoints(option.meta.starLevel)} pts</Tag>
                      {option.canvas ? <Tag>Figure</Tag> : null}
                    </div>

                    {option.canvas ? (
                      <div className="mb-4 overflow-x-auto rounded-2xl bg-slate-50 p-3">
                        {renderCanvas(option.canvas)}
                      </div>
                    ) : null}

                    <MarkdownMath className={`leading-6 text-slate-900 ${boardQuestionClass}`}>
                      {option.text}
                    </MarkdownMath>

                    {option.audioSrc ? (
                      <div
                        className="mt-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <AudioBoost
                          key={option.audioSrc}
                          src={option.audioSrc}
                          gain={3.5}
                          compact
                        />
                      </div>
                    ) : null}
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          {currentQuestion ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  {/* La pastille se pose sur la ligne du TITRE, pas sous le
                      libellé de compétence : mesuré à 375 px, sous le libellé
                      elle faisait passer la ligne de 40 à 72 px. Ici le titre
                      est court, il reste de la place à sa droite. */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="text-xl font-black text-slate-900">
                      Mission en cours
                    </div>
                    <PastilleFiche href={ficheHref} classeSource={ficheAutreClasse} />
                    <PastilleCarte matiere={matiere} classe={classe} notion={notion} />
                  </div>
                  <p className="text-sm text-slate-500">
                    Compétence :{" "}
                    <span className="font-semibold">
                      {microLabel(currentQuestion.microId, classe, matiere)}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <BoutonVideoCompetence
                    matiere={matiere}
                    classe={classe}
                    microId={currentQuestion.microId}
                    notionId={currentQuestion.notionId}
                  />
                  <BoutonSimulateurCompetence classe={classe} notionId={currentQuestion.notionId} />
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                    {stars(currentQuestion.meta.starLevel)}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
                    {starPoints(currentQuestion.meta.starLevel)} pts
                  </span>
                  <AQuoiCaSert matiere={matiere} classe={classe} notionId={currentQuestion.notionId} />
                </div>
              </div>

              {!wrongAnswerPanelOpen ? (
                <>
                  <MarkdownMath className={`mb-3 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 ${boardQuestionClass}`}>
                    {currentQuestion.text}
                  </MarkdownMath>

                  {currentQuestion.audioSrc ? (
                    <div className="mb-5 rounded-2xl border border-sky-200 bg-sky-50 p-4">
                      <p className="mb-2 text-center text-xs font-bold uppercase tracking-wide text-sky-600">
                        🔊 Écoute et réponds
                      </p>
                      <AudioBoost
                        key={currentQuestion.audioSrc}
                        src={currentQuestion.audioSrc}
                        autoPlay
                        gain={3.5}
                      />
                    </div>
                  ) : null}

                  {currentQuestion.aDicter ? (
                    /* ⭐ 28/11/2026 — la DICTÉE : le mot se dit, il ne s'écrit pas. */
                    <div className="mb-5 flex justify-center">
                      <button
                        type="button"
                        onClick={() => speakText(currentQuestion.aDicter ?? "", "fr", { rate: 0.8 })}
                        className="rounded-2xl border-2 border-sky-300 bg-sky-50 px-5 py-3 text-lg font-bold text-sky-700 shadow-sm hover:bg-sky-100"
                      >
                        🔊 Écoute le mot
                      </button>
                    </div>
                  ) : null}

                  {currentQuestion.canvas ? (
                    <div className="mb-5 overflow-x-auto rounded-2xl bg-slate-50 p-3">
                      <ReactionDessin
                        canvas={currentQuestion.canvas}
                        classe={classe}
                        reaction={
                          reactionDessin?.questionId === currentQuestion.id
                            ? reactionDessin.type
                            : null
                        }
                      >
                        {renderCanvas(currentQuestion.canvas)}
                      </ReactionDessin>
                    </div>
                  ) : null}

                  {currentQuestion.format === "qcm" &&
                  currentQuestion.choices?.length ? (
                    <div className="space-y-3">
                      <div className="text-sm font-bold text-slate-800">
                        Clique sur ta réponse
                      </div>

                      <div className="grid gap-2">
                        {currentQuestion.choices.map((choice, idx) => {
                          // Le choix envoyé reste allumé pendant la correction
                          // (voir TutorSimpleView, même geste).
                          const enCours = busy && answer === choice;
                          return (
                            <button
                              key={`${choice}-${idx}`}
                              type="button"
                              onClick={() => void handleQcmClick(choice)}
                              disabled={busy || wrongAnswerPanelOpen}
                              aria-busy={enCours || undefined}
                              className={`flex items-center justify-between gap-3 rounded-2xl border px-4 text-left font-medium text-slate-900 transition ${boardChoiceClass} ${
                                enCours
                                  ? "border-sky-500 bg-sky-50 ring-2 ring-sky-400"
                                  : "border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50"
                              }`}
                            >
                              <MarkdownMath inline>{choice}</MarkdownMath>
                              {enCours ? (
                                <span
                                  aria-hidden="true"
                                  className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-sky-500 border-t-transparent"
                                />
                              ) : null}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : currentQuestion.format === "short" &&
                    paveLycee(classe, currentQuestion.expected[0]) ? (
                    /* ⭐ 26/11/2026 — le pavé du lycée (« − », « eˣ »). Voir PaveLycee.tsx. */
                    <PaveLycee
                      key={currentQuestion.id}
                      exp={paveLycee(classe, currentQuestion.expected[0])?.exp ?? false}
                      saisie={answer}
                      setSaisie={setAnswer}
                      onEnvoyer={(reponse) => void handleQcmClick(reponse)}
                      disabled={busy || wrongAnswerPanelOpen}
                      grand={classBoard}
                    />
                  ) : currentQuestion.format === "short" &&
                    currentQuestion.saisie === "pave" ? (
                    /* ⭐ 14/11/2026 — le pavé numérique enfant (façon IXL) :
                       on clique, on ne tape pas. Voir PaveNumerique.tsx. */
                    <PaveNumerique
                      key={currentQuestion.id}
                      attendue={currentQuestion.expected[0]}
                      classe={classe}
                      saisie={answer}
                      setSaisie={setAnswer}
                      onEnvoyer={(reponse) => void handleQcmClick(reponse)}
                      disabled={busy || wrongAnswerPanelOpen}
                      grand={classBoard}
                    />
                  ) : currentQuestion.format === "open" ? (
                    <div className="space-y-3">
                      <div className="text-sm font-bold text-slate-800">
                        Rédige ta réponse
                      </div>

                      <textarea
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        onKeyDown={handleInputKeyDown}
                        placeholder="Explique ton raisonnement..."
                        disabled={busy || wrongAnswerPanelOpen}
                        rows={5}
                        className={`w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 ${boardInputClass}`}
                      />

                      <button
                        onClick={() => void submitAnswer()}
                        disabled={busy || wrongAnswerPanelOpen}
                        className="w-full rounded-2xl bg-slate-900 px-5 py-4 text-base font-black text-white hover:bg-slate-800 disabled:opacity-50 sm:w-auto"
                      >
                        Valider ma réponse
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="text-sm font-bold text-slate-800">
                        Écris ta réponse
                      </div>

                      <input
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        onKeyDown={handleInputKeyDown}
                        // Réponse = un nombre : clavier chiffres avec la virgule
                        // (voir clavierReponse, parcours élève du 24/11).
                        inputMode={clavierReponse(currentQuestion.expected[0])}
                        enterKeyHint="send"
                        autoComplete="off"
                        placeholder="Ta réponse..."
                        disabled={busy || wrongAnswerPanelOpen}
                        className={`w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-slate-900 ${boardInputClass}`}
                      />

                      <button
                        onClick={() => void submitAnswer()}
                        disabled={busy || wrongAnswerPanelOpen}
                        className="w-full rounded-2xl bg-slate-900 px-5 py-4 text-base font-black text-white hover:bg-slate-800 disabled:opacity-50 sm:w-auto"
                      >
                        Valider ma réponse
                      </button>
                    </div>
                  )}

                  {mode === "coaching" && currentQuestion.hint ? (
                    <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                      <span className="font-black">Indice :</span>{" "}
                      <MarkdownMath inline>{currentQuestion.hint}</MarkdownMath>
                    </div>
                  ) : null}
                </>
              ) : (
                <WrongAnswerPanel
                  question={currentQuestion}
                  userAnswer={lastSubmittedAnswer}
                  explanation={explanationText}
                  onContinue={continueAfterExplanation}
                  coach={coachContext}
                />
              )}
            </section>
          ) : null}

          {!pair && !currentQuestion ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600 shadow-sm sm:p-10">
              Clique sur <span className="font-bold">Démarrer une mission</span>.
            </div>
          ) : null}
        </div>

        <aside className="hidden space-y-5 lg:block">
          {/* ⭐ CINQ ZÉROS EN MOINS À L'ARRIVÉE (09/09/2026) — même raison que
              le tableau de bord de téléphone plus haut : « Score 0.0/20 ·
              Points 0/0 · Bonnes réponses 0 · Questions faites 0 » est un
              bulletin vierge, et il s'affichait avant que l'élève ait eu la
              moindre occasion de répondre. Les micro-compétences, elles,
              RESTENT : elles annoncent le programme au lieu de noter. */}
          {nbTentatives > 0 ? (
            <SidebarCard title="Tableau de bord">
              <div className="grid gap-3">
                <StatLine label="Score" value={`${scoreSeanceSur20}/20`} />
                <StatLine label="Temps" value={formatDuration(elapsedSeconds)} />
                <StatLine label="Points" value={`${earnedPoints}`} />
                <StatLine label="Bonnes réponses" value={`${bonnesReponses}`} />
                <StatLine label="Questions faites" value={`${nbTentatives}`} />
              </div>
            </SidebarCard>
          ) : null}

          <SidebarCard title={`Micro-compétences : ${notionLabel(notion, classe, matiere)}`}>
            <div className="mb-3 text-xs text-slate-500">
              Clique sur une micro-compétence pour voir le détail.
            </div>

            {/* La case de chaque micro : 1 = elle tombe dans la séance. */}
            <div className="mb-3 rounded-2xl border border-indigo-200 bg-indigo-50 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-black text-indigo-900">
                  🎯 Micros de la séance :{" "}
                  {microsChoisis ? microsChoisis.length : notionMicros.length}/
                  {notionMicros.length}
                </p>
                <button
                  type="button"
                  onClick={() => toutesLesMicros(!!microsChoisis)}
                  className="text-[11px] font-bold text-indigo-700 underline hover:text-indigo-900"
                >
                  {microsChoisis ? "Tout cocher" : "Tout décocher"}
                </button>
              </div>
              <p className="mt-1 text-[11px] text-indigo-800">
                Coche celles du contrôle : le coach (simple et complet) ne pose
                plus que celles-là.
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={lancerAvecMicrosChoisies}
                  disabled={busy}
                  className="rounded-xl bg-indigo-600 px-2 py-2 text-xs font-black text-white shadow hover:bg-indigo-500 disabled:opacity-50"
                >
                  ▶ Lancer
                </button>
                <button
                  type="button"
                  onClick={() => void copierLienEleves()}
                  className="rounded-xl border border-indigo-300 bg-white px-2 py-2 text-xs font-black text-indigo-800 shadow-sm hover:bg-indigo-100"
                >
                  {lienCopie ? "✓ Lien copié" : "🔗 Lien élèves"}
                </button>
              </div>
              {/* 📤 24/11 — le prof envoie CETTE séance (micros cochées) à sa
                  classe : « Mes classes » s'ouvre avec la séance prête. */}
              {(eleve?.type_utilisateur === "prof" || eleve?.type_utilisateur === "aed") && (
                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/prof/classes?seance=${encodeURIComponent(adresseAvecMicros("simple"))}&titre=${encodeURIComponent(notion ? notionLabel(notion, classe, matiere) : "exercices du coach")}`
                    )
                  }
                  className="mt-2 block w-full rounded-xl bg-violet-700 px-2 py-2 text-center text-xs font-black text-white shadow hover:bg-violet-800"
                >
                  📤 Envoyer à ma classe
                </button>
              )}
            </div>

            <div className="space-y-2">
              {notionMicros.map((microId) => {
                const status = microStatuses[microId] ?? "idle";
                const score = microScores[microId] ?? {
                  attempts: 0,
                  success: 0,
                  earnedPoints: 0,
                  possiblePoints: 0,
                };
                const isActive = activeMicroId === microId;
                const isOpen = expandedMicroId === microId;
                const choisie = microEstChoisie(microId);

                return (
                  <div
                    key={microId}
                    className={`flex items-start rounded-2xl border shadow-sm ${statusClasses(
                      status
                    )} ${isActive ? "ring-2 ring-slate-900/20" : ""} ${
                      choisie ? "" : "opacity-45"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={choisie}
                      onChange={() => basculerMicroChoisie(microId)}
                      aria-label={`Séance : ${microLabel(microId, classe, matiere)}`}
                      className="ml-3 mt-2.5 h-4 w-4 shrink-0 accent-indigo-600"
                    />
                    <div className="min-w-0 flex-1">
                    {/* Ligne repliée : une seule ligne, détail au clic. */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMicroId(isOpen ? null : microId)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left"
                    >
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                        {microLabel(microId, classe, matiere)}
                      </span>
                      <span className="shrink-0 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold shadow-sm">
                        {statusLabel(status)}
                      </span>
                      <span
                        className={`shrink-0 text-xs transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      >
                        ▾
                      </span>
                    </button>

                    {isOpen ? (
                      <div className="space-y-2 px-3 pb-3">
                        <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold text-slate-700">
                          <div className="rounded-xl bg-white/70 px-2 py-1">
                            Score :{" "}
                            {scoreOn20(score.success, score.attempts)}
                          </div>
                          <div className="rounded-xl bg-white/70 px-2 py-1">
                            Réussites : {score.success}/{score.attempts}
                          </div>
                          <div className="rounded-xl bg-white/70 px-2 py-1">
                            Points : {score.earnedPoints} ⭐
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleMicroClick(microId)}
                          disabled={busy || wrongAnswerPanelOpen || !choisie}
                          className="w-full rounded-xl bg-slate-900 px-3 py-2 text-xs font-black text-white shadow hover:bg-slate-800 disabled:opacity-50"
                        >
                          S’entraîner sur cette compétence
                        </button>
                      </div>
                    ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </SidebarCard>

          <SidebarCard title="Badges gagnés">
            {visibleProgress.unlockedStars.length === 0 ? (
              <p className="text-sm text-slate-500">Aucun badge pour le moment.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {visibleProgress.unlockedStars.map((star) => (
                  <span
                    key={star.id}
                    className="rounded-full bg-amber-100 px-3 py-2 text-xs font-bold text-amber-900"
                  >
                    ⭐ {studentBadgeLabel(star)}
                  </span>
                ))}
              </div>
            )}
          </SidebarCard>

          <SidebarCard title="Repères">
            <div className="space-y-2 text-sm text-slate-700">
              <p>• Ton score sur 20 compte tes bonnes réponses, quelles que soient les étoiles.</p>
              <p>• Plus une mission a d’étoiles, plus elle rapporte de points ⭐.</p>
              <p>• Tu peux choisir la mission qui te paraît la plus adaptée.</p>
              <p>• En coaching, un indice peut apparaître pour t’aider.</p>
              <p>• Certaines missions affichent une figure.</p>
            </div>
          </SidebarCard>
        </aside>
      </div>
    </div>
    {calculatriceAutorisee && <BoiteAOutils />}
  </main>
);
}

// Isole la « Conclusion : … » d'une explication structurée (Définition / Méthode
// / Calcul / Conclusion) pour n'afficher que l'essentiel par défaut. Si le
// format n'est pas reconnu, on garde le texte entier comme résumé.
function extractConclusion(explanation: string): {
  brief: string;
  full: string;
  hasMore: boolean;
} {
  const full = (explanation || "").trim();
  const m = full.match(/Conclusion\s*:\s*([\s\S]*)$/i);
  // Les banques écrivent « Conclusion : c'est 5. » : seule, la phrase garde sa majuscule.
  let conclusion = m ? m[1].trim() : full;
  /* ⚠️ 24/11/2026 — ~500 explications de 6e finissent par « Conclusion : on
     garde la réponse obtenue. » : seule, la phrase ne dit rien à l'élève qui
     s'est trompé. On montre alors le paragraphe « Calcul : … », qui contient
     le vrai raisonnement (« Cent vingt-trois signifie 100 + 20 + 3… »). */
  if (/^on garde la réponse obtenue\.?$/i.test(conclusion)) {
    const calcul = full.match(/Calcul\s*:\s*([\s\S]*?)\n\s*\n\s*Conclusion/i);
    if (calcul && calcul[1].trim()) conclusion = calcul[1].trim();
  }
  const brief = conclusion.charAt(0).toUpperCase() + conclusion.slice(1);
  return { brief, full, hasMore: full.length > 0 && conclusion !== full };
}

type CoachContext = {
  codeEtablissement: string;
  codeUtilisateur: string;
  classe: string;
  notionLabel: string;
  // Ressources internes proposées après la réponse de l'IA (entraînements ciblés).
  suggestions: { label: string; microId: string }[];
  /* ⛔ 23/11/2026 — RÉVISER SANS QUITTER LA SÉANCE. Les pastilles « 🎯 » étaient
     des liens <a href> vers /coach/serie?…&microId=… : un clic rechargeait la
     page, la séance repartait de zéro sur « Prêt pour une question ? », score et
     série perdus. Les élèves de Frédéric : « après une réponse fausse, on est
     sorti du coach ». Elles sautent désormais vers la micro DANS la séance. */
  onReviser: (microId: string) => void;
};

// « Demande une explication » : à la demande, l'IA explique l'erreur précise
// de l'élève et il peut rebondir. RGPD : on envoie la classe, JAMAIS le prénom.
function CoachErrorHelp({
  question,
  userAnswer,
  explanation,
  coach,
}: {
  question: TutorQuestionOption;
  userAnswer: string;
  explanation: string;
  coach: CoachContext;
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<
    { role: "coach" | "eleve"; content: string }[]
  >([]);
  const [followup, setFollowup] = useState("");
  const [loading, setLoading] = useState(false);

  const canAsk = Boolean(coach.codeEtablissement && coach.codeUtilisateur);
  const expectedAnswer =
    question.expected && question.expected.length > 0
      ? reponseAffichee(question.expected)
      : "";

  async function ask(studentQuestion: string, showUser: boolean) {
    if (showUser) {
      setMessages((prev) => [...prev, { role: "eleve", content: studentQuestion }]);
    }
    setLoading(true);
    try {
      const res = await fetch("/api/parcours/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // RGPD : classe envoyée, JAMAIS le prénom/nom de l'élève.
          codeEtablissement: coach.codeEtablissement,
          codeUtilisateur: coach.codeUtilisateur,
          classe: coach.classe,
          notionId: question.notionId,
          notionLabel: coach.notionLabel,
          questionText: question.text,
          studentAnswer: userAnswer || "Aucune réponse",
          expectedAnswer,
          explanation,
          studentQuestion,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        answer?: string;
        error?: string;
        quota?: boolean;
      };
      // ⛔ 18/11 : plafond des questions à l IA atteint → le message dit « reviens demain », jamais d offre.
      if (res.status === 429 && data.quota && data.error) {
        const quota = data.error;
        setMessages((prev) => [...prev, { role: "coach", content: quota }]);
        return;
      }
      if (!res.ok || !data.answer) throw new Error(data.error ?? "indisponible");
      setMessages((prev) => [...prev, { role: "coach", content: data.answer! }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "coach",
          content:
            "Je n'arrive pas à répondre pour le moment. Réessaie dans un instant.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function start() {
    setOpen(true);
    if (messages.length === 0) {
      void ask(
        "Aide-moi à comprendre mon erreur et ce que je dois corriger.",
        false
      );
    }
  }

  function submitFollowup() {
    const t = followup.trim();
    if (!t || loading) return;
    setFollowup("");
    void ask(t, true);
  }

  if (!open) {
    return (
      <div className="flex justify-center">
        <button
          type="button"
          onClick={start}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 via-emerald-500 to-orange-400 px-5 py-2.5 text-sm font-black text-white shadow-md transition hover:brightness-105"
        >
          🙋 Ti Margo t&rsquo;explique ton erreur
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[28px] border border-cyan-200 bg-[#05213f] p-4 text-white shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-black">🙋 Ti Margo t&rsquo;explique ton erreur</span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold hover:bg-white/30"
        >
          ✕
        </button>
      </div>

      {!canAsk ? (
        <p className="text-sm font-semibold text-white/80">
          {/* 19/11/2026 : visiteur sans compte → pas d'aide de Ti Margo (texte validé). */}
          {/* Nouvel onglet : l'inscription ne doit pas faire perdre la séance en cours. */}
          <a href={AIDE_IA.lienInscription} target="_blank" rel="noopener" className="underline">{AIDE_IA.messageVisiteur}</a>
        </p>
      ) : (
        <>
          <div className="space-y-2">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-2xl px-3 py-2 text-sm font-semibold leading-relaxed ${
                  m.role === "coach"
                    ? "bg-white/10 text-white/90"
                    : "ml-6 bg-emerald-500/30 text-white"
                }`}
              >
                <div>{m.content}</div>
                {m.role === "coach" ? (
                  <ListenButton
                    text={textePourLaVoix(m.content)}
                    className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-cyan-200 hover:bg-white/20"
                  />
                ) : null}
              </div>
            ))}
            {loading ? (
              <div className="rounded-2xl bg-white/10 px-3 py-2 text-sm text-white/60">
                Je réfléchis…
              </div>
            ) : null}
          </div>

          {messages.some((m) => m.role === "coach") &&
          coach.suggestions.length > 0 ? (
            <div className="mt-3 rounded-2xl bg-white/5 p-3">
              <p className="mb-2 text-xs font-black uppercase tracking-wide text-cyan-300">
                📚 EleveAI te propose de réviser
              </p>
              <div className="flex flex-wrap gap-2">
                {coach.suggestions.map((s) => (
                  <button
                    type="button"
                    key={s.microId}
                    onClick={() => coach.onReviser(s.microId)}
                    className="rounded-full bg-emerald-500/20 px-3 py-1.5 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/30"
                  >
                    🎯 {s.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-3 flex gap-2">
            <input
              value={followup}
              onChange={(e) => setFollowup(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submitFollowup();
                }
              }}
              placeholder="Pose une question au coach…"
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm font-semibold text-white placeholder-white/40 outline-none focus:border-emerald-400 disabled:opacity-50"
            />
            <button
              type="button"
              onClick={submitFollowup}
              disabled={!followup.trim() || loading}
              className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-black text-white disabled:opacity-40"
            >
              Envoyer
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function WrongAnswerPanel({
  question,
  userAnswer,
  explanation,
  onContinue,
  coach,
  boutonFlottant = false,
}: {
  question: TutorQuestionOption;
  userAnswer: string;
  explanation: string;
  onContinue: () => void;
  coach?: CoachContext;
  /** Mode simple : « Question suivante → » flotte déjà en bas à droite. */
  boutonFlottant?: boolean;
}) {
  const [showDetail, setShowDetail] = useState(false);

  const correctAnswer =
    question.expected && question.expected.length > 0
      ? reponseAffichee(question.expected)
      : "—";

  const { brief, full, hasMore } = extractConclusion(explanation);

  return (
    <div className="space-y-4">
      <div className="rounded-[28px] border border-sky-200 bg-[#f5f7fa] p-6 text-center">
        {/* ⭐ TI MARGO À LA PLACE DU ROBOT (18/08/2026). Un émoji robot annonçait
            l'erreur — or ce n'est pas une machine qui accompagne l'élève ici,
            c'est le margouillat de l'accueil, des cahiers et des vidéos. Le
            robot reste sur l'explication IA plus bas : celui-là EST une IA, et il
            doit se dire.
            « Hmm… pas tout à fait » est parti avec lui : la phrase devient un
            mensonge quand l'élève a répondu au hasard, et un élève le sent.
            « Ce n'est pas encore ça » reste vrai dans tous les cas, et le
            « encore » laisse la porte ouverte — du CP à la Terminale.
            ⚠️ `ti-margo-112.webp` (4,8 Ko) et non `ti-margo.png` (163 Ko pour
            un dessin de 56 px), avec `unoptimized` : ce bandeau naît au moment
            où l'élève se trompe, donc l'image se télécharge à cet instant
            précis. On lui sert un fichier déjà à la bonne taille, sans passer
            par l'optimiseur Vercel — le vrai dessin au prix d'un émoji. */}
        <div className="flex items-center justify-center gap-2">
          <Image
            src="/cahier-vacances/ti-margo-112.webp"
            alt="Ti Margo, le margouillat d'EleveAI"
            width={90}
            height={112}
            unoptimized
            className="h-9 w-auto md:h-10"
          />
          <h2 className="text-2xl font-light tracking-tight text-sky-500 md:text-3xl">
            Ce n’est pas encore ça
          </h2>
        </div>

        {/* ⭐⭐ L'ÉNONCÉ REVIENT SOUS LES YEUX (18/08/2026, idée de Frédéric).
            Le bandeau remplaçait la question : l'élève lisait « la bonne réponse
            était : alors » sans plus voir de quoi on parlait, et la correction
            courte du CP — « Le mot est "alors" » — devenait illisible. C'est le
            défaut qui a lancé cette session, sur une capture de Langage oral.
            L'ordre compte : la question, PUIS la réponse. L'inverse demanderait
            à l'élève de retenir une réponse avant de savoir à quoi elle répond.
            Ti Margo et le titre ont maigri d'un cran pour lui faire la place —
            le bandeau ne grandit donc pas, il se réorganise.
            ⚠️ `whitespace-pre-line` : les énoncés portent leurs propres retours
            à la ligne (« On te dit :\n« … » »), et sans lui tout se recollait en
            un seul paragraphe. `MarkdownMath` parce qu'un énoncé de maths
            contient des formules — sinon on afficherait le LaTeX brut.
            ⏳ La FIGURE ne revient pas : le canvas se dessine dans la vue
            parente, ce panneau ne le reçoit pas. Sur une question de géométrie
            (« quelle est l'aire de ce triangle ? »), le rappel reste donc
            incomplet. */}
        {question.text ? (
          <div className="mx-auto mt-4 max-w-2xl rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left">
            {/* ⚠️ LISIBLE PAR L'ENFANT, pas une note de bas de page (Frédéric).
                C'était `text-sm` en gris : la taille qu'on donne à un détail
                juridique. Un CP doit pouvoir RELIRE sa question — même corps
                que l'énoncé du tutor, même noir. Ti Margo a maigri pour ça. */}
            <MarkdownMath className="whitespace-pre-line text-base font-semibold leading-7 text-slate-900 md:text-lg">
              {question.text}
            </MarkdownMath>
          </div>
        ) : null}

        <div className="mt-4 text-base font-medium text-slate-500">
          La bonne réponse était :
        </div>
        {/* ⚠️ UN MOT LONG OU UNE FORMULE NE DOIT PAS ÉLARGIR LA PAGE (06/11/2026) : capture à 375 px,
            « Perpendiculaires » en text-3xl poussait la page jusqu'à 459 px. Le corps suit la longueur,
            et le cadre ne dépasse jamais sa colonne. */}
        <div
          className={`mt-2 inline-flex min-w-[88px] max-w-full items-center justify-center overflow-x-auto rounded-2xl border-2 border-lime-400 bg-white px-5 py-2 font-bold text-lime-700 shadow-sm [overflow-wrap:anywhere] ${
            correctAnswer.length > 24 ? "text-lg" : correctAnswer.length > 12 ? "text-2xl" : "text-3xl"
          }`}
        >
          <MarkdownMath inline>{correctAnswer}</MarkdownMath>
        </div>

        {/* ⛔ LA RÉPONSE DE L'ÉLÈVE SE REND COMME L'AUTRE (12/09/2026).
            Frédéric, capture à l'appui sur la dérivée d'une somme : la bonne
            réponse s'affichait composée — f′ = u′ + v′ — et juste en dessous
            « Ta réponse : $f' = u' + v$ », en code source, dollars compris. Il
            a conclu que le coach n'avait pas pris sa réponse « parce qu'il y a
            des $ ». La correction était juste — il avait cliqué le piège sans
            le prime sur v —, mais on ne pouvait pas le VOIR : comparer du math
            composé à du LaTeX brut ne compare rien. */}
        {userAnswer ? (
          <div className="mt-3 text-sm font-semibold text-slate-400">
            Ta réponse : <MarkdownMath inline>{paveEnMath(userAnswer)}</MarkdownMath>
          </div>
        ) : null}
      </div>

      <div className="rounded-[28px] border border-violet-200 bg-white p-5 shadow-sm">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-sm font-bold uppercase tracking-wide text-orange-500">
            Explication
          </span>
          <div className="flex items-center gap-2">
            <ListenButton text={textePourLaVoix(showDetail ? full : brief)} />
            {hasMore ? (
              <button
                type="button"
                onClick={() => setShowDetail((v) => !v)}
                className="rounded-full border border-violet-200 px-3 py-1 text-xs font-bold text-violet-600 hover:bg-violet-50"
              >
                {showDetail ? "Masquer le détail" : "Voir le détail"}
              </button>
            ) : null}
          </div>
        </div>
        <MarkdownMath className="whitespace-pre-line text-[15px] leading-7 text-slate-900">
          {showDetail
            ? full
            : brief || "Relis l’énoncé et compare bien les nombres."}
        </MarkdownMath>
      </div>

      {coach ? (
        <CoachErrorHelp
          question={question}
          userAnswer={userAnswer}
          explanation={explanation}
          coach={coach}
        />
      ) : null}

      {/* ⚠️ 24/11/2026 — en mode simple, le bouton flottant suffit : sur
          téléphone, les deux « Question suivante » se chevauchaient en bas
          de l'écran. Sur ordinateur, celui-ci reste (le flottant est loin). */}
      <div className={boutonFlottant ? "hidden justify-center sm:flex" : "flex justify-center"}>
        <ContinueButton onClick={onContinue} />
      </div>
    </div>
  );
}

function ContinueButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-md bg-lime-500 px-6 py-3 text-base font-bold text-white shadow hover:bg-lime-600"
    >
      Question suivante
    </button>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm">
      {children}
    </div>
  );
}

function SidebarCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-sm">
      <h2 className="mb-3 text-base font-black text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

  function HeroStat({
    title,
    value,
    icon,
  }: {
    title: string;
    value: string;
    icon: string;
  }) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 shadow-sm sm:px-4">
        <div className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
          <span>{icon}</span>
          <span>{title}</span>
        </div>
        <div className="text-xl font-black text-slate-900 sm:text-2xl">
          {value}
        </div>
      </div>
    );
  }

function StatLine({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const styles: Record<string, string> = {
    Score: "bg-gradient-to-r from-sky-400 to-blue-500 text-white",
    Temps: "bg-gradient-to-r from-violet-400 to-purple-500 text-white",
    Points: "bg-gradient-to-r from-emerald-400 to-green-500 text-white",
    "Bonnes réponses":
      "bg-gradient-to-r from-green-400 to-emerald-600 text-white",
    "Questions faites":
      "bg-gradient-to-r from-amber-400 to-orange-500 text-white",
  };

  const icons: Record<string, string> = {
    Score: "🎯",
    Temps: "⏱️",
    Points: "⭐",
    "Bonnes réponses": "✅",
    "Questions faites": "📊",
  };

  return (
    <div
      className={`flex items-center justify-between rounded-2xl px-4 py-3 shadow-md ${
        styles[label] ?? "bg-slate-200"
      }`}
    >
      <span className="flex items-center gap-2 text-sm font-semibold">
        <span>{icons[label] ?? "📌"}</span>
        {label}
      </span>

      <span className="text-lg font-extrabold">{value}</span>
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <label className="mb-2 block text-xs font-semibold text-slate-600">
      {children}
    </label>
  );
}

function GamePill({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-full bg-white/15 px-3 py-1 text-xs font-black text-white ring-1 ring-white/20 backdrop-blur-sm">
      {children}
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-700">
      {children}
    </span>
  );
}
