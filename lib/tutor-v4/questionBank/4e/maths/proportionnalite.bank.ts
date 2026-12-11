// lib/tutor-v4/question-banks/maths/4e/proportionnalite.bank.ts

/**
 * =========================================================
 * PROPORTIONNALITE.BANK.TS
 * =========================================================
 *
 * Banque de questions Tutor V4 - Mathématiques 4e
 * Notion : Proportionnalité
 *
 * Progression :
 * - reconnaître une situation proportionnelle ;
 * - utiliser un tableau ;
 * - calculer une quatrième proportionnelle ;
 * - utiliser un coefficient ou le passage à l’unité ;
 * - calculer/interpréter un pourcentage ;
 * - utiliser un coefficient multiplicateur ;
 * - interpréter une évolution ;
 * - résoudre des problèmes contextualisés ;
 * - éviter les pièges classiques.
 *
 * ⛔ 30/09/2026 — LES DÉFIS DE POURCENTAGE ONT CHANGÉ DE MICRO. Sept items
 * `prop_defi_*` (« + 20 % puis − 20 % », « augmenter de 30 %, c'est × 0,3 ? »…)
 * étaient restés dans `prop_defi` (notion prop_proportionnalite) après la
 * scission du 28/08, qui a envoyé les pourcentages dans prop_ratio_pourcentage.
 * Un élève du chapitre « Proportionnalité » tombait donc sur des pourcentages
 * au défi. Ils portent maintenant `microId: "prop_pourcentage_defi"` (« Défis sur
 * les ratios et les pourcentages ») : leurs `id` n'ont pas changé, rien n'est
 * supprimé.
 * ⭐ 02/10/2026 — la notion est coupée en deux : ces sept défis et les micros
 * de pourcentage vont dans `prop_pourcentages`, micro `prop_pourcentage_defi`
 * (« Défis sur les pourcentages »).
 * ⭐ 30/09/2026 — les gabarits tirent une SITUATION × une TOURNURE : les élèves
 * de 4e de Frédéric voyaient revenir la même phrase (mesure :
 * scripts/mesurer-squelettes-coach.ts).
 */

import type {
  TutorBankItemV4,
  TableauProportionnaliteCanvasData,
} from "@/lib/tutor-v4/types";
import type { FonctionGraphiqueCanvasData } from "@/lib/tutor-v4/types_canvas";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  return melangeEnPlace([...arr]);
}

function formatNumber(n: number) {
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
}

export function makeChoices(correct: string, wrongs: readonly string[]) {
  // Jamais deux fois la même ligne. Un gabarit dont le piège coïncide avec la
  // bonne réponse (les coordonnées inversées quand x = y, un arrondi égal à la
  // valeur de départ…) affichait la même proposition deux fois, et l'élève
  // voyait deux réponses justes. Dédupliquer AVANT de couper à quatre laisse
  // aussi une chance aux distracteurs surnuméraires de prendre la place.
  // ⚠️ 04/08/2026 — la bonne réponse était jetée dans le même chapeau que les
  // pièges : à cinq pièges écrits, le mélange pouvait la laisser au fond et
  // le découpage à quatre l'emportait. L'élève voyait alors quatre pièges et
  // rien d'autre. On la met de côté, on tire trois distracteurs, on mélange.
  const distracteurs = shuffle(
    Array.from(new Set(wrongs)).filter((w) => w !== correct),
  ).slice(0, 3);
  return shuffle([correct, ...distracteurs]);
}
export function tableauProportionnaliteCanvas(params: {
  rowLabels: string[];
  values: string[][];
  missing: Array<{ row: number; col: number }>;
  colLabels?: string[];
  highlightedCells?: Array<{ row: number; col: number }>;
}): TableauProportionnaliteCanvasData {
  return {
    kind: "tableau_proportionnalite",
    rows: params.values.length,
    cols: params.values[0]?.length ?? 0,
    rowLabels: params.rowLabels,
    colLabels: params.colLabels,
    values: params.values,
    missing: params.missing,
    highlightedCells: params.highlightedCells,
    display: {
      showRowLabels: true,
      showColLabels: true,
      showMissing: true,
      showGrid: true,
    },
  };
}

/* =========================================================
   SITUATIONS × TOURNURES — 30/09/2026
   ---------------------------------------------------------
   ⛔ POURQUOI. Les élèves de 4e de Frédéric : « des questions reviennent
   souvent ». Les gabarits changeaient les NOMBRES mais gardaient la même
   PHRASE, et l'élève reconnaît la phrase (mesuré : 8 à 10 squelettes par
   micro, 13 à 18 répétitions sur 20 questions).
   Chaque gabarit compose désormais une SITUATION (18 contextes, un seul
   réunionnais par table) et une TOURNURE (3 à 6 façons de poser la même
   question). Instrument : scripts/mesurer-squelettes-coach.ts 4e <notion>.
   ⚠️ Un contexte ajouté doit rester plausible (un prix de baguette n'est pas
   à 40 €) et ses phrases doivent se lire à la suite : `lien` est une
   proposition sans majuscule ni point final, `demandeB` une question entière.
   ========================================================= */

/** Nombre écrit à la française (virgule décimale), pour le TEXTE. */
function fr(n: number) {
  return formatNumber(n).replace(".", ",");
}

/**
 * Réponse attendue, écrite à la française (le comparateur accepte aussi le
 * point : « 1.3 » vaut « 1,3 »). ⭐ 07/10/2026 (Frédéric) : l'UNITÉ va dans la
 * réponse quand c'est une mesure (« 12 € », « 45 min ») ; l'élève peut
 * l'omettre, mais pas en écrire une autre (lib/answerMatch.ts). Pour un
 * dénombrement (« 12 pages », « 300 habitants »), pas d'unité.
 * ⚠️ Plus de forme « 1.3 » en tête : le contrôle commun refuse le point décimal.
 */
const UNITES_MESURE = new Set(["€", "km", "m", "cm", "g", "kg", "L", "mL", "kWh", "m²", "h", "min", "%", "Go", "tonnes", "hectares"]);
export function attendu(n: number, u = "") {
  const unite = u === "minutes" ? "min" : u === "heures" ? "h" : u;
  if (!UNITES_MESURE.has(unite)) return [fr(n)];
  const enLettres = unite === "min" ? [`${fr(n)} minutes`] : unite === "h" ? [`${fr(n)} heures`] : [];
  return [`${fr(n)} ${unite}`, ...enLettres];
}

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Première lettre seulement : « Peinture (L) » → « peinture (L) », pas « (l) ». */
function minuscule(s: string) {
  return s.charAt(0).toLowerCase() + s.slice(1);
}

/** « que » + proposition, avec l'élision : « qu’en 3 h », « qu’un robinet ». */
function que(s: string) {
  return /^[aeiouyàâéèêîô]/i.test(s) ? `qu’${s}` : `que ${s}`;
}

/** « de » + groupe nominal : « du prix », « de la population », « de ce tarif ». */
function deArt(g: string) {
  return g.startsWith("le ") ? `du ${g.slice(3)}` : `de ${g}`;
}

/** « à » + groupe nominal : « au loyer », « à la facture ». */
function aArt(g: string) {
  return g.startsWith("le ") ? `au ${g.slice(3)}` : `à ${g}`;
}

function expl(definition: string, methode: string, calcul: string, conclusion: string) {
  return `Définition : ${definition}\n\nMéthode : ${methode}\n\nCalcul : ${calcul}\n\nConclusion : ${conclusion}`;
}

const DEF_PROP =
  "deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.";

/** Une situation de proportionnalité : grandeur A (n) → grandeur B (m = n × k). */
type SituationProp = {
  /** Groupe nominal qui nomme la situation : « un robinet qui fuit ». */
  titre: string;
  /** Phrase d'introduction SANS hypothèse de proportionnalité (pour « reconnaître »). */
  intro: string;
  /** Un relevé court, après l'intro : « en 2 h, il parcourt 40 km ». */
  couple: (n: number, m: number) => string;
  /** La situation, proportionnelle par hypothèse. */
  lien: (n: number, m: number) => string;
  /** La même, données dans l'autre ordre. */
  lien2: (n: number, m: number) => string;
  /** Question qui demande la grandeur B pour n. */
  demandeB: (n: number) => string;
  /** Groupe nominal de la grandeur B pour n : « le prix de 7 kg de pommes ». */
  valeurB: (n: number) => string;
  /** Question qui demande la grandeur A pour m. */
  demandeA: (m: number) => string;
  /** La valeur pour une unité : « le prix d’un kilogramme de pommes ». */
  unite: string;
  uniteFem: boolean;
  uB: string;
  uA: string;
  labelA: string;
  labelB: string;
  /** « de la masse (en kg) au prix (en €) ». */
  passage: string;
  qProp: string;
  n: [number, number];
  k: number[];
  /** Écarts plausibles pour fabriquer une situation NON proportionnelle. */
  ecart: number[];
};

const SITUATIONS: SituationProp[] = [
  {
    titre: "un achat de pommes au marché",
    intro: "Au marché, on relève le prix des pommes",
    couple: (n, m) => `${n} kg coûtent ${m} €`,
    lien: (n, m) => `${n} kg de pommes coûtent ${m} €`,
    lien2: (n, m) => `on paie ${m} € pour ${n} kg de pommes`,
    demandeB: (n) => `Combien coûtent ${n} kg de pommes ?`,
    valeurB: (n) => `le prix de ${n} kg de pommes`,
    demandeA: (m) => `Quelle masse de pommes, en kg, peut-on acheter avec ${m} € ?`,
    unite: "le prix d’un kilogramme de pommes",
    uniteFem: false,
    uB: "€",
    uA: "kg",
    labelA: "Masse de pommes (kg)",
    labelB: "Prix (€)",
    passage: "de la masse (en kg) au prix (en €)",
    qProp: "Le prix payé est-il proportionnel à la masse de pommes ?",
    n: [2, 9],
    k: [2, 3, 4],
    ecart: [1, 2, 3],
  },
  {
    titre: "un cycliste sur une route de campagne",
    intro: "On chronomètre un cycliste sur une longue route",
    couple: (n, m) => `en ${n} h, il parcourt ${m} km`,
    lien: (n, m) => `en ${n} h, un cycliste roulant à vitesse constante parcourt ${m} km`,
    lien2: (n, m) => `un cycliste roulant à vitesse constante parcourt ${m} km en ${n} h`,
    demandeB: (n) => `Quelle distance parcourt-il en ${n} h ?`,
    valeurB: (n) => `la distance parcourue en ${n} h`,
    demandeA: (m) => `Combien d’heures lui faut-il pour parcourir ${m} km ?`,
    unite: "la distance parcourue en une heure",
    uniteFem: true,
    uB: "km",
    uA: "h",
    labelA: "Durée (h)",
    labelB: "Distance (km)",
    passage: "de la durée (en h) à la distance (en km)",
    qProp: "La distance parcourue est-elle proportionnelle à la durée ?",
    n: [2, 6],
    k: [15, 18, 20, 24, 25],
    ecart: [3, 5, 7],
  },
  {
    titre: "une coureuse à l’entraînement",
    intro: "Une coureuse note ses temps pendant un entraînement",
    couple: (n, m) => `en ${n} min, elle parcourt ${m} m`,
    lien: (n, m) => `à allure régulière, une coureuse parcourt ${m} m en ${n} min`,
    lien2: (n, m) => `une coureuse, à allure régulière, met ${n} min pour parcourir ${m} m`,
    demandeB: (n) => `Quelle distance, en mètres, parcourt-elle en ${n} min ?`,
    valeurB: (n) => `la distance parcourue en ${n} min`,
    demandeA: (m) => `Combien de minutes lui faut-il pour parcourir ${m} m ?`,
    unite: "la distance parcourue en une minute",
    uniteFem: true,
    uB: "m",
    uA: "min",
    labelA: "Durée (min)",
    labelB: "Distance (m)",
    passage: "de la durée (en min) à la distance (en m)",
    qProp: "La distance parcourue est-elle proportionnelle à la durée de course ?",
    n: [3, 12],
    k: [150, 180, 200, 220, 250],
    ecart: [20, 30, 50],
  },
  {
    titre: "une recette de crêpes",
    intro: "Une famille note la farine utilisée pour ses crêpes",
    couple: (n, m) => `pour ${n} personnes, il faut ${m} g de farine`,
    lien: (n, m) => `pour ${n} personnes, une recette de crêpes demande ${m} g de farine`,
    lien2: (n, m) => `une recette de crêpes utilise ${m} g de farine pour ${n} personnes`,
    demandeB: (n) => `Quelle masse de farine faut-il pour ${n} personnes ?`,
    valeurB: (n) => `la masse de farine nécessaire pour ${n} personnes`,
    demandeA: (m) => `Pour combien de personnes suffisent ${m} g de farine ?`,
    unite: "la masse de farine par personne",
    uniteFem: true,
    uB: "g",
    uA: "personnes",
    labelA: "Nombre de personnes",
    labelB: "Farine (g)",
    passage: "du nombre de personnes à la masse de farine (en g)",
    qProp: "La masse de farine est-elle proportionnelle au nombre de personnes ?",
    n: [2, 12],
    k: [40, 50, 60, 75],
    ecart: [10, 20, 30],
  },
  {
    titre: "un train à grande vitesse",
    intro: "Un voyageur note la distance parcourue par son train",
    couple: (n, m) => `en ${n} h, le train a parcouru ${m} km`,
    lien: (n, m) => `un train roulant à vitesse constante parcourt ${m} km en ${n} h`,
    lien2: (n, m) => `en ${n} h, un train roulant à vitesse constante parcourt ${m} km`,
    demandeB: (n) => `Quelle distance ce train parcourt-il en ${n} h ?`,
    valeurB: (n) => `la distance parcourue par le train en ${n} h`,
    demandeA: (m) => `Combien d’heures faut-il à ce train pour parcourir ${m} km ?`,
    unite: "la distance parcourue par le train en une heure",
    uniteFem: true,
    uB: "km",
    uA: "h",
    labelA: "Durée du trajet (h)",
    labelB: "Distance (km)",
    passage: "de la durée du trajet (en h) à la distance (en km)",
    qProp: "La distance parcourue par le train est-elle proportionnelle à la durée du trajet ?",
    n: [2, 5],
    k: [150, 200, 250, 300],
    ecart: [20, 30, 40],
  },
  {
    titre: "un robinet qui fuit",
    intro: "On mesure l’eau perdue par un robinet qui fuit",
    couple: (n, m) => `en ${n} jours, il perd ${m} L`,
    lien: (n, m) => `un robinet qui fuit perd ${m} L d’eau en ${n} jours`,
    lien2: (n, m) => `en ${n} jours, un robinet qui fuit perd ${m} L d’eau`,
    demandeB: (n) => `Combien de litres d’eau perd-il en ${n} jours ?`,
    valeurB: (n) => `le volume d’eau perdu en ${n} jours`,
    demandeA: (m) => `En combien de jours perd-il ${m} L d’eau ?`,
    unite: "le volume d’eau perdu en un jour",
    uniteFem: false,
    uB: "L",
    uA: "jours",
    labelA: "Durée (jours)",
    labelB: "Eau perdue (L)",
    passage: "de la durée (en jours) au volume d’eau perdu (en L)",
    qProp: "Le volume d’eau perdu est-il proportionnel au nombre de jours ?",
    n: [2, 10],
    k: [8, 10, 12, 15, 20],
    ecart: [2, 3, 5],
  },
  {
    titre: "un radiateur électrique",
    intro: "On relève la consommation d’un radiateur électrique",
    couple: (n, m) => `en ${n} h, il consomme ${m} kWh`,
    lien: (n, m) => `un radiateur électrique consomme ${m} kWh en ${n} h de fonctionnement`,
    lien2: (n, m) => `en ${n} h de fonctionnement, un radiateur électrique consomme ${m} kWh`,
    demandeB: (n) => `Combien de kWh consomme-t-il en ${n} h ?`,
    valeurB: (n) => `l’énergie consommée en ${n} h`,
    demandeA: (m) => `Pendant combien d’heures fonctionne-t-il avec ${m} kWh ?`,
    unite: "l’énergie consommée en une heure",
    uniteFem: true,
    uB: "kWh",
    uA: "h",
    labelA: "Durée (h)",
    labelB: "Énergie (kWh)",
    passage: "de la durée (en h) à l’énergie consommée (en kWh)",
    qProp: "L’énergie consommée est-elle proportionnelle à la durée de fonctionnement ?",
    n: [2, 12],
    k: [2, 3],
    ecart: [1, 2],
  },
  {
    titre: "un jardinier qui sème une pelouse",
    intro: "Un jardinier note les graines utilisées pour semer du gazon",
    couple: (n, m) => `pour ${n} m², il utilise ${m} g de graines`,
    lien: (n, m) => `pour semer ${n} m² de pelouse, il faut ${m} g de graines`,
    lien2: (n, m) => `un jardinier utilise ${m} g de graines pour semer ${n} m² de pelouse`,
    demandeB: (n) => `Quelle masse de graines faut-il pour semer ${n} m² ?`,
    valeurB: (n) => `la masse de graines pour ${n} m²`,
    demandeA: (m) => `Quelle surface, en m², peut-on semer avec ${m} g de graines ?`,
    unite: "la masse de graines pour un mètre carré",
    uniteFem: true,
    uB: "g",
    uA: "m²",
    labelA: "Surface (m²)",
    labelB: "Graines (g)",
    passage: "de la surface (en m²) à la masse de graines (en g)",
    qProp: "La masse de graines est-elle proportionnelle à la surface semée ?",
    n: [4, 20],
    k: [25, 30, 35, 40],
    ecart: [5, 10, 15],
  },
  {
    titre: "des travaux de peinture",
    intro: "Un bricoleur note la surface peinte avec ses pots de peinture",
    couple: (n, m) => `avec ${n} L, il peint ${m} m²`,
    lien: (n, m) => `${n} L de peinture permettent de couvrir ${m} m² de mur`,
    lien2: (n, m) => `pour couvrir ${m} m² de mur, il faut ${n} L de peinture`,
    demandeB: (n) => `Quelle surface de mur peut-on couvrir avec ${n} L de peinture ?`,
    valeurB: (n) => `la surface couverte avec ${n} L de peinture`,
    demandeA: (m) => `Combien de litres de peinture faut-il pour couvrir ${m} m² ?`,
    unite: "la surface couverte par un litre de peinture",
    uniteFem: true,
    uB: "m²",
    uA: "L",
    labelA: "Peinture (L)",
    labelB: "Surface (m²)",
    passage: "du volume de peinture (en L) à la surface couverte (en m²)",
    qProp: "La surface peinte est-elle proportionnelle au volume de peinture ?",
    n: [2, 8],
    k: [8, 10, 12],
    ecart: [2, 3, 4],
  },
  {
    titre: "un job d’été payé à l’heure",
    intro: "Une étudiante note ce qu’elle gagne à son job d’été",
    couple: (n, m) => `pour ${n} h, elle gagne ${m} €`,
    lien: (n, m) => `pour ${n} h de travail, une étudiante gagne ${m} €`,
    lien2: (n, m) => `une étudiante gagne ${m} € en travaillant ${n} h`,
    demandeB: (n) => `Combien gagne-t-elle pour ${n} h de travail ?`,
    valeurB: (n) => `le salaire pour ${n} h de travail`,
    demandeA: (m) => `Combien d’heures doit-elle travailler pour gagner ${m} € ?`,
    unite: "le salaire pour une heure de travail",
    uniteFem: false,
    uB: "€",
    uA: "h",
    labelA: "Durée de travail (h)",
    labelB: "Salaire (€)",
    passage: "de la durée de travail (en h) au salaire (en €)",
    qProp: "Le salaire est-il proportionnel à la durée de travail ?",
    n: [3, 20],
    k: [12, 13, 14, 15],
    ecart: [3, 5, 8],
  },
  {
    titre: "un métronome",
    intro: "Une musicienne compte les battements de son métronome",
    couple: (n, m) => `en ${n} minutes, il bat ${m} fois`,
    lien: (n, m) => `un métronome bat ${m} fois en ${n} minutes`,
    lien2: (n, m) => `en ${n} minutes, un métronome bat ${m} fois`,
    demandeB: (n) => `Combien de fois bat-il en ${n} minutes ?`,
    valeurB: (n) => `le nombre de battements en ${n} minutes`,
    demandeA: (m) => `En combien de minutes bat-il ${m} fois ?`,
    unite: "le nombre de battements par minute",
    uniteFem: false,
    uB: "battements",
    uA: "minutes",
    labelA: "Durée (min)",
    labelB: "Battements",
    passage: "de la durée (en min) au nombre de battements",
    qProp: "Le nombre de battements est-il proportionnel à la durée ?",
    n: [2, 8],
    k: [60, 80, 90, 100, 120],
    ecart: [5, 10, 15],
  },
  {
    titre: "une imprimante du CDI",
    intro: "Au CDI, on chronomètre une imprimante",
    couple: (n, m) => `en ${n} minutes, elle imprime ${m} pages`,
    lien: (n, m) => `une imprimante imprime ${m} pages en ${n} minutes`,
    lien2: (n, m) => `en ${n} minutes, une imprimante imprime ${m} pages`,
    demandeB: (n) => `Combien de pages imprime-t-elle en ${n} minutes ?`,
    valeurB: (n) => `le nombre de pages imprimées en ${n} minutes`,
    demandeA: (m) => `Combien de minutes lui faut-il pour imprimer ${m} pages ?`,
    unite: "le nombre de pages imprimées en une minute",
    uniteFem: false,
    uB: "pages",
    uA: "minutes",
    labelA: "Durée (min)",
    labelB: "Pages imprimées",
    passage: "de la durée (en min) au nombre de pages",
    qProp: "Le nombre de pages imprimées est-il proportionnel à la durée ?",
    n: [2, 10],
    k: [12, 15, 20, 25],
    ecart: [2, 3, 5],
  },
  {
    titre: "un club de basket qui achète des ballons",
    intro: "Un club de basket compare ses factures de ballons",
    couple: (n, m) => `${n} ballons coûtent ${m} €`,
    lien: (n, m) => `un club de basket paie ${m} € pour ${n} ballons identiques`,
    lien2: (n, m) => `${n} ballons de basket identiques coûtent ${m} €`,
    demandeB: (n) => `Combien coûtent ${n} de ces ballons ?`,
    valeurB: (n) => `le prix de ${n} ballons`,
    demandeA: (m) => `Combien de ballons peut-on acheter avec ${m} € ?`,
    unite: "le prix d’un ballon",
    uniteFem: false,
    uB: "€",
    uA: "ballons",
    labelA: "Nombre de ballons",
    labelB: "Prix (€)",
    passage: "du nombre de ballons au prix (en €)",
    qProp: "Le prix payé est-il proportionnel au nombre de ballons ?",
    n: [2, 12],
    k: [15, 18, 20, 25],
    ecart: [2, 5, 8],
  },
  {
    titre: "un séjour en auberge de jeunesse",
    intro: "Des randonneurs comparent le prix de leurs nuits en auberge de jeunesse",
    couple: (n, m) => `${n} nuits coûtent ${m} €`,
    lien: (n, m) => `dans une auberge de jeunesse, ${n} nuits coûtent ${m} €`,
    lien2: (n, m) => `un séjour de ${n} nuits dans une auberge de jeunesse coûte ${m} €`,
    demandeB: (n) => `Combien coûtent ${n} nuits ?`,
    valeurB: (n) => `le prix de ${n} nuits`,
    demandeA: (m) => `Combien de nuits peut-on payer avec ${m} € ?`,
    unite: "le prix d’une nuit",
    uniteFem: false,
    uB: "€",
    uA: "nuits",
    labelA: "Nombre de nuits",
    labelB: "Prix (€)",
    passage: "du nombre de nuits au prix (en €)",
    qProp: "Le prix payé est-il proportionnel au nombre de nuits ?",
    n: [2, 10],
    k: [22, 25, 28, 30],
    ecart: [3, 5, 10],
  },
  {
    titre: "des letchis au marché de Saint-Pierre",
    intro: "Au marché de Saint-Pierre, on relève le prix des letchis",
    couple: (n, m) => `${n} kg coûtent ${m} €`,
    lien: (n, m) => `au marché de Saint-Pierre, ${n} kg de letchis coûtent ${m} €`,
    lien2: (n, m) => `un marchand de Saint-Pierre vend ${n} kg de letchis pour ${m} €`,
    demandeB: (n) => `Combien coûtent ${n} kg de letchis ?`,
    valeurB: (n) => `le prix de ${n} kg de letchis`,
    demandeA: (m) => `Quelle masse de letchis, en kg, peut-on acheter avec ${m} € ?`,
    unite: "le prix d’un kilogramme de letchis",
    uniteFem: false,
    uB: "€",
    uA: "kg",
    labelA: "Masse de letchis (kg)",
    labelB: "Prix (€)",
    passage: "de la masse (en kg) au prix (en €)",
    qProp: "Le prix payé est-il proportionnel à la masse de letchis ?",
    n: [2, 8],
    k: [4, 5, 6, 8],
    ecart: [1, 2, 3],
  },
  {
    titre: "la préparation d’un jus d’orange",
    intro: "Au self, on note le nombre d’oranges pressées pour faire du jus",
    couple: (n, m) => `pour ${n} L de jus, il faut ${m} oranges`,
    lien: (n, m) => `pour préparer ${n} L de jus, il faut presser ${m} oranges`,
    lien2: (n, m) => `avec ${m} oranges pressées, on obtient ${n} L de jus`,
    demandeB: (n) => `Combien d’oranges faut-il presser pour obtenir ${n} L de jus ?`,
    valeurB: (n) => `le nombre d’oranges nécessaires pour ${n} L de jus`,
    demandeA: (m) => `Combien de litres de jus obtient-on avec ${m} oranges ?`,
    unite: "le nombre d’oranges pour un litre de jus",
    uniteFem: false,
    uB: "oranges",
    uA: "L",
    labelA: "Jus (L)",
    labelB: "Oranges",
    passage: "du volume de jus (en L) au nombre d’oranges",
    qProp: "Le nombre d’oranges est-il proportionnel au volume de jus ?",
    n: [2, 8],
    k: [8, 10, 12],
    ecart: [2, 3, 4],
  },
  {
    titre: "un maçon sur un chantier",
    intro: "Sur un chantier, on compte les briques posées par un maçon",
    couple: (n, m) => `en ${n} heures, il pose ${m} briques`,
    lien: (n, m) => `un maçon pose ${m} briques en ${n} heures`,
    lien2: (n, m) => `en ${n} heures, un maçon pose ${m} briques`,
    demandeB: (n) => `Combien de briques pose-t-il en ${n} heures ?`,
    valeurB: (n) => `le nombre de briques posées en ${n} heures`,
    demandeA: (m) => `Combien d’heures lui faut-il pour poser ${m} briques ?`,
    unite: "le nombre de briques posées en une heure",
    uniteFem: false,
    uB: "briques",
    uA: "heures",
    labelA: "Durée (h)",
    labelB: "Briques posées",
    passage: "de la durée (en h) au nombre de briques",
    qProp: "Le nombre de briques posées est-il proportionnel à la durée de travail ?",
    n: [2, 8],
    k: [40, 50, 60],
    ecart: [5, 10, 15],
  },
  {
    titre: "un escargot observé en SVT",
    intro: "En SVT, on observe un escargot qui avance sur une vitre",
    couple: (n, m) => `en ${n} minutes, il avance de ${m} cm`,
    lien: (n, m) => `un escargot avançant à vitesse constante parcourt ${m} cm en ${n} minutes`,
    lien2: (n, m) => `en ${n} minutes, un escargot avançant à vitesse constante parcourt ${m} cm`,
    demandeB: (n) => `Quelle distance parcourt-il en ${n} minutes ?`,
    valeurB: (n) => `la distance parcourue en ${n} minutes`,
    demandeA: (m) => `Combien de minutes lui faut-il pour parcourir ${m} cm ?`,
    unite: "la distance parcourue en une minute",
    uniteFem: true,
    uB: "cm",
    uA: "minutes",
    labelA: "Durée (min)",
    labelB: "Distance (cm)",
    passage: "de la durée (en min) à la distance (en cm)",
    qProp: "La distance parcourue est-elle proportionnelle à la durée ?",
    n: [2, 10],
    k: [5, 6, 8],
    ecart: [1, 2, 3],
  },
];

/**
 * Deux valeurs de la grandeur A et le coefficient.
 * niveau 1 : n2 = 2 × n1 ou 3 × n1 ; niveau 2 : quelconques ;
 * niveau 3 : rapport NON entier entre les colonnes (2j → 3j ou 5j).
 */
function tirerPaire(s: SituationProp, niveau: 1 | 2 | 3) {
  const [lo, hi] = s.n;
  const k = randomChoice(s.k);
  let n1: number;
  let n2: number;
  if (niveau === 1) {
    const f = randomChoice([2, 3]);
    n1 = randomInt(lo, Math.max(lo, Math.floor(hi / f)));
    n2 = n1 * f;
  } else if (niveau === 3) {
    const r = randomChoice([3, 5]);
    const jMin = Math.max(1, Math.ceil(lo / 2));
    const j = randomInt(jMin, Math.max(jMin, Math.floor(hi / r)));
    n1 = 2 * j;
    n2 = r * j;
  } else {
    n1 = randomInt(lo, hi);
    do {
      n2 = randomInt(lo, hi);
    } while (n2 === n1);
  }
  return { k, n1, n2, m1: n1 * k, m2: n2 * k };
}

const ENONCES_TABLEAU = [
  "complète ce tableau de proportionnalité.",
  "quelle valeur manque dans ce tableau de proportionnalité ?",
  "calcule la case vide de ce tableau de proportionnalité.",
];

/** Quatrième proportionnelle : on donne un couple, on demande B (ou A). */
export function genQuatrieme(niveau: 1 | 2 | 3) {
  const s = randomChoice(SITUATIONS);
  const { k, n1, n2, m1, m2 } = tirerPaire(s, niveau);
  const t = randomInt(1, 6);
  const inverse = t >= 5;
  let text: string;
  let canvas: TableauProportionnaliteCanvasData | undefined;
  if (t === 1) text = `${cap(s.lien(n1, m1))}. ${s.demandeB(n2)}`;
  else if (t === 2) text = `${cap(s.lien2(n1, m1))}. ${s.demandeB(n2)}`;
  else if (t === 3) text = `Sachant ${que(s.lien(n1, m1))}, calcule ${s.valeurB(n2)}.`;
  else if (t === 4) {
    text = `${cap(s.titre)} : les deux grandeurs sont proportionnelles. ${cap(randomChoice(ENONCES_TABLEAU))}`;
    canvas = tableauProportionnaliteCanvas({
      rowLabels: [s.labelA, s.labelB],
      values: [
        [String(n1), String(n2)],
        [String(m1), "?"],
      ],
      missing: [{ row: 1, col: 1 }],
      highlightedCells: [{ row: 1, col: 1 }],
    });
  } else if (t === 5) text = `${cap(s.lien(n1, m1))}. ${s.demandeA(m2)}`;
  else text = `${cap(s.lien2(n1, m1))}. ${s.demandeA(m2)}`;

  const rep = inverse ? n2 : m2;
  return {
    text,
    format: "short" as const,
    // Le tableau (t = 4) demande une case : pas d'unité.
    expected: attendu(rep, canvas ? "" : inverse ? s.uA : s.uB),
    comparator: "number_equal" as const,
    explanation: inverse
      ? expl(
          DEF_PROP,
          `on passe par l’unité : ${s.unite} vaut ${m1} ÷ ${n1} = ${k} ${s.uB}.`,
          `${m2} ÷ ${k} = ${n2}.`,
          `la réponse est ${n2} ${s.uA}.`,
        )
      : expl(
          DEF_PROP,
          `on passe par l’unité : ${s.unite} vaut ${m1} ÷ ${n1} = ${k} ${s.uB} (ou produit en croix : ${m1} × ${n2} ÷ ${n1}).`,
          `${n2} × ${k} = ${m2}.`,
          `${s.valeurB(n2)} est de ${m2} ${s.uB}.`,
        ),
    ...(canvas ? { canvas } : {}),
  };
}

