// lib/tutor-v4/questionBank/4e/maths/statistiques-visuel.bank.ts
//
// ⭐⭐ 08/12/2026 — LA VERSION « VISUELLE » DU COACH 4e STATISTIQUES.
// Frédéric : « refais le coach pour qu'il y ait non pas des phrases mais des
// tableaux et graphiques à chaque question », « utilise les canvas à
// disposition », « ou courbe ».
//
// Ce qu'elle remplace (statistiques.bank.ts, gardé tel quel mais débranché de
// l'index) : les données étaient ÉCRITES dans la phrase (« Le tableau des
// résultats indique : 100 pour « électrique », 101 pour « fioul »… »), 30 à
// 70 mots à ★1-★2, une enquête racontée dès ★1, et 33 questions « fixes » de
// définition sans aucun dessin. Moyenne, médiane et fréquence n'avaient pas de
// ★1 ; « interpréter » commençait à ★3.
//
// Les règles tenues ici :
//   • CHAQUE question porte un dessin : `tableau_donnees` (tableau simple, à
//     double entrée, valeur/effectif) ou `stat_graph` (barres, bâtons,
//     camembert, COURBE). Les données sont dans le dessin, jamais dans la phrase.
//   • ★1 ≤ 12 mots, ★2 ≤ 15 mots, sans prénom ni histoire (REGLES-6E.md,
//     étendue à la 4e le 03/11). Le titre du dessin dit seulement de quoi il
//     s'agit (« Sport préféré »).
//   • À partir de ★3 : UNE phrase de contexte portée par un MÉTIER (manuels et
//     intellectuels, filles et garçons) ; La Réunion une fois sur ~28 contextes.
//   • QCM : choix tous différents, corrigés au texte exact (`mcq_exact`).
//   • Réponses ouvertes : un nombre, une seule bonne réponse (`number_equal`).
//   • Les nombres tombent juste : fréquences sur des totaux qui divisent 100,
//     moyennes entières ou au dixième, médianes au demi.
// Correcteurs : correcteurs/statistiques-visuel.ts (relisent le DESSIN et
// refont le calcul).

import type {
  TutorBankItemV4,
  TutorGeneratedQuestionV4,
  DifficultyLevel,
  QuestionTheme,
} from "@/lib/tutor-v4/types";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

type QG = TutorGeneratedQuestionV4;
type Canvas = NonNullable<QG["canvas"]>;

/* ─── Outils ─────────────────────────────────────────────────────────────── */

const ri = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(a: readonly T[]): T => a[Math.floor(Math.random() * a.length)];
const shuffle = <T,>(a: readonly T[]): T[] => melangeEnPlace([...a]);
const somme = (xs: number[]) => xs.reduce((s, v) => s + v, 0);

/** 8500 → « 8 500 », 12.5 → « 12,5 ». */
export function fr(n: number): string {
  const r = Math.round(n * 100) / 100;
  const [e, d] = String(Math.abs(r)).split(".");
  return (r < 0 ? "−" : "") + e.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? "," + d : "");
}
/** Pour `expected` : sans espace de milliers, virgule décimale. */
const rep = (n: number) => String(Math.round(n * 100) / 100).replace(".", ",");

/** k entiers DISTINCTS entre min et max (pas `pas`). */
function distincts(k: number, min: number, max: number, pas = 1): number[] {
  const pool: number[] = [];
  for (let v = min; v <= max; v += pas) pool.push(v);
  return shuffle(pool).slice(0, k);
}

export function mediane(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

const expl = (def: string, meth: string, calc: string, concl: string) =>
  `Définition : ${def}\n\nMéthode : ${meth}\n\nCalcul : ${calc}\n\nConclusion : ${concl}`;

const DEF_EFF = "l'effectif d'une catégorie est le nombre de fois où elle apparaît.";
const DEF_FREQ = "la fréquence d'une catégorie est son effectif divisé par l'effectif total.";
const DEF_MOY = "la moyenne est la somme des valeurs divisée par le nombre de valeurs.";
const DEF_MED = "la médiane partage la série rangée dans l'ordre croissant en deux groupes de même effectif.";
const DEF_ET = "l'étendue est l'écart entre la plus grande et la plus petite valeur.";

/** Un pas de graduation rond pour que chaque valeur tombe sur un trait. */
function pasPour(max: number): number {
  for (const p of [1, 2, 5, 10, 20, 50, 100]) if (max / p <= 10) return p;
  return 200;
}

/* ─── Dessins ────────────────────────────────────────────────────────────── */

function tableau(titre: string | undefined, coin: string, headers: (string | number)[], rows: { label: string; values: (string | number)[] }[]): Canvas {
  return {
    kind: "tableau_donnees",
    ...(titre ? { title: titre } : {}),
    coin,
    headers: headers.map(String),
    rows,
    display: { compact: true },
  };
}

/** Graphique. `lire` : valeurs NON écrites, à lire sur l'axe gradué. */
function graphe(
  type: "barres" | "batons" | "courbe" | "camembert",
  titre: string | undefined,
  labels: string[],
  vals: number[],
  opts: { lire?: boolean; axeY?: string; parts?: boolean; pct?: boolean } = {},
): Canvas {
  const max = Math.max(...vals);
  return {
    kind: "stat_graph",
    graphType: type,
    ...(titre ? { title: titre } : {}),
    data: labels.map((label, j) => ({ label, value: vals[j] })),
    display:
      type === "camembert"
        ? { showLabels: true, valeursParts: opts.parts ?? true, pourcentages: opts.pct ?? false }
        : {
            showLabels: true,
            showValues: !opts.lire,
            showAxis: true,
            step: pasPour(max),
            ...(opts.axeY ? { axeY: opts.axeY } : {}),
          },
    size: { width: 380, height: 230 },
  };
}

/** QCM : choix distincts, mélangés, la bonne réponse présente une fois. */
function qcm(text: string, bonne: string, leurres: string[], canvas: Canvas, explanation: string): QG {
  const autres = Array.from(new Set(leurres.filter((l) => l !== bonne))).slice(0, 3);
  return {
    text,
    format: "qcm",
    choices: shuffle([bonne, ...autres]),
    expected: [bonne],
    comparator: "mcq_exact",
    explanation,
    canvas,
  };
}

function court(text: string, valeur: number, canvas: Canvas, explanation: string, pct = false): QG {
  return {
    text,
    format: "short",
    expected: pct ? [rep(valeur), `${rep(valeur)} %`] : [rep(valeur)],
    comparator: "number_equal",
    explanation,
    canvas,
  };
}

/* ─── Données SANS contexte (★1-★2) ──────────────────────────────────────── */

type CatNeutre = { titre: string; coin: string; labels: string[] };
const CAT_NEUTRES: CatNeutre[] = [
  { titre: "Sport préféré", coin: "Sport", labels: ["foot", "basket", "tennis", "danse", "judo", "natation"] },
  { titre: "Fruit préféré", coin: "Fruit", labels: ["pomme", "banane", "fraise", "kiwi", "mangue", "poire"] },
  { titre: "Moyen de transport", coin: "Transport", labels: ["bus", "vélo", "à pied", "voiture", "train"] },
  { titre: "Instrument joué", coin: "Instrument", labels: ["piano", "guitare", "violon", "batterie", "flûte"] },
  { titre: "Animal préféré", coin: "Animal", labels: ["chat", "chien", "lapin", "cheval", "poisson"] },
  { titre: "Couleur préférée", coin: "Couleur", labels: ["bleu", "rouge", "vert", "noir", "jaune"] },
  { titre: "Saison préférée", coin: "Saison", labels: ["été", "hiver", "printemps", "automne"] },
  { titre: "Boisson préférée", coin: "Boisson", labels: ["eau", "jus", "lait", "thé", "sirop"] },
];

const LETTRES = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
const JOURS = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];
const MOIS = ["janv.", "févr.", "mars", "avril", "mai", "juin", "juil.", "août"];

/* ─── Données AVEC métier (★3 et plus) ───────────────────────────────────── */

