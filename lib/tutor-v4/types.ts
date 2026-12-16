/**
 * types.ts
 *
 * Définit toutes les structures de données utilisées par le tutor V4.
 * Version V4 "étoiles cachées" simplifiée :
 * - suppression du choix manuel dys / standard / challenge
 * - suppression de la confiance déclarée côté élève
 * - progression pilotée par le moteur
 */

export type {
  TriangleCanvasPointLabel,
  TriangleCanvasSideLabel,
  QuadrilatereCanvasPointLabel,
  QuadrilatereCanvasSideLabel,
  FigureLibreCanvasGridCell,
  FigureLibreCanvasGridPoint,
  TriangleCanvasData,
  ThalesCanvasPointLabel,
  ThalesCanvasData,
  QuadrilatereCanvasData,
  FigureLibreCanvasData,
  NumberLineCanvasPoint,
  NumberLineCanvasData,
  StatGraphKind,
  StatGraphCanvasData,
  DiagrammeBoiteSerie,
  DiagrammeBoiteCanvasData,
  SolideKind,
  CubeCell3D,
  Solide3DCanvasData,
  SectionSolideKind,
  SectionSolideType,
  SectionSolideCanvasData,
  PythagoreSolideCanvasData,
  TableauProportionnaliteCell,
  TableauProportionnaliteCanvasData,
  AngleCanvasData,
  CanvasProbabilitesData,
  FonctionGraphiquePoint,
  FonctionGraphiqueCourbe,
  FonctionGraphiqueCanvasData,
  FonctionTableauCanvasData,
  TransformationKind,
  TransformationCanvasPoint,
  TransformationCanvasData,
  HomothetieCanvasPoint,
  HomothetieCanvasData,
  TableauDonneesCanvasData,
  CalculPoseCanvasData,
  FractionCanvasData,
  ScratchBlockKind,
  ScratchBlockData,
  ScratchCanvasData,
  CanvasFigure,
  DureeCanvasData,
  ReperageCanvasData,
  DroitesCanvasData,
  CercleCanvasData,
  CercleCanvasPoint,
  CercleCanvasPointLabel,
  AngleTrigo,
  CercleTrigoPoint,
  CercleTrigoCanvasData,
  MasseCanvasObject,
  MasseCanvasData,
  ContenanceCanvasData,
  ContenanceCanvasObject,
  EchelleCanvasData,
  SchemaBarreCanvasData,
  DroiteGradueeCanvasData,
  ArbreProbaNoeud,
  ArbreProbabilitesCanvasData,
  Repere3dPoint,
  Repere3dSegment,
  Repere3dCanvasData,
  PhraseCanvasMot,
  PhraseCanvasGroupe,
  PhraseCanvasLien,
  PhraseCanvasData,
  ConjugaisonSegment,
  ConjugaisonLigne,
  ConjugaisonRepere,
  ConjugaisonCanvasData,
  PersonnageId,
  PersonnagePose,
  PersonnageExpression,
  PersonnageBulle,
  PersonnageCanvasData,
  ObjetId,
  ObjetsElement,
  ObjetsCanvasData,
  MonnaieValeur,
  MonnaieElement,
  MonnaieCanvasData,
  AnimalCanvasId,
  AnimauxGroupe,
  AnimauxCollection,
  AnimauxCanvasData,
  ConstellationCanvasData,
  BaseDixCanvasData,
  ReglureCanvasData
} from "./types_canvas";

import type { CanvasFigure } from "./types_canvas";

export type TutorMode = "evaluation" | "coaching";
export type QuestionFormat = "short" | "qcm" | "open";

/** ⭐ 14/11/2026 — « pave » : une réponse « short » se donne au pavé numérique
 *  enfant (gros boutons, pas de clavier système). Voir lib/tutor-v4/paveNumerique.ts. */
export type SaisieReponse = "pave";

