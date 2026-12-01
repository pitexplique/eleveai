/**
 * tutorEngineV4.ts
 *
 * Cœur du tuteur intelligent V4.
 * Version simplifiée :
 * - plus de choix manuel dys / standard / challenge
 * - plus de confiance déclarée côté élève
 * - progression pilotée par les réponses et la difficulté interne
 *
 * NOTE canvas :
 * Le moteur n'a pas besoin de logique spéciale pour les figures.
 * Il transporte simplement les questions construites par buildQuestionPair,
 * y compris leur éventuel champ `canvas`.
 */

import { randomUUID } from "crypto";

import {
  createSessionV4,
  getSessionV4,
  saveSessionV4,
} from "@/lib/tutor-v4/sessionStoreV4";

import { appliquerMasquage } from "@/lib/tutor-v4/micros-masquees";
import { updateStarLevel } from "@/lib/tutor-v4/starEngine";
import { updateLearnerProfile } from "@/lib/tutor-v4/profileEngine";
import { buildQuestionPair } from "@/lib/tutor-v4/questionPairBuilder";

import {
  loadKnowledge,
  loadMatrix,
  loadQuestionBank,
  initMastery,
  updateMastery,
  findMicro,
  findNotion,
  selectWeakestMicroInNotion,
  selectStrongPrereqMicro,
  selectStrongChildMicro,
  evaluateAnswer,
  guardFeedback,
} from "@/lib/tutor-v4/adapters";

import {
  isRemediationEnabled,
  rankPrerequisitesByFragility,
  diagnoseFromChoice,
  REMEDIATION_MAX_STEPS,
} from "@/lib/tutor-v4/remediation/diagnoseEngine";

import type {
  StartTutorV4Input,
  StartTutorV4Response,
  TutorSessionV4,
  AnswerTutorV4Response,
  TutorQuestionOption,
  TutorQuestionPair,
  HiddenStarState,
  HiddenStarId,
  VisibleProgress,
  LearnerProfile,
  DifficultyLevel,
  StarLevel,
  ErrorKind,
  KnowledgePack,
  KnowledgeMicroSkill,
  SkillMatrix,
  TutorBankItemV4,
  TutorMode,
  RevisionFocus,
} from "@/lib/tutor-v4/types";

// Fenêtre anti-répétition : nombre d'ids de questions récentes conservés pour
// éviter de reposer une question déjà vue. On garde large (≈12 derniers tours)
// car certaines banques sont petites (ex. anglais ≈ 10 items/micro-compétence) :
// une fenêtre courte rebouclait sur le même mot avant d'avoir épuisé le pool
// (retour du prof d'anglais, 30/06/2026). Voir buildQuestionPair (filtre + repli
// sur les moins récentes quand le pool est plus petit que la fenêtre).
const RECENT_QUESTION_WINDOW = 24;

/**
 * ⭐⭐ UN GÉNÉRATEUR UNIQUE SUFFIT, EN MODE COMPLET AUSSI (28/11/2026, accord
 * de Frédéric).
 *
 * Avant, ce réglage valait `isSimpleMode` : en mode complet, une micro dont la
 * banque n'a QU'UN item ne pouvait pas former de paire, et le moteur jetait
 * « Aucune paire disponible dans la notion X » — un 500, donc, et jusqu'au
 * 28/11 un bouton « Commencer » inerte.
 *
 * Mesuré avant le changement, 815 démarrages sur les 44 paires servies en mode
 * complet : **20 notions ne démarraient pas**, et **18 des 20 démarraient en
 * mode simple** — la signature exacte de l'item unique. (Les 2 autres,
 * `es_a2_adjectives` et `es_a2_time` en espagnol A2, n'ont aucun item : elles
 * ne sont pas concernées par ce réglage.)
 *
 * ⛔ CE N'EST PAS « SERVIR DEUX FOIS LA MÊME QUESTION », et c'est tout l'intérêt :
 * `questionPairBuilder.ts` n'accepte un item unique que s'il est
 * `kind === "template"`, c'est-à-dire un GÉNÉRATEUR, et il tire alors la seconde
 * option dans le MÊME gabarit en écartant l'empreinte de la première : deux
 * énoncés de la même famille, d'autres nombres. Un item FIGÉ unique reste
 * refusé — lui, il se dédoublerait à l'identique.
 *
 * ⛔ Et ça ne dégrade rien là où deux items existent : le builder ne regarde ce
 * cas qu'après avoir constaté `usable.length < 2`.
 *
 * ⏳ Le vrai rattrapage reste d'écrire les seconds items (101 micros en
 * première maths, comptés le 23/11 par `scripts/mesurer-items-par-micro.ts`) :
 * deux énoncés vraiment différents valent mieux que deux tirages d'un même
 * gabarit. Ce réglage empêche la panne, il ne remplace pas le contenu.
 */
/* Le type est annoté exprès : sans lui, TypeScript réduit la constante au
   littéral `true` et le `|| isSimpleMode` des points d'appel devient du code
   mort à ses yeux. On veut au contraire que repasser cette seule ligne à
   `false` restitue EXACTEMENT l'ancien comportement (simple seulement). */
const ACCEPTER_GABARIT_UNIQUE: boolean = true;

/**
 * Combien de questions on se rappelle D'UNE SÉANCE À L'AUTRE.
 *
 * ⚠️ 17/08/2026 — jusqu'ici, AUCUNE : `recentQuestionIds` repartait vide à
 * chaque `startTutorSessionV4`, si bien qu'un élève revenu le lendemain pouvait
 * retomber sur la question de la veille. Un coach sert justement à revenir :
 * sans mémoire longue, tout le volume d'une banque ne joue qu'à l'intérieur
 * d'une séance.
 *
 * 150 : de quoi couvrir plusieurs passages sur une même notion sans peser sur
 * ce que le client transporte. Le repli de `buildQuestionPair` (« les moins
 * récemment posées ») empêche l'impasse quand tout a été vu.
 */
const MEMOIRE_LONGUE_MAX = 150;