/** Compléter un tableau de proportionnalité (canvas ou tableau décrit). */
export function genTableau(niveau: 1 | 2 | 3) {
  const s = randomChoice(SITUATIONS);
  const { k, n1, n2, m1, m2 } = tirerPaire(s, niveau);
  // niveau 1 : la case vide est toujours en bas ; ensuite, une fois sur deux en haut.
  const enHaut = niveau > 1 && Math.random() < 0.5;
  const avecCanvas = Math.random() < 0.5;
  let text: string;
  let canvas: TableauProportionnaliteCanvasData | undefined;
  if (avecCanvas) {
    text = `${cap(s.titre)} : ${randomChoice(ENONCES_TABLEAU)}`;
    canvas = tableauProportionnaliteCanvas({
      rowLabels: [s.labelA, s.labelB],
      values: enHaut
        ? [
            [String(n1), "?"],
            [String(m1), String(m2)],
          ]
        : [
            [String(n1), String(n2)],
            [String(m1), "?"],
          ],
      missing: [enHaut ? { row: 0, col: 1 } : { row: 1, col: 1 }],
      highlightedCells: [enHaut ? { row: 0, col: 1 } : { row: 1, col: 1 }],
    });
  } else {
    text = enHaut
      ? `Tableau de proportionnalité (${s.titre}) — ${s.labelA} : ${n1} et ? ; ${s.labelB} : ${m1} et ${m2}. Quelle est la valeur manquante ?`
      : `Tableau de proportionnalité (${s.titre}) — ${s.labelA} : ${n1} et ${n2} ; ${s.labelB} : ${m1} et ?. Quelle est la valeur manquante ?`;
  }
  const rep = enHaut ? n2 : m2;
  return {
    text,
    format: "short" as const,
    expected: attendu(rep),
    comparator: "number_equal" as const,
    explanation: expl(
      "dans un tableau de proportionnalité, on passe de la 1re ligne à la 2e en multipliant toujours par le même coefficient.",
      `coefficient = ${m1} ÷ ${n1} = ${k}.`,
      enHaut ? `on remonte en divisant : ${m2} ÷ ${k} = ${n2}.` : `${n2} × ${k} = ${m2}.`,
      `la valeur manquante est ${rep}.`,
    ),
    ...(canvas ? { canvas } : {}),
  };
}

/** Coefficient de proportionnalité (valeur pour une unité), ou son usage. */
export function genCoeff(niveau: 1 | 2 | 3) {
  const s = randomChoice(SITUATIONS);
  const k = randomChoice(s.k);
  const [lo, hi] = s.n;
  const n = niveau === 1 ? randomInt(lo, Math.min(hi, lo + 4)) : randomInt(lo, hi);
  const m = n * k;
  const t = randomInt(1, niveau === 3 ? 5 : 4);
  let text: string;
  if (t === 1) text = `${cap(s.lien(n, m))}. ${s.uniteFem ? "Quelle" : "Quel"} est ${s.unite} ?`;
  else if (t === 2) text = `${cap(s.lien2(n, m))}. Calcule ${s.unite}.`;
  else if (t === 3)
    text = `${cap(s.titre)} — dans un tableau de proportionnalité, ${s.labelA} : ${n} ; ${s.labelB} : ${m}. Par quel nombre multiplie-t-on la première ligne pour obtenir la seconde ?`;
  else if (t === 4)
    text = `${cap(s.lien(n, m))}. Quel coefficient de proportionnalité permet de passer ${s.passage} ?`;
  else text = `${cap(s.titre)} : ${s.unite} est de ${k} ${s.uB}. Calcule ${s.valeurB(n)}.`;

  if (t === 5) {
    return {
      text,
      format: "short" as const,
      expected: attendu(m, s.uB),
      comparator: "number_equal" as const,
      explanation: expl(
        DEF_PROP,
        `le coefficient est ${k} : on multiplie la première grandeur par ${k}.`,
        `${n} × ${k} = ${m}.`,
        `${s.valeurB(n)} est de ${m} ${s.uB}.`,
      ),
    };
  }
  return {
    text,
    format: "short" as const,
    // « Quel est le prix d’un ballon ? » (t = 1, 2) : une mesure, avec son unité ;
    // « Par quel nombre multiplie-t-on… ? » (t = 3, 4) : un nombre seul.
    expected: attendu(k, t <= 2 ? s.uB : ""),
    comparator: "number_equal" as const,
    explanation: expl(
      DEF_PROP,
      "le coefficient s’obtient en divisant la seconde grandeur par la première.",
      `${m} ÷ ${n} = ${k}.`,
      `le coefficient de proportionnalité est ${k} : ${s.unite} est de ${k} ${s.uB}.`,
    ),
  };
}

function rapportTexte(m: number, n: number) {
  const r = m / n;
  const exact = Number.isInteger(Math.round(r * 100 * 1e6) / 1e6);
  return `${m} ÷ ${n} ${exact ? "=" : "≈"} ${fr(Math.round(r * 100) / 100)}`;
}

/** Reconnaître une situation de proportionnalité (oui / non). */
export function genReconnaitre(niveau: 1 | 2 | 3) {
  const s = randomChoice(SITUATIONS);
  const prop = Math.random() < 0.5;
  const { k, n1, n2 } = tirerPaire(s, niveau === 1 ? 1 : 2);
  const ns = [n1, n2];
  if (niveau === 3) {
    let n3: number;
    do {
      n3 = randomInt(s.n[0], s.n[1]);
    } while (ns.includes(n3));
    ns.push(n3);
  }
  const ms = ns.map((n) => n * k);
  if (!prop) {
    // on fausse la 2e (ou la 3e) valeur d'un écart plausible
    const i = randomInt(1, ns.length - 1);
    const e = randomChoice(s.ecart) * (Math.random() < 0.5 && ms[i] > 2 * s.ecart[s.ecart.length - 1] ? -1 : 1);
    ms[i] += e;
  }
  const couples = ns.map((n, i) => s.couple(n, ms[i]));
  const liste = couples.length === 2 ? `${couples[0]} et ${couples[1]}` : `${couples[0]}, ${couples[1]} et ${couples[2]}`;
  const t = randomInt(1, 4);
  let text: string;
  if (t === 1) text = `${s.intro} : ${liste}. Est-ce une situation de proportionnalité ?`;
  else if (t === 2) text = `${s.intro} : ${couples.join(" ; ")}. ${s.qProp}`;
  else if (t === 3)
    text = `${cap(s.titre)} — tableau : ${s.labelA} : ${ns.join(" ; ")} — ${s.labelB} : ${ms.join(" ; ")}. Ce tableau est-il un tableau de proportionnalité ?`;
  else
    text = `${s.intro}. Relevés : ${couples.join(" ; ")}. Ces relevés traduisent-ils une situation de proportionnalité ?`;

  const calculs = ns.map((n, i) => rapportTexte(ms[i], n)).join(" ; ");
  return {
    text,
    format: "qcm" as const,
    choices: ["oui", "non"],
    expected: [prop ? "oui" : "non"],
    comparator: "mcq_exact" as const,
    explanation: expl(
      DEF_PROP,
      `on calcule le quotient ${minuscule(s.labelB)} ÷ ${minuscule(s.labelA)} pour chaque relevé.`,
      `${calculs}.`,
      prop
        ? `le quotient vaut toujours ${k} : la situation est proportionnelle.`
        : "les quotients ne sont pas tous égaux : la situation n’est pas proportionnelle.",
    ),
  };
}

/** Problèmes : produit en croix, retour à la grandeur A, différence, somme. */
export function genProbleme(niveau: 3 | 4) {
  const s = randomChoice(SITUATIONS);
  const t = randomInt(1, 4);
  if (niveau === 3 || t <= 2) {
    const { k, n1, n2, m1, m2 } = tirerPaire(s, niveau === 3 ? (t % 2 ? 2 : 3) : 3);
    const inverse = niveau === 4 ? t === 2 : t === 4;
    let text: string;
    if (niveau === 3) {
      if (t === 1) text = `${cap(s.lien(n1, m1))}. ${s.demandeB(n2)}`;
      else if (t === 2) text = `${cap(s.lien2(n1, m1))}. ${s.demandeB(n2)}`;
      else if (t === 3) text = `Sachant ${que(s.lien2(n1, m1))}, calcule ${s.valeurB(n2)}.`;
      else text = `${cap(s.lien(n1, m1))}. ${s.demandeA(m2)}`;
    } else {
      text = t === 1 ? `Sachant ${que(s.lien(n1, m1))}, calcule ${s.valeurB(n2)}.` : `${cap(s.lien2(n1, m1))}. ${s.demandeA(m2)}`;
    }
    const rep = inverse ? n2 : m2;
    return {
      text,
      format: "short" as const,
      expected: attendu(rep, inverse ? s.uA : s.uB),
      comparator: "number_equal" as const,
      explanation: expl(
        DEF_PROP,
        `${s.unite} vaut ${m1} ÷ ${n1} = ${k} ${s.uB}.`,
        inverse ? `${m2} ÷ ${k} = ${n2}.` : `${n2} × ${k} = ${m2} (produit en croix : ${m1} × ${n2} ÷ ${n1} = ${m2}).`,
        inverse ? `la réponse est ${n2} ${s.uA}.` : `${s.valeurB(n2)} est de ${m2} ${s.uB}.`,
      ),
    };
  }
  // niveau 4 : deux calculs enchaînés
  const k = randomChoice(s.k);
  const [lo, hi] = s.n;
  const n1 = randomInt(lo, hi);
  let n2: number;
  let n3: number;
  do {
    n2 = randomInt(lo, hi);
    n3 = randomInt(lo, hi);
  } while (n2 === n3 || n2 === n1 || n3 === n1);
  if (n2 > n3) [n2, n3] = [n3, n2];
  const m1 = n1 * k;
  const m2 = n2 * k;
  const m3 = n3 * k;
  if (t === 3) {
    return {
      text: `${cap(s.lien(n1, m1))}. Calcule la différence entre ${s.valeurB(n3)} et ${s.valeurB(n2)}.`,
      format: "short" as const,
      expected: attendu(m3 - m2, s.uB),
      comparator: "number_equal" as const,
      explanation: expl(
        DEF_PROP,
        `${s.unite} vaut ${m1} ÷ ${n1} = ${k} ${s.uB}.`,
        `${n3} × ${k} = ${m3} et ${n2} × ${k} = ${m2}, donc ${m3} − ${m2} = ${m3 - m2}.`,
        `la différence est de ${m3 - m2} ${s.uB}.`,
      ),
    };
  }
  return {
    text: `${cap(s.lien2(n1, m1))}. Calcule ${s.valeurB(n2)}, puis ${s.valeurB(n3)}, et donne la somme des deux résultats.`,
    format: "short" as const,
    expected: attendu(m2 + m3, s.uB),
    comparator: "number_equal" as const,
    explanation: expl(
      DEF_PROP,
      `${s.unite} vaut ${m1} ÷ ${n1} = ${k} ${s.uB}.`,
      `${n2} × ${k} = ${m2} et ${n3} × ${k} = ${m3}, donc ${m2} + ${m3} = ${m2 + m3}.`,
      `la somme est de ${m2 + m3} ${s.uB}.`,
    ),
  };
}

const ELEVES: Array<[string, "il" | "elle"]> = [
  ["Léo", "il"],
  ["Inès", "elle"],
  ["Sami", "il"],
  ["Chloé", "elle"],
  ["Noah", "il"],
  ["Maëlle", "elle"],
];

/** Défi : un élève affirme un résultat ; a-t-il raison ? */
export function genAffirmation(niveau: 2 | 3) {
  const s = randomChoice(SITUATIONS);
  let { k, n1, n2, m1, m2 } = tirerPaire(s, niveau);
  if (n2 < n1) {
    [n1, n2] = [n2, n1];
    [m1, m2] = [m2, m1];
  }
  const [nom, pron] = randomChoice(ELEVES);
  const r = randomInt(1, 4);
  let valeur: number;
  let raison: string;
  if (r === 1) {
    valeur = m1 + (n2 - n1);
    raison = `on passe de ${n1} à ${n2} en ajoutant ${n2 - n1}, donc ${pron} ajoute aussi ${n2 - n1} à ${m1}`;
  } else if (r === 2) {
    valeur = m1 * n2;
    raison = `${pron} multiplie ${m1} par ${n2}`;
  } else if (r === 3) {
    valeur = m2;
    raison = `${pron} calcule d’abord ${s.unite}, puis multiplie par ${n2}`;
  } else {
    valeur = m2;
    raison = `${pron} fait un produit en croix : ${m1} × ${n2} ÷ ${n1}`;
  }
  const juste = valeur === m2;
  return {
    text: `${cap(s.lien(n1, m1))}. ${nom} affirme que ${s.valeurB(n2)} est de ${valeur} ${s.uB}, car ${raison}. ${pron === "il" ? "A-t-il" : "A-t-elle"} raison ?`,
    format: "qcm" as const,
    choices: ["oui", "non"],
    expected: [juste ? "oui" : "non"],
    comparator: "mcq_exact" as const,
    explanation: expl(
      DEF_PROP,
      r === 1
        ? `en proportionnalité, on multiplie, on n’ajoute pas : ${s.unite} vaut ${m1} ÷ ${n1} = ${k} ${s.uB}.`
        : r === 2
          ? `${m1} ${s.uB} correspondent à ${n1} ${s.uA}, pas à 1 : il faut d’abord diviser par ${n1}. ${cap(s.unite)} vaut ${m1} ÷ ${n1} = ${k} ${s.uB}.`
          : `on passe par l’unité : ${s.unite} vaut ${m1} ÷ ${n1} = ${k} ${s.uB}.`,
      `${n2} × ${k} = ${m2}.`,
      juste
        ? `${nom} a raison : ${s.valeurB(n2)} est bien de ${m2} ${s.uB}.`
        : `${nom} a tort : ${s.valeurB(n2)} est de ${m2} ${s.uB}, pas ${valeur} ${s.uB}.`,
    ),
  };
}

/** Défi : comparer deux situations par leur valeur pour une unité. */
export function genComparer(niveau: 2 | 3) {
  const s = randomChoice(SITUATIONS);
  const kA = randomChoice(s.k);
  const pareil = Math.random() < 0.2;
  const kB = pareil ? kA : randomChoice(s.k.filter((x) => x !== kA));
  const [lo, hi] = s.n;
  const nA = randomInt(lo, hi);
  let nB: number;
  do {
    nB = niveau === 3 ? randomInt(lo, hi) : randomInt(lo, Math.min(hi, lo + 5));
  } while (nB === nA);
  const mA = nA * kA;
  const mB = nB * kB;
  const plusGrand = Math.random() < 0.5;
  const adj = s.uniteFem ? (plusGrand ? "la plus grande" : "la plus petite") : plusGrand ? "le plus grand" : "le plus petit";
  const correct = kA === kB
    ? "c’est pareil dans les deux"
    : (plusGrand ? kA > kB : kA < kB)
      ? "situation A"
      : "situation B";
  return {
    text: `Situation A : ${s.lien(nA, mA)}. Situation B : ${s.lien(nB, mB)}. Dans quelle situation ${s.unite} est-${s.uniteFem ? "elle" : "il"} ${adj} ?`,
    format: "qcm" as const,
    choices: ["situation A", "situation B", "c’est pareil dans les deux"],
    expected: [correct],
    comparator: "mcq_exact" as const,
    explanation: expl(
      "pour comparer deux situations, on ramène chacune à une unité (on calcule le coefficient de chacune).",
      `on divise la seconde grandeur par la première dans chaque situation.`,
      `situation A : ${mA} ÷ ${nA} = ${kA} ${s.uB} ; situation B : ${mB} ÷ ${nB} = ${kB} ${s.uB}.`,
      kA === kB ? "les deux valeurs sont égales : c’est pareil dans les deux." : `la réponse est : ${correct}.`,
    ),
  };
}

/* ---------- Pourcentages et évolutions ---------- */

type SituationEvol = {
  /** Phrase d'état (avec majuscule, sans point) : « Un village compte 1200 habitants ». */
  etat: (v: number) => string;
  /** Reprise : « sa population », « ce prix ». */
  ce: string;
  /** Groupe nominal autonome : « la population d’un village ». */
  nom: string;
  genre: "m" | "f";
  u: string;
  /** Valeurs de départ plausibles. Les résultats sont toujours ENTIERS (pas de 67,2 €). */
  valeurs: number[];
};

const EVOLUTIONS: SituationEvol[] = [
  { etat: (v) => `Le prix d’un vélo est de ${v} €`, ce: "ce prix", nom: "le prix d’un vélo", genre: "m", u: "€", valeurs: [200, 250, 300, 400, 500, 600] },
  { etat: (v) => `Le loyer d’un appartement est de ${v} € par mois`, ce: "ce loyer", nom: "le loyer d’un appartement", genre: "m", u: "€", valeurs: [400, 500, 600, 700, 800] },
  { etat: (v) => `Un village compte ${v} habitants`, ce: "sa population", nom: "la population d’un village", genre: "f", u: "habitants", valeurs: [800, 1000, 1200, 1500, 2000, 2500] },
  { etat: (v) => `Une chaîne de vulgarisation scientifique compte ${v} abonnés`, ce: "son nombre d’abonnés", nom: "le nombre d’abonnés d’une chaîne de sciences", genre: "m", u: "abonnés", valeurs: [1000, 2000, 4000, 5000, 6000] },
  { etat: (v) => `La facture d’électricité mensuelle d’une famille est de ${v} €`, ce: "cette facture", nom: "la facture d’électricité d’une famille", genre: "f", u: "€", valeurs: [60, 80, 100, 120, 150] },
  { etat: (v) => `Un billet d’avion entre Paris et La Réunion coûte ${v} €`, ce: "ce prix", nom: "le prix d’un billet d’avion entre Paris et La Réunion", genre: "m", u: "€", valeurs: [600, 700, 800, 900] },
  { etat: (v) => `Une ferme récolte ${v} kg de fraises par semaine`, ce: "cette récolte", nom: "la récolte de fraises d’une ferme", genre: "f", u: "kg", valeurs: [200, 300, 400, 500] },
  { etat: (v) => `Un musée accueille ${v} visiteurs par mois`, ce: "le nombre de visiteurs", nom: "le nombre de visiteurs d’un musée", genre: "m", u: "visiteurs", valeurs: [2000, 3000, 4000, 5000] },
  { etat: (v) => `Une console de jeux coûte ${v} €`, ce: "son prix", nom: "le prix d’une console de jeux", genre: "m", u: "€", valeurs: [300, 400, 500] },
  { etat: (v) => `Un cinéma accueille ${v} spectateurs par semaine`, ce: "sa fréquentation", nom: "la fréquentation d’un cinéma", genre: "f", u: "spectateurs", valeurs: [800, 1000, 1200, 1500, 2000] },
  { etat: (v) => `Un foyer consomme ${v} L d’eau par jour`, ce: "sa consommation", nom: "la consommation d’eau d’un foyer", genre: "f", u: "L", valeurs: [200, 300, 400, 500] },
  { etat: (v) => `Un apprenti gagne ${v} € par mois`, ce: "son salaire", nom: "le salaire d’un apprenti", genre: "m", u: "€", valeurs: [800, 900, 1000, 1200] },
  { etat: (v) => `Dans un parc, on a compté ${v} hérissons l’an dernier`, ce: "ce nombre", nom: "le nombre de hérissons d’un parc", genre: "m", u: "hérissons", valeurs: [40, 50, 60, 80, 100] },
  { etat: (v) => `Une forêt couvre ${v} hectares`, ce: "sa surface", nom: "la surface d’une forêt", genre: "f", u: "hectares", valeurs: [200, 500, 800, 1000, 1500] },
  { etat: (v) => `Un abonnement de musique en ligne coûte ${v} € par an`, ce: "ce tarif", nom: "le prix d’un abonnement de musique", genre: "m", u: "€", valeurs: [100, 120, 150, 200] },
  { etat: (v) => `Une usine recycle ${v} tonnes de plastique par an`, ce: "cette quantité", nom: "la quantité de plastique recyclée par une usine", genre: "f", u: "tonnes", valeurs: [200, 400, 500, 800, 1000] },
  { etat: (v) => `Une ligne de bus transporte ${v} passagers par jour`, ce: "ce nombre", nom: "le nombre de passagers d’une ligne de bus", genre: "m", u: "passagers", valeurs: [500, 800, 1000, 1200, 1500] },
];

/** Une valeur, un taux et un sens tels que le résultat « tombe juste ». */
function tirerEvolution(taux: number[]) {
  for (let essai = 0; essai < 200; essai++) {
    const s = randomChoice(EVOLUTIONS);
    const v = randomChoice(s.valeurs);
    const p = randomChoice(taux);
    const hausse = Math.random() < 0.5;
    const brut = v * (hausse ? 100 + p : 100 - p); // = 100 × résultat
    if (brut % 100 === 0) {
      return { s, v, p, hausse, res: brut / 100, c: (hausse ? 100 + p : 100 - p) / 100 };
    }
  }
  const s = EVOLUTIONS[0];
  return { s, v: 200, p: 10, hausse: true, res: 220, c: 1.1 };
}

const mots = (hausse: boolean) =>
  hausse
    ? { verbe: "augmente", nomEvol: "hausse", participe: "augmenté", taux: "d’augmentation" }
    : { verbe: "diminue", nomEvol: "baisse", participe: "diminué", taux: "de diminution" };

/** Nouvelle valeur après une évolution. */
export function genNouvelleValeur(taux: number[]) {
  const { s, v, p, hausse, res, c } = tirerEvolution(taux);
  const w = mots(hausse);
  const t = randomInt(1, 3);
  let text: string;
  if (t === 1) text = `${s.etat(v)}. ${cap(s.ce)} ${w.verbe} de ${p} %. Que devient ${s.ce} ?`;
  else if (t === 2) text = `${s.etat(v)}. Calcule ce que devient ${s.ce} après une ${w.nomEvol} de ${p} %.`;
  else text = `${s.etat(v)}. On prévoit une ${w.nomEvol} de ${p} %. Que devient ${s.ce} ?`;
  return {
    text,
    format: "short" as const,
    expected: attendu(res, s.u),
    comparator: "number_equal" as const,
    explanation: expl(
      `une ${w.nomEvol} de p % revient à multiplier par ${hausse ? "1 + p ÷ 100" : "1 − p ÷ 100"}.`,
      `une ${w.nomEvol} de ${p} % revient à multiplier par ${fr(c)} (${w.nomEvol === "hausse" ? `100 % + ${p} %` : `100 % − ${p} %`} = ${hausse ? 100 + p : 100 - p} %).`,
      `${v} × ${fr(c)} = ${fr(res)}.`,
      `${s.ce} devient ${fr(res)} ${s.u}.`,
    ),
  };
}

/** Pourcentage d'évolution entre deux valeurs. */
export function genTauxEvolution(taux: number[]) {
  const { s, v, p, hausse, res } = tirerEvolution(taux);
  const w = mots(hausse);
  const pron = s.genre === "m" ? "il" : "elle";
  const text =
    Math.random() < 0.5
      ? `${s.etat(v)}. Un an plus tard, ${s.ce} passe à ${fr(res)} ${s.u}. De quel pourcentage ${s.ce} a-t-${pron} ${w.participe} ?`
      : `${s.etat(v)}. Quelques mois plus tard, ${s.ce} passe à ${fr(res)} ${s.u}. Calcule le pourcentage ${w.taux}.`;
  const variation = Math.round(Math.abs(res - v) * 100) / 100;
  return {
    text,
    format: "short" as const,
    expected: attendu(p, "%"),
    comparator: "number_equal" as const,
    explanation: expl(
      "le pourcentage d’évolution est égal à (variation ÷ valeur de départ) × 100.",
      `variation = ${hausse ? `${fr(res)} − ${v}` : `${v} − ${fr(res)}`} = ${fr(variation)}.`,
      `(${fr(variation)} ÷ ${v}) × 100 = ${p}.`,
      `c’est une ${w.nomEvol} de ${p} %.`,
    ),
  };
}

/** Coefficient multiplicateur d'une évolution. mode : "short" ou "qcm". */
export function genCoeffMult(mode: "short" | "qcm", sens: "hausse" | "baisse" | "mixte", taux: number[]) {
  const s = randomChoice(EVOLUTIONS);
  const p = randomChoice(taux);
  const hausse = sens === "mixte" ? Math.random() < 0.5 : sens === "hausse";
  const w = mots(hausse);
  const c = (hausse ? 100 + p : 100 - p) / 100;
  const t = randomInt(1, 3);
  let text: string;
  if (t === 1) text = `${cap(s.nom)} ${w.verbe} de ${p} %. Par quel nombre multiplie-t-on l’ancienne valeur pour obtenir la nouvelle ?`;
  else if (t === 2) text = `Une ${w.nomEvol} de ${p} % s’applique ${aArt(s.nom)}. Quel est le coefficient multiplicateur associé ?`;
  else text = `Pour calculer ${s.nom} après une ${w.nomEvol} de ${p} %, par quel nombre faut-il multiplier sa valeur de départ ?`;
  const explanation = expl(
    `${hausse ? "augmenter" : "diminuer"} de p %, c’est multiplier par ${hausse ? "1 + p ÷ 100" : "1 − p ÷ 100"}.`,
    hausse ? `on garde 100 % et on ajoute ${p} % : 100 % + ${p} % = ${100 + p} %.` : `il reste 100 % − ${p} % = ${100 - p} %.`,
    `${hausse ? 100 + p : 100 - p} % = ${hausse ? 100 + p : 100 - p} ÷ 100 = ${fr(c)}.`,
    `le coefficient multiplicateur est ${fr(c)}.`,
  );
  if (mode === "qcm") {
    const correct = fr(c);
    return {
      text,
      format: "qcm" as const,
      choices: makeChoices(correct, [
        fr(p / 100),
        String(p),
        fr((hausse ? 100 - p : 100 + p) / 100),
        fr((hausse ? 1000 + p : 1000 - p) / 1000),
      ]),
      expected: [correct],
      comparator: "mcq_exact" as const,
      explanation,
    };
  }
  return {
    text,
    format: "short" as const,
    expected: attendu(c),
    comparator: "number_equal" as const,
    explanation,
  };
}

/** Du coefficient multiplicateur au pourcentage d'évolution. */
export function genCoeffVersTaux(taux: number[]) {
  const s = randomChoice(EVOLUTIONS);
  const p = randomChoice(taux);
  const hausse = Math.random() < 0.5;
  const w = mots(hausse);
  const c = (hausse ? 100 + p : 100 - p) / 100;
  const multiplie = s.genre === "m" ? "multiplié" : "multipliée";
  const text =
    Math.random() < 0.5
      ? `${cap(s.nom)} est ${multiplie} par ${fr(c)}. De combien de pour cent cette valeur ${w.verbe}-t-elle ?`
      : `On multiplie ${s.nom} par ${fr(c)}. Quel pourcentage ${w.taux} cela représente-t-il ?`;
  return {
    text,
    format: "short" as const,
    expected: attendu(p, "%"),
    comparator: "number_equal" as const,
    explanation: expl(
      "multiplier par 1 + p ÷ 100, c’est augmenter de p % ; multiplier par 1 − p ÷ 100, c’est diminuer de p %.",
      `${fr(c)} = ${hausse ? 100 + p : 100 - p} ÷ 100, soit ${hausse ? 100 + p : 100 - p} % de la valeur de départ.`,
      hausse ? `${100 + p} % − 100 % = ${p} %.` : `100 % − ${100 - p} % = ${p} %.`,
      `c’est une ${w.nomEvol} de ${p} %.`,
    ),
  };
}

/** Appliquer un coefficient multiplicateur. */
export function genAppliquerCoeff(taux: number[]) {
  const { s, v, p, hausse, res, c } = tirerEvolution(taux);
  const w = mots(hausse);
  const text =
    Math.random() < 0.5
      ? `${s.etat(v)}. ${cap(s.ce)} ${w.verbe} de ${p} %. En utilisant le coefficient multiplicateur, calcule la nouvelle valeur.`
      : `${s.etat(v)}. Multiplie par le bon coefficient pour trouver ${s.ce} après une ${w.nomEvol} de ${p} %.`;
  return {
    text,
    format: "short" as const,
    expected: attendu(res, s.u),
    comparator: "number_equal" as const,
    explanation: expl(
      `une ${w.nomEvol} de p % revient à multiplier par ${hausse ? "1 + p ÷ 100" : "1 − p ÷ 100"}.`,
      `coefficient multiplicateur = ${fr(c)}.`,
      `${v} × ${fr(c)} = ${fr(res)}.`,
      `${s.ce} devient ${fr(res)} ${s.u}.`,
    ),
  };
}

/** Deux évolutions successives. memeTaux : +p puis −p (ou l'inverse). */
export function genSuccessives(memeTaux: boolean) {
  const taux = [10, 20, 25, 30, 50];
  for (let essai = 0; essai < 300; essai++) {
    const s = randomChoice(EVOLUTIONS);
    const v = randomChoice(s.valeurs);
    const a = randomChoice(taux);
    const b = memeTaux ? a : randomChoice(taux);
    const hausseDabord = Math.random() < 0.6;
    const c1 = hausseDabord ? 100 + a : 100 - a;
    const c2 = hausseDabord ? 100 - b : 100 + b;
    const brut = v * c1 * c2; // = 10 000 × résultat
    const inter = v * c1; // = 100 × valeur intermédiaire
    if (brut % 10000 !== 0 || inter % 100 !== 0) continue;
    const res = brut / 10000;
    const mid = inter / 100;
    const w1 = mots(hausseDabord);
    const w2 = mots(!hausseDabord);
    const text =
      Math.random() < 0.5
        ? `${s.etat(v)}. ${cap(s.ce)} ${w1.verbe} de ${a} %, puis ${w2.verbe} de ${b} %. Quelle est la valeur finale ?`
        : `${s.etat(v)}. Après une ${w1.nomEvol} de ${a} % suivie d’une ${w2.nomEvol} de ${b} %, calcule la valeur finale ${deArt(s.ce)}.`;
    return {
      text,
      format: "short" as const,
      expected: attendu(res, s.u),
      comparator: "number_equal" as const,
      explanation: expl(
        "des évolutions successives se traduisent par des coefficients multiplicateurs qui se multiplient ; les pourcentages ne s’ajoutent pas.",
        `${w1.nomEvol} de ${a} % : × ${fr(c1 / 100)} ; ${w2.nomEvol} de ${b} % : × ${fr(c2 / 100)}.`,
        `${v} × ${fr(c1 / 100)} = ${fr(mid)}, puis ${fr(mid)} × ${fr(c2 / 100)} = ${fr(res)}.`,
        `la valeur finale est ${fr(res)} ${s.u}${memeTaux ? ` : on ne retrouve pas ${v} ${s.u}, car la ${w2.nomEvol} s’applique à ${fr(mid)} et non à ${v}` : ""}.`,
      ),
    };
  }
  return genNouvelleValeur([10, 20]);
}

/* ---------- Défis : des pourcentages SUCCESSIFS — 05/10/2026 ----------
   ⛔ Frédéric : « dans défis ce sont des pourcentages successifs », et aussi
   « 0,975 correspond à une baisse de ? ». Quatre raisonnements :
   l'évolution GLOBALE de deux évolutions, l'évolution qui fait REVENIR au
   départ, la valeur de DÉPART retrouvée à rebours, et le TAUX caché derrière
   un coefficient à trois décimales. */

/** Nombre à la française jusqu'au millième : 0,975 (fr() s'arrête au centième). */
function frMillieme(n: number) {
  return String(Math.round(n * 1000) / 1000).replace(".", ",");
}

/** « hausse de 21 % », « baisse de 4 % », « aucune évolution ». */
function libelleEvol(g: number) {
  if (g === 0) return "aucune évolution : on revient au départ";
  return g > 0 ? `hausse de ${fr(g)} %` : `baisse de ${fr(-g)} %`;
}