export type ComparatorName =
  | "exact_text"
  | "mcq_exact"
  | "number_equal"
  | "fraction_decimal_equivalent"
  | "contains_keyword"
  | "expression_equivalente"
  | "expression_developpee"
  | "expression_reduite"
  | "expression_factorisee"
  // ⭐ 26/11/2026 — la VALEUR compte : « 2e^(-1) » vaut « 2/e » (pavé du lycée, touche eˣ).
  | "valeur_exacte";

export type QuestionTheme =
  | "neutral"
  | "reunion"
  | "sport"
  | "cuisine"
  | "jeux_video";

export type SupportLevel = "low" | "medium" | "high";
export type ReadingLoad = "short" | "medium" | "long";
export type ChallengeType = "direct" | "guided" | "transfer" | "challenge";

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;
export type StarLevel = DifficultyLevel;

export type MasteryMap = Record<string, number>;

export type HiddenStarId =
  | "starter"
  | "confidence"
  | "regularity"
  | "autonomy"
  | "precision"
  | "perseverance"
  | "theme_explorer"
  | "micro_mastery";

export type HiddenStarState = {
  id: HiddenStarId;
  label: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: number;
  relatedMicroIds?: string[];
};

export type VisibleProgress = {
  unlockedStars: HiddenStarState[];
  lastUnlockedStar?: HiddenStarState;
  encouragement: string;
  streak: number;
  sessionStep: number;
};

export type QuestionVariantMeta = {
  familyId: string;
  theme: QuestionTheme;
  supportLevel: SupportLevel;
  readingLoad: ReadingLoad;
  challengeType: ChallengeType;
  difficulty: DifficultyLevel;
  starLevel: StarLevel;
};

export type TutorQuestionOption = {
  id: string;
  notionId: string;
  microId: string;
  text: string;
  format: QuestionFormat;
  choices?: string[];
  expected: string[];
  comparator: ComparatorName;
  hint?: string;
  explanation?: string;
  canvas?: CanvasFigure;
  audioSrc?: string;
  choiceDiagnostics?: ChoiceDiagnostic[];
  saisie?: SaisieReponse;
  /** ⭐ 28/11/2026 — DICTÉE : le mot (ou la phrase) que la voix DIT sans l'écrire.
   *  Le coach le prononce avant l'énoncé et sur le bouton « Écoute le mot ». */
  aDicter?: string;
  /** ⭐ 15/12/2026 — RÉPONSES EN IMAGES (grande section : l'enfant ne lit pas).
   *  Clé = le TEXTE d'un choix (c'est lui que la voix dit et que `mcq_exact`
   *  compare) ; valeur = le dessin montré sur le bouton à la place du texte.
   *  Le texte reste un nom qu'un enfant de 5 ans comprend à l'oreille
   *  (« les poissons rouges »), jamais la réponse elle-même. */
  choixDessins?: Record<string, CanvasFigure>;
  meta: QuestionVariantMeta;
};

export type TutorQuestionPair = {
  pairId: string;
  notionId: string;
  microId: string;
  recommendedDifficulty: DifficultyLevel;
  recommendedStar: StarLevel;
  optionA: TutorQuestionOption;
  optionB: TutorQuestionOption;
};

export type LearnerPreferences = {
  challengePreference: number;
  guidancePreference: number;
  shortTextPreference: number;
  reunionThemePreference: number;
  sportThemePreference: number;
  cuisineThemePreference: number;
  jeuxVideoThemePreference: number;
};

export type LearnerPedagogicalState = {
  estimatedAutonomy: number;
  estimatedNeedForSupport: number;
  estimatedPersistence: number;
};

export type LearnerProfile = {
  preferences: LearnerPreferences;
  pedagogy: LearnerPedagogicalState;
};

export type QuestionChoice = {
  pairId: string;
  chosenOptionId: string;
  chosenDifficulty: DifficultyLevel;
  chosenStar: StarLevel;
  chosenTheme: QuestionTheme;
  chosenAt: number;
};