/**
 * Ce que le moteur doit éviter de reservir : la mémoire longue d'abord, la
 * séance en cours ensuite.
 *
 * L'ordre compte — `lastSeenIndex` lit la position comme une ancienneté, et le
 * repli sert les questions les moins récentes en premier. Ce qui vient d'une
 * séance passée doit donc précéder ce qui vient de celle-ci.
 */
function memoireDe(session: TutorSessionV4): string[] {
  return [...(session.seenQuestionIds ?? []), ...session.recentQuestionIds];
}

function createDefaultLearnerProfile(): LearnerProfile {
  return {
    preferences: {
      challengePreference: 50,
      guidancePreference: 50,
      shortTextPreference: 50,
      reunionThemePreference: 50,
      sportThemePreference: 50,
      cuisineThemePreference: 50,
      jeuxVideoThemePreference: 50,
    },
    pedagogy: {
      estimatedAutonomy: 50,
      estimatedNeedForSupport: 50,
      estimatedPersistence: 50,
    },
  };
}

function createDefaultHiddenStars(): HiddenStarState[] {
  return [
    {
      id: "starter",
      label: "Étoile de départ",
      description: "Tu as démarré ta progression.",
      unlocked: false,
    },
    {
      id: "confidence",
      label: "Étoile de confiance",
      description: "Tu progresses avec assurance.",
      unlocked: false,
    },
    {
      id: "regularity",
      label: "Étoile de régularité",
      description: "Tu réussis plusieurs étapes d’affilée.",
      unlocked: false,
    },
    {
      id: "autonomy",
      label: "Étoile d’autonomie",
      description: "Tu avances avec moins d’aide.",
      unlocked: false,
    },
    {
      id: "precision",
      label: "Étoile de précision",
      description: "Tes réponses deviennent plus justes.",
      unlocked: false,
    },
    {
      id: "perseverance",
      label: "Étoile de persévérance",
      description: "Tu continues malgré les difficultés.",
      unlocked: false,
    },
    {
      id: "theme_explorer",
      label: "Étoile d’exploration",
      description: "Tu explores plusieurs univers de questions.",
      unlocked: false,
    },
    {
      id: "micro_mastery",
      label: "Étoile de maîtrise",
      description: "Une micro-compétence commence à être bien maîtrisée.",
      unlocked: false,
    },
  ];
}

function createInitialVisibleProgress(): VisibleProgress {
  return {
    unlockedStars: [],
    lastUnlockedStar: undefined,
    encouragement: "Choisis une question pour commencer.",
    streak: 0,
    sessionStep: 0,
  };
}

function normalizeErrorKind(value: unknown): ErrorKind {
  if (
    value === "none" ||
    value === "careless" ||
    value === "conceptual" ||
    value === "format" ||
    value === "incomplete"
  ) {
    return value;
  }

  return "none";
}

function normalizeEstimatedUnderstanding(value: unknown): number | undefined {
  return typeof value === "number" ? value : undefined;
}

function unlockHiddenStar(
  session: TutorSessionV4,
  starId: HiddenStarId,
  reason: string
): HiddenStarState | undefined {
  const star = session.hiddenStars.find((s) => s.id === starId);
  if (!star || star.unlocked) {
    return undefined;
  }

  star.unlocked = true;
  star.unlockedAt = Date.now();

  session.visibleProgress.unlockedStars = session.hiddenStars.filter(
    (s) => s.unlocked
  );
  session.visibleProgress.lastUnlockedStar = star;

  session.audit.push({
    at: new Date().toISOString(),
    event: "hidden_star_unlocked",
    notionId: session.notionFocus,
    microId: session.microFocus,
    mode: session.mode,
    reason,
    flags: [],
  });

  return star;
}

function refreshVisibleProgress(
  session: TutorSessionV4,
  params: {
    success: boolean;
    usedHint: boolean;
  }
): void {
  let lastUnlocked: HiddenStarState | undefined;

  if (session.turnCount >= 1 && session.attempts.length >= 1) {
    lastUnlocked =
      unlockHiddenStar(session, "starter", "Première réponse envoyée.") ??
      lastUnlocked;
  }

  if (session.consecutiveSuccess >= 2) {
    lastUnlocked =
      unlockHiddenStar(
        session,
        "regularity",
        "Plusieurs réussites consécutives."
      ) ?? lastUnlocked;
  }

  if (session.consecutiveSuccess >= 3) {
    lastUnlocked =
      unlockHiddenStar(
        session,
        "confidence",
        "Réussites régulières sur plusieurs questions."
      ) ?? lastUnlocked;
  }

  if (params.success && !params.usedHint) {
    lastUnlocked =
      unlockHiddenStar(
        session,
        "autonomy",
        "Réussite sans aide explicite."
      ) ?? lastUnlocked;
  }

  if (!params.success && session.consecutiveErrors >= 2) {
    lastUnlocked =
      unlockHiddenStar(
        session,
        "perseverance",
        "L’élève continue malgré plusieurs erreurs."
      ) ?? lastUnlocked;
  }

  const currentMicroMastery = session.masteryByMicro[session.microFocus] ?? 0;
  if (currentMicroMastery >= 70) {
    lastUnlocked =
      unlockHiddenStar(
        session,
        "micro_mastery",
        "Micro-compétence en progression solide."
      ) ?? lastUnlocked;
  }

  session.visibleProgress.unlockedStars = session.hiddenStars.filter(
    (s) => s.unlocked
  );
  session.visibleProgress.lastUnlockedStar = lastUnlocked;
  session.visibleProgress.streak = session.consecutiveSuccess;
  session.visibleProgress.sessionStep = session.turnCount;

  if (lastUnlocked) {
    session.visibleProgress.encouragement = `⭐ ${lastUnlocked.label} débloquée !`;
    return;
  }

  if (params.success) {
    session.visibleProgress.encouragement =
      session.mode === "coaching"
        ? "Bien joué. On consolide encore un peu."
        : "Bravo, tu progresses bien.";
    return;
  }

  session.visibleProgress.encouragement =
    session.mode === "coaching"
      ? "On reprend calmement avec un peu plus d’aide."
      : "Ce n’est pas grave. On ajuste la suite.";
}

