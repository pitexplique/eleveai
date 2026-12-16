"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import AudioBoost from "@/components/AudioBoost";
import { MarkdownMath } from "@/components/MarkdownMath";
import {
  buildReadableQuestion,
  speakText,
  speechLangForMatiere,
  textePourLaVoix,
} from "./ListenButton";
import type { Classe, Matiere } from "@/lib/tutor-v4/catalog";
import type { CanvasFigure, TutorMode, TutorQuestionOption } from "@/lib/tutor-v4/types";
import BoutonVideoCompetence from "./BoutonVideoCompetence";
import BoutonSimulateurCompetence from "./BoutonSimulateurCompetence";
import AQuoiCaSert from "./AQuoiCaSert";
import PaveNumerique from "./PaveNumerique";
import PaveLycee from "./PaveLycee";
import ScenePlanche from "./ScenePlanche";
import { clavierReponse, paveLycee } from "@/lib/tutor-v4/paveNumerique";

type TutorSimpleViewProps = {
  classe: Classe;
  matiere: Matiere;
  notionLabel: string;
  microLabel?: string;
  currentQuestion: TutorQuestionOption | null;
  answer: string;
  setAnswer: (value: string) => void;
  busy: boolean;
  feedback: string;
  /* ⭐⭐ 27/11/2026 — LE DÉMARRAGE RATÉ A SON PROPRE CANAL.
     `feedback` n'est rendu que dans la branche « une question est à
     l'écran » : quand `POST /api/coach/start` échouait, il n'y avait aucune
     question, donc aucun message, donc un bouton « Commencer » qui ne faisait
     rien. Celui-ci s'affiche dans la branche d'accueil, à côté du bouton. */
  erreurDemarrage?: string | null;
  remediationBanner?: ReactNode;
  // Accessibilité (élèves déficients visuels) : bouton d'écoute de la question +
  // bascule « lecture auto » de l'énoncé/correction.
  questionListenButton?: ReactNode;
  /* La pastille « Fiche de cours », quand la notion en a une. Elle arrive
     construite (comme `questionListenButton`) : la vue simple ne connaît ni le
     registre des fiches ni les alias d'une classe à l'autre. Elle se pose dans
     la rangée de pastilles de l'énoncé — aucune ligne en plus. */
  ficheLink?: ReactNode;
  autoRead: boolean;
  onToggleAutoRead: () => void;
  wrongAnswerPanel: ReactNode;
  wrongAnswerPanelOpen: boolean;
  score: string;
  // Points ⭐ gagnés (1 à 5 par question juste selon ses étoiles), à côté
  // du score /20 qui, lui, ne compte que les bonnes réponses.
  points: number;
  elapsedTime: string;
  questionsDone: number;
  currentStar: number;
  mode: TutorMode;
  streak: number;
  classBoard: boolean;
  onToggleClassBoard: () => void;
  notion: string;
  notionOptions: { id: string; label: string }[];
  onSelectNotion: (notionId: string) => void;
  onPrevNotion: () => void;
  onNextNotion: () => void;
  renderCanvas: (question: TutorQuestionOption) => ReactNode;
  /** ⭐ 15/12/2026 — dessine une figure seule : les réponses en images (`choixDessins`). */
  renderFigure?: (figure: CanvasFigure) => ReactNode;
  onBackCoach: () => void;
  onSwitchToComplete: () => void;
  onStart: () => void;
  onSubmit: () => void;
  onQcmClick: (choice: string) => void;
  onInputKeyDown: (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  // Ligne discrète sur l'enregistrement automatique (comme en mode complet).
  etatEnregistrement: ReactNode;
  /** 📝 / 🏋️ en haut, dans la barre de mission (24/11/2026). */
  choixSeance?: ReactNode;
  /** 🎉 à 10 réponses enregistrées (élève connecté) : rappel sous les scores, sur PC. */
  bravoResultats?: boolean;
};

/* ⭐ 11/12/2026 — Frédéric : « adapte le même système de la terminale jusqu'au CP » :
   la scène planche dans toutes les classes ; au lycée, Ti Margo sobre (petit, immobile). */
const CLASSES_PLANCHE = new Set(["ps", "ms", "gs", "cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e", "seconde", "premiere", "premiere-spe", "stmg", "terminale-spe"]);
const CLASSES_LYCEE = new Set(["seconde", "premiere", "premiere-spe", "stmg", "terminale-spe"]);
/* ⭐ 15/12/2026 — la grande section a le son d'office, comme le CP : l'enfant ne lit pas. */
const CYCLE_2_COACH = new Set(["ps", "ms", "gs", "cp", "ce1", "ce2"]);
/* ⭐ 11/12/2026 — Frédéric : « fais pareil pour toutes les notions de 6e » :
   la scène planche (ScenePlanche.tsx) vaut pour TOUTE la 6e ; puis « fais
   pareil pour la 5e » : toute la 5e aussi. */

function classLabel(classe: Classe) {
  return classe === "terminale-spe" ? "Terminale spé" : classe.toUpperCase();
}

function matiereLabel(matiere: Matiere) {
  if (matiere === "francais") return "Français";
  if (matiere === "english-maths") return "English Maths";
  if (matiere === "economie") return "Economie";
  if (matiere === "espagnol") return "Espagnol";
  if (matiere === "ia") return "IA";
  return "Maths";
}

function starsLabel(level: number) {
  return "⭐".repeat(Math.max(1, Math.min(5, level)));
}

export default function TutorSimpleView({
  classe,
  matiere,
  notionLabel,
  microLabel,
  currentQuestion,
  answer,
  setAnswer,
  busy,
  feedback,
  erreurDemarrage,
  remediationBanner,
  questionListenButton,
  ficheLink,
  autoRead,
  onToggleAutoRead,
  wrongAnswerPanel,
  wrongAnswerPanelOpen,
  score,
  points,
  elapsedTime,
  questionsDone,
  currentStar,
  mode,
  streak,
  classBoard,
  onToggleClassBoard,
  notion,
  notionOptions,
  onSelectNotion,
  onPrevNotion,
  onNextNotion,
  renderCanvas,
  renderFigure,
  onBackCoach,
  onSwitchToComplete,
  onStart,
  onSubmit,
  onQcmClick,
  onInputKeyDown,
  etatEnregistrement,
  choixSeance,
  bravoResultats = false,
}: TutorSimpleViewProps) {

  // Tailles agrandies en « affichage classe » (projection sans zoom).
  const boardQuestionClass = classBoard
    ? "text-3xl leading-relaxed sm:text-4xl"
    : "text-xl leading-8";
  const boardChoiceClass = classBoard ? "py-5 text-2xl sm:text-3xl" : "py-4 text-lg";
  const boardInputClass = classBoard ? "text-2xl sm:text-3xl" : "text-lg";
  const boardShortInputClass = classBoard ? "text-2xl sm:text-3xl" : "text-xl";

  // Accessibilité : à chaque nouvelle question, on déplace le focus sur l'énoncé
  // (porteur d'un aria-label complet : texte + choix) → le lecteur d'écran
  // annonce immédiatement la question et ses réponses possibles.
  const questionRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (currentQuestion && !wrongAnswerPanelOpen) {
      questionRef.current?.focus();
    }
  }, [currentQuestion?.id, wrongAnswerPanelOpen]);

  const speechLang = speechLangForMatiere(matiere);
  const readableQuestion = currentQuestion
    ? buildReadableQuestion(currentQuestion, speechLang)
    : "";
  // Rendu serveur : pas de synthèse vocale ; on attend le client pour montrer
  // les 🔊 des choix (sinon décalage d'hydratation).
  const [speechOk, setSpeechOk] = useState(false);
  // ⭐ 25/11/2026 — Sur téléphone, les outils secondaires (Mode complet,
  // Affichage classe, notions, bandeau Mission) se replient derrière « ⋯ ».
  const [outilsOuverts, setOutilsOuverts] = useState(false);
  useEffect(() => {
    setSpeechOk(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  /* ⛔ 23/11/2026 — LES MOTS NE DÉBORDENT PLUS DES CHOIX DU QCM.
     Frédéric, capture à l'appui : « le périmètre » sortait de sa case, « ce
     type d'affichage, les mots débordent souvent », du CP au collège. La règle
     d'avant comptait les lettres (≤ 14 → 4 par ligne) : elle ignorait la
     place réelle (lettre A, marges, 🔊 à côté, police Andika plus large au
     cycle 2, affichage classe en très gros). Désormais on MESURE : on pose le
     maximum de colonnes, et tant qu'un mot dépasse de sa case on passe à 2,
     puis à 1. On remesure quand la largeur change, quand la police arrive et
     quand les 🔊 apparaissent. En une colonne seulement, un mot trop long
     pour l'écran se coupe (avec un tiret) plutôt que de sortir. */
  const choixQcm =
    currentQuestion?.format === "qcm" ? (currentQuestion.choices ?? []) : [];
  const cleChoix = choixQcm.join("");
  const choixEnDessins = Boolean(currentQuestion?.choixDessins && renderFigure);
  const colonnesMax = choixEnDessins
    ? Math.min(3, Math.max(1, choixQcm.length === 4 ? 2 : choixQcm.length))
    : !choixQcm.every((c) => c.length <= 14)
    ? 1
    : choixQcm.length >= 4
      ? 4
      : Math.max(1, choixQcm.length);
  const grilleChoixRef = useRef<HTMLDivElement | null>(null);
  const [colonnesChoix, setColonnesChoix] = useState(colonnesMax);
  useLayoutEffect(() => {
    const grille = grilleChoixRef.current;
    if (!grille) return;
    const deborde = () =>
      Array.from(grille.querySelectorAll<HTMLElement>("[data-choix], [data-choix-texte]")).some(
        (el) => el.scrollWidth > el.clientWidth + 1,
      );
    const poser = (n: number) => {
      grille.style.gridTemplateColumns = `repeat(${n}, minmax(0, 1fr))`;
      grille.dataset.colonnes = String(n);
    };
    const ajuster = () => {
      let n = colonnesMax;
      poser(n);
      while (n > 1 && deborde()) {
        n = n > 2 ? 2 : 1;
        poser(n);
      }
      setColonnesChoix(n);
    };
    ajuster();
    let largeur = grille.clientWidth;
    const observateur = new ResizeObserver(() => {
      if (grille.clientWidth === largeur) return;
      largeur = grille.clientWidth;
      ajuster();
    });
    observateur.observe(grille);
    let vivant = true;
    document.fonts?.ready.then(() => {
      if (vivant) ajuster();
    });
    return () => {
      vivant = false;
      observateur.disconnect();
    };
  }, [cleChoix, colonnesMax, classBoard, speechOk, wrongAnswerPanelOpen]);

  /* ⭐ 08/10/2026 — « Lecture auto » devient « Coach sonore », et il se VOIT
     même éteint (bleu, pas blanc parmi les blancs) : c'est la porte d'entrée
     de l'élève qui lit mal. Rendu à deux endroits (ligne du téléphone, rangée
     du PC), un seul visible à la fois. */
  const boutonSonore = (
    <button
      type="button"
      onClick={onToggleAutoRead}
      aria-pressed={autoRead}
      title="Le coach lit à voix haute les questions, les réponses possibles et les corrections"
      className={`rounded-md border px-3 py-2 text-sm font-black shadow-sm ${
        autoRead
          ? "border-sky-600 bg-sky-600 text-white hover:bg-sky-500"
          : "border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100"
      }`}
    >
      {autoRead ? "🔊 Coach sonore : on" : "🔊 Coach sonore"}
    </button>
  );

  /* ⭐ 10/12/2026 — la scène planche : toute la 6e et la 5e (11/12), la 4e aussi
     (11/12, le même Ti Margo, préféré par sa fille à la version ado), ou partout avec `?planche=1` ; `?planche=0` la coupe. */
  const [plancheUrl, setPlancheUrl] = useState<string | null>(null);
  useEffect(() => {
    setPlancheUrl(new URLSearchParams(window.location.search).get("planche"));
  }, []);
  const planche =
    plancheUrl === "1" ||
    (plancheUrl !== "0" && CLASSES_PLANCHE.has(classe));
  // ⭐ 11/12/2026 — le CM2 aussi (Frédéric : « allume la planche pour le CM2 »),
  // puis du CP au CM1 (« Oui, allume ») : toute l'école et le collège jusqu'à la 4e.

  /* La zone de réponse (QCM, pavés, saisie), commune à la page habituelle
     et à la scène planche (ScenePlanche.tsx, 10/12/2026). */
  const renderReponse = (currentQuestion: TutorQuestionOption, planche: boolean) =>
    currentQuestion.format === "qcm" && currentQuestion.choices?.length ? (
                  <div
                    /* ⭐ 14/11/2026 — Frédéric : « les rangées verticales prennent
                       beaucoup de place, remplace-les par des lignes ». Des choix
                       courts (un nombre, « 12 € », « un cube ») se posent côte à
                       côte : 2 par ligne au téléphone, tous sur une ligne dès
                       qu'il y a la place. Une phrase longue garde sa ligne. */
                    ref={grilleChoixRef}
                    className="group/choix grid gap-3"
                    data-colonnes={colonnesChoix}
                    style={{ gridTemplateColumns: `repeat(${colonnesChoix}, minmax(0, 1fr))` }}
                    role="group"
                    aria-label="Réponses possibles : utilise Tab pour les parcourir, Entrée pour choisir"
                  >
                    {currentQuestion.choices.map((choice, index) => {
                      const lettre = ["A", "B", "C", "D", "E", "F"][index] ?? `${index + 1}`;
                      /* ⭐ LE CHOIX CLIQUÉ S'ALLUME AU CLIC (14/09/2026).
                         Frédéric : « quand je clique je dois cliquer plusieurs
                         fois ». Le premier clic partait bien, mais pendant la
                         seconde de correction les quatre boutons se grisaient
                         pareil : rien ne disait LEQUEL avait été pris, donc on
                         recliquait. Le choix envoyé reste plein et cerclé,
                         les autres s'effacent. `answer` porte déjà ce choix
                         (handleQcmClick), aucun état en plus. */
                      const enCours = busy && answer === choice;
                      /* ⭐ COACH SONORE (08/10/2026) — la voix dit « Réponse A,
                         … » : la lettre doit donc SE VOIR sur le bouton, sinon
                         l'élève qui ne lit pas ne sait pas lequel est « A ».
                         Et chaque choix s'écoute seul (🔊 à sa droite), pour
                         réentendre une réponse sans relancer toute la question. */
                      /* ⭐ 15/12/2026 — RÉPONSES EN IMAGES (grande section). Le
                         bouton montre le DESSIN, pas de lettre : l'enfant touche
                         l'image. Le texte du choix (« les poissons rouges »)
                         est dit par la voix et écrit en petit pour l'adulte. */
                      const figureChoix = renderFigure ? currentQuestion.choixDessins?.[choice] : undefined;
                      if (figureChoix && renderFigure) {
                        return (
                          <div key={`${choice}-${index}`} className="flex min-w-0 flex-col items-stretch gap-1">
                            <button
                              type="button"
                              data-choix=""
                              onClick={() => onQcmClick(choice)}
                              disabled={busy}
                              aria-label={choice}
                              aria-busy={enCours || undefined}
                              className={`flex min-h-[7rem] min-w-0 flex-col items-center justify-center gap-1 rounded-2xl border-4 bg-white p-2 shadow-sm ${
                                enCours
                                  ? "border-sky-500 ring-4 ring-sky-300"
                                  : "border-slate-300 hover:border-sky-400 hover:bg-sky-50 disabled:opacity-50"
                              }`}
                            >
                              <span className="pointer-events-none block w-full">{renderFigure(figureChoix)}</span>
                              <span className="text-xs font-semibold text-slate-500">{choice}</span>
                            </button>
                            {speechOk ? (
                              <button
                                type="button"
                                onClick={() => speakText(textePourLaVoix(choice, speechLang), speechLang)}
                                aria-label={`Écouter : ${choice}`}
                                title="Écouter"
                                className="rounded-lg border border-sky-200 bg-sky-50 py-1 text-xl text-sky-700 shadow-sm hover:bg-sky-100"
                              >
                                🔊
                              </button>
                            ) : null}
                          </div>
                        );
                      }
                      return (
                        <div
                          key={`${choice}-${index}`}
                          data-choix-planche={planche ? "" : undefined}
                          style={planche ? { animationDelay: `${0.25 + index * 0.35}s` } : undefined}
                          className="flex min-w-0 items-stretch gap-2"
                        >
                          <button
                            type="button"
                            data-choix=""
                            onClick={() => onQcmClick(choice)}
                            disabled={busy}
                            aria-label={`Réponse ${lettre} : ${choice}`}
                            aria-busy={enCours || undefined}
                            className={`flex min-w-0 flex-1 items-center justify-between gap-3 rounded-lg border px-4 text-left font-semibold text-slate-900 shadow-sm ${boardChoiceClass} ${
                              enCours
                                ? "border-sky-500 bg-sky-50 ring-2 ring-sky-400"
                                : "border-slate-300 bg-white hover:bg-sky-50 disabled:opacity-50"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <span
                                aria-hidden="true"
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-100 text-base font-black text-sky-700"
                              >
                                {lettre}
                              </span>
                              <span
                                data-choix-texte=""
                                className="min-w-0 group-data-[colonnes=1]/choix:hyphens-auto group-data-[colonnes=1]/choix:[overflow-wrap:anywhere]"
                              >
                                <MarkdownMath inline>{choice}</MarkdownMath>
                              </span>
                            </span>
                            {enCours ? (
                              <span
                                aria-hidden="true"
                                className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-sky-500 border-t-transparent"
                              />
                            ) : null}
                          </button>
                          {speechOk ? (
                            <button
                              type="button"
                              onClick={() =>
                                speakText(
                                  // « A : … » se dit dans toutes les langues du coach.
                                  `${lettre} : ${textePourLaVoix(choice, speechLang)}`,
                                  speechLang,
                                )
                              }
                              aria-label={`Écouter la réponse ${lettre}`}
                              title={`Écouter la réponse ${lettre}`}
                              className="flex w-12 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-xl text-sky-700 shadow-sm hover:bg-sky-100"
                            >
                              🔊
                            </button>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                ) : currentQuestion.format === "short" && paveLycee(classe, currentQuestion.expected[0]) ? (
                  /* ⭐ 26/11/2026 — le pavé du lycée (« − », « eˣ »). Voir PaveLycee.tsx. */
                  <PaveLycee
                    key={currentQuestion.id}
                    exp={paveLycee(classe, currentQuestion.expected[0])?.exp ?? false}
                    saisie={answer}
                    setSaisie={setAnswer}
                    onEnvoyer={onQcmClick}
                    disabled={busy}
                    grand={classBoard}
                  />
                ) : currentQuestion.format === "short" && currentQuestion.saisie === "pave" ? (
                  /* ⭐ 14/11/2026 — le pavé numérique enfant (façon IXL) : on
                     clique, on ne tape pas. Voir PaveNumerique.tsx. */
                  <PaveNumerique
                    key={currentQuestion.id}
                    attendue={currentQuestion.expected[0]}
                    classe={classe}
                    saisie={answer}
                    setSaisie={setAnswer}
                    onEnvoyer={onQcmClick}
                    disabled={busy}
                    grand={classBoard}
                  />
                ) : currentQuestion.format === "open" ? (
                  <div className="space-y-4">
                    <textarea
                      value={answer}
                      onChange={(event) => setAnswer(event.target.value)}
                      onKeyDown={onInputKeyDown}
                      disabled={busy}
                      rows={5}
                      aria-label="Ta réponse"
                      className={`w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-sky-500 ${boardInputClass}`}
                      placeholder="Ta réponse..."
                    />
                    <button
                      type="button"
                      onClick={onSubmit}
                      disabled={busy}
                      className="rounded-md bg-lime-500 px-8 py-3 text-base font-black text-white shadow-sm hover:bg-lime-600 disabled:opacity-60"
                    >
                      Valider
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <input
                      value={answer}
                      onChange={(event) => setAnswer(event.target.value)}
                      onKeyDown={onInputKeyDown}
                      disabled={busy}
                      aria-label="Ta réponse"
                      // Réponse = un nombre : clavier chiffres avec la virgule
                      // (voir clavierReponse, parcours élève du 24/11).
                      inputMode={clavierReponse(currentQuestion.expected[0])}
                      enterKeyHint="send"
                      autoComplete="off"
                      className={`w-full max-w-sm rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-sky-500 ${boardShortInputClass}`}
                      placeholder="Réponse"
                    />
                    <div>
                      <button
                        type="button"
                        onClick={onSubmit}
                        disabled={busy}
                        className="rounded-md bg-lime-500 px-8 py-3 text-base font-black text-white shadow-sm hover:bg-lime-600 disabled:opacity-60"
                      >
                        Valider
                      </button>
                    </div>
                  </div>
                );

  return (
    <main
      /* ⭐ Voir TutorV4Client : le cycle 2 lit dans la police de l'école. */
      data-cycle={CYCLE_2_COACH.has(classe) ? "2" : undefined}
      className="min-h-screen bg-gradient-to-b from-sky-100 via-cyan-50 to-emerald-100 px-3 py-4 text-slate-950 sm:px-5"
    >
      <div className="mx-auto max-w-6xl">
        {/* ⚠️ HORS APERÇU (27/08/2026) — la barre d'outils du mode simple, comme
            celle du mode complet. Identique sur toutes les captures (« Retour
            Coach · Mode complet · Affichage classe · Lecture auto »), elle ne
            dit rien de la notion et mangeait le haut de chaque aperçu.
            ⛔ Ne pas cacher la balise `header` côté script pour ça : elle sert
            de conteneur de CONTENU ailleurs sur le site, et c'est le bogue qui a
            amputé les 99 premières captures. C'est l'attribut qui désigne. */}
        <header
          className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          data-hors-apercu=""
        >
          {/* ⭐ LE RETOUR AU COACH PASSE À GAUCHE, EN ORANGE (18/08/2026).
              Frédéric : « en mode simple il n'y a pas la puce retour au coach »,
              puis « si il y a retour coach mais je le voyais pas ». Elle y
              était — blanche, quatrième d'une rangée de quatre boutons blancs
              identiques, à l'autre bout de la ligne. Or « Mode complet »,
              « Affichage classe » et « Lecture auto » règlent l'affichage et on
              reste ; celui-ci quitte l'entraînement. Rien ne l'en distinguait.
              Il prend donc la place et la couleur qu'il a dans le mode complet :
              premier à gauche, orange. Le même geste au même endroit dans les
              deux modes — on ne réapprend pas la page en changeant de mode.
              ⚠️ Aucune ligne ajoutée : il rejoint la ligne du fil d'Ariane, qui
              se tronque (`truncate`, `min-w-0`) au lieu de passer à la ligne sur
              téléphone. La page ne bouge pas d'un pixel. */}
          {/* ⭐ 25/11/2026 — LA QUESTION DANS LE PREMIER ÉCRAN DU TÉLÉPHONE.
              Parcours élève du 24/11 (375 px) : Retour, Mode complet,
              Affichage classe, Coach sonore, la liste des notions et le
              bandeau Mission poussaient la question à 600 px, le bouton
              Valider sous l'écran. Sur téléphone, une seule ligne : Retour,
              Coach sonore (la porte de l'élève qui lit mal) et « ⋯ », qui
              déplie le reste. Rien n'est supprimé, et à partir de 640 px
              (`sm:`) tout est affiché comme avant. */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onBackCoach}
              className="shrink-0 rounded-md bg-orange-500 px-3 py-2 text-sm font-black text-white shadow-sm hover:bg-orange-600"
            >
              ← Retour<span className="hidden sm:inline">&nbsp;Coach</span>
            </button>
            <div className="hidden truncate text-sm font-semibold text-slate-600 sm:block">
              {classLabel(classe)} &gt; {matiereLabel(matiere)} &gt; {notionLabel}
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-2 sm:hidden">
              {boutonSonore}
              <button
                type="button"
                onClick={() => setOutilsOuverts((v) => !v)}
                aria-expanded={outilsOuverts}
                aria-label={outilsOuverts ? "Masquer les autres outils" : "Autres outils : mode, affichage, notions"}
                className={`rounded-md border px-3 py-2 text-sm font-black shadow-sm ${
                  outilsOuverts
                    ? "border-slate-700 bg-slate-800 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span aria-hidden="true" className="inline-block min-w-[1.25rem] text-lg leading-5">{outilsOuverts ? "✕" : "⋯"}</span>
              </button>
            </div>
          </div>

          <div className={`${outilsOuverts ? "flex" : "hidden"} flex-wrap gap-2 sm:flex`}>
            {outilsOuverts ? (
              <div className="w-full truncate text-sm font-semibold text-slate-600 sm:hidden">
                {classLabel(classe)} &gt; {matiereLabel(matiere)} &gt; {notionLabel}
              </div>
            ) : null}
            <button
              type="button"
              onClick={onSwitchToComplete}
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              Mode complet
            </button>
            <button
              type="button"
              onClick={onToggleClassBoard}
              aria-pressed={classBoard}
              className={`rounded-md border px-3 py-2 text-sm font-bold shadow-sm ${
                classBoard
                  ? "border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-500"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {classBoard ? "🔍 Affichage classe : on" : "🔍 Affichage classe"}
            </button>
            <div className="hidden sm:block">{boutonSonore}</div>
          </div>
        </header>

        {/* Navigation entre notions : ◀ ▶ (ou flèches clavier), le changement
            démarre directement une nouvelle question. */}
        {notionOptions.length > 0 ? (
          <div className={`mb-4 ${outilsOuverts ? "flex" : "hidden"} items-center gap-2 sm:flex`}>
            <button
              type="button"
              onClick={onPrevNotion}
              disabled={busy || notionOptions.length < 2}
              aria-label="Notion précédente"
              title="Notion précédente (←)"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-black text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-40"
            >
              ◀
            </button>
            <select
              aria-label="Notion"
              value={notion}
              onChange={(e) => onSelectNotion(e.target.value)}
              disabled={busy}
              className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 outline-none focus:border-sky-500 disabled:opacity-60"
            >
              {notionOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={onNextNotion}
              disabled={busy || notionOptions.length < 2}
              aria-label="Notion suivante"
              title="Notion suivante (→)"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-black text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-40"
            >
              ▶
            </button>
          </div>
        ) : null}

        {/* Bandeau mission sur une seule ligne (identique au mode complet). */}
        {/* ⚠️ HORS APERÇU (27/08/2026) — scripts/capturer-apercus-coach.ts le
            retire avant de photographier, comme son jumeau du mode complet
            (TutorV4Client.tsx). Il est identique sur les 768 aperçus et ne dit
            rien de la notion ; dans un panneau de 380 px, il coûtait un tiers de
            l'image à ce qu'on vient justement montrer — l'exercice. */}
        <div
          className={`mb-4 ${outilsOuverts ? "flex" : "hidden"} flex-wrap items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-500 px-4 py-2 text-white shadow-sm sm:flex`}
          data-hors-apercu=""
        >
          <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold tracking-wide">
            MODE MISSION
          </span>
          <span className="text-lg font-black tracking-tight">
            {/* 24/11/2026 : « Tutor Maths V4 » était un nom de version, vu par les élèves. */}
            Le Coach · {matiereLabel(matiere)}
          </span>
          <div className="hidden flex-wrap items-center gap-2 sm:flex">
            <SimplePill>
              🎮 {mode === "evaluation" ? "Évaluation" : "Coaching"}
            </SimplePill>
            <SimplePill>⭐ {starsLabel(currentStar)}</SimplePill>
            <SimplePill>🔥 Série {streak}</SimplePill>
          </div>
          {choixSeance ? <div className="ml-auto">{choixSeance}</div> : null}
        </div>

        {remediationBanner}

        {/* ⭐ LA COLONNE DES SCORES N'EXISTE QU'UNE FOIS LE JEU COMMENCÉ
            (09/09/2026, même geste qu'en mode complet). « Questions 0 · Temps
            0:00 · Score 0/20 » accueillait un élève de primaire avec trois
            zéros sur lui-même, avant sa première réponse. La colonne — et donc
            la seconde colonne de la grille — n'apparaît qu'à la première
            tentative ; l'énoncé prend toute la largeur d'ici là. */}
        <div
          className={
            questionsDone > 0
              ? "grid gap-4 lg:grid-cols-[minmax(0,1fr)_120px]"
              : "grid gap-4"
          }
        >
          <section data-carte-question="" className="min-h-[520px] scroll-mt-20 rounded-2xl bg-white px-5 py-6 shadow-sm ring-1 ring-slate-200 sm:px-8 lg:px-12">
            {/* La leçon écrite est retirée le temps d'en revoir le principe :
                elle se construisait sur les items `fixed`. Reste la vidéo, et
                l’explication IA quand l'élève se trompe. */}
            {currentQuestion ? (
              /* ⚠️ HORS APERÇU (27/08/2026) — scripts/capturer-apercus-coach.ts
                 retire cette pastille avant de photographier. Elle reste sur le
                 site : c'est un raccourci utile QUAND ON TRAVAILLE. Mais dans un
                 aperçu de 380 px, ce rond bleu tombe entre le libellé de la
                 notion et l'énoncé, où il ne se lit ni comme un bouton ni comme
                 un dessin — juste comme une tache. Frédéric, 27/08 : « il faut
                 juste enlever une icône que je vois sur la 3e ligne ». */
              <div className="mb-5 flex flex-wrap items-center justify-center gap-2 empty:hidden" data-hors-apercu="">
                <BoutonVideoCompetence matiere={matiere} classe={classe} microId={currentQuestion.microId} notionId={currentQuestion.notionId} />
                <BoutonSimulateurCompetence classe={classe} notionId={currentQuestion.notionId} />
                <AQuoiCaSert matiere={matiere} classe={classe} notionId={currentQuestion.notionId} />
              </div>
            ) : null}

            {wrongAnswerPanelOpen ? (
              wrongAnswerPanel
            ) : currentQuestion && planche ? (
              /* ⭐ 10/12/2026 — la question posée comme une image de la planche
                 Ti Margo (voir ScenePlanche.tsx). */
              <div className="mx-auto max-w-6xl">
                <div className="mb-5 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-500">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">
                    Niveau {currentQuestion.meta.starLevel}
                  </span>
                  {ficheLink}
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                    {microLabel ?? "Entraînement"}
                  </span>
                </div>

                <ScenePlanche
                  grand={classBoard}
                  sobre={CLASSES_LYCEE.has(classe)}
                  tableau={
                    currentQuestion.canvas ? (
                      <div className="max-w-full overflow-x-auto rounded-lg bg-white p-2 shadow-md">
                        {renderCanvas(currentQuestion)}
                      </div>
                    ) : (
                      /* Sans dessin, l'énoncé s'écrit à la craie au tableau. */
                      <MarkdownMath className={`text-center font-black text-white ${classBoard ? "text-4xl" : "text-2xl sm:text-3xl"}`}>
                        {currentQuestion.text}
                      </MarkdownMath>
                    )
                  }
                  carte={
                    <>
                      <div
                        ref={questionRef}
                        tabIndex={-1}
                        role="group"
                        aria-label={`Question. ${readableQuestion}`}
                        className="outline-none"
                      >
                        {currentQuestion.canvas ? (
                          <MarkdownMath className={`mb-3 text-center font-bold text-slate-950 ${classBoard ? "text-2xl leading-snug" : "text-lg leading-snug"}`}>
                            {currentQuestion.text}
                          </MarkdownMath>
                        ) : null}
                      </div>
                      {questionListenButton ? (
                        <div className="mb-4 flex justify-center">{questionListenButton}</div>
                      ) : null}
                      {currentQuestion.audioSrc ? (
                        <div className="mb-4">
                          <AudioBoost
                            key={currentQuestion.audioSrc}
                            src={currentQuestion.audioSrc}
                            autoPlay
                            autoPlayDelay={autoRead ? 2600 : 120}
                            gain={3.5}
                          />
                        </div>
                      ) : null}
                      {currentQuestion.aDicter && speechOk ? (
                        <div className="mb-4 flex justify-center">
                          <button
                            type="button"
                            onClick={() => speakText(currentQuestion.aDicter ?? "", "fr", { rate: 0.8 })}
                            className="rounded-2xl border-2 border-sky-300 bg-sky-50 px-5 py-3 text-lg font-bold text-sky-700 shadow-sm hover:bg-sky-100"
                          >
                            🔊 Écoute le mot
                          </button>
                        </div>
                      ) : null}
                      {renderReponse(currentQuestion, true)}
                    </>
                  }
                />

                <div role="status" aria-live="assertive" className="mt-5">
                  {feedback ? (
                    <div className="rounded-lg bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                      <MarkdownMath>{feedback}</MarkdownMath>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : currentQuestion ? (
              <div className="mx-auto max-w-3xl">
                <div className="mb-5 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-500">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">
                    Niveau {currentQuestion.meta.starLevel}
                  </span>
                  {/* ⚠️ LA FICHE PASSE AVANT LE LIBELLÉ, ET CE N'EST PAS DU
                      GOÛT (09/09/2026). Placée après, elle tombait sous un
                      libellé de micro-compétence qui prend déjà deux lignes sur
                      un téléphone : mesuré à 375 px, la rangée passait de 84 à
                      116 px — la ligne en plus que Frédéric ne veut pas. Entre
                      « Niveau 1 » et la pastille il reste de la place ; c'est le
                      libellé, plus long, qui va à la ligne de toute façon. */}
                  {ficheLink}
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                    {microLabel ?? "Entraînement"}
                  </span>
                </div>

                <div
                  ref={questionRef}
                  tabIndex={-1}
                  role="group"
                  aria-label={`Question. ${readableQuestion}`}
                  className="outline-none"
                >
                  <MarkdownMath className={`mb-3 text-slate-950 ${boardQuestionClass}`}>
                    {currentQuestion.text}
                  </MarkdownMath>
                </div>

                {questionListenButton ? (
                  <div className="mb-5">{questionListenButton}</div>
                ) : null}

                {currentQuestion.audioSrc ? (
                  <div className="mb-6 rounded-2xl border border-sky-200 bg-sky-50 p-4">
                    <p className="mb-2 text-center text-xs font-bold uppercase tracking-wide text-sky-600">
                      🔊 Écoute et réponds
                    </p>
                    <AudioBoost
                      key={currentQuestion.audioSrc}
                      src={currentQuestion.audioSrc}
                      autoPlay
                      // Lecture auto active : on laisse la voix lire la consigne
                      // avant de jouer le mot (sinon le mp3 couvrait la lecture).
                      autoPlayDelay={autoRead ? 2600 : 120}
                      gain={3.5}
                    />
                  </div>
                ) : null}

                {currentQuestion.aDicter && speechOk ? (
                  /* ⭐ 28/11/2026 — la DICTÉE : le mot se dit, il ne s'écrit pas. */
                  <div className="mb-6 flex justify-center">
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
                  <div className="mb-6 overflow-x-auto rounded-xl bg-slate-50 p-3">
                    {renderCanvas(currentQuestion)}
                  </div>
                ) : null}

                {renderReponse(currentQuestion, false)}

                {/* Région live : le lecteur d'écran annonce le résultat tout seul.
                    Toujours présente dans le DOM pour que le changement soit lu. */}
                <div role="status" aria-live="assertive" className="mt-6">
                  {feedback ? (
                    <div className="rounded-lg bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                      <MarkdownMath>{feedback}</MarkdownMath>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <div className="mb-4 text-2xl font-black text-slate-900">
                  {erreurDemarrage ? "Ça n’a pas démarré" : "Prêt pour une question ?"}
                </div>

                {/* ⭐⭐ LE BOUTON INERTE, C’ÉTAIT ICI. Un démarrage qui échoue
                    laissait cette branche inchangée : même titre, même bouton,
                    aucun mot. L’élève croyait avoir mal cliqué et repartait.
                    `aria-live` pour que le lecteur d’écran l’annonce aussi. */}
                <div role="status" aria-live="assertive" className="w-full">
                  {erreurDemarrage ? (
                    <div className="mx-auto mb-5 max-w-md rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900">
                      {erreurDemarrage}
                    </div>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={onStart}
                  disabled={busy}
                  className="rounded-md bg-lime-500 px-8 py-3 text-base font-black text-white shadow-sm hover:bg-lime-600 disabled:opacity-60"
                >
                  {busy
                    ? "Préparation..."
                    : erreurDemarrage
                    ? "Réessayer"
                    : "Commencer"}
                </button>
              </div>
            )}
          </section>

          {questionsDone > 0 ? (
            <aside className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:block lg:space-y-0">
              <SimpleStat title="Questions" value={`${questionsDone}`} tone="green" />
              <SimpleStat title="Temps" value={elapsedTime} tone="blue" />
              {/* ⭐ 05/12/2026 — PAS DE NOTE SUR UNE SEULE RÉPONSE. Une première
                  erreur affichait « 0/20 » : la note (bonnes réponses ÷ questions
                  × 20) ne veut rien dire avant quelques questions, et elle
                  décourage. Elle apparaît à la 3e question. */}
              {questionsDone >= 3 ? <SimpleStat title="Score" value={`${score}/20`} tone="orange" /> : null}
              <SimpleStat title="Points ⭐" value={`${points}`} tone="amber" />
              {/* ⭐ 24/11/2026 — Sur PC, le « Bravo, 10 questions » du bas
                  tombait sous la ligne de flottaison : rappel ici, sous les
                  scores, où l'œil regarde. Sur téléphone, le bas suffit. */}
              {bravoResultats ? (
                <Link
                  href="/dashboard-eleve"
                  className="mt-2 hidden rounded-md bg-emerald-600 px-2 py-3 text-center text-sm font-black leading-tight text-white shadow-sm hover:bg-emerald-700 lg:block"
                >
                  🎉 Bravo !
                  <span className="mt-1 block text-xs font-bold underline">Voir mes résultats</span>
                </Link>
              ) : null}
            </aside>
          ) : null}
        </div>

        {etatEnregistrement ? <div className="mt-4">{etatEnregistrement}</div> : null}

        <div className="mt-3 text-center text-xs font-semibold text-slate-500">
          Progression automatique : niveau {Math.max(1, Math.min(5, currentStar))}
        </div>
      </div>
    </main>
  );
}

function SimplePill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-black text-white ring-1 ring-white/20 backdrop-blur-sm">
      {children}
    </span>
  );
}

function SimpleStat({
  title,
  value,
  tone,
}: {
  title: string;
  value: string;
  tone: "green" | "blue" | "orange" | "amber";
}) {
  const toneClass = {
    green: "bg-lime-500 text-white",
    blue: "bg-sky-500 text-white",
    orange: "bg-orange-500 text-white",
    amber: "bg-amber-400 text-slate-900",
  }[tone];

  return (
    <div className="overflow-hidden bg-white text-center shadow-sm ring-1 ring-slate-200 lg:mb-0">
      <div className={`${toneClass} px-2 py-2 text-xs font-black`}>{title}</div>
      <div className="px-2 py-4 text-2xl font-black text-slate-700">{value}</div>
    </div>
  );
}