type CatMetier = { phrase: string; titre: string; coin: string; individus: string; labels: string[] };
const CAT_METIERS: CatMetier[] = [
  { phrase: "Une libraire classe les livres vendus samedi.", titre: "Livres vendus", coin: "Genre", individus: "livres", labels: ["roman", "BD", "manga", "album", "polar"] },
  { phrase: "Un fleuriste compte les bouquets vendus cette semaine.", titre: "Bouquets vendus", coin: "Fleur", individus: "bouquets", labels: ["roses", "tulipes", "lys", "pivoines"] },
  { phrase: "Une vétérinaire compte les animaux soignés ce mois-ci.", titre: "Animaux soignés", coin: "Animal", individus: "animaux", labels: ["chats", "chiens", "lapins", "oiseaux"] },
  { phrase: "Un cuisinier de cantine compte les plats choisis à midi.", titre: "Plats choisis", coin: "Plat", individus: "plats", labels: ["pâtes", "poisson", "poulet", "légumes"] },
  { phrase: "Une garagiste compte les réparations du mois.", titre: "Réparations", coin: "Réparation", individus: "réparations", labels: ["freins", "pneus", "moteur", "vidange"] },
  { phrase: "Un guide de musée compte les visiteurs de chaque salle.", titre: "Visiteurs par salle", coin: "Salle", individus: "visiteurs", labels: ["Égypte", "Rome", "Moyen Âge", "peinture"] },
  { phrase: "Une ingénieure du son classe les morceaux d'un festival.", titre: "Morceaux joués", coin: "Style", individus: "morceaux", labels: ["rock", "rap", "jazz", "électro", "reggae"] },
  { phrase: "Un soigneur de zoo compte les repas donnés dans la journée.", titre: "Repas donnés", coin: "Animal", individus: "repas", labels: ["singes", "lions", "girafes", "ours"] },
  { phrase: "Une coiffeuse compte ses prestations de la semaine.", titre: "Prestations", coin: "Prestation", individus: "prestations", labels: ["coupe", "couleur", "brushing", "tresses"] },
  { phrase: "Un électricien compte ses interventions du mois.", titre: "Interventions", coin: "Type", individus: "interventions", labels: ["prises", "lampes", "tableau", "alarmes"] },
  { phrase: "Une ornithologue compte les oiseaux d'un étang.", titre: "Oiseaux observés", coin: "Oiseau", individus: "oiseaux", labels: ["canards", "hérons", "cygnes", "foulques"] },
  { phrase: "Un primeur compte ses cagettes de fruits livrées.", titre: "Cagettes livrées", coin: "Fruit", individus: "cagettes", labels: ["pommes", "poires", "oranges", "raisin"] },
  { phrase: "Une sage-femme classe les naissances du mois par jour.", titre: "Naissances", coin: "Moment", individus: "naissances", labels: ["matin", "après-midi", "soir", "nuit"] },
  { phrase: "Un moniteur d'auto-école compte les leçons de la semaine.", titre: "Leçons données", coin: "Leçon", individus: "leçons", labels: ["ville", "autoroute", "créneau", "nuit"] },
];

type SerieMetier = {
  phrase: string;
  titre: string;
  /** « °C », « kg »… ; vide pour un nombre de choses. */
  u: string;
  axeY: string;
  labels: string[];
  /** ce que compte chaque étiquette : « jours », « mois »… */
  quoi: string;
  min: number;
  max: number;
  theme?: QuestionTheme;
};
const SERIES_METIERS: SerieMetier[] = [
  { phrase: "Une météorologue relève la température à midi.", titre: "Température à midi", u: " °C", axeY: "°C", labels: JOURS, quoi: "jours", min: 8, max: 28 },
  { phrase: "Un boulanger compte ses baguettes vendues chaque jour.", titre: "Baguettes vendues", u: "", axeY: "baguettes", labels: JOURS, quoi: "jours", min: 120, max: 300 },
  { phrase: "Un vétérinaire pèse les chatons d'une portée.", titre: "Masse des chatons", u: " g", axeY: "g", labels: ["C1", "C2", "C3", "C4", "C5", "C6", "C7"], quoi: "chatons", min: 85, max: 130 },
  { phrase: "Une maraîchère pèse sa récolte de tomates chaque semaine.", titre: "Récolte de tomates", u: " kg", axeY: "kg", labels: ["S1", "S2", "S3", "S4", "S5", "S6", "S7"], quoi: "semaines", min: 20, max: 60 },
  { phrase: "Un infirmier mesure le pouls d'un patient chaque heure.", titre: "Pouls du patient", u: " battements", axeY: "batt./min", labels: ["8 h", "9 h", "10 h", "11 h", "12 h", "13 h", "14 h"], quoi: "mesures", min: 60, max: 95 },
  { phrase: "Une ingénieure du son mesure le bruit pendant un concert.", titre: "Niveau sonore", u: " dB", axeY: "dB", labels: ["20 h", "21 h", "22 h", "23 h", "0 h", "1 h", "2 h"], quoi: "mesures", min: 78, max: 105 },
  { phrase: "Une coiffeuse compte ses clients chaque jour.", titre: "Clients par jour", u: "", axeY: "clients", labels: JOURS, quoi: "jours", min: 6, max: 25 },
  { phrase: "Un mécanicien compte les voitures réparées chaque mois.", titre: "Voitures réparées", u: "", axeY: "voitures", labels: MOIS, quoi: "mois", min: 10, max: 45 },
  { phrase: "Une hydrologue mesure la pluie tombée chaque mois.", titre: "Pluie du mois", u: " mm", axeY: "mm", labels: MOIS, quoi: "mois", min: 20, max: 120 },
  { phrase: "Une basketteuse compte ses points à chaque match.", titre: "Points marqués", u: " points", axeY: "points", labels: ["M1", "M2", "M3", "M4", "M5", "M6", "M7"], quoi: "matchs", min: 4, max: 30 },
  { phrase: "Un libraire compte les livres vendus chaque jour.", titre: "Livres vendus", u: "", axeY: "livres", labels: JOURS, quoi: "jours", min: 20, max: 80 },
  { phrase: "Un cycliste note la distance de chaque sortie.", titre: "Distance par sortie", u: " km", axeY: "km", labels: ["S1", "S2", "S3", "S4", "S5", "S6", "S7"], quoi: "sorties", min: 20, max: 90 },
  { phrase: "Une électricienne relève la consommation d'une maison.", titre: "Consommation", u: " kWh", axeY: "kWh", labels: MOIS, quoi: "mois", min: 150, max: 400 },
  { phrase: "Un menuisier compte les chaises fabriquées chaque semaine.", titre: "Chaises fabriquées", u: "", axeY: "chaises", labels: ["S1", "S2", "S3", "S4", "S5", "S6", "S7"], quoi: "semaines", min: 8, max: 30 },
  { phrase: "Une guide compte les randonneurs du piton de la Fournaise, à La Réunion.", titre: "Randonneurs", u: "", axeY: "randonneurs", labels: JOURS, quoi: "jours", min: 30, max: 90, theme: "reunion" },
];

type DiscreteMetier = { phrase: string; coin: string; individus: string; valeurs: number[]; motValeur: string };
const DISCRETES_METIERS: DiscreteMetier[] = [
  { phrase: "Un entraîneur de foot note les buts marqués à chaque match.", coin: "Buts", individus: "matchs", valeurs: [0, 1, 2, 3, 4], motValeur: "buts" },
  { phrase: "Une professeure note les résultats d'un quiz sur 5.", coin: "Note", individus: "élèves", valeurs: [1, 2, 3, 4, 5], motValeur: "points" },
  { phrase: "Un pêcheur compte les poissons pris à chaque sortie.", coin: "Poissons", individus: "sorties", valeurs: [0, 1, 2, 3, 4], motValeur: "poissons" },
  { phrase: "Une bibliothécaire compte les livres empruntés par élève.", coin: "Livres", individus: "élèves", valeurs: [0, 1, 2, 3, 4], motValeur: "livres" },
  { phrase: "Un moniteur de surf compte les chutes de chaque élève.", coin: "Chutes", individus: "élèves", valeurs: [1, 2, 3, 4, 5], motValeur: "chutes" },
  { phrase: "Une agente immobilière note le nombre de pièces des logements vendus.", coin: "Pièces", individus: "logements", valeurs: [1, 2, 3, 4, 5], motValeur: "pièces" },
];

/** Totaux qui divisent 100 : la fréquence tombe juste en décimal et en %. */
const TOTAUX = [20, 25, 50];

/** k effectifs distincts de somme T (chacun ≥ 2). */
function effectifsDeSomme(k: number, T: number): number[] {
  for (let essai = 0; essai < 500; essai++) {
    const xs = Array.from({ length: k - 1 }, () => ri(2, Math.floor((2 * T) / k)));
    const last = T - somme(xs);
    const all = [...xs, last];
    if (last >= 2 && new Set(all).size === k) return all;
  }
  return Array.from({ length: k }, (_, i) => (i < k - 1 ? Math.floor(T / k) + i : 0)).map((v, i, a) => (i === k - 1 ? T - somme(a.slice(0, -1)) : v));
}

/** n valeurs de [min, max] dont la moyenne est entière (ou au dixième si `dixieme`). */
function serieMoyenneJuste(n: number, min: number, max: number, dixieme = false): number[] {
  for (let essai = 0; essai < 2000; essai++) {
    const xs = Array.from({ length: n }, () => ri(min, max));
    const m = somme(xs) / n;
    if (Number.isInteger(m) || (dixieme && Number.isInteger(m * 10))) return xs;
  }
  return Array.from({ length: n }, () => min);
}

/* ═══════════════════════════════════════════════════════════════════════════
   LIRE UN TABLEAU
   ═══════════════════════════════════════════════════════════════════════════ */

function genLireTableau1(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, ri(4, 5));
  const vals = distincts(labels.length, 3, 30);
  const i = ri(0, labels.length - 1);
  return court(
    `Lis le tableau. Quel est l'effectif de « ${labels[i]} » ?`,
    vals[i],
    tableau(C.titre, C.coin, labels, [{ label: "Effectif", values: vals }]),
    expl(DEF_EFF, `on lit la case sous « ${labels[i]} ».`, `effectif de « ${labels[i]} » : ${vals[i]}.`, `l'effectif est ${vals[i]}.`),
  );
}