function getChosenOption(session: TutorSessionV4): TutorQuestionOption {
  if (!session.currentPair || !session.currentChoice) {
    throw new Error("Aucune question choisie.");
  }

  if (session.currentPair.optionA.id === session.currentChoice.chosenOptionId) {
    return session.currentPair.optionA;
  }

  if (session.currentPair.optionB.id === session.currentChoice.chosenOptionId) {
    return session.currentPair.optionB;
  }

  throw new Error("Option choisie introuvable.");
}

function getDifficultyFromOption(option: TutorQuestionOption): DifficultyLevel {
  return option.meta.difficulty ?? option.meta.starLevel;
}

/**
 * Essaie de construire une paire pour une micro-compétence.
 * Si la banque est insuffisante, renvoie null au lieu de planter.
 */
function tryBuildPair(args: {
  bank: TutorBankItemV4[];
  notionId: string;
  microId: string;
  recommendedStar: StarLevel;
  recentQuestionIds: string[];
  preferExactStar?: boolean;
  allowSingleItem?: boolean;
}): TutorQuestionPair | null {
  try {
    return buildQuestionPair(args);
  } catch {
    return null;
  }
}

/** Sans liste cochée par le prof, toutes les micros sont permises. */
function estAutorisee(microsAutorisees: string[] | undefined, microId: string) {
  return !microsAutorisees?.length || microsAutorisees.includes(microId);
}

/**
 * Ne garde que les micros cochées qui existent dans la notion. Une liste vide
 * à l'arrivée vaut « toute la notion » : un lien abîmé ne bloque pas l'élève.
 */
function nettoyerMicrosAutorisees(
  knowledge: KnowledgePack,
  notionId: string,
  microIds: string[] | undefined
): string[] | undefined {
  if (!microIds?.length) return undefined;
  const garde = microIds.filter((id) =>
    knowledge.microSkills.some((m) => m.id === id && m.notionId === notionId)
  );
  return garde.length ? garde : undefined;
}

/**
 * Cherche une micro suivante dans la même notion si la micro courante
 * n'a pas assez de questions ou si on veut faire progresser l'élève.
 */
function findNextAvailableMicroInNotion(args: {
  knowledge: KnowledgePack;
  matrix: SkillMatrix;
  bank: TutorBankItemV4[];
  notionId: string;
  currentMicroId: string;
  masteryByMicro: Record<string, number>;
  recommendedStar: StarLevel;
  recentQuestionIds: string[];
  preferExactStar?: boolean;
  allowSingleItem?: boolean;
  microsAutorisees?: string[];
}): { micro: KnowledgeMicroSkill; pair: TutorQuestionPair } | null {
  const {
    knowledge,
    matrix,
    bank,
    notionId,
    currentMicroId,
    masteryByMicro,
    recommendedStar,
    recentQuestionIds,
    preferExactStar,
    allowSingleItem,
    microsAutorisees,
  } = args;

  const candidates: KnowledgeMicroSkill[] = [];
  const seen = new Set<string>();

  const pushCandidate = (m: KnowledgeMicroSkill | null | undefined) => {
    if (!m) return;
    if (m.notionId !== notionId) return;
    if (!estAutorisee(microsAutorisees, m.id)) return;
    if (seen.has(m.id)) return;
    seen.add(m.id);
    candidates.push(m);
  };

  pushCandidate(selectStrongChildMicro(knowledge, matrix, currentMicroId));
  pushCandidate(selectStrongPrereqMicro(knowledge, matrix, currentMicroId));

  const notionMicros = knowledge.microSkills
    .filter((m) => m.notionId === notionId && m.id !== currentMicroId)
    .sort((a, b) => (masteryByMicro[a.id] ?? 50) - (masteryByMicro[b.id] ?? 50));

  for (const m of notionMicros) {
    pushCandidate(m);
  }

  /* Le prof n'a coché qu'UNE micro (ou les autres n'ont plus de question) :
     on reste dessus plutôt que de s'arrêter. */
  if (microsAutorisees?.length) {
    pushCandidate(knowledge.microSkills.find((m) => m.id === currentMicroId));
  }

  for (const micro of candidates) {
    const pair = tryBuildPair({
      bank,
      notionId,
      microId: micro.id,
      recommendedStar,
      recentQuestionIds,
      preferExactStar,
      allowSingleItem,
    });

    if (pair) {
      return { micro, pair };
    }
  }

  return null;
}

/**
 * ⭐ LE MÊME DÉPARTAGE QUE LA VUE SIMPLE, MAIS CÔTÉ SERVEUR (09/09/2026).
 *
 * La vue simple ne montre pas les deux énoncés : elle en active un toute seule.
 * Ce choix se faisait dans le navigateur (`selectSimpleOption`,
 * app/tutor-v4/TutorV4Client.tsx), donc APRÈS avoir reçu la paire, donc au prix
 * d'un second aller-retour avant que la question s'affiche. Mesuré le
 * 09/09/2026 sur le serveur de dev à chaud : `start` 0,71 à 0,86 s, `choose`
 * 0,42 s — soit ~1,2 s en file, et c'est ce que Frédéric voyait (« la question
 * met 1 à 2 secondes pour s'afficher »). La règle est la même des deux côtés ;
 * seule sa place change.
 *
 * ⚠️ LE DÉPARTAGE AU HASARD EST VOLONTAIRE — ne pas le « stabiliser ». À
 * pertinence égale, trier par longueur de texte revenait à toujours prendre le
 * QCM (plus court) et à ne jamais servir les questions en saisie libre.
 */
function choisirEnonceSimple(pair: TutorQuestionPair): TutorQuestionOption {
  return [pair.optionA, pair.optionB].sort((a, b) => {
    const distanceA = Math.abs(a.meta.starLevel - pair.recommendedStar);
    const distanceB = Math.abs(b.meta.starLevel - pair.recommendedStar);

    if (distanceA !== distanceB) return distanceA - distanceB;
    if (a.meta.starLevel !== b.meta.starLevel) {
      return a.meta.starLevel - b.meta.starLevel;
    }

    return Math.random() - 0.5;
  })[0];
}