/** Deux évolutions successives → l'évolution globale, en QCM. */
export function genTauxGlobal() {
  const taux = [10, 20, 25, 30, 40, 50];
  for (let essai = 0; essai < 300; essai++) {
    const s = randomChoice(EVOLUTIONS);
    const a = randomChoice(taux);
    const b = randomChoice(taux);
    const h1 = Math.random() < 0.5;
    const h2 = Math.random() < 0.5;
    const c1 = h1 ? 100 + a : 100 - a;
    const c2 = h2 ? 100 + b : 100 - b;
    if ((c1 * c2) % 100 !== 0) continue;
    const g = (c1 * c2) / 100 - 100;
    const somme = (h1 ? a : -a) + (h2 ? b : -b);
    if (g === somme) continue; // jamais : un produit n'égale la somme que si un taux est nul
    const w1 = mots(h1);
    const w2 = mots(h2);
    const t = randomInt(0, 2);
    const text =
      t === 0
        ? `${cap(s.nom)} ${w1.verbe} de ${a} %, puis ${w2.verbe} de ${b} %. Quelle est l’évolution globale ?`
        : t === 1
          ? `Une ${w1.nomEvol} de ${a} % est suivie d’une ${w2.nomEvol} de ${b} %, sur ${s.nom}. À quelle évolution unique cela revient-il ?`
          : `En deux temps, ${s.nom} subit une ${w1.nomEvol} de ${a} % puis une ${w2.nomEvol} de ${b} %. Au total, de combien a-t-${s.genre === "m" ? "il" : "elle"} évolué ?`;
    const correct = libelleEvol(g);
    const cg = (100 + g) / 100;
    // ⛔ 23/11 : plus de « baisse de 50 % » ni d'« aucune évolution » après deux hausses.
    // Les pièges sont des erreurs d'élève : SOMMER les taux, MULTIPLIER les taux,
    // lire le coefficient global comme un taux ; le sens contraire seulement si les
    // deux évolutions vont en sens contraires, « aucune » seulement si elles se « compensent ».
    const sA = h1 ? a : -a;
    const sB = h2 ? b : -b;
    const produitTaux = (sA * sB) / 100;
    const leurres = [libelleEvol(somme), libelleEvol(produitTaux === 0 ? somme + 10 : produitTaux), libelleEvol(g > 0 ? 100 + g : -(100 + g))];
    if (h1 !== h2) leurres.push(libelleEvol(-g));
    if (h1 !== h2 && a === b) leurres.push(libelleEvol(0));
    leurres.push(libelleEvol(g + (g > 0 ? 10 : -10)));
    return {
      text,
      format: "qcm" as const,
      choices: makeChoices(correct, leurres),
      expected: [correct],
      comparator: "mcq_exact" as const,
      explanation: expl(
        "des évolutions successives se traduisent par des coefficients multiplicateurs qui se MULTIPLIENT ; les pourcentages ne s’ajoutent pas.",
        `${w1.nomEvol} de ${a} % : × ${fr(c1 / 100)} ; ${w2.nomEvol} de ${b} % : × ${fr(c2 / 100)}.`,
        `${fr(c1 / 100)} × ${fr(c2 / 100)} = ${fr(cg)}, soit ${fr(100 + g)} % de la valeur de départ.`,
        `${correct}${g !== somme ? ` — et non ${libelleEvol(somme)}, qu’on obtiendrait en additionnant les pourcentages` : ""}.`,
      ),
    };
  }
  return genSuccessives(false);
}

/** Après une évolution, quelle évolution fait revenir à la valeur de départ ? */
// ⛔ 23/11 : plus de + 300 % ni de + 400 % (une forêt, une facture, des hérissons
// ne quadruplent pas) ; au plus un doublement, ou une baisse de moitié.
const RETOURS: { h: boolean; a: number; b: number }[] = [
  { h: true, a: 25, b: 20 },
  { h: true, a: 100, b: 50 },
  { h: true, a: 60, b: 37.5 },
  { h: false, a: 20, b: 25 },
  { h: false, a: 50, b: 100 },
  { h: false, a: 37.5, b: 60 },
];

/** 1200 → « 1 200 » (espace insécable des milliers), pour le texte des défis. */
function milliers(n: number) {
  const [ent, dec] = String(Math.round(n * 100) / 100).split(".");
  const e = ent.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return dec ? `${e},${dec}` : e;
}

/** La phrase d'état, avec les milliers espacés : « Un village compte 1 200 habitants ». */
function etatM(s: SituationEvol, v: number) {
  return s.etat(v).replace(String(v), milliers(v));
}

export function genRetour() {
  for (let essai = 0; essai < 300; essai++) {
    const s = randomChoice(EVOLUTIONS);
    const v = randomChoice(s.valeurs);
    const r = randomChoice(RETOURS);
    const c1 = r.h ? 100 + r.a : 100 - r.a;
    if ((v * c1) % 100 !== 0) continue;
    const mid = (v * c1) / 100;
    const w1 = mots(r.h);
    const w2 = mots(!r.h);
    const t = randomInt(0, 4);
    const pron = s.genre === "m" ? "il" : "elle";
    const [A, B, V, M] = [fr(r.a), fr(r.b), milliers(v), milliers(mid)];
    const text =
      t === 0
        ? `${etatM(s, v)}. ${cap(s.ce)} ${w1.verbe} de ${A} % et passe à ${M} ${s.u}. De quel pourcentage doit-${pron} ${r.h ? "baisser" : "augmenter"} pour revenir à ${V} ${s.u} ?`
        : t === 1
          ? `${etatM(s, v)}. Après une ${w1.nomEvol} de ${A} %, quelle ${w2.nomEvol}, en pourcentage, ramène ${s.ce} à sa valeur de départ ?`
          : t === 2
            ? `${etatM(s, v)}, puis ${s.ce} ${w1.verbe} de ${A} %. Quel pourcentage ${w2.taux} faut-il ensuite pour retrouver exactement ${V} ${s.u} ?`
            : t === 3
              ? `${cap(s.nom)} passe de ${V} à ${M} ${s.u}, soit une ${w1.nomEvol} de ${A} %. Quelle ${w2.nomEvol}, en %, ${s.genre === "m" ? "le" : "la"} ferait revenir à ${V} ${s.u} ?`
              : `Après une ${w1.nomEvol} de ${A} %, ${s.nom} vaut ${M} ${s.u}. Pour retrouver sa valeur d’avant, de combien de % doit-${pron} ${r.h ? "baisser" : "augmenter"} ?`;
    return {
      text,
      format: "short" as const,
      expected: attendu(r.b, "%"),
      comparator: "number_equal" as const,
      explanation: expl(
        `la ${w2.nomEvol} s’applique à la NOUVELLE valeur (${M} ${s.u}), pas à ${V} ${s.u} : ce n’est donc pas ${A} %.`,
        `on cherche le pourcentage ${w2.taux} entre ${M} et ${V} : (variation ÷ ${M}) × 100.`,
        `variation = ${r.h ? `${M} − ${V}` : `${V} − ${M}`} = ${milliers(Math.abs(mid - v))} ; (${milliers(Math.abs(mid - v))} ÷ ${M}) × 100 = ${B}. Vérification : ${frMillieme(c1 / 100)} × ${frMillieme((r.h ? 100 - r.b : 100 + r.b) / 100)} = 1.`,
        `il faut une ${w2.nomEvol} de ${B} %.`,
      ),
    };
  }
  return genSuccessives(true);
}

/** Valeur finale connue après deux évolutions → valeur de départ, à rebours. */
export function genDepart() {
  const taux = [10, 20, 25, 50];
  for (let essai = 0; essai < 400; essai++) {
    const s = randomChoice(EVOLUTIONS);
    const v = randomChoice(s.valeurs);
    const a = randomChoice(taux);
    const b = randomChoice(taux);
    const h1 = Math.random() < 0.6;
    const h2 = Math.random() < 0.5;
    const c1 = h1 ? 100 + a : 100 - a;
    const c2 = h2 ? 100 + b : 100 - b;
    if ((v * c1 * c2) % 10000 !== 0) continue;
    const fin = (v * c1 * c2) / 10000;
    const cg = (c1 * c2) / 10000;
    const w1 = mots(h1);
    const w2 = mots(h2);
    const F = milliers(fin);
    const pronD = s.genre === "m" ? "il" : "elle";
    const tD = randomInt(0, 3);
    const text =
      tD === 2
        ? `${cap(s.nom)} vaut ${F} ${s.u} après deux évolutions : une ${w1.nomEvol} de ${a} %, puis une ${w2.nomEvol} de ${b} %. Combien valait-${pronD} avant ?`
        : tD === 3
          ? `Une ${w1.nomEvol} de ${a} %, suivie d’une ${w2.nomEvol} de ${b} %, amène ${s.nom} à ${F} ${s.u}. Retrouve sa valeur initiale.`
          : tD === 0
        ? `Après une ${w1.nomEvol} de ${a} % puis une ${w2.nomEvol} de ${b} %, ${s.nom} vaut ${F} ${s.u}. Quelle était sa valeur de départ ?`
        : `${cap(s.nom)} a d’abord ${w1.participe} de ${a} %, puis ${w2.participe} de ${b} %. ${s.genre === "m" ? "Il" : "Elle"} vaut maintenant ${F} ${s.u}. Combien valait-${s.genre === "m" ? "il" : "elle"} au départ ?`;
    return {
      text,
      format: "short" as const,
      expected: attendu(v, s.u),
      comparator: "number_equal" as const,
      explanation: expl(
        "départ × coefficient global = arrivée ; pour remonter, on DIVISE par le coefficient global (enlever les pourcentages ne marche pas).",
        `coefficient global = ${fr(c1 / 100)} × ${fr(c2 / 100)} = ${frMillieme(cg)}.`,
        `${F} ÷ ${frMillieme(cg)} = ${milliers(v)}. Vérification : ${milliers(v)} × ${fr(c1 / 100)} = ${milliers((v * c1) / 100)}, puis × ${fr(c2 / 100)} = ${F}.`,
        `la valeur de départ était ${milliers(v)} ${s.u}.`,
      ),
    };
  }
  return genSuccessives(false);
}

/** « 0,975 correspond à une baisse de ? » — taux à virgule, coefficient au millième. */
export function genCoeffMillieme() {
  // Taux en dixièmes de pour cent : 25 = 2,5 %.
  const dixiemes = [5, 15, 25, 35, 45, 75, 125, 175, 225, 8, 12, 32];
  const s = randomChoice(EVOLUTIONS);
  const d = randomChoice(dixiemes);
  const hausse = Math.random() < 0.5;
  const w = mots(hausse);
  const p = d / 10;
  const c = (1000 + (hausse ? d : -d)) / 1000;
  const C = frMillieme(c);
  const pctReste = hausse ? 100 + p : 100 - p;
  const explanation = expl(
    "multiplier par 1 + p ÷ 100, c’est augmenter de p % ; multiplier par 1 − p ÷ 100, c’est diminuer de p %.",
    `${C} = ${fr(pctReste)} ÷ 100 : on garde ${fr(pctReste)} % de la valeur de départ.`,
    hausse ? `${fr(pctReste)} % − 100 % = ${fr(p)} %.` : `100 % − ${fr(pctReste)} % = ${fr(p)} %.`,
    `multiplier par ${C}, c’est une ${w.nomEvol} de ${fr(p)} % ⚠️ et non de ${fr(pctReste)} %.`,
  );
  const t = randomInt(0, 3);
  if (t <= 1) {
    const text =
      t === 0
        ? `Multiplier par ${C} correspond à une ${w.nomEvol} de combien de pour cent ?`
        : `${cap(s.nom)} est ${s.genre === "m" ? "multiplié" : "multipliée"} par ${C}. Quel est le pourcentage ${w.taux} ?`;
    return { text, format: "short" as const, expected: attendu(p, "%"), comparator: "number_equal" as const, explanation };
  }
  const correct = libelleEvol(hausse ? p : -p);
  const text =
    t === 2
      ? `À quelle évolution correspond le coefficient multiplicateur ${C} ?`
      : `On multiplie ${s.nom} par ${C}. Que se passe-t-il ?`;
  return {
    text,
    format: "qcm" as const,
    choices: makeChoices(correct, [
      libelleEvol(hausse ? -p : p),
      libelleEvol(hausse ? pctReste : -pctReste),
      libelleEvol(hausse ? p / 10 : -p / 10),
      libelleEvol(hausse ? p * 10 : -p * 10),
    ]),
    expected: [correct],
    comparator: "mcq_exact" as const,
    explanation,
  };
}

/** Pourcentage d'une quantité : situation « partie d'un tout ». */
type SituationPct = {
  cadre: (N: number) => string;
  part: (p: number) => string;
  partNb: (x: number) => string;
  qPart: string;
  nomPart: string;
  qPct: string;
  totalInconnu: (x: number, p: number) => string;
  qTotal: string;
  desTotal: string;
  u: string;
  N: number[];
};

const POURCENTAGES: SituationPct[] = [
  {
    cadre: (N) => `Un collège compte ${N} élèves.`,
    part: (p) => `${p} % d’entre eux viennent à vélo.`,
    partNb: (x) => `${x} d’entre eux viennent à vélo.`,
    qPart: "Combien d’élèves viennent à vélo ?",
    nomPart: "le nombre d’élèves qui viennent à vélo",
    qPct: "Quel pourcentage des élèves vient à vélo ?",
    totalInconnu: (x, p) => `Dans un collège, ${x} élèves viennent à vélo, ce qui représente ${p} % des élèves.`,
    qTotal: "Combien d’élèves compte ce collège ?",
    desTotal: "des élèves",
    u: "élèves",
    N: [200, 300, 400, 500, 600, 800],
  },
  {
    cadre: (N) => `Un sac de mélange pour oiseaux pèse ${N} g.`,
    part: (p) => `${p} % de sa masse est formée de graines de tournesol.`,
    partNb: (x) => `Il contient ${x} g de graines de tournesol.`,
    qPart: "Quelle masse de graines de tournesol contient-il ?",
    nomPart: "la masse de graines de tournesol",
    qPct: "Quel pourcentage de la masse du sac représentent les graines de tournesol ?",
    totalInconnu: (x, p) => `Un sac de mélange pour oiseaux contient ${x} g de graines de tournesol, soit ${p} % de sa masse.`,
    qTotal: "Quelle est la masse du sac, en g ?",
    desTotal: "de la masse du sac",
    u: "g",
    N: [500, 800, 1000, 1200, 2000],
  },
  {
    cadre: (N) => `Une facture s’élève à ${N} €.`,
    part: (p) => `Les taxes représentent ${p} % de ce montant.`,
    partNb: (x) => `Les taxes représentent ${x} € de ce montant.`,
    qPart: "Quel est le montant des taxes ?",
    nomPart: "le montant des taxes",
    qPct: "Quel pourcentage du montant représentent les taxes ?",
    totalInconnu: (x, p) => `Sur une facture, les taxes s’élèvent à ${x} €, soit ${p} % du montant total.`,
    qTotal: "Quel est le montant total de la facture ?",
    desTotal: "du montant",
    u: "€",
    N: [40, 60, 80, 120, 200, 400],
  },
  {
    cadre: (N) => `Un jardin partagé a une surface de ${N} m².`,
    part: (p) => `Des légumes sont plantés sur ${p} % de cette surface.`,
    partNb: (x) => `Des légumes sont plantés sur ${x} m² de cette surface.`,
    qPart: "Quelle surface est plantée de légumes ?",
    nomPart: "la surface plantée de légumes",
    qPct: "Quel pourcentage de la surface est planté de légumes ?",
    totalInconnu: (x, p) => `Dans un jardin partagé, ${x} m² sont plantés de légumes, soit ${p} % de la surface totale.`,
    qTotal: "Quelle est la surface totale du jardin, en m² ?",
    desTotal: "de la surface",
    u: "m²",
    N: [100, 200, 300, 400, 500],
  },
  {
    cadre: (N) => `Une chorale compte ${N} choristes.`,
    part: (p) => `${p} % d’entre eux sont des ténors.`,
    partNb: (x) => `${x} d’entre eux sont des ténors.`,
    qPart: "Combien y a-t-il de ténors ?",
    nomPart: "le nombre de ténors",
    qPct: "Quel pourcentage des choristes sont des ténors ?",
    totalInconnu: (x, p) => `Une chorale compte ${x} ténors, ce qui représente ${p} % des choristes.`,
    qTotal: "Combien de choristes compte cette chorale ?",
    desTotal: "des choristes",
    u: "ténors",
    N: [20, 40, 60, 80, 100],
  },
  {
    cadre: (N) => `Pendant la saison, une basketteuse a tenté ${N} tirs.`,
    part: (p) => `Elle en a réussi ${p} %.`,
    partNb: (x) => `Elle en a réussi ${x}.`,
    qPart: "Combien de tirs a-t-elle réussis ?",
    nomPart: "le nombre de tirs réussis",
    qPct: "Quel est son pourcentage de réussite ?",
    totalInconnu: (x, p) => `Une basketteuse a réussi ${x} tirs, soit ${p} % de ses tentatives.`,
    qTotal: "Combien de tirs a-t-elle tentés ?",
    desTotal: "des tirs",
    u: "tirs",
    N: [40, 80, 100, 120, 200],
  },
  {
    cadre: (N) => `Une bouteille de boisson contient ${N} mL.`,
    part: (p) => `Le jus de fruits représente ${p} % de son volume.`,
    partNb: (x) => `Elle contient ${x} mL de jus de fruits.`,
    qPart: "Quel volume de jus de fruits contient-elle ?",
    nomPart: "le volume de jus de fruits",
    qPct: "Quel pourcentage du volume représente le jus de fruits ?",
    totalInconnu: (x, p) => `Une bouteille de boisson contient ${x} mL de jus de fruits, soit ${p} % de son volume.`,
    qTotal: "Quel est le volume de la bouteille, en mL ?",
    desTotal: "du volume",
    u: "mL",
    N: [200, 250, 500, 1000, 1500],
  },
  {
    cadre: (N) => `Une forêt compte ${N} arbres.`,
    part: (p) => `${p} % de ces arbres sont des pins.`,
    partNb: (x) => `${x} de ces arbres sont des pins.`,
    qPart: "Combien y a-t-il de pins ?",
    nomPart: "le nombre de pins",
    qPct: "Quel pourcentage des arbres sont des pins ?",
    totalInconnu: (x, p) => `Dans une forêt, on a compté ${x} pins, soit ${p} % des arbres.`,
    qTotal: "Combien d’arbres compte cette forêt ?",
    desTotal: "des arbres",
    u: "pins",
    N: [400, 600, 800, 1000, 2000],
  },
  {
    cadre: (N) => `La playlist de Yanis contient ${N} morceaux.`,
    part: (p) => `${p} % de ces morceaux sont du jazz.`,
    partNb: (x) => `${x} de ces morceaux sont du jazz.`,
    qPart: "Combien de morceaux de jazz contient-elle ?",
    nomPart: "le nombre de morceaux de jazz",
    qPct: "Quel pourcentage des morceaux sont du jazz ?",
    totalInconnu: (x, p) => `La playlist de Yanis contient ${x} morceaux de jazz, soit ${p} % de ses morceaux.`,
    qTotal: "Combien de morceaux contient la playlist ?",
    desTotal: "des morceaux",
    u: "morceaux",
    N: [40, 60, 80, 100, 120, 200],
  },
  {
    cadre: (N) => `Une enquête interroge ${N} habitants d’une commune.`,
    part: (p) => `${p} % d’entre eux trient leurs déchets.`,
    partNb: (x) => `${x} d’entre eux trient leurs déchets.`,
    qPart: "Combien de personnes interrogées trient leurs déchets ?",
    nomPart: "le nombre de personnes interrogées qui trient leurs déchets",
    qPct: "Quel pourcentage des personnes interrogées trient leurs déchets ?",
    totalInconnu: (x, p) => `Dans une enquête, ${x} habitants déclarent trier leurs déchets, soit ${p} % des personnes interrogées.`,
    qTotal: "Combien de personnes ont été interrogées ?",
    desTotal: "des personnes interrogées",
    u: "personnes",
    N: [200, 400, 500, 800, 1000],
  },
  {
    cadre: (N) => `Un maraîcher récolte ${N} kg de tomates.`,
    part: (p) => `${p} % de la récolte est abîmée.`,
    partNb: (x) => `${x} kg de la récolte sont abîmés.`,
    qPart: "Quelle masse de tomates est abîmée ?",
    nomPart: "la masse de tomates abîmées",
    qPct: "Quel pourcentage de la récolte est abîmé ?",
    totalInconnu: (x, p) => `Un maraîcher jette ${x} kg de tomates abîmées, soit ${p} % de sa récolte.`,
    qTotal: "Quelle est la masse de sa récolte, en kg ?",
    desTotal: "de la récolte",
    u: "kg",
    N: [200, 300, 400, 500, 800],
  },
  {
    cadre: (N) => `Le réservoir d’une moto contient ${N} L quand il est plein.`,
    part: (p) => `Il est rempli à ${p} %.`,
    partNb: (x) => `Il contient ${x} L d’essence.`,
    qPart: "Combien de litres d’essence contient-il ?",
    nomPart: "le volume d’essence dans le réservoir",
    qPct: "À quel pourcentage le réservoir est-il rempli ?",
    totalInconnu: (x, p) => `Le réservoir d’une moto contient ${x} L d’essence ; il est rempli à ${p} %.`,
    qTotal: "Quelle est la contenance du réservoir, en L ?",
    desTotal: "du réservoir",
    u: "L",
    N: [12, 16, 20, 24],
  },
  {
    cadre: (N) => `Un voyage scolaire coûte ${N} € par élève.`,
    part: (p) => `Les familles versent un acompte de ${p} % à l’inscription.`,
    partNb: (x) => `Les familles versent un acompte de ${x} € à l’inscription.`,
    qPart: "Quel est le montant de l’acompte ?",
    nomPart: "le montant de l’acompte",
    qPct: "Quel pourcentage du prix représente l’acompte ?",
    totalInconnu: (x, p) => `Pour un voyage scolaire, l’acompte versé est de ${x} €, soit ${p} % du prix.`,
    qTotal: "Quel est le prix du voyage ?",
    desTotal: "du prix",
    u: "€",
    N: [200, 300, 400, 500],
  },
  {
    cadre: (N) => `Un téléphone a une mémoire de ${N} Go.`,
    part: (p) => `Les photos occupent ${p} % de cette mémoire.`,
    partNb: (x) => `Les photos occupent ${x} Go de cette mémoire.`,
    qPart: "Quelle place, en Go, occupent les photos ?",
    nomPart: "la place occupée par les photos",
    qPct: "Quel pourcentage de la mémoire occupent les photos ?",
    totalInconnu: (x, p) => `Sur un téléphone, les photos occupent ${x} Go, soit ${p} % de la mémoire.`,
    qTotal: "Quelle est la mémoire totale du téléphone, en Go ?",
    desTotal: "de la mémoire",
    u: "Go",
    N: [64, 128, 256],
  },
  {
    cadre: (N) => `Lors d’un nettoyage de plage à Saint-Gilles, ${N} déchets ont été ramassés.`,
    part: (p) => `${p} % de ces déchets sont en plastique.`,
    partNb: (x) => `${x} de ces déchets sont en plastique.`,
    qPart: "Combien de déchets en plastique ont été ramassés ?",
    nomPart: "le nombre de déchets en plastique",
    qPct: "Quel pourcentage des déchets sont en plastique ?",
    totalInconnu: (x, p) => `Lors d’un nettoyage de plage à Saint-Gilles, ${x} déchets en plastique ont été ramassés, soit ${p} % des déchets.`,
    qTotal: "Combien de déchets ont été ramassés en tout ?",
    desTotal: "des déchets",
    u: "déchets",
    N: [200, 300, 400, 500, 600],
  },
  {
    cadre: (N) => `Le CDI possède ${N} livres.`,
    part: (p) => `${p} % de ces livres sont des bandes dessinées.`,
    partNb: (x) => `${x} de ces livres sont des bandes dessinées.`,
    qPart: "Combien de bandes dessinées possède le CDI ?",
    nomPart: "le nombre de bandes dessinées",
    qPct: "Quel pourcentage des livres sont des bandes dessinées ?",
    totalInconnu: (x, p) => `Le CDI possède ${x} bandes dessinées, soit ${p} % de ses livres.`,
    qTotal: "Combien de livres possède le CDI ?",
    desTotal: "des livres",
    u: "bandes dessinées",
    N: [400, 600, 800, 1000, 1200],
  },
  {
    cadre: (N) => `Un sentier de randonnée mesure ${N} km.`,
    part: (p) => `${p} % du parcours est en forêt.`,
    partNb: (x) => `${x} km du parcours sont en forêt.`,
    qPart: "Combien de kilomètres du parcours sont en forêt ?",
    nomPart: "la longueur du parcours en forêt",
    qPct: "Quel pourcentage du parcours est en forêt ?",
    totalInconnu: (x, p) => `Sur un sentier de randonnée, ${x} km sont en forêt, soit ${p} % du parcours.`,
    qTotal: "Quelle est la longueur du sentier, en km ?",
    desTotal: "du parcours",
    u: "km",
    N: [10, 12, 16, 20, 24, 40],
  },
  {
    cadre: (N) => `Un club de football compte ${N} licenciés.`,
    part: (p) => `${p} % des licenciés sont des filles.`,
    partNb: (x) => `${x} des licenciés sont des filles.`,
    qPart: "Combien de filles compte le club ?",
    nomPart: "le nombre de filles licenciées",
    qPct: "Quel pourcentage des licenciés sont des filles ?",
    totalInconnu: (x, p) => `Un club de football compte ${x} filles, soit ${p} % de ses licenciés.`,
    qTotal: "Combien de licenciés compte le club ?",
    desTotal: "des licenciés",
    u: "filles",
    N: [80, 100, 120, 150, 200, 300],
  },
];

const FRACTIONS_POURCENT: Record<number, string> = { 5: "1/20", 10: "1/10", 20: "1/5", 25: "1/4", 50: "1/2", 75: "3/4" };

function tirerPourcentage(taux: number[]) {
  for (let essai = 0; essai < 300; essai++) {
    const s = randomChoice(POURCENTAGES);
    const N = randomChoice(s.N);
    const p = randomChoice(taux);
    if ((N * p) % 100 === 0) return { s, N, p, x: (N * p) / 100 };
  }
  return { s: POURCENTAGES[0], N: 400, p: 25, x: 100 };
}

/**
 * Pourcentages. types : "partie" (p % de N), "aide" (avec la fraction),
 * "taux" (quel pourcentage ?), "total" (retrouver le tout), "fraction" (QCM).
 */
export function genPourcentage(types: Array<"partie" | "aide" | "taux" | "total" | "fraction">, taux: number[]) {
  const type = randomChoice(types);
  const tauxUtiles = type === "aide" || type === "fraction" ? taux.filter((p) => FRACTIONS_POURCENT[p]) : taux;
  const { s, N, p, x } = tirerPourcentage(tauxUtiles.length ? tauxUtiles : [10, 25, 50]);
  const defPct = "un pourcentage est une proportion rapportée à 100 : p % d’une quantité N, c’est N × p ÷ 100.";
  if (type === "fraction") {
    const correct = FRACTIONS_POURCENT[p];
    const autres = Object.values(FRACTIONS_POURCENT).filter((f) => f !== correct);
    return {
      text: `${s.cadre(N)} ${s.part(p)} Quelle fraction ${s.desTotal} cela représente-t-il ?`,
      format: "qcm" as const,
      choices: makeChoices(correct, [`1/${p}`, ...shuffle(autres).slice(0, 3)]),
      expected: [correct],
      comparator: "mcq_exact" as const,
      explanation: expl(defPct, `${p} % = ${p}/100, que l’on simplifie.`, `${p}/100 = ${correct}.`, `${p} % ${s.desTotal}, c’est ${correct} ${s.desTotal}.`),
    };
  }
  if (type === "taux") {
    const text = Math.random() < 0.5 ? `${s.cadre(N)} ${s.partNb(x)} ${s.qPct}` : `${s.cadre(N)} ${s.partNb(x)} Exprime cette part en pourcentage.`;
    return {
      text,
      format: "short" as const,
      expected: attendu(p, "%"),
      comparator: "number_equal" as const,
      explanation: expl(defPct, "pourcentage = partie ÷ total × 100.", `${x} ÷ ${N} × 100 = ${p}.`, `cela représente ${p} %.`),
    };
  }
  if (type === "total") {
    return {
      text: `${s.totalInconnu(x, p)} ${s.qTotal}`,
      format: "short" as const,
      expected: attendu(N, s.u),
      comparator: "number_equal" as const,
      explanation: expl(
        defPct,
        `${p} % du total valent ${x} : on passe par 1 % (ou par la proportionnalité).`,
        `1 % du total vaut ${x} ÷ ${p} = ${fr(x / p)}, donc 100 % valent ${fr(x / p)} × 100 = ${N}.`,
        `le total est ${N}.`,
      ),
    };
  }
  let text: string;
  if (type === "aide") text = `${s.cadre(N)} ${s.part(p)} Sachant que ${p} % = ${FRACTIONS_POURCENT[p]}, calcule ${s.nomPart}.`;
  else text = Math.random() < 0.5 ? `${s.cadre(N)} ${s.part(p)} ${s.qPart}` : `${s.cadre(N)} ${s.part(p)} Calcule ${s.nomPart}.`;
  return {
    text,
    format: "short" as const,
    expected: attendu(x, s.u),
    comparator: "number_equal" as const,
    explanation: expl(defPct, `${p} % de ${N} = ${N} × ${p} ÷ 100.`, `${N} × ${p} ÷ 100 = ${x}.`, `la réponse est ${x} ${s.u}.`),
  };
}

/* ---------- Calcul mental : 10 %, 20 %, 30 %, 5 %, 100 %, 200 % ----------
 * ⭐ 02/10/2026, demandé par Frédéric avec la scission de la notion. Six
 * pourcentages qui se calculent DE TÊTE, tous à partir de 10 % : diviser par
 * 10, puis doubler (20 %), tripler (30 %), prendre la moitié (5 %) ; 100 %,
 * c'est la quantité entière, 200 %, son double. L'explication donne TOUJOURS
 * ce chemin, jamais « N × p ÷ 100 » : c'est le geste mental qu'on enseigne.
 * Les situations « partie d'un tout » reprennent POURCENTAGES (on n'y met ni
 * 100 % ni 200 % : « 200 % des élèves viennent à vélo » n'a pas de sens) ;
 * celles de COMPARAISON (« cette année vaut 200 % de l'an dernier ») acceptent
 * les six. */

type MentalP = 5 | 10 | 20 | 30 | 100 | 200;

/** Le chemin mental, en une phrase, et le calcul qui va avec. */
function cheminMental(p: number, N: number): { methode: string; calcul: string } {
  const d = N / 10;
  switch (p) {
    case 10:
      return { methode: "10 %, c’est un dixième : on divise par 10.", calcul: `${N} ÷ 10 = ${fr(d)}.` };
    case 20:
      return { methode: "20 %, c’est le double de 10 %.", calcul: `10 % de ${N} = ${fr(d)}, donc 20 % = 2 × ${fr(d)} = ${fr(2 * d)}.` };
    case 30:
      return { methode: "30 %, c’est le triple de 10 %.", calcul: `10 % de ${N} = ${fr(d)}, donc 30 % = 3 × ${fr(d)} = ${fr(3 * d)}.` };
    case 5:
      return { methode: "5 %, c’est la moitié de 10 %.", calcul: `10 % de ${N} = ${fr(d)}, donc 5 % = ${fr(d)} ÷ 2 = ${fr(d / 2)}.` };
    case 100:
      return { methode: "100 %, c’est la quantité tout entière : on ne change rien.", calcul: `100 % de ${N} = ${N}.` };
    default:
      return { methode: "200 %, c’est deux fois la quantité : on la double.", calcul: `200 % de ${N} = 2 × ${N} = ${2 * N}.` };
  }
}

const DEF_MENTAL = "p % d’une quantité, c’est p parts sur 100 de cette quantité ; 10 % en est le dixième.";

/** Des comparaisons « ceci vaut p % de cela » : elles acceptent 100 % et 200 %. */
type SituationComparaison = {
  avant: (N: number) => string;
  apres: (p: number) => string;
  q: string;
  nom: string;
  u: string;
  N: number[];
  /**
   * ⛔ 07/10/2026 (coordinateur) : les pourcentages PLAUSIBLES pour la situation.
   * « Dimanche, elle en vend 5 % du nombre de lundi », « les panneaux solaires
   * atteignent 5 % de ceux de 2015 » : justes, mais pas crédibles.
   */
  plausible: [number, number];
};