function genLireTableauMax(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = distincts(4, 3, 30);
  const plusGrand = Math.random() < 0.5;
  const i = vals.indexOf(plusGrand ? Math.max(...vals) : Math.min(...vals));
  return qcm(
    `Lis le tableau. Quelle catégorie a le plus ${plusGrand ? "grand" : "petit"} effectif ?`,
    labels[i],
    labels.filter((_, j) => j !== i),
    tableau(C.titre, C.coin, labels, [{ label: "Effectif", values: vals }]),
    expl(DEF_EFF, `on compare les nombres de la ligne « Effectif ».`, `le plus ${plusGrand ? "grand" : "petit"} est ${vals[i]}, sous « ${labels[i]} ».`, `c'est « ${labels[i]} ».`),
  );
}

function genLireTableauDouble(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const f = distincts(4, 2, 15);
  const g = distincts(4, 2, 15);
  const i = ri(0, 3);
  const garcons = Math.random() < 0.5;
  const v = garcons ? g[i] : f[i];
  return court(
    `Combien de ${garcons ? "garçons" : "filles"} ont choisi « ${labels[i]} » ?`,
    v,
    tableau(C.titre, C.coin, labels, [
      { label: "Filles", values: f },
      { label: "Garçons", values: g },
    ]),
    expl(DEF_EFF, `on croise la ligne « ${garcons ? "Garçons" : "Filles"} » et la colonne « ${labels[i]} ».`, `la case vaut ${v}.`, `${v} ${garcons ? "garçons" : "filles"}.`),
  );
}

function genLireTableauDoubleTotal(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const f = distincts(4, 2, 15);
  const g = distincts(4, 2, 15);
  const i = ri(0, 3);
  return court(
    `Combien d'élèves ont choisi « ${labels[i]} » en tout ?`,
    f[i] + g[i],
    tableau(C.titre, C.coin, labels, [
      { label: "Filles", values: f },
      { label: "Garçons", values: g },
    ]),
    expl(DEF_EFF, `on additionne les deux cases de la colonne « ${labels[i]} ».`, `${f[i]} + ${g[i]} = ${f[i] + g[i]}.`, `${f[i] + g[i]} élèves.`),
  );
}

function genLireTableauValeurEffectif(): QG {
  const depart = pick([0, 1, 10]);
  const vs = [0, 1, 2, 3, 4].map((x) => x + depart);
  const es = distincts(5, 1, 12);
  const i = ri(0, 4);
  return court(
    `Lis le tableau. Quel est l'effectif de la valeur ${vs[i]} ?`,
    es[i],
    tableau(undefined, "Valeur", vs, [{ label: "Effectif", values: es }]),
    expl(DEF_EFF, `on cherche ${vs[i]} sur la ligne des valeurs, puis on lit la case du dessous.`, `effectif de ${vs[i]} : ${es[i]}.`, `l'effectif est ${es[i]}.`),
  );
}