export type ErrorKind =
  | "none"
  | "careless"
  | "conceptual"
  | "format"
  | "incomplete";

/**
 * Diagnostic attaché à un distracteur de QCM : quand l'élève coche CE choix,
 * on connaît la cause probable de l'erreur et le prérequis à remédier.
 * (Phase 2 — étiquetage des distracteurs, maths/français.)
 */
export type ChoiceDiagnostic = {
  /** Texte exact du distracteur (comparé à la réponse normalisée). */
  choice: string;
  /** Libellé lisible de la cause probable, ex. "erreur de table (7×8=56)". */
  cause: string;
  /** Micro-compétence prérequis à consolider, si identifiée. */
  prereqMicroId?: string;
  errorKind?: ErrorKind;
};

/**
 * Prérequis suspecté comme cause d'une erreur.
 * `high` = distracteur explicitement étiqueté ; `graph` = déduit du graphe.
 */
export type SuspectedPrereq = {
  microId: string;
  cause: string;
  confidence: "high" | "graph";
};

export type AnswerEvaluation = {
  ok: boolean;
  normalizedAnswer?: string;
  feedback: string;
  flags: string[];
  errorKind?: ErrorKind;
  estimatedUnderstanding?: number;
  suspectedPrereq?: SuspectedPrereq;
};

export type TurnAttempt = {
  turnIndex: number;
  pairId: string;
  chosenOptionId: string;
  notionId: string;
  microId: string;
  difficulty: DifficultyLevel;
  starLevel: StarLevel;
  theme: QuestionTheme;
  answer: string;
  result: AnswerEvaluation;
  usedHint: boolean;
  startedAt: number;
  answeredAt: number;
  durationMs: number;
};

export type PedagogicalDecisionType =
  | "stay_same_level"
  | "retry_with_hint"
  | "downgrade_after_two_failures"
  | "promote_softly"
  | "promote_recommended"
  | "switch_theme";

export type PedagogicalDecision = {
  type: PedagogicalDecisionType;
  reason: string;
  nextMode: TutorMode;
  nextRecommendedDifficulty: DifficultyLevel;
  nextRecommendedStar: StarLevel;
  nextNotionId: string;
  nextMicroId: string;
};

export type TutorAuditEvent =
  | "start"
  | "pair_generated"
  | "question_chosen"
  | "answer_submitted"
  | "pedagogical_decision"
  | "hidden_star_unlocked";

export type TutorAuditEntryV4 = {
  at: string;
  event: TutorAuditEvent;
  notionId: string;
  microId: string;
  pairId?: string;
  optionId?: string;
  difficulty?: DifficultyLevel;
  starLevel?: StarLevel;
  mode: TutorMode;
  reason: string;
  flags: string[];
};