export async function startTutorSessionV4(
  input: StartTutorV4Input
): Promise<StartTutorV4Response> {
  /* Ce que l'adresse nomme reste servi, même masqué : un ancien lien ne casse pas.
     Tout le reste de ce qui est masqué sort de la séance (tirage et remédiation). */
  const garderMasquees = [
    input.notion,
    input.microId,
    ...(input.microsAutorisees ?? []),
  ].filter((id): id is string => Boolean(id));
  const knowledge = appliquerMasquage(
    await loadKnowledge(input.classe, input.matiere),
    { garder: garderMasquees }
  );
  const matrix = await loadMatrix(input.classe, input.matiere);
  const bank = await loadQuestionBank(input.classe, input.matiere);

  if (!bank || !Array.isArray(bank)) {
    throw new Error("La questionBank n'a pas été chargée correctement.");
  }

  const mastery = initMastery(knowledge);

  const notion = findNotion(knowledge, input.notion);
  if (!notion) {
    throw new Error("Notion inconnue");
  }

  const microsAutorisees = nettoyerMicrosAutorisees(
    knowledge,
    notion.id,
    input.microsAutorisees
  );

  const requestedMicro =
    input.microId ? findMicro(knowledge, input.microId) : null;

  const firstMicro =
    requestedMicro &&
    requestedMicro.notionId === notion.id &&
    estAutorisee(microsAutorisees, requestedMicro.id)
      ? requestedMicro
      : microsAutorisees
      ? findMicro(knowledge, microsAutorisees[0])
      : selectWeakestMicroInNotion(knowledge, notion.id, mastery.micro);

  if (!firstMicro) {
    throw new Error("Aucune micro-compétence trouvée.");
  }

  const isSimpleMode = input.displayMode === "simple";
  const niveauParDefaut: DifficultyLevel = isSimpleMode ? 1 : 2;
  /* ⭐ NIVEAU GARDÉ (25/11/2026). Le niveau atteint la dernière fois sur cette
     série, si le client l'a gardé : un élève monté au niveau 3 hier ne refait
     pas le niveau 1 aujourd'hui. Borné à 1-5, on ne fait pas confiance au réseau. */
  const niveauGarde = Number(input.niveauxParMicro?.[firstMicro.id]);
  let recommendedDifficulty: DifficultyLevel =
    Number.isFinite(niveauGarde) && niveauGarde >= 1 && niveauGarde <= 5
      ? (Math.round(niveauGarde) as DifficultyLevel)
      : niveauParDefaut;
  let recommendedStar: StarLevel = recommendedDifficulty;

  /* La mémoire des séances précédentes, telle que le client l'a gardée.
     Bornée ici et pas seulement côté navigateur : une liste transmise par le
     réseau ne se fait jamais confiance sur sa taille. */
  const memoireLongue = (input.seenQuestionIds ?? []).slice(-MEMOIRE_LONGUE_MAX);

  let pair = tryBuildPair({
    bank,
    notionId: notion.id,
    microId: firstMicro.id,
    recommendedStar,
    recentQuestionIds: memoireLongue,
    preferExactStar: isSimpleMode,
    allowSingleItem: ACCEPTER_GABARIT_UNIQUE || isSimpleMode,
  });

  /* Niveau gardé sans question dans la banque : on redescend d'un cran à la
     fois, sur la même série, avant d'en changer. */
  while (!pair && recommendedStar > niveauParDefaut) {
    recommendedStar = (recommendedStar - 1) as StarLevel;
    recommendedDifficulty = recommendedStar;
    pair = tryBuildPair({
      bank,
      notionId: notion.id,
      microId: firstMicro.id,
      recommendedStar,
      recentQuestionIds: memoireLongue,
      preferExactStar: isSimpleMode,
      allowSingleItem: isSimpleMode,
    });
  }

  let actualMicro = firstMicro;

  if (!pair) {
    const fallback = findNextAvailableMicroInNotion({
      knowledge,
      matrix,
      bank,
      notionId: notion.id,
      currentMicroId: firstMicro.id,
      masteryByMicro: mastery.micro,
      recommendedStar,
      recentQuestionIds: memoireLongue,
      preferExactStar: isSimpleMode,
    allowSingleItem: ACCEPTER_GABARIT_UNIQUE || isSimpleMode,
      microsAutorisees,
    });

    if (!fallback) {
      throw new Error(`Aucune paire disponible dans la notion ${notion.id}.`);
    }

    actualMicro = fallback.micro;
    pair = fallback.pair;
  }

  const currentPair: TutorQuestionPair = {
    ...pair,
    recommendedDifficulty,
    recommendedStar,
  };

  const session: TutorSessionV4 = {
    id: randomUUID(),
    createdAt: Date.now(),
    updatedAt: Date.now(),

    classe: input.classe,
    matiere: input.matiere,
    displayMode: input.displayMode,
    mode: "evaluation",

    notionFocus: notion.id,
    microFocus: actualMicro.id,
    microsAutorisees,
    garderMasquees,

    recommendedDifficulty,
    recommendedStar,
    currentPair,
    currentChoice: undefined,

    consecutiveErrors: 0,
    consecutiveSuccess: 0,
    consecutiveErrorsSameStar: 0,

    lastHintUsed: false,
    turnCount: 0,
    turnStartedAt: Date.now(),

    masteryByNotion: mastery.notion,
    masteryByBo: mastery.bo,
    masteryByMicro: mastery.micro,

    learnerProfile: createDefaultLearnerProfile(),

    hiddenStars: createDefaultHiddenStars(),
    visibleProgress: createInitialVisibleProgress(),

    recentQuestionIds: [currentPair.optionA.id, currentPair.optionB.id],
    seenQuestionIds: memoireLongue,
    attempts: [],

    knowledgePackId: knowledge.id,
    audit: [
      {
        at: new Date().toISOString(),
        event: "start",
        notionId: notion.id,
        microId: actualMicro.id,
        pairId: currentPair.pairId,
        mode: "evaluation",
        reason: input.microId
          ? "Démarrage ciblé sur une micro-compétence choisie."
          : "Démarrage adaptatif de la session V4.",
        flags: [],
      },
    ],
  };

  /* En vue simple, l'élève n'a rien à choisir : on enregistre le choix tout de
     suite, exactement comme le ferait `chooseQuestionV4`, et le client reçoit
     la question activée avec la paire. Un aller-retour de moins avant le
     premier mot de l'énoncé. */
  const enonceSimple = isSimpleMode ? choisirEnonceSimple(currentPair) : null;

  if (enonceSimple) {
    const difficulteChoisie = getDifficultyFromOption(enonceSimple);

    session.currentChoice = {
      pairId: currentPair.pairId,
      chosenOptionId: enonceSimple.id,
      chosenDifficulty: difficulteChoisie,
      chosenStar: enonceSimple.meta.starLevel,
      chosenTheme: enonceSimple.meta.theme,
      chosenAt: Date.now(),
    };

    session.turnStartedAt = Date.now();

    session.audit.push({
      at: new Date().toISOString(),
      event: "question_chosen",
      notionId: enonceSimple.notionId,
      microId: enonceSimple.microId,
      pairId: currentPair.pairId,
      optionId: enonceSimple.id,
      difficulty: difficulteChoisie,
      starLevel: enonceSimple.meta.starLevel,
      mode: session.mode,
      reason: "Choix automatique de la vue simple, au démarrage.",
      flags: [],
    });
  }

  await createSessionV4(session);

  return {
    sessionId: session.id,
    pair: currentPair,
    chosenOptionId: enonceSimple?.id,
    mode: session.mode,
    recommendedStar: session.recommendedStar,
    recommendedDifficulty: session.recommendedDifficulty,
    notionCatalog: knowledge.notions.map((n) => ({
      id: n.id,
      label: n.label,
    })),
    visibleProgress: session.visibleProgress,
    mastery: {
      boMastery: session.masteryByBo,
      notionMastery: session.masteryByNotion,
      microMastery: session.masteryByMicro,
    },
  };
}