const COMPARAISONS: SituationComparaison[] = [
  { avant: (N) => `L’an dernier, un club de judo comptait ${N} adhérents.`, apres: (p) => `Cette année, le nombre d’adhérents représente ${p} % de celui de l’an dernier.`, q: "Combien d’adhérents le club compte-t-il cette année ?", nom: "le nombre d’adhérents de cette année", u: "adhérents", N: [40, 60, 80, 120, 140, 160, 200], plausible: [50, 150] },
  { avant: (N) => `Au printemps, un plant de tomate mesurait ${N} cm.`, apres: (p) => `En été, sa hauteur atteint ${p} % de sa hauteur du printemps.`, q: "Combien mesure-t-il en été, en cm ?", nom: "sa hauteur en été", u: "cm", N: [40, 60, 80, 100, 120], plausible: [100, 200] },
  { avant: (N) => `En semaine, un plombier facture une intervention ${N} €.`, apres: (p) => `Le dimanche, il facture ${p} % de ce tarif.`, q: "Combien coûte une intervention le dimanche, en € ?", nom: "le tarif du dimanche", u: "€", N: [60, 80, 120, 140, 160, 180], plausible: [100, 200] },
  { avant: (N) => `Mardi, Malik a parcouru ${N} km à vélo.`, apres: (p) => `Samedi, il parcourt ${p} % de cette distance.`, q: "Combien de kilomètres parcourt-il samedi ?", nom: "la distance du samedi", u: "km", N: [20, 40, 60, 80], plausible: [20, 200] },
  { avant: (N) => `Une vidéo de vulgarisation a fait ${N} vues le premier jour.`, apres: (p) => `Le deuxième jour, son nombre de vues atteint ${p} % de celui du premier jour.`, q: "Combien de vues a-t-elle faites le deuxième jour ?", nom: "le nombre de vues du deuxième jour", u: "vues", N: [200, 400, 600, 800, 1000, 1200], plausible: [5, 200] },
  { avant: (N) => `L’an dernier, un verger a produit ${N} kg de pommes.`, apres: (p) => `Cette année, la récolte vaut ${p} % de celle de l’an dernier.`, q: "Combien de kilogrammes de pommes a-t-il produits cette année ?", nom: "la récolte de cette année", u: "kg", N: [200, 300, 400, 600, 800], plausible: [50, 150] },
  { avant: (N) => `En janvier, Chloé a économisé ${N} €.`, apres: (p) => `En février, elle économise ${p} % de la somme de janvier.`, q: "Combien économise-t-elle en février ?", nom: "la somme économisée en février", u: "€", N: [20, 40, 60, 80, 100, 120], plausible: [10, 200] },
  { avant: (N) => `Il y a dix ans, un marais abritait ${N} hérons.`, apres: (p) => `Aujourd’hui, leur nombre représente ${p} % de celui d’il y a dix ans.`, q: "Combien de hérons le marais abrite-t-il aujourd’hui ?", nom: "le nombre de hérons aujourd’hui", u: "hérons", N: [40, 60, 80, 120, 200], plausible: [20, 200] },
  { avant: (N) => `Avec un tuyau d’arrosage, on remplit une piscine de ${N} L en une heure.`, apres: (p) => `Avec une pompe, on remplit en une heure ${p} % de cette quantité.`, q: "Combien de litres la pompe remplit-elle en une heure ?", nom: "le volume rempli par la pompe", u: "L", N: [400, 600, 800, 1000, 1200], plausible: [100, 200] },
  { avant: (N) => `En janvier, une chaîne de cuisine comptait ${N} abonnés.`, apres: (p) => `En juin, son nombre d’abonnés vaut ${p} % de celui de janvier.`, q: "Combien a-t-elle d’abonnés en juin ?", nom: "le nombre d’abonnés en juin", u: "abonnés", N: [200, 400, 600, 1000, 2000], plausible: [100, 200] },
  { avant: (N) => `Il y a vingt ans, un tableau a été acheté ${N} €.`, apres: (p) => `Aujourd’hui, il vaut ${p} % de son prix d’achat.`, q: "Combien vaut-il aujourd’hui, en € ?", nom: "sa valeur aujourd’hui", u: "€", N: [200, 400, 600, 800, 1000], plausible: [20, 200] },
  { avant: (N) => `L’an dernier, une cantine a servi ${N} repas végétariens par mois.`, apres: (p) => `Cette année, elle en sert ${p} % de ce nombre.`, q: "Combien de repas végétariens sert-elle par mois cette année ?", nom: "le nombre de repas végétariens de cette année", u: "repas", N: [120, 160, 200, 240, 300], plausible: [50, 200] },
  { avant: (N) => `Lundi, une boulangerie a vendu ${N} baguettes.`, apres: (p) => `Dimanche, elle en vend ${p} % du nombre de lundi.`, q: "Combien de baguettes vend-elle dimanche ?", nom: "le nombre de baguettes vendues dimanche", u: "baguettes", N: [100, 140, 160, 200, 240], plausible: [20, 150] },
  { avant: (N) => `En 2015, une commune comptait ${N} panneaux solaires sur ses toits.`, apres: (p) => `Aujourd’hui, leur nombre atteint ${p} % de celui de 2015.`, q: "Combien de panneaux solaires compte-t-elle aujourd’hui ?", nom: "le nombre de panneaux aujourd’hui", u: "panneaux", N: [40, 80, 120, 160, 200], plausible: [100, 200] },
];

function tirerComparaison(taux: number[]) {
  for (let essai = 0; essai < 300; essai++) {
    const s = randomChoice(COMPARAISONS);
    const N = randomChoice(s.N);
    const p = randomChoice(taux);
    if ((N * p) % 100 === 0 && p >= s.plausible[0] && p <= s.plausible[1]) return { s, N, p, x: (N * p) / 100 };
  }
  // Repli : la première combinaison plausible, à défaut l'économie de Chloé à 100 %.
  for (const s of COMPARAISONS)
    for (const N of s.N)
      for (const p of taux)
        if ((N * p) % 100 === 0 && p >= s.plausible[0] && p <= s.plausible[1]) return { s, N, p, x: (N * p) / 100 };
  return { s: COMPARAISONS[6], N: 100, p: 100, x: 100 };
}

/** p % de N, de tête : sans contexte, dans une partie d'un tout, ou dans une comparaison. */
export function genMental(taux: MentalP[], sources: Array<"nu" | "partie" | "comparaison">) {
  const source = randomChoice(sources);
  const tauxPartie = taux.filter((p) => p <= 30);
  let text: string;
  let x: number;
  let N: number;
  let p: number;
  let conclusion: string;
  let unite = "";
  if (source === "partie" && tauxPartie.length) {
    const t = tirerPourcentage(tauxPartie);
    ({ N, p, x } = t);
    const s = t.s;
    unite = s.u;
    const k = randomInt(0, 5);
    if (k === 0) text = `${s.cadre(N)} ${s.part(p)} ${s.qPart} Calcule-le de tête.`;
    else if (k === 1) text = `Sans calculatrice : ${minuscule(s.cadre(N))} ${s.part(p)} ${s.qPart}`;
    else if (k === 2) text = `${s.cadre(N)} ${s.part(p)} Trouve de tête ${s.nomPart}.`;
    else if (k === 3) text = `${s.cadre(N)} ${s.part(p)} En partant de 10 %, calcule mentalement ${s.nomPart}.`;
    else if (k === 4) text = `Calcul mental. ${s.cadre(N)} ${s.part(p)} ${s.qPart}`;
    else text = `De tête, calcule ${s.nomPart} : ${minuscule(s.cadre(N))} ${s.part(p)}`;
    conclusion = `${s.nomPart} : ${fr(x)} ${s.u}.`;
  } else if (source === "comparaison" || source === "partie") {
    const t = tirerComparaison(taux);
    ({ N, p, x } = t);
    const s = t.s;
    unite = s.u;
    const k = randomInt(0, 4);
    if (k === 0) text = `${s.avant(N)} ${s.apres(p)} ${s.q}`;
    else if (k === 1) text = `${s.avant(N)} ${s.apres(p)} Calcule de tête ${s.nom}.`;
    else if (k === 2) text = `De tête : ${minuscule(s.avant(N))} ${s.apres(p)} ${s.q}`;
    else if (k === 3) text = `${s.avant(N)} ${s.apres(p)} Sans poser d’opération, trouve ${s.nom}.`;
    else text = `Calcul mental. ${s.avant(N)} ${s.apres(p)} ${s.q}`;
    conclusion = `${s.nom} : ${fr(x)} ${s.u}.`;
  } else {
    p = randomChoice(taux);
    N = randomChoice(p === 5 ? [20, 40, 60, 80, 120, 140, 160, 180, 240, 300] : [30, 40, 50, 60, 70, 80, 90, 120, 150, 250, 300, 450]);
    x = (N * p) / 100;
    const k = randomInt(0, 5);
    if (k === 0) text = `Calcule de tête ${p} % de ${N}.`;
    else if (k === 1) text = `Combien vaut ${p} % de ${N} ? Réponds sans poser d’opération.`;
    else if (k === 2) text = `Sans calculatrice, donne ${p} % de ${N}.`;
    else if (k === 3) text = `Complète de tête : ${p} % de ${N} = …`;
    else if (k === 4) text = `Trouve mentalement ${p} % de ${N}.`;
    else text = `Quel nombre représente ${p} % de ${N} ? Calcule-le de tête.`;
    conclusion = `${p} % de ${N} = ${fr(x)}.`;
  }
  const c = cheminMental(p, N);
  return {
    text,
    format: "short" as const,
    expected: attendu(x, unite),
    comparator: "number_equal" as const,
    explanation: expl(DEF_MENTAL, c.methode, c.calcul, conclusion),
  };
}

/** On connaît 10 % (ou 5 %) du tout ; on en déduit de tête un autre pourcentage. */
function genMentalDeduire() {
  for (let essai = 0; essai < 300; essai++) {
    const s = randomChoice(POURCENTAGES);
    const N = randomChoice(s.N);
    const connu = Math.random() < 0.7 ? 10 : 5;
    const cible = connu === 10 ? randomChoice([20, 30, 5, 100]) : randomChoice([10, 20, 100]);
    if ((N * connu) % 100 !== 0 || (N * cible) % 100 !== 0) continue;
    const xc = (N * connu) / 100;
    const xq = (N * cible) / 100;
    const k = randomInt(0, 3);
    const question =
      cible === 100 && k === 0
        ? s.qTotal
        : k === 1
          ? `Sans calculatrice, trouve ${cible} % ${s.desTotal}.`
          : k === 2
            ? `À partir de ce renseignement, calcule de tête ${cible} % ${s.desTotal}.`
            : `Combien font ${cible} % ${s.desTotal} ?`;
    const lien =
      connu === 10
        ? cible === 20 ? "20 %, c’est 2 fois 10 %." : cible === 30 ? "30 %, c’est 3 fois 10 %." : cible === 5 ? "5 %, c’est la moitié de 10 %." : "100 %, c’est 10 fois 10 %."
        : cible === 10 ? "10 %, c’est 2 fois 5 %." : cible === 20 ? "20 %, c’est 4 fois 5 %." : "100 %, c’est 20 fois 5 %.";
    const facteur = cible / connu;
    return {
      text: `${s.totalInconnu(xc, connu)} ${question}`,
      format: "short" as const,
      expected: attendu(xq, s.u),
      comparator: "number_equal" as const,
      explanation: expl(
        DEF_MENTAL,
        `on n’a pas besoin du total : on part de ${connu} % et on s’en sert comme d’une brique. ${lien}`,
        `${connu} % valent ${fr(xc)}, donc ${cible} % valent ${facteur < 1 ? `${fr(xc)} ÷ 2` : `${fr(facteur)} × ${fr(xc)}`} = ${fr(xq)}.`,
        `${cible} % ${s.desTotal}, c’est ${fr(xq)} ${s.u}.`,
      ),
    };
  }
  return genMental([10], ["nu"]);
}

const PRENOMS_MENTAL: Array<[string, "il" | "elle"]> = [
  ["Léa", "elle"], ["Malik", "il"], ["Inès", "elle"], ["Hugo", "il"], ["Nour", "elle"],
  ["Sacha", "il"], ["Emma", "elle"], ["Yanis", "il"], ["Chloé", "elle"], ["Kenzo", "il"],
  ["Jade", "elle"], ["Noah", "il"], ["Lina", "elle"], ["Tom", "il"],
];

const METHODES_MENTAL: Record<MentalP, string> = {
  10: "diviser le nombre par 10",
  20: "diviser par 10, puis doubler",
  30: "diviser par 10, puis multiplier par 3",
  5: "diviser par 10, puis prendre la moitié",
  100: "garder le nombre tel quel",
  200: "doubler le nombre",
};
/** Les fausses méthodes qu'on entend vraiment. */
const PIEGES_METHODE: Record<MentalP, string[]> = {
  10: ["diviser le nombre par 100", "enlever 10 au nombre"],
  20: ["diviser le nombre par 20", "diviser par 10, puis ajouter 2"],
  30: ["diviser le nombre par 30", "diviser par 10, puis ajouter 3"],
  5: ["diviser le nombre par 5", "diviser par 10, puis doubler"],
  100: ["diviser le nombre par 100", "multiplier le nombre par 100"],
  200: ["ajouter 200 au nombre", "diviser le nombre par 2"],
};

/** QCM : quelle méthode pour calculer p % de N de tête ? */
function genMentalMethode() {
  const p = randomChoice<MentalP>([10, 20, 30, 5, 100, 200]);
  const N = randomChoice([40, 60, 80, 120, 140, 160, 240, 300]);
  const [P, pron] = randomChoice(PRENOMS_MENTAL);
  const k = randomInt(0, 4);
  const text =
    k === 0
      ? `Pour calculer de tête ${p} % de ${N}, quelle méthode est la bonne ?`
      : k === 1
        ? `${P} veut calculer ${p} % de ${N} sans calculatrice. Que doit-${pron} faire ?`
        : k === 2
          ? `Quelle méthode permet de trouver mentalement ${p} % d’un nombre, par exemple de ${N} ?`
          : k === 3
            ? `${P} doit trouver ${p} % de ${N} de tête. Quelle est la bonne façon de s’y prendre ?`
            : `Calcul mental : comment obtenir ${p} % de ${N} sans poser d’opération ?`;
  const correct = METHODES_MENTAL[p];
  const autres = ([10, 20, 30, 5, 100, 200] as MentalP[]).filter((q) => q !== p).map((q) => METHODES_MENTAL[q]);
  const c = cheminMental(p, N);
  return {
    text,
    format: "qcm" as const,
    // Deux méthodes voisines en réserve : pour 5 %, « diviser par 10, puis
    // doubler » est à la fois un piège et la méthode de 20 % — le doublon
    // tomberait au tri et le QCM n'aurait plus que trois lignes.
    choices: makeChoices(correct, [...PIEGES_METHODE[p], ...shuffle(autres).slice(0, 2)]),
    expected: [correct],
    comparator: "mcq_exact" as const,
    explanation: expl(DEF_MENTAL, c.methode, c.calcul, `la bonne méthode : ${correct}.`),
  };
}

/** Vrai ou faux : une affirmation d'élève, juste une fois sur deux. */
function genMentalVraiFaux() {
  const p = randomChoice<MentalP>([10, 20, 30, 5, 100, 200]);
  const N = randomChoice([40, 60, 80, 120, 140, 160, 240, 300]);
  const x = (N * p) / 100;
  // Les erreurs qu'on entend : 5 % pris pour un cinquième, 200 % pour « + 200 »…
  const faux: Record<MentalP, number[]> = {
    10: [N - 10, N / 100],
    20: [N / 20, N / 10 + 2],
    30: [N - 30, N / 10 + 3],
    5: [N / 5, N / 10 * 2],
    100: [1, N / 100],
    200: [N + 200, N / 2],
  };
  const juste = Math.random() < 0.5;
  const annonce = juste ? x : randomChoice(faux[p].filter((v) => v !== x));
  const [P, pron] = randomChoice(PRENOMS_MENTAL);
  const k = randomInt(0, 4);
  const text =
    k === 0
      ? `${P} affirme : « ${p} % de ${N}, c’est ${fr(annonce)}. » A-t-${pron} raison ?`
      : k === 1
        ? `Calcul mental — ${P} trouve que ${p} % de ${N} font ${fr(annonce)}. A-t-${pron} raison ?`
        : k === 2
          ? `Vrai ou faux ? D’après ${P}, ${p} % de ${N} = ${fr(annonce)}.`
          : k === 3
            ? `Au tableau, ${P} écrit : ${p} % de ${N} = ${fr(annonce)}. Est-ce juste ?`
            : `Vrai ou faux ? ${p} % de ${N}, c’est ${fr(annonce)}.`;
  const vf = k === 2 || k === 4;
  const oui = vf ? "vrai" : "oui";
  const non = vf ? "faux" : "non";
  const c = cheminMental(p, N);
  return {
    text,
    format: "qcm" as const,
    choices: [oui, non],
    expected: [juste ? oui : non],
    comparator: "mcq_exact" as const,
    explanation: expl(
      DEF_MENTAL,
      c.methode,
      c.calcul,
      juste ? `${fr(annonce)} est juste.` : `${fr(annonce)} est faux : ${p} % de ${N} = ${fr(x)}.`,
    ),
  };
}

/* ---------- Proportionnalité et graphique (03/10/2026) ----------
 * ⭐ Demandée par Frédéric : « une micro proportionnalité et graphique ». Le
 * critère du programme de 4e : deux grandeurs sont proportionnelles quand leurs
 * points sont ALIGNÉS AVEC L'ORIGINE du repère. Deux contre-exemples : une
 * droite qui ne passe pas par l'origine, des points qui ne sont pas alignés.
 * ⛔ Frédéric, 03/10 : « des nombres entiers dont la divisibilité tombe juste »
 * et « on ne rajoute pas une difficulté à une difficulté ». Chaque point est
 * (x ; k × x) avec x et k entiers ; chaque question ne demande QU'UN geste
 * (reconnaître, OU lire une ordonnée, OU lire une abscisse, OU lire le
 * coefficient) — pas « lire le coefficient puis l'appliquer ailleurs ».
 * Le dessin est `fonctionGraphique` : un quadrillage d'une unité par case,
 * donc des valeurs ≤ 30 et xmax ≤ 10 (sinon la grille devient illisible).
 */
type SituationGraph = {
  /** Titre du repère : « prix (€) selon la masse (kg) ». */
  titre: string;
  /** Grandeur en abscisse, puis en ordonnée, avec article. */
  x: string;
  y: string;
  ux: string;
  uy: string;
  /** Coefficients entiers (y = k × x) et abscisse maximale. */
  ks: number[];
  xmax: number;
  /** Question de lecture pour une abscisse donnée. */
  qLire: (x: number) => string;
  /** Question inverse : pour une ordonnée donnée, quelle abscisse ? */
  qInverse: (y: number) => string;
  /** Question « pour une unité ». */
  qUnite: string;
};

const SITUATIONS_GRAPH: SituationGraph[] = [
  { titre: "prix (€) selon la masse (kg)", x: "la masse de pommes", y: "le prix", ux: "kg", uy: "€", ks: [2, 3], xmax: 8, qLire: (x) => `Combien coûtent ${x} kg de pommes ?`, qInverse: (y) => `Quelle masse de pommes achète-t-on avec ${y} € ?`, qUnite: "Quel est le prix d'un kilogramme de pommes ?" },
  { titre: "prix (€) selon le volume (L)", x: "le volume de jus", y: "le prix", ux: "L", uy: "€", ks: [2, 3], xmax: 8, qLire: (x) => `Combien coûtent ${x} L de jus ?`, qInverse: (y) => `Quel volume de jus achète-t-on avec ${y} € ?`, qUnite: "Quel est le prix d'un litre de jus ?" },
  { titre: "prix (€) selon le nombre de cahiers", x: "le nombre de cahiers", y: "le prix", ux: "cahiers", uy: "€", ks: [2, 3], xmax: 8, qLire: (x) => `Combien coûtent ${x} cahiers ?`, qInverse: (y) => `Combien de cahiers achète-t-on avec ${y} € ?`, qUnite: "Quel est le prix d'un cahier ?" },
  { titre: "distance (km) selon la durée (h)", x: "la durée de marche", y: "la distance", ux: "h", uy: "km", ks: [4, 5], xmax: 6, qLire: (x) => `Quelle distance parcourt-on en ${x} h ?`, qInverse: (y) => `En combien d'heures parcourt-on ${y} km ?`, qUnite: "Quelle distance parcourt-on en une heure ?" },
  { titre: "volume (L) selon la durée (min)", x: "la durée de remplissage", y: "le volume d'eau", ux: "min", uy: "L", ks: [3, 4], xmax: 7, qLire: (x) => `Quel volume d'eau coule en ${x} min ?`, qInverse: (y) => `En combien de minutes coulent ${y} L d'eau ?`, qUnite: "Quel volume d'eau coule en une minute ?" },
  { titre: "allongement (cm) selon la masse (kg)", x: "la masse accrochée au ressort", y: "l'allongement", ux: "kg", uy: "cm", ks: [2, 3, 4], xmax: 7, qLire: (x) => `De combien s'allonge le ressort avec ${x} kg ?`, qInverse: (y) => `Quelle masse faut-il accrocher pour que le ressort s'allonge de ${y} cm ?`, qUnite: "De combien s'allonge le ressort pour 1 kg ?" },
  { titre: "pages imprimées selon la durée (min)", x: "la durée d'impression", y: "le nombre de pages", ux: "min", uy: "pages", ks: [4, 5], xmax: 6, qLire: (x) => `Combien de pages sont imprimées en ${x} min ?`, qInverse: (y) => `En combien de minutes imprime-t-on ${y} pages ?`, qUnite: "Combien de pages sont imprimées en une minute ?" },
  { titre: "crêpes selon le nombre d'œufs", x: "le nombre d'œufs", y: "le nombre de crêpes", ux: "œufs", uy: "crêpes", ks: [4, 5], xmax: 6, qLire: (x) => `Combien de crêpes fait-on avec ${x} œufs ?`, qInverse: (y) => `Combien d'œufs faut-il pour ${y} crêpes ?`, qUnite: "Combien de crêpes fait-on avec un œuf ?" },
  { titre: "prix (€) selon le nombre de tickets", x: "le nombre de tickets de bus", y: "le prix", ux: "tickets", uy: "€", ks: [2], xmax: 10, qLire: (x) => `Combien coûtent ${x} tickets ?`, qInverse: (y) => `Combien de tickets achète-t-on avec ${y} € ?`, qUnite: "Quel est le prix d'un ticket ?" },
  { titre: "temps de lecture (min) selon les pages", x: "le nombre de pages lues", y: "le temps de lecture", ux: "pages", uy: "min", ks: [2, 3], xmax: 9, qLire: (x) => `Combien de minutes faut-il pour lire ${x} pages ?`, qInverse: (y) => `Combien de pages lit-on en ${y} min ?`, qUnite: "Combien de minutes faut-il pour lire une page ?" },
  { titre: "distance (cm) selon la durée (min)", x: "la durée", y: "la distance parcourue par un escargot", ux: "min", uy: "cm", ks: [3], xmax: 9, qLire: (x) => `Quelle distance l'escargot parcourt-il en ${x} min ?`, qInverse: (y) => `En combien de minutes l'escargot parcourt-il ${y} cm ?`, qUnite: "Quelle distance l'escargot parcourt-il en une minute ?" },
  { titre: "charge (%) selon la durée (min)", x: "la durée de charge", y: "la charge gagnée par la batterie", ux: "min", uy: "%", ks: [3, 4], xmax: 7, qLire: (x) => `Quelle charge gagne-t-on en ${x} min ?`, qInverse: (y) => `En combien de minutes gagne-t-on ${y} % de charge ?`, qUnite: "Quelle charge gagne-t-on en une minute ?" },
  { titre: "prix (€) selon le nombre de mois", x: "le nombre de mois d'abonnement", y: "le prix payé", ux: "mois", uy: "€", ks: [3], xmax: 9, qLire: (x) => `Combien paie-t-on pour ${x} mois ?`, qInverse: (y) => `Combien de mois d'abonnement paie-t-on avec ${y} € ?`, qUnite: "Combien coûte un mois d'abonnement ?" },
  { titre: "calories selon la durée (min)", x: "la durée de vélo", y: "le nombre de kilocalories dépensées", ux: "min", uy: "kcal", ks: [4, 5], xmax: 6, qLire: (x) => `Combien de kilocalories dépense-t-on en ${x} min ?`, qInverse: (y) => `En combien de minutes dépense-t-on ${y} kcal ?`, qUnite: "Combien de kilocalories dépense-t-on en une minute ?" },
  { titre: "graines (g) selon le nombre d'oiseaux", x: "le nombre d'oiseaux", y: "la masse de graines", ux: "oiseaux", uy: "g", ks: [3, 4], xmax: 7, qLire: (x) => `Quelle masse de graines faut-il pour ${x} oiseaux ?`, qInverse: (y) => `Combien d'oiseaux nourrit-on avec ${y} g de graines ?`, qUnite: "Quelle masse de graines faut-il pour un oiseau ?" },
  { titre: "longueur (m) selon le nombre de planches", x: "le nombre de planches", y: "la longueur de la clôture", ux: "planches", uy: "m", ks: [2, 3], xmax: 8, qLire: (x) => `Quelle longueur de clôture fait-on avec ${x} planches ?`, qInverse: (y) => `Combien de planches faut-il pour ${y} m de clôture ?`, qUnite: "Quelle longueur fait une planche ?" },
];

/** Le repère du coach : des points, une droite grisée (facultative), un trait de lecture. */
function repereProp(
  s: SituationGraph,
  points: { x: number; y: number }[],
  droite?: { a: number; b: number },
  lecture?: { x?: number; y?: number },
): FonctionGraphiqueCanvasData {
  const xmax = Math.max(s.xmax, ...points.map((p) => p.x));
  const ymax = Math.min(32, Math.max(...points.map((p) => p.y), droite ? droite.a * xmax + droite.b : 0) + 2);
  // ⭐ LE BAS DU REPÈRE = LE PAS DES GRADUATIONS (03/10). Les nombres de l'axe
  // horizontal s'écrivent SOUS l'axe : avec un bas à 0, ils sortaient du cadre
  // et l'élève ne pouvait rien lire. Mais le canvas gradue l'axe vertical à
  // partir de son bas : un bas à −1 donnait 1, 3, 5… On prend donc pour bas
  // −pas, le pas que le canvas choisira (même calcul que lui : un chiffre tous
  // les 16 px sur 240), et les graduations retombent sur 2, 4, 6… ou 3, 6, 9…
  let ymin = -1;
  for (let pas = 1; pas <= 4; pas++) {
    const ecart = 240 / Math.max(1, ymax + pas);
    if (Math.max(1, Math.ceil(16 / ecart)) === pas) {
      ymin = -pas;
      break;
    }
  }
  return {
    kind: "fonctionGraphique",
    titre: s.titre,
    // ⚠️ xmin −1 et non 0 : avec un bord à 0, le point d'abscisse 0 — celui
    // qui DÉCIDE (est-ce (0 ; 0) ?) — était coupé en deux par le cadre (vu le
    // 03/10). Le bas, lui, est calculé plus haut.
    xmin: -1,
    xmax,
    ymin,
    ymax,
    grille: true,
    // ⚠️ Les points sont posés en POINTS (ronds), pas en courbe de type
    // "points" : celle-ci les RELIE par une ligne brisée, et la question porte
    // justement sur leur alignement (vu dans le coach le 03/10).
    courbes: droite
      ? [{ id: "d", type: droite.b === 0 ? ("lineaire" as const) : ("affine" as const), a: droite.a, b: droite.b, couleur: "#94a3b8" }]
      : [],
    points: points.map((p) => ({ x: p.x, y: p.y, couleur: "#2563eb" })),
    misesEnEvidence: lecture
      ? [{
          ...(lecture.x !== undefined ? { verticale: { x: lecture.x, couleur: "#dc2626" } } : {}),
          ...(lecture.y !== undefined ? { horizontale: { y: lecture.y, couleur: "#dc2626" } } : {}),
        }]
      : undefined,
    size: { width: 320, height: 240 },
  };
}

/** L'accord avec la grandeur : « la charge gagnée … est-elle proportionnelle », pas « est proportionnel » (vu le 07/10). */
function estProp(y: string, question: boolean) {
  const fem = /^la /.test(y);
  return `${question ? (fem ? "est-elle" : "est-il") : "est"} ${fem ? "proportionnelle" : "proportionnel"}`;
}

const RAISONS_GRAPH = {
  prop: "Oui : les points sont alignés avec l'origine",
  affine: "Non : les points sont alignés, mais pas avec l'origine",
  courbe: "Non : les points ne sont pas alignés",
};

/** ★1 — Reconnaître : proportionnel, ou non (droite sans l'origine, ou points non alignés). */
function genGraphReconnaitre() {
  for (let essai = 0; essai < 200; essai++) {
    const s = randomChoice(SITUATIONS_GRAPH);
    const k = randomChoice(s.ks);
    const forme = randomChoice(["prop", "prop", "affine", "courbe"] as const);
    const b = randomChoice([2, 3, 4]);
    const n = Math.min(s.xmax, 5);
    let pts: { x: number; y: number }[];
    if (forme === "prop") pts = Array.from({ length: n + 1 }, (_, x) => ({ x, y: k * x }));
    else if (forme === "affine") pts = Array.from({ length: n }, (_, x) => ({ x, y: k * x + b }));
    // Une croissance qui s'accélère : 0, 1, 3, 6, 10… (les écarts grandissent de 1), × k.
    else pts = [0, 1, 2, 3, 4].map((x) => ({ x, y: (k * x * (x + 1)) / 2 }));
    if (Math.max(...pts.map((p) => p.y)) > 30) continue;
    const t = randomInt(0, 3);
    const text =
      t === 0
        ? `Ce graphique représente ${s.y} selon ${s.x}. Est-ce une situation de proportionnalité ?`
        : t === 1
          ? `Observe le graphique. ${cap(s.y)} ${estProp(s.y, true)} ${aArt(s.x)} ?`
          : t === 2
            ? `Sur ce graphique, on a placé ${s.y} selon ${s.x}. Les deux grandeurs sont-elles proportionnelles ?`
            : `Peut-on dire, avec ce graphique, ${que(`${s.y} ${estProp(s.y, false)} ${aArt(s.x)}`)} ?`;
    return {
      text,
      format: "qcm" as const,
      choices: shuffle(Object.values(RAISONS_GRAPH)),
      expected: [RAISONS_GRAPH[forme]],
      comparator: "mcq_exact" as const,
      explanation: expl(
        "deux grandeurs sont proportionnelles quand leurs points sont ALIGNÉS AVEC L'ORIGINE du repère.",
        "je regarde deux choses : les points sont-ils sur une même droite ? Cette droite passe-t-elle par le point (0 ; 0) ?",
        forme === "prop"
          ? `les points sont alignés et la droite passe par l'origine : chaque ordonnée vaut ${k} fois l'abscisse.`
          : forme === "affine"
            ? `les points sont alignés, mais pour 0 on lit ${b}, pas 0 : la droite ne passe pas par l'origine.`
            : "les points ne sont pas sur une même droite : les écarts entre deux points voisins grandissent.",
        forme === "prop" ? "c'est une situation de proportionnalité." : "ce n'est pas une situation de proportionnalité.",
      ),
      canvas: repereProp(s, pts),
    };
  }
  return genProbleme(3);
}

/** ★2 — Lire une ordonnée : le trait rouge part de l'abscisse donnée. */
function genGraphLire() {
  const s = randomChoice(SITUATIONS_GRAPH);
  const k = randomChoice(s.ks);
  const xm = Math.min(s.xmax, Math.floor(30 / k));
  const x = randomInt(2, xm - 1);
  const pts = Array.from({ length: xm + 1 }, (_, i) => ({ x: i, y: k * i }));
  const t = randomInt(0, 2);
  const text =
    t === 0
      ? `D'après le graphique : ${minuscule(s.qLire(x))}`
      : t === 1
        ? `Lis la réponse sur le graphique. ${s.qLire(x)}`
        : `Le graphique représente ${s.y} selon ${s.x}. ${s.qLire(x)}`;
  return {
    text,
    format: "short" as const,
    expected: attendu(k * x, s.uy),
    comparator: "number_equal" as const,
    explanation: expl(
      "sur le graphique, chaque point donne une valeur de chaque grandeur.",
      `je pars de ${x} sur l'axe horizontal, je monte jusqu'au point, puis je lis l'axe vertical.`,
      `on lit ${k * x}.`,
      `la réponse est ${k * x} ${s.uy}.`,
    ),
    canvas: repereProp(s, pts, { a: k, b: 0 }, { x }),
  };
}

/** ★2 — Lire une abscisse : la lecture inverse, le trait rouge part de l'ordonnée. */
function genGraphInverse() {
  const s = randomChoice(SITUATIONS_GRAPH);
  const k = randomChoice(s.ks);
  const xm = Math.min(s.xmax, Math.floor(30 / k));
  const x = randomInt(2, xm - 1);
  const pts = Array.from({ length: xm + 1 }, (_, i) => ({ x: i, y: k * i }));
  const t = randomInt(0, 1);
  const text =
    t === 0 ? `D'après le graphique : ${minuscule(s.qInverse(k * x))}` : `Lis la réponse sur le graphique. ${s.qInverse(k * x)}`;
  return {
    text,
    format: "short" as const,
    expected: attendu(x, s.ux),
    comparator: "number_equal" as const,
    explanation: expl(
      "on peut lire un graphique dans les deux sens.",
      `je pars de ${k * x} sur l'axe vertical, je vais jusqu'au point, puis je descends lire l'axe horizontal.`,
      `on lit ${x}.`,
      `la réponse est ${x} ${s.ux}.`,
    ),
    canvas: repereProp(s, pts, { a: k, b: 0 }, { y: k * x }),
  };
}