export type TutorSessionV4 = {
  id: string;
  createdAt: number;
  updatedAt: number;
  classe: string;
  matiere: string;
  displayMode?: "simple" | "complete";
  mode: TutorMode;
  notionFocus: string;
  microFocus: string;
  recommendedDifficulty: DifficultyLevel;
  recommendedStar: StarLevel;
  currentPair?: TutorQuestionPair;
  currentChoice?: QuestionChoice;
  consecutiveErrors: number;
  consecutiveSuccess: number;
  consecutiveErrorsSameStar: number;
  lastHintUsed: boolean;
  turnCount: number;
  turnStartedAt?: number;
  masteryByNotion: MasteryMap;
  masteryByBo: MasteryMap;
  masteryByMicro: MasteryMap;
  learnerProfile: LearnerProfile;
  hiddenStars: HiddenStarState[];
  visibleProgress: VisibleProgress;
  recentQuestionIds: string[];
  /**
   * Les questions vues lors des séances PRÉCÉDENTES, transmises par le client.
   *
   * ⚠️ Volontairement séparée de `recentQuestionIds`, qui est rognée à
   * RECENT_QUESTION_WINDOW à chaque tour : une mémoire longue rangée dans une
   * liste courte disparaîtrait dès la première réponse. Les deux ne servent
   * d'ailleurs pas la même chose — l'une est la dynamique d'une séance, l'autre
   * ce dont l'élève se souvient d'un jour à l'autre.
   */
  seenQuestionIds: string[];
  attempts: TurnAttempt[];
  knowledgePackId: string;
  audit: TutorAuditEntryV4[];
  /**
   * Remédiation par prérequis (maths/français) : quand l'élève est rerouté vers
   * un prérequis fragile, on mémorise ici la compétence cible à laquelle revenir
   * une fois le prérequis consolidé. `undefined` = pas en remédiation.
   */
  remediationReturnTo?: {
    notionId: string;
    microId: string;
    label: string;
    steps: number;
  };
  /**
   * ⭐ 30/10/2026 — LES MICROS COCHÉES PAR LE PROF. Frédéric : « lors du
   * contrôle j'ai fait 3 notions sur 8 dans fractions 6e, je veux les tester
   * que sur trois ». Quand la liste est là, le coach ne sert QUE ces
   * micro-compétences — démarrage, changement de micro, remédiation compris.
   * `undefined` = toute la notion, comme avant.
   */
  microsAutorisees?: string[];
  /** Micros ou notions masquées que le lien de départ nommait (voir `micros-masquees.ts`). */
  garderMasquees?: string[];
};

export type StartTutorV4Input = {
  classe: string;
  matiere: string;
  notion: string;
  microId?: string;
  displayMode?: "simple" | "complete";
  /**
   * Les questions déjà vues, gardées par le client d'une séance à l'autre
   * (voir `idPourMemoire` dans fingerprint.ts). Facultatif : sans elles, le
   * coach se comporte comme avant, il recommence simplement à zéro.
   */
  seenQuestionIds?: string[];
  /** Les micros cochées par le prof (voir `TutorSessionV4.microsAutorisees`). */
  microsAutorisees?: string[];
  /**
   * ⭐ 25/11/2026 — Le dernier niveau atteint par série, gardé par le client
   * (memoireNiveaux.ts) : la séance repart de là au lieu du niveau 1.
   */
  niveauxParMicro?: Record<string, number>;
};

export type StartTutorV4Response = {
  sessionId: string;
  pair: TutorQuestionPair;
  /* ⭐ LA QUESTION EST DÉJÀ CHOISIE EN VUE SIMPLE (09/09/2026).
     Le primaire et les niveaux du CECRL ne montrent pas les deux énoncés : le
     client en activait un aussitôt, par un SECOND appel réseau. `start` fait
     donc le choix lui-même et le dit ici — l'écran n'attend plus qu'un
     aller-retour au lieu de deux. Absent en vue complète, où c'est l'élève
     qui choisit. */
  chosenOptionId?: string;
  mode: TutorMode;
  recommendedStar: StarLevel;
  recommendedDifficulty: DifficultyLevel;
  notionCatalog: Array<{ id: string; label: string }>;
  visibleProgress: VisibleProgress;
  mastery?: {
    boMastery: MasteryMap;
    notionMastery: MasteryMap;
    microMastery: MasteryMap;
  };
};

export type ChooseQuestionInput = {
  sessionId: string;
  optionId: string;
};

export type AnswerInput = {
  sessionId: string;
  answer: string;
};

/**
 * Prérequis signalé « à réviser » lors d'une entrée en remédiation : sert à
 * remonter au client (puis au dashboard élève) ce qu'il devrait consolider.
 */
export type RevisionFocus = {
  microId: string;
  label: string;
  notionId: string;
  notionLabel?: string;
  cause?: string;
};