export async function jumpToMicroV4(
  sessionId: string,
  microId: string
): Promise<{
  pair: TutorQuestionPair;
  mode: TutorMode;
  recommendedStar: StarLevel;
  recommendedDifficulty: DifficultyLevel;
  visibleProgress: VisibleProgress;
  mastery: {
    boMastery: Record<string, number>;
    notionMastery: Record<string, number>;
    microMastery: Record<string, number>;
  };
}> {
  const session = await getSessionV4(sessionId);

  if (!session) {
    throw new Error("Session introuvable");
  }

  const knowledge = appliquerMasquage(
    await loadKnowledge(session.classe, session.matiere),
    { garder: [...(session.garderMasquees ?? []), session.notionFocus, session.microFocus] }
  );
  const matrix = await loadMatrix(session.classe, session.matiere);
  const bank = await loadQuestionBank(session.classe, session.matiere);

  if (!bank || !Array.isArray(bank)) {
    throw new Error("La questionBank n'a pas été chargée correctement.");
  }

  const targetMicro = findMicro(knowledge, microId);

  if (!targetMicro) {
    throw new Error(`Micro-compétence introuvable : ${microId}`);
  }

  if (targetMicro.notionId !== session.notionFocus) {
    throw new Error(
      `La micro-compétence ${microId} n'appartient pas à la notion ${session.notionFocus}.`
    );
  }

  if (!estAutorisee(session.microsAutorisees, targetMicro.id)) {
    throw new Error(
      `La micro-compétence ${microId} n'a pas été choisie pour cette séance.`
    );
  }

  const isSimpleMode = session.displayMode === "simple";

  let pair = tryBuildPair({
    bank,
    notionId: session.notionFocus,
    microId: targetMicro.id,
    recommendedStar: session.recommendedStar,
    recentQuestionIds: memoireDe(session),
    preferExactStar: isSimpleMode,
    allowSingleItem: ACCEPTER_GABARIT_UNIQUE || isSimpleMode,
  });

  if (!pair) {
    const fallback = findNextAvailableMicroInNotion({
      knowledge,
      matrix,
      bank,
      notionId: session.notionFocus,
      currentMicroId: targetMicro.id,
      masteryByMicro: session.masteryByMicro,
      recommendedStar: session.recommendedStar,
      recentQuestionIds: memoireDe(session),
      preferExactStar: isSimpleMode,
    allowSingleItem: ACCEPTER_GABARIT_UNIQUE || isSimpleMode,
      microsAutorisees: session.microsAutorisees,
    });

    if (!fallback) {
      throw new Error(
        `Aucune paire disponible pour la micro-compétence ${microId}.`
      );
    }

    pair = fallback.pair;
    session.microFocus = fallback.micro.id;
  } else {
    session.microFocus = targetMicro.id;
  }

  const nextCurrentPair: TutorQuestionPair = {
    ...pair,
    recommendedDifficulty: session.recommendedDifficulty,
    recommendedStar: session.recommendedStar,
  };

  session.currentPair = nextCurrentPair;
  session.currentChoice = undefined;
  session.turnStartedAt = Date.now();
  session.updatedAt = Date.now();

  session.audit.push({
    at: new Date().toISOString(),
    event: "pedagogical_decision",
    notionId: session.notionFocus,
    microId: session.microFocus,
    pairId: nextCurrentPair.pairId,
    mode: session.mode,
    reason: "Changement manuel de micro-compétence dans la session.",
    flags: [],
  });

  session.recentQuestionIds = [
    ...session.recentQuestionIds.slice(-RECENT_QUESTION_WINDOW),
    nextCurrentPair.optionA.id,
    nextCurrentPair.optionB.id,
  ];

  await saveSessionV4(session);

  return {
    pair: nextCurrentPair,
    mode: session.mode,
    recommendedStar: session.recommendedStar,
    recommendedDifficulty: session.recommendedDifficulty,
    visibleProgress: session.visibleProgress,
    mastery: {
      boMastery: session.masteryByBo,
      notionMastery: session.masteryByNotion,
      microMastery: session.masteryByMicro,
    },
  };
}