/** ★3 — Lire le coefficient : la valeur pour UNE unité, lue sur le point d'abscisse 1. */
function genGraphCoeff() {
  const s = randomChoice(SITUATIONS_GRAPH);
  const k = randomChoice(s.ks);
  const xm = Math.min(s.xmax, Math.floor(30 / k));
  const pts = Array.from({ length: xm + 1 }, (_, i) => ({ x: i, y: k * i }));
  const t = randomInt(0, 2);
  const text =
    t === 0
      ? `Ce graphique représente ${s.y} selon ${s.x}, une situation de proportionnalité. ${s.qUnite}`
      : t === 1
        ? `Avec le graphique, trouve le coefficient de proportionnalité. ${s.qUnite}`
        : `Le graphique est une droite qui passe par l'origine. ${s.qUnite}`;
  return {
    text,
    format: "short" as const,
    expected: attendu(k, s.uy),
    comparator: "number_equal" as const,
    explanation: expl(
      "le coefficient de proportionnalité, c'est la valeur pour une unité : l'ordonnée du point d'abscisse 1.",
      "je pars de 1 sur l'axe horizontal, je monte jusqu'au point, puis je lis l'axe vertical.",
      `on lit ${k}. Contrôle : pour 2, on lit ${2 * k} = 2 × ${k}.`,
      `pour une unité : ${k} ${s.uy}. Le coefficient est ${k}.`,
    ),
    canvas: repereProp(s, pts, { a: k, b: 0 }, { x: 1, y: k }),
  };
}

/** ★3 — Vrai ou faux sur un graphique (droite par l'origine, ou non) : une seule phrase à juger. */
function genGraphVraiFaux() {
  for (let essai = 0; essai < 100; essai++) {
    const s = randomChoice(SITUATIONS_GRAPH);
    const k = randomChoice(s.ks);
    const prop = Math.random() < 0.5;
    const b = prop ? 0 : randomChoice([2, 3, 4]);
    const xm = Math.min(s.xmax, 6);
    if (k * xm + b > 30) continue;
    const pts = Array.from({ length: xm + 1 }, (_, i) => ({ x: i, y: k * i + b }));
    const affirmation = randomInt(0, 2);
    const phrase =
      affirmation === 0
        ? `${cap(s.y)} ${estProp(s.y, false)} ${aArt(s.x)}.`
        : affirmation === 1
          ? `Si ${s.x} double, ${s.y} double aussi.`
          : `Pour 0, ${s.y} vaut 0.`;
    const t = randomInt(0, 1);
    const text =
      t === 0 ? `Vrai ou faux ? D'après le graphique : « ${phrase} »` : `Observe le graphique. Cette phrase est-elle vraie : « ${phrase} » ?`;
    return {
      text,
      format: "qcm" as const,
      choices: ["vrai", "faux"],
      expected: [prop ? "vrai" : "faux"],
      comparator: "mcq_exact" as const,
      explanation: expl(
        "un graphique de proportionnalité est une droite qui passe par l'origine.",
        "je regarde le point d'abscisse 0 : est-ce (0 ; 0) ?",
        prop
          ? `pour 0, on lit 0, et la droite passe par l'origine : y = ${k} × x. Pour 1 on lit ${k}, pour 2 on lit ${2 * k} : le double.`
          : `pour 0, on lit ${b}, pas 0. Pour 1 on lit ${k + b}, pour 2 on lit ${2 * k + b} : ce n'est pas le double.`,
        prop ? "c'est vrai." : "c'est faux.",
      ),
      canvas: repereProp(s, pts, { a: k, b }),
    };
  }
  return genGraphReconnaitre();
}

/* ---------- Trouver la relation qui relie deux grandeurs (04/10/2026) ----------
 * ⭐ Demandée par Frédéric le 03/10 : « à la fin, trouver la relation qui relie
 * deux grandeurs ». C'est la dernière micro de la notion, avant le défi : on
 * écrit y = k × x, avec k lu sur une paire, un tableau ou un graphique.
 * ⛔ Mêmes règles que le graphique : x et k ENTIERS, la division tombe juste ;
 * UN seul geste par question (trouver k, OU choisir la formule) — jamais
 * « trouve la relation puis calcule y pour x = 7 ».
 * Les situations sont celles du graphique (SITUATIONS_GRAPH).
 */

/** « la masse de pommes (en kg) » ; pas d'unité redite pour un nombre d'objets. */
function grandeurEn(g: string, u: string) {
  return /^le nombre/.test(g) ? g : `${g} (en ${u})`;
}

/** « On note x la masse de pommes (en kg) et y le prix (en €). » */
function notation(s: SituationGraph) {
  return `On note x ${grandeurEn(s.x, s.ux)} et y ${grandeurEn(s.y, s.uy)}.`;
}

/** Trois abscisses entières distinctes, rangées, sans 1 (sinon k se lit d'un coup d'œil). */
function troisAbscisses(xmax: number) {
  const pool = shuffle(Array.from({ length: Math.max(3, xmax - 1) }, (_, i) => i + 2)).slice(0, 3);
  return pool.sort((a, b) => a - b);
}

/** Les formules fausses d'une table y = k × x dont la 1re colonne est (n ; m). */
function formulesFausses(k: number, n: number, m: number, X = "x", Y = "y") {
  return [`${Y} = ${X} + ${m - n}`, `${X} = ${k} × ${Y}`, `${Y} = ${k + 1} × ${X}`, `${Y} = ${X} ÷ ${k}`];
}

/**
 * Les réponses acceptées pour « y = … × x » : le nombre k seul, ou la relation
 * entière telle qu'un élève l'écrit (Frédéric, 05/10 : « y = 3x » et
 * « y = 3*x » étaient comptés faux). Les espaces sont ignorés, et « 3*x »,
 * « 3 × x » valent « 3x » pour le correcteur (lib/answerMatch.ts).
 */
function relationAcceptee(k: number, X = "x", Y = "y") {
  const formes = [`${k}${X}`, `${k}.${X}`, `${X}*${k}`, `${X}×${k}`];
  return [String(k), ...formes, ...formes.map((f) => `${Y}=${f}`)];
}

/** ★1 — Une seule paire (n ; m) : compléter y = … × x. */
function genRelationPaire() {
  const s = randomChoice(SITUATIONS_GRAPH);
  const k = randomChoice(s.ks);
  const n = randomInt(2, s.xmax);
  const m = k * n;
  const t = randomInt(0, 2);
  const donnee =
    t === 0
      ? `Pour x = ${n}, on a y = ${m}.`
      : t === 1
        ? `On sait que y = ${m} quand x = ${n}.`
        : `Un relevé donne x = ${n} et y = ${m}.`;
  return {
    text: `${notation(s)} Les deux grandeurs sont proportionnelles. ${donnee} Complète la relation : y = … × x.`,
    format: "short" as const,
    expected: relationAcceptee(k),
    comparator: "number_equal" as const,
    explanation: expl(
      "deux grandeurs proportionnelles sont reliées par une relation y = k × x, où k est le coefficient de proportionnalité.",
      "je divise y par x.",
      `${m} ÷ ${n} = ${k}.`,
      `la relation est y = ${k} × x.`,
    ),
  };
}

/** ★1 — Un tableau : choisir la bonne formule parmi quatre. */
function genRelationTableauQcm() {
  const s = randomChoice(SITUATIONS_GRAPH);
  const k = randomChoice(s.ks);
  const xs = troisAbscisses(s.xmax);
  const ys = xs.map((x) => k * x);
  const t = randomInt(0, 2);
  const question =
    t === 0
      ? "Quelle relation relie y à x ?"
      : t === 1
        ? "Quelle formule permet de calculer y à partir de x ?"
        : "Parmi ces formules, laquelle correspond au tableau ?";
  return {
    text: `${notation(s)} Voici un tableau de proportionnalité. ${question}`,
    format: "qcm" as const,
    choices: makeChoices(`y = ${k} × x`, formulesFausses(k, xs[0], ys[0])),
    expected: [`y = ${k} × x`],
    comparator: "mcq_exact" as const,
    explanation: expl(
      "dans un tableau de proportionnalité, on passe de x à y en multipliant toujours par le même nombre k : y = k × x.",
      "je divise chaque y par son x.",
      xs.map((x, i) => `${ys[i]} ÷ ${x} = ${k}`).join(" ; ") + ".",
      `on multiplie toujours par ${k} : y = ${k} × x.`,
    ),
    canvas: tableauProportionnaliteCanvas({
      rowLabels: ["x", "y"],
      values: [xs.map(String), ys.map(String)],
      missing: [],
    }),
  };
}

/** ★2 — Un tableau : trouver k soi-même (réponse courte). */
function genRelationTableauCourt() {
  const s = randomChoice(SITUATIONS_GRAPH);
  const k = randomChoice(s.ks);
  const xs = troisAbscisses(s.xmax);
  const ys = xs.map((x) => k * x);
  const t = randomInt(0, 1);
  return {
    text:
      t === 0
        ? `${notation(s)} Ce tableau est un tableau de proportionnalité. Complète la relation : y = … × x.`
        : `${notation(s)} D'après ce tableau de proportionnalité, par quel nombre multiplie-t-on x pour obtenir y ?`,
    format: "short" as const,
    expected: relationAcceptee(k),
    comparator: "number_equal" as const,
    explanation: expl(
      "deux grandeurs proportionnelles sont reliées par y = k × x.",
      "je divise un y par son x, puis je vérifie sur une autre colonne.",
      `${ys[0]} ÷ ${xs[0]} = ${k} ; contrôle : ${ys[2]} ÷ ${xs[2]} = ${k}.`,
      `y = ${k} × x.`,
    ),
    canvas: tableauProportionnaliteCanvas({
      rowLabels: ["x", "y"],
      values: [xs.map(String), ys.map(String)],
      missing: [],
    }),
  };
}

/** ★2 — Un graphique (droite par l'origine) : choisir la bonne formule. */
function genRelationGraphique() {
  const s = randomChoice(SITUATIONS_GRAPH);
  const k = randomChoice(s.ks);
  const xm = Math.min(s.xmax, Math.floor(30 / k));
  const pts = Array.from({ length: xm + 1 }, (_, i) => ({ x: i, y: k * i }));
  const t = randomInt(0, 1);
  return {
    text:
      t === 0
        ? `${notation(s)} Le graphique montre une situation de proportionnalité. Quelle relation relie y à x ?`
        : `${notation(s)} Les points sont alignés avec l'origine. Quelle formule donne y en fonction de x ?`,
    format: "qcm" as const,
    choices: makeChoices(`y = ${k} × x`, [`y = x + ${k}`, `x = ${k} × y`, `y = ${k + 1} × x`]),
    expected: [`y = ${k} × x`],
    comparator: "mcq_exact" as const,
    explanation: expl(
      "une droite qui passe par l'origine représente une relation y = k × x ; k est la valeur de y pour x = 1.",
      "je pars de 1 sur l'axe horizontal, je monte jusqu'au point, je lis l'axe vertical.",
      `pour x = 1, on lit y = ${k}. Contrôle : pour x = 2, on lit ${2 * k} = ${k} × 2.`,
      `y = ${k} × x.`,
    ),
    canvas: repereProp(s, pts, { a: k, b: 0 }),
  };
}

/**
 * ★3 — Le piège de la première colonne : un tableau y = k × x, ou un tableau
 * y = x + d qui commence par la MÊME colonne. Une seule tâche, choisir la
 * formule ; la difficulté est de vérifier TOUTES les colonnes.
 */
function genRelationPiege() {
  // ⛔ Frédéric, 04/10 : PAS de contexte ici. Un tableau « vélo : 10, 11, 12 kcal
  // en 2, 3, 4 min » n'est pas plausible. Et on l'enlève dans les DEUX cas :
  // sans contexte seulement quand c'est faux, l'absence trahirait la réponse.
  const k = randomChoice([2, 3, 4, 5]);
  const prop = Math.random() < 0.5;
  const xs = troisAbscisses(8);
  const d = (k - 1) * xs[0];
  const ys = xs.map((x) => (prop ? k * x : x + d));
  // Sans contexte, ce sont les LETTRES qui varient (sinon la phrase revient).
  const [X, Y] = randomChoice([["x", "y"], ["a", "b"], ["n", "p"], ["t", "d"]] as const);
  const fois = `${Y} = ${k} × ${X}`;
  const plus = `${Y} = ${X} + ${d}`;
  const juste = prop ? fois : plus;
  const autre = prop ? plus : fois;
  const intro = randomChoice([
    `Voici un tableau de valeurs de deux grandeurs ${X} et ${Y}.`,
    `Ce tableau donne des valeurs de ${X} et de ${Y}.`,
    `On a relevé ces valeurs de ${X} et de ${Y}.`,
    "Observe ce tableau de valeurs.",
  ]);
  const question = randomChoice([
    `Quelle relation relie ${Y} à ${X} ? Vérifie toutes les colonnes.`,
    `Quelle formule permet de calculer ${Y} à partir de ${X} ?`,
    `Attention, ce n'est peut-être pas un tableau de proportionnalité. Quelle formule donne ${Y} ?`,
    "Lucas a trouvé une formule avec la première colonne seulement. Quelle est la formule qui marche pour tout le tableau ?",
    "Quelle formule est vraie pour les trois colonnes ?",
    `Par quelle formule passe-t-on de ${X} à ${Y} ?`,
  ]);
  return {
    text: `${intro} ${question}`,
    format: "qcm" as const,
    choices: makeChoices(juste, [autre, `${X} = ${k} × ${Y}`, `${Y} = ${k + 1} × ${X}`]),
    expected: [juste],
    comparator: "mcq_exact" as const,
    explanation: expl(
      "une relation doit marcher pour CHAQUE colonne, pas seulement pour la première.",
      `la 1re colonne (${xs[0]} ; ${ys[0]}) marche avec ${fois} ET avec ${plus} : je teste la dernière colonne.`,
      `pour ${X} = ${xs[2]} : ${k} × ${xs[2]} = ${k * xs[2]} et ${xs[2]} + ${d} = ${xs[2] + d} ; le tableau donne ${ys[2]}.`,
      prop
        ? `${fois} : les grandeurs sont proportionnelles.`
        : `${plus} : on AJOUTE ${d}, les grandeurs ne sont pas proportionnelles.`,
    ),
    canvas: tableauProportionnaliteCanvas({
      rowLabels: [X, Y],
      values: [xs.map(String), ys.map(String)],
      missing: [],
    }),
  };
}

/* =========================================================
   ★1-★2 : DES QUESTIONS SIMPLES, SANS HISTOIRE — 03/11/2026
   ---------------------------------------------------------
   ⛔ Frédéric (03/11, en testant ses élèves) : « d'abord des questions
   simples, le contexte est réservé aux trois étoiles ». Aux étoiles 1 et 2,
   plus de pommes, de cycliste ni de recette : un tableau de nombres, une
   paire x → y, un graphique « y selon x », un pourcentage d'un nombre (ou
   d'une longueur, d'une masse…). Les situations restent à partir de ★3
   (mêmes générateurs qu'avant, appelés par les gabarits ★3 et plus).
   Variété (scripts/mesurer-squelettes-coach.ts) : ce sont les LETTRES des
   grandeurs (x/y, a/b, n/p…), les UNITÉS et les TOURNURES qui changent.
   ⚠️ Les générateurs « avec contexte » sont aussi importés par la 3e
   (proportionnalite-renfort.ts) et la seconde : on ne les touche pas, on
   écrit ici des versions simples à part.
   ⚠️ Les correcteurs relisent le TABLEAU (canvas) ou les égalités
   « x = 4 », « y = 12 » du texte : garder cette écriture.
   ========================================================= */

const LETTRES: Array<[string, string]> = [
  ["x", "y"],
  ["a", "b"],
  ["n", "p"],
  ["u", "v"],
  ["t", "d"],
  ["A", "B"],
  ["r", "s"],
];

/**
 * ⭐ 03/11/2026 — LONGUEUR (REGLES-6E.md, visée aussi en 4e) : ★1 en 12 mots
 * au plus, ★2 en 15 mots au plus. On écrit plusieurs tournures et on ne tire
 * que celles qui tiennent, une fois les nombres posés.
 */
const nbMots = (t: string) => t.trim().split(/\s+/).length;
const MOTS_MAX = { 1: 12, 2: 15 } as const;
function courte(cands: string[], niveau: 1 | 2) {
  const ok = cands.filter((c) => nbMots(c) <= MOTS_MAX[niveau]);
  return randomChoice(ok.length ? ok : cands);
}

/** ★1-★2 — Reconnaître un tableau de proportionnalité (oui / non), sans histoire. */
export function genReconnaitreSimple(niveau: 1 | 2) {
  const [X, Y] = randomChoice(LETTRES);
  const k = randomChoice(niveau === 1 ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9]);
  const prop = Math.random() < 0.5;
  let ns: number[];
  if (niveau === 1) {
    const n1 = randomInt(1, 6);
    ns = [n1, n1 * randomChoice([2, 3])];
  } else {
    ns = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 12])
      .slice(0, randomChoice([2, 3]))
      .sort((a, b) => a - b);
  }
  const ms = ns.map((n) => n * k);
  if (!prop) {
    // on fausse une valeur (pas la première) d'un petit écart
    const i = randomInt(1, ns.length - 1);
    ms[i] += randomChoice([1, 2, 3]) * (Math.random() < 0.5 && ms[i] > 6 ? -1 : 1);
  }
  const text = courte(
    [
      "Ce tableau est-il un tableau de proportionnalité ?",
      `Ce tableau de ${X} et ${Y} est-il proportionnel ?`,
      `La grandeur ${Y} est-elle proportionnelle à ${X} ?`,
      `Multiplie-t-on toujours ${X} par le même nombre pour obtenir ${Y} ?`,
      `Calcule ${Y} ÷ ${X} pour chaque colonne. Est-ce proportionnel ?`,
      `Observe ce tableau. La grandeur ${Y} est-elle proportionnelle à ${X} ?`,
      `Ce tableau donne ${Y} selon ${X}. Est-ce proportionnel ?`,
    ],
    niveau,
  );
  const calculs = ns.map((n, i) => rapportTexte(ms[i], n)).join(" ; ");
  return {
    text,
    format: "qcm" as const,
    choices: ["oui", "non"],
    expected: [prop ? "oui" : "non"],
    comparator: "mcq_exact" as const,
    explanation: expl(
      DEF_PROP,
      `on calcule ${Y} ÷ ${X} pour chaque colonne.`,
      `${calculs}.`,
      prop
        ? `le quotient vaut toujours ${k} : c’est un tableau de proportionnalité.`
        : "les quotients ne sont pas tous égaux : ce n’est pas un tableau de proportionnalité.",
    ),
    canvas: tableauProportionnaliteCanvas({
      rowLabels: [X, Y],
      values: [ns.map(String), ms.map(String)],
      missing: [],
    }),
  };
}