export type AnswerTutorV4Response = {
  feedback: string;
  result: { ok: boolean; flags: string[] };
  pair: TutorQuestionPair;
  /* Comme dans `StartTutorV4Response` : en vue simple, la question SUIVANTE est
     déjà choisie, et le client n'a pas à rappeler `/choose` entre deux
     questions. Absent en vue complète, où l'élève choisit. */
  chosenOptionId?: string;
  mode: TutorMode;
  recommendedStar: StarLevel;
  recommendedDifficulty: DifficultyLevel;
  visibleProgress: VisibleProgress;
  /** Présent uniquement quand on vient d'entrer en remédiation sur un prérequis. */
  aReviser?: RevisionFocus;
  /**
   * Présent TANT QUE la session est en remédiation (prérequis en cours +
   * compétence cible où l'on reviendra) → bandeau persistant côté UI.
   */
  remediation?: { prereqLabel: string; targetLabel: string };
  mastery?: {
    boMastery: MasteryMap;
    notionMastery: MasteryMap;
    microMastery: MasteryMap;
  };
  /** Pour le compteur des réponses et le relevé des réponses fausses
      (lib/server/compteurCoach.ts) : lu et retiré par /api/coach/answer,
      jamais envoyé au navigateur. */
  compte?: {
    classe: string;
    matiere: string;
    microId: string;
    questionId: string;
    enonce: string;
    attendu: string[];
  };
};

/* =========================================================
   TYPES V4 POUR LA BANQUE DE QUESTIONS
   ========================================================= */

export type SchoolLevel =
  // ⭐ 15/12/2026 — la grande section (maternelle), manim/PLAN-grande-section.md.
  | "ps"
  | "ms"
  | "gs"
  | "cp"
  | "ce1"
  | "ce2"
  | "cm1"
  | "cm2"
  | "6e"
  | "5e"
  | "4e"
  | "3e"
  | "seconde"
  | "premiere"
  | "premiere-spe"
  | "terminale-spe"
  | "stmg"
  | "adulte"
  | "a1"
  | "a2"
  | "b1"
  | "b2"
  | "c1"
  /* Les deux portes du coach IA, calées sur les paliers Pix : novice +
     indépendant d'un côté, avancé + expert de l'autre. Ce ne sont pas des
     classes non plus — voir lib/tutor-v4/knowledge/ia/pix/socle.ts. */
  | "pix-college"
  | "pix-lycee";
/* ⛔ `eco-decouverte`, `eco-college` et `eco-lycee` ont été RETIRÉS le
   10/09/2026 : le coach d'économie est passé en A1 → B2, quatre paliers écrits
   chacun de leur côté. Voir NiveauEconomie dans lib/tutor-v4/catalog.ts pour
   ce que ces trois-là cachaient. */
export type SubjectCode =
  | "maths"
  | "francais"
  | "english-maths"
  | "economie"
  | "espagnol"
  | "ia";

export type TutorGeneratedQuestionV4 = {
  text: string;
  format: QuestionFormat;
  choices?: string[];
  expected: string[];
  comparator: ComparatorName;
  explanation?: string;
  canvas?: CanvasFigure;
  choiceDiagnostics?: ChoiceDiagnostic[];
  saisie?: SaisieReponse;
  /** ⭐ 28/11/2026 — DICTÉE : le mot (ou la phrase) que la voix DIT sans l'écrire.
   *  Le coach le prononce avant l'énoncé et sur le bouton « Écoute le mot ». */
  aDicter?: string;
  /** ⭐ 15/12/2026 — RÉPONSES EN IMAGES (grande section : l'enfant ne lit pas).
   *  Clé = le TEXTE d'un choix (c'est lui que la voix dit et que `mcq_exact`
   *  compare) ; valeur = le dessin montré sur le bouton à la place du texte.
   *  Le texte reste un nom qu'un enfant de 5 ans comprend à l'oreille
   *  (« les poissons rouges »), jamais la réponse elle-même. */
  choixDessins?: Record<string, CanvasFigure>;
};

