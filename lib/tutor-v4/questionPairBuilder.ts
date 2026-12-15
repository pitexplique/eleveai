// app/tutor-v4/questionpairbuilder
import { randomUUID } from "crypto";
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";

/**
 * Les propositions d'un QCM, sans doublon. On compare les chaînes rognées :
 * deux lignes qui ne diffèrent que par une espace sont la même pour l'élève.
 */
function uniques(choices: string[]): string[] {
  const vus = new Set<string>();
  return choices.filter((c) => {
    const k = c.trim();
    if (vus.has(k)) return false;
    vus.add(k);
    return true;
  });
}

/**
 * Mélange les choix QCM de façon déterministe (seed basé sur l'id de la question)
 * afin que la bonne réponse ne soit jamais systématiquement en première position.
 *
 * FILET, PAS CORRECTIF (02/08/2026) : on retire au passage les propositions en
 * double. Un gabarit dont le piège coïncide avec la bonne réponse pour certains
 * tirages — les coordonnées inversées quand x = y, $a^{m+n}$ quand m = n = 2 —
 * affichait deux lignes identiques, toutes les deux justes. Trois propositions
 * distinctes valent mieux que quatre dont deux se répètent, mais ça reste un
 * pis-aller : le vrai correctif est dans la banque, et
 * `scripts/verifier-doublons-choix.ts` dit lesquelles restent à écrire.
 */