export async function chooseQuestionV4(sessionId: string, optionId: string) {
  const session = await getSessionV4(sessionId);

  if (!session) {
    throw new Error("Session introuvable");
  }

  if (!session.currentPair) {
    throw new Error("Aucune paire de questions active");
  }

  const chosenOption =
    session.currentPair.optionA.id === optionId
      ? session.currentPair.optionA
      : session.currentPair.optionB.id === optionId
      ? session.currentPair.optionB
      : null;

  if (!chosenOption) {
    throw new Error("Option choisie invalide");
  }

  const chosenDifficulty = getDifficultyFromOption(chosenOption);

  session.currentChoice = {
    pairId: session.currentPair.pairId,
    chosenOptionId: chosenOption.id,
    chosenDifficulty,
    chosenStar: chosenOption.meta.starLevel,
    chosenTheme: chosenOption.meta.theme,
    chosenAt: Date.now(),
  };

  session.turnStartedAt = Date.now();
  session.updatedAt = Date.now();

  session.audit.push({
    at: new Date().toISOString(),
    event: "question_chosen",
    notionId: chosenOption.notionId,
    microId: chosenOption.microId,
    pairId: session.currentPair.pairId,
    optionId: chosenOption.id,
    difficulty: chosenDifficulty,
    starLevel: chosenOption.meta.starLevel,
    mode: session.mode,
    reason: "Choix d’une question par l’élève.",
    flags: [],
  });

  await saveSessionV4(session);

  return {
    ok: true,
    selectedOptionId: chosenOption.id,
    selectedDifficulty: chosenDifficulty,
    selectedStar: chosenOption.meta.starLevel,
    selectedTheme: chosenOption.meta.theme,
  };
}