function genLireTableauMetier(): QG {
  const C = pick(CAT_METIERS);
  const labels = shuffle(C.labels).slice(0, 4);
  const sam = distincts(4, 3, 25);
  const dim = distincts(4, 3, 25);
  const i = ri(0, 3);
  const j = ri(0, 1);
  const v = j ? dim[i] : sam[i];
  return court(
    `${C.phrase} Combien de ${C.individus} « ${labels[i]} » le ${j ? "dimanche" : "samedi"} ?`,
    v,
    tableau(C.titre, C.coin, labels, [
      { label: "Samedi", values: sam },
      { label: "Dimanche", values: dim },
    ]),
    expl(DEF_EFF, `on croise la ligne « ${j ? "Dimanche" : "Samedi"} » et la colonne « ${labels[i]} ».`, `la case vaut ${v}.`, `${v} ${C.individus}.`),
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LIRE UN GRAPHIQUE (barres, bâtons, courbe, camembert)
   ═══════════════════════════════════════════════════════════════════════════ */

/** Valeurs à LIRE sur l'axe : multiples du pas, distinctes. */
function valeursLisibles(k: number): number[] {
  const pas = pick([1, 2, 5]);
  return distincts(k, pas, pas * 10, pas);
}

function genLireBarres(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = valeursLisibles(4);
  const i = ri(0, 3);
  return court(
    `Lis le graphique. Quel est l'effectif de « ${labels[i]} » ?`,
    vals[i],
    graphe("barres", C.titre, labels, vals, { lire: true, axeY: "effectif" }),
    expl(DEF_EFF, `on suit le haut de la barre « ${labels[i]} » jusqu'à l'axe gradué.`, `la barre arrive à ${vals[i]}.`, `l'effectif est ${vals[i]}.`),
  );
}

function genBarresMin(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = valeursLisibles(4);
  const haute = Math.random() < 0.5;
  const i = vals.indexOf(haute ? Math.max(...vals) : Math.min(...vals));
  return qcm(
    `Lis le graphique. Quelle barre est la plus ${haute ? "haute" : "basse"} ?`,
    labels[i],
    labels.filter((_, j) => j !== i),
    graphe("barres", C.titre, labels, vals, { lire: true, axeY: "effectif" }),
    expl(DEF_EFF, `on compare les hauteurs des barres.`, `la barre « ${labels[i]} » monte à ${vals[i]}.`, `c'est « ${labels[i]} ».`),
  );
}

function genCourbeLire(): QG {
  const n = ri(5, 7);
  const labels = MOIS.slice(0, n);
  const vals = Array.from({ length: n }, () => valeursLisibles(1)[0]);
  const pas = pasPour(Math.max(...vals));
  const vs = vals.map((v) => Math.max(pas, Math.round(v / pas) * pas));
  const i = ri(0, n - 1);
  return court(
    `Lis la courbe. Quelle est la valeur en « ${labels[i]} » ?`,
    vs[i],
    graphe("courbe", "Relevé mensuel", labels, vs, { lire: true }),
    expl("une courbe relie les valeurs d'une série dans l'ordre.", `on part de « ${labels[i]} », on monte jusqu'au point, puis on lit l'axe.`, `le point est à ${vs[i]}.`, `la valeur est ${vs[i]}.`),
  );
}

function genCourbeMax(): QG {
  const n = 6;
  const labels = MOIS.slice(0, n);
  const vals = distincts(n, 5, 60);
  const haut = Math.random() < 0.5;
  const i = vals.indexOf(haut ? Math.max(...vals) : Math.min(...vals));
  return qcm(
    `Lis la courbe. Quel mois a la plus ${haut ? "grande" : "petite"} valeur ?`,
    labels[i],
    shuffle(labels.filter((_, j) => j !== i)).slice(0, 3),
    graphe("courbe", "Relevé mensuel", labels, vals, { lire: false }),
    expl("une courbe relie les valeurs d'une série dans l'ordre.", `on cherche le point le plus ${haut ? "haut" : "bas"}.`, `il est en « ${labels[i]} », à ${vals[i]}.`, `c'est « ${labels[i]} ».`),
  );
}

function genBatonsEcart(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = valeursLisibles(4);
  const [i, j] = shuffle([0, 1, 2, 3]).slice(0, 2).sort((a, b) => vals[b] - vals[a]);
  return court(
    `De combien « ${labels[i]} » dépasse-t-il « ${labels[j]} » ?`,
    vals[i] - vals[j],
    graphe("batons", C.titre, labels, vals, { lire: true, axeY: "effectif" }),
    expl(DEF_EFF, `on lit les deux bâtons, puis on soustrait.`, `${vals[i]} − ${vals[j]} = ${vals[i] - vals[j]}.`, `l'écart est ${vals[i] - vals[j]}.`),
  );
}

function genCourbeMetierEcart(): QG {
  const S = pick(SERIES_METIERS);
  const n = ri(5, 7);
  const labels = S.labels.slice(0, n);
  const vals = distincts(n, S.min, S.max);
  const i = ri(0, n - 2);
  const d = Math.abs(vals[i + 1] - vals[i]);
  return court(
    `${S.phrase} Quel écart entre « ${labels[i]} » et « ${labels[i + 1]} » ?`,
    d,
    graphe("courbe", S.titre, labels, vals, { axeY: S.axeY }),
    expl("une courbe montre comment une valeur évolue.", `on lit les deux points, puis on fait la plus grande moins la plus petite.`, `${Math.max(vals[i], vals[i + 1])} − ${Math.min(vals[i], vals[i + 1])} = ${d}.`, `l'écart est ${d}${S.u}.`),
  );
}

function genCamembertTotal(): QG {
  const C = pick(CAT_METIERS);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = distincts(4, 4, 30);
  const T = somme(vals);
  return court(
    `${C.phrase} Combien de ${C.individus} en tout ?`,
    T,
    graphe("camembert", C.titre, labels, vals, { parts: true }),
    expl("chaque part du diagramme circulaire porte un effectif.", `on additionne toutes les parts.`, `${vals.join(" + ")} = ${T}.`, `${T} ${C.individus} en tout.`),
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   EFFECTIFS
   ═══════════════════════════════════════════════════════════════════════════ */

function genTotalTableau(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = distincts(4, 2, 20);
  const T = somme(vals);
  return court(
    `Lis le tableau. Quel est l'effectif total ?`,
    T,
    tableau(C.titre, C.coin, labels, [{ label: "Effectif", values: vals }]),
    expl("l'effectif total est la somme de tous les effectifs.", `on additionne la ligne « Effectif ».`, `${vals.join(" + ")} = ${T}.`, `l'effectif total est ${T}.`),
  );
}

function genCompterValeur(): QG {
  const n = ri(9, 10);
  const xs = Array.from({ length: n }, () => ri(1, 5));
  const v = pick(xs);
  const k = xs.filter((x) => x === v).length;
  return court(
    `Combien de fois la valeur ${v} apparaît-elle ?`,
    k,
    tableau("Relevé", "N°", xs.map((_, j) => j + 1), [{ label: "Valeur", values: xs }]),
    expl(DEF_EFF, `on parcourt la ligne et on compte les ${v}.`, `on trouve ${k} fois la valeur ${v}.`, `l'effectif de ${v} est ${k}.`),
  );
}

function genTotalGraphe(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = distincts(4, 2, 20);
  const T = somme(vals);
  return court(
    `Quel est l'effectif total représenté ?`,
    T,
    graphe("barres", C.titre, labels, vals, { axeY: "effectif" }),
    expl("l'effectif total est la somme de tous les effectifs.", `on additionne les valeurs des barres.`, `${vals.join(" + ")} = ${T}.`, `l'effectif total est ${T}.`),
  );
}

function genEffectifManquant(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = distincts(4, 3, 20);
  const T = somme(vals);
  const i = ri(0, 3);
  const cells: (string | number)[] = vals.map((v, j) => (j === i ? "?" : v));
  return court(
    `Quel nombre remplace « ? » dans le tableau ?`,
    vals[i],
    tableau(C.titre, C.coin, [...labels, "Total"], [{ label: "Effectif", values: [...cells, T] }]),
    expl("l'effectif total est la somme de tous les effectifs.", `on retire du total les effectifs connus.`, `${T} − (${vals.filter((_, j) => j !== i).join(" + ")}) = ${vals[i]}.`, `« ? » vaut ${vals[i]}.`),
  );
}

function genAuMoinsMetier(): QG {
  const D = pick(DISCRETES_METIERS);
  const es = D.valeurs.map(() => ri(1, 9));
  const seuil = D.valeurs[ri(1, D.valeurs.length - 2)];
  const k = somme(es.filter((_, j) => D.valeurs[j] >= seuil));
  return court(
    `${D.phrase} Combien de ${D.individus} avec au moins ${seuil} ${D.motValeur} ?`,
    k,
    graphe("batons", undefined, D.valeurs.map(String), es, { axeY: D.individus }),
    expl(DEF_EFF, `« au moins ${seuil} » : ${seuil} ou plus ; on additionne ces bâtons.`, `${es.filter((_, j) => D.valeurs[j] >= seuil).join(" + ")} = ${k}.`, `${k} ${D.individus}.`),
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FRÉQUENCES
   ═══════════════════════════════════════════════════════════════════════════ */

function tirerFreq(k: number) {
  const T = pick(TOTAUX);
  const vals = effectifsDeSomme(k, T);
  return { T, vals };
}

function genFreqDecimal(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 3);
  const { T, vals } = tirerFreq(3);
  const i = ri(0, 2);
  const f = vals[i] / T;
  return court(
    `Écris la fréquence de « ${labels[i]} » en nombre décimal.`,
    f,
    tableau(C.titre, C.coin, [...labels, "Total"], [{ label: "Effectif", values: [...vals, T] }]),
    expl(DEF_FREQ, `on divise l'effectif de « ${labels[i]} » par le total.`, `${vals[i]} ÷ ${T} = ${fr(f)}.`, `la fréquence est ${fr(f)}.`),
  );
}

function genFreqPct(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const { T, vals } = tirerFreq(4);
  const i = ri(0, 3);
  const p = (vals[i] * 100) / T;
  return court(
    `Quelle est la fréquence de « ${labels[i]} », en pourcentage ?`,
    p,
    tableau(C.titre, C.coin, [...labels, "Total"], [{ label: "Effectif", values: [...vals, T] }]),
    expl(DEF_FREQ, `on divise par le total, puis on multiplie par 100.`, `${vals[i]} ÷ ${T} = ${fr(vals[i] / T)}, soit ${fr(p)} %.`, `la fréquence est ${fr(p)} %.`),
    true,
  );
}

function genFreqQcmGraphe(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const { T, vals } = tirerFreq(4);
  const i = ri(0, 3);
  const f = vals[i] / T;
  const leurres = [vals[i] / 100, (T - vals[i]) / T, vals[i] / 10, (vals[i] + 1) / T, vals[i] / (T - vals[i]), 1 / vals[i]]
    .map((x) => Math.round(x * 100) / 100)
    .filter((x) => x > 0 && x !== Math.round(f * 100) / 100 && x !== vals[i])
    .map(fr);
  return qcm(
    `Quelle est la fréquence de « ${labels[i]} » ?`,
    fr(f),
    leurres,
    graphe("barres", `${C.titre} (total ${T})`, labels, vals, { axeY: "effectif" }),
    expl(DEF_FREQ, `on divise l'effectif de « ${labels[i]} » par le total ${T}.`, `${vals[i]} ÷ ${T} = ${fr(f)}.`, `la fréquence est ${fr(f)}.`),
  );
}

function genFreqMetier(): QG {
  const C = pick(CAT_METIERS);
  const labels = shuffle(C.labels).slice(0, 4);
  const { T, vals } = tirerFreq(4);
  const i = ri(0, 3);
  const p = (vals[i] * 100) / T;
  return court(
    `${C.phrase} Quel pourcentage des ${C.individus} pour « ${labels[i]} » ?`,
    p,
    graphe("barres", C.titre, labels, vals, { axeY: C.individus }),
    expl(DEF_FREQ, `on calcule le total, puis on divise et on multiplie par 100.`, `total : ${vals.join(" + ")} = ${T} ; ${vals[i]} ÷ ${T} = ${fr(vals[i] / T)}, soit ${fr(p)} %.`, `${fr(p)} %.`),
    true,
  );
}

function genFreqDeuxCats(): QG {
  const C = pick(CAT_METIERS);
  const labels = shuffle(C.labels).slice(0, 4);
  const { T, vals } = tirerFreq(4);
  const [i, j] = shuffle([0, 1, 2, 3]).slice(0, 2);
  const p = ((vals[i] + vals[j]) * 100) / T;
  return court(
    `${C.phrase} Quel pourcentage pour « ${labels[i]} » et « ${labels[j]} » réunis ?`,
    p,
    tableau(C.titre, C.coin, labels, [{ label: "Effectif", values: vals }]),
    expl(DEF_FREQ, `on additionne les deux effectifs, puis on divise par le total.`, `total : ${T} ; (${vals[i]} + ${vals[j]}) ÷ ${T} = ${fr((vals[i] + vals[j]) / T)}, soit ${fr(p)} %.`, `${fr(p)} %.`),
    true,
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MOYENNE
   ═══════════════════════════════════════════════════════════════════════════ */

function genMoyenneTableau(): QG {
  const n = ri(3, 4);
  const xs = serieMoyenneJuste(n, 2, 20);
  const m = somme(xs) / n;
  return court(
    `Calcule la moyenne de ces valeurs.`,
    m,
    tableau(undefined, "Série", LETTRES.slice(0, n), [{ label: "Valeur", values: xs }]),
    expl(DEF_MOY, `on additionne les ${n} valeurs, puis on divise par ${n}.`, `(${xs.join(" + ")}) ÷ ${n} = ${somme(xs)} ÷ ${n} = ${fr(m)}.`, `la moyenne est ${fr(m)}.`),
  );
}

function genMoyenneBarres(): QG {
  const n = ri(4, 5);
  const xs = serieMoyenneJuste(n, 4, 30);
  const m = somme(xs) / n;
  return court(
    `Calcule la moyenne des valeurs du graphique.`,
    m,
    graphe("barres", undefined, LETTRES.slice(0, n), xs),
    expl(DEF_MOY, `on additionne les ${n} valeurs, puis on divise par ${n}.`, `(${xs.join(" + ")}) ÷ ${n} = ${somme(xs)} ÷ ${n} = ${fr(m)}.`, `la moyenne est ${fr(m)}.`),
  );
}

function genMoyenneMetier(): QG {
  const S = pick(SERIES_METIERS);
  const n = ri(5, 7);
  const xs = serieMoyenneJuste(n, S.min, S.max, true);
  const m = somme(xs) / n;
  return court(
    `${S.phrase} Calcule la moyenne de la série.`,
    m,
    graphe(pick(["courbe", "barres"] as const), S.titre, S.labels.slice(0, n), xs, { axeY: S.axeY }),
    expl(DEF_MOY, `on additionne les ${n} valeurs, puis on divise par ${n}.`, `(${xs.join(" + ")}) ÷ ${n} = ${somme(xs)} ÷ ${n} = ${fr(m)}.`, `la moyenne est ${fr(m)}${S.u}.`),
  );
}

/** Tableau valeur/effectif dont la moyenne tombe au dixième. */
function tirerPondere(valeurs: number[]) {
  for (let essai = 0; essai < 2000; essai++) {
    const es = valeurs.map(() => ri(1, 9));
    const N = somme(es);
    const S = somme(es.map((e, j) => e * valeurs[j]));
    if (Number.isInteger((S * 10) / N)) return { es, N, S, m: S / N };
  }
  const es = valeurs.map(() => 2);
  return { es, N: somme(es), S: 2 * somme(valeurs), m: somme(valeurs) / valeurs.length };
}

function genMoyennePonderee(): QG {
  const D = pick(DISCRETES_METIERS);
  const { es, N, S, m } = tirerPondere(D.valeurs);
  return court(
    `${D.phrase} Calcule le nombre moyen de ${D.motValeur}.`,
    m,
    tableau(undefined, D.coin, D.valeurs, [{ label: "Effectif", values: es }]),
    expl(DEF_MOY, `chaque valeur compte autant de fois que son effectif.`, `(${D.valeurs.map((v, j) => `${v} × ${es[j]}`).join(" + ")}) ÷ ${N} = ${S} ÷ ${N} = ${fr(m)}.`, `la moyenne est ${fr(m)} ${D.motValeur}.`),
  );
}

function genMoyenneManquante(): QG {
  const S = pick(SERIES_METIERS);
  const n = ri(4, 5);
  for (let essai = 0; essai < 500; essai++) {
    const xs = Array.from({ length: n }, () => ri(S.min, S.max));
    const m = ri(S.min + 2, S.max - 2);
    const x = m * n - somme(xs.slice(0, -1));
    if (x < S.min || x > S.max) continue;
    xs[n - 1] = x;
    const cells: (string | number)[] = xs.map((v, j) => (j === n - 1 ? "?" : v));
    return court(
      `${S.phrase} La moyenne vaut ${m}${S.u}. Que vaut « ? » ?`,
      x,
      tableau(S.titre, S.quoi.charAt(0).toUpperCase() + S.quoi.slice(1), S.labels.slice(0, n), [{ label: S.axeY, values: cells }]),
      expl(DEF_MOY, `la somme des ${n} valeurs vaut ${m} × ${n} ; on retire les valeurs connues.`, `${m} × ${n} = ${m * n} ; ${m * n} − ${somme(xs.slice(0, -1))} = ${x}.`, `« ? » vaut ${x}${S.u}.`),
    );
  }
  return genMoyenneMetier();
}

/* ═══════════════════════════════════════════════════════════════════════════
   MÉDIANE
   ═══════════════════════════════════════════════════════════════════════════ */

function genMedianeRangee(): QG {
  const xs = distincts(5, 2, 30).sort((a, b) => a - b);
  return court(
    `La série est rangée. Quelle est sa médiane ?`,
    xs[2],
    tableau(undefined, "Série", LETTRES.slice(0, 5), [{ label: "Valeur", values: xs }]),
    expl(DEF_MED, `5 valeurs rangées : la médiane est la 3e.`, `${xs.join(" ; ")} → la 3e est ${xs[2]}.`, `la médiane est ${xs[2]}.`),
  );
}

function genMedianeNonRangee(): QG {
  const n = pick([5, 7]);
  const xs = Array.from({ length: n }, () => ri(2, 30));
  const s = [...xs].sort((a, b) => a - b);
  const med = mediane(xs);
  return court(
    `Range la série, puis donne sa médiane.`,
    med,
    tableau(undefined, "Série", LETTRES.slice(0, n), [{ label: "Valeur", values: xs }]),
    expl(DEF_MED, `on range les ${n} valeurs ; la médiane est la ${(n + 1) / 2}e.`, `rangée : ${s.join(" ; ")} → ${med}.`, `la médiane est ${med}.`),
  );
}

function genMedianeMetier(): QG {
  const S = pick(SERIES_METIERS);
  const n = 6;
  const xs = Array.from({ length: n }, () => ri(S.min, S.max));
  const s = [...xs].sort((a, b) => a - b);
  const med = mediane(xs);
  return court(
    `${S.phrase} Quelle est la médiane de la série ?`,
    med,
    graphe(pick(["courbe", "barres"] as const), S.titre, S.labels.slice(0, n), xs, { axeY: S.axeY }),
    expl(DEF_MED, `6 valeurs : on range, puis on fait la moyenne de la 3e et de la 4e.`, `rangée : ${s.join(" ; ")} → (${s[2]} + ${s[3]}) ÷ 2 = ${fr(med)}.`, `la médiane est ${fr(med)}${S.u}.`),
  );
}

function genMedianeEffectifs(): QG {
  const D = pick(DISCRETES_METIERS);
  let es: number[] = [];
  do es = D.valeurs.map(() => ri(1, 7));
  while (somme(es) % 2 === 0);
  const N = somme(es);
  const r = (N + 1) / 2;
  let cumul = 0;
  let med = D.valeurs[0];
  for (let j = 0; j < es.length; j++) {
    cumul += es[j];
    if (cumul >= r) {
      med = D.valeurs[j];
      break;
    }
  }
  return court(
    `${D.phrase} Quelle est la médiane de la série ?`,
    med,
    tableau(undefined, D.coin, D.valeurs, [{ label: "Effectif", values: es }]),
    expl(DEF_MED, `${N} valeurs : la médiane est la ${r}e ; on cumule les effectifs.`, `effectifs cumulés : ${es.map((_, j) => somme(es.slice(0, j + 1))).join(" ; ")} → la ${r}e valeur est ${med}.`, `la médiane est ${med} ${D.motValeur}.`),
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ÉTENDUE
   ═══════════════════════════════════════════════════════════════════════════ */

function genEtendueTableau(): QG {
  const xs = distincts(5, 2, 40);
  const e = Math.max(...xs) - Math.min(...xs);
  return court(
    `Calcule l'étendue de cette série.`,
    e,
    tableau(undefined, "Série", LETTRES.slice(0, 5), [{ label: "Valeur", values: xs }]),
    expl(DEF_ET, `plus grande valeur moins plus petite valeur.`, `${Math.max(...xs)} − ${Math.min(...xs)} = ${e}.`, `l'étendue est ${e}.`),
  );
}

function genEtendueBarres(): QG {
  const n = ri(4, 6);
  const xs = distincts(n, 2, 50);
  const e = Math.max(...xs) - Math.min(...xs);
  return court(
    `Quelle est l'étendue des valeurs du graphique ?`,
    e,
    graphe("barres", undefined, LETTRES.slice(0, n), xs),
    expl(DEF_ET, `on repère la barre la plus haute et la plus basse.`, `${Math.max(...xs)} − ${Math.min(...xs)} = ${e}.`, `l'étendue est ${e}.`),
  );
}

function genEtendueMetier(): QG {
  const S = pick(SERIES_METIERS);
  const n = ri(5, 7);
  const xs = Array.from({ length: n }, () => ri(S.min, S.max));
  const e = Math.max(...xs) - Math.min(...xs);
  return court(
    `${S.phrase} Quelle est l'étendue de la série ?`,
    e,
    graphe("courbe", S.titre, S.labels.slice(0, n), xs, { axeY: S.axeY }),
    expl(DEF_ET, `on repère le point le plus haut et le plus bas.`, `${Math.max(...xs)} − ${Math.min(...xs)} = ${e}.`, `l'étendue est ${e}${S.u}.`),
  );
}

/** Deux séries de 5 valeurs, même moyenne, étendues différentes. */
function deuxSeries() {
  for (let essai = 0; essai < 3000; essai++) {
    const m = ri(8, 15);
    const a = Array.from({ length: 4 }, () => ri(m - 3, m + 3));
    const b = Array.from({ length: 4 }, () => ri(m - 8, m + 8));
    const xa = 5 * m - somme(a);
    const xb = 5 * m - somme(b);
    if (xa < 1 || xb < 1 || xa > 30 || xb > 30) continue;
    const A = [...a, xa];
    const B = [...b, xb];
    const eA = Math.max(...A) - Math.min(...A);
    const eB = Math.max(...B) - Math.min(...B);
    if (Math.abs(eA - eB) < 4) continue;
    return Math.random() < 0.5 ? { A, B, eA, eB, m } : { A: B, B: A, eA: eB, eB: eA, m };
  }
  return { A: [10, 10, 10, 10, 10], B: [2, 6, 10, 14, 18], eA: 0, eB: 16, m: 10 };
}

function genDispersionDeuxSeries(): QG {
  const { A, B, eA, eB } = deuxSeries();
  const bonne = eA > eB ? "la série A" : "la série B";
  return qcm(
    `Même moyenne. Quelle série est la plus dispersée ?`,
    bonne,
    [eA > eB ? "la série B" : "la série A", "elles sont aussi dispersées"],
    tableau(undefined, "Série", [1, 2, 3, 4, 5], [
      { label: "A", values: A },
      { label: "B", values: B },
    ]),
    expl(DEF_ET, `on compare les étendues : la plus grande est la plus dispersée.`, `A : ${Math.max(...A)} − ${Math.min(...A)} = ${eA} ; B : ${Math.max(...B)} − ${Math.min(...B)} = ${eB}.`, `${bonne} est la plus dispersée.`),
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   INTERPRÉTER
   ═══════════════════════════════════════════════════════════════════════════ */

function genIndicateursLire(): QG {
  const moys = distincts(3, 8, 16);
  const ets = distincts(3, 2, 15);
  const noms = ["A", "B", "C"];
  const demande = pick(["dispersée", "regroupée", "grande moyenne"] as const);
  const i =
    demande === "dispersée" ? ets.indexOf(Math.max(...ets)) : demande === "regroupée" ? ets.indexOf(Math.min(...ets)) : moys.indexOf(Math.max(...moys));
  const texte =
    demande === "grande moyenne" ? "Quelle série a la plus grande moyenne ?" : `Quelle série est la plus ${demande} ?`;
  return qcm(
    texte,
    `série ${noms[i]}`,
    noms.filter((_, j) => j !== i).map((x) => `série ${x}`),
    tableau("Résumé de trois séries", "Série", ["Moyenne", "Étendue"], noms.map((x, j) => ({ label: x, values: [moys[j], ets[j]] }))),
    expl(
      "la moyenne situe la série ; l'étendue mesure sa dispersion.",
      demande === "grande moyenne" ? "on compare la colonne « Moyenne »." : `on compare la colonne « Étendue » : ${demande === "dispersée" ? "la plus grande" : "la plus petite"}.`,
      demande === "grande moyenne" ? `moyennes : ${moys.join(" ; ")}.` : `étendues : ${ets.join(" ; ")}.`,
      `c'est la série ${noms[i]}.`,
    ),
  );
}

function genRegulierDeuxSeries(): QG {
  const { A, B, eA, eB, m } = deuxSeries();
  const bonne = eA < eB ? "la série A" : "la série B";
  return qcm(
    `Moyenne commune : ${m}. Quelle série est la plus régulière ?`,
    bonne,
    [eA < eB ? "la série B" : "la série A", "elles sont aussi régulières"],
    graphe("barres", undefined, ["A1", "A2", "A3", "A4", "A5", "B1", "B2", "B3", "B4", "B5"], [...A, ...B]),
    expl(DEF_ET, `la série la plus régulière a la plus petite étendue.`, `A : ${eA} ; B : ${eB}.`, `${bonne} est la plus régulière.`),
  );
}

function genAuDessusMoyenne(): QG {
  const S = pick(SERIES_METIERS);
  const n = ri(5, 7);
  const xs = serieMoyenneJuste(n, S.min, S.max);
  const m = somme(xs) / n;
  const k = xs.filter((x) => x > m).length;
  return court(
    `${S.phrase} Combien de ${S.quoi} sont au-dessus de la moyenne ?`,
    k,
    graphe("courbe", S.titre, S.labels.slice(0, n), xs, { axeY: S.axeY }),
    expl(DEF_MOY, `on calcule la moyenne, puis on compte les valeurs strictement plus grandes.`, `moyenne : ${somme(xs)} ÷ ${n} = ${fr(m)} ; au-dessus : ${xs.filter((x) => x > m).join(" ; ") || "aucune"}.`, `${k} ${S.quoi}.`),
  );
}

function genMoyenneOuMediane(): QG {
  for (let essai = 0; essai < 500; essai++) {
    const xs = Array.from({ length: 5 }, () => ri(5, 20));
    xs[ri(0, 4)] = pick([ri(40, 90), ri(0, 2)]);
    const m = somme(xs) / 5;
    const med = mediane(xs);
    if (Math.abs(m - med) < 1 || !Number.isInteger(m * 10)) continue;
    const bonne = m > med ? "la moyenne" : "la médiane";
    return qcm(
      `Laquelle est la plus grande : la moyenne ou la médiane ?`,
      bonne,
      [m > med ? "la médiane" : "la moyenne", "elles sont égales"],
      tableau(undefined, "Série", LETTRES.slice(0, 5), [{ label: "Valeur", values: xs }]),
      expl("une valeur extrême tire la moyenne vers elle ; la médiane ne bouge presque pas.", `on calcule les deux.`, `moyenne : ${somme(xs)} ÷ 5 = ${fr(m)} ; médiane (3e valeur rangée) : ${med}.`, `${bonne} est la plus grande.`),
    );
  }
  return genIndicateursLire();
}

/* ═══════════════════════════════════════════════════════════════════════════
   PROBLÈMES ET DÉFIS
   ═══════════════════════════════════════════════════════════════════════════ */

function genNouvelleMoyenne(): QG {
  const S = pick(SERIES_METIERS);
  const n = ri(4, 6);
  for (let essai = 0; essai < 500; essai++) {
    const xs = Array.from({ length: n }, () => ri(S.min, S.max));
    const m2 = ri(S.min + 1, S.max - 1);
    const v = m2 * (n + 1) - somme(xs);
    if (v < S.min || v > S.max) continue;
    return court(
      `${S.phrase} On ajoute la valeur ${v}${S.u}. Quelle est la nouvelle moyenne ?`,
      m2,
      graphe("courbe", S.titre, S.labels.slice(0, n), xs, { axeY: S.axeY }),
      expl(DEF_MOY, `on ajoute ${v} à la somme, et on divise par ${n + 1}.`, `(${xs.join(" + ")} + ${v}) ÷ ${n + 1} = ${somme(xs) + v} ÷ ${n + 1} = ${m2}.`, `la nouvelle moyenne est ${m2}${S.u}.`),
    );
  }
  return genMoyenneMetier();
}

function genMoyenneBatonsMetier(): QG {
  const D = pick(DISCRETES_METIERS);
  const { es, N, S, m } = tirerPondere(D.valeurs);
  return court(
    `${D.phrase} Quel est le nombre moyen de ${D.motValeur} ?`,
    m,
    graphe("batons", undefined, D.valeurs.map(String), es, { axeY: D.individus }),
    expl(DEF_MOY, `chaque valeur compte autant de fois que la hauteur de son bâton.`, `(${D.valeurs.map((v, j) => `${v} × ${es[j]}`).join(" + ")}) ÷ ${N} = ${S} ÷ ${N} = ${fr(m)}.`, `la moyenne est ${fr(m)} ${D.motValeur}.`),
  );
}

function genObjectifMoyenne(): QG {
  const S = pick(SERIES_METIERS);
  const n = ri(4, 5);
  for (let essai = 0; essai < 500; essai++) {
    const xs = Array.from({ length: n }, () => ri(S.min, S.max));
    const visee = ri(S.min + 2, S.max - 2);
    const v = visee * (n + 1) - somme(xs);
    if (v < S.min || v > S.max) continue;
    return court(
      `${S.phrase} Quelle prochaine valeur donne une moyenne de ${visee}${S.u} ?`,
      v,
      graphe("barres", S.titre, S.labels.slice(0, n), xs, { axeY: S.axeY }),
      expl(DEF_MOY, `la somme des ${n + 1} valeurs doit faire ${visee} × ${n + 1}.`, `${visee} × ${n + 1} = ${visee * (n + 1)} ; ${visee * (n + 1)} − ${somme(xs)} = ${v}.`, `il faut ${v}${S.u}.`),
    );
  }
  return genMoyennePonderee();
}

function genCamembertPctTotal(): QG {
  const C = pick(CAT_METIERS);
  const labels = shuffle(C.labels).slice(0, 4);
  const pcts = effectifsDeSomme(4, 20).map((x) => x * 5);
  const T = pick([40, 60, 80, 120, 200]);
  const i = ri(0, 3);
  const e = (pcts[i] * T) / 100;
  return court(
    `${C.phrase} Il y a ${T} ${C.individus}. Combien pour « ${labels[i]} » ?`,
    e,
    graphe("camembert", `${C.titre} (en %)`, labels, pcts, { parts: true, pct: true }),
    expl(DEF_FREQ, `effectif = pourcentage × total.`, `${pcts[i]} % de ${T} = ${pcts[i]} × ${T} ÷ 100 = ${fr(e)}.`, `${fr(e)} ${C.individus}.`),
  );
}

function genFreqManquante(): QG {
  const C = pick(CAT_METIERS);
  const labels = shuffle(C.labels).slice(0, 4);
  const { T, vals } = tirerFreq(4);
  const i = ri(0, 3);
  const p = (vals[i] * 100) / T;
  const cells: (string | number)[] = vals.map((v, j) => (j === i ? "?" : v));
  return court(
    `${C.phrase} Quelle est la fréquence de « ${labels[i]} », en % ?`,
    p,
    tableau(C.titre, C.coin, [...labels, "Total"], [{ label: "Effectif", values: [...cells, T] }]),
    expl(DEF_FREQ, `on retrouve d'abord l'effectif caché, puis on divise par le total.`, `« ? » = ${T} − (${vals.filter((_, j) => j !== i).join(" + ")}) = ${vals[i]} ; ${vals[i]} ÷ ${T} = ${fr(vals[i] / T)}, soit ${fr(p)} %.`, `${fr(p)} %.`),
    true,
  );
}

function genRemplacerValeur(): QG {
  const S = pick(SERIES_METIERS);
  const n = pick([4, 5]);
  for (let essai = 0; essai < 500; essai++) {
    const xs = Array.from({ length: n }, () => ri(S.min, S.max));
    const i = ri(0, n - 1);
    const d = n * ri(1, 4);
    const nouv = xs[i] - d;
    if (nouv < Math.max(0, S.min - 10)) continue;
    return court(
      `${S.phrase} On corrige ${xs[i]} en ${nouv}. De combien baisse la moyenne ?`,
      d / n,
      tableau(S.titre, S.quoi.charAt(0).toUpperCase() + S.quoi.slice(1), S.labels.slice(0, n), [{ label: S.axeY, values: xs }]),
      expl(DEF_MOY, `la somme baisse de ${d}, donc la moyenne baisse de ${d} ÷ ${n}.`, `${xs[i]} − ${nouv} = ${d} ; ${d} ÷ ${n} = ${fr(d / n)}.`, `la moyenne baisse de ${fr(d / n)}${S.u}.`),
    );
  }
  return genNouvelleMoyenne();
}

function genEtendueRetrouverMax(): QG {
  const connus = distincts(4, 3, 25);
  const mini = Math.min(...connus);
  const e = ri(Math.max(...connus) - mini + 2, Math.max(...connus) - mini + 15);
  const vraiMax = mini + e;
  return court(
    `L'étendue vaut ${e} et « ? » est la plus grande valeur. Que vaut « ? » ?`,
    vraiMax,
    tableau(undefined, "Série", LETTRES.slice(0, 5), [{ label: "Valeur", values: [...connus, "?"] }]),
    expl(DEF_ET, `plus grande = plus petite + étendue.`, `plus petite valeur : ${mini} ; ${mini} + ${e} = ${vraiMax}.`, `« ? » vaut ${vraiMax}.`),
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LA BANQUE
   ═══════════════════════════════════════════════════════════════════════════ */

function tpl(
  id: string,
  notionId: "stat_donnee" | "stat_statistique",
  microId: string,
  difficulty: DifficultyLevel,
  hint: string,
  generate: () => QG,
  tags: string[] = [],
): TutorBankItemV4 {
  return {
    kind: "template",
    id: `stat4v_${id}`,
    niveau: "4e",
    matiere: "maths",
    notionId,
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: [notionId, "visuel", "template", ...tags],
    generate,
  };
}

const D = "stat_donnee" as const;
const S = "stat_statistique" as const;

/* ═══════════════════════════════════════════════════════════════════════════
   ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN (comme en 6e et en 5e).
   Frédéric : « trop de phrases, il manque des questions courtes, vrai ou faux,
   avec dessin » ; « il y a des élèves faibles ». Une phrase de 5 à 9 mots, la
   réponse se LIT sur les barres (sans valeur écrite) ou dans le tableau.
   Pièges des 4e : la barre voisine, la deuxième plus haute, l'effectif lu comme
   un pourcentage, l'étendue = le maximum, la médiane prise au milieu de la
   série NON rangée. Correcteur : correcteurs/statistiques-visuel.ts (vfVisuel).
   ═══════════════════════════════════════════════════════════════════════════ */
function vfSv(text: string, vrai: boolean, explication: string, canvas: Canvas): QG {
  return {
    text,
    format: "qcm",
    choices: shuffle([vrai ? "vrai" : "faux", vrai ? "faux" : "vrai"]),
    expected: [vrai ? "vrai" : "faux"],
    comparator: "mcq_exact",
    explanation: explication,
    canvas,
  };
}
/** Comme `valeursLisibles`, mais chaque barre tombe SUR une graduation de l'axe (pas de pasPour(max)). */
function valeursSurGraduations(k: number): number[] {
  for (;;) {
    const vals = valeursLisibles(k);
    const pas = pasPour(Math.max(...vals));
    if (vals.every((v) => v % pas === 0)) return vals;
  }
}
const motVfSv = (v: boolean) => (v ? "Vrai" : "Faux");
/** ★1 : l'effectif d'une barre. Pièges : la barre voisine, une graduation de plus ou de moins. */
function genVfSvBarre(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = valeursSurGraduations(4);
  const i = ri(0, 3);
  const j = i === 0 ? 1 : i - 1;
  const vrai = Math.random() < 0.5;
  const d = vrai ? vals[i] : pick([vals[j], vals[j], vals[i] + pasPour(Math.max(...vals))].filter((x) => x !== vals[i]));
  return vfSv(
    `Vrai ou faux : « ${labels[i]} » a un effectif de ${d}.`,
    vrai,
    `On suit le haut de la barre « ${labels[i]} » jusqu’à l’axe : ${vals[i]}. ${motVfSv(vrai)}.`,
    graphe("barres", C.titre, labels, vals, { lire: true, axeY: "effectif" }),
  );
}
/** ★1 : la catégorie la plus choisie. Pièges : la deuxième barre, la plus basse. */
function genVfSvMax(): QG {
  const C = pick(CAT_NEUTRES);
  const labels = shuffle(C.labels).slice(0, 4);
  const vals = valeursSurGraduations(4);
  const ordre = [0, 1, 2, 3].sort((a, b) => vals[b] - vals[a]);
  const vrai = Math.random() < 0.5;
  const d = vrai ? ordre[0] : pick([ordre[1], ordre[1], ordre[3]]);
  return vfSv(
    `Vrai ou faux : « ${labels[d]} » est le plus choisi.`,
    vrai,
    `La plus haute barre est « ${labels[ordre[0]]} » (${vals[ordre[0]]}). ${motVfSv(vrai)}.`,
    graphe("barres", C.titre, labels, vals, { lire: true, axeY: "effectif" }),
  );
}
/** ★2 : le pourcentage d'une catégorie (total 20, 25 ou 50). Pièges : l'effectif pris pour un %, une autre catégorie. */
function genVfSvPct(): QG {
  for (;;) {
    const C = pick(CAT_NEUTRES);
    const labels = shuffle(C.labels).slice(0, 3);
    const { T, vals } = tirerFreq(3);
    const i = ri(0, 2);
    const juste = (vals[i] * 100) / T;
    const autre = (vals[(i + 1) % 3] * 100) / T;
    const pieges = [vals[i], vals[i], autre].filter((x) => x !== juste);
    if (!pieges.length) continue;
    const vrai = Math.random() < 0.5;
    const d = vrai ? juste : pick(pieges);
    return vfSv(
      `Vrai ou faux : « ${labels[i]} » fait ${fr(d)} % du total.`,
      vrai,
      `${vals[i]} sur ${T} : ${vals[i]} ÷ ${T} = ${fr(vals[i] / T)}, soit ${fr(juste)} %. ${motVfSv(vrai)}.`,
      tableau(C.titre, C.coin, [...labels, "Total"], [{ label: "Effectif", values: [...vals, T] }]),
    );
  }
}
/** ★1 : l'étendue sur des barres. Pièges : le maximum seul, max + min. */
function genVfSvEtendue(): QG {
  const labels = LETTRES.slice(0, 5);
  const vals = valeursSurGraduations(5);
  const e = Math.max(...vals) - Math.min(...vals);
  const vrai = Math.random() < 0.5;
  const d = vrai ? e : pick([Math.max(...vals), Math.max(...vals), Math.max(...vals) + Math.min(...vals)].filter((x) => x !== e));
  return vfSv(
    `Vrai ou faux : l’étendue de la série est ${d}.`,
    vrai,
    `Plus haute barre ${Math.max(...vals)}, plus basse ${Math.min(...vals)} : ${Math.max(...vals)} − ${Math.min(...vals)} = ${e}. ${motVfSv(vrai)}.`,
    graphe("barres", "Série", labels, vals, { lire: true }),
  );
}
/** ★2 : la moyenne de barres. Pièges : la somme, la médiane, la barre du milieu. */
function genVfSvMoyenne(): QG {
  for (;;) {
    const labels = LETTRES.slice(0, 4);
    const vals = valeursSurGraduations(4);
    const m = somme(vals) / 4;
    if (!Number.isInteger(m)) continue;
    const pieges = [somme(vals), mediane(vals), vals[1]].filter((x) => x !== m);
    const vrai = Math.random() < 0.5;
    const d = vrai ? m : pick(pieges);
    return vfSv(
      `Vrai ou faux : la moyenne de ces barres est ${fr(d)}.`,
      vrai,
      `${vals.join(" + ")} = ${somme(vals)}, puis ÷ 4 = ${m}. ${motVfSv(vrai)}.`,
      graphe("barres", "Série", labels, vals, { lire: true }),
    );
  }
}
/** ★2 : la médiane de 5 valeurs non rangées. Piège roi : la valeur du milieu SANS ranger. */
function genVfSvMediane(): QG {
  for (;;) {
    const xs = distincts(5, 2, 30);
    const med = mediane(xs);
    if (xs[2] === med) continue;
    const vrai = Math.random() < 0.5;
    const d = vrai ? med : pick([xs[2], xs[2], somme(xs) / 5].filter((x) => Number.isInteger(x) && x !== med));
    return vfSv(
      `Vrai ou faux : la médiane de cette série est ${d}.`,
      vrai,
      `On RANGE d’abord : ${[...xs].sort((a, b) => a - b).join(" ; ")}. La 3e valeur est ${med}. ${motVfSv(vrai)}.`,
      tableau(undefined, "Série", LETTRES.slice(0, 5), [{ label: "Valeur", values: xs }]),
    );
  }
}

export const statistiquesVisuelBank: TutorBankItemV4[] = [
  tpl("stat_lire_graphique_tpl_vf_barre", D, "stat_lire_graphique", 1, "Suis le haut de la barre jusqu'à l'axe gradué.", genVfSvBarre, ["graphique", "vrai_faux"]),
  tpl("stat_lire_graphique_tpl_vf_max", D, "stat_lire_graphique", 1, "Cherche la plus haute barre.", genVfSvMax, ["graphique", "vrai_faux"]),
  tpl("stat_frequence_tpl_vf_pct", D, "stat_frequence", 2, "Effectif ÷ total, puis × 100.", genVfSvPct, ["tableau", "vrai_faux"]),
  tpl("stat_etendue_tpl_vf_barres", S, "stat_etendue", 1, "Plus haute barre − plus basse barre.", genVfSvEtendue, ["graphique", "vrai_faux"]),
  tpl("stat_moyenne_tpl_vf_barres", S, "stat_moyenne", 2, "Additionne les barres, puis divise par leur nombre.", genVfSvMoyenne, ["graphique", "vrai_faux"]),
  tpl("stat_mediane_tpl_vf_tableau", S, "stat_mediane", 2, "Range d'abord les valeurs, puis prends celle du milieu.", genVfSvMediane, ["tableau", "vrai_faux"]),
  // Lire un tableau
  tpl("lire_tableau_1", D, "stat_lire_tableau", 1, "Cherche la colonne, puis lis le nombre en dessous.", genLireTableau1, ["tableau"]),
  tpl("lire_tableau_max", D, "stat_lire_tableau", 1, "Compare les nombres de la ligne « Effectif ».", genLireTableauMax, ["tableau", "qcm"]),
  tpl("lire_tableau_double", D, "stat_lire_tableau", 2, "Croise la bonne ligne et la bonne colonne.", genLireTableauDouble, ["tableau"]),
  tpl("lire_tableau_valeur", D, "stat_lire_tableau", 2, "Trouve la valeur sur la première ligne, puis lis dessous.", genLireTableauValeurEffectif, ["tableau"]),
  tpl("lire_tableau_double_total", D, "stat_lire_tableau", 2, "Additionne les deux cases de la colonne.", genLireTableauDoubleTotal, ["tableau"]),
  tpl("lire_tableau_metier", D, "stat_lire_tableau", 3, "Croise la bonne ligne et la bonne colonne.", genLireTableauMetier, ["tableau"]),

  // Lire un graphique
  tpl("lire_barres", D, "stat_lire_graphique", 1, "Suis le haut de la barre jusqu'à l'axe gradué.", genLireBarres, ["graphique"]),
  tpl("barres_extreme", D, "stat_lire_graphique", 1, "Compare les hauteurs des barres.", genBarresMin, ["graphique", "qcm"]),
  tpl("courbe_lire", D, "stat_lire_graphique", 2, "Monte jusqu'au point, puis lis l'axe à gauche.", genCourbeLire, ["courbe"]),
  tpl("courbe_extreme", D, "stat_lire_graphique", 2, "Cherche le point le plus haut ou le plus bas.", genCourbeMax, ["courbe", "qcm"]),
  tpl("batons_ecart", D, "stat_lire_graphique", 2, "Lis les deux bâtons, puis soustrais.", genBatonsEcart, ["graphique"]),
  tpl("courbe_metier_ecart", D, "stat_lire_graphique", 3, "Lis les deux points, puis soustrais.", genCourbeMetierEcart, ["courbe"]),
  tpl("camembert_total", D, "stat_lire_graphique", 3, "Additionne toutes les parts.", genCamembertTotal, ["camembert"]),

  // Effectifs
  tpl("total_tableau", D, "stat_effectif", 1, "Additionne tous les effectifs.", genTotalTableau, ["tableau"]),
  tpl("compter_valeur", D, "stat_effectif", 1, "Parcours la ligne et compte.", genCompterValeur, ["tableau"]),
  tpl("total_graphe", D, "stat_effectif", 2, "Additionne les valeurs des barres.", genTotalGraphe, ["graphique"]),
  tpl("effectif_manquant", D, "stat_effectif", 2, "Total moins les effectifs connus.", genEffectifManquant, ["tableau"]),
  tpl("au_moins_metier", D, "stat_effectif", 3, "« Au moins 2 » : 2, 3, 4…", genAuMoinsMetier, ["graphique"]),

  // Fréquences
  tpl("freq_decimal", D, "stat_frequence", 1, "Fréquence = effectif ÷ total.", genFreqDecimal, ["tableau"]),
  tpl("freq_pct", D, "stat_frequence", 2, "Effectif ÷ total, puis × 100.", genFreqPct, ["tableau"]),
  tpl("freq_qcm_graphe", D, "stat_frequence", 2, "Effectif de la barre ÷ total.", genFreqQcmGraphe, ["graphique", "qcm"]),
  tpl("freq_metier", D, "stat_frequence", 3, "Calcule d'abord le total.", genFreqMetier, ["graphique"]),
  tpl("freq_deux_cats", D, "stat_frequence", 4, "Additionne les deux effectifs, puis divise par le total.", genFreqDeuxCats, ["tableau"]),

  // Défis lecture
  tpl("defi_camembert_pct", D, "stat_donnee_defi", 4, "Effectif = pourcentage × total ÷ 100.", genCamembertPctTotal, ["camembert"]),
  tpl("defi_freq_manquante", D, "stat_donnee_defi", 5, "Retrouve d'abord l'effectif caché.", genFreqManquante, ["tableau"]),

  // Moyenne
  tpl("moyenne_tableau", S, "stat_moyenne", 1, "Additionne, puis divise par le nombre de valeurs.", genMoyenneTableau, ["tableau"]),
  tpl("moyenne_barres", S, "stat_moyenne", 2, "Additionne les barres, puis divise par leur nombre.", genMoyenneBarres, ["graphique"]),
  tpl("moyenne_metier", S, "stat_moyenne", 3, "Additionne, puis divise par le nombre de valeurs.", genMoyenneMetier, ["courbe"]),
  tpl("moyenne_ponderee", S, "stat_moyenne", 4, "Valeur × effectif, on additionne, puis ÷ effectif total.", genMoyennePonderee, ["tableau"]),
  tpl("moyenne_manquante", S, "stat_moyenne", 5, "Somme = moyenne × nombre de valeurs.", genMoyenneManquante, ["tableau"]),

  // Médiane
  tpl("mediane_rangee", S, "stat_mediane", 1, "5 valeurs rangées : la médiane est la 3e.", genMedianeRangee, ["tableau"]),
  tpl("mediane_non_rangee", S, "stat_mediane", 2, "Range d'abord, puis prends la valeur du milieu.", genMedianeNonRangee, ["tableau"]),
  tpl("mediane_metier", S, "stat_mediane", 3, "6 valeurs : moyenne de la 3e et de la 4e, une fois rangées.", genMedianeMetier, ["courbe"]),
  tpl("mediane_effectifs", S, "stat_mediane", 4, "Cumule les effectifs jusqu'au rang du milieu.", genMedianeEffectifs, ["tableau"]),

  // Étendue
  tpl("etendue_tableau", S, "stat_etendue", 1, "Plus grande valeur − plus petite valeur.", genEtendueTableau, ["tableau"]),
  tpl("etendue_barres", S, "stat_etendue", 2, "Barre la plus haute − barre la plus basse.", genEtendueBarres, ["graphique"]),
  tpl("etendue_metier", S, "stat_etendue", 3, "Point le plus haut − point le plus bas.", genEtendueMetier, ["courbe"]),
  tpl("etendue_deux_series", S, "stat_etendue", 4, "La plus grande étendue = la plus dispersée.", genDispersionDeuxSeries, ["tableau", "qcm"]),

  // Interpréter
  tpl("indicateurs_lire", S, "stat_interpreter", 1, "L'étendue dit si la série est dispersée.", genIndicateursLire, ["tableau", "qcm"]),
  tpl("regulier_deux_series", S, "stat_interpreter", 2, "La plus régulière a la plus petite étendue.", genRegulierDeuxSeries, ["graphique", "qcm"]),
  tpl("au_dessus_moyenne", S, "stat_interpreter", 3, "Calcule la moyenne, puis compte les points au-dessus.", genAuDessusMoyenne, ["courbe"]),
  tpl("moyenne_ou_mediane", S, "stat_interpreter", 4, "Une valeur extrême tire la moyenne vers elle.", genMoyenneOuMediane, ["tableau", "qcm"]),

  // Problèmes
  tpl("nouvelle_moyenne", S, "stat_probleme", 3, "Ajoute la valeur à la somme, puis divise par le nouveau nombre.", genNouvelleMoyenne, ["courbe"]),
  tpl("moyenne_batons_metier", S, "stat_probleme", 4, "Valeur × hauteur du bâton, puis ÷ effectif total.", genMoyenneBatonsMetier, ["graphique"]),
  tpl("objectif_moyenne", S, "stat_probleme", 5, "Somme visée = moyenne × nombre de valeurs.", genObjectifMoyenne, ["graphique"]),

  // Défis indicateurs
  tpl("defi_remplacer_valeur", S, "stat_defi", 4, "La somme change ; la moyenne change de cet écart ÷ n.", genRemplacerValeur, ["tableau"]),
  tpl("defi_etendue_max", S, "stat_defi", 5, "Plus grande = plus petite + étendue.", genEtendueRetrouverMax, ["tableau"]),
];