/** Une paire de valeurs de x et un coefficient, sans histoire. */
function paireSimple(niveau: 1 | 2) {
  const k = randomChoice(niveau === 1 ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
  let n1: number;
  let n2: number;
  if (niveau === 1) {
    n1 = randomInt(1, 6);
    n2 = n1 * randomChoice([2, 3]);
  } else {
    n1 = randomInt(2, 12);
    do {
      n2 = randomInt(2, 15);
    } while (n2 === n1);
  }
  return { k, n1, n2, m1: n1 * k, m2: n2 * k };
}

/** ★1-★2 — Compléter un tableau de proportionnalité de nombres. */
export function genTableauSimple(niveau: 1 | 2) {
  const [X, Y] = randomChoice(LETTRES);
  const { k, n1, n2, m1, m2 } = paireSimple(niveau);
  // ★1 : la case vide est toujours en bas ; ★2 : une fois sur deux en haut.
  const enHaut = niveau === 2 && Math.random() < 0.5;
  const Z = enHaut ? X : Y;
  const text = courte(
    [
      `Complète ce tableau de proportionnalité : quelle valeur de ${Z} manque ?`,
      `Tableau de ${X} et ${Y} proportionnel : que vaut la case vide ?`,
      `La grandeur ${Y} est proportionnelle à ${X}. Calcule la case vide.`,
      `Ici ${X} = ${n1} donne ${Y} = ${m1}. Calcule la case vide.`,
      `Trouve le nombre caché par « ? » sur la ligne ${Z}.`,
      `Même coefficient de ${X} à ${Y} : calcule la case vide.`,
      `Calcule la case vide des lignes ${X} et ${Y}.`,
      `Quel nombre remplace « ? » sur la ligne ${Z} ?`,
    ],
    niveau,
  );
  const rep = enHaut ? n2 : m2;
  const caseVide = enHaut ? { row: 0, col: 1 } : { row: 1, col: 1 };
  return {
    text,
    format: "short" as const,
    expected: attendu(rep),
    comparator: "number_equal" as const,
    explanation: expl(
      `dans un tableau de proportionnalité, on passe de ${X} à ${Y} en multipliant toujours par le même coefficient.`,
      `coefficient = ${m1} ÷ ${n1} = ${k}.`,
      enHaut ? `on remonte en divisant : ${m2} ÷ ${k} = ${n2}.` : `${n2} × ${k} = ${m2}.`,
      `la valeur manquante est ${rep}.`,
    ),
    canvas: tableauProportionnaliteCanvas({
      rowLabels: [X, Y],
      values: enHaut
        ? [
            [String(n1), "?"],
            [String(m1), String(m2)],
          ]
        : [
            [String(n1), String(n2)],
            [String(m1), "?"],
          ],
      missing: [caseVide],
      highlightedCells: [caseVide],
    }),
  };
}

/** ★1-★2 — Le coefficient de proportionnalité d'une paire (★1) ou d'un tableau (★2). */
export function genCoeffSimple(niveau: 1 | 2) {
  const [X, Y] = randomChoice(LETTRES);
  const { k, n1: n, n2, m1: m, m2 } = paireSimple(niveau);
  const enTexte = [
    `Ici ${X} = ${n} donne ${Y} = ${m}. Quel est le coefficient ?`,
    `${X} = ${n} et ${Y} = ${m}. Par quel nombre multiplie-t-on ${X} ?`,
    `Pour ${X} = ${n}, ${Y} = ${m}. Trouve le coefficient de proportionnalité.`,
    `${X} = ${n} correspond à ${Y} = ${m}. Calcule ${Y} ÷ ${X}.`,
    `Calcule le coefficient : ${X} = ${n} donne ${Y} = ${m}.`,
    `${Y} = ${m} quand ${X} = ${n}. Quel est le coefficient ?`,
    `Coefficient de proportionnalité : ${X} = ${n} donne ${Y} = ${m}. Lequel ?`,
    `On passe de ${X} = ${n} à ${Y} = ${m}. Par quel nombre multiplie-t-on ?`,
    `Si ${X} = ${n}, ${Y} = ${m}. Complète : ${Y} = … × ${X}.`,
    `${X} = ${n}, ${Y} = ${m}. Quel est le coefficient de proportionnalité ?`,
    `Proportionnalité : ${X} = ${n} donne ${Y} = ${m}. Coefficient ?`,
    `Par quel nombre passer de ${X} = ${n} à ${Y} = ${m} ?`,
    `${X} = ${n} donne ${Y} = ${m}. Combien vaut ${Y} ÷ ${X} ?`,
    `Quel coefficient transforme ${X} = ${n} en ${Y} = ${m} ?`,
    `Avec ${X} = ${n} et ${Y} = ${m}, trouve le coefficient.`,
    `Si ${X} = ${n}, ${Y} = ${m} : quel est le coefficient ?`,
  ];
  const enTableau = [
    `Par quel nombre multiplie-t-on ${X} pour obtenir ${Y} ?`,
    `Quel est le coefficient de ce tableau, de ${X} vers ${Y} ?`,
    `Trouve le coefficient qui fait passer de ${X} à ${Y}.`,
  ];
  const tableau = niveau === 2 && Math.random() < 0.4;
  return {
    text: courte(tableau ? enTableau : enTexte, niveau),
    format: "short" as const,
    expected: attendu(k),
    comparator: "number_equal" as const,
    explanation: expl(
      DEF_PROP,
      `le coefficient s’obtient en divisant ${Y} par ${X}.`,
      `${m} ÷ ${n} = ${k}.`,
      `le coefficient de proportionnalité est ${k} : ${Y} = ${k} × ${X}.`,
    ),
    ...(tableau
      ? {
          canvas: tableauProportionnaliteCanvas({
            rowLabels: [X, Y],
            values: [
              [String(n), String(n2)],
              [String(m), String(m2)],
            ],
            missing: [],
          }),
        }
      : {}),
  };
}

/** ★2 — Quatrième proportionnelle, sans histoire (dans les deux sens, ou en tableau). */
export function genQuatriemeSimple() {
  const [X, Y] = randomChoice(LETTRES);
  const { k, n1, n2, m1, m2 } = paireSimple(2);
  const t = randomInt(0, 6);
  const inverse = t === 3 || t === 4;
  let text: string;
  let canvas: TableauProportionnaliteCanvasData | undefined;
  if (t === 0) text = `Pour ${X} = ${n1}, ${Y} = ${m1}. Que vaut ${Y} pour ${X} = ${n2} ?`;
  else if (t === 1) text = `${X} = ${n1} donne ${Y} = ${m1}. Calcule ${Y} quand ${X} = ${n2}.`;
  else if (t === 2) text = `Quatrième proportionnelle : ${X} = ${n1} donne ${Y} = ${m1}. Et ${X} = ${n2} ?`;
  else if (t === 3)
    text = `Pour ${X} = ${n1}, ${Y} = ${m1}. Pour quel ${X} a-t-on ${Y} = ${m2} ?`;
  else if (t === 4) text = `${X} = ${n1} donne ${Y} = ${m1}. Trouve ${X} quand ${Y} = ${m2}.`;
  else {
    text =
      t === 5
        ? `Complète ce tableau de proportionnalité de ${X} et ${Y}.`
        : `Produit en croix : quel nombre remplace « ? » sur la ligne ${Y} ?`;
    canvas = tableauProportionnaliteCanvas({
      rowLabels: [X, Y],
      values: [
        [String(n1), String(n2)],
        [String(m1), "?"],
      ],
      missing: [{ row: 1, col: 1 }],
      highlightedCells: [{ row: 1, col: 1 }],
    });
  }
  const rep = inverse ? n2 : m2;
  return {
    text,
    format: "short" as const,
    expected: attendu(rep),
    comparator: "number_equal" as const,
    explanation: inverse
      ? expl(DEF_PROP, `coefficient = ${m1} ÷ ${n1} = ${k} : ${Y} = ${k} × ${X}.`, `${m2} ÷ ${k} = ${n2}.`, `${X} = ${n2}.`)
      : expl(
          DEF_PROP,
          `coefficient = ${m1} ÷ ${n1} = ${k} (ou produit en croix : ${m1} × ${n2} ÷ ${n1}).`,
          `${n2} × ${k} = ${m2}.`,
          `la valeur cherchée est ${m2}.`,
        ),
    ...(canvas ? { canvas } : {}),
  };
}

/** Le repère « y selon x », sans unité ni histoire. */
function situationGraphSimple(X: string, Y: string): SituationGraph {
  return {
    titre: `${Y} selon ${X}`,
    x: X,
    y: Y,
    ux: "",
    uy: "",
    ks: [2, 3, 4, 5],
    xmax: 8,
    qLire: () => "",
    qInverse: () => "",
    qUnite: "",
  };
}

/** ★1 — Reconnaître la proportionnalité sur un graphique « y selon x ». */
function genGraphReconnaitreSimple() {
  for (let essai = 0; essai < 200; essai++) {
    const [X, Y] = randomChoice(LETTRES);
    const s = situationGraphSimple(X, Y);
    const k = randomChoice(s.ks);
    const forme = randomChoice(["prop", "prop", "affine", "courbe"] as const);
    const b = randomChoice([2, 3, 4]);
    const n = 5;
    let pts: { x: number; y: number }[];
    if (forme === "prop") pts = Array.from({ length: n + 1 }, (_, x) => ({ x, y: k * x }));
    else if (forme === "affine") pts = Array.from({ length: n }, (_, x) => ({ x, y: k * x + b }));
    else pts = [0, 1, 2, 3, 4].map((x) => ({ x, y: (k * x * (x + 1)) / 2 }));
    if (Math.max(...pts.map((p) => p.y)) > 30) continue;
    const text = randomChoice([
      `Ce graphique représente ${Y} selon ${X}. Est-ce proportionnel ?`,
      `Observe le graphique. La grandeur ${Y} est-elle proportionnelle à ${X} ?`,
      `Les points (${X} ; ${Y}) traduisent-ils une proportionnalité ?`,
      `Peut-on dire, avec ce graphique, que ${Y} est proportionnel à ${X} ?`,
      `Ces points traduisent-ils une situation de proportionnalité entre ${X} et ${Y} ?`,
      `D’après le graphique, les grandeurs ${X} et ${Y} sont-elles proportionnelles ?`,
    ]);
    return {
      text,
      format: "qcm" as const,
      choices: shuffle(Object.values(RAISONS_GRAPH)),
      expected: [RAISONS_GRAPH[forme]],
      comparator: "mcq_exact" as const,
      explanation: expl(
        "deux grandeurs sont proportionnelles quand leurs points sont ALIGNÉS AVEC L'ORIGINE du repère.",
        "je regarde deux choses : les points sont-ils sur une même droite ? Cette droite passe-t-elle par le point (0 ; 0) ?",
        forme === "prop"
          ? `les points sont alignés et la droite passe par l'origine : ${Y} vaut toujours ${k} fois ${X}.`
          : forme === "affine"
            ? `les points sont alignés, mais pour ${X} = 0 on lit ${b}, pas 0 : la droite ne passe pas par l'origine.`
            : "les points ne sont pas sur une même droite : les écarts entre deux points voisins grandissent.",
        forme === "prop" ? "c'est une situation de proportionnalité." : "ce n'est pas une situation de proportionnalité.",
      ),
      canvas: repereProp(s, pts),
    };
  }
  return genGraphReconnaitre();
}

/** ★2 — Lire une valeur de y (sens = "x") ou de x (sens = "y") sur un graphique « y selon x ». */
function genGraphLireSimple(sens: "x" | "y") {
  const [X, Y] = randomChoice(LETTRES);
  const s = situationGraphSimple(X, Y);
  const k = randomChoice(s.ks);
  const xm = Math.min(s.xmax, Math.floor(30 / k));
  const x = randomInt(2, xm - 1);
  const y = k * x;
  const pts = Array.from({ length: xm + 1 }, (_, i) => ({ x: i, y: k * i }));
  const text =
    sens === "x"
      ? randomChoice([
          `D’après le graphique, que vaut ${Y} pour ${X} = ${x} ?`,
          `Lis sur le graphique la valeur de ${Y} quand ${X} = ${x}.`,
          `Le graphique donne ${Y} selon ${X}. Combien vaut ${Y} si ${X} = ${x} ?`,
          `Sur le graphique, pars de ${X} = ${x} : quelle valeur de ${Y} lis-tu ?`,
          `Grâce au trait rouge, lis ${Y} pour ${X} = ${x}.`,
          `Sur ce graphique, quelle est l’ordonnée du point d’abscisse ${x} ?`,
        ])
      : randomChoice([
          `D’après le graphique, pour quelle valeur de ${X} a-t-on ${Y} = ${y} ?`,
          `Lis sur le graphique la valeur de ${X} qui donne ${Y} = ${y}.`,
          `Le graphique donne ${Y} selon ${X}. Que vaut ${X} quand ${Y} = ${y} ?`,
          `Sur le graphique, pars de ${Y} = ${y} : quelle valeur de ${X} lis-tu ?`,
          `Grâce au trait rouge, trouve ${X} pour ${Y} = ${y}.`,
          `Sur ce graphique, quelle est l’abscisse du point d’ordonnée ${y} ?`,
        ]);
  return {
    text,
    format: "short" as const,
    expected: attendu(sens === "x" ? y : x),
    comparator: "number_equal" as const,
    explanation:
      sens === "x"
        ? expl(
            "sur le graphique, chaque point donne une valeur de chaque grandeur.",
            `je pars de ${x} sur l'axe horizontal, je monte jusqu'au point, puis je lis l'axe vertical.`,
            `on lit ${y}.`,
            `pour ${X} = ${x}, ${Y} = ${y}.`,
          )
        : expl(
            "on peut lire un graphique dans les deux sens.",
            `je pars de ${y} sur l'axe vertical, je vais jusqu'au point, puis je descends lire l'axe horizontal.`,
            `on lit ${x}.`,
            `pour ${Y} = ${y}, ${X} = ${x}.`,
          ),
    canvas: repereProp(s, pts, { a: k, b: 0 }, sens === "x" ? { x } : { y }),
  };
}

/** ★1 — Une paire (n ; m) : compléter Y = … × X, sans histoire. */
function genRelationPaireSimple() {
  const [X, Y] = randomChoice(LETTRES);
  const k = randomChoice([2, 3, 4, 5, 6, 10]);
  const n = randomInt(2, 9);
  const m = k * n;
  // ⚠️ Les « = », « … » et « × » comptent pour des mots : on va à l'essentiel.
  const text = courte(
    [
      `${X} = ${n}, ${Y} = ${m}. Complète ${Y} = … × ${X}.`,
      `${Y} = ${m} quand ${X} = ${n}. Complète ${Y} = … × ${X}.`,
      `Proportionnalité : ${X} = ${n}, ${Y} = ${m}. Complète ${Y} = … × ${X}.`,
      `${X} = ${n} et ${Y} = ${m} : complète ${Y} = … × ${X}.`,
      `Pour ${X} = ${n}, ${Y} = ${m}. Écris ${Y} = … × ${X}.`,
      `${X} = ${n}, ${Y} = ${m}. Écris ${Y} = … × ${X}.`,
      `${X} = ${n}, ${Y} = ${m}. ${Y} = … × ${X} ?`,
      `${X} = ${n}, ${Y} = ${m}. Relation : ${Y} = … × ${X}.`,
      `${X} = ${n}, ${Y} = ${m}. Donc ${Y} = … × ${X}.`,
      `${X} = ${n}, ${Y} = ${m}. Formule : ${Y} = … × ${X}.`,
    ],
    1,
  );
  return {
    text,
    format: "short" as const,
    expected: relationAcceptee(k, X, Y),
    comparator: "number_equal" as const,
    explanation: expl(
      `deux grandeurs proportionnelles sont reliées par une relation ${Y} = k × ${X}, où k est le coefficient de proportionnalité.`,
      `je divise ${Y} par ${X}.`,
      `${m} ÷ ${n} = ${k}.`,
      `la relation est ${Y} = ${k} × ${X}.`,
    ),
  };
}

/** ★1 — Un tableau de nombres : choisir la bonne formule parmi quatre. */
function genRelationTableauQcmSimple() {
  const [X, Y] = randomChoice(LETTRES);
  const k = randomChoice([2, 3, 4, 5]);
  const xs = troisAbscisses(8);
  const ys = xs.map((x) => k * x);
  const text = courte(
    ["Tableau de proportionnalité.", "Voici un tableau.", `Tableau de ${X} et ${Y}.`, "Ce tableau est proportionnel.", "Observe le tableau."].flatMap((intro) =>
      [
        `Quelle relation relie ${Y} à ${X} ?`,
        `Quelle formule donne ${Y} à partir de ${X} ?`,
        "Quelle formule correspond au tableau ?",
        `Quelle formule calcule ${Y} ?`,
      ].map((q) => `${intro} ${q}`),
    ),
    1,
  );
  const juste = `${Y} = ${k} × ${X}`;
  return {
    text,
    format: "qcm" as const,
    choices: makeChoices(juste, formulesFausses(k, xs[0], ys[0], X, Y)),
    expected: [juste],
    comparator: "mcq_exact" as const,
    explanation: expl(
      `dans un tableau de proportionnalité, on passe de ${X} à ${Y} en multipliant toujours par le même nombre k : ${Y} = k × ${X}.`,
      `je divise chaque ${Y} par son ${X}.`,
      xs.map((x, i) => `${ys[i]} ÷ ${x} = ${k}`).join(" ; ") + ".",
      `on multiplie toujours par ${k} : ${juste}.`,
    ),
    canvas: tableauProportionnaliteCanvas({
      rowLabels: [X, Y],
      values: [xs.map(String), ys.map(String)],
      missing: [],
    }),
  };
}

/** ★2 — Un tableau de nombres : trouver k soi-même (réponse courte). */
function genRelationTableauCourtSimple() {
  const [X, Y] = randomChoice(LETTRES);
  const k = randomChoice([2, 3, 4, 5, 6, 7]);
  const xs = troisAbscisses(8);
  const ys = xs.map((x) => k * x);
  const text = courte([
    `Ce tableau est un tableau de proportionnalité. Complète la relation : ${Y} = … × ${X}.`,
    `D’après ce tableau de proportionnalité, par quel nombre multiplie-t-on ${X} pour obtenir ${Y} ?`,
    `Dans ce tableau, ${Y} est proportionnel à ${X}. Quel nombre manque dans ${Y} = … × ${X} ?`,
    `Trouve le coefficient k tel que ${Y} = k × ${X} dans ce tableau.`,
  ], 2);
  return {
    text,
    format: "short" as const,
    expected: relationAcceptee(k, X, Y),
    comparator: "number_equal" as const,
    explanation: expl(
      `deux grandeurs proportionnelles sont reliées par ${Y} = k × ${X}.`,
      `je divise un ${Y} par son ${X}, puis je vérifie sur une autre colonne.`,
      `${ys[0]} ÷ ${xs[0]} = ${k} ; contrôle : ${ys[2]} ÷ ${xs[2]} = ${k}.`,
      `${Y} = ${k} × ${X}.`,
    ),
    canvas: tableauProportionnaliteCanvas({
      rowLabels: [X, Y],
      values: [xs.map(String), ys.map(String)],
      missing: [],
    }),
  };
}

/** ★2 — Un graphique « y selon x » (droite par l'origine) : choisir la bonne formule. */
function genRelationGraphiqueSimple() {
  const [X, Y] = randomChoice(LETTRES);
  const s = situationGraphSimple(X, Y);
  const k = randomChoice(s.ks);
  const xm = Math.min(s.xmax, Math.floor(30 / k));
  const pts = Array.from({ length: xm + 1 }, (_, i) => ({ x: i, y: k * i }));
  const juste = `${Y} = ${k} × ${X}`;
  const text = courte([
    `Le graphique montre une situation de proportionnalité. Quelle relation relie ${Y} à ${X} ?`,
    `Les points sont alignés avec l'origine. Quelle formule donne ${Y} en fonction de ${X} ?`,
    `Ce graphique donne ${Y} selon ${X}. Quelle relation les relie ?`,
    `Lis la valeur de ${Y} pour ${X} = 1 sur le graphique, puis choisis la bonne formule.`,
  ], 2);
  return {
    text,
    format: "qcm" as const,
    choices: makeChoices(juste, [`${Y} = ${X} + ${k}`, `${X} = ${k} × ${Y}`, `${Y} = ${k + 1} × ${X}`]),
    expected: [juste],
    comparator: "mcq_exact" as const,
    explanation: expl(
      `une droite qui passe par l'origine représente une relation ${Y} = k × ${X} ; k est la valeur de ${Y} pour ${X} = 1.`,
      "je pars de 1 sur l'axe horizontal, je monte jusqu'au point, je lis l'axe vertical.",
      `pour ${X} = 1, on lit ${Y} = ${k}. Contrôle : pour ${X} = 2, on lit ${2 * k} = ${k} × 2.`,
      `${juste}.`,
    ),
    canvas: repereProp(s, pts, { a: k, b: 0 }),
  };
}

/** Un nombre seul, ou une mesure sans histoire (« 80 cm », « 300 g »). */
const UNITES_SIMPLES = ["", "", "", "cm", "m", "km", "g", "kg", "L", "min", "m²"];
const avecUnite = (v: number, u: string) => (u ? `${v} ${u}` : `${v}`);

/** ★1-★2 — Pourcentages sans histoire : p % de N, avec l'aide, quel pourcentage, quelle fraction. */
export function genPourcentageSimple(types: Array<"partie" | "aide" | "taux" | "fraction">, taux: number[], niveau: 1 | 2 = 2) {
  const type = randomChoice(types);
  const tauxUtiles = type === "aide" || type === "fraction" ? taux.filter((p) => FRACTIONS_POURCENT[p]) : taux;
  const ps = tauxUtiles.length ? tauxUtiles : [10, 25, 50];
  let p = 10;
  let N = 80;
  for (let essai = 0; essai < 300; essai++) {
    p = randomChoice(ps);
    N = randomChoice([20, 40, 60, 80, 100, 120, 160, 200, 240, 300, 400, 500, 600, 800]);
    if ((N * p) % 100 === 0) break;
  }
  const x = (N * p) / 100;
  const u = randomChoice(UNITES_SIMPLES);
  const Nd = avecUnite(N, u);
  const xd = avecUnite(x, u);
  const defPct = "un pourcentage est une proportion rapportée à 100 : p % d’une quantité N, c’est N × p ÷ 100.";
  if (type === "fraction") {
    const correct = FRACTIONS_POURCENT[p];
    const autres = Object.values(FRACTIONS_POURCENT).filter((f) => f !== correct);
    return {
      text: courte([
        `Quelle fraction est égale à ${p} % ?`,
        `Écris ${p} % en fraction simplifiée.`,
        `Quelle fraction simplifiée vaut ${p} % ?`,
        `Convertis ${p} % en fraction.`,
        `${p} % = ${p}/100 = ? Simplifie.`,
        `${p} %, c’est quelle fraction ?`,
        `Écris ${p} % sous la forme d’une fraction simplifiée.`,
        `Prendre ${p} % d’un nombre, c’est en prendre quelle fraction ?`,
        ...[
          ["d’une longueur", "cette longueur"],
          ["d’une masse", "cette masse"],
          ["d’un nombre", "ce nombre"],
          ["d’une quantité", "cette quantité"],
          ["d’une aire", "cette aire"],
          ["d’une durée", "cette durée"],
        ].flatMap(([de, ce]) => [
          `${p} % ${de}, c’est quelle fraction de ${ce} ?`,
          `Prendre ${p} % ${de}, c’est prendre quelle fraction de ${ce} ?`,
          `${p} % ${de}, c’est quelle fraction ?`,
        ]),
        `À quelle fraction correspond ${p} % ?`,
        `${p} % = ${p}/100. Quelle est la fraction simplifiée ?`,
        `Parmi ces fractions, laquelle vaut ${p} % ?`,
      ], niveau),
      format: "qcm" as const,
      choices: makeChoices(correct, [`1/${p}`, ...shuffle(autres).slice(0, 3)]),
      expected: [correct],
      comparator: "mcq_exact" as const,
      explanation: expl(defPct, `${p} % = ${p}/100, que l’on simplifie.`, `${p}/100 = ${correct}.`, `${p} %, c’est ${correct}.`),
    };
  }
  if (type === "taux") {
    return {
      text: courte([
        `Quel pourcentage de ${Nd} représente ${xd} ?`,
        `Sur ${Nd}, que représente ${xd} en pourcentage ?`,
        `Sur un total de ${Nd}, ${xd} représentent quel pourcentage ?`,
        `Dans ${Nd}, la part ${xd} fait combien de pour cent ?`,
      ], niveau),
      format: "short" as const,
      expected: attendu(p, "%"),
      comparator: "number_equal" as const,
      explanation: expl(defPct, "pourcentage = partie ÷ total × 100.", `${x} ÷ ${N} × 100 = ${p}.`, `cela représente ${p} %.`),
    };
  }
  const text =
    type === "aide"
      ? courte([
          `Sachant que ${p} % = ${FRACTIONS_POURCENT[p]}, calcule ${p} % de ${Nd}.`,
          `Sachant que ${p} % = ${FRACTIONS_POURCENT[p]}, que vaut ${p} % de ${Nd} ?`,
          `Sachant que ${p} % = ${FRACTIONS_POURCENT[p]}, complète : ${p} % de ${Nd} = …`,
        ], niveau)
      : courte([
          `Calcule ${p} % de ${Nd}.`,
          `Combien vaut ${p} % de ${Nd} ?`,
          `Que vaut ${p} % de ${Nd} ?`,
          `Complète : ${p} % de ${Nd} = …`,
          `Prends ${p} % de ${Nd} : combien obtiens-tu ?`,
          `Quel résultat donne ${p} % de ${Nd} ?`,
        ], niveau);
  return {
    text,
    format: "short" as const,
    expected: attendu(x, u),
    comparator: "number_equal" as const,
    explanation: expl(defPct, `${p} % de ${N} = ${N} × ${p} ÷ 100.`, `${N} × ${p} ÷ 100 = ${x}.`, `${p} % de ${Nd} = ${xd}.`),
  };
}

/** ★1-★2 — Calcul mental d'un pourcentage d'un nombre ou d'une mesure, sans histoire. */
export function genMentalSimple(taux: MentalP[]) {
  const p = randomChoice(taux);
  const N = randomChoice(p === 5 ? [20, 40, 60, 80, 120, 140, 160, 180, 240, 300] : [30, 40, 50, 60, 70, 80, 90, 120, 150, 250, 300, 450]);
  const x = (N * p) / 100;
  const u = randomChoice(UNITES_SIMPLES);
  const Nd = avecUnite(N, u);
  const text = randomChoice([
    `Calcule de tête ${p} % de ${Nd}.`,
    `Combien vaut ${p} % de ${Nd} ? Réponds sans poser d’opération.`,
    `Sans calculatrice, donne ${p} % de ${Nd}.`,
    `Complète de tête : ${p} % de ${Nd} = …`,
    `Trouve mentalement ${p} % de ${Nd}.`,
    `Quel est ${p} % de ${Nd} ? Calcule-le de tête.`,
    `En partant de 10 %, calcule mentalement ${p} % de ${Nd}.`,
    `Calcul mental : que vaut ${p} % de ${Nd} ?`,
  ]);
  const c = cheminMental(p, N);
  return {
    text,
    format: "short" as const,
    expected: attendu(x, u),
    comparator: "number_equal" as const,
    explanation: expl(DEF_MENTAL, c.methode, c.calcul, `${p} % de ${Nd} = ${avecUnite(x, u)}.`),
  };
}

/** Des grandeurs sans histoire, pour les évolutions. */
const OBJETS_EVOL = ["un nombre", "une quantité", "une longueur", "une masse", "un volume", "une aire", "une durée", "une distance"];

/** ★2 — Coefficient multiplicateur d'une hausse ou d'une baisse (QCM), sans histoire. */
export function genCoeffMultSimple(taux: number[]) {
  const p = randomChoice(taux);
  const hausse = Math.random() < 0.5;
  const w = mots(hausse);
  const c = (hausse ? 100 + p : 100 - p) / 100;
  const objet = randomChoice(OBJETS_EVOL);
  const fem = objet.startsWith("une ");
  const text = randomChoice([
    `Une ${w.nomEvol} de ${p} % d’${objet} : par quel nombre multiplie-t-on ?`,
    `Pour ${hausse ? "augmenter" : "diminuer"} de ${p} % ${objet}, par quel nombre faut-il ${fem ? "la" : "le"} multiplier ?`,
    `Quel est le coefficient multiplicateur d’une ${w.nomEvol} de ${p} % ?`,
    `${cap(objet)} ${w.verbe} de ${p} %. Par quel nombre multiplie-t-on sa valeur de départ ?`,
    `Une ${w.nomEvol} de ${p} % : quel coefficient multiplicateur lui correspond ?`,
    `Après une ${w.nomEvol} de ${p} %, ${objet} est ${fem ? "multipliée" : "multiplié"} par…`,
  ]);
  const correct = fr(c);
  return {
    text,
    format: "qcm" as const,
    choices: makeChoices(correct, [
      fr(p / 100),
      String(p),
      fr((hausse ? 100 - p : 100 + p) / 100),
      fr((hausse ? 1000 + p : 1000 - p) / 1000),
    ]),
    expected: [correct],
    comparator: "mcq_exact" as const,
    explanation: expl(
      `${hausse ? "augmenter" : "diminuer"} de p %, c’est multiplier par ${hausse ? "1 + p ÷ 100" : "1 − p ÷ 100"}.`,
      hausse ? `on garde 100 % et on ajoute ${p} % : 100 % + ${p} % = ${100 + p} %.` : `il reste 100 % − ${p} % = ${100 - p} %.`,
      `${hausse ? 100 + p : 100 - p} % = ${hausse ? 100 + p : 100 - p} ÷ 100 = ${fr(c)}.`,
      `le coefficient multiplicateur est ${fr(c)}.`,
    ),
  };
}

/** ★2 — Nouvelle valeur après une hausse ou une baisse, sans histoire. */
export function genNouvelleValeurSimple(taux: number[]) {
  let v = 80;
  let p = 10;
  let hausse = true;
  for (let essai = 0; essai < 300; essai++) {
    v = randomChoice([40, 60, 80, 100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]);
    p = randomChoice(taux);
    hausse = Math.random() < 0.5;
    if ((v * (hausse ? 100 + p : 100 - p)) % 100 === 0) break;
  }
  const c = (hausse ? 100 + p : 100 - p) / 100;
  const res = Math.round(v * c * 100) / 100;
  const w = mots(hausse);
  const u = randomChoice(UNITES_SIMPLES);
  const Nd = avecUnite(v, u);
  const text = randomChoice([
    `Une valeur de ${Nd} ${w.verbe} de ${p} %. Quelle est la nouvelle valeur ?`,
    `Calcule ${Nd} après une ${w.nomEvol} de ${p} %.`,
    `Effectue une ${w.nomEvol} de ${p} % sur ${Nd}. Quel résultat obtiens-tu ?`,
    `On part de ${Nd}. Après une ${w.nomEvol} de ${p} %, combien obtient-on ?`,
    `Que devient ${Nd} si on ${hausse ? "l’augmente" : "le diminue"} de ${p} % ?`,
    `Complète : ${Nd} après une ${w.nomEvol} de ${p} %, cela donne …`,
  ]);
  return {
    text,
    format: "short" as const,
    expected: attendu(res, u),
    comparator: "number_equal" as const,
    explanation: expl(
      `une ${w.nomEvol} de p % revient à multiplier par ${hausse ? "1 + p ÷ 100" : "1 − p ÷ 100"}.`,
      `une ${w.nomEvol} de ${p} % revient à multiplier par ${fr(c)} (${hausse ? `100 % + ${p} %` : `100 % − ${p} %`} = ${hausse ? 100 + p : 100 - p} %).`,
      `${v} × ${fr(c)} = ${fr(res)}.`,
      `${Nd} devient ${avecUnite(res, u).replace(".", ",")}.`,
    ),
  };
}

// =====================================================================
// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN (comme en 6e et en 5e).
// Frédéric : « trop de phrases, il manque des questions courtes, vrai ou faux,
// avec dessin » ; « il y a des élèves faibles ». Une phrase de 5 à 9 mots, la
// réponse se LIT sur le tableau, le graphique, la grille ou les barres ; le
// dessin ne l'écrit pas. Pièges des 4e : AJOUTER au lieu de multiplier, une
// droite qui ne passe pas par l'origine, des points alignés avec l'origine mais
// pas sur une droite, la partie blanche, la différence lue comme un
// pourcentage. Correcteur : correcteurs/proportionnalite.ts (corrVfProp4e).
// =====================================================================
type QVfPr = import("@/lib/tutor-v4/types").TutorGeneratedQuestionV4;
function vfPr(text: string, vrai: boolean, explication: string, canvas: unknown): QVfPr {
  return {
    text,
    format: "qcm",
    choices: shuffle([vrai ? "vrai" : "faux", vrai ? "faux" : "vrai"]),
    expected: [vrai ? "vrai" : "faux"],
    comparator: "mcq_exact",
    explanation: explication,
    canvas: canvas as any,
  };
}
const motVfPr = (v: boolean) => (v ? "Vrai" : "Faux");
/** Trois nombres distincts, rangés, entre 1 et 10. */
function hautsVfPr(): number[] {
  const s = new Set<number>();
  while (s.size < 3) s.add(randomInt(1, 10));
  return [...s].sort((a, b) => a - b);
}
/** Un tableau de deux lignes, sans case à remplir. */
function tableauVfPr(haut: number[], bas: number[]): TableauProportionnaliteCanvasData {
  return {
    kind: "tableau_proportionnalite",
    rows: 2,
    cols: haut.length,
    values: [haut.map(fr), bas.map(fr)],
    missing: [],
    display: { showRowLabels: false, showColLabels: false, showMissing: false, showGrid: true },
  };
}
/** Un repère sans titre (le repère du coach : quadrillage d'une unité par case). */
function repereVfPr(points: { x: number; y: number }[], droite?: { a: number; b: number }, verticale?: number): FonctionGraphiqueCanvasData {
  const xmax = Math.max(...points.map((p) => p.x)) + 1;
  const c = repereProp({ ...SITUATIONS_GRAPH[0], xmax }, points, droite, verticale !== undefined ? { x: verticale } : undefined);
  delete c.titre;
  return c;
}
/** ★1 : ce tableau est-il de proportionnalité ? Pièges : on ajoute toujours le même nombre, une case fausse. */
function genVfPrTableau(): QVfPr {
  const h = hautsVfPr();
  const k = randomInt(2, 9);
  const vrai = Math.random() < 0.5;
  let b = h.map((x) => k * x);
  if (!vrai) {
    if (Math.random() < 0.6) b = h.map((x) => x + (k - 1) * h[0]);
    else { const j = randomInt(1, 2); b[j] += randomChoice([-1, 1]); }
  }
  return vfPr(
    "Vrai ou faux : ce tableau est de proportionnalité.",
    vrai,
    `On divise chaque nombre du bas par celui du haut : ${h.map((x, i) => `${fr(b[i])} ÷ ${x} = ${fr(Math.round((b[i] / x) * 100) / 100)}`).join(" ; ")}. ` +
      (vrai ? `Toujours ${k} : c’est un tableau de proportionnalité. Vrai.` : `Ce n’est pas toujours le même nombre : ajouter le même nombre ne suffit pas. Faux.`),
    tableauVfPr(h, b),
  );
}
/** ★1 : le coefficient du tableau. Pièges : k ± 1, ce qu'on AJOUTE dans la première colonne. */
function genVfPrCoeff(): QVfPr {
  const h = hautsVfPr();
  const k = randomInt(2, 9);
  const vrai = Math.random() < 0.5;
  const pieges = [k + 1, k - 1, (k - 1) * h[0], (k - 1) * h[0]].filter((x) => x > 1 && x !== k);
  const dit = vrai ? k : randomChoice(pieges);
  return vfPr(
    randomChoice([`Vrai ou faux : le coefficient vaut ${dit}.`, `Vrai ou faux : on multiplie par ${dit}.`]),
    vrai,
    `${h.map((x) => `${x} × ${k} = ${k * x}`).join(", ")} : on multiplie toujours par ${k}, le coefficient est ${k}. ${motVfPr(vrai)}.`,
    tableauVfPr(h, h.map((x) => k * x)),
  );
}
/** ★1 : le graphique traduit-il une proportionnalité ? Pièges : droite sans l'origine, points non alignés. */
function genVfPrGraphique(): QVfPr {
  const forme = randomChoice(["prop", "prop", "prop", "affine", "affine", "courbe"] as const);
  const vrai = forme === "prop";
  let pts: { x: number; y: number }[];
  let droite: { a: number; b: number } | undefined;
  let k = 0, b = 0;
  if (forme === "courbe") {
    const n = randomChoice([4, 5]);
    pts = Array.from({ length: n + 1 }, (_, x) => ({ x, y: x * x }));
  } else {
    k = randomInt(2, 4);
    b = forme === "prop" ? 0 : randomInt(2, 4);
    const n = Math.min(6, Math.floor((28 - b) / k));
    pts = Array.from({ length: n + 1 }, (_, x) => ({ x, y: k * x + b }));
    droite = { a: k, b };
  }
  return vfPr(
    randomChoice(["Vrai ou faux : ce graphique traduit une proportionnalité.", "Vrai ou faux : ce graphique montre une proportionnalité."]),
    vrai,
    forme === "prop"
      ? `Les points sont alignés sur une droite qui passe par l’origine (0 ; 0) : c’est une proportionnalité. Vrai.`
      : forme === "affine"
        ? `Les points sont alignés, mais la droite ne passe pas par l’origine : pour 0, on lit ${b}. Ce n’est pas une proportionnalité. Faux.`
        : `Le graphique passe par l’origine, mais les points ne sont pas alignés sur une droite : ce n’est pas une proportionnalité. Faux.`,
    repereVfPr(pts, droite),
  );
}
/** ★2 : lire une ordonnée sur la droite de proportionnalité. Pièges : le point voisin, ajouter, l'abscisse et l'ordonnée inversées. */
function genVfPrLire(): QVfPr {
  for (;;) {
    const k = randomInt(2, 4);
    const n = Math.min(7, Math.floor(28 / k));
    const x0 = randomInt(2, n - 1);
    const juste = k * x0;
    const vrai = Math.random() < 0.5;
    const pieges = [juste + k, juste - k, x0 + k, juste + k].filter((y) => y > 0 && y !== juste);
    const dit = vrai ? juste : randomChoice(pieges);
    const inverse = !vrai && Math.random() < 0.3 && juste !== x0;
    const pts = Array.from({ length: n + 1 }, (_, x) => ({ x, y: k * x }));
    return vfPr(
      inverse ? `Vrai ou faux : pour ${juste}, on lit ${x0}.` : `Vrai ou faux : pour ${x0}, on lit ${dit}.`,
      vrai,
      inverse
        ? `On part TOUJOURS de l’axe horizontal : pour ${x0}, on lit ${juste}. La phrase inverse les deux axes : pour ${juste}, on lirait ${k * juste}. Faux.`
        : `On part de ${x0} sur l’axe horizontal (le trait rouge), on monte jusqu’à la droite, puis on lit sur l’axe vertical : ${juste}. ${motVfPr(vrai)}.`,
      repereVfPr(pts, { a: k, b: 0 }, inverse ? undefined : x0),
    );
  }
}
/** Une grille rows × cols, `colorie` cases coloriées, rien d'écrit. */
function grilleVfPr(rows: number, cols: number, colorie: number) {
  return { kind: "fraction" as const, model: "grid" as const, grid: { rows, cols, shaded: colorie }, display: { showFraction: false, showLabel: false } };
}
/** ★1 : combien de % de la grille de 100 ? Pièges : la partie blanche, ± 10. */
function genVfPctGrille(): QVfPr {
  let k = randomInt(6, 94);
  while (k === 50) k = randomInt(6, 94);
  const vrai = Math.random() < 0.5;
  const pieges = [100 - k, 100 - k, k + 10, k - 10].filter((x) => x > 0 && x < 100 && x !== k);
  const dit = vrai ? k : randomChoice(pieges);
  return vfPr(
    randomChoice([`Vrai ou faux : ${dit} % de la grille est colorié.`, `Vrai ou faux : on a colorié ${dit} % de la grille.`]),
    vrai,
    `La grille a 100 cases : une case, c’est 1 %. ${k} cases sont coloriées : ${k} % (les cases blanches font ${100 - k} %). ${motVfPr(vrai)}.`,
    grilleVfPr(10, 10, k),
  );
}
/** ★2 : p % de N, sur une grille de N cases rangées en lignes égales. Pièges : la partie blanche, une ligne de trop ou de moins, p. */
function genVfPctDe(): QVfPr {
  const [rows, ps] = randomChoice([[10, [10, 20, 30, 40, 60, 70, 80, 90]], [4, [25, 75]], [5, [20, 40, 60, 80]]] as const);
  const p = randomChoice(ps as readonly number[]);
  const cols = randomInt(2, 8);
  const N = rows * cols;
  const juste = (p * N) / 100;
  const vrai = Math.random() < 0.5;
  const pieges = [N - juste, juste + cols, juste - cols, p].filter((x) => x > 0 && x !== juste);
  const dit = vrai ? juste : randomChoice(pieges);
  return vfPr(
    `Vrai ou faux : ${p} % de ${N} font ${dit}.`,
    vrai,
    `La grille a ${N} cases ; ${p} % de ses ${rows} lignes sont coloriées : ${(p * rows) / 100} lignes de ${cols} cases, soit ${juste} cases. ${p} % de ${N} font ${juste}. ${motVfPr(vrai)}.`,
    grilleVfPr(rows, cols, juste),
  );
}
/** ★2 : une évolution lue sur deux barres. Pièges : la différence lue comme un %, le mauvais sens, le % calculé sur l'arrivée. */
function genVfPctEvolution(): QVfPr {
  for (;;) {
    const avant = randomChoice([20, 40, 50, 60, 80, 100]);
    const p = randomChoice([10, 20, 25, 50]);
    const hausse = Math.random() < 0.5;
    const d = (avant * p) / 100;
    if (!Number.isInteger(d / 5)) continue;
    const apres = hausse ? avant + d : avant - d;
    const step = avant % 10 === 0 && apres % 10 === 0 ? 10 : 5;
    if (Math.max(avant, apres) / step > 24) continue;
    const vrai = Math.random() < 0.5;
    const surArrivee = (d * 100) / apres;
    const pieges: { h: boolean; v: number }[] = [
      { h: hausse, v: d },
      { h: !hausse, v: p },
      ...(Number.isInteger(surArrivee) ? [{ h: hausse, v: surArrivee }] : []),
    ].filter((x) => !(x.h === hausse && x.v === p));
    const dit = vrai ? { h: hausse, v: p } : randomChoice(pieges);
    return vfPr(
      `Vrai ou faux : la valeur ${dit.h ? "augmente" : "diminue"} de ${dit.v} %.`,
      vrai,
      `On lit ${avant} avant et ${apres} après : ${hausse ? "elle augmente" : "elle diminue"} de ${d}. Rapporté à la valeur de départ : ${d} ÷ ${avant} = ${fr(d / avant)} = ${p} %. ${motVfPr(vrai)}.`,
      {
        kind: "stat_graph",
        graphType: "barres",
        data: [{ label: "Avant", value: avant }, { label: "Après", value: apres }],
        display: { showValues: false, showLabels: true, showAxis: true, step },
      },
    );
  }
}
function gabVfPr(id: string, notionId: string, microId: string, difficulty: number, hint: string, generate: () => QVfPr): TutorBankItemV4 {
  return { kind: "template", id, niveau: "4e", matiere: "maths", notionId, microId, difficulty, theme: "neutral", hint, tags: [notionId, "vrai_faux", "canvas", "template"], generate } as TutorBankItemV4;
}

export const proportionnaliteBank: TutorBankItemV4[] = [
  gabVfPr("prop_reconnaitre_tpl_vf_tableau", "prop_proportionnalite", "prop_reconnaitre", 1, "Divise chaque nombre du bas par celui du haut : est-ce toujours pareil ?", genVfPrTableau),
  gabVfPr("prop_coeff_tpl_vf_tableau", "prop_proportionnalite", "prop_coeff", 1, "Par combien multiplie-t-on le haut pour avoir le bas ?", genVfPrCoeff),
  gabVfPr("prop_graphique_tpl_vf_origine", "prop_proportionnalite", "prop_graphique", 1, "Les points sont-ils sur une droite qui passe par l'origine ?", genVfPrGraphique),
  gabVfPr("prop_graphique_tpl_vf_lire", "prop_proportionnalite", "prop_graphique", 2, "Pars de l'axe horizontal, monte jusqu'à la droite, lis sur l'axe vertical.", genVfPrLire),
  gabVfPr("prop_pourcentage_tpl_vf_grille", "prop_pourcentages", "prop_pourcentage", 1, "La grille a 100 cases : une case, c'est 1 %.", genVfPctGrille),
  gabVfPr("prop_pourcentage_mental_tpl_vf_grille", "prop_pourcentages", "prop_pourcentage_mental", 2, "Compte les cases coloriées de la grille.", genVfPctDe),
  gabVfPr("prop_evolution_tpl_vf_barres", "prop_pourcentages", "prop_evolution", 2, "Lis les deux barres, puis compare l'écart à la valeur de départ.", genVfPctEvolution),
  // =========================
  // PROP_RECONNAITRE
  // =========================
  {
    kind: "fixed",
    id: "prop_reconnaitre_fixed_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 1,
    theme: "neutral",
    text: "Quelle situation est proportionnelle ?",
    format: "qcm",
    choices: [
      "2 kg coûtent 6 € et 4 kg coûtent 12 €",
      "2 kg coûtent 6 € et 4 kg coûtent 13 €",
      "1 heure donne 10 km et 2 heures donnent 25 km",
      "3 stylos coûtent 4 € et 6 stylos coûtent 9 €",
    ],
    expected: ["2 kg coûtent 6 € et 4 kg coûtent 12 €"],
    comparator: "mcq_exact",
    hint: "Le coefficient doit rester le même.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("6 ÷ 2 = 3 et 12 ÷ 4 = 3. Le coefficient est le même : c’est proportionnel.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "reconnaitre", "qcm"],
  },
  {
    kind: "fixed",
    id: "prop_reconnaitre_fixed_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 1,
    theme: "neutral",
    text: "Une situation proportionnelle est une situation où...",
    format: "qcm",
    choices: [
      "on ajoute toujours le même nombre",
      "on multiplie toujours par le même coefficient",
      "les nombres augmentent toujours",
      "les nombres sont toujours entiers",
    ],
    expected: ["on multiplie toujours par le même coefficient"],
    comparator: "mcq_exact",
    hint: "La proportionnalité repose sur une multiplication.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("Dans une situation proportionnelle, on passe d’une grandeur à l’autre par un même coefficient multiplicatif.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "definition"],
  },
  {
    kind: "template",
    id: "prop_reconnaitre_tpl_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    hint: "Compare les deux coefficients.",
    tags: ["prop_proportionnalite", "reconnaitre", "template"],
    generate: () => genReconnaitreSimple(2),
  },
  {
    kind: "template",
    id: "prop_reconnaitre_tpl_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    hint: "Vérifie si le quotient y ÷ x reste le même.",
    tags: ["prop_proportionnalite", "prix", "template"],
    generate: () => genReconnaitreSimple(2),
  },
  {
    kind: "fixed",
    id: "prop_reconnaitre_open_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 3,
    theme: "neutral",
    // ⛔ 07/10/2026 : c'était une question ouverte à mots-clés « 12 », « 3 »… :
    // n'importe quelle réponse contenant « 3 » passait. QCM sur les mêmes pièges.
    text: "3 kg coûtent 12 € et 5 kg coûtent 20 €. Pourquoi cette situation est-elle proportionnelle ?",
    format: "qcm",
    choices: [
      "12 ÷ 3 = 4 et 20 ÷ 5 = 4 : le prix d’un kilogramme est toujours 4 €",
      "on ajoute 2 kg et on ajoute 8 € : on ajoute toujours la même chose",
      "plus on achète de pommes, plus on paie",
      "12 et 20 sont tous les deux des nombres pairs",
    ],
    expected: ["12 ÷ 3 = 4 et 20 ÷ 5 = 4 : le prix d’un kilogramme est toujours 4 €"],
    comparator: "mcq_exact",
    hint: "Calcule le prix pour 1 kg ou compare les coefficients.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("12 ÷ 3 = 4 et 20 ÷ 5 = 4. Le prix au kg est constant : la situation est proportionnelle.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "open", "justification"],
  },

  // =========================
  // PROP_TABLE
  // =========================
  {
    kind: "fixed",
    id: "prop_table_fixed_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 1,
    theme: "neutral",
    text: "Tableau de proportionnalité : 2 → 10, donc 4 → ?",
    format: "qcm",
    choices: ["12", "14", "20", "40"],
    expected: ["20"],
    comparator: "mcq_exact",
    hint: "4 est le double de 2.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("Comme 4 est le double de 2, l’image est aussi doublée : 10 × 2 = 20.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "tableau", "qcm"],
  },
  {
    kind: "template",
    id: "prop_table_tpl_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 2,
    theme: "neutral",
    hint: "Utilise le coefficient multiplicatif.",
    tags: ["prop_proportionnalite", "tableau", "template", "canvas"],
    generate: () => genTableauSimple(2),
  },
  {
    kind: "template",
    id: "prop_table_tpl_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 2,
    theme: "neutral",
    hint: "Cherche le passage d’une colonne à l’autre.",
    tags: ["prop_proportionnalite", "tableau", "template"],
    generate: () => genTableauSimple(2),
  },
  {
    kind: "template",
    id: "prop_table_tpl_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 3,
    theme: "neutral",
    hint: "Passe par l’unité ou calcule le coefficient.",
    tags: ["prop_proportionnalite", "tableau", "template"],
    generate: () => genTableau(3),
  },

  // =========================
  // PROP_COEFF
  // =========================
  {
    kind: "fixed",
    id: "prop_coeff_fixed_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 1,
    theme: "neutral",
    text: "Si 4 → 20, quel est le coefficient de proportionnalité ?",
    format: "qcm",
    choices: ["4", "5", "16", "24"],
    expected: ["5"],
    comparator: "mcq_exact",
    hint: "Coefficient = 20 ÷ 4.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("20 ÷ 4 = 5. Le coefficient de proportionnalité est 5.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "coefficient"],
  },
  {
    kind: "template",
    id: "prop_coeff_tpl_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 2,
    theme: "neutral",
    hint: "Coefficient = deuxième grandeur ÷ première grandeur.",
    tags: ["prop_proportionnalite", "coefficient", "template"],
    generate: () => genCoeffSimple(2),
  },
  {
    kind: "template",
    id: "prop_coeff_tpl_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 2,
    theme: "neutral",
    hint: "Divise la deuxième valeur par la première.",
    tags: ["prop_proportionnalite", "coefficient", "template"],
    generate: () => genCoeffSimple(2),
  },
  {
    kind: "template",
    id: "prop_coeff_tpl_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 3,
    theme: "neutral",
    hint: "Le coefficient permet de passer de la première ligne à la deuxième.",
    tags: ["prop_proportionnalite", "coefficient", "template"],
    generate: () => genCoeff(3),
  },
  {
    kind: "fixed",
    id: "prop_coeff_open_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 3,
    theme: "neutral",
    // ⛔ 07/10/2026 : mots-clés « 42 », « 6 », « 7 » → QCM sur les mêmes pièges.
    text: "Dans un tableau de proportionnalité, 6 correspond à 42. Comment trouve-t-on le coefficient de proportionnalité ?",
    format: "qcm",
    choices: [
      "on calcule 42 ÷ 6 = 7",
      "on calcule 42 − 6 = 36",
      "on calcule 42 × 6 = 252",
      "on calcule 6 ÷ 42",
    ],
    expected: ["on calcule 42 ÷ 6 = 7"],
    comparator: "mcq_exact",
    hint: "On divise l’image par le nombre de départ.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("On calcule 42 ÷ 6 = 7. Le coefficient est donc 7.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "coefficient", "open"],
  },

  // =========================
  // PROP_QUATRIEME
  // =========================
  {
    kind: "fixed",
    id: "prop_quatrieme_fixed_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 2,
    theme: "neutral",
    text: "Si 3 kg coûtent 12 €, combien coûtent 5 kg ?",
    format: "qcm",
    choices: ["15 €", "18 €", "20 €", "24 €"],
    expected: ["20 €"],
    comparator: "mcq_exact",
    hint: "Trouve d’abord le prix de 1 kg.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("3 kg coûtent 12 €, donc 1 kg coûte 4 €. Alors 5 kg coûtent 5 × 4 = 20 €.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "quatrieme_proportionnelle"],
  },
  {
    kind: "template",
    id: "prop_quatrieme_tpl_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 2,
    theme: "neutral",
    hint: "Passe par la valeur pour 1, ou par le coefficient.",
    tags: ["prop_proportionnalite", "quatrieme_proportionnelle", "template"],
    generate: () => genQuatriemeSimple(),
  },
  {
    kind: "template",
    id: "prop_quatrieme_tpl_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 3,
    theme: "neutral",
    hint: "Utilise le coefficient de proportionnalité.",
    tags: ["prop_proportionnalite", "quatrieme_proportionnelle", "template"],
    generate: () => genQuatrieme(2),
  },
  {
    kind: "template",
    id: "prop_quatrieme_tpl_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 3,
    theme: "reunion",
    hint: "Même prix au kg.",
    tags: ["prop_proportionnalite", "reunion", "quatrieme_proportionnelle", "template", "canvas"],
    generate: () => genQuatrieme(2),
  },

  // =========================
  // PROP_GRAPHIQUE (03/10/2026) — un seul geste par question
  // ★1 reconnaître · ★2 lire une ordonnée, lire une abscisse · ★3 coefficient, vrai/faux
  // =========================
  {
    kind: "template", id: "prop_graphique_tpl_1_reconnaitre", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_graphique", difficulty: 1, theme: "neutral",
    hint: "Les points sont-ils alignés ? La droite passe-t-elle par l'origine ?",
    tags: ["prop_proportionnalite", "graphique", "qcm", "template", "canvas"],
    generate: () => genGraphReconnaitreSimple(),
  },
  {
    kind: "template", id: "prop_graphique_tpl_2_reconnaitre_bis", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_graphique", difficulty: 1, theme: "neutral",
    hint: "Proportionnel : alignés AVEC l'origine.",
    tags: ["prop_proportionnalite", "graphique", "qcm", "template", "canvas"],
    generate: () => genGraphReconnaitreSimple(),
  },
  {
    kind: "template", id: "prop_graphique_tpl_3_lire", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_graphique", difficulty: 2, theme: "neutral",
    hint: "Monte jusqu'au point, puis lis l'axe vertical.",
    tags: ["prop_proportionnalite", "graphique", "lecture", "template", "canvas"],
    generate: () => genGraphLireSimple("x"),
  },
  {
    kind: "template", id: "prop_graphique_tpl_4_inverse", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_graphique", difficulty: 2, theme: "neutral",
    hint: "Va jusqu'au point, puis descends lire l'axe horizontal.",
    tags: ["prop_proportionnalite", "graphique", "lecture", "template", "canvas"],
    generate: () => genGraphLireSimple("y"),
  },
  {
    kind: "template", id: "prop_graphique_tpl_5_coefficient", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_graphique", difficulty: 3, theme: "neutral",
    hint: "Le coefficient, c'est la valeur pour une unité.",
    tags: ["prop_proportionnalite", "graphique", "coefficient", "template", "canvas"],
    generate: () => genGraphCoeff(),
  },
  {
    kind: "template", id: "prop_graphique_tpl_6_vrai_faux", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_graphique", difficulty: 3, theme: "neutral",
    hint: "Regarde le point d'abscisse 0.",
    tags: ["prop_proportionnalite", "graphique", "qcm", "template", "canvas"],
    generate: () => genGraphVraiFaux(),
  },

  // =========================
  // PROP_RELATION (04/10/2026) — trouver y = k × x, un seul geste par question
  // ★1 une paire, un tableau (QCM) · ★2 un tableau (court), un graphique · ★3 le piège de la 1re colonne
  // =========================
  {
    kind: "template", id: "prop_relation_tpl_1_paire", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_relation", difficulty: 1, theme: "neutral",
    hint: "Divise y par x.",
    tags: ["prop_proportionnalite", "relation", "formule", "template"],
    generate: () => genRelationPaireSimple(),
  },
  {
    kind: "template", id: "prop_relation_tpl_2_tableau_qcm", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_relation", difficulty: 1, theme: "neutral",
    hint: "Par quel nombre multiplie-t-on x pour obtenir y ?",
    tags: ["prop_proportionnalite", "relation", "qcm", "template", "canvas"],
    generate: () => genRelationTableauQcmSimple(),
  },
  {
    kind: "template", id: "prop_relation_tpl_3_tableau_court", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_relation", difficulty: 2, theme: "neutral",
    hint: "Divise un y par son x, puis vérifie sur une autre colonne.",
    tags: ["prop_proportionnalite", "relation", "formule", "template", "canvas"],
    generate: () => genRelationTableauCourtSimple(),
  },
  {
    kind: "template", id: "prop_relation_tpl_4_graphique", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_relation", difficulty: 2, theme: "neutral",
    hint: "Lis y pour x = 1.",
    tags: ["prop_proportionnalite", "relation", "graphique", "qcm", "template", "canvas"],
    generate: () => genRelationGraphiqueSimple(),
  },
  {
    kind: "template", id: "prop_relation_tpl_5_piege", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_relation", difficulty: 3, theme: "neutral",
    hint: "La formule doit marcher pour TOUTES les colonnes.",
    tags: ["prop_proportionnalite", "relation", "piege", "qcm", "template", "canvas"],
    generate: () => genRelationPiege(),
  },
  {
    kind: "template", id: "prop_relation_tpl_6_piege_bis", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_relation", difficulty: 3, theme: "neutral",
    hint: "Teste la dernière colonne.",
    tags: ["prop_proportionnalite", "relation", "piege", "qcm", "template", "canvas"],
    generate: () => genRelationPiege(),
  },
  // ⭐ 03/11/2026 — ★1-★2 sans histoire : les situations (abonnement, vélo,
  // planches…) passent ici, à ★3.
  {
    kind: "template", id: "prop_relation_tpl_7_contexte_paire", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_relation", difficulty: 3, theme: "neutral",
    hint: "Divise y par x.",
    tags: ["prop_proportionnalite", "relation", "formule", "contexte", "template"],
    generate: () => genRelationPaire(),
  },
  {
    kind: "template", id: "prop_relation_tpl_8_contexte_graphique", niveau: "4e", matiere: "maths",
    notionId: "prop_proportionnalite", microId: "prop_relation", difficulty: 3, theme: "neutral",
    hint: "Lis y pour x = 1.",
    tags: ["prop_proportionnalite", "relation", "graphique", "contexte", "qcm", "template", "canvas"],
    generate: () => genRelationGraphique(),
  },

  // =========================
  // PROP_POURCENTAGE
  // =========================
  {
    kind: "fixed",
    id: "prop_pourcentage_fixed_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 1,
    theme: "neutral",
    text: "25 % d’une quantité correspond à...",
    format: "qcm",
    choices: ["1/2", "1/4", "1/5", "3/4"],
    expected: ["1/4"],
    comparator: "mcq_exact",
    hint: "25 % = 25 sur 100.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("25 % = 25/100 = 1/4.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "pourcentage"],
  },
  {
    kind: "fixed",
    id: "prop_pourcentage_fixed_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 2,
    theme: "neutral",
    text: "Calculer 10 % de 80.",
    format: "qcm",
    choices: ["4", "8", "10", "18"],
    expected: ["8"],
    comparator: "mcq_exact",
    hint: "10 % signifie diviser par 10.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("10 % de 80 = 80 ÷ 10 = 8.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "pourcentage", "qcm"],
  },
  {
    kind: "template",
    id: "prop_pourcentage_tpl_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 2,
    theme: "neutral",
    hint: "p % de N = N × p / 100.",
    tags: ["prop_proportionnalite", "pourcentage", "template"],
    generate: () => genPourcentageSimple(["partie", "taux"], [5, 10, 20, 25, 30, 40, 50, 75]),
  },
  {
    kind: "template",
    id: "prop_pourcentage_tpl_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 3,
    theme: "neutral",
    hint: "Pourcentage = partie ÷ total × 100.",
    tags: ["prop_proportionnalite", "pourcentage", "template"],
    generate: () => genPourcentage(["taux"], [5, 12, 15, 30, 35, 40, 45, 60]),
  },
  {
    kind: "template",
    id: "prop_pourcentage_tpl_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 3,
    theme: "reunion",
    hint: "Calcule la partie correspondant au pourcentage.",
    tags: ["prop_proportionnalite", "pourcentage", "reunion", "template"],
    generate: () => genPourcentage(["partie"], [5, 12, 15, 30, 35, 40, 45, 60]),
  },
  {
    kind: "template",
    id: "prop_pourcentage_tpl_4",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 3,
    theme: "neutral",
    hint: "Transforme le pourcentage en fraction sur 100.",
    tags: ["prop_proportionnalite", "pourcentage", "qcm", "template"],
    // Le piège « 1/p » reste parmi les distracteurs : « 5 %, c'est 1/5 » est
    // l'erreur qu'on entend vraiment en classe.
    generate: () => genPourcentage(["fraction"], [5, 10, 20, 25, 50, 75]),
  },

  // =========================
  // PROP_POURCENTAGE_MENTAL (02/10/2026)
  // ★1 : 10 %, 100 %, 200 % · ★2 : 20 %, 30 %, 5 % · ★3 : déduire, méthode, vrai/faux
  // =========================
  {
    kind: "template",
    id: "prop_pourcentage_mental_tpl_1_dix",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_mental",
    difficulty: 1,
    theme: "neutral",
    hint: "10 %, c’est diviser par 10.",
    tags: ["pourcentage", "calcul_mental", "template"],
    generate: () => genMentalSimple([10]),
  },
  {
    kind: "template",
    id: "prop_pourcentage_mental_tpl_2_cent_deux_cents",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_mental",
    difficulty: 1,
    theme: "neutral",
    hint: "100 %, c’est tout ; 200 %, c’est le double.",
    tags: ["pourcentage", "calcul_mental", "template"],
    generate: () => genMentalSimple([100, 200]),
  },
  {
    kind: "template",
    id: "prop_pourcentage_mental_tpl_3_vingt_trente_cinq",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_mental",
    difficulty: 2,
    theme: "neutral",
    hint: "Commence par 10 % : double-le, triple-le ou prends sa moitié.",
    tags: ["pourcentage", "calcul_mental", "template"],
    generate: () => genMentalSimple([20, 30, 5]),
  },
  {
    kind: "template",
    id: "prop_pourcentage_mental_tpl_4_six_taux",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_mental",
    difficulty: 2,
    theme: "neutral",
    hint: "Tout part de 10 %.",
    tags: ["pourcentage", "calcul_mental", "template"],
    generate: () => genMentalSimple([10, 20, 30, 5, 100, 200]),
  },
  {
    kind: "template",
    id: "prop_pourcentage_mental_tpl_5_deduire",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_mental",
    difficulty: 3,
    theme: "neutral",
    hint: "Pas besoin du total : pars du pourcentage que tu connais.",
    tags: ["pourcentage", "calcul_mental", "template"],
    generate: () => genMentalDeduire(),
  },
  {
    kind: "template",
    id: "prop_pourcentage_mental_tpl_6_methode",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_mental",
    difficulty: 3,
    theme: "neutral",
    hint: "Quel lien avec 10 % ?",
    tags: ["pourcentage", "calcul_mental", "qcm", "template"],
    generate: () => genMentalMethode(),
  },
  {
    kind: "template",
    id: "prop_pourcentage_mental_tpl_7_vrai_faux",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_mental",
    difficulty: 3,
    theme: "neutral",
    hint: "Refais le calcul en partant de 10 %.",
    tags: ["pourcentage", "calcul_mental", "qcm", "piege", "template"],
    generate: () => genMentalVraiFaux(),
  },

  // =========================
  // PROP_COEFF_MULT
  // =========================
  {
    kind: "fixed",
    id: "prop_coeff_multiplicateur_fixed_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 2,
    theme: "neutral",
    text: "Une augmentation de 20 % correspond à multiplier par...",
    format: "qcm",
    choices: ["0,2", "1,2", "20", "2"],
    expected: ["1,2"],
    comparator: "mcq_exact",
    hint: "On garde 100 % puis on ajoute 20 %.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("Augmenter de 20 %, c’est passer à 120 %, donc multiplier par 1,2.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "coefficient_multiplicateur"],
  },
  {
    kind: "fixed",
    id: "prop_coeff_multiplicateur_fixed_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 2,
    theme: "neutral",
    text: "Une réduction de 30 % correspond à multiplier par...",
    format: "qcm",
    choices: ["0,3", "0,7", "1,3", "30"],
    expected: ["0,7"],
    comparator: "mcq_exact",
    hint: "Après une baisse de 30 %, il reste 70 %.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("Réduire de 30 %, c’est garder 70 %, donc multiplier par 0,7.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "coefficient_multiplicateur", "reduction"],
  },
  {
    kind: "template",
    id: "prop_coeff_multiplicateur_tpl_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 3,
    theme: "neutral",
    hint: "Augmenter de p %, c’est multiplier par 1 + p/100.",
    tags: ["prop_proportionnalite", "coefficient_multiplicateur", "augmentation", "template"],
    generate: () => genCoeffMult("short", "hausse", [5, 10, 15, 20, 25, 30, 40, 50]),
  },
  {
    kind: "template",
    id: "prop_coeff_multiplicateur_tpl_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 3,
    theme: "neutral",
    hint: "Diminuer de p %, c’est multiplier par 1 - p/100.",
    tags: ["prop_proportionnalite", "coefficient_multiplicateur", "reduction", "template"],
    generate: () => genCoeffMult("short", "baisse", [5, 10, 15, 20, 25, 30, 40, 50]),
  },
  {
    kind: "template",
    id: "prop_coeff_multiplicateur_tpl_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 4,
    theme: "neutral",
    hint: "Lis le coefficient : 1,15 signifie 115 %.",
    tags: ["prop_proportionnalite", "coefficient_multiplicateur", "template"],
    generate: () => genCoeffVersTaux([5, 10, 15, 20, 25, 30, 40, 50]),
  },

  // =========================
  // PROP_EVOLUTION
  // =========================
  {
    kind: "fixed",
    id: "prop_evolution_fixed_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 2,
    theme: "neutral",
    text: "Un prix de 100 € augmente de 15 %. Quel est le nouveau prix ?",
    format: "qcm",
    choices: ["85 €", "115 €", "150 €", "15 €"],
    expected: ["115 €"],
    comparator: "mcq_exact",
    hint: "100 € + 15 % de 100 €.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("15 % de 100 € vaut 15 €. Le nouveau prix est 100 + 15 = 115 €.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "evolution", "augmentation"],
  },
  {
    kind: "fixed",
    id: "prop_evolution_fixed_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 2,
    theme: "neutral",
    text: "Un prix de 80 € diminue de 25 %. Quel est le nouveau prix ?",
    format: "qcm",
    choices: ["20 €", "55 €", "60 €", "100 €"],
    expected: ["60 €"],
    comparator: "mcq_exact",
    hint: "25 % de 80 vaut 20.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("25 % de 80 € vaut 20 €. Le nouveau prix est 80 - 20 = 60 €.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "evolution", "reduction"],
  },
  {
    kind: "template",
    id: "prop_evolution_tpl_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 3,
    theme: "neutral",
    hint: "Utilise le coefficient multiplicateur.",
    tags: ["prop_proportionnalite", "evolution", "augmentation", "template"],
    generate: () => genNouvelleValeur([5, 10, 15, 20, 25, 30, 40, 50]),
  },
  {
    kind: "template",
    id: "prop_evolution_tpl_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 3,
    theme: "neutral",
    hint: "Après une baisse, on multiplie par 1 - p/100.",
    tags: ["prop_proportionnalite", "evolution", "reduction", "template"],
    generate: () => genNouvelleValeur([5, 10, 15, 20, 25, 30, 40, 50]),
  },
  {
    kind: "template",
    id: "prop_evolution_tpl_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 4,
    theme: "reunion",
    hint: "Calcule d’abord la hausse.",
    tags: ["prop_proportionnalite", "evolution", "reunion", "template"],
    generate: () => genNouvelleValeur([6, 8, 12, 15, 35, 45]),
  },
  {
    kind: "template",
    id: "prop_evolution_tpl_4",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 4,
    theme: "neutral",
    hint: "Compare le nouveau prix à l’ancien.",
    tags: ["prop_proportionnalite", "evolution", "template"],
    generate: () => genTauxEvolution([5, 10, 15, 20, 25, 30, 40, 50]),
  },
  {
    kind: "fixed",
    id: "prop_evolution_open_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 4,
    theme: "neutral",
    // ⛔ 07/10/2026 : mots-clés « 100 », « 20 »… → QCM sur les mêmes pièges.
    text: "Pourquoi une baisse de 20 % revient-elle à multiplier par 0,8 ?",
    format: "qcm",
    choices: [
      "il reste 100 % − 20 % = 80 % de la valeur, et 80 % = 80 ÷ 100 = 0,8",
      "on enlève 0,2 à la valeur",
      "on divise la valeur par 20",
      "20 % s’écrit 0,8",
    ],
    expected: ["il reste 100 % − 20 % = 80 % de la valeur, et 80 % = 80 ÷ 100 = 0,8"],
    comparator: "mcq_exact",
    hint: "Après une baisse de 20 %, il reste 80 %.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("Une baisse de 20 % signifie qu’il reste 80 % de la valeur initiale. Or 80 % = 80/100 = 0,8.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "evolution", "open"],
  },

  // =========================
  // PROP_PROBLEME
  // =========================
  {
    kind: "template",
    id: "prop_probleme_tpl_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 3,
    theme: "reunion",
    hint: "Cherche le prix pour 1 kg.",
    tags: ["prop_proportionnalite", "probleme", "reunion", "template"],
    generate: () => genProbleme(3),
  },
  {
    kind: "template",
    id: "prop_probleme_tpl_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 4,
    theme: "sport",
    hint: "Si la vitesse est constante, distance et durée sont proportionnelles.",
    tags: ["prop_proportionnalite", "probleme", "sport", "template"],
    generate: () => genProbleme(4),
  },
  {
    kind: "template",
    id: "prop_probleme_tpl_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 4,
    theme: "cuisine",
    hint: "Les quantités d’une recette sont proportionnelles au nombre de personnes.",
    tags: ["prop_proportionnalite", "probleme", "cuisine", "template"],
    generate: () => genProbleme(4),
  },
  {
    kind: "template",
    id: "prop_probleme_tpl_4",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 4,
    theme: "reunion",
    hint: "Utilise le pourcentage.",
    tags: ["prop_proportionnalite", "probleme", "pourcentage", "reunion", "template"],
    generate: () => genProbleme(4),
  },
  {
    kind: "fixed",
    id: "prop_probleme_open_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 4,
    theme: "neutral",
    // ⛔ 07/10/2026 : mots-clés « 3 », « 7 »… → QCM sur les mêmes pièges.
    text: "4 cahiers coûtent 12 €. Quelle démarche permet de trouver le prix de 7 cahiers ?",
    format: "qcm",
    choices: [
      "un cahier coûte 12 ÷ 4 = 3 €, donc 7 cahiers coûtent 7 × 3 = 21 €",
      "on passe de 4 à 7 en ajoutant 3, donc 7 cahiers coûtent 12 + 3 = 15 €",
      "7 cahiers coûtent 12 × 7 = 84 €",
      "7 cahiers coûtent 12 + 7 = 19 €",
    ],
    expected: ["un cahier coûte 12 ÷ 4 = 3 €, donc 7 cahiers coûtent 7 × 3 = 21 €"],
    comparator: "mcq_exact",
    hint: "Passe par le prix d’un cahier.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("Un cahier coûte 12 ÷ 4 = 3 €. Donc 7 cahiers coûtent 7 × 3 = 21 €.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "probleme", "open"],
  },
  {
    kind: "fixed",
    id: "prop_probleme_open_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 5,
    theme: "neutral",
    text: "Explique pourquoi ajouter toujours le même nombre ne suffit pas à prouver une proportionnalité.",
    format: "open",
    expected: ["coefficient", "multiplier", "ajouter"],
    comparator: "contains_keyword",
    hint: "La proportionnalité repose sur une multiplication, pas une addition.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("Une situation proportionnelle utilise un coefficient multiplicatif constant. Ajouter toujours le même nombre décrit une relation additive, pas proportionnelle.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "probleme", "open", "piege"],
  },

  // =========================
  // PROP_DEFIS
  // =========================
  {
    kind: "fixed",
    id: "prop_defi_fixed_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_defi",
    difficulty: 4,
    theme: "neutral",
    text: "Un élève dit : « Si 2 → 6, alors 5 → 9 car j’ajoute 3. » A-t-il raison ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "On ne doit pas ajouter, on doit multiplier par un même coefficient.",
    explanation: "Définition : deux grandeurs sont proportionnelles quand on passe de l’une à l’autre en multipliant toujours par le même nombre.\n\n" +
          "Méthode : on vérifie si le même coefficient multiplicateur relie les deux grandeurs.\n\nCalcul : " +
          ("Non. Si 2 → 6, le coefficient est 3. Donc 5 → 15, pas 9.") +
          "\n\nConclusion : la valeur trouvée respecte la situation de proportionnalité.",
    tags: ["prop_proportionnalite", "defi", "erreur"],
  },
  {
    kind: "fixed",
    id: "prop_defi_fixed_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_defi",
    difficulty: 5,
    theme: "neutral",
    text: "Un prix augmente de 20 %, puis baisse de 20 %. Revient-il au prix initial ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "La baisse de 20 % ne s’applique pas au prix initial, mais au prix augmenté.",
    explanation:
      "Définition : des évolutions successives se traduisent par des coefficients multiplicateurs qui se multiplient.\n\n" +
      "Méthode : + 20 %, c’est × 1,2 ; − 20 %, c’est × 0,8 ; coefficient global = 1,2 × 0,8.\n\n" +
      "Calcul : 1,2 × 0,8 = 0,96. Par exemple, 100 € → 120 € → 96 €.\n\n" +
      "Conclusion : non. La baisse de 20 % porte sur 120 €, pas sur 100 € : le prix final est 4 % plus bas.",
    tags: ["prop_proportionnalite", "defi", "evolution", "piege"],
  },
  {
    kind: "template",
    id: "prop_defi_tpl_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_defi",
    difficulty: 5,
    theme: "neutral",
    hint: "Teste les coefficients.",
    tags: ["prop_proportionnalite", "defi", "template"],
    generate: () => genAffirmation(3),
  },
  {
    kind: "template",
    id: "prop_defi_tpl_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_defi",
    difficulty: 5,
    theme: "neutral",
    hint: "Une évolution successive se traite avec des coefficients multiplicateurs.",
    tags: ["prop_proportionnalite", "defi", "evolution", "template"],
    generate: () => genSuccessives(false),
  },
  {
    kind: "template",
    id: "prop_defi_tpl_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_defi",
    difficulty: 5,
    theme: "reunion",
    hint: "Compare les prix au kg.",
    tags: ["prop_proportionnalite", "defi", "reunion", "comparaison", "template"],
    generate: () => genComparer(3),
  },
  {
    kind: "fixed",
    // 05/10/2026 : venu du défi, qui ne garde que les pourcentages SUCCESSIFS.
    id: "prop_defi_open_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 4,
    theme: "neutral",
    // ⛔ 07/10/2026 : mots-clés « 100 », « 30 »… → QCM sur les mêmes pièges.
    text: "Lina dit : « augmenter de 30 %, c’est multiplier par 0,3 ». Où est son erreur ?",
    format: "qcm",
    choices: [
      "on garde 100 % et on ajoute 30 % : on multiplie par 1,3",
      "il faut multiplier par 30",
      "il faut multiplier par 0,7",
      "il n’y a pas d’erreur",
    ],
    expected: ["on garde 100 % et on ajoute 30 % : on multiplie par 1,3"],
    comparator: "mcq_exact",
    hint: "Quand on augmente, on garde 100 % et on ajoute 30 %.",
    explanation:
      "Définition : augmenter de p %, c’est multiplier par 1 + p ÷ 100.\n\n" +
      "Méthode : on garde les 100 % de départ et on ajoute 30 % : 100 % + 30 % = 130 %.\n\n" +
      "Calcul : 130 % = 130 ÷ 100 = 1,3. Multiplier par 0,3 ne garderait que 30 % de la valeur : elle baisserait !\n\n" +
      "Conclusion : augmenter de 30 %, c’est multiplier par 1,3, pas par 0,3.",
    tags: ["prop_proportionnalite", "coefficient", "open", "erreur"],
  },
  {
    kind: "fixed",
    // 05/10/2026 : venu du défi, qui ne garde que les pourcentages SUCCESSIFS.
    id: "prop_defi_open_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 4,
    theme: "neutral",
    // ⛔ 07/10/2026 : mots-clés « 75 », « 0,75 » → QCM sur les mêmes pièges.
    text: "Une réduction de 25 % ne revient pas à multiplier par 25. Par quoi multiplie-t-on, et pourquoi ?",
    format: "qcm",
    choices: [
      "par 0,75 : il reste 100 % − 25 % = 75 % du prix",
      "par 0,25 : on garde 25 % du prix",
      "par 1,25 : on ajoute 25 % au prix",
      "par 75 : il reste 75 % du prix",
    ],
    expected: ["par 0,75 : il reste 100 % − 25 % = 75 % du prix"],
    comparator: "mcq_exact",
    hint: "Après une baisse de 25 %, il reste 75 %.",
    explanation:
      "Définition : diminuer de p %, c’est multiplier par 1 − p ÷ 100.\n\n" +
      "Méthode : après une réduction de 25 %, il reste 100 % − 25 % = 75 % de la valeur.\n\n" +
      "Calcul : 75 % = 75 ÷ 100 = 0,75. Multiplier par 25 rendrait la valeur 25 fois plus grande.\n\n" +
      "Conclusion : une réduction de 25 %, c’est multiplier par 0,75.",
    tags: ["prop_proportionnalite", "coefficient", "open", "erreur"],
  },

  /* =========================================================
     COMPLÉMENTS (top-up ~10 items / microSkill)
  ========================================================= */

  // ---------- PROP_RECONNAITRE ----------
  {
    kind: "fixed",
    id: "prop_reconnaitre_fixed_5",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 1,
    theme: "neutral",
    text: "Deux grandeurs sont proportionnelles lorsque…",
    format: "qcm",
    choices: [
      "on passe de l’une à l’autre en multipliant toujours par le même nombre",
      "on passe de l’une à l’autre en ajoutant toujours le même nombre",
      "on passe de l’une à l’autre en multipliant par un nombre différent",
      "on range les deux grandeurs dans le même ordre croissant de valeurs",
    ],
    expected: ["on passe de l’une à l’autre en multipliant toujours par le même nombre"],
    comparator: "mcq_exact",
    hint: "Pense au coefficient de proportionnalité.",
    explanation:
      "Définition : deux grandeurs sont proportionnelles si un même coefficient relie l’une à l’autre.\n\n" +
      "Méthode : on cherche un multiplicateur unique.\n\n" +
      "Calcul : si ce coefficient existe, c’est proportionnel.\n\n" +
      "Conclusion : on multiplie toujours par le même nombre.",
    tags: ["prop_proportionnalite", "reconnaitre", "qcm"],
  },
  {
    kind: "fixed",
    id: "prop_reconnaitre_fixed_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    text: "Quelle situation est proportionnelle ?",
    format: "qcm",
    choices: [
      "le prix payé en fonction du nombre de croissants identiques",
      "l’âge d’une personne en fonction de l’année",
      "la taille d’un enfant en fonction de son âge",
      "la pointure en fonction du prénom",
    ],
    expected: ["le prix payé en fonction du nombre de croissants identiques"],
    comparator: "mcq_exact",
    hint: "Cherche un prix unitaire fixe.",
    explanation:
      "Définition : une situation est proportionnelle si un coefficient constant relie les grandeurs.\n\n" +
      "Méthode : on cherche un prix unitaire fixe.\n\n" +
      "Calcul : chaque croissant coûte le même prix, donc le prix total est proportionnel au nombre.\n\n" +
      "Conclusion : le prix des croissants est proportionnel au nombre.",
    tags: ["prop_proportionnalite", "reconnaitre", "qcm"],
  },
  {
    kind: "template",
    id: "prop_reconnaitre_tpl_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    hint: "Vérifie si le rapport y/x est le même partout.",
    tags: ["prop_proportionnalite", "reconnaitre", "template"],
    generate: () => genReconnaitreSimple(2),
  },
  {
    kind: "fixed",
    id: "prop_reconnaitre_fixed_4",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    text: "Comment vérifier qu’un tableau est proportionnel ?",
    format: "qcm",
    choices: [
      "en vérifiant que le rapport entre les lignes est constant",
      "en vérifiant que la différence entre les lignes est constante",
      "en vérifiant que la somme des deux lignes est toujours la même",
      "en vérifiant que les valeurs des deux lignes sont rangées de même",
    ],
    expected: ["en vérifiant que le rapport entre les lignes est constant"],
    comparator: "mcq_exact",
    hint: "On calcule le coefficient.",
    explanation:
      "Définition : un tableau est proportionnel si un coefficient constant relie les deux lignes.\n\n" +
      "Méthode : on calcule le rapport de chaque colonne.\n\n" +
      "Calcul : si tous les rapports sont égaux, c’est proportionnel.\n\n" +
      "Conclusion : on vérifie que le rapport est constant.",
    tags: ["prop_proportionnalite", "reconnaitre", "qcm"],
  },
  {
    kind: "fixed",
    id: "prop_reconnaitre_open_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    text: "Explique comment reconnaître une situation de proportionnalité.",
    format: "open",
    expected: ["coefficient", "multiplie", "constant"],
    comparator: "contains_keyword",
    hint: "Pense au coefficient de proportionnalité.",
    explanation:
      "Définition : deux grandeurs sont proportionnelles si un même coefficient les relie.\n\n" +
      "Méthode : on vérifie qu’on multiplie toujours par le même nombre.\n\n" +
      "Calcul : on calcule le rapport y/x pour chaque couple.\n\n" +
      "Conclusion : si ce coefficient est constant, la situation est proportionnelle.",
    tags: ["prop_proportionnalite", "reconnaitre", "open"],
  },

  // ---------- PROP_TABLE ----------
  {
    kind: "fixed",
    id: "prop_table_fixed_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 2,
    theme: "neutral",
    text: "Dans un tableau de proportionnalité, 2 correspond à 6. À quoi correspond 5 ?",
    format: "short",
    expected: ["15"],
    comparator: "number_equal",
    hint: "Le coefficient est 6 ÷ 2 = 3.",
    explanation:
      "Définition : dans un tableau de proportionnalité, un coefficient relie les deux lignes.\n\n" +
      "Méthode : on calcule le coefficient, puis on l’applique.\n\n" +
      "Calcul : coefficient = 6 ÷ 2 = 3, donc 5 × 3 = 15.\n\n" +
      "Conclusion : 5 correspond à 15.",
    tags: ["prop_proportionnalite", "table"],
  },
  {
    kind: "template",
    id: "prop_table_tpl_4",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 2,
    theme: "neutral",
    hint: "Trouve le coefficient, puis complète.",
    tags: ["prop_proportionnalite", "table", "template", "canvas"],
    generate: () => genTableauSimple(2),
  },
  {
    kind: "template",
    id: "prop_table_tpl_5",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 3,
    theme: "neutral",
    hint: "Le coefficient s’applique dans les deux sens.",
    tags: ["prop_proportionnalite", "table", "template", "canvas"],
    generate: () => genTableau(3),
  },
  {
    kind: "fixed",
    id: "prop_table_fixed_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 2,
    theme: "neutral",
    text: "Lequel de ces tableaux est un tableau de proportionnalité ?",
    format: "qcm",
    choices: [
      "2→6 ; 4→12 ; 5→15",
      "2→6 ; 4→10 ; 5→15",
      "2→5 ; 4→8 ; 5→11",
      "1→2 ; 2→5 ; 3→7",
    ],
    expected: ["2→6 ; 4→12 ; 5→15"],
    comparator: "mcq_exact",
    hint: "Le rapport y/x doit être constant.",
    explanation:
      "Définition : un tableau est proportionnel si le rapport est constant.\n\n" +
      "Méthode : on calcule y ÷ x pour chaque colonne.\n\n" +
      "Calcul : 6÷2 = 12÷4 = 15÷5 = 3.\n\n" +
      "Conclusion : le tableau « 2→6 ; 4→12 ; 5→15 » est proportionnel.",
    tags: ["prop_proportionnalite", "table", "qcm"],
  },
  {
    kind: "template",
    id: "prop_table_tpl_4_coeff",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 3,
    theme: "neutral",
    hint: "Coefficient = valeur de la 2e ligne ÷ valeur de la 1re ligne.",
    tags: ["prop_proportionnalite", "table", "coefficient", "template"],
    generate: () => genTableau(3),
  },
  {
    kind: "fixed",
    id: "prop_table_open_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 2,
    theme: "neutral",
    text: "Explique comment compléter un tableau de proportionnalité.",
    format: "open",
    expected: ["coefficient", "multiplie", "ligne"],
    comparator: "contains_keyword",
    hint: "On trouve d’abord le coefficient.",
    explanation:
      "Définition : un coefficient constant relie les deux lignes.\n\n" +
      "Méthode : on calcule le coefficient à partir d’une colonne connue.\n\n" +
      "Calcul : on multiplie (ou divise) par ce coefficient pour compléter.\n\n" +
      "Conclusion : on applique le coefficient à chaque colonne.",
    tags: ["prop_proportionnalite", "table", "open"],
  },

  // ---------- PROP_COEFF ----------
  {
    kind: "fixed",
    id: "prop_coeff_fixed_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 2,
    theme: "neutral",
    text: "Tableau de proportionnalité : 3 correspond à 12. Quel est le coefficient ?",
    format: "short",
    expected: ["4"],
    comparator: "number_equal",
    hint: "12 ÷ 3.",
    explanation:
      "Définition : le coefficient est le nombre par lequel on multiplie pour passer d’une ligne à l’autre.\n\n" +
      "Méthode : on divise la valeur du bas par celle du haut.\n\n" +
      "Calcul : 12 ÷ 3 = 4.\n\n" +
      "Conclusion : le coefficient de proportionnalité est 4.",
    tags: ["prop_proportionnalite", "coeff"],
  },
  {
    kind: "template",
    id: "prop_coeff_tpl_4",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 2,
    theme: "neutral",
    hint: "Coefficient = total ÷ quantité.",
    tags: ["prop_proportionnalite", "coeff", "template"],
    generate: () => genCoeffSimple(2),
  },
  {
    kind: "template",
    id: "prop_coeff_tpl_5",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 3,
    theme: "neutral",
    hint: "On multiplie la quantité par le coefficient.",
    tags: ["prop_proportionnalite", "coeff", "template"],
    generate: () => genCoeff(3),
  },
  {
    kind: "fixed",
    id: "prop_coeff_fixed_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 2,
    theme: "neutral",
    text: "Le coefficient de proportionnalité, c’est…",
    format: "qcm",
    choices: [
      "le nombre par lequel on multiplie pour passer d’une grandeur à l’autre",
      "le nombre que l’on ajoute pour passer d’une grandeur à l’autre",
      "le quotient de la plus grande valeur par la plus petite du tableau",
      "la différence constante entre les deux lignes du tableau de valeurs",
    ],
    expected: ["le nombre par lequel on multiplie pour passer d’une grandeur à l’autre"],
    comparator: "mcq_exact",
    hint: "C’est un multiplicateur.",
    explanation:
      "Définition : le coefficient est le multiplicateur reliant les deux grandeurs.\n\n" +
      "Méthode : on l’obtient en divisant une valeur par l’autre.\n\n" +
      "Calcul : coefficient = y ÷ x.\n\n" +
      "Conclusion : c’est le nombre par lequel on multiplie.",
    tags: ["prop_proportionnalite", "coeff", "qcm"],
  },
  {
    kind: "fixed",
    id: "prop_coeff_open_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 3,
    theme: "neutral",
    text: "Explique comment trouver le coefficient de proportionnalité d’un tableau.",
    format: "open",
    expected: ["divise", "coefficient", "ligne"],
    comparator: "contains_keyword",
    hint: "On divise une valeur de la 2e ligne par celle de la 1re.",
    explanation:
      "Définition : le coefficient relie la 1re ligne à la 2e.\n\n" +
      "Méthode : on divise une valeur de la 2e ligne par la valeur correspondante de la 1re.\n\n" +
      "Calcul : coefficient = y ÷ x.\n\n" +
      "Conclusion : ce quotient donne le coefficient de proportionnalité.",
    tags: ["prop_proportionnalite", "coeff", "open"],
  },

  // ---------- PROP_QUATRIEME ----------
  {
    kind: "fixed",
    id: "prop_quatrieme_fixed_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 2,
    theme: "neutral",
    text: "Dans un tableau de proportionnalité, 4 correspond à 6. À quoi correspond 6 ?",
    format: "short",
    expected: ["9"],
    comparator: "number_equal",
    hint: "Produit en croix : 6 × 6 ÷ 4.",
    explanation:
      "Définition : la quatrième proportionnelle se trouve par produit en croix.\n\n" +
      "Méthode : valeur cherchée = 6 × 6 ÷ 4.\n\n" +
      "Calcul : 36 ÷ 4 = 9.\n\n" +
      "Conclusion : 6 correspond à 9.",
    tags: ["prop_proportionnalite", "quatrieme"],
  },
  {
    kind: "template",
    id: "prop_quatrieme_tpl_5",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 3,
    theme: "neutral",
    hint: "Produit en croix.",
    tags: ["prop_proportionnalite", "quatrieme", "template"],
    generate: () => genQuatrieme(2),
  },
  {
    kind: "template",
    id: "prop_quatrieme_tpl_6",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 3,
    theme: "neutral",
    hint: "Passe d’abord à l’unité.",
    tags: ["prop_proportionnalite", "quatrieme", "unite", "template"],
    generate: () => genQuatrieme(2),
  },
  {
    kind: "fixed",
    id: "prop_quatrieme_fixed_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 2,
    theme: "neutral",
    text: "Quelle méthode permet de calculer une quatrième proportionnelle ?",
    format: "qcm",
    choices: [
      "le produit en croix",
      "l’addition des valeurs",
      "le calcul de la moyenne",
      "le rangement des valeurs",
    ],
    expected: ["le produit en croix"],
    comparator: "mcq_exact",
    hint: "On multiplie en diagonale puis on divise.",
    explanation:
      "Définition : la quatrième proportionnelle complète un tableau de proportionnalité.\n\n" +
      "Méthode : on utilise le produit en croix.\n\n" +
      "Calcul : valeur = (produit des diagonales connues) ÷ (valeur restante).\n\n" +
      "Conclusion : on utilise le produit en croix.",
    tags: ["prop_proportionnalite", "quatrieme", "qcm"],
  },
  {
    kind: "template",
    id: "prop_quatrieme_tpl_4",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 4,
    theme: "neutral",
    hint: "Produit en croix avec une recette.",
    tags: ["prop_proportionnalite", "quatrieme", "contexte", "template"],
    generate: () => genQuatrieme(3),
  },
  {
    kind: "fixed",
    id: "prop_quatrieme_open_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_quatrieme",
    difficulty: 3,
    theme: "neutral",
    text: "Explique la méthode du produit en croix.",
    format: "open",
    expected: ["croix", "multiplie", "divise"],
    comparator: "contains_keyword",
    hint: "On multiplie en diagonale, puis on divise.",
    explanation:
      "Définition : le produit en croix sert à trouver une valeur manquante d’un tableau de proportionnalité.\n\n" +
      "Méthode : on multiplie les deux valeurs en diagonale, puis on divise par la troisième.\n\n" +
      "Calcul : valeur manquante = (a × d) ÷ b.\n\n" +
      "Conclusion : on multiplie en diagonale puis on divise.",
    tags: ["prop_proportionnalite", "quatrieme", "open"],
  },

  // ---------- PROP_POURCENTAGE ----------
  {
    kind: "fixed",
    id: "prop_pourcentage_fixed_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 2,
    theme: "neutral",
    text: "Combien font 25 % de 80 ?",
    format: "short",
    expected: ["20"],
    comparator: "number_equal",
    hint: "25 % = 25 ÷ 100.",
    explanation:
      "Définition : prendre un pourcentage, c’est multiplier par ce pourcentage divisé par 100.\n\n" +
      "Méthode : 25 % de 80 = 80 × 25 ÷ 100.\n\n" +
      "Calcul : 80 × 0,25 = 20.\n\n" +
      "Conclusion : 25 % de 80 = 20.",
    tags: ["prop_proportionnalite", "pourcentage"],
  },
  {
    kind: "template",
    id: "prop_pourcentage_tpl_5",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 2,
    theme: "neutral",
    hint: "Pourcentage de N = N × p ÷ 100.",
    tags: ["prop_proportionnalite", "pourcentage", "template"],
    generate: () => genPourcentageSimple(["partie", "taux"], [5, 10, 20, 25, 30, 40, 50, 75]),
  },
  {
    kind: "template",
    id: "prop_pourcentage_tpl_4_reduction",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 3,
    theme: "neutral",
    hint: "On calcule la réduction puis on la retire du prix.",
    tags: ["prop_proportionnalite", "pourcentage", "reduction", "template"],
    // Retrouver le TOUT à partir d'une partie et de son pourcentage.
    generate: () => genPourcentage(["total"], [5, 10, 20, 25, 40, 50, 75]),
  },
  {
    kind: "fixed",
    id: "prop_pourcentage_open_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 2,
    theme: "neutral",
    // ⛔ 07/10/2026 : le mot-clé « 100 » seul suffisait → QCM.
    text: "Comment calcule-t-on p % d’un nombre N ?",
    format: "qcm",
    choices: [
      "on multiplie N par p, puis on divise par 100",
      "on divise N par p",
      "on ajoute p à N",
      "on multiplie N par p",
    ],
    expected: ["on multiplie N par p, puis on divise par 100"],
    comparator: "mcq_exact",
    hint: "p % de N = N × p ÷ 100.",
    explanation:
      "Définition : un pourcentage est une proportion sur 100.\n\n" +
      "Méthode : on multiplie le nombre par le pourcentage, puis on divise par 100.\n\n" +
      "Calcul : p % de N = N × p ÷ 100.\n\n" +
      "Conclusion : on multiplie par p et on divise par 100.",
    tags: ["prop_proportionnalite", "pourcentage", "open"],
  },

  // ---------- PROP_COEFF_MULTIPLICATEUR ----------
  {
    kind: "fixed",
    id: "prop_coeff_multiplicateur_fixed_4",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 2,
    theme: "neutral",
    text: "Augmenter une quantité de 20 % revient à multiplier par…",
    format: "qcm",
    choices: ["1,2", "0,2", "20", "0,8"],
    expected: ["1,2"],
    comparator: "mcq_exact",
    hint: "100 % + 20 % = 120 %.",
    explanation:
      "Définition : augmenter de p % revient à multiplier par (1 + p ÷ 100).\n\n" +
      "Méthode : 100 % + 20 % = 120 % = 1,2.\n\n" +
      "Calcul : le coefficient est 1,2.\n\n" +
      "Conclusion : on multiplie par 1,2.",
    tags: ["prop_proportionnalite", "coeff_multiplicateur", "qcm"],
  },
  {
    kind: "fixed",
    id: "prop_coeff_multiplicateur_fixed_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 2,
    theme: "neutral",
    text: "Diminuer une quantité de 10 % revient à multiplier par…",
    format: "qcm",
    choices: ["0,9", "1,1", "0,1", "10"],
    expected: ["0,9"],
    comparator: "mcq_exact",
    hint: "100 % - 10 % = 90 %.",
    explanation:
      "Définition : diminuer de p % revient à multiplier par (1 - p ÷ 100).\n\n" +
      "Méthode : 100 % - 10 % = 90 % = 0,9.\n\n" +
      "Calcul : le coefficient est 0,9.\n\n" +
      "Conclusion : on multiplie par 0,9.",
    tags: ["prop_proportionnalite", "coeff_multiplicateur", "qcm"],
  },
  {
    kind: "template",
    id: "prop_coeff_multiplicateur_tpl_4",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 3,
    theme: "neutral",
    hint: "Augmentation : 1 + p/100.",
    tags: ["prop_proportionnalite", "coeff_multiplicateur", "template"],
    generate: () => genCoeffMult("short", "mixte", [5, 12, 15, 25, 35, 45]),
  },
  {
    kind: "template",
    id: "prop_coeff_multiplicateur_tpl_3_appliquer",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 3,
    theme: "neutral",
    hint: "On multiplie la valeur par le coefficient.",
    tags: ["prop_proportionnalite", "coeff_multiplicateur", "template"],
    generate: () => genAppliquerCoeff([10, 20, 25, 30, 40, 50]),
  },
  {
    kind: "fixed",
    id: "prop_coeff_multiplicateur_open_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 3,
    theme: "neutral",
    // ⛔ 07/10/2026 : mots-clés « 100 », « 50 » → QCM sur les mêmes pièges.
    text: "Pourquoi augmenter de 50 % revient-il à multiplier par 1,5 ?",
    format: "qcm",
    choices: [
      "on garde 100 % et on ajoute 50 % : 150 % = 150 ÷ 100 = 1,5",
      "50 % s’écrit 1,5",
      "on ajoute 1,5 à la valeur",
      "on multiplie par 50, puis on divise par 1,5",
    ],
    expected: ["on garde 100 % et on ajoute 50 % : 150 % = 150 ÷ 100 = 1,5"],
    comparator: "mcq_exact",
    hint: "On garde 100 % et on ajoute 50 %.",
    explanation:
      "Définition : augmenter de p %, c’est ajouter p % à 100 %.\n\n" +
      "Méthode : 100 % + 50 % = 150 %.\n\n" +
      "Calcul : 150 % = 1,5.\n\n" +
      "Conclusion : on multiplie par 1,5.",
    tags: ["prop_proportionnalite", "coeff_multiplicateur", "open"],
  },

  // ---------- PROP_EVOLUTION ----------
  {
    kind: "fixed",
    id: "prop_evolution_fixed_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 3,
    theme: "neutral",
    text: "Un prix passe de 50 € à 60 €. De quel pourcentage a-t-il augmenté ?",
    format: "short",
    expected: ["20"],
    comparator: "number_equal",
    hint: "Augmentation ÷ valeur de départ × 100.",
    explanation:
      "Définition : le pourcentage d’évolution = (variation ÷ valeur de départ) × 100.\n\n" +
      "Méthode : variation = 60 - 50 = 10.\n\n" +
      "Calcul : (10 ÷ 50) × 100 = 20 %.\n\n" +
      "Conclusion : le prix a augmenté de 20 %.",
    tags: ["prop_proportionnalite", "evolution"],
  },
  {
    kind: "template",
    id: "prop_evolution_tpl_5",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 3,
    theme: "neutral",
    hint: "On applique le coefficient multiplicateur.",
    tags: ["prop_proportionnalite", "evolution", "template"],
    generate: () => genNouvelleValeur([5, 10, 15, 20, 25, 30, 40, 50]),
  },
  {
    kind: "fixed",
    id: "prop_evolution_open_2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 4,
    theme: "neutral",
    // ⛔ 07/10/2026 : le mot-clé « 100 » seul suffisait → QCM.
    text: "Comment calcule-t-on le pourcentage d’évolution entre une valeur de départ et une valeur d’arrivée ?",
    format: "qcm",
    choices: [
      "(variation ÷ valeur de départ) × 100",
      "(variation ÷ valeur d’arrivée) × 100",
      "valeur d’arrivée − valeur de départ",
      "valeur d’arrivée ÷ valeur de départ",
    ],
    expected: ["(variation ÷ valeur de départ) × 100"],
    comparator: "mcq_exact",
    hint: "On compare la variation à la valeur de départ.",
    explanation:
      "Définition : le pourcentage d’évolution compare la variation à la valeur de départ.\n\n" +
      "Méthode : on calcule la variation (arrivée - départ), puis on divise par la valeur de départ et on multiplie par 100.\n\n" +
      "Calcul : pourcentage = (variation ÷ départ) × 100.\n\n" +
      "Conclusion : on rapporte la variation à la valeur de départ.",
    tags: ["prop_proportionnalite", "evolution", "open"],
  },

  // ---------- PROP_PROBLEME ----------
  {
    kind: "template",
    id: "prop_probleme_tpl_3_vitesse",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 4,
    theme: "neutral",
    hint: "La distance est proportionnelle au temps à vitesse constante.",
    tags: ["prop_proportionnalite", "probleme", "vitesse", "template"],
    generate: () => genProbleme(4),
  },
  {
    kind: "template",
    id: "prop_probleme_tpl_4_recette",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 3,
    theme: "neutral",
    hint: "Produit en croix.",
    tags: ["prop_proportionnalite", "probleme", "recette", "template"],
    generate: () => genProbleme(3),
  },
  {
    kind: "fixed",
    id: "prop_probleme_fixed_1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 3,
    theme: "neutral",
    text: "5 L d’essence coûtent 10 €. Combien coûtent 8 L ?",
    format: "short",
    expected: ["16"],
    comparator: "number_equal",
    hint: "Prix d’un litre = 10 ÷ 5.",
    explanation:
      "Définition : le prix est proportionnel au volume.\n\n" +
      "Méthode : prix d’un litre = 10 ÷ 5 = 2 €.\n\n" +
      "Calcul : 8 × 2 = 16.\n\n" +
      "Conclusion : 8 L coûtent 16 €.",
    tags: ["prop_proportionnalite", "probleme"],
  },
  {
    kind: "fixed",
    id: "prop_probleme_open_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_probleme",
    difficulty: 4,
    theme: "neutral",
    text: "Explique deux méthodes pour résoudre un problème de proportionnalité.",
    format: "open",
    expected: ["coefficient", "produit en croix", "unité"],
    comparator: "contains_keyword",
    hint: "Coefficient, passage à l’unité, produit en croix.",
    explanation:
      "Définition : plusieurs méthodes résolvent un problème de proportionnalité.\n\n" +
      "Méthode : on peut utiliser le coefficient de proportionnalité, le passage à l’unité ou le produit en croix.\n\n" +
      "Calcul : chaque méthode mène au même résultat.\n\n" +
      "Conclusion : par exemple le produit en croix ou le passage à l’unité.",
    tags: ["prop_proportionnalite", "probleme", "open"],
  },

  // ---------- PROP_DEFIS ----------
  {
    kind: "fixed",
    id: "prop_defi_fixed_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_defi",
    difficulty: 4,
    theme: "neutral",
    text: "Un prix augmente de 10 % puis baisse de 10 %. Retrouve-t-on le prix de départ ?",
    format: "qcm",
    choices: ["non", "oui"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "On multiplie par 1,1 puis par 0,9.",
    explanation:
      "Définition : des évolutions successives se multiplient.\n\n" +
      "Méthode : coefficient global = 1,1 × 0,9.\n\n" +
      "Calcul : 1,1 × 0,9 = 0,99, donc le prix final est plus petit.\n\n" +
      "Conclusion : non, on ne retrouve pas le prix de départ.",
    tags: ["prop_proportionnalite", "defi", "qcm"],
  },
  {
    kind: "template",
    id: "prop_defi_tpl_1_successif",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_defi",
    difficulty: 5,
    theme: "neutral",
    hint: "On applique d’abord la première évolution, puis la seconde.",
    tags: ["prop_proportionnalite", "defi", "successif", "template"],
    generate: () => genSuccessives(true),
  },
  {
    kind: "fixed",
    id: "prop_defi_open_3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_defi",
    difficulty: 5,
    theme: "neutral",
    text: "Explique pourquoi deux évolutions en pourcentage ne s’additionnent pas toujours simplement.",
    format: "open",
    expected: ["multiplie", "coefficient", "successif"],
    comparator: "contains_keyword",
    hint: "Les coefficients multiplicateurs se multiplient.",
    explanation:
      "Définition : des évolutions successives correspondent à des coefficients multiplicateurs.\n\n" +
      "Méthode : on multiplie les coefficients au lieu d’additionner les pourcentages.\n\n" +
      "Calcul : par exemple +10 % puis +10 % donne ×1,1×1,1 = ×1,21, soit +21 % (pas +20 %).\n\n" +
      "Conclusion : on multiplie les coefficients, donc les pourcentages ne s’additionnent pas simplement.",
    tags: ["prop_proportionnalite", "defi", "open"],
  },
  // 05/10/2026 — le défi = des pourcentages SUCCESSIFS (Frédéric). « Un peu
  // difficile pour des 4e, mais ce sont des défis. »
  {
    kind: "template",
    id: "prop_defi_tpl_3_taux_global",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_defi",
    difficulty: 4,
    theme: "neutral",
    hint: "Multiplie les deux coefficients multiplicateurs, puis lis le pourcentage.",
    tags: ["pourcentage", "defi", "successif", "qcm", "template"],
    generate: () => genTauxGlobal(),
  },
  {
    kind: "template",
    id: "prop_defi_tpl_4_coeff_millieme",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_defi",
    difficulty: 4,
    theme: "neutral",
    hint: "Écris le coefficient en pourcentage (× 100), puis compare à 100 %.",
    tags: ["pourcentage", "defi", "coefficient", "template"],
    generate: () => genCoeffMillieme(),
  },
  {
    kind: "template",
    id: "prop_defi_tpl_5_retour",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_defi",
    difficulty: 5,
    theme: "neutral",
    hint: "La seconde évolution part de la NOUVELLE valeur, pas de celle du départ.",
    tags: ["pourcentage", "defi", "successif", "template"],
    generate: () => genRetour(),
  },
  {
    kind: "template",
    id: "prop_defi_tpl_6_depart",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage_defi",
    difficulty: 5,
    theme: "neutral",
    hint: "Calcule le coefficient global, puis divise la valeur finale par ce coefficient.",
    tags: ["pourcentage", "defi", "successif", "template"],
    generate: () => genDepart(),
  },

  /* =========================================================
     GÉNÉRATEURS DES ÉTOILES QUI N'AVAIENT QUE DU FIGÉ — 30/09/2026
     À ces étoiles, le coach tournait sur 2 à 4 items figés ;
     dès qu'ils étaient épuisés, il les resservait (17 à 18 répétitions sur 20).
  ========================================================= */
  {
    kind: "template",
    id: "prop_reconnaitre_tpl_etoile1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 1,
    theme: "neutral",
    hint: "Si une grandeur double, l’autre doit doubler aussi.",
    tags: ["prop_proportionnalite", "reconnaitre", "template"],
    generate: () => genReconnaitreSimple(1),
  },
  {
    kind: "template",
    id: "prop_reconnaitre_tpl_etoile3",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_reconnaitre",
    difficulty: 3,
    theme: "neutral",
    hint: "Calcule le quotient pour CHAQUE relevé : il doit être toujours le même.",
    tags: ["prop_proportionnalite", "reconnaitre", "template"],
    generate: () => genReconnaitre(3),
  },
  {
    kind: "template",
    id: "prop_table_tpl_etoile1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_table",
    difficulty: 1,
    theme: "neutral",
    hint: "Regarde par combien on multiplie dans la première ligne.",
    tags: ["prop_proportionnalite", "tableau", "template", "canvas"],
    generate: () => genTableauSimple(1),
  },
  {
    kind: "template",
    id: "prop_coeff_tpl_etoile1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_coeff",
    difficulty: 1,
    theme: "neutral",
    hint: "Coefficient = deuxième grandeur ÷ première grandeur.",
    tags: ["prop_proportionnalite", "coefficient", "template"],
    generate: () => genCoeffSimple(1),
  },
  {
    kind: "template",
    id: "prop_defi_tpl_etoile4_affirmation",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_defi",
    difficulty: 4,
    theme: "neutral",
    hint: "Refais le calcul toi-même : en proportionnalité, on multiplie, on n’ajoute pas.",
    tags: ["prop_proportionnalite", "defi", "erreur", "template"],
    generate: () => genAffirmation(2),
  },
  {
    kind: "template",
    id: "prop_defi_tpl_etoile4_comparer",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_proportionnalite",
    microId: "prop_defi",
    difficulty: 4,
    theme: "neutral",
    hint: "Ramène chaque situation à une unité avant de comparer.",
    tags: ["prop_proportionnalite", "defi", "comparaison", "template"],
    generate: () => genComparer(2),
  },
  {
    kind: "template",
    id: "prop_pourcentage_tpl_etoile1",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 1,
    theme: "neutral",
    hint: "10 %, c’est diviser par 10 ; 50 %, c’est la moitié ; 25 %, c’est le quart.",
    tags: ["prop_proportionnalite", "pourcentage", "template"],
    generate: () => genPourcentageSimple(["partie", "aide"], [10, 20, 25, 50], 1),
  },
  {
    kind: "template",
    id: "prop_pourcentage_tpl_etoile1_fraction",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_pourcentage",
    difficulty: 1,
    theme: "neutral",
    hint: "p % = p/100, puis on simplifie la fraction.",
    tags: ["prop_proportionnalite", "pourcentage", "qcm", "template"],
    generate: () => genPourcentageSimple(["fraction"], [10, 20, 25, 50, 75], 1),
  },
  {
    kind: "template",
    id: "prop_coeff_multiplicateur_tpl_etoile2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_coeff_multiplicateur",
    difficulty: 2,
    theme: "neutral",
    hint: "Hausse : 100 % + p % ; baisse : 100 % − p %. Puis divise par 100.",
    tags: ["prop_proportionnalite", "coefficient_multiplicateur", "qcm", "template"],
    generate: () => genCoeffMultSimple([10, 20, 25, 30, 40, 50]),
  },
  {
    kind: "template",
    id: "prop_evolution_tpl_etoile2",
    niveau: "4e",
    matiere: "maths",
    notionId: "prop_pourcentages",
    microId: "prop_evolution",
    difficulty: 2,
    theme: "neutral",
    hint: "Calcule d’abord p % de la valeur, puis ajoute-le ou retire-le.",
    tags: ["prop_proportionnalite", "evolution", "template"],
    generate: () => genNouvelleValeurSimple([10, 20, 25, 50]),
  },
];