export async function answerTutorV4(
  sessionId: string,
  answer: string
): Promise<AnswerTutorV4Response> {
  const session = await getSessionV4(sessionId);

  if (!session) {
    throw new Error("Session introuvable");
  }

  const chosenOption = getChosenOption(session);
  const chosenDifficulty = getDifficultyFromOption(chosenOption);

  const result = evaluateAnswer(chosenOption, answer);

  const knowledge = appliquerMasquage(
    await loadKnowledge(session.classe, session.matiere),
    { garder: [...(session.garderMasquees ?? []), session.notionFocus, session.microFocus] }
  );
  const matrix = await loadMatrix(session.classe, session.matiere);
  const bank = await loadQuestionBank(session.classe, session.matiere);

  if (!bank || !Array.isArray(bank)) {
    throw new Error("La questionBank n'a pas été chargée correctement.");
  }

  const currentNotion = findNotion(knowledge, chosenOption.notionId);
  const currentMicro = findMicro(knowledge, chosenOption.microId);

  if (!currentNotion || !currentMicro) {
    throw new Error("Notion ou micro-compétence introuvable.");
  }

  // Diagnostic « high confidence » : l'élève a coché un distracteur étiqueté
  // (Phase 2). Permet de remédier dès la 1ʳᵉ erreur, sans attendre le blocage.
  const suspectedPrereq =
    !result.ok && isRemediationEnabled(session.matiere)
      ? diagnoseFromChoice({
          knowledge,
          option: chosenOption,
          normalizedAnswer: result.normalizedAnswer,
        })
      : null;

  if (result.ok) {
    session.consecutiveSuccess += 1;
    session.consecutiveErrors = 0;
    session.consecutiveErrorsSameStar = 0;
    session.mode = "evaluation";
  } else {
    session.consecutiveErrors += 1;
    session.consecutiveSuccess = 0;
    session.consecutiveErrorsSameStar += 1;
    session.mode =
      session.consecutiveErrorsSameStar >= 1 ? "coaching" : "evaluation";
  }

  updateMastery({
    notionMastery: session.masteryByNotion,
    boMastery: session.masteryByBo,
    microMastery: session.masteryByMicro,
    notionId: currentNotion.id,
    boId: currentNotion.boId,
    microId: currentMicro.id,
    ok: result.ok,
  });

  const starUpdate = updateStarLevel({
    currentStar: session.recommendedStar,
    consecutiveSuccess: session.consecutiveSuccess,
    consecutiveErrors: session.consecutiveErrors,
  });

  const isSimpleMode = session.displayMode === "simple";
  const simpleNextStar = result.ok
    ? (Math.min(5, session.recommendedStar + 1) as StarLevel)
    : session.consecutiveErrors >= 2
    ? (Math.max(1, session.recommendedStar - 1) as StarLevel)
    : session.recommendedStar;

  session.recommendedStar = isSimpleMode ? simpleNextStar : starUpdate.nextStar;
  session.recommendedDifficulty = session.recommendedStar;

  updateLearnerProfile({
    profile: session.learnerProfile,
    choice: session.currentChoice!,
    success: result.ok,
  });

  session.lastHintUsed = session.mode === "coaching";

  const guarded = guardFeedback(result.feedback, session.mode);

  session.turnCount += 1;
  session.updatedAt = Date.now();

  session.attempts.push({
    turnIndex: session.turnCount,
    pairId: session.currentPair!.pairId,
    chosenOptionId: chosenOption.id,
    notionId: chosenOption.notionId,
    microId: chosenOption.microId,
    difficulty: chosenDifficulty,
    starLevel: chosenOption.meta.starLevel,
    theme: chosenOption.meta.theme,
    answer,
    result: {
      ok: result.ok,
      normalizedAnswer: result.normalizedAnswer,
      feedback: result.feedback,
      flags: result.flags,
      errorKind: normalizeErrorKind(result.errorKind),
      estimatedUnderstanding: normalizeEstimatedUnderstanding(
        result.estimatedUnderstanding
      ),
      suspectedPrereq: suspectedPrereq ?? undefined,
    },
    usedHint: session.lastHintUsed,
    startedAt: session.turnStartedAt ?? Date.now(),
    answeredAt: Date.now(),
    durationMs: Math.max(0, Date.now() - (session.turnStartedAt ?? Date.now())),
  });

  session.audit.push({
    at: new Date().toISOString(),
    event: "answer_submitted",
    notionId: chosenOption.notionId,
    microId: chosenOption.microId,
    pairId: session.currentPair?.pairId,
    optionId: chosenOption.id,
    difficulty: chosenDifficulty,
    starLevel: chosenOption.meta.starLevel,
    mode: session.mode,
    reason: result.ok ? "Réponse correcte." : "Réponse incorrecte.",
    flags: [...result.flags, ...guarded.flags],
  });

  refreshVisibleProgress(session, {
    success: result.ok,
    usedHint: session.lastHintUsed,
  });

  // ===========================================================
  // Décision de la prochaine question.
  // Priorité : REMÉDIATION PAR PRÉREQUIS (gatée maths|francais).
  // Pour les autres matières, on retombe sur le comportement standard.
  // ===========================================================
  const remediationActive = isRemediationEnabled(session.matiere);

  let nextNotionId = session.notionFocus;
  let nextMicroId = session.microFocus;
  let nextPair: TutorQuestionPair | null = null;
  let remediationNote: string | null = null;
  let remediationEntry: RevisionFocus | null = null;
  let decisionReason = "Maintien sur la même micro-compétence.";

  const buildPairFor = (notionId: string, microId: string) =>
    tryBuildPair({
      bank,
      notionId,
      microId,
      recommendedStar: session.recommendedStar,
      recentQuestionIds: memoireDe(session),
      preferExactStar: isSimpleMode,
    allowSingleItem: ACCEPTER_GABARIT_UNIQUE || isSimpleMode,
    });

  // (1) Déjà en remédiation sur un prérequis : faut-il revenir à la cible ?
  if (remediationActive && session.remediationReturnTo) {
    const back = session.remediationReturnTo;
    const consolidated = result.ok; // prérequis réussi ce tour-ci
    const exhausted = back.steps + 1 >= REMEDIATION_MAX_STEPS;

    if (consolidated || exhausted) {
      const pair = buildPairFor(back.notionId, back.microId);
      if (pair) {
        const prereqLabel = findMicro(knowledge, session.microFocus).label;
        nextNotionId = back.notionId;
        nextMicroId = back.microId;
        nextPair = pair;
        remediationNote = consolidated
          ? `Tu maîtrises mieux « ${prereqLabel} ». On revient à « ${back.label} ».`
          : `On a consolidé « ${prereqLabel} ». On retourne à « ${back.label} » tranquillement.`;
        decisionReason = "Retour à la compétence cible après remédiation.";
        session.remediationReturnTo = undefined;
        session.mode = "evaluation";
        session.recommendedStar = 2;
        session.recommendedDifficulty = 2;
      }
    }

    // Sinon (ou si la cible n'a pas de paire) : on reste sur le prérequis.
    if (!nextPair) {
      const pair = buildPairFor(session.notionFocus, session.microFocus);
      if (pair) {
        nextPair = pair;
        decisionReason = "Poursuite de la remédiation sur le prérequis.";
      }
      session.remediationReturnTo = { ...back, steps: back.steps + 1 };
    }
  }

  // (2a) Entrée IMMÉDIATE : distracteur étiqueté → cause connue dès la 1ʳᵉ erreur.
  if (
    remediationActive &&
    !nextPair &&
    !result.ok &&
    !session.remediationReturnTo &&
    suspectedPrereq &&
    suspectedPrereq.confidence === "high" &&
    suspectedPrereq.microId !== session.microFocus &&
    estAutorisee(session.microsAutorisees, suspectedPrereq.microId)
  ) {
    const targetMicro = findMicro(knowledge, suspectedPrereq.microId);

    session.mode = "coaching";
    session.recommendedStar = 1;
    session.recommendedDifficulty = 1;

    const pair = buildPairFor(targetMicro.notionId, targetMicro.id);
    if (pair) {
      const cibleLabel = findMicro(knowledge, session.microFocus).label;
      session.remediationReturnTo = {
        notionId: session.notionFocus,
        microId: session.microFocus,
        label: cibleLabel,
        steps: 0,
      };
      nextNotionId = targetMicro.notionId;
      nextMicroId = targetMicro.id;
      nextPair = pair;
      remediationNote = `${suspectedPrereq.cause}. On consolide d'abord « ${targetMicro.label} », puis on revient à « ${cibleLabel} ».`;
      decisionReason = `Remédiation ciblée (distracteur étiqueté) : ${suspectedPrereq.cause}.`;
      remediationEntry = {
        microId: targetMicro.id,
        label: targetMicro.label,
        notionId: targetMicro.notionId,
        notionLabel: findNotion(knowledge, targetMicro.notionId).label,
        cause: suspectedPrereq.cause,
      };
    }
  }

  // (2b) Entrée en remédiation : l'élève bloque (2 erreurs) → prérequis fragile.
  if (
    remediationActive &&
    !nextPair &&
    !result.ok &&
    !session.remediationReturnTo &&
    session.consecutiveErrorsSameStar >= 2
  ) {
    const ranked = rankPrerequisitesByFragility({
      knowledge,
      microId: session.microFocus,
      masteryByMicro: session.masteryByMicro,
    });

    for (const target of ranked) {
      if (target.microId === session.microFocus) continue;
      // Contrôle ciblé : pas de détour par une micro que le prof n'a pas cochée.
      if (!estAutorisee(session.microsAutorisees, target.microId)) continue;

      session.mode = "coaching";
      session.recommendedStar = 1;
      session.recommendedDifficulty = 1;

      const pair = buildPairFor(target.notionId, target.microId);
      if (!pair) continue;

      const cibleLabel = findMicro(knowledge, session.microFocus).label;
      session.remediationReturnTo = {
        notionId: session.notionFocus,
        microId: session.microFocus,
        label: cibleLabel,
        steps: 0,
      };
      nextNotionId = target.notionId;
      nextMicroId = target.microId;
      nextPair = pair;
      remediationNote = `Ce n'est peut-être pas « ${cibleLabel} » qui bloque : on consolide d'abord un prérequis, « ${target.label} ». On y revient juste après.`;
      decisionReason = "Entrée en remédiation : reroutage vers un prérequis fragile.";
      remediationEntry = {
        microId: target.microId,
        label: target.label,
        notionId: target.notionId,
        notionLabel: findNotion(knowledge, target.notionId).label,
        cause: "Prérequis à consolider",
      };
      break;
    }
  }

  // (3) Comportement standard (toutes matières) si pas de remédiation.
  if (!nextPair) {
    const currentMicroMastery = session.masteryByMicro[session.microFocus] ?? 0;

    const shouldSwitchMicro =
      session.consecutiveSuccess >= 2 ||
      session.consecutiveErrorsSameStar >= 2 ||
      currentMicroMastery >= 70;

    if (!shouldSwitchMicro) {
      nextPair = buildPairFor(session.notionFocus, session.microFocus);
    }

    if (!nextPair) {
      const fallback = findNextAvailableMicroInNotion({
        knowledge,
        matrix,
        bank,
        notionId: session.notionFocus,
        currentMicroId: session.microFocus,
        masteryByMicro: session.masteryByMicro,
        recommendedStar: session.recommendedStar,
        recentQuestionIds: memoireDe(session),
        preferExactStar: isSimpleMode,
    allowSingleItem: ACCEPTER_GABARIT_UNIQUE || isSimpleMode,
        microsAutorisees: session.microsAutorisees,
      });

      if (fallback) {
        nextMicroId = fallback.micro.id;
        nextPair = fallback.pair;
        decisionReason =
          "Changement de micro-compétence (progression ou difficulté).";
      } else if (shouldSwitchMicro) {
        /* ⛔ Notion à UNE micro (07/11/2026) : `decimal_quotient` et `nombre_approche` en 5e,
           `stat_classes` en 3e, une fois les micros hors France masquées. Après deux réussites
           ou deux erreurs, il n'y avait pas d'autre micro où aller : « Aucune paire disponible
           pour continuer ». On reste sur la même micro, à l'étoile que la séance a fixée. */
        nextPair = buildPairFor(session.notionFocus, session.microFocus);
        if (nextPair) decisionReason = "Seule micro de la notion : on continue sur elle.";
      }
    }
  }

  if (!nextPair) {
    throw new Error(
      `Aucune paire disponible pour continuer dans la notion ${nextNotionId}.`
    );
  }

  session.audit.push({
    at: new Date().toISOString(),
    event: "pedagogical_decision",
    notionId: nextNotionId,
    microId: nextMicroId,
    mode: session.mode,
    reason: decisionReason,
    flags: remediationNote ? ["remediation"] : [],
  });

  // Statut de remédiation persistant : tant que remediationReturnTo est défini,
  // l'élève travaille un prérequis (nextMicroId) avant de revenir à la cible.
  const remediationStatus = session.remediationReturnTo
    ? {
        prereqLabel: findMicro(knowledge, nextMicroId).label,
        targetLabel: session.remediationReturnTo.label,
      }
    : undefined;

  const nextCurrentPair: TutorQuestionPair = {
    ...nextPair,
    recommendedDifficulty: session.recommendedDifficulty,
    recommendedStar: session.recommendedStar,
  };

  session.notionFocus = nextNotionId;
  session.microFocus = nextMicroId;
  session.currentPair = nextCurrentPair;

  session.recentQuestionIds = [
    ...session.recentQuestionIds.slice(-RECENT_QUESTION_WINDOW),
    nextCurrentPair.optionA.id,
    nextCurrentPair.optionB.id,
  ];

  /* ⭐ ET ENTRE DEUX QUESTIONS AUSSI (09/09/2026). Le démarrage avait été traité
     le matin ; l'aller-retour restait ENTRE CHAQUE question, parce que la
     réponse ne rendait, elle aussi, qu'une paire à activer. Même geste, même
     règle de départage. Mesuré : `/choose` coûte 0,42 s en dev, plus une
     latence réseau complète sur un téléphone. */
  const enonceSimple = isSimpleMode ? choisirEnonceSimple(nextCurrentPair) : null;

  if (enonceSimple) {
    const difficulteChoisie = getDifficultyFromOption(enonceSimple);

    session.currentChoice = {
      pairId: nextCurrentPair.pairId,
      chosenOptionId: enonceSimple.id,
      chosenDifficulty: difficulteChoisie,
      chosenStar: enonceSimple.meta.starLevel,
      chosenTheme: enonceSimple.meta.theme,
      chosenAt: Date.now(),
    };

    session.audit.push({
      at: new Date().toISOString(),
      event: "question_chosen",
      notionId: enonceSimple.notionId,
      microId: enonceSimple.microId,
      pairId: nextCurrentPair.pairId,
      optionId: enonceSimple.id,
      difficulty: difficulteChoisie,
      starLevel: enonceSimple.meta.starLevel,
      mode: session.mode,
      reason: "Choix automatique de la vue simple, après une réponse.",
      flags: [],
    });
  } else {
    session.currentChoice = undefined;
  }

  session.turnStartedAt = Date.now();

  await saveSessionV4(session);

  return {
    chosenOptionId: enonceSimple?.id,
    feedback: remediationNote
      ? `${guarded.text}\n\n${remediationNote}`
      : guarded.text,
    result: {
      ok: result.ok,
      flags: [...result.flags, ...guarded.flags],
    },
    pair: nextCurrentPair,
    mode: session.mode,
    recommendedStar: session.recommendedStar,
    recommendedDifficulty: session.recommendedDifficulty,
    visibleProgress: session.visibleProgress,
    aReviser: remediationEntry ?? undefined,
    remediation: remediationStatus,
    mastery: {
      boMastery: session.masteryByBo,
      notionMastery: session.masteryByNotion,
      microMastery: session.masteryByMicro,
    },
    compte: {
      classe: session.classe,
      matiere: session.matiere,
      microId: chosenOption.microId,
      questionId: chosenOption.id,
      enonce: chosenOption.text,
      attendu: chosenOption.expected,
    },
  };
}