function shuffleChoices(choices: string[], id: string): string[] {
  // Seed numérique simple depuis les charCodes de l'id
  let seed = 0;
  for (let i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) >>> 0;

  const arr = uniques(choices);
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    // ⚠️ 11/08/2026 — c'était `seed % (i + 1)`, et le mélange était FAUX sur
    // les QCM à quatre lignes : la bonne réponse tombait en 1ʳᵉ ligne 33,3 %
    // du temps et en 2ᵉ 16,7 %, au lieu de 25 % partout. Mesuré sur 200 000
    // tirages, à trois lignes comme à deux le biais n'apparaissait pas — d'où
    // son invisibilité.
    // La cause : le dernier tour fait `% 2`, c'est-à-dire le BIT DE POIDS
    // FAIBLE d'un générateur congruentiel de modulo 2³². Ce bit-là alterne, il
    // n'est pas aléatoire. On lit donc les bits de POIDS FORT, qui le sont.
    // Un enfant qui cliquait toujours la première ligne avait 33 % de réussite
    // au lieu de 25.
    const j = Math.floor((seed / 0x100000000) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
import type {
  CanvasFigure,
  ChoiceDiagnostic,
  ComparatorName,
  DifficultyLevel,
  QuestionFormat,
  QuestionTheme,
  StarLevel,
  TutorQuestionOption,
  TutorQuestionPair,
} from "@/lib/tutor-v4/types";

/* L'empreinte de contenu a été sortie d'ici le 17/08/2026 : les gabarits en ont
   besoin pour tirer ailleurs que dans ce qui a déjà été servi, et la mémoire
   des questions vues doit voyager jusqu'au navigateur. Voir fingerprint.ts. */
import { contentFingerprint, extractFingerprint } from "@/lib/tutor-v4/fingerprint";

function materializeBankItem(
  item: TutorBankItemV4,
  avoidFingerprints?: Set<string>
): {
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
  saisie?: TutorQuestionOption["saisie"];
  aDicter?: string;
  choixDessins?: TutorQuestionOption["choixDessins"];
  difficulty: number;
} {
  if (item.kind === "fixed") {
    return {
      id: item.id,
      notionId: item.notionId,
      microId: item.microId,
      text: item.text,
      format: item.format,
      // ⚠️ 11/08/2026 — le mélange était amorcé par `item.id`, CONSTANT pour un
      // item figé : la permutation était donc la même pour tous les élèves, à
      // tous les tirages, pour toujours. Mesuré sur les 686 items fixes du
      // français : 0 changeaient de place, et la bonne réponse tombait en
      // PREMIÈRE ligne dans 33,5 % des cas. Un enfant qui refait le même item
      // retient la position, pas la réponse.
      // Les gabarits, eux, allaient bien : leur `generatedId` contient déjà
      // l'horloge et un aléa. On leur emprunte leur amorce.
      // ⚠️ Ne change RIEN à la correction : `ChoiceDiagnostic.choice` est le
      // TEXTE du distracteur et `mcq_exact` compare du texte — jamais un rang.
      choices: item.choices
        ? shuffleChoices(
            item.choices as string[],
            `${item.id}__${Date.now()}_${Math.floor(Math.random() * 10000)}`,
          )
        : undefined,
      expected: item.expected,
      comparator: item.comparator,
      hint: item.hint,
      explanation: item.explanation,
      canvas: item.canvas,
      audioSrc: item.audioSrc,
      choiceDiagnostics: item.choiceDiagnostics,
      saisie: item.saisie,
      aDicter: item.aDicter,
      choixDessins: item.choixDessins,
      difficulty: item.difficulty,
    };
  }

  /* Anti-répétition de CONTENU, en deux temps.
     1. On DIT au gabarit ce qu'il doit éviter. Celui qui sait choisir dans son
        réservoir rend du neuf du premier coup.
     2. Pour les autres — la grande majorité, qui ignorent l'argument — on
        retire à l'aveugle, jusqu'à dix fois.
     ⚠️ Le retirage aveugle n'est pas fiable : sur un réservoir de six cas dont
     cinq déjà vus, dix tirages échouent encore une fois sur six, et coûtent dix
     appels pour ça. C'est la raison d'être du premier temps. */
  const eviter = avoidFingerprints;
  let generated = item.generate({ eviter });
  let fp = contentFingerprint(generated.text, generated.choices);
  if (avoidFingerprints && avoidFingerprints.size > 0) {
    for (let k = 0; k < 10 && avoidFingerprints.has(fp); k++) {
      generated = item.generate({ eviter });
      fp = contentFingerprint(generated.text, generated.choices);
    }
  }
  const generatedId = `${item.id}__fp${fp}__${Date.now()}_${Math.floor(Math.random() * 10000)}`;

  return {
    id: generatedId,
    notionId: item.notionId,
    microId: item.microId,
    text: generated.text,
    format: generated.format ?? "short",
    choices: generated.choices ? shuffleChoices(generated.choices, generatedId) : undefined,
    expected: generated.expected,
    comparator: generated.comparator,
    hint: item.hint,
    explanation: generated.explanation,
    canvas: generated.canvas,
    choiceDiagnostics: generated.choiceDiagnostics,
    saisie: generated.saisie,
    aDicter: generated.aDicter,
    choixDessins: generated.choixDessins,
    difficulty: item.difficulty,
  };
}

function normalizeDifficulty(difficulty: number): DifficultyLevel {
  if (difficulty <= 1) return 1;
  if (difficulty === 2) return 2;
  if (difficulty === 3) return 3;
  if (difficulty === 4) return 4;
  return 5;
}

function difficultyToStar(difficulty: number): StarLevel {
  return normalizeDifficulty(difficulty);
}

function inferTheme(text: string): QuestionTheme {
  const t = text.toLowerCase();

  if (
    t.includes("réunion") ||
    t.includes("saint-pierre") ||
    t.includes("saint-paul") ||
    t.includes("samoussa") ||
    t.includes("bouchon") ||
    t.includes("mangue")
  ) {
    return "reunion";
  }

  if (
    t.includes("sport") ||
    t.includes("foot") ||
    t.includes("tournoi") ||
    t.includes("maillot") ||
    t.includes("gourde")
  ) {
    return "sport";
  }

  if (
    t.includes("cuisine") ||
    t.includes("recette") ||
    t.includes("yaourt") ||
    t.includes("œuf") ||
    t.includes("oeuf")
  ) {
    return "cuisine";
  }

  if (
    t.includes("jeu vidéo") ||
    t.includes("jeux vidéo") ||
    t.includes("potion") ||
    t.includes("pièce") ||
    t.includes("pièces")
  ) {
    return "jeux_video";
  }

  return "neutral";
}

function inferFamilyId(item: TutorBankItemV4): string {
  if (item.id.includes("qcm")) return `${item.microId}_qcm`;
  if (item.id.includes("tpl")) return `${item.microId}_template`;
  if (item.id.includes("canvas")) return `${item.microId}_canvas`;
  return `${item.microId}_fixed`;
}

function toTutorQuestionOption(
  item: TutorBankItemV4,
  avoidFingerprints?: Set<string>
): TutorQuestionOption {
  const q = materializeBankItem(item, avoidFingerprints);
  const difficulty = normalizeDifficulty(q.difficulty);
  const starLevel = difficultyToStar(q.difficulty);

  return {
    id: q.id,
    notionId: q.notionId,
    microId: q.microId,
    text: q.text,
    format: q.format,
    choices: q.choices,
    expected: q.expected,
    comparator: q.comparator,
    hint: q.hint,
    explanation: q.explanation,
    canvas: q.canvas,
    audioSrc: q.audioSrc,
    choiceDiagnostics: q.choiceDiagnostics,
    saisie: q.saisie,
    aDicter: q.aDicter,
    choixDessins: q.choixDessins,
    meta: {
      familyId: inferFamilyId(item),
      theme: inferTheme(q.text),
      supportLevel: q.hint ? "medium" : "low",
      readingLoad:
        q.text.length < 60 ? "short" : q.text.length < 120 ? "medium" : "long",
      challengeType: q.format === "qcm" ? "guided" : "direct",
      difficulty,
      starLevel,
    },
  };
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/**
 * POIDS D'UN GABARIT DANS LE TIRAGE.
 *
 * `pickRandom` est uniforme : dans une micro qui compte deux items figés et un
 * gabarit de dix cas, l'item qui porte dix des douze questions sortait une fois
 * sur trois. Plus un gabarit était riche, moins on l'exploitait.
 *
 * ⚠️ VALEUR PROVISOIRE, À CALER PAR LA MESURE — pas décrétée pour de bon.
 * Trois est un point de départ prudent : il rétablit l'ordre sans noyer les
 * items figés, qui portent ailleurs les pièges et les cas remarquables (en
 * maths, un `fixed` est souvent le contre-exemple qu'on veut absolument
 * servir). À vérifier avec scripts/mesurer-repetitions.ts, sur plusieurs
 * classes : le bon réglage est celui qui recule la première répétition sans
 * faire disparaître les items écrits à la main.
 *
 * Effet nul là où tout est du même type — CM1 en maths, presque uniquement des
 * gabarits — et correctif là où c'est mixte. C'est exactement ce qu'on veut.
 */
const POIDS_GABARIT = 3;

function poidsDe(item: TutorBankItemV4): number {
  return item.kind === "template" ? POIDS_GABARIT : 1;
}

/** Tirage proportionnel au poids. Uniforme si tous les poids sont égaux. */
function pickPondere(items: TutorBankItemV4[]): TutorBankItemV4 {
  const total = items.reduce((s, item) => s + poidsDe(item), 0);
  let tirage = Math.random() * total;
  for (const item of items) {
    tirage -= poidsDe(item);
    if (tirage <= 0) return item;
  }
  return items[items.length - 1];
}

function isGoodContrast(a: TutorQuestionOption, b: TutorQuestionOption): boolean {
  if (a.id === b.id) return false;

  return (
    a.meta.theme !== b.meta.theme ||
    a.meta.familyId !== b.meta.familyId ||
    a.format !== b.format ||
    a.meta.difficulty !== b.meta.difficulty
  );
}

export function buildQuestionPair(args: {
  bank: TutorBankItemV4[];
  notionId: string;
  microId: string;
  recommendedStar: StarLevel;
  recentQuestionIds?: string[];
  preferExactStar?: boolean;
  /**
   * Autorise une micro qui ne compte qu'UN SEUL item de banque.
   *
   * Le mode complet oppose deux questions et a donc besoin de deux items
   * distincts. Le mode simple, lui, n'en affiche qu'une : rien ne justifie
   * qu'il exige une paire. Or la règle « au moins deux items » s'appliquait
   * aux deux, et une classe bâtie sur des GÉNÉRATEURS — un gabarit par micro,
   * mais 94 questions distinctes en médiane — n'a qu'un item par micro. Elle
   * passait les cinq vérificateurs au vert et ne démarrait pas dans le coach :
   * « Aucune paire disponible dans la notion … ».
   *
   * Quand l'unique item est un générateur, le second tirage vient donc du même
   * gabarit — avec d'autres nombres, l'empreinte de contenu garantissant qu'il
   * ne redonne pas la question déjà servie.
   */
  allowSingleItem?: boolean;
}): TutorQuestionPair {
  const {
    bank,
    notionId,
    microId,
    recommendedStar,
    recentQuestionIds = [],
    preferExactStar = false,
    allowSingleItem = false,
  } = args;

  const allForMicro = bank.filter(
    (item) => item.notionId === notionId && item.microId === microId
  );

  // Les questions générées (kind "template") sont matérialisées avec un id
  // suffixé (`${item.id}_${Date.now()}_${aléa}`) : recentQuestionIds contient
  // ces ids générés, jamais l'id du gabarit nu. On compare donc aussi par
  // préfixe, sinon le filtre anti-répétition est inopérant (retour élève du
  // 11/06/2026 : « ça me repose la même question en boucle »).
  const lastSeenIndex = (item: TutorBankItemV4) => {
    for (let i = recentQuestionIds.length - 1; i >= 0; i--) {
      const recentId = recentQuestionIds[i];
      if (recentId === item.id || recentId.startsWith(`${item.id}_`)) return i;
    }
    return -1;
  };

  /**
   * ⚠️ L'EXCLUSION PAR IDENTIFIANT NE VAUT QUE POUR LES ITEMS FIGÉS (17/08/2026).
   *
   * Un `fixed` vu une fois est épuisé : il n'a qu'une question, et rien d'autre
   * ne le protège. L'écarter est juste.
   *
   * Un `template`, lui, en a autant que son réservoir compte de cas — et il est
   * déjà défendu par un critère plus fin, l'empreinte de CONTENU
   * (`avoidFingerprints`), qui sait ce qui a été servi et pas seulement qui l'a
   * servi. Or l'id généré commence par l'id du gabarit (`monGabarit__fp…`), si
   * bien que la comparaison par préfixe écartait le gabarit ENTIER dès la
   * première variante. Dans une micro à deux items figés et un gabarit de dix
   * cas, l'item qui porte 83 % de la variété était déclaré « déjà vu » alors
   * qu'il lui restait neuf questions.
   */
  const filtered = allForMicro.filter(
    (item) => item.kind === "template" || lastSeenIndex(item) === -1
  );

  // Banque trop petite pour éviter toutes les questions récentes : on reprend
  // alors les moins récemment posées, en écartant si possible les plus
  // récentes.
  let usable: typeof allForMicro;
  if (filtered.length >= 2) {
    usable = filtered;
  } else {
    const byRecency = [...allForMicro].sort(
      (x, y) => lastSeenIndex(x) - lastSeenIndex(y)
    );
    usable = byRecency.slice(0, Math.max(2, byRecency.length - 2));
  }

  // Un seul item suffit quand il s'agit d'un GÉNÉRATEUR : les deux tirages en
  // sortiront avec des nombres différents. Un item figé, lui, ne peut pas se
  // dédoubler — il redonnerait deux fois la même question.
  const singleGenerateur =
    allowSingleItem && usable.length === 1 && usable[0].kind === "template";

  if (usable.length < 2 && !singleGenerateur) {
    throw new Error(
      `Pas assez de questions disponibles pour ${notionId}/${microId} en V4.`
    );
  }

  const nearLevel = usable.filter((item) => {
    const star = difficultyToStar(item.difficulty);
    return Math.abs(star - recommendedStar) <= 1;
  });

  const exactLevel = usable.filter((item) => {
    const star = difficultyToStar(item.difficulty);
    return star === recommendedStar;
  });

  const source =
    preferExactStar && exactLevel.length >= 2
      ? exactLevel
      : nearLevel.length >= 2
      ? nearLevel
      : usable;

  // Empreintes de contenu récemment servies (extraites des ids récents) : on
  // évite de reposer la même question, et que les deux options d'une paire
  // soient identiques.
  const avoidFingerprints = new Set<string>();
  for (const id of recentQuestionIds) {
    const fp = extractFingerprint(id);
    if (fp) avoidFingerprints.add(fp);
  }

  /**
   * ⭐ UN GABARIT SERVI À L'UNE DES DEUX DERNIÈRES QUESTIONS CÈDE SA PLACE
   * (30/09/2026, accord de Frédéric). Ses élèves de 4e : « des questions
   * reviennent souvent ». Un gabarit n'est jamais écarté par son id (voir
   * plus haut), et il pèse `POIDS_GABARIT` : à une étoile qui n'en compte que
   * deux, le même revenait une question sur deux, avec la même PHRASE et
   * d'autres nombres. Mesuré avec ce builder, séries de 20 : 4 à 7 fois
   * « même gabarit deux fois de suite ».
   * Ici, on PRÉFÈRE ce qui n'a pas servi aux `GABARITS_RECENTS` dernières
   * questions — chaque question inscrit DEUX ids (options A et B). Ce n'est
   * qu'une préférence : si tout a servi récemment, on garde la source entière,
   * et une micro à gabarit unique continue de démarrer (`allowSingleItem`).
   * ⚠️ Cela n'invente aucune phrase : une micro dont les gabarits n'ont qu'une
   * tournure se répare dans sa BANQUE (scripts/mesurer-squelettes-coach.ts).
   */
  const GABARITS_RECENTS = 2;
  const servi = (item: TutorBankItemV4) =>
    item.kind === "template" &&
    lastSeenIndex(item) >= recentQuestionIds.length - 2 * GABARITS_RECENTS;
  const plutotFrais = (items: TutorBankItemV4[]) => {
    const frais = items.filter((item) => !servi(item));
    return frais.length > 0 ? frais : items;
  };

  const firstItem = pickPondere(plutotFrais(source));
  const optionA = toTutorQuestionOption(firstItem, avoidFingerprints);

  // Avec un générateur unique, on retire dans le MÊME gabarit : `avoidForB`
  // écarte l'empreinte de l'option A, donc le second tirage porte d'autres
  // nombres.
  const remaining = singleGenerateur
    ? [firstItem]
    : plutotFrais(source.filter((item) => item.id !== firstItem.id));

  if (remaining.length === 0) {
    throw new Error(
      `Impossible de construire une paire contrastée pour ${notionId}/${microId}.`
    );
  }

  // Option B : on évite aussi le contenu exact de l'option A.
  const avoidForB = new Set(avoidFingerprints);
  avoidForB.add(contentFingerprint(optionA.text, optionA.choices));

  const contrasted = remaining
    .map((item) => toTutorQuestionOption(item, avoidForB))
    .filter((candidate) => isGoodContrast(optionA, candidate));

  const optionB =
    contrasted.length > 0
      ? pickRandom(contrasted)
      : toTutorQuestionOption(pickPondere(remaining), avoidForB);

  const recommendedDifficulty: DifficultyLevel = recommendedStar;

  return {
    pairId: randomUUID(),
    notionId,
    microId,
    recommendedDifficulty,
    recommendedStar,
    optionA,
    optionB,
  };
}