export type TutorBankItemFixedV4 = {
  kind: "fixed";
  id: string;
  niveau: SchoolLevel;
  matiere: SubjectCode;
  notionId: string;
  microId: string;
  difficulty: DifficultyLevel;
  theme?: QuestionTheme;
  text: string;
  format: QuestionFormat;
  choices?: string[];
  expected: string[];
  comparator: ComparatorName;
  hint?: string;
  explanation?: string;
  tags?: string[];
  canvas?: CanvasFigure;
  audioSrc?: string;
  choiceDiagnostics?: ChoiceDiagnostic[];
  saisie?: SaisieReponse;
  /** ⭐ 28/11/2026 — DICTÉE : le mot (ou la phrase) que la voix DIT sans l'écrire.
   *  Le coach le prononce avant l'énoncé et sur le bouton « Écoute le mot ». */
  aDicter?: string;
  /** ⭐ 15/12/2026 — RÉPONSES EN IMAGES (grande section : l'enfant ne lit pas).
   *  Clé = le TEXTE d'un choix (c'est lui que la voix dit et que `mcq_exact`
   *  compare) ; valeur = le dessin montré sur le bouton à la place du texte.
   *  Le texte reste un nom qu'un enfant de 5 ans comprend à l'oreille
   *  (« les poissons rouges »), jamais la réponse elle-même. */
  choixDessins?: Record<string, CanvasFigure>;
};

export type TutorBankItemTemplateV4 = {
  kind: "template";
  id: string;
  niveau: SchoolLevel;
  matiere: SubjectCode;
  notionId: string;
  microId: string;
  difficulty: DifficultyLevel;
  theme?: QuestionTheme;
  hint?: string;
  tags?: string[];
  /**
   * Tire une question.
   *
   * `ctx.eviter` contient les empreintes (`lib/tutor-v4/fingerprint.ts`) des
   * questions déjà servies récemment. Un gabarit qui SAIT choisir dans son
   * réservoir peut s'en servir pour tirer sans remise, et rendre du neuf du
   * premier coup.
   *
   * ⚠️ L'ARGUMENT EST FACULTATIF, ET C'EST VOLONTAIRE. Les 381 générateurs
   * déjà écrits l'ignorent : une fonction `() => Q` reste assignable ici. Pour
   * eux, rien ne change — le moteur retire à l'aveugle jusqu'à dix fois, comme
   * avant. On n'ajoute pas une obligation à trois cents fichiers pour un gain
   * qui ne concerne que les réservoirs à cas.
   */
  generate: (ctx?: {
    eviter?: ReadonlySet<string>;
  }) => TutorGeneratedQuestionV4;
};

export type TutorBankItemV4 =
  | TutorBankItemFixedV4
  | TutorBankItemTemplateV4;

/* =========================================================
   TYPES V4 POUR KNOWLEDGE ET MATRICE
   ========================================================= */

export type MatrixValue = -3 | -2 | -1 | 0 | 1 | 2 | 3;

export type SkillMatrix = {
  id: string;
  classe: SchoolLevel;
  matiere: SubjectCode;
  microSkillIndex: string[];
  matrix: MatrixValue[][];
};

export type KnowledgeBoCompetence = {
  boId: string;
  label: string;
};

export type KnowledgeNotion = {
  id: string;
  label: string;
  boId: string;
  prerequis: string[];
  microTargets: string[];
  levels: number[];
};

export type KnowledgeMicroSkill = {
  id: string;
  label: string;
  notionId: string;
  boId: string;
  prerequis: string[];
};

export type KnowledgePack = {
  id: string;
  classe: string;
  matiere: string;
  bo_competences: KnowledgeBoCompetence[];
  notions: KnowledgeNotion[];
  microSkills: KnowledgeMicroSkill[];
  microGraph: unknown[];
};
