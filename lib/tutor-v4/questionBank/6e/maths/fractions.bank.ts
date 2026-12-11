import type {
  TutorBankItemV4,
  FractionCanvasData,
  TutorGeneratedQuestionV4,
} from "@/lib/tutor-v4/types";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

function shuffle<T>(arr: T[]): T[] {
  return melangeEnPlace([...arr]);
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function simplifyFraction(n: number, d: number) {
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

function fractionString(n: number, d: number) {
  return `${n}/${d}`;
}

function fractionStringSpaced(n: number, d: number) {
  return `${n} / ${d}`;
}

function decimalComma(value: number, digits?: number) {
  const s =
    typeof digits === "number" ? value.toFixed(digits) : String(value);
  return s.replace(".", ",");
}

function fractionCanvas(
  data: Omit<FractionCanvasData, "kind">
): FractionCanvasData {
  return { kind: "fraction", ...data };
}

function entierMixte(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * La demi-droite graduée — pour les nombres mixtes.
 *
 * Une fraction supérieure à 1 ne se voit pas sur un disque partagé : il en
 * faudrait deux. Sur une droite, elle a simplement une place plus loin, ce qui
 * est exactement ce que l'écriture mixte raconte — un entier, puis un reste.
 *
 * ⚠️ `DroiteGradueeCanvas` étiquette TOUTES ses graduations et son SVG est
 * enfermé dans un `max-w-[320px]` : rester à cinq ou six, sinon elles se
 * chevauchent. Voir `demi-droite.bank.ts`, même contrainte.
 */
function droiteMixte(
  min: number,
  max: number,
  pas: number,
  points: { value: number; label?: string }[] = []
) {
  return {
    kind: "number_line" as const,
    min,
    max,
    step: pas,
    points,
    display: {
      showTicks: true,
      showValues: true,
      showPoints: points.length > 0,
      showPointLabels: points.length > 0,
      showZero: true,
    },
    size: { width: 340, height: 130 },
  };
}

/* ⭐ 06/10/2026 — VARIER LA PHRASE, PAS SEULEMENT LES NOMBRES.
   Mesuré le 05/10 : 2 à 10 squelettes d'énoncés par micro, l'élève voyait
   revenir « Quelle fraction représente # parts sur # parts égales ? ». Chaque
   gabarit compose désormais une SITUATION × une TOURNURE × un PRÉNOM. Le
   correcteur de chaque gabarit (correcteurs/fractions.ts) relit le texte et
   refait le calcul. */
type Prenom = { p: string; f: boolean };
const PRENOMS: Prenom[] = [
  { p: "Inès", f: true }, { p: "Tom", f: false }, { p: "Léa", f: true }, { p: "Yanis", f: false },
  { p: "Chloé", f: true }, { p: "Mamadou", f: false }, { p: "Sofia", f: true }, { p: "Lucas", f: false },
  { p: "Aïcha", f: true }, { p: "Noah", f: false }, { p: "Jade", f: true }, { p: "Karim", f: false },
  { p: "Maëlys", f: true }, { p: "Théo", f: false }, { p: "Zoé", f: true }, { p: "Adam", f: false },
  { p: "Lina", f: true }, { p: "Nathan", f: false }, { p: "Fatou", f: true }, { p: "Enzo", f: false },
  { p: "Mei", f: true }, { p: "Rayan", f: false }, { p: "Manon", f: true }, { p: "Liam", f: false },
  { p: "Nour", f: true }, { p: "Malik", f: false }, { p: "Sarah", f: true }, { p: "Kylian", f: false },
];
function tirer<T>(t: readonly T[]): T {
  return t[Math.floor(Math.random() * t.length)];
}
function deuxPrenoms(): [Prenom, Prenom] {
  const a = tirer(PRENOMS);
  let b = tirer(PRENOMS);
  while (b.p === a.p) b = tirer(PRENOMS);
  return [a, b];
}
const il = (x: Prenom) => (x.f ? "elle" : "il");
const Il = (x: Prenom) => (x.f ? "Elle" : "Il");
/** « de Tom », « d’Inès ». */
const deP = (x: Prenom) => (/^[AEIOUÉÈÊÂÎÔ]/.test(x.p) ? `d’${x.p}` : `de ${x.p}`);

/** Un tout partagé en parts égales, dans la vie d'un enfant de 11 ans. */
type Partage = {
  un: string; // « une pizza »
  le: string; // « la pizza »
  du: string; // « de la pizza »
  f: boolean; // le tout est féminin
  unite: string; // « parts » (pluriel)
  uniteF: boolean;
  verbe: string; // « mange »
  pp: string; // « mangé »
  dMax: number; // nombre de parts plausible au plus
};
const PARTAGES: Partage[] = [
  { un: "une pizza", le: "la pizza", du: "de la pizza", f: true, unite: "parts", uniteF: true, verbe: "mange", pp: "mangé", dMax: 10 },
  { un: "une tarte aux pommes", le: "la tarte", du: "de la tarte", f: true, unite: "parts", uniteF: true, verbe: "mange", pp: "mangé", dMax: 10 },
  { un: "un gâteau", le: "le gâteau", du: "du gâteau", f: false, unite: "parts", uniteF: true, verbe: "mange", pp: "mangé", dMax: 12 },
  { un: "une tablette de chocolat", le: "la tablette", du: "de la tablette", f: true, unite: "carrés", uniteF: false, verbe: "croque", pp: "croqué", dMax: 24 },
  { un: "une pastèque", le: "la pastèque", du: "de la pastèque", f: true, unite: "tranches", uniteF: true, verbe: "mange", pp: "mangé", dMax: 12 },
  { un: "une baguette", le: "la baguette", du: "de la baguette", f: true, unite: "morceaux", uniteF: false, verbe: "mange", pp: "mangé", dMax: 8 },
  { un: "un potager", le: "le potager", du: "du potager", f: false, unite: "parcelles", uniteF: true, verbe: "plante", pp: "planté", dMax: 12 },
  { un: "une planche de bois", le: "la planche", du: "de la planche", f: true, unite: "morceaux", uniteF: false, verbe: "peint", pp: "peint", dMax: 10 },
  { un: "une piste cyclable", le: "la piste", du: "de la piste", f: true, unite: "tronçons", uniteF: false, verbe: "parcourt", pp: "parcouru", dMax: 12 },
  { un: "un ruban", le: "le ruban", du: "du ruban", f: false, unite: "morceaux", uniteF: false, verbe: "utilise", pp: "utilisé", dMax: 10 },
  { un: "une feuille quadrillée", le: "la feuille", du: "de la feuille", f: true, unite: "cases", uniteF: true, verbe: "colorie", pp: "colorié", dMax: 24 },
  { un: "une quiche", le: "la quiche", du: "de la quiche", f: true, unite: "parts", uniteF: true, verbe: "mange", pp: "mangé", dMax: 8 },
  { un: "un mur de la classe", le: "le mur", du: "du mur", f: false, unite: "bandes", uniteF: true, verbe: "peint", pp: "peint", dMax: 10 },
  { un: "une randonnée", le: "la randonnée", du: "de la randonnée", f: true, unite: "étapes", uniteF: true, verbe: "termine", pp: "terminé", dMax: 8 },
  { un: "un champ de fleurs", le: "le champ", du: "du champ", f: false, unite: "rangées", uniteF: true, verbe: "arrose", pp: "arrosé", dMax: 12 },
  { un: "une course de natation", le: "la course", du: "de la course", f: true, unite: "longueurs", uniteF: true, verbe: "nage", pp: "nagé", dMax: 12 },
  { un: "un morceau de musique", le: "le morceau", du: "du morceau", f: false, unite: "mesures", uniteF: true, verbe: "joue", pp: "joué", dMax: 16 },
];
const INFINITIFS: Record<string, string> = {
  mange: "manger", croque: "croquer", plante: "planter", peint: "peindre", parcourt: "parcourir",
  utilise: "utiliser", colorie: "colorier", termine: "terminer", arrose: "arroser", nage: "nager", joue: "jouer",
};
const inf = (s: Partage) => INFINITIFS[s.verbe];
/** Participe accordé avec les parts placées avant : « les parts qu'il a mangées ». */
const ppParts = (s: Partage) => `${s.pp}${s.uniteF ? "e" : ""}s`;
const partage = (s: Partage) => `partagé${s.f ? "e" : ""}`;
/** « de parts », « d’étapes ». */
const deU = (s: Partage) => (/^[aeiouéè]/.test(s.unite) ? `d’${s.unite}` : `de ${s.unite}`);
const egales = (s: Partage) => (s.uniteF ? "égales" : "égaux");
/** « 1 part », « 3 parts » ; « 1 morceau », « 3 morceaux ». */
const uniteN = (s: Partage, n: number) => (n > 1 ? s.unite : s.unite.replace(/[sx]$/, ""));
/** « le potager » → « du potager » ; « la serre » → « de la serre » ; « l’aquarium » → « de l’aquarium ». */
const deLe = (t: string) => (t.startsWith("le ") ? `du ${t.slice(3)}` : t.startsWith("les ") ? `des ${t.slice(4)}` : `de ${t}`);
const Maj = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
/** Une mesure de la vie courante, écrite en fraction : « 3/4 L de lait ». */
type Mesure = { phrase: (x: Prenom, f: string) => string; u: string; mot: string };
const MESURES: Mesure[] = [
  { phrase: (x, f) => `${x.p} verse ${f} L de lait dans la pâte à crêpes.`, u: "L", mot: "litres" },
  { phrase: (x, f) => `${x.p} achète ${f} kg de cerises au marché.`, u: "kg", mot: "kilogrammes" },
  { phrase: (x, f) => `${x.p} coupe ${f} m de ruban pour un cadeau.`, u: "m", mot: "mètres" },
  { phrase: (x, f) => `${x.p} court ${f} km à l’entraînement.`, u: "km", mot: "kilomètres" },
  { phrase: (x, f) => `${x.p} remplit l’arrosoir avec ${f} L d’eau.`, u: "L", mot: "litres" },
  { phrase: (x, f) => `${x.p} pèse ${f} kg de farine pour un gâteau.`, u: "kg", mot: "kilogrammes" },
  { phrase: (x, f) => `${x.p} nage ${f} km à la piscine.`, u: "km", mot: "kilomètres" },
  { phrase: (x, f) => `${x.p} mesure ${f} m de tissu pour un déguisement.`, u: "m", mot: "mètres" },
  { phrase: (x, f) => `${x.p} remplit la gamelle du chien avec ${f} L d’eau.`, u: "L", mot: "litres" },
  { phrase: (x, f) => `${x.p} roule ${f} km à vélo jusqu’au parc.`, u: "km", mot: "kilomètres" },
  { phrase: (x, f) => `${x.p} achète ${f} kg de fromage.`, u: "kg", mot: "kilogrammes" },
  { phrase: (x, f) => `${x.p} scie une planche de ${f} m pour une cabane.`, u: "m", mot: "mètres" },
  { phrase: (x, f) => `${x.p} boit ${f} L de jus pendant le match.`, u: "L", mot: "litres" },
  { phrase: (x, f) => `Le panier ${deP(x)} contient ${f} kg de pommes.`, u: "kg", mot: "kilogrammes" },
  { phrase: (x, f) => `${x.p} marche ${f} km pour aller au collège.`, u: "km", mot: "kilomètres" },
  { phrase: (x, f) => `Le chat ${deP(x)} pèse ${f} kg de plus qu’en juin.`, u: "kg", mot: "kilogrammes" },
];
/** Une quantité dont on prend une fraction : « Tom a une boîte de 24 biscuits. Il en mange 3/4. » */
type Collection = {
  t: [number, number]; // total plausible
  intro: (x: Prenom, t: number) => string;
  act: (x: Prenom, f: string) => string;
  q: (x: Prenom) => string;
  u?: string; // unité de la réponse
};
const COLLECTIONS: Collection[] = [
  { t: [8, 48], intro: (x, t) => `${x.p} a une boîte de ${t} biscuits.`, act: (x, f) => `${Il(x)} en mange ${f}.`, q: (x) => `Combien de biscuits a-t-${il(x)} mangés ?` },
  { t: [12, 60], intro: (x, t) => `${x.p} a une collection de ${t} cartes.`, act: (x, f) => `${Il(x)} en donne ${f} à son frère.`, q: (x) => `Combien de cartes donne-t-${il(x)} ?` },
  { t: [10, 60], intro: (x, t) => `${x.p} a un sac de ${t} billes.`, act: (x, f) => `${Il(x)} en perd ${f} à la récréation.`, q: (x) => `Combien de billes a-t-${il(x)} perdues ?` },
  { t: [20, 32], intro: (x, t) => `Dans la classe ${deP(x)}, il y a ${t} élèves.`, act: (_x, f) => `${f} des élèves font du sport le mercredi.`, q: () => `Combien d’élèves font du sport ?` },
  { t: [12, 60], intro: (x, t) => `${x.p} a un sachet de ${t} graines.`, act: (x, f) => `${Il(x)} en plante ${f} dans le jardin.`, q: (x) => `Combien de graines plante-t-${il(x)} ?` },
  { t: [20, 90], intro: (x, t) => `${x.p} a ${t} perles.`, act: (x, f) => `${Il(x)} en utilise ${f} pour un bracelet.`, q: (x) => `Combien de perles utilise-t-${il(x)} ?` },
  { t: [6, 24], intro: (x, t) => `La randonnée ${deP(x)} fait ${t} km.`, act: (x, f) => `${Il(x)} a déjà fait ${f} du chemin.`, q: (x) => `Combien de kilomètres a-t-${il(x)} déjà parcourus ?`, u: "km" },
  { t: [40, 240], intro: (x, t) => `Le livre ${deP(x)} a ${t} pages.`, act: (x, f) => `${Il(x)} en a lu ${f}.`, q: (x) => `Combien de pages a-t-${il(x)} lues ?` },
  { t: [6, 30], intro: (x, t) => `${x.p} a acheté ${t} œufs.`, act: (x, f) => `${Il(x)} en utilise ${f} pour des crêpes.`, q: (x) => `Combien d’œufs utilise-t-${il(x)} ?` },
  { t: [8, 40], intro: (x, t) => `Dans l’aquarium ${deP(x)}, il y a ${t} poissons.`, act: (_x, f) => `${f} des poissons sont rouges.`, q: () => `Combien de poissons sont rouges ?` },
  { t: [10, 36], intro: (x, t) => `La trousse ${deP(x)} contient ${t} crayons.`, act: (_x, f) => `${f} des crayons sont bleus.`, q: () => `Combien de crayons sont bleus ?` },
  { t: [30, 120], intro: (x, t) => `L’entraînement de foot ${deP(x)} dure ${t} minutes.`, act: (_x, f) => `${f} du temps sert à courir.`, q: () => `Combien de minutes servent à courir ?`, u: "min" },
  { t: [12, 80], intro: (x, t) => `${x.p} a ${t} timbres.`, act: (_x, f) => `${f} des timbres viennent d’Asie.`, q: () => `Combien de timbres viennent d’Asie ?` },
  { t: [10, 50], intro: (x, t) => `${x.p} cueille ${t} fraises.`, act: (x, f) => `${Il(x)} en met ${f} dans une salade de fruits.`, q: (x) => `Combien de fraises met-${il(x)} dans la salade ?` },
  { t: [20, 120], intro: (x, t) => `${x.p} a pris ${t} photos en vacances.`, act: (_x, f) => `${f} des photos montrent des animaux.`, q: () => `Combien de photos montrent des animaux ?` },
  { t: [10, 60], intro: (x, t) => `${x.p} a économisé ${t} €.`, act: (x, f) => `${Il(x)} en dépense ${f} pour un livre.`, q: (x) => `Combien d’euros dépense-t-${il(x)} ?`, u: "€" },
  { t: [12, 48], intro: (x, t) => `Au club de musique ${deP(x)}, il y a ${t} enfants.`, act: (_x, f) => `${f} des enfants jouent de la guitare.`, q: () => `Combien d’enfants jouent de la guitare ?` },
];
/** Un total multiple de d, plausible pour la collection (null si aucun). */
function totalMultiple(c: Collection, d: number): number | null {
  const lo = Math.ceil(c.t[0] / d);
  const hi = Math.floor(c.t[1] / d);
  return hi >= lo ? d * entierMixte(lo, hi) : null;
}
/** « la moitié » = 1/2, « le tiers » = 1/3, « le quart » = 1/4. */
const FRACTION_EN_MOTS: Record<number, string> = { 2: "la moitié", 3: "le tiers", 4: "le quart" };
/**
 * « Les n/d de T » en situation : une collection, une fraction, la question.
 * `numMin` : 1 pour « le quart de… », 2 pour « les 3/4 de… ».
 */
function questionQuantite(dens: number[], numMin: number, numMax = 9, enMots = false): TutorGeneratedQuestionV4 {
  let c = tirer(COLLECTIONS);
  let d = tirer(dens);
  let t = totalMultiple(c, d);
  while (t === null) {
    c = tirer(COLLECTIONS);
    d = tirer(dens);
    t = totalMultiple(c, d);
  }
  // 03/11/2026 : « Elle en perd 2/4 » — une fraction donnée dans la vie s'écrit
  // simplifiée (on dit « la moitié », pas « deux quarts ») : n et d premiers entre eux.
  let n = enMots ? 1 : entierMixte(Math.min(numMin, d - 1), Math.min(d - 1, numMax));
  for (let k = 0; k < 20 && !enMots && gcd(n, d) !== 1; k++) n = entierMixte(Math.min(numMin, d - 1), Math.min(d - 1, numMax));
  if (gcd(n, d) !== 1) n = 1;
  const x = tirer(PRENOMS);
  const f = enMots ? FRACTION_EN_MOTS[d] : `${n}/${d}`;
  const part = t / d;
  const rep = part * n;
  const u = c.u ? ` ${c.u}` : "";
  return {
    text: `${c.intro(x, t)} ${Maj(c.act(x, f))} ${c.q(x)}`,
    format: "short",
    expected: [`${rep}${u}`, String(rep)],
    comparator: "number_equal",
    explanation:
      "Définition : prendre n/d d’une quantité, c’est la partager en d parts égales et en prendre n.\n\n" +
      `Méthode : on cherche d’abord une part : ${t} ÷ ${d}. Puis on en prend ${n}.\n\n` +
      `Calcul : ${t} ÷ ${d} = ${part}${n > 1 ? ` ; ${n} × ${part} = ${rep}` : ""}.\n\n` +
      `Conclusion : ${f} de ${t}${u}, c’est ${rep}${u}.`,
  };
}
/** « La moitié de 24 », SANS situation (★2) : la même question que
 *  `questionQuantite(…, true)`, dite simplement. Un seul nombre dans le texte. */
function questionQuantiteSimple(): TutorGeneratedQuestionV4 {
  const d = tirer([2, 3, 4]);
  const t = d * entierMixte(3, d === 2 ? 25 : 15);
  const W = FRACTION_EN_MOTS[d];
  const Quel = d === 2 ? "Quelle est" : "Quel est";
  const rep = t / d;
  const tournures = [
    `${Quel} ${W} de ${t} ?`,
    `Calcule ${W} de ${t}.`,
    `${Maj(W)} de ${t}, c’est combien ?`,
    `Combien vaut ${W} de ${t} ?`,
    `Trouve ${W} de ${t}.`,
    `Complète : ${W} de ${t} = …`,
    `Que vaut ${W} de ${t} ?`,
    `Cherche ${W} de ${t}.`,
    `Donne ${W} de ${t}.`,
    `${Maj(W)} de ${t} : quel nombre est-ce ?`,
    `Écris le nombre qui vaut ${W} de ${t}.`,
    `Quel nombre obtiens-tu en prenant ${W} de ${t} ?`,
    `Partage ${t} en parts égales pour trouver ${W}. Quel nombre trouves-tu ?`,
    `Prends ${W} de ${t}. Combien trouves-tu ?`,
  ];
  // Un appui SANS chiffre (le correcteur ne veut qu'un nombre dans le texte).
  // 07/11/2026 : pas d'appui « Partage… » après une tournure qui partage déjà (15 mots au plus).
  const tournure = tirer(tournures);
  const appui = tournure.startsWith("Partage") ? "" : tirer(["", "", ` Partage en ${["", "", "deux", "trois", "quatre"][d]} parts égales.`, ` Pense à une division.`]);
  return {
    text: tournure + appui,
    format: "short",
    expected: [String(rep)],
    comparator: "number_equal",
    explanation:
      "Définition : prendre n/d d’une quantité, c’est la partager en d parts égales et en prendre n.\n\n" +
      `Méthode : ${W}, c’est 1/${d} : on partage en ${d} parts égales.\n\n` +
      `Calcul : ${t} ÷ ${d} = ${rep}.\n\n` +
      `Conclusion : ${W} de ${t}, c’est ${rep}.`,
  };
}
/** Des objets entiers coupés en parts : pour les nombres plus grands que 1. */
type Entier = { sing: string; pl: string; f: boolean; unite: string; uniteF: boolean };
const ENTIERS_A_PARTAGER: Entier[] = [
  { sing: "pizza", pl: "pizzas", f: true, unite: "parts", uniteF: true },
  { sing: "tarte", pl: "tartes", f: true, unite: "parts", uniteF: true },
  { sing: "gâteau", pl: "gâteaux", f: false, unite: "parts", uniteF: true },
  { sing: "tablette", pl: "tablettes", f: true, unite: "carrés", uniteF: false },
  { sing: "quiche", pl: "quiches", f: true, unite: "parts", uniteF: true },
  { sing: "baguette", pl: "baguettes", f: true, unite: "morceaux", uniteF: false },
  { sing: "pastèque", pl: "pastèques", f: true, unite: "tranches", uniteF: true },
  { sing: "galette", pl: "galettes", f: true, unite: "parts", uniteF: true },
  { sing: "cake", pl: "cakes", f: false, unite: "tranches", uniteF: true },
  { sing: "orange", pl: "oranges", f: true, unite: "quartiers", uniteF: false },
  { sing: "planche", pl: "planches", f: true, unite: "morceaux", uniteF: false },
  { sing: "bande de papier", pl: "bandes de papier", f: true, unite: "morceaux", uniteF: false },
  { sing: "ficelle", pl: "ficelles", f: true, unite: "bouts", uniteF: false },
];
/** Fractions acceptées pour n/d : telle quelle, simplifiée, et l'écriture décimale si elle est courte. */
function attendusFraction(n: number, d: number): string[] {
  const s = simplifyFraction(n, d);
  const out = [fractionString(n, d), fractionStringSpaced(n, d)];
  if (s.d !== d && s.d !== 1) out.push(fractionString(s.n, s.d), fractionStringSpaced(s.n, s.d));
  if (s.d === 1) out.push(String(s.n));
  return out;
}

/* ─── FRACTION_EGALE (24/10/2026) : fractions égales, simplifier ───────────
   Niveau 6e : ni nombre premier ni PGCD nommé. On multiplie ou on divise le
   haut ET le bas par 2, 3, 4, 5 ou 10, et on recommence tant que c'est possible. */
/** Une fraction irréductible p/q (q de 2 à `qMax`) ; plus grande que 1 si `sup1` (7/3). */
function fractionIrreductible(qMax = 9, sup1 = false): [number, number] {
  for (;;) {
    const q = entierMixte(2, qMax);
    const p = sup1 ? entierMixte(q + 1, 3 * q - 1) : entierMixte(1, q - 1);
    if (gcd(p, q) === 1) return [p, q];
  }
}
/** « Simplifie au maximum » : SEULE la fraction irréductible est acceptée (6/8 ne vaut pas 3/4 ici). */
const attendusIrreductible = (p: number, q: number) => [`${p}/${q}`, `${p} / ${q}`];
/** Les gestes de 6e pour simplifier n/d : on divise par 10, 5, 4, 3 ou 2 tant que c'est possible.
 *  `null` si la fraction garde un diviseur commun que ces gestes ne trouvent pas (14/21). */
function simplifierPasAPas(n: number, d: number): { p: number; q: number; chaine: string; gestes: string[] } | null {
  let [a, b] = [n, d];
  const chaine = [`${n}/${d}`];
  const gestes: string[] = [];
  for (;;) {
    const k = [10, 5, 4, 3, 2].find((x) => a % x === 0 && b % x === 0);
    if (!k) break;
    gestes.push(`${a} ÷ ${k} = ${a / k} et ${b} ÷ ${k} = ${b / k}`);
    a /= k;
    b /= k;
    chaine.push(`${a}/${b}`);
  }
  return gcd(a, b) === 1 ? { p: a, q: b, chaine: chaine.join(" = "), gestes } : null;
}
const DEFINITION_EGALE =
  "Définition : deux fractions sont égales quand on passe de l’une à l’autre en multipliant, ou en divisant, le numérateur ET le dénominateur par le MÊME nombre.\n\n";

/* ⛔⛔ 03/11/2026 — D'ABORD DES QUESTIONS SIMPLES (Frédéric) : « le contexte est
   réservé aux étoiles ★3 et plus ». Ses 6e lisent difficilement : à ★1 et ★2,
   ni prénom, ni métier, ni situation de la vie. Une FIGURE (un disque, une
   bande…) partagée en parts égales, un GESTE (colorier, griser…), une phrase
   courte. La variété vient de la figure, du geste, de la tournure et du NOM
   des parts (des cinquièmes, des huitièmes), jamais d'une histoire. */
type Figure = { un: string; le: string; du: string; pl: string; f: boolean };
const FIGURES: Figure[] = [
  { un: "un disque", le: "le disque", du: "du disque", pl: "disques", f: false },
  { un: "un rectangle", le: "le rectangle", du: "du rectangle", pl: "rectangles", f: false },
  { un: "un carré", le: "le carré", du: "du carré", pl: "carrés", f: false },
  { un: "une bande", le: "la bande", du: "de la bande", pl: "bandes", f: true },
  { un: "une barre", le: "la barre", du: "de la barre", pl: "barres", f: true },
  { un: "une figure", le: "la figure", du: "de la figure", pl: "figures", f: true },
  { un: "un segment", le: "le segment", du: "du segment", pl: "segments", f: false },
];
/** « partagé » / « partagée » selon la figure. */
const partageF = (F: Figure) => (F.f ? "partagée" : "partagé");
/** Le geste sur les parts : « On en colorie 3. », « la fraction coloriée ». */
type Geste = { verbe: string; inf: string; pp: string };
const GESTES: Geste[] = [
  { verbe: "colorie", inf: "colorier", pp: "colorié" },
  { verbe: "grise", inf: "griser", pp: "grisé" },
  { verbe: "hachure", inf: "hachurer", pp: "hachuré" },
  { verbe: "prend", inf: "prendre", pp: "pris" },
];
/** « coloriée » (une fraction), « coloriées » (des parts). */
const ppF = (g: Geste) => `${g.pp}e`;
const ppFs = (g: Geste) => `${g.pp}es`;
/** L'impératif : « Colorie », « Prends ». */
const imp = (g: Geste) => Maj(g.verbe === "prend" ? "prends" : g.verbe);
/** « 1 part », « 3 parts ». */
const parts = (n: number) => (n > 1 ? "parts" : "part");
/** Le nom des parts : 1/5, c'est « un cinquième » ; 3/5, « trois cinquièmes ». */
const NOM_DEN: Record<number, [string, string]> = {
  2: ["demi", "demis"], 3: ["tiers", "tiers"], 4: ["quart", "quarts"], 5: ["cinquième", "cinquièmes"],
  6: ["sixième", "sixièmes"], 7: ["septième", "septièmes"], 8: ["huitième", "huitièmes"], 9: ["neuvième", "neuvièmes"],
  10: ["dixième", "dixièmes"], 11: ["onzième", "onzièmes"], 12: ["douzième", "douzièmes"],
};
const nomDen = (d: number, n = 2) => (n > 1 ? NOM_DEN[d][1] : NOM_DEN[d][0]);
const EN_MOTS = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze"];
/** « trois cinquièmes », « un quart » (n ≤ 12). */
const fractionEnMots = (n: number, d: number) => `${EN_MOTS[n]} ${nomDen(d, n)}`;

// Partagés avec fractions-calcul.bank.ts (même chantier, même vocabulaire).
export type { Prenom, Partage, Figure, Geste };
export {
  PRENOMS, PARTAGES, tirer, deuxPrenoms, il, Il, deP, inf, ppParts, partage, deU, egales, uniteN, Maj,
  attendusFraction, simplifyFraction, entierMixte,
  FIGURES, GESTES, partageF, ppF, ppFs, parts, nomDen, fractionEnMots,
};


// =====================================================================
// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN (comme en symétrie 6e).
// Frédéric : « trop de phrases ; il manque des questions courtes, style vrai
// ou faux, avec dessin » ; « il y a des élèves faibles ». Une phrase de 6 à 9
// mots, la réponse se lit sur la figure. Le dessin n'écrit pas la fraction.
// Correcteurs : correcteurs/fractions.ts (corrVfFraction).
// =====================================================================
type QVf = TutorGeneratedQuestionV4;
function vfFrac(text: string, vrai: boolean, explication: string, canvas: FractionCanvasData): QVf {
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
const SANS_ECRIT = { showFraction: false, showLabel: false } as const;
/** ★1 : la partie coloriée est-elle n/d ? Les pièges : la partie blanche, les parts inégales, n/(d−n). */
function genVfRepresenter(): QVf {
  const den = entierMixte(2, 8);
  const num = entierMixte(1, den - 1);
  const model = tirer(["bar", "circle"] as const);
  const vrai = Math.random() < 0.5;
  const piege = tirer(["blanc", "inegal", "rapport"] as const);
  if (!vrai && piege === "inegal") {
    return vfFrac(
      tirer([`Vrai ou faux : chaque part est 1/${den}.`, `Vrai ou faux : la figure est partagée en ${den} parts égales.`]),
      false,
      `Définition : une fraction partage un tout en parts ÉGALES.\n\nObservation : ici les ${den} parts n’ont pas la même taille.\n\nConclusion : faux.`,
      fractionCanvas({ model: "bar", fraction: { numerator: num, denominator: den }, display: { ...SANS_ECRIT, unequalParts: true } }),
    );
  }
  let [a, b] = [num, den];
  if (!vrai) {
    if (piege === "blanc" && den - num !== num) [a, b] = [den - num, den];
    else if (num !== den - num && den - num > 1) [a, b] = [num, den - num];
    else [a, b] = [num, den + 1];
  }
  return vfFrac(
    tirer([`Vrai ou faux : la partie coloriée est ${a}/${b}.`, `Vrai ou faux : on a colorié ${a}/${b} de la figure.`, `Vrai ou faux : ${a}/${b} de la figure est colorié.`]),
    vrai,
    `Méthode : en bas, toutes les parts (${den}) ; en haut, les parts coloriées (${num}).\n\nCalcul : la partie coloriée est ${num}/${den}.\n\nConclusion : ${vrai ? "vrai" : "faux"}.`,
    fractionCanvas({ model, fraction: { numerator: num, denominator: den }, display: SANS_ECRIT }),
  );
}
/** ★1 : le dénominateur, le numérateur, lus sur la figure. */
function genVfLire(): QVf {
  const den = entierMixte(3, 9);
  const num = entierMixte(1, den - 1);
  const quoi = tirer(["dénominateur", "numérateur"] as const);
  const juste = quoi === "dénominateur" ? den : num;
  const vrai = Math.random() < 0.5;
  const dit = vrai ? juste : tirer([quoi === "dénominateur" ? num : den, juste + 1, juste - 1].filter((x) => x >= 1 && x !== juste));
  return vfFrac(
    tirer([`Vrai ou faux : le ${quoi} est ${dit}.`, `Vrai ou faux : ici, le ${quoi} vaut ${dit}.`]),
    vrai,
    `Méthode : le dénominateur compte toutes les parts (${den}), le numérateur les parts coloriées (${num}).\n\nConclusion : le ${quoi} est ${juste} : ${vrai ? "vrai" : "faux"}.`,
    fractionCanvas({ model: tirer(["bar", "circle"] as const), fraction: { numerator: num, denominator: den }, display: SANS_ECRIT }),
  );
}
/** ★2 : deux barres de même dénominateur : la plus grande ? */
function genVfComparer(): QVf {
  const d = entierMixte(3, 9);
  let a = entierMixte(1, d - 1), b = entierMixte(1, d - 1);
  while (b === a) b = entierMixte(1, d - 1);
  const vrai = Math.random() < 0.5;
  const [x, y] = vrai === a > b ? [a, b] : [b, a];
  return vfFrac(
    tirer([`Vrai ou faux : ${x}/${d} est plus grand que ${y}/${d}.`, `Vrai ou faux : ${x}/${d} > ${y}/${d}.`]),
    x > y,
    `Méthode : même dénominateur, on compare les parts coloriées.\n\nCalcul : ${Math.max(x, y)} parts, c’est plus que ${Math.min(x, y)} parts.\n\nConclusion : ${x > y ? "vrai" : "faux"}.`,
    fractionCanvas({ model: "compare", fractions: [{ numerator: x, denominator: d, label: `${x}/${d}` }, { numerator: y, denominator: d, label: `${y}/${d}` }] }),
  );
}
/** ★2 : deux barres : les fractions sont-elles égales ? */
function genVfEgale(): QVf {
  const base = tirer([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]] as const);
  const k = tirer([2, 3]);
  const vrai = Math.random() < 0.5;
  const [a, b] = base;
  const c = vrai ? a * k : a * k + tirer([1, -1]);
  const d = b * k;
  return vfFrac(
    tirer([`Vrai ou faux : ${a}/${b} = ${c}/${d}.`, `Vrai ou faux : ${a}/${b} et ${c}/${d} sont égales.`]),
    vrai,
    `Méthode : on regarde si les deux barres sont coloriées sur la même longueur.\n\nCalcul : ${a}/${b} = ${a * k}/${d}.\n\nConclusion : ${vrai ? "vrai" : "faux"}.`,
    fractionCanvas({ model: "compare", fractions: [{ numerator: a, denominator: b, label: `${a}/${b}` }, { numerator: c, denominator: d, label: `${c}/${d}` }] }),
  );
}
function gabVf(id: string, microId: string, difficulty: number, hint: string, generate: () => QVf): TutorBankItemV4 {
  return { kind: "template", id, niveau: "6e", matiere: "maths", notionId: "fraction_nombre", microId, difficulty, theme: "neutral", hint, tags: ["fraction_nombre", "vrai_faux", "canvas", "template"], generate } as TutorBankItemV4;
}

export const fractionsBank: TutorBankItemV4[] = [
  gabVf("fraction_representer_tpl_vf_dessin", "fraction_representer", 1, "En bas : toutes les parts. En haut : les parts coloriées.", genVfRepresenter),
  gabVf("fraction_lire_ecrire_tpl_vf_dessin", "fraction_lire_ecrire", 1, "Le dénominateur compte toutes les parts.", genVfLire),
  gabVf("fraction_comparer_tpl_vf_dessin", "fraction_comparer", 2, "Même dénominateur : compare les parts coloriées.", genVfComparer),
  gabVf("fraction_egale_tpl_vf_dessin", "fraction_egale", 2, "Regarde si les deux barres sont coloriées pareil.", genVfEgale),
  // =========================
  // FRACTION_LIRE_ECRIRE
  // =========================
  {
    kind: "fixed",
    id: "fraction_lire_ecrire_fixed_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 1,
    theme: "neutral",
    text: "Quelle fraction représente 1 part sur 4 parts égales ?",
    format: "short",
    expected: ["1/4", "1 / 4", "0,25", "0.25"],
    comparator: "fraction_decimal_equivalent",
    hint: "Une part sur quatre.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Une fraction s’écrit avec le nombre de parts prises au numérateur et le nombre total de parts au dénominateur. Ici, une part sur 4 se note 1/4.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "lecture", "ecriture"],
  },
  {
    kind: "fixed",
    id: "fraction_lire_ecrire_fixed_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 1,
    theme: "neutral",
    text: "Quelle fraction représente 1 part sur 2 parts égales ?",
    format: "short",
    expected: ["1/2", "1 / 2", "0,5", "0.5"],
    comparator: "fraction_decimal_equivalent",
    hint: "Une part sur deux, c’est une moitié.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Une part sur 2 parts égales se note 1/2. Cette fraction représente une moitié.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "lecture", "moitie"],
  },
  {
    kind: "fixed",
    id: "fraction_lire_ecrire_fixed_3",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 1,
    theme: "neutral",
    text: "Quelle fraction représente 3 parts sur 5 parts égales ?",
    format: "short",
    expected: ["3/5", "3 / 5"],
    comparator: "fraction_decimal_equivalent",
    hint: "Le numérateur donne les parts prises.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("3 parts prises sur 5 parts égales se notent 3/5. Le 3 indique les parts prises et le 5 le nombre total de parts.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "lecture", "ecriture"],
  },
  {
    kind: "fixed",
    id: "fraction_lire_ecrire_fixed_4",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 2,
    theme: "neutral",
    text: "Quelle fraction représente 2 parts sur 8 parts égales ?",
    format: "short",
    expected: ["2/8", "2 / 8", "1/4", "1 / 4", "0,25", "0.25"],
    comparator: "fraction_decimal_equivalent",
    hint: "2 parts prises sur 8 au total.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("2 parts sur 8 se notent 2/8. Cette fraction peut aussi se simplifier en 1/4.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "lecture", "ecriture"],
  },
  {
    kind: "fixed",
    id: "fraction_lire_ecrire_qcm_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 2,
    theme: "neutral",
    text: "Choisis la fraction qui représente une part sur 5 parts égales.",
    format: "qcm",
    choices: ["1/5", "5/1", "1/4", "2/5"],
    expected: ["1/5"],
    comparator: "mcq_exact",
    hint: "Le dénominateur donne le nombre total de parts.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Une part sur 5 parts égales se note 1/5. Le 1 représente la part prise et le 5 le total.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "lecture", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_lire_ecrire_qcm_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 2,
    theme: "neutral",
    text: "Quelle fraction signifie “3 parts sur 4 parts égales” ?",
    format: "qcm",
    choices: ["3/4", "4/3", "1/4", "2/4"],
    expected: ["3/4"],
    comparator: "mcq_exact",
    hint: "3 parts prises, 4 parts au total.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("3 parts sur 4 se notent 3/4. Le numérateur est 3 et le dénominateur est 4.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "lecture", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_lire_ecrire_reunion_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 2,
    // 03/11/2026 : ★2, donc sans situation (le gâteau de La Réunion est parti).
    theme: "neutral",
    text: "Un disque a 8 parts égales. 2 sont coloriées. Quelle fraction est coloriée ?",
    format: "short",
    expected: ["2/8", "2 / 8", "1/4", "1 / 4", "0,25", "0.25"],
    comparator: "fraction_decimal_equivalent",
    hint: "2 parts sur 8, c’est aussi une fraction simplifiable.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("2 parts coloriées sur 8 se notent 2/8. Cette fraction se simplifie en 1/4.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "lecture", "ecriture"],
  },

  // =========================
  // FRACTION_REPRESENTER
  // =========================
  {
    kind: "fixed",
    id: "fraction_representer_fixed_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 1,
    theme: "neutral",
    text: "Une figure a 4 parts égales. Combien de parts colorier pour 3/4 ?",
    format: "short",
    expected: ["3", "trois"],
    comparator: "number_equal",
    hint: "Le numérateur indique le nombre de parts à colorier.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Dans la fraction 3/4, le numérateur 3 indique le nombre de parts à prendre ou à colorier. Il faut donc colorier 3 parts.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "representation"],
  },
  {
    kind: "fixed",
    id: "fraction_representer_fixed_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 1,
    theme: "neutral",
    text: "Combien faut-il colorier de parts pour représenter 2/5 ?",
    format: "short",
    expected: ["2", "deux"],
    comparator: "number_equal",
    hint: "Le numérateur donne le nombre de parts colorées.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Dans 2/5, le numérateur vaut 2. Il faut donc colorier 2 parts.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "representation"],
  },
  {
    kind: "fixed",
    id: "fraction_representer_fixed_3",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 2,
    theme: "neutral",
    text: "Pour représenter 4/6, combien de parts égales doit avoir la figure au total ?",
    format: "short",
    expected: ["6", "six"],
    comparator: "number_equal",
    hint: "Le dénominateur donne le nombre total de parts.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Dans 4/6, le dénominateur 6 indique le nombre total de parts égales. La figure doit donc être partagée en 6 parts.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "representation"],
  },
  {
    kind: "fixed",
    id: "fraction_representer_qcm_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 2,
    theme: "neutral",
    text: "Pour représenter 4/6, combien de parts égales doit avoir la figure au total ?",
    format: "qcm",
    choices: ["4", "6", "10", "24"],
    expected: ["6"],
    comparator: "mcq_exact",
    hint: "Le dénominateur donne le nombre total de parts.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Le dénominateur de 4/6 est 6. Il faut donc 6 parts égales au total.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "representation", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_representer_qcm_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 2,
    theme: "neutral",
    text: "Pour représenter 5/8, combien de parts doivent être colorées ?",
    format: "qcm",
    choices: ["3", "5", "8", "13"],
    expected: ["5"],
    comparator: "mcq_exact",
    hint: "Le numérateur donne le nombre de parts colorées.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Dans 5/8, le numérateur vaut 5. Il faut donc colorier 5 parts.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "representation", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_representer_reunion_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 2,
    // 03/11/2026 : ★2, donc sans situation (le plateau de bonbons piments est parti).
    theme: "neutral",
    text: "Un rectangle a 6 parts égales. Combien de parts colorier pour 4/6 ?",
    format: "short",
    expected: ["4", "quatre"],
    comparator: "number_equal",
    hint: "4/6 signifie 4 parts parmi 6.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("4/6 signifie que l’on prend 4 parts sur 6 parts égales. Il faut donc colorier 4 parts.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "representation"],
  },

  // =========================
  // FRACTION_QUANTITE
  // =========================
  {
    kind: "fixed",
    id: "fraction_quantite_fixed_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 2,
    theme: "neutral",
    text: "La moitié de 10, c’est combien ?",
    format: "short",
    expected: ["5"],
    comparator: "number_equal",
    hint: "Partage 10 en 2 parts égales.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("La moitié signifie partager en 2 parts égales. 10 partagé en 2 donne 5.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "quantite", "moitie"],
  },
  {
    kind: "fixed",
    id: "fraction_quantite_fixed_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 2,
    theme: "neutral",
    text: "Le quart de 20, c’est combien ?",
    format: "short",
    expected: ["5"],
    comparator: "number_equal",
    hint: "Le quart, c’est partager en 4 parts égales.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Le quart signifie partager en 4 parts égales. 20 partagé en 4 donne 5.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "quantite", "quart"],
  },
  {
    kind: "fixed",
    id: "fraction_quantite_fixed_3",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 3,
    theme: "neutral",
    text: "Les 3/4 de 12, c’est combien ?",
    format: "short",
    expected: ["9"],
    comparator: "number_equal",
    hint: "Commence par trouver 1/4 de 12.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Le quart de 12 vaut 3. Donc les 3/4 de 12 valent 3 × 3 = 9.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "quantite"],
  },
  {
    kind: "fixed",
    id: "fraction_quantite_fixed_4",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 3,
    theme: "neutral",
    text: "Les 2/3 de 15, c’est combien ?",
    format: "short",
    expected: ["10"],
    comparator: "number_equal",
    hint: "Commence par trouver 1/3 de 15.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Le tiers de 15 vaut 5. Donc les 2/3 de 15 valent 2 × 5 = 10.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "quantite"],
  },
  {
    kind: "fixed",
    id: "fraction_quantite_qcm_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 2,
    theme: "neutral",
    text: "Quelle est la moitié de 14 ?",
    format: "qcm",
    choices: ["6", "7", "8", "9"],
    expected: ["7"],
    comparator: "mcq_exact",
    hint: "Divise par 2.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("La moitié de 14 s’obtient en divisant 14 par 2. On trouve 7.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "quantite", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_quantite_qcm_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 2,
    theme: "neutral",
    text: "Quel est le quart de 16 ?",
    format: "qcm",
    choices: ["2", "4", "8", "12"],
    expected: ["4"],
    comparator: "mcq_exact",
    hint: "Divise par 4.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Le quart de 16 s’obtient en divisant 16 par 4. On trouve 4.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "quantite", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_quantite_reunion_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 3,
    theme: "reunion",
    text: "Au marché de Saint-Pierre, 1/2 d’une caisse de 18 mangues est vendue. Combien de mangues cela fait-il ?",
    format: "short",
    expected: ["9"],
    comparator: "number_equal",
    hint: "La moitié de 18.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("La moitié de 18 vaut 9. Donc 1/2 d’une caisse de 18 mangues représente 9 mangues.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "quantite", "reunion"],
  },

  // FRACTION_DECIMAL : refaite le 31/10/2026 dans fraction-decimal.bank.ts.

  // =========================
  // FRACTION_COMPARE
  // =========================
  {
    kind: "fixed",
    id: "fraction_comparer_fixed_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 2,
    theme: "neutral",
    text: "Compare 1/4 et 1/2 : laquelle est la plus grande ?",
    format: "short",
    expected: ["1/2", "1 / 2", "0,5", "0.5"],
    comparator: "fraction_decimal_equivalent",
    hint: "Une moitié est plus grande qu’un quart.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("1/2 vaut 0,5 et 1/4 vaut 0,25. Comme 0,5 est plus grand que 0,25, la plus grande fraction est 1/2.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "comparaison"],
  },
  {
    kind: "fixed",
    id: "fraction_comparer_fixed_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 2,
    theme: "neutral",
    text: "Compare 3/5 et 1/5 : laquelle est la plus grande ?",
    format: "short",
    expected: ["3/5", "3 / 5"],
    comparator: "fraction_decimal_equivalent",
    hint: "Même dénominateur : compare les numérateurs.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Quand les dénominateurs sont les mêmes, on compare les numérateurs. Comme 3 est plus grand que 1, 3/5 est plus grande que 1/5.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "comparaison"],
  },
  {
    kind: "fixed",
    id: "fraction_comparer_fixed_3",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 3,
    theme: "neutral",
    text: "Compare 2/4 et 3/4 : laquelle est la plus grande ?",
    format: "short",
    expected: ["3/4", "3 / 4"],
    comparator: "fraction_decimal_equivalent",
    hint: "Même dénominateur.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Les deux fractions ont le même dénominateur 4. Comme 3 est plus grand que 2, 3/4 est plus grande que 2/4.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "comparaison"],
  },
  {
    kind: "fixed",
    id: "fraction_comparer_fixed_4",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 3,
    theme: "neutral",
    text: "Compare 2/3 et 3/4 : laquelle est la plus grande ?",
    format: "short",
    expected: ["3/4", "3 / 4", "0,75", "0.75"],
    comparator: "fraction_decimal_equivalent",
    hint: "Tu peux comparer les valeurs décimales.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("2/3 vaut environ 0,67 et 3/4 vaut 0,75. Comme 0,75 est plus grand, 3/4 est la plus grande fraction.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "comparaison"],
  },
  {
    kind: "fixed",
    id: "fraction_comparer_qcm_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 2,
    theme: "neutral",
    text: "Quelle fraction est la plus grande ?",
    format: "qcm",
    choices: ["1/3", "2/3", "1/6", "1/2"],
    expected: ["2/3"],
    comparator: "mcq_exact",
    hint: "Tu peux comparer les fractions ou penser à leur valeur.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("2/3 vaut environ 0,67. C’est plus grand que 1/2, 1/3 et 1/6. La plus grande fraction est donc 2/3.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "comparaison", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_comparer_qcm_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 2,
    theme: "neutral",
    text: "Quelle fraction est la plus petite ?",
    format: "qcm",
    choices: ["1/2", "1/4", "3/4", "2/4"],
    expected: ["1/4"],
    comparator: "mcq_exact",
    hint: "Pense à 0,5 ; 0,25 ; 0,75.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("1/2 vaut 0,5, 1/4 vaut 0,25, 3/4 vaut 0,75 et 2/4 vaut aussi 0,5. La plus petite fraction est donc 1/4.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "comparaison", "qcm"],
  },

  // =========================
  // FRACTION_DEFIS
  // =========================
  {
    kind: "fixed",
    id: "fraction_defi_fixed_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 1,
    theme: "neutral",
    text: "Sur 8 parts égales d’un disque, on en colorie 4. Quelle fraction ?",
    format: "short",
    expected: ["4/8", "4 / 8", "1/2", "1 / 2", "0,5", "0.5"],
    comparator: "fraction_decimal_equivalent",
    hint: "4 parts sur 8, c’est aussi une moitié.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("4 parts coloriées sur 8 parts égales se notent 4/8. Cette fraction correspond aussi à 1/2.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "defi"],
  },
  {
    kind: "fixed",
    id: "fraction_defi_fixed_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 2,
    theme: "neutral",
    text: "Combien vaut 1/3 de 12 ?",
    format: "short",
    expected: ["4"],
    comparator: "number_equal",
    hint: "Partage 12 en 3 parts égales.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("1/3 de 12, c’est le tiers de 12 : 12 ÷ 3 = 4.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "defi", "quantite"],
  },
  {
    kind: "fixed",
    id: "fraction_defi_fixed_3",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 3,
    theme: "neutral",
    text: "Quelle fraction est équivalente à 2/8 ?",
    format: "qcm",
    choices: ["1/2", "1/4", "2/4", "4/8"],
    expected: ["1/4"],
    comparator: "mcq_exact",
    hint: "Simplifie 2/8.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Si on simplifie 2/8 en divisant le numérateur et le dénominateur par 2, on obtient 1/4. Les deux fractions sont donc équivalentes.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "defi", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_defi_fixed_4",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 3,
    theme: "reunion",
    text: "À La Réunion, une famille partage 24 samoussas. Si 1/4 est mangé, combien de samoussas ont été mangés ?",
    format: "short",
    expected: ["6"],
    comparator: "number_equal",
    hint: "Le quart de 24.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("Le quart de 24 vaut 24 ÷ 4 = 6. Donc 6 samoussas ont été mangés.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "defi", "reunion"],
  },
  {
    kind: "fixed",
    id: "fraction_defi_fixed_5",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 4,
    theme: "neutral",
    text: "Tu hésites entre 2/3 et 3/4. Quelle fraction est la plus grande ?",
    format: "short",
    expected: ["3/4", "3 / 4", "0,75", "0.75"],
    comparator: "fraction_decimal_equivalent",
    hint: "Compare leurs valeurs décimales.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("2/3 vaut environ 0,67 alors que 3/4 vaut 0,75. Comme 0,75 est plus grand, la plus grande fraction est 3/4.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "defi", "comparaison"],
  },
  {
    kind: "fixed",
    id: "fraction_defi_fixed_6",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 5,
    theme: "neutral",
    text: "Pourquoi 2/4 et 1/2 représentent-elles la même quantité ?",
    format: "qcm",
    choices: [
      "si on regroupe les 4 parts deux par deux, 2 parts sur 4 font 1 part sur 2",
      "parce que 2/4 a plus de parts, donc c’est plus grand",
      "parce que 2 + 4 = 6 et 1 + 2 = 3",
      "elles ne représentent pas la même quantité",
    ],
    expected: ["si on regroupe les 4 parts deux par deux, 2 parts sur 4 font 1 part sur 2"],
    comparator: "mcq_exact",
    hint: "Pense à une figure partagée en 4 parts.",
    explanation:
      "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
      "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
      "Calcul : " +
      ("2/4 signifie 2 parts sur 4. Si on regroupe ces 4 parts en 2 groupes égaux, 2 parts sur 4 correspondent à 1 part sur 2. Donc 2/4 et 1/2 représentent la même quantité.") +
      "\n\nConclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "defi", "raisonnement"],
  },

  // =========================
  // TEMPLATES - LIRE ET ECRIRE
  // =========================
  {
    kind: "template",
    id: "fraction_lire_ecrire_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 1,
    theme: "neutral",
    hint: "Numérateur = parts prises ; dénominateur = parts totales.",
    tags: ["fraction_nombre", "lecture", "template"],
    // 03/11/2026 : ★1, une figure et un geste, sans situation (voir FIGURES).
    generate: () => {
      const F = tirer(FIGURES);
      const g = tirer(GESTES);
      const den = entierMixte(2, 10);
      const num = entierMixte(1, den - 1);
      const sont = num > 1 ? `${num} parts sont ${ppFs(g)}` : `1 part est ${ppF(g)}`;
      // 07/11/2026 : 12 mots au plus (★1) ; la figure reste dans la moitié des tournures.
      const nPp = `${num} ${num > 1 ? ppFs(g) : ppF(g)}`;
      const tournures = [
        `Sur ${den} parts égales, on en ${g.verbe} ${num}. Quelle fraction est ${ppF(g)} ?`,
        `${Maj(F.le)} a ${den} parts égales. ${Maj(sont)}. Quelle fraction ?`,
        `On ${g.verbe} ${num} ${parts(num)} sur ${den} parts égales. Quelle fraction est-ce ?`,
        `On en ${g.verbe} ${num} sur ${den} parts égales. La fraction ${ppF(g)} est …/…`,
        `${Maj(sont)} sur ${den} parts égales. Écris cette fraction.`,
        `${Maj(F.le)} : ${den} parts égales, ${nPp}. Quelle fraction est ${ppF(g)} ?`,
        `${Maj(F.un)} a ${den} parts égales. On en ${g.verbe} ${num}. Quelle fraction ?`,
      ];
      return {
        text: tirer(tournures),
        format: "short",
        expected: attendusFraction(num, den),
        comparator: "fraction_decimal_equivalent",
        explanation: "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
          "Méthode : le dénominateur (en bas) compte toutes les parts ; le numérateur (en haut) compte les parts prises.\n\n" +
          "Calcul : " +
          `${Maj(F.le)} a ${den} parts en tout : le dénominateur est ${den}. On en ${g.verbe} ${num} : le numérateur est ${num}. La fraction est ${num}/${den}.` +
          "\n\nConclusion : la fraction est " + fractionString(num, den) + ".",
      };
    },
  },
  {
    // 03/11/2026 : les situations de l'ancien gabarit ★1, montées à ★3.
    kind: "template",
    id: "fraction_lire_ecrire_tpl_situation",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 3,
    theme: "neutral",
    hint: "Numérateur = parts prises ; dénominateur = parts totales.",
    tags: ["fraction_nombre", "lecture", "situation", "template"],
    generate: () => {
      const s = tirer(PARTAGES);
      const x = tirer(PRENOMS);
      const den = entierMixte(2, Math.min(s.dMax, 12));
      const num = entierMixte(1, den - 1);
      const tournures = [
        `${x.p} partage ${s.un} en ${den} ${s.unite} ${egales(s)}. ${Il(x)} en ${s.verbe} ${num}. Quelle fraction ${s.du} a-t-${il(x)} ${s.pp}e ?`,
        `${Maj(s.un)} est partagé${s.f ? "e" : ""} en ${den} ${s.unite} ${egales(s)}. ${x.p} en ${s.verbe} ${num}. Écris la fraction ${s.du} que cela représente.`,
        `${x.p} ${s.verbe} ${num} ${uniteN(s, num)} sur les ${den} ${s.unite} ${egales(s)} ${s.du}. Quelle fraction ${s.du} est-ce ?`,
        `Complète. ${Maj(s.le)} a ${den} ${s.unite} ${egales(s)}. ${x.p} en ${s.verbe} ${num}. ${Il(x)} a ${s.pp} …/… ${s.du}.`,
      ];
      return {
        text: tirer(tournures),
        format: "short",
        expected: attendusFraction(num, den),
        comparator: "fraction_decimal_equivalent",
        explanation: "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
          "Méthode : le dénominateur (en bas) compte toutes les parts ; le numérateur (en haut) compte les parts prises.\n\n" +
          "Calcul : " +
          `${s.le.replace(/^./, (c) => c.toUpperCase())} a ${den} ${s.unite} en tout : le dénominateur est ${den}. ${x.p} en ${s.verbe} ${num} : le numérateur est ${num}. La fraction est ${num}/${den}.` +
          "\n\nConclusion : la fraction est " + fractionString(num, den) + ".",
      };
    },
  },
  {
    kind: "template",
    id: "fraction_lire_ecrire_qcm_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 2,
    theme: "neutral",
    hint: "Le dénominateur correspond au nombre total de parts.",
    tags: ["fraction_nombre", "lecture", "qcm", "template"],
    generate: () => {
      const F = tirer(FIGURES);
      const g = tirer(GESTES);
      const den = entierMixte(3, 12);
      const num = entierMixte(1, den - 1);
      const good = fractionString(num, den);
      const v = num / den;
      // Les pièges : fraction renversée, parts restantes, parts prises sur parts restantes…
      // jamais une fraction ÉGALE à la bonne (2/4 face à 1/2).
      const pieges = [
        [den, num], [den - num, den], [num, den - num], [num, den + num], [num + 1, den], [num, den + 1],
      ]
        .filter(([a, b]) => a > 0 && b > 0 && Math.abs(a / b - v) > 1e-9)
        .map(([a, b]) => fractionString(a, b));
      const distractors = shuffle(Array.from(new Set(pieges)).filter((y) => y !== good)).slice(0, 3);
      // 03/11/2026 : ★2, une figure et un geste, sans situation.
      const tournures = [
        // 07/11/2026 : 15 mots au plus (★2).
        `${Maj(F.un)} est ${partageF(F)} en ${den} parts égales. On en ${g.verbe} ${num}. Quelle fraction ?`,
        `${Maj(F.un)} a ${den} parts égales. On en ${g.verbe} ${num}. Quelle fraction cela fait-il ?`,
        `On ${g.verbe} ${num} des ${den} parts égales ${F.du}. Quelle écriture est la bonne ?`,
        `Sur les ${den} parts égales ${F.du}, on en ${g.verbe} ${num}. Quelle fraction est-ce ?`,
        `${Maj(F.le)} a ${den} parts égales et ${num > 1 ? `${num} sont ${ppFs(g)}` : `1 est ${ppF(g)}`}. Quelle fraction est ${ppF(g)} ?`,
      ];
      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle([good, ...distractors]),
        expected: [good],
        comparator: "mcq_exact",
        explanation: "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
          "Méthode : le dénominateur (en bas) compte toutes les parts ; le numérateur (en haut) compte les parts prises.\n\n" +
          "Calcul : " +
          `${den} parts en tout, ${num} ${num > 1 ? ppFs(g) : ppF(g)} : ${good}.` +
          "\n\nConclusion : la bonne écriture est " + good + ".",
      };
    },
  },
  {
    kind: "template",
    id: "fraction_lire_ecrire_tpl_deux_enfants",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 4,
    theme: "neutral",
    hint: "Compte d’abord toutes les parts : c’est le dénominateur.",
    tags: ["fraction_nombre", "lecture", "template"],
    generate: () => {
      const s = tirer(PARTAGES);
      const [x, y] = deuxPrenoms();
      const den = entierMixte(5, Math.max(6, Math.min(s.dMax, 12)));
      const a = entierMixte(1, den - 3);
      const b = entierMixte(1, den - a - 1);
      const debut = tirer([
        `${Maj(s.un)} a ${den} ${s.unite} ${egales(s)}. ${x.p} en ${s.verbe} ${a}, puis ${y.p} en ${s.verbe} ${b}.`,
        `${x.p} et ${y.p} partagent ${s.un} en ${den} ${s.unite} ${egales(s)}. ${x.p} en ${s.verbe} ${a} et ${y.p} en ${s.verbe} ${b}.`,
      ]);
      const cas = tirer(["reste", "ensemble", "second"] as const);
      const question =
        cas === "reste"
          ? `Quelle fraction ${s.du} reste-t-il ?`
          : cas === "ensemble"
            ? `Quelle fraction ${s.du} ont-${x.f && y.f ? "elles" : "ils"} ${s.pp}e à eux deux ?`
            : `Quelle fraction ${s.du} ${y.p} a-t-${il(y)} ${s.pp}e ?`;
      const n = cas === "reste" ? den - a - b : cas === "ensemble" ? a + b : b;
      return {
        text: `${debut} ${question}`,
        format: "short",
        expected: attendusFraction(n, den),
        comparator: "fraction_decimal_equivalent",
        explanation:
          "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
          "Méthode : le dénominateur compte toutes les parts ; le numérateur compte les parts demandées.\n\n" +
          "Calcul : " +
          (cas === "reste"
            ? `${a} + ${b} = ${a + b} ${s.unite} sont prises. Il en reste ${den} − ${a + b} = ${n} sur ${den}.`
            : cas === "ensemble"
              ? `À eux deux : ${a} + ${b} = ${n} ${s.unite} sur ${den}.`
              : `${y.p} en ${s.verbe} ${b} sur ${den}.`) +
          `\n\nConclusion : la fraction est ${n}/${den}.`,
      };
    },
  },

  // =========================
  // TEMPLATES - REPRESENTER
  // =========================
  {
    kind: "template",
    id: "fraction_representer_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 1,
    theme: "neutral",
    hint: "Le numérateur donne le nombre de parts colorées.",
    tags: ["fraction_nombre", "representation", "template"],
    // 03/11/2026 : ★1, une figure et un geste, sans situation.
    generate: () => {
      const F = tirer(FIGURES);
      const g = tirer(GESTES);
      const den = entierMixte(3, 10);
      const num = entierMixte(1, den - 1);
      const s = { unite: "parts" };
      const tournures = [
        // 07/11/2026 : 12 mots au plus (★1).
        `${Maj(F.le)} a ${den} parts égales. Combien de parts montrent ${num}/${den} ?`,
        `Sur ${den} parts égales, combien faut-il en ${g.inf} pour ${num}/${den} ?`,
        `${Maj(F.un)} a ${den} parts égales. ${imp(g)} ${num}/${den}. Combien de parts ${ppFs(g)} ?`,
        `Pour ${num}/${den}, on partage en ${den} parts égales. Combien faut-il en ${g.inf} ?`,
        `${num}/${den} ${F.du} : combien de parts ${g.inf} sur ${den} parts égales ?`,
      ];
      return {
        text: tirer(tournures),
        format: "short",
        expected: [String(num)],
        comparator: "number_equal",
        explanation: "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
          "Méthode : le dénominateur dit en combien de parts on partage ; le numérateur dit combien on en prend.\n\n" +
          "Calcul : " +
          `Dans ${num}/${den}, le dénominateur ${den} correspond aux ${den} ${s.unite}. Le numérateur ${num} dit combien on en prend : ${num}.` +
          `\n\nConclusion : ${num} ${parts(num)}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_representer_qcm_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 2,
    theme: "neutral",
    hint: "Le dénominateur donne le nombre total de parts.",
    tags: ["fraction_nombre", "representation", "qcm", "template"],
    // 03/11/2026 : ★2, une figure et un geste, sans situation.
    generate: () => {
      const F = tirer(FIGURES);
      const g = tirer(GESTES);
      const den = entierMixte(4, 10);
      // Le numérateur part de 2 : avec 1, le piège « numérateur + dénominateur »
      // valait « dénominateur + 1 », l'autre piège — la même ligne deux fois.
      const num = entierMixte(2, den - 1);
      const tournures = [
        // 07/11/2026 : 15 mots au plus (★2).
        `On veut ${g.inf} ${num}/${den} ${F.du}. En combien de parts égales faut-il partager ?`,
        `On partage ${F.le} en parts égales pour montrer ${num}/${den}. Combien de parts ?`,
        `${imp(g)} ${num}/${den} ${F.du}. Combien de parts égales dessiner en tout ?`,
        `Combien de parts égales pour représenter ${num}/${den} ${F.du} ?`,
        `Pour ${g.inf} ${num}/${den} ${F.du}, combien de parts égales faut-il en tout ?`,
        `Combien de parts égales faut-il pour montrer ${num}/${den} ${F.du} ?`,
        `${Maj(F.le)} montre ${num}/${den}. En combien de parts égales est-${F.f ? "elle" : "il"} ${partageF(F)} ?`,
        `${num}/${den} ${F.du} : combien de parts égales en tout ?`,
        `${num}/${den} ${F.du} : en combien de parts égales partage-t-on ${F.le} ?`,
      ];

      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle([
          String(den),
          String(num),
          String(den + 1),
          String(num + den),
        ]),
        expected: [String(den)],
        comparator: "mcq_exact",
        explanation: "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
          "Méthode : on repère le numérateur, le dénominateur et les parts concernées.\n\n" +
          "Calcul : " +
          (`Dans ${num}/${den}, le dénominateur ${den} indique le nombre total de parts.`) +
          "\n\nConclusion : on garde la réponse obtenue.",
      };
    },
  },
  {
    kind: "template",
    id: "fraction_representer_tpl_parts_plus_fines",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 3,
    theme: "neutral",
    hint: "Combien de petites parts font une part de la fraction ?",
    tags: ["fraction_nombre", "representation", "equivalence", "template"],
    generate: () => {
      const s = tirer(PARTAGES.filter((p) => p.dMax >= 8));
      const x = tirer(PRENOMS);
      let b = 2, k = 2;
      do {
        b = entierMixte(2, 5);
        k = entierMixte(2, 4);
      } while (b * k > s.dMax);
      const a = entierMixte(1, b - 1);
      const d = b * k;
      const n = a * k;
      const tournures = [
        `${x.p} veut ${inf(s)} ${a}/${b} ${s.du}. ${Maj(s.le)} est ${partage(s)} en ${d} ${s.unite} ${egales(s)}. Combien ${deU(s)} doit-${il(x)} ${inf(s)} ?`,
        `${Maj(s.le)} ${deP(x)} a ${d} ${s.unite} ${egales(s)}. ${Il(x)} en ${s.verbe} ${a}/${b}. Combien ${deU(s)} cela fait-il ?`,
        `${Maj(s.un)} est ${partage(s)} en ${d} ${s.unite} ${egales(s)}. Combien ${deU(s)} faut-il colorier pour montrer ${a}/${b} ${s.du} ?`,
        `${x.p} a ${s.pp} ${a}/${b} ${s.du}, qui avait ${d} ${s.unite} ${egales(s)}. Combien ${deU(s)} a-t-${il(x)} ${ppParts(s)} ?`,
      ];
      return {
        text: tirer(tournures),
        format: "short",
        expected: [String(n)],
        comparator: "number_equal",
        explanation:
          "Définition : une fraction représente des parts égales d’un tout.\n\n" +
          `Méthode : ${a}/${b}, c’est ${a} part${a > 1 ? "s" : ""} sur ${b}. On regarde combien de petites ${s.unite} font une de ces parts.\n\n` +
          `Calcul : ${d} ${s.unite} ${s.uniteF ? "partagées" : "partagés"} en ${b} groupes égaux : ${d} ÷ ${b} = ${k} ${s.unite} par groupe. Pour ${a} groupe${a > 1 ? "s" : ""} : ${a} × ${k} = ${n}.\n\n` +
          `Conclusion : ${n} ${uniteN(s, n)} sur ${d}, c’est bien ${a}/${b} (car ${n}/${d} = ${a}/${b}).`,
      };
    },
  },

  // =========================
  // TEMPLATES - QUANTITE
  // =========================
  {
    kind: "template",
    id: "fraction_quantite_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 2,
    theme: "neutral",
    hint: "Partage la quantité en parts égales.",
    tags: ["fraction_nombre", "quantite", "template"],
    // 03/11/2026 : ★2, sans situation (les collections sont montées à ★3).
    generate: () => questionQuantiteSimple(),
  },
  {
    // 03/11/2026 : « la moitié / le tiers / le quart » en situation, monté de ★2.
    kind: "template",
    id: "fraction_quantite_tpl_situation",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 3,
    theme: "neutral",
    hint: "Partage la quantité en parts égales.",
    tags: ["fraction_nombre", "quantite", "situation", "template"],
    generate: () => questionQuantite([2, 3, 4], 1, 1, true),
  },
  {
    kind: "template",
    id: "fraction_quantite_tpl_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 3,
    theme: "neutral",
    hint: "Commence par trouver une part.",
    tags: ["fraction_nombre", "quantite", "template"],
    generate: () => questionQuantite([3, 4, 5], 2, 4),
  },
  {
    kind: "template",
    id: "fraction_quantite_qcm_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_calcul",
    microId: "fraction_quantite",
    difficulty: 2,
    theme: "neutral",
    hint: "Moitié = ÷2 ; quart = ÷4.",
    tags: ["fraction_nombre", "quantite", "qcm", "template"],
    generate: () => {
      // 03/11/2026 : ★2, sans situation (donc sans unité).
      const q = questionQuantiteSimple();
      const good = Number(String(q.expected[0]));
      const base = Number(q.text.match(/\d+/)![0]);
      const d = Math.round(base / good);
      // Les confusions : moitié ↔ quart ↔ tiers, ce qui reste, une part de trop.
      const distractors = shuffle(
        Array.from(new Set([base / 2, base / 3, base / 4, base - good, 2 * good, good + 1, good - 1, good + 2]))
          .filter((n) => Number.isInteger(n) && n > 0 && n !== good),
      ).slice(0, 3);
      const unite = "";

      return {
        text: q.text,
        format: "qcm",
        choices: shuffle([`${good}${unite}`, ...distractors.map((n) => `${n}${unite}`)]),
        expected: [`${good}${unite}`],
        comparator: "mcq_exact",
        explanation:
          "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
          `Méthode : ${FRACTION_EN_MOTS[d]}, c’est 1/${d} : on partage en ${d} parts égales.\n\n` +
          "Calcul : " +
          `${Maj(FRACTION_EN_MOTS[d])} de ${base} vaut ${base} ÷ ${d} = ${good}.` +
          `\n\nConclusion : ${FRACTION_EN_MOTS[d]} de ${base}, c’est ${good}${unite} — pas ce qui reste (${base - good}).`,
      };
    },
  },

  // =========================
  // TEMPLATES - COMPARE
  // =========================
  {
    kind: "template",
    id: "fraction_comparer_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 2,
    theme: "neutral",
    hint: "Même dénominateur : compare les numérateurs.",
    tags: ["fraction_nombre", "comparaison", "template"],
    // 03/11/2026 : ★2, sans situation ; la figure et le geste donnent la variété.
    generate: () => {
      const F = tirer(FIGURES);
      const g = tirer(GESTES);
      const den = entierMixte(3, 12);
      const a = entierMixte(1, den - 1);
      let b = entierMixte(1, den - 1);
      while (b === a) b = entierMixte(1, den - 1);
      const grande = Math.random() < 0.6;
      const mot = grande ? "la plus grande" : "la plus petite";
      const rep = grande ? Math.max(a, b) : Math.min(a, b);
      const tournures = [
        `Compare ${a}/${den} et ${b}/${den}. Quelle fraction est ${mot} ?`,
        `Quelle est ${mot} fraction : ${b}/${den} ou ${a}/${den} ?`,
        `${a}/${den} et ${b}/${den} : laquelle est ${mot} ?`,
        `Entre ${a}/${den} et ${b}/${den}, quelle fraction est ${mot} ?`,
        // 07/11/2026 : 15 mots au plus (★2).
        `${Maj(F.un)} a ${den} parts égales. Quelle est ${mot} : ${a}/${den} ou ${b}/${den} ?`,
        `${a}/${den} ${F.du} ou ${b}/${den} ${F.du} : quelle fraction est ${mot} ?`,
        `Sur deux ${F.pl} identiques, on ${g.verbe} ${a}/${den} et ${b}/${den}. Écris ${mot}.`,
      ];

      return {
        text: tirer(tournures),
        format: "short",
        expected: attendusFraction(rep, den),
        comparator: "fraction_decimal_equivalent",
        explanation: "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
          "Méthode : même dénominateur, donc des parts de même taille : on compare les numérateurs.\n\n" +
          "Calcul : " +
          `${Math.min(a, b)} < ${Math.max(a, b)}, donc ${Math.min(a, b)}/${den} < ${Math.max(a, b)}/${den}.` +
          `\n\nConclusion : ${mot} est ${rep}/${den}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_comparer_tpl_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 3,
    theme: "neutral",
    hint: "Tu peux penser à la valeur décimale.",
    tags: ["fraction_nombre", "comparaison", "template"],
    generate: () => {
      // Programme de 6e : l'un des dénominateurs est un multiple de l'autre.
      const s = tirer(PARTAGES);
      const [x, y] = deuxPrenoms();
      const d1 = entierMixte(2, 6);
      const k = entierMixte(2, d1 <= 3 ? 4 : 2);
      const d2 = d1 * k;
      const n1 = entierMixte(1, d1 - 1);
      let n2 = entierMixte(1, d2 - 1);
      while (n2 === n1 * k) n2 = entierMixte(1, d2 - 1);
      const [left, right] = shuffle([{ n: n1, d: d1 }, { n: n2, d: d2 }]);
      const grande = Math.random() < 0.6;
      const mot = grande ? "la plus grande" : "la plus petite";
      const leftVal = left.n / left.d;
      const rightVal = right.n / right.d;
      const good = (leftVal > rightVal) === grande ? left : right;
      const tournures = [
        `${x.p} compare ${left.n}/${left.d} et ${right.n}/${right.d} ${s.du}. Quelle fraction est ${mot} ?`,
        `${x.p} a ${s.pp} ${left.n}/${left.d} ${s.du}. ${y.p} a ${s.pp} ${right.n}/${right.d} d’un${s.f ? "e" : ""} autre, de la même taille. Écris ${mot} des deux fractions.`,
        `${x.p} hésite : ${left.n}/${left.d} ou ${right.n}/${right.d} ${s.du} ? Quelle est ${mot} fraction ?`,
        `${x.p} dit que ${left.n}/${left.d} et ${right.n}/${right.d} sont difficiles à comparer. Aide-${x.f ? "la" : "le"} : laquelle est ${mot} ?`,
        `${x.p} et ${y.p} partagent ${s.un}. L’un${x.f && y.f ? "e" : ""} en veut ${left.n}/${left.d}, l’autre ${right.n}/${right.d}. Quelle fraction est ${mot} ?`,
      ];

      return {
        text: tirer(tournures),
        format: "short",
        expected: attendusFraction(good.n, good.d),
        comparator: "fraction_decimal_equivalent",
        explanation: "Définition : comparer deux fractions, c’est comparer les quantités qu’elles représentent.\n\n" +
          `Méthode : ${d2} est un multiple de ${d1} (${d1} × ${k} = ${d2}). On écrit ${n1}/${d1} avec le dénominateur ${d2}.\n\n` +
          "Calcul : " +
          `${n1}/${d1} = ${n1 * k}/${d2}. On compare ${n1 * k}/${d2} et ${n2}/${d2} : même dénominateur, on compare ${n1 * k} et ${n2}.` +
          `\n\nConclusion : ${mot} est ${good.n}/${good.d}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_comparer_qcm_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 2,
    theme: "neutral",
    hint: "Quand les dénominateurs sont identiques, le plus grand numérateur donne la plus grande fraction.",
    tags: ["fraction_nombre", "comparaison", "qcm", "template"],
    // 03/11/2026 : ★2, sans situation.
    generate: () => {
      const F = tirer(FIGURES);
      const g = tirer(GESTES);
      const den = entierMixte(5, 12);
      const nums = shuffle(Array.from({ length: den - 1 }, (_, i) => i + 1)).slice(0, 4);
      const grande = Math.random() < 0.6;
      const goodNum = grande ? Math.max(...nums) : Math.min(...nums);
      const good = `${goodNum}/${den}`;
      const mot = grande ? "la plus grande" : "la plus petite";
      const tournures = [
        `Quelle fraction est ${mot} ?`,
        `Parmi ces fractions, choisis ${mot}.`,
        `Toutes ces fractions ont le même dénominateur. Laquelle est ${mot} ?`,
        `Laquelle de ces fractions est ${mot} ?`,
        `${Maj(F.un)} a ${den} parts égales. Quelle fraction est ${mot} ?`,
        `On veut ${g.inf} ${grande ? "le plus" : "le moins"} possible ${F.du}. Quelle fraction faut-il choisir ?`,
        `Ce sont des fractions ${F.du}. Laquelle est ${mot} ?`,
      ];

      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle(nums.map((n) => `${n}/${den}`)),
        expected: [good],
        comparator: "mcq_exact",
        explanation: "Définition : une fraction représente une part d’un tout partagé en parts égales.\n\n" +
          "Méthode : même dénominateur, donc des parts de même taille : on compare les numérateurs.\n\n" +
          "Calcul : " +
          `Le numérateur ${grande ? "le plus grand" : "le plus petit"} est ${goodNum}.` +
          `\n\nConclusion : ${mot} fraction est ${good}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_comparer_tpl_meme_numerateur",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 4,
    theme: "neutral",
    hint: "Même numérateur : plus il y a de parts, plus chaque part est petite.",
    tags: ["fraction_nombre", "comparaison", "piege", "template"],
    generate: () => {
      const s = tirer(PARTAGES);
      const x = tirer(PRENOMS);
      const a = entierMixte(1, 3);
      const b = entierMixte(a + 1, 8);
      let c = entierMixte(a + 1, 10);
      while (c === b) c = entierMixte(a + 1, 10);
      // x affirme « a/b > a/c » ; c'est juste si b < c.
      const juste = b < c;
      const raison = tirer([
        `parce que ${b} est ${b > c ? "plus grand" : "plus petit"} que ${c}`,
        `en comparant les dénominateurs`,
        `sans faire de calcul`,
      ]);
      const tournures = [
        `${x.p} affirme : « ${a}/${b} est plus grand que ${a}/${c} », ${raison}. A-t-${il(x)} raison ?`,
        `Pour ${s.le}, ${x.p} dit que ${a}/${b} ${s.du} est plus que ${a}/${c} ${s.du}, ${raison}. A-t-${il(x)} raison ?`,
        `${x.p} pense que ${a}/${b} > ${a}/${c}, ${raison}. Est-ce vrai ?`,
      ];
      return {
        text: tirer(tournures),
        format: "qcm",
        choices: ["oui", "non"],
        expected: [juste ? "oui" : "non"],
        comparator: "mcq_exact",
        explanation:
          "Définition : à numérateur égal, la fraction la plus grande est celle qui a les parts les plus grosses.\n\n" +
          "Méthode : plus le dénominateur est grand, plus le tout est coupé en petites parts.\n\n" +
          `Calcul : ${a}/${b} et ${a}/${c} ont le même numérateur ${a}. ${Math.min(b, c)} parts sont plus grosses que ${Math.max(b, c)} parts, donc ${a}/${Math.min(b, c)} > ${a}/${Math.max(b, c)}.\n\n` +
          `Conclusion : ${juste ? "oui" : "non"}, ${juste ? `${a}/${b} est bien plus grand` : `c’est ${a}/${c} le plus grand`}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_comparer_tpl_a_un",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 5,
    theme: "neutral",
    hint: "Compare le numérateur et le dénominateur : n/n = 1.",
    tags: ["fraction_nombre", "comparaison", "un", "template"],
    generate: () => {
      const x = tirer(PRENOMS);
      const s = tirer(PARTAGES);
      const plusGrande = Math.random() < 0.5;
      const sous = () => { const d = entierMixte(3, 12); return [entierMixte(1, d - 1), d]; };
      const dessus = () => { const d = entierMixte(2, 9); return [entierMixte(d + 1, 2 * d + 3), d]; };
      const egalUn = () => { const d = entierMixte(3, 9); return [d, d]; };
      const bonne = plusGrande ? dessus() : sous();
      // Les leurres : de l'autre côté de 1, ou égaux à 1 (ni plus grands ni plus petits).
      const autres = [egalUn(), plusGrande ? sous() : dessus(), plusGrande ? sous() : dessus()];
      const choix = [bonne, ...autres].map(([n, d]) => `${n}/${d}`);
      const uniques = Array.from(new Set(choix));
      while (uniques.length < 4) {
        const [n, d] = plusGrande ? sous() : dessus();
        if (!uniques.includes(`${n}/${d}`)) uniques.push(`${n}/${d}`);
      }
      const mot = plusGrande ? "plus grande que 1" : "plus petite que 1";
      const tournures = [
        `${x.p} affirme qu’une seule de ces fractions est ${mot}. Laquelle ?`,
        `${x.p} cherche la fraction ${mot}. Laquelle choisit-${il(x)} ?`,
        `Aide ${x.p} : quelle fraction est ${mot} ?`,
        `Dans son cahier, ${x.p} doit entourer la fraction ${mot}. Laquelle ?`,
        `${x.p} a ${s.pp} ${plusGrande ? "plus" : "moins"} ${s.f ? "d’une" : "d’un"} ${s.le.replace(/^(la|le) /, "")} ${s.f ? "entière" : "entier"}. Quelle fraction a-t-${il(x)} pu ${inf(s)} ?`,
      ];
      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle(uniques),
        expected: [`${bonne[0]}/${bonne[1]}`],
        comparator: "mcq_exact",
        explanation:
          "Définition : une fraction est égale à 1 quand le numérateur est égal au dénominateur.\n\n" +
          "Méthode : numérateur plus grand que le dénominateur → plus grand que 1 ; plus petit → plus petit que 1.\n\n" +
          `Calcul : dans ${bonne[0]}/${bonne[1]}, ${bonne[0]} ${plusGrande ? ">" : "<"} ${bonne[1]}.\n\n` +
          `Conclusion : ${bonne[0]}/${bonne[1]} est ${mot}.`,
      };
    },
  },

  // =========================
  // TEMPLATES - DEFIS
  // =========================
  {
    kind: "template",
    id: "fraction_defi_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 4,
    theme: "neutral",
    hint: "Pense au partage ou à la simplification.",
    tags: ["fraction_nombre", "defi", "template"],
    generate: () => questionQuantite([3, 4, 5, 6, 8, 10], 2),
  },
  {
    kind: "template",
    id: "fraction_defi_tpl_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 5,
    theme: "neutral",
    hint: "Cherche si les deux fractions représentent la même quantité.",
    tags: ["fraction_nombre", "defi", "template", "qcm"],
    generate: () => {
      const s = tirer(PARTAGES);
      const [x, y] = deuxPrenoms();
      const b = entierMixte(2, 6);
      const a = entierMixte(1, b - 1);
      const k = entierMixte(2, 4);
      const memes = Math.random() < 0.5;
      // « non » : un numérateur à 1 près — le piège de celui qui calcule de tête trop vite.
      let c = a * k;
      if (!memes) c = a * k + tirer([-1, 1]) || a * k + 1;
      if (!memes && (c <= 0 || c >= b * k)) c = a * k + (a * k + 1 < b * k ? 1 : -1);
      const item = { a: [a, b], b: [c, b * k], answer: memes ? "oui" : "non" };
      const [g, h] = shuffle([item.a, item.b]);
      const tournures = [
        `${x.p} a ${s.pp} ${g[0]}/${g[1]} ${s.du}. ${y.p} a ${s.pp} ${h[0]}/${h[1]} d’un${s.f ? "e" : ""} autre, identique. Ont-${x.f && y.f ? "elles" : "ils"} ${s.pp} la même quantité ?`,
        `Les fractions ${g[0]}/${g[1]} et ${h[0]}/${h[1]} représentent-elles la même quantité ? ${x.p} pense que oui.`,
        `${x.p} affirme que ${g[0]}/${g[1]} = ${h[0]}/${h[1]}. A-t-${il(x)} raison ?`,
        `${x.p} veut ${inf(s)} ${g[0]}/${g[1]} ${s.du}, ${y.p} ${h[0]}/${h[1]}. Est-ce la même quantité ?`,
      ];
      const aVal = a / b;
      const bVal = c / (b * k);

      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle(["oui", "non"]),
        expected: [item.answer],
        comparator: "mcq_exact",
        explanation:
          "Définition : deux fractions sont égales quand on passe de l’une à l’autre en multipliant le numérateur ET le dénominateur par le même nombre.\n\n" +
          `Méthode : ${b} × ${k} = ${b * k}. On écrit ${a}/${b} avec le dénominateur ${b * k}.\n\n` +
          "Calcul : " +
          `${a}/${b} = ${a} × ${k} / ${b} × ${k} = ${a * k}/${b * k}. ` +
          (memes
            ? `C’est bien ${c}/${b * k}.`
            : `Or l’autre fraction est ${c}/${b * k}, et ${c} ≠ ${a * k}.`) +
          `\n\nConclusion : ${memes ? "oui, c’est la même quantité" : "non, ce n’est pas la même quantité"}${memes ? "" : ` (${decimalComma(Number(aVal.toFixed(2)))} environ contre ${decimalComma(Number(bVal.toFixed(2)))})`}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_defi_tpl_moitie",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 1,
    theme: "neutral",
    hint: "La moitié : le nombre de parts prises est la moitié du nombre total de parts.",
    tags: ["fraction_nombre", "defi", "moitie", "template"],
    // 03/11/2026 : ★1, une figure et un geste, sans situation.
    generate: () => {
      const F = tirer(FIGURES);
      const g = tirer(GESTES);
      const s = { unite: "parts" };
      const d = 2 * entierMixte(2, 6);
      const oui = Math.random() < 0.5;
      let n = d / 2;
      if (!oui) n = d / 2 + tirer([-1, 1]);
      // 07/11/2026 : 12 mots au plus (★1).
      const sont = n > 1 ? `${n} sont ${ppFs(g)}` : `1 est ${ppF(g)}`;
      const nPp = `${n} ${n > 1 ? ppFs(g) : ppF(g)}`;
      const tournures = [
        `${Maj(F.le)} : ${d} parts égales, ${nPp}. Est-ce la moitié ?`,
        `${Maj(F.le)} a ${d} parts égales. ${Maj(sont)}. Est-ce la moitié ?`,
        `On ${g.verbe} ${n} ${parts(n)} sur ${d} parts égales. Est-ce la moitié ?`,
        `${n} ${parts(n)} sur ${d} parts égales : est-ce la moitié ${F.du} ?`,
        `${Maj(F.un)} a ${d} parts égales. Sa moitié, est-ce ${n} ${parts(n)} ?`,
        `${Maj(F.un)} a ${d} parts égales. On en ${g.verbe} ${n} : la moitié ?`,
        `Sur ${d} parts égales ${F.du}, ${nPp}. Est-ce la moitié ?`,
        `On ${g.verbe} ${n} des ${d} parts égales. A-t-on ${g.pp} la moitié ?`,
      ];
      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle(["oui", "non"]),
        expected: [oui ? "oui" : "non"],
        comparator: "mcq_exact",
        explanation:
          "Définition : la moitié, c’est 1/2 : une part sur deux.\n\n" +
          `Méthode : la moitié de ${d} ${s.unite}, c’est ${d} ÷ 2 = ${d / 2} ${s.unite}.\n\n` +
          `Calcul : ${n}/${d} ${oui ? "=" : "≠"} 1/2, car ${n} ${oui ? "est" : "n’est pas"} la moitié de ${d}.\n\n` +
          `Conclusion : ${oui ? "oui" : "non"}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_defi_tpl_fraction_egale",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 2,
    theme: "neutral",
    hint: "On multiplie le numérateur et le dénominateur par le même nombre.",
    tags: ["fraction_nombre", "defi", "egalite", "template"],
    // 03/11/2026 : ★2, une figure et un geste, sans situation. Le gabarit est
    // presque seul à son étoile : la figure porte la plupart des tirages, pour
    // que la phrase change (figure × geste × tournure).
    generate: () => {
      const F = tirer(FIGURES);
      const g = tirer(GESTES);
      let b = 2, k = 2;
      do {
        b = entierMixte(2, 6);
        k = entierMixte(2, 4);
      } while (b * k > 12);
      const a = entierMixte(1, b - 1);
      const d = b * k;
      // 07/11/2026 : 15 mots au plus (★2) ; le début long ne va qu'avec une question courte.
      const court = `${Maj(F.un)} a ${d} parts égales.`;
      const long = `${Maj(F.un)} est ${partageF(F)} en ${d} parts égales.`;
      const figure = [
        `${court} Combien de parts font ${a}/${b} ${F.du} ?`,
        `${long} Combien de parts font ${a}/${b} ?`,
        `${court} Combien de parts faut-il ${g.inf} pour ${a}/${b} ?`,
        `${court} ${imp(g)} ${a}/${b} ${F.du}. Combien de parts ${ppFs(g)} ?`,
        `${court} Combien de parts ${ppFs(g)} montrent ${a}/${b} ${F.du} ?`,
      ];
      const egalite = [
        `Complète pour que les fractions soient égales : ${a}/${b} = …/${d}`,
        `Quel numérateur manque ? ${a}/${b} = …/${d}`,
        `Trouve le nombre qui manque : ${a}/${b} = …/${d}`,
        `Écris ${a}/${b} avec le dénominateur ${d}. Quel numérateur trouves-tu ?`,
        `Cherche une fraction égale à ${a}/${b} avec ${d} comme dénominateur. Quel est son numérateur ?`,
        `Les deux fractions sont égales. Complète : ${a}/${b} = …/${d}`,
      ];
      const tournures = Math.random() < 0.8 ? figure : egalite;
      return {
        text: tirer(tournures),
        format: "short",
        expected: [String(a * k)],
        comparator: "number_equal",
        explanation:
          "Définition : deux fractions sont égales si on passe de l’une à l’autre en multipliant le numérateur et le dénominateur par le même nombre.\n\n" +
          `Méthode : pour passer de ${b} à ${d}, on multiplie par ${k} (${b} × ${k} = ${d}).\n\n` +
          `Calcul : on multiplie aussi le numérateur : ${a} × ${k} = ${a * k}.\n\n` +
          `Conclusion : ${a}/${b} = ${a * k}/${d}.`,
      };
    },
  },
    /* =========================
     RENFORT — CANVAS FRACTIONS + OPEN + PIÈGES
  ========================= */

  {
    kind: "template",
    id: "fraction_representer_canvas_tpl_1_barre",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 1,
    theme: "neutral",
    hint: "Compte les parts colorées puis le nombre total de parts.",
    tags: ["fraction_nombre", "representation", "canvas", "template"],
    // 03/11/2026 : ★1, la figure seule (une barre ou un disque), sans situation.
    // Une fois sur quatre, on demande la partie BLANCHE : l'élève doit compter
    // les parts, pas recopier un nombre.
    generate: () => {
      const d = entierMixte(2, 10);
      const s = { n: entierMixte(1, d - 1), d };
      const disque = Math.random() < 0.4;
      const du = disque ? "du disque" : "de la barre";
      const blanche = Math.random() < 0.25;
      // 07/11/2026 : 12 mots au plus (★1) : un début de 4 mots au plus, une question de 8 au plus.
      const debut = tirer([
        "",
        "Regarde la figure. ",
        "Les parts sont égales. ",
        "Compte les parts. ",
        "Observe bien les parts. ",
        `Regarde ${disque ? "le disque" : "la barre"}. `,
      ]);
      const question = blanche
        ? tirer([`Quelle fraction ${du} est blanche ?`, `Quelle fraction ${du} n’est pas colorée ?`, `Partie blanche ${du} : quelle fraction ?`])
        : tirer([
            `Quelle fraction ${du} est colorée ?`,
            `Quelle fraction ${du} est en couleur ?`,
            `Partie colorée ${du} : quelle fraction ?`,
            `Écris la fraction colorée ${du}.`,
          ]);
      const n = blanche ? s.d - s.n : s.n;

      return {
        text: debut + question,
        format: "short",
        expected: attendusFraction(n, s.d),
        comparator: "fraction_decimal_equivalent",
        explanation:
          "Définition : une fraction représente des parts d’un tout partagé en parts égales.\n\n" +
          `Méthode : on compte toutes les parts, puis les parts ${blanche ? "blanches" : "colorées"}.\n\n` +
          `Observation : ${n} ${parts(n)} ${blanche ? (n > 1 ? "sont blanches" : "est blanche") : n > 1 ? "sont colorées" : "est colorée"} sur ${s.d} parts égales.\n\n` +
          `Conclusion : la fraction est ${n}/${s.d}.`,
        canvas: fractionCanvas({
          model: disque ? "circle" : "bar",
          fraction: { numerator: s.n, denominator: s.d, label: "?" },
        }),
      };
    },
  },

  {
    kind: "template",
    id: "fraction_representer_canvas_tpl_2_grille",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 2,
    theme: "neutral",
    hint: "Compte les cases colorées puis le nombre total de cases.",
    tags: ["fraction_nombre", "representation", "grille", "canvas", "template"],
    generate: () => {
      const rows = entierMixte(2, 4);
      const cols = entierMixte(2, 6);
      const s = { rows, cols, shaded: entierMixte(1, rows * cols - 1) };
      const total = s.rows * s.cols;
      const simp = simplifyFraction(s.shaded, total);
      // 03/11/2026 : ★2, la grille seule, sans situation (plus de potager ni de serre).
      // ⚠️ Le composant écrit « colorées/total » sous la grille : on ne demande
      // donc JAMAIS la partie blanche ici.
      const tournures = [
        `Quelle fraction de la grille est colorée ?`,
        `Regarde la grille. Quelle fraction des cases est colorée ?`,
        `Écris la fraction de cases colorées.`,
        `Compte toutes les cases, puis les cases colorées. Quelle fraction de la grille est colorée ?`,
        `Les cases de la grille sont égales. Quelle fraction est colorée ?`,
        `Quelle part de la grille est colorée ? Écris une fraction.`,
        `Observe la grille. Écris la fraction colorée.`,
        `Combien de cases sont colorées sur toutes les cases ? Écris la fraction.`,
      ];

      return {
        text: tirer(tournures),
        format: "short",
        expected: [
          fractionString(s.shaded, total),
          fractionStringSpaced(s.shaded, total),
          fractionString(simp.n, simp.d),
          fractionStringSpaced(simp.n, simp.d),
        ],
        comparator: "fraction_decimal_equivalent",
        explanation:
          "Définition : une fraction peut représenter une partie d’une grille.\n\n" +
          "Méthode : on compte les cases colorées puis le nombre total de cases.\n\n" +
          `Observation : ${s.shaded} case(s) sont colorées sur ${total} cases.\n\n` +
          `Conclusion : la fraction est ${s.shaded}/${total}.`,
        canvas: fractionCanvas({
          model: "grid",
          grid: { rows: s.rows, cols: s.cols, shaded: s.shaded },
          // Sans quoi la grille écrit « colorées/total » dessous : la réponse.
          display: { showFraction: false },
        }),
      };
    },
  },

  {
    kind: "template",
    id: "fraction_comparer_canvas_tpl_1_barres",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 2,
    theme: "neutral",
    hint: "Compare les longueurs colorées.",
    tags: ["fraction_nombre", "comparaison", "canvas", "template"],
    generate: () => {
      // Même dénominateur, ou l'un multiple de l'autre (programme de 6e).
      const d1 = entierMixte(2, 6);
      // Avec 2 parts seulement, le même dénominateur ne laisse qu'une fraction : 1/2.
      const d2 = Math.random() < 0.4 && d1 > 2 ? d1 : d1 * entierMixte(2, d1 <= 3 ? 3 : 2);
      const n1 = entierMixte(1, d1 - 1);
      let n2 = entierMixte(1, d2 - 1);
      while (n2 * d1 === n1 * d2) n2 = entierMixte(1, d2 - 1);
      const [a, b] = shuffle([{ n: n1, d: d1 }, { n: n2, d: d2 }]);
      const grande = Math.random() < 0.6;
      const mot = grande ? "la plus grande" : "la plus petite";
      const good = (a.n / a.d > b.n / b.d) === grande ? a : b;
      // 03/11/2026 : ★2, les deux barres seules, sans situation.
      const tournures = [
        `En observant les deux barres, quelle fraction est ${mot} ?`,
        `Regarde les barres colorées. Écris ${mot} des deux fractions.`,
        `Les deux barres ont la même longueur. Quelle fraction est ${mot} ?`,
        `Compare les parties colorées des deux barres. Quelle fraction est ${mot} ?`,
        `D’après les barres, quelle fraction est ${mot} ?`,
        `Quelle barre montre ${mot} fraction ? Écris cette fraction.`,
        `Regarde bien les deux barres. Laquelle des deux fractions est ${mot} ?`,
      ];

      return {
        text: tirer(tournures),
        format: "short",
        expected: attendusFraction(good.n, good.d),
        comparator: "fraction_decimal_equivalent",
        explanation:
          "Définition : comparer deux fractions, c’est comparer les quantités qu’elles représentent.\n\n" +
          "Méthode : les deux barres ont la même longueur ; on compare les parties colorées.\n\n" +
          `Observation : ${good.n}/${good.d} représente la partie colorée ${grande ? "la plus longue" : "la plus courte"}.\n\n` +
          `Conclusion : ${mot} fraction est ${good.n}/${good.d}.`,
        canvas: fractionCanvas({
          model: "compare",
          fractions: [
            { numerator: a.n, denominator: a.d, label: `${a.n}/${a.d}` },
            { numerator: b.n, denominator: b.d, label: `${b.n}/${b.d}` },
          ],
        }),
      };
    },
  },

  {
    kind: "template",
    id: "fraction_equivalence_canvas_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 3,
    theme: "neutral",
    hint: "Regarde si la même quantité est colorée.",
    tags: ["fraction_nombre", "equivalence", "canvas", "template"],
    generate: () => {
      const b0 = entierMixte(2, 5);
      const a0 = entierMixte(1, b0 - 1);
      const k = entierMixte(2, b0 <= 3 ? 4 : 2);
      const oui = Math.random() < 0.5;
      let c = a0 * k;
      if (!oui) c = a0 * k + 1 < b0 * k ? a0 * k + 1 : a0 * k - 1;
      const [pa, pb] = shuffle([{ n: a0, d: b0 }, { n: c, d: b0 * k }]);
      const s = { a: pa, b: pb, answer: oui ? "oui" : "non" };
      const [x, y] = deuxPrenoms();
      const objet = tirer([
        "barre de céréales", "réglette", "bande de papier", "baguette", "tablette de chocolat",
        "ficelle", "frise", "planche", "corde", "bande de tissu",
      ]);
      const tournures = [
        `Les fractions ${s.a.n}/${s.a.d} et ${s.b.n}/${s.b.d} représentent-elles la même quantité ? Regarde les barres.`,
        `${x.p} et ${y.p} ont chacun une ${objet} identique. Les barres montrent ce qu’${x.f && y.f ? "elles" : "ils"} en ont pris : ${s.a.n}/${s.a.d} et ${s.b.n}/${s.b.d}. Est-ce la même quantité ?`,
        `${x.p} dit que ${s.a.n}/${s.a.d} et ${s.b.n}/${s.b.d} d’une ${objet}, c’est pareil. Les barres lui donnent-elles raison ?`,
        `Observe les deux barres ${deP(x)}. ${s.a.n}/${s.a.d} et ${s.b.n}/${s.b.d} sont-elles égales ?`,
      ];

      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle(["oui", "non"]),
        expected: [s.answer],
        comparator: "mcq_exact",
        explanation:
          "Définition : deux fractions sont équivalentes si elles représentent la même quantité.\n\n" +
          "Méthode : on compare les parties colorées.\n\n" +
          (s.answer === "oui"
            ? `Observation : ${s.a.n}/${s.a.d} et ${s.b.n}/${s.b.d} représentent la même portion.\n\n`
            : `Observation : ${s.a.n}/${s.a.d} et ${s.b.n}/${s.b.d} ne représentent pas la même portion.\n\n`) +
          `Conclusion : la réponse est ${s.answer}.`,
        canvas: fractionCanvas({
          model: "compare",
          fractions: [
            { numerator: s.a.n, denominator: s.a.d, label: `${s.a.n}/${s.a.d}` },
            { numerator: s.b.n, denominator: s.b.d, label: `${s.b.n}/${s.b.d}` },
          ],
        }),
      };
    },
  },

  {
    kind: "fixed",
    id: "fraction_representer_piege_parts_inegales_fixed_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_representer",
    difficulty: 3,
    theme: "neutral",
    text: "Peut-on écrire une fraction si les parts du tout ne sont pas égales ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "Une fraction exige des parts égales.",
    explanation:
      "Définition : une fraction représente des parts égales d’un même tout.\n\n" +
      "Méthode : avant d’écrire une fraction, on vérifie que les parts sont égales.\n\n" +
      "Observation : si les parts ne sont pas égales, l’écriture fractionnaire n’est pas correcte.\n\n" +
      "Conclusion : on ne peut pas écrire une fraction fiable avec des parts inégales.",
    tags: ["fraction_nombre", "piege", "parts_inegales", "canvas"],
    canvas: fractionCanvas({
      model: "bar",
      fraction: { numerator: 2, denominator: 4, label: "2/4 ?" },
      display: { unequalParts: true },
    }),
  },

  {
    kind: "fixed",
    id: "fraction_comparer_piege_denominateur_fixed_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 4,
    theme: "neutral",
    text: "Un élève affirme que 1/5 est plus grand que 1/3 parce que 5 est plus grand que 3. A-t-il raison ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "Quand on partage en plus de parts, chaque part est plus petite.",
    explanation:
      "Définition : une fraction partage un tout en parts égales.\n\n" +
      "Méthode : on compare la taille d’une seule part.\n\n" +
      "Observation : un cinquième est plus petit qu’un tiers, car le tout est partagé en plus de parts.\n\n" +
      "Conclusion : 1/5 est plus petit que 1/3.",
    tags: ["fraction_nombre", "piege", "comparaison", "denominateur"],
  },

  {
    kind: "fixed",
    id: "fraction_lire_ecrire_open_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_lire_ecrire",
    difficulty: 4,
    theme: "neutral",
    // 08/10/2026 : question ouverte rendue précise (Frédéric : « les questions open doivent être précises »).
    // Avant : « Explique ce que représentent le numérateur et le dénominateur ». Leurres :
    // confondre le haut et le bas, confondre « en tout » et « ce qui reste ».
    text: "Inès mange 3/8 d’une pizza coupée en parts égales.\nQue dit le 8 ?",
    format: "qcm",
    choices: ["8 parts en tout", "8 parts mangées", "8 parts qui restent"],
    expected: ["8 parts en tout"],
    comparator: "mcq_exact",
    hint: "Le nombre du bas dit en combien de parts on coupe la pizza.",
    explanation:
      "Définition : dans 3/8, le nombre du bas (8) est le dénominateur, le nombre du haut (3) est le numérateur.\n\n" +
      "Méthode : le dénominateur dit en combien de parts égales on coupe. Le numérateur dit combien de parts on prend.\n\n" +
      "Observation : la pizza a 8 parts en tout. Inès en mange 3. Il en reste 8 − 3 = 5.\n\n" +
      "Conclusion : le 8 dit que la pizza a 8 parts en tout.",
    tags: ["fraction_nombre", "qcm", "vocabulaire", "raisonnement"],
  },

  {
    kind: "fixed",
    id: "fraction_comparer_open_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_comparer",
    difficulty: 5,
    theme: "neutral",
    // 08/10/2026 : question ouverte rendue précise (Frédéric : « les questions open doivent être précises »).
    // Avant : « Explique pourquoi 1/3 est plus grand que 1/5 ». Leurres : « 5 > 3 donc
    // 1/5 > 1/3 » et « même numérateur donc égales », deux erreurs d’élèves courantes.
    text: "Quelle fraction est la plus grande : 1/3 ou 1/5 ?",
    format: "qcm",
    choices: ["1/3", "1/5", "elles sont égales"],
    expected: ["1/3"],
    comparator: "mcq_exact",
    hint: "Quand on partage en plus de parts, chaque part est plus petite.",
    explanation:
      "Définition : 1/3, c’est 1 part quand on coupe en 3 parts égales. 1/5, c’est 1 part quand on coupe en 5 parts égales.\n\n" +
      "Méthode : on compare la taille d’une part, pour le même tout.\n\n" +
      "Observation : couper en 5 donne des parts plus petites que couper en 3. Attention : 5 est plus grand que 3, mais cela rend chaque part plus PETITE.\n\n" +
      "Conclusion : 1/3 est plus grand que 1/5.",
    tags: ["fraction_nombre", "qcm", "comparaison", "raisonnement"],
  },

  {
    kind: "fixed",
    id: "fraction_equivalence_open_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_defi",
    difficulty: 5,
    theme: "neutral",
    // 08/10/2026 : question ouverte rendue précise (Frédéric : « les questions open doivent être précises »).
    // Avant : « Explique son erreur » (un mot-clé suffisait). Leurres : les deux
    // comparaisons fausses qu’un élève fait en regardant seulement les nombres.
    text: "Léo dit : « 3/6 est plus petit que 1/2. »\nCompare 3/6 et 1/2.",
    format: "qcm",
    choices: ["3/6 = 1/2", "3/6 < 1/2", "3/6 > 1/2"],
    expected: ["3/6 = 1/2"],
    comparator: "mcq_exact",
    hint: "Coupe une barre en 6 parts, puis prends-en 3. Qu’obtiens-tu ?",
    explanation:
      "Définition : deux fractions sont égales si elles représentent la même quantité.\n\n" +
      "Méthode : on multiplie le haut et le bas de 1/2 par le même nombre, 3.\n\n" +
      "Observation : 1/2 = 3/6. Couper en 6 donne plus de parts, mais des parts plus petites. 3 parts sur 6, c’est la moitié.\n\n" +
      "Conclusion : 3/6 = 1/2. Léo a tort.",
    tags: ["fraction_nombre", "qcm", "equivalence", "raisonnement"],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // FRACTION_MIXTE — encadrer et ordonner, écriture mixte
  //
  // ⛔ OUVERTE LE 23/08/2026 — TROU DU PROGRAMME (6e-N-fractions-8) : « ordonner
  // une liste de nombres écrits sous forme de fractions ou de NOMBRES MIXTES ».
  // `fraction_comparer` s'arrêtait aux fractions inférieures à 1.
  //
  // ⭐ LE NOMBRE MIXTE EST AUSSI RÉCLAMÉ AILLEURS : l'objectif 6e-N-entiers-6
  // demande d'« associer et utiliser différentes écritures d'un nombre décimal :
  // écriture à virgule, fraction, NOMBRE MIXTE, pourcentage ». Sa note disait
  // depuis hier que personne ne le couvrait — cette micro la referme aussi.
  //
  // ⭐ LA STRATÉGIE DU BO, ET C'EST ELLE QU'ON ENSEIGNE : on ne met pas au même
  // dénominateur pour ranger une liste. On compare d'abord à 1 et à 1/2, puis on
  // encadre par deux entiers consécutifs. Trois nombres se trient souvent sans
  // le moindre calcul — c'est plus rapide ET plus solide.
  //
  // ⚠️ Le piège du chapitre n'est pas un calcul, c'est une lecture : dans 7/4,
  // le numérateur compte des QUARTS et non des unités. L'élève qui voit « 7 »
  // cherche vers 7 au lieu de chercher entre 1 et 2.
  // ═══════════════════════════════════════════════════════════════════════════
  {
    kind: "fixed",
    id: "fraction_mixte_fixed_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_mixte",
    difficulty: 2,
    theme: "neutral",
    text: "Complète l'écriture mixte : 7/4 = 1 + …/4. Quel numérateur manque ?",
    format: "short",
    expected: ["3"],
    comparator: "number_equal",
    hint: "Combien de quarts faut-il pour faire 1 entier ?",
    explanation:
      "Définition : un nombre mixte s’écrit avec un entier et une fraction inférieure à 1.\n\n" +
      "Méthode : on retire du numérateur autant de fois le dénominateur qu’on le peut ; ce qu’on a retiré donne l’entier, ce qui reste donne la fraction.\n\n" +
      "Calcul : Il faut 4 quarts pour faire 1 entier. Dans 7 quarts, il y en a donc 4 qui font 1 entier, et il en reste 7 − 4 = 3. On écrit 7/4 = 1 + 3/4, ce qui se lit « un et trois quarts ».\n\n" +
      "Conclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "mixte", "canvas", "short"],
    canvas: droiteMixte(0, 2, 0.25, [{ value: 1.75, label: "A" }]),
  },
  {
    kind: "fixed",
    id: "fraction_mixte_fixed_2",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_mixte",
    difficulty: 3,
    theme: "neutral",
    text: "Entre quels deux entiers consécutifs se trouve 7/3 ?",
    format: "qcm",
    choices: ["entre 2 et 3", "entre 1 et 2", "entre 3 et 4", "entre 7 et 8"],
    expected: ["entre 2 et 3"],
    comparator: "mcq_exact",
    hint: "Cherche les multiples de 3 qui encadrent 7.",
    explanation:
      "Définition : encadrer une fraction, c’est trouver les deux entiers consécutifs entre lesquels elle se place.\n\n" +
      "Méthode : on cherche les multiples du dénominateur qui encadrent le numérateur.\n\n" +
      "Calcul : 6/3 = 2 et 9/3 = 3. Or 7 est entre 6 et 9, donc 7/3 est entre 2 et 3. En écriture mixte : 7/3 = 2 + 1/3. Le piège est de regarder le 7 et de chercher vers 7 — mais le numérateur compte des TIERS, pas des unités.\n\n" +
      "Conclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "mixte", "encadrer", "piege", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_mixte_fixed_3",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_mixte",
    difficulty: 3,
    theme: "neutral",
    text: "Une seule de ces fractions est plus grande que 1. Laquelle ?",
    format: "qcm",
    choices: ["7/5", "3/4", "5/6", "2/3"],
    expected: ["7/5"],
    comparator: "mcq_exact",
    hint: "Une fraction dépasse 1 quand son numérateur dépasse son dénominateur.",
    explanation:
      "Définition : une fraction vaut 1 lorsque son numérateur est égal à son dénominateur.\n\n" +
      "Méthode : on compare le numérateur au dénominateur, sans aucun calcul.\n\n" +
      "Calcul : 7 > 5, donc 7/5 dépasse 5/5 = 1. Dans les trois autres, le numérateur est plus petit que le dénominateur (3 < 4, 5 < 6, 2 < 3) : elles sont toutes inférieures à 1. Comparer à 1 est le premier réflexe pour ranger une liste — il suffit souvent à séparer le groupe en deux.\n\n" +
      "Conclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "mixte", "comparer_a_1", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_mixte_fixed_4",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_mixte",
    difficulty: 4,
    theme: "neutral",
    text: "Range ces trois nombres dans l'ordre croissant : 3/2 ; 5/4 ; 1 + 3/4",
    format: "qcm",
    choices: [
      "5/4 < 3/2 < 1 + 3/4",
      "3/2 < 5/4 < 1 + 3/4",
      "1 + 3/4 < 5/4 < 3/2",
      "5/4 < 1 + 3/4 < 3/2",
    ],
    expected: ["5/4 < 3/2 < 1 + 3/4"],
    comparator: "mcq_exact",
    hint: "Les trois sont entre 1 et 2 : compare seulement ce qui dépasse l'entier.",
    explanation:
      "Définition : ordonner, c’est ranger du plus petit au plus grand.\n\n" +
      "Méthode : on encadre d’abord chaque nombre par deux entiers ; s’ils tombent dans le même intervalle, on ne compare plus que la partie qui dépasse.\n\n" +
      "Calcul : les trois sont entre 1 et 2. En écriture mixte : 3/2 = 1 + 1/2, 5/4 = 1 + 1/4, et le troisième est 1 + 3/4. Il ne reste qu’à ranger 1/4, 1/2 et 3/4 — soit, en quarts, 1/4 < 2/4 < 3/4. D’où 5/4 < 3/2 < 1 + 3/4.\n\n" +
      "Conclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "mixte", "ordonner", "qcm"],
  },
  {
    kind: "fixed",
    id: "fraction_mixte_fixed_5",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_mixte",
    difficulty: 4,
    theme: "neutral",
    text: "Compare 5/4 et 1 + 1/4.",
    format: "qcm",
    choices: [
      "ils sont égaux : ce sont deux écritures du même nombre",
      "5/4 est plus grand",
      "1 + 1/4 est plus grand",
      "on ne peut pas comparer une fraction et un nombre mixte",
    ],
    expected: ["ils sont égaux : ce sont deux écritures du même nombre"],
    comparator: "mcq_exact",
    hint: "Écris 1 en quarts.",
    explanation:
      "Définition : l’écriture mixte et l’écriture fractionnaire désignent le même nombre, écrit autrement.\n\n" +
      "Méthode : on ramène l’entier au même dénominateur que la fraction.\n\n" +
      "Calcul : 1 = 4/4, donc 1 + 1/4 = 4/4 + 1/4 = 5/4. Les deux écritures désignent le même point sur la demi-droite graduée, donc le même nombre. L’écriture mixte ne change pas la valeur : elle rend seulement visible ce qui dépasse l’entier, ce qui est bien pratique pour comparer.\n\n" +
      "Conclusion : on garde la réponse obtenue.",
    tags: ["fraction_nombre", "mixte", "canvas", "qcm"],
    canvas: droiteMixte(0, 2, 0.25, [{ value: 1.25, label: "A" }]),
  },
  {
    kind: "template",
    id: "fraction_mixte_tpl_1",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_mixte",
    difficulty: 3,
    theme: "neutral",
    hint: "Combien de fois le dénominateur tient-il dans le numérateur ?",
    tags: ["fraction_nombre", "mixte", "template"],
    generate: () => {
      const denominateur = [2, 3, 4, 5][entierMixte(0, 3)];
      const entier = entierMixte(1, 3);
      const reste = entierMixte(1, denominateur - 1);
      const numerateur = entier * denominateur + reste;
      const o = tirer(ENTIERS_A_PARTAGER);
      const x = tirer(PRENOMS);
      const f = `${numerateur}/${denominateur}`;
      const egalite = `${f} = ${entier} + …/${denominateur}`;
      const tournures = [
        `${x.p} écrit ${f} en écriture mixte : ${egalite}. Quel numérateur manque ?`,
        `${x.p} a ${numerateur} ${o.unite} ${/^[aeiouéèh]/.test(o.sing) ? "d’" : "de "}${o.sing}. Chaque ${o.sing} a ${denominateur} ${o.unite}. ${Il(x)} écrit : ${egalite}. Quel nombre manque ?`,
        `Sur la demi-droite ${deP(x)}, le point A est à ${f}. Complète : ${egalite}.`,
        `${x.p} transforme ${f} : ${egalite}. Aide-${x.f ? "la" : "le"} à trouver le numérateur qui manque.`,
        `Dans le cahier ${deP(x)}, il est écrit : ${egalite}. Quel numérateur manque ?`,
      ];

      return {
        text: tirer(tournures),
        format: "short",
        expected: [String(reste)],
        comparator: "number_equal",
        explanation:
          "Définition : un nombre mixte s’écrit avec un entier et une fraction inférieure à 1.\n\n" +
          "Méthode : on cherche combien de fois le dénominateur tient dans le numérateur ; le quotient donne l’entier, le reste donne le numérateur qui reste.\n\n" +
          `Calcul : il faut ${denominateur} parts pour faire 1 entier. Dans ${numerateur}, le nombre ${denominateur} tient ${entier} fois (${entier} × ${denominateur} = ${entier * denominateur}), et il reste ${numerateur} − ${entier * denominateur} = ${reste}. Donc ${numerateur}/${denominateur} = ${entier} + ${reste}/${denominateur}, un nombre situé entre ${entier} et ${entier + 1}.\n\n` +
          "Conclusion : on garde la réponse obtenue.",
        canvas: droiteMixte(entier, entier + 1, 1 / denominateur, [
          { value: Number((numerateur / denominateur).toFixed(4)), label: "A" },
        ]),
      };
    },
  },
  {
    kind: "template",
    id: "fraction_mixte_tpl_vers_fraction",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_mixte",
    difficulty: 2,
    theme: "neutral",
    hint: "Un entier, c’est toutes les parts : 1 = 4/4 si on compte en quarts.",
    tags: ["fraction_nombre", "mixte", "template"],
    // 03/11/2026 : ★2, sans situation. Le gabarit est presque seul à son
    // étoile : la phrase varie par le NOM des parts (des tiers, des quarts…),
    // qui aide aussi à comprendre : 2 + 1/3, ce sont 2 unités et 1 tiers.
    generate: () => {
      const d = entierMixte(2, 8);
      const e = entierMixte(1, 3);
      const r = Math.random() < 0.35 ? 0 : entierMixte(1, d - 1);
      const n = e * d + r;
      const ecrit = r ? `${e} + ${r}/${d}` : `${e}`;
      const unites = e > 1 ? `${EN_MOTS[e]} unités` : "une unité";
      const nom = nomDen(d);
      const tournures = r
        ? [
            `Complète en ${nom} : ${ecrit} = …/${d}.`,
            `${ecrit}, c’est ${unites} et ${fractionEnMots(r, d)}. Complète : ${ecrit} = …/${d}`,
            `Écris ${ecrit} sous la forme d’une seule fraction de dénominateur ${d} (des ${nom}).`,
            `Quel numérateur manque ? Compte en ${nom} : ${ecrit} = …/${d}`,
            `Combien de ${nom} y a-t-il dans ${ecrit} ? Complète : ${ecrit} = …/${d}.`,
            `Une unité, c’est ${EN_MOTS[d]} ${nom}. Complète : ${ecrit} = …/${d}.`,
          ]
        : [
            `${Maj(unites)}, c’est combien de ${nom} ? (${e} = …/${d})`,
            `Complète en ${nom} : ${e} = …/${d}.`,
            `On veut écrire ${e} avec le dénominateur ${d}. Combien de ${nom} faut-il ?`,
            `Combien de ${nom} font ${unites} ? Complète : ${e} = …/${d}.`,
            `Une unité, c’est ${EN_MOTS[d]} ${nom}. Complète : ${e} = …/${d}.`,
          ];
      return {
        text: tirer(tournures),
        format: "short",
        expected: [String(n)],
        comparator: "number_equal",
        explanation:
          "Définition : 1 entier, c’est toutes les parts : 1 = " + `${d}/${d}.\n\n` +
          `Méthode : ${e} entier${e > 1 ? "s" : ""}, c’est ${e} × ${d} = ${e * d} parts${r ? `, puis on ajoute les ${r} parts en plus` : ""}.\n\n` +
          `Calcul : ${r ? `${e * d} + ${r} = ${n}` : `${e} × ${d} = ${n}`}.\n\n` +
          `Conclusion : ${ecrit} = ${n}/${d}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_mixte_tpl_encadrer",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_mixte",
    difficulty: 4,
    theme: "neutral",
    hint: "Combien d’entiers complets tiennent dans la fraction ?",
    tags: ["fraction_nombre", "mixte", "encadrement", "template"],
    generate: () => {
      const d = entierMixte(2, 8);
      const e = entierMixte(0, 4);
      const r = entierMixte(1, d - 1);
      const n = e * d + r;
      const m = tirer(MESURES);
      const x = tirer(PRENOMS);
      const f = `${n}/${d}`;
      const bonne = `entre ${e} et ${e + 1}`;
      const autres = [e - 1, e + 1, e + 2, n, d, e + 3]
        .filter((k) => k >= 0 && k !== e)
        .map((k) => `entre ${k} et ${k + 1}`);
      const choix = [bonne, ...shuffle(Array.from(new Set(autres))).slice(0, 3)];
      const tournures = [
        `Entre quels entiers consécutifs se trouve ${f} ?`.replace("Entre", `${x.p} se demande : entre`),
        `${m.phrase(x, f)} Entre quels nombres entiers de ${m.mot} se trouve cette quantité ?`,
        `${x.p} place ${f} sur une demi-droite graduée. Entre quels entiers le place-t-${il(x)} ?`,
        `Encadre ${f} entre deux entiers qui se suivent. Aide ${x.p}.`,
      ];
      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle(choix),
        expected: [bonne],
        comparator: "mcq_exact",
        explanation:
          "Définition : un entier n s’écrit n × d / d : 1 = " + `${d}/${d}, 2 = ${2 * d}/${d}…\n\n` +
          `Méthode : on cherche combien de fois ${d} tient dans ${n}.\n\n` +
          `Calcul : ${e} × ${d} = ${e * d} et ${e + 1} × ${d} = ${(e + 1) * d}. Comme ${e * d} < ${n} < ${(e + 1) * d}, on a ${e} < ${f} < ${e + 1}. En écriture mixte : ${f} = ${e} + ${r}/${d}.\n\n` +
          `Conclusion : ${f} est ${bonne}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_mixte_tpl_ouverte",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_mixte",
    difficulty: 5,
    theme: "neutral",
    hint: "Compare d’abord à 1, puis à 1/2.",
    tags: ["fraction_nombre", "mixte", "template", "qcm"],
    // 08/10/2026 : question ouverte rendue précise (Frédéric : « les questions open
    // doivent être précises », puis « précises ET SIMPLES »). Avant : 2 cas sur 4
    // en « Explique… » corrigés par un mot-clé, 2 QCM de MÉTHODE au texte long.
    // Désormais 4 cas précis, une seule idée chacun, toujours en QCM, dont les
    // leurres sont de vraies erreurs d'élève :
    //   1. ranger trois fractions (repères 1 et 1/2) — leurres : ranger par les
    //      numérateurs, par les dénominateurs, à l'envers ;
    //   2. comparaison directe : « 7/4 ou 9/4 ? » (même dénominateur) ou
    //      « 5/4 est-il plus grand que 1 ? » (choix courts, l'explication va dans explanation) ;
    //   3. encadrer n/d — leurre « entre n et n + 1 » (lire le numérateur comme des unités) ;
    //   4. plus petite ou plus grande que 1/2 (le double du numérateur).
    generate: () => {
      const x = tirer(PRENOMS);
      const NOMS: Record<number, string> = { 2: "demis", 3: "tiers", 4: "quarts", 5: "cinquièmes", 6: "sixièmes" };
      // Une fraction sous 1/2, une au-dessus (et sous 1) : a/b avec 2a < b, c/d avec d/2 < c < d.
      const sousMoitie = (dMin = 3, dMax = 9) => { const b = entierMixte(dMin, dMax); return [entierMixte(1, Math.ceil(b / 2) - 1), b]; };
      const surMoitie = (dMin = 3, dMax = 9) => { const d = entierMixte(dMin, dMax); return [entierMixte(Math.floor(d / 2) + 1, d - 1), d]; };
      const mixte = (n: number, d: number) => `${n}/${d} = ${Math.floor(n / d)} + ${n % d}/${d}`;
      type Cas = { q: string; bonne: string; pieges: string[]; r: string; conclusion: string };
      const cas: (() => Cas)[] = [
        () => {
          // Trois fractions : une sous 1/2, une entre 1/2 et 1, une entre 1 et 2.
          const [a, b] = sousMoitie();
          const [c, d] = surMoitie();
          const m = entierMixte(2, 5);
          const n = entierMixte(m + 1, 2 * m - 1);
          const fr: [number, number][] = [[a, b], [c, d], [n, m]];
          const s = (t: [number, number][]) => t.map(([u, v]) => `${u}/${v}`).join(" < ");
          const bonne = s(fr);
          const parNum = [...fr].sort((u, v) => u[0] - v[0]);
          const parDen = [...fr].sort((u, v) => u[1] - v[1]);
          const candidats = [
            new Set(fr.map((f) => f[0])).size === 3 ? s(parNum) : "",
            new Set(fr.map((f) => f[1])).size === 3 ? s(parDen) : "",
            s([...fr].reverse()),
            s([fr[1], fr[0], fr[2]]),
            s([fr[0], fr[2], fr[1]]),
            s([fr[2], fr[0], fr[1]]),
          ];
          const pieges = Array.from(new Set(candidats.filter((k) => k && k !== bonne))).slice(0, 3);
          const liste = shuffle(fr.map(([u, v]) => `${u}/${v}`)).join(" ; ");
          return {
            q: tirer([
              `Range dans l’ordre croissant : ${liste}.`,
              `${x.p} range ces fractions de la plus petite à la plus grande : ${liste}. Quel est le bon rangement ?`,
            ]),
            bonne,
            pieges,
            r: `On compare d’abord à 1. ${n}/${m} a un numérateur plus grand que son dénominateur : ${n}/${m} dépasse 1. Les deux autres sont plus petites que 1. Puis on compare à 1/2. Le double de ${a} est ${2 * a}, plus petit que ${b} : ${a}/${b} < 1/2. Le double de ${c} est ${2 * c}, plus grand que ${d} : 1/2 < ${c}/${d}.`,
            conclusion: `${bonne}.`,
          };
        },
        () => {
          // 08/10 (Frédéric : « précises ET SIMPLES ») : comparaison directe.
          const d = entierMixte(2, 6);
          if (Math.random() < 0.5) {
            // Même dénominateur, deux fractions plus grandes que 1.
            const n1 = entierMixte(d + 1, 3 * d);
            let n2 = entierMixte(d + 1, 3 * d);
            while (n2 === n1) n2 = entierMixte(d + 1, 3 * d);
            const [pe, gr] = n1 < n2 ? [n1, n2] : [n2, n1];
            return {
              q: `Quelle fraction est la plus grande : ${n1}/${d} ou ${n2}/${d} ?`,
              bonne: `${gr}/${d}`,
              pieges: [`${pe}/${d}`, "elles sont égales"],
              r: `Les deux fractions comptent des ${NOMS[d]}. ${gr} ${NOMS[d]}, c’est plus que ${pe} ${NOMS[d]}. Donc ${pe}/${d} < ${gr}/${d}.`,
              conclusion: `la plus grande est ${gr}/${d}.`,
            };
          }
          // Plus grand que 1 ? oui / non.
          let n = entierMixte(1, 3 * d);
          while (n === d) n = entierMixte(1, 3 * d);
          const sup = n > d;
          return {
            q: `${n}/${d} est-il plus grand que 1 ?`,
            bonne: sup ? "oui" : "non",
            pieges: [sup ? "non" : "oui", "il est égal à 1"],
            r: `1 = ${d}/${d}. Le numérateur ${n} est ${sup ? "plus grand" : "plus petit"} que le dénominateur ${d}. Donc ${sup ? `${d}/${d} < ${n}/${d}` : `${n}/${d} < ${d}/${d}`}.`,
            conclusion: `${n}/${d} est ${sup ? "plus grand" : "plus petit"} que 1 : la réponse est ${sup ? "oui" : "non"}.`,
          };
        },
        () => {
          // Le piège : lire le numérateur comme des unités.
          const d = entierMixte(2, 6);
          let n = entierMixte(d + 1, 3 * d - 1);
          while (n % d === 0) n = entierMixte(d + 1, 3 * d - 1);
          const e = Math.floor(n / d);
          const nom = NOMS[d];
          const bonne = `entre ${e} et ${e + 1}`;
          return {
            q: `${x.p} dit : « ${n}/${d} est plus grand que ${n}. » ${Il(x)} se trompe.\nEntre quels entiers se trouve ${n}/${d} ?`,
            bonne,
            pieges: [`entre ${n} et ${n + 1}`, `entre ${e + 1} et ${e + 2}`, `entre ${e - 1} et ${e}`],
            r: `${n}/${d}, ce sont ${n} ${nom}, pas ${n} unités. ${d} ${nom} font 1. ${e} × ${d} = ${e * d} et ${e + 1} × ${d} = ${(e + 1) * d}. Donc ${mixte(n, d)}, un nombre situé entre ${e} et ${e + 1}.`,
            conclusion: `${n}/${d} est ${bonne}.`,
          };
        },
        () => {
          // Plus petite ou plus grande que 1/2 : on double le numérateur.
          const sous = Math.random() < 0.5;
          const [a, b] = sous ? sousMoitie() : surMoitie();
          const bonne = sous ? "plus petite que 1/2" : "plus grande que 1/2";
          return {
            q: tirer([
              `${a}/${b} est-elle plus petite ou plus grande que 1/2 ?`,
              `${x.p} se demande si ${a}/${b} est plus petite ou plus grande que 1/2. Qu’en penses-tu ?`,
            ]),
            bonne,
            pieges: [sous ? "plus grande que 1/2" : "plus petite que 1/2", "égale à 1/2"],
            r: `Une fraction vaut 1/2 quand le dénominateur est le double du numérateur, comme 3/6 ou 4/8. Le double de ${a} est ${2 * a}, ${sous ? "plus petit" : "plus grand"} que ${b}. Donc ${sous ? `${a}/${b} < 1/2` : `1/2 < ${a}/${b}`}.`,
            conclusion: `${a}/${b} est ${bonne}.`,
          };
        },
      ];
      const c = cas[entierMixte(0, cas.length - 1)]();
      return {
        text: c.q,
        format: "qcm" as const,
        choices: shuffle([c.bonne, ...c.pieges]),
        expected: [c.bonne],
        comparator: "mcq_exact" as const,
        explanation:
          "Définition : ranger des fractions, c’est les placer les unes par rapport aux autres, souvent sans calcul.\n\n" +
          "Méthode : on compare d’abord à 1, puis à 1/2. Pour un nombre plus grand que 1, on cherche entre quels entiers il se trouve.\n\n" +
          "Observation : " +
          c.r +
          "\n\nConclusion : " +
          c.conclusion,
      };
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // FRACTION_EGALE — Fractions égales, simplifier (ajoutée le 24/10/2026)
  //
  // ⛔ POURQUOI. Frédéric voit sur les copies de ses 6e qu'ils NE SAVENT PAS
  // SIMPLIFIER une fraction ; et l'objectif 6e-N-fractions-6 « Établir des
  // égalités de fractions » n'était couvert que de loin par
  // `fraction_representer`, qui n'énonce jamais la règle.
  //
  // ⭐ LA RÈGLE, ET RIEN QU'ELLE : on multiplie OU on divise le numérateur ET le
  // dénominateur par le MÊME nombre (7/3 = 14/6, l'exemple du BO). Puis on
  // complète une égalité à trou, on simplifie (6/8 = 3/4, 12/18 = 2/3), on
  // reconnaît une fraction qui ne se simplifie plus.
  //
  // ⚠️ LES LEURRES SONT SES ERREURS RÉELLES : simplifier en SOUSTRAYANT (6/8 →
  // 4/6 en ôtant 2), ne diviser que le numérateur, diviser le haut et le bas par
  // deux nombres différents, ajouter le même nombre en haut et en bas.
  // « Simplifie au maximum » n'accepte QUE la fraction irréductible (exact_text).
  // ═══════════════════════════════════════════════════════════════════════════
  {
    kind: "fixed",
    id: "fraction_egale_fixed_bo",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 1,
    theme: "neutral",
    text: "Est-ce juste : 7/3 = 14/6 ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["oui"],
    comparator: "mcq_exact",
    hint: "Par quel nombre passe-t-on de 7 à 14 ? Et de 3 à 6 ?",
    explanation:
      DEFINITION_EGALE +
      "Méthode : on regarde si le haut et le bas ont été multipliés par le même nombre.\n\n" +
      "Calcul : 7 × 2 = 14 et 3 × 2 = 6. Le haut et le bas sont multipliés par 2.\n\n" +
      "Conclusion : oui, 7/3 = 14/6.",
    tags: ["fraction_nombre", "egalite", "qcm"],
  },
  {
    kind: "template",
    id: "fraction_egale_tpl_regle",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 1,
    theme: "neutral",
    hint: "Le haut ET le bas sont multipliés par le même nombre.",
    tags: ["fraction_nombre", "egalite", "template", "qcm"],
    generate: () => {
      const sup = Math.random() < 0.25;
      const [a, b] = sup ? fractionIrreductible(4, true) : fractionIrreductible(6);
      const k = tirer([2, 3, 4, 5]);
      const m = tirer([2, 3, 4, 5].filter((v) => v !== k));
      const bonne = `${a * k}/${b * k}`;
      // Les erreurs de copie : ajouter le même nombre, ne multiplier que le haut
      // (ou que le bas), multiplier le haut et le bas par deux nombres différents.
      const pieges = shuffle(
        Array.from(new Set([`${a + k}/${b + k}`, `${a * k}/${b}`, `${a}/${b * k}`, `${a * k}/${b * m}`, `${a * m}/${b * k}`])).filter(
          (c) => {
            const [u, v] = c.split("/").map(Number);
            return c !== bonne && u * b !== v * a;
          },
        ),
      ).slice(0, 3);
      // 03/11/2026 : ★1, sans situation ; une fraction sous 1 se montre aussi sur une figure.
      const F = tirer(FIGURES);
      const g = tirer(GESTES);
      // Une phrase d'appui (souvent vide) × une question courte : la phrase
      // change sans raconter d'histoire.
      // 07/11/2026 : 12 mots au plus (★1) : un appui de 6 mots au plus, une question de 6 au plus.
      const appui = tirer([
        "",
        "",
        "Multiplie le haut ET le bas. ",
        "Même nombre en haut, en bas. ",
        `Pense en ${nomDen(b)}. `,
        "Une seule est juste. ",
        "Regarde le haut et le bas. ",
      ]);
      const question = tirer([
        `Quelle fraction est égale à ${a}/${b} ?`,
        `Choisis la fraction égale à ${a}/${b}.`,
        `Laquelle est égale à ${a}/${b} ?`,
        `Trouve la fraction égale à ${a}/${b}.`,
        `Quelle fraction vaut autant que ${a}/${b} ?`,
      ]);
      const tournures = [
        appui + question,
        appui + question,
        ...(sup
          ? []
          : [
              `On ${g.verbe} ${a}/${b} ${F.du}. Quelle fraction dit la même quantité ?`,
              `Sur ${F.un}, ${a}/${b} est ${ppF(g)}. Quelle fraction dit la même chose ?`,
            ]),
      ];
      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle([bonne, ...pieges]),
        expected: [bonne],
        comparator: "mcq_exact",
        explanation:
          DEFINITION_EGALE +
          `Méthode : on multiplie ${a} et ${b} par le même nombre, ici ${k}.\n\n` +
          `Calcul : ${a} × ${k} = ${a * k} et ${b} × ${k} = ${b * k}. Attention : ajouter ${k} en haut et en bas donne ${a + k}/${b + k}, qui n’est pas égale à ${a}/${b}.\n\n` +
          `Conclusion : ${a}/${b} = ${bonne}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_egale_tpl_multiplier",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 1,
    theme: "neutral",
    hint: "Cherche par combien on a multiplié, puis fais pareil de l’autre côté.",
    tags: ["fraction_nombre", "egalite", "template"],
    generate: () => {
      const sup = Math.random() < 0.25;
      const [a, b] = sup ? fractionIrreductible(4, true) : fractionIrreductible(6);
      let k = tirer([2, 3, 4, 5, 10]);
      if (b * k > 60 || a * k > 60) k = 2;
      const trouEnBas = Math.random() < 0.4;
      const egalite = trouEnBas ? `${a}/${b} = ${a * k}/…` : `${a}/${b} = …/${b * k}`;
      const rep = trouEnBas ? b * k : a * k;
      // 03/11/2026 : ★1, sans situation (la « même quantité » de deux enfants est montée à ★3).
      const F = tirer(FIGURES);
      // ⚠️ L'égalité finit par « … » : elle va en fin de ligne, sans point après.
      // 07/11/2026 : 12 mots au plus (★1) : appui de 6 mots au plus, consigne de 4 au plus.
      const appui = tirer([
        "",
        `On multiplie par ${k}. `,
        `Multiplie les deux par ${k}. `,
        "Les deux fractions sont égales. ",
        "Multiplie en haut et en bas. ",
        "Le haut ET le bas changent. ",
      ]);
      const consigne = tirer(["Quel nombre manque ?", "Complète :", "Trouve le nombre manquant :", "Écris le nombre manquant :", "Complète l’égalité :"]);
      const tournures = [
        `${appui}${consigne}\n${egalite}`,
        `${appui}${consigne}\n${egalite}`,
        `${appui}${consigne}\n${egalite}`,
        ...(!sup && !trouEnBas && b * k <= 12
          ? [
              `${Maj(F.un)} a ${b * k} parts égales. Combien font ${a}/${b} ? (${egalite})`,
              `${Maj(F.un)} est ${partageF(F)} en ${b * k} parts égales. Complète : ${egalite}`,
            ]
          : []),
      ];
      const [avant, apres] = trouEnBas ? [a, a * k] : [b, b * k];
      return {
        text: tirer(tournures),
        format: "short",
        expected: [String(rep)],
        comparator: "number_equal",
        explanation:
          DEFINITION_EGALE +
          `Méthode : pour passer de ${avant} à ${apres}, on multiplie par ${k} (${avant} × ${k} = ${apres}). On multiplie l’autre nombre par ${k} aussi.\n\n` +
          `Calcul : ${trouEnBas ? `${b} × ${k} = ${b * k}` : `${a} × ${k} = ${a * k}`}.\n\n` +
          `Conclusion : ${a}/${b} = ${a * k}/${b * k}.`,
      };
    },
  },
  {
    kind: "fixed",
    id: "fraction_egale_fixed_15_20",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 2,
    theme: "neutral",
    text: "Complète : 15/20 = 3/…",
    format: "short",
    expected: ["4"],
    comparator: "number_equal",
    hint: "Par quel nombre passe-t-on de 15 à 3 ?",
    explanation:
      DEFINITION_EGALE +
      "Méthode : on passe de 15 à 3 en divisant par 5 (15 ÷ 5 = 3). On divise donc aussi 20 par 5.\n\n" +
      "Calcul : 20 ÷ 5 = 4.\n\n" +
      "Conclusion : 15/20 = 3/4.",
    tags: ["fraction_nombre", "egalite", "simplifier", "short"],
  },
  {
    kind: "template",
    id: "fraction_egale_tpl_diviser",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 2,
    theme: "neutral",
    hint: "Cherche par combien on a divisé, puis fais pareil de l’autre côté.",
    tags: ["fraction_nombre", "egalite", "simplifier", "template"],
    generate: () => {
      const [p, q] = fractionIrreductible(9);
      let k = tirer([2, 3, 4, 5, 10]);
      if (q * k > 60) k = tirer([2, 3, 4, 5]);
      const [n, d] = [p * k, q * k];
      const trouEnBas = Math.random() < 0.5;
      const egalite = trouEnBas ? `${n}/${d} = ${p}/…` : `${n}/${d} = …/${q}`;
      const rep = trouEnBas ? q : p;
      // 03/11/2026 : ★2, sans situation (le refrain, la BD et l'entraînement sont
      // montés à ★3, dans fraction_egale_tpl_situation).
      const appui = tirer([
        "",
        `On divise le haut et le bas par ${k}. `,
        `On divise le numérateur et le dénominateur par ${k}. `,
        "On simplifie la fraction. ",
        "Les deux fractions sont égales. ",
        "On divise les deux par le même nombre. ",
      ]);
      // 07/11/2026 : 15 mots au plus (★2) : consigne de 4 mots au plus.
      const consigne = tirer(["Quel nombre manque ?", "Complète :", "Trouve le nombre manquant :", "Écris le nombre manquant :", "Complète l’égalité :"]);
      const tournures = [`${appui}${consigne}\n${egalite}`];
      const [avant, apres] = trouEnBas ? [n, p] : [d, q];
      return {
        text: tirer(tournures),
        format: "short",
        expected: [String(rep)],
        comparator: "number_equal",
        explanation:
          DEFINITION_EGALE +
          `Méthode : pour passer de ${avant} à ${apres}, on divise par ${k} (${avant} ÷ ${k} = ${apres}). On divise l’autre nombre par ${k} aussi.\n\n` +
          `Calcul : ${trouEnBas ? `${d} ÷ ${k} = ${q}` : `${n} ÷ ${k} = ${p}`}.\n\n` +
          `Conclusion : ${n}/${d} = ${p}/${q}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_egale_tpl_figure",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 2,
    theme: "neutral",
    hint: "Compare les longueurs coloriées des deux barres.",
    tags: ["fraction_nombre", "egalite", "canvas", "template", "qcm"],
    generate: () => {
      const b = entierMixte(2, 6);
      const a = entierMixte(1, b - 1);
      const k = b <= 3 ? tirer([2, 3, 4]) : 2;
      const d = b * k;
      // Trois cas : égales ; « j'ajoute le même nombre en haut et en bas »
      // (1/2 → 3/4) ; un numérateur décalé d'une part.
      const cas = tirer(["egal", "egal", "ajoute", "decale"] as const);
      let c = a * k;
      if (cas === "ajoute") c = a + (d - b);
      if (cas === "decale") c = a * k + 1 < d ? a * k + 1 : a * k - 1;
      const oui = c * b === a * d;
      // 03/11/2026 : ★2, les barres seules, sans prénom.
      const appui = tirer(["Regarde les barres.", "Les deux barres ont la même longueur.", "Compare les parties colorées.", "Observe les deux barres.", "Les barres montrent les deux fractions."]);
      const question = tirer([
        `${a}/${b} et ${c}/${d} sont-elles égales ?`,
        `Est-ce juste : ${a}/${b} = ${c}/${d} ?`,
        `${a}/${b} et ${c}/${d} représentent-elles la même quantité ?`,
        `Les fractions ${a}/${b} et ${c}/${d} sont-elles égales ?`,
      ]);
      const tournures = [
        `${appui} ${question}`,
        `${appui} ${question}`,
        `${appui} ${question}`,
        `On colorie ${a}/${b} d’une bande, puis ${c}/${d} d’une bande identique. A-t-on colorié la même longueur ?`,
        ...(cas === "ajoute"
          ? [`On ajoute ${d - b} en haut et en bas : ${a}/${b} devient ${c}/${d}. Est-ce la même quantité ?`]
          : []),
      ];
      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle(["oui", "non"]),
        expected: [oui ? "oui" : "non"],
        comparator: "mcq_exact",
        explanation:
          DEFINITION_EGALE +
          `Méthode : on cherche si on passe de ${b} à ${d} et de ${a} à ${c} en multipliant par le même nombre.\n\n` +
          (oui
            ? `Calcul : ${b} × ${k} = ${d} et ${a} × ${k} = ${c}. Les deux barres ont la même longueur coloriée.\n\n`
            : `Calcul : ${b} × ${k} = ${d}, mais ${a} × ${k} = ${a * k}, pas ${c}. Les longueurs coloriées ne sont pas les mêmes.${cas === "ajoute" ? " Ajouter le même nombre en haut et en bas ne donne jamais une fraction égale." : ""}\n\n`) +
          `Conclusion : ${oui ? `oui, ${a}/${b} = ${c}/${d}` : `non, ${a}/${b} ≠ ${c}/${d}`}.`,
        canvas: fractionCanvas({
          model: "compare",
          fractions: [
            { numerator: a, denominator: b, label: `${a}/${b}` },
            { numerator: c, denominator: d, label: `${c}/${d}` },
          ],
        }),
      };
    },
  },
  {
    kind: "fixed",
    id: "fraction_egale_fixed_soustraire",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 3,
    theme: "neutral",
    text: "Hugo simplifie 6/8 : il enlève 2 en haut et en bas, et trouve 4/6. Quelle est la bonne simplification de 6/8 ?",
    format: "qcm",
    choices: ["3/4", "4/6", "1/2", "3/8"],
    expected: ["3/4"],
    comparator: "mcq_exact",
    hint: "Pour simplifier, on DIVISE le haut et le bas par le même nombre.",
    explanation:
      DEFINITION_EGALE +
      "Méthode : on ne soustrait jamais pour simplifier : on divise le haut et le bas par le même nombre. 6 et 8 sont tous les deux dans la table de 2.\n\n" +
      "Calcul : 6 ÷ 2 = 3 et 8 ÷ 2 = 4. L’erreur de Hugo : 4/6 n’est pas égale à 6/8.\n\n" +
      "Conclusion : 6/8 = 3/4.",
    tags: ["fraction_nombre", "simplifier", "piege", "qcm"],
  },
  {
    // 03/11/2026 : les situations retirées de ★1 et ★2 (le refrain, la BD,
    // l'entraînement, « la même quantité ») ; d'autres métiers, d'autres domaines.
    kind: "template",
    id: "fraction_egale_tpl_situation",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 3,
    theme: "neutral",
    hint: "Par quel nombre passe-t-on d’un dénominateur à l’autre ? Fais pareil en haut.",
    tags: ["fraction_nombre", "egalite", "situation", "template"],
    generate: () => {
      const x = tirer(PRENOMS);
      const IL = Il(x);
      if (Math.random() < 0.6) {
        // Simplifier une fraction « partie sur tout » : n/d = p/… ou …/q.
        type Sit = { dMin: number; t: (n: number, d: number) => string };
        const SITUATIONS: Sit[] = [
          { dMin: 8, t: (n, d) => `Dans un morceau de ${d} mesures, le refrain en occupe ${n}. ${x.p}, ${x.f ? "pianiste" : "guitariste"}, l’écrit en fraction.` },
          { dMin: 20, t: (n, d) => `${x.p} a lu ${n} pages d’une BD de ${d} pages. ${IL} simplifie la fraction lue.` },
          { dMin: 20, t: (n, d) => `Un entraînement de ${d} minutes compte ${n} minutes de course. ${x.p}, ${x.f ? "l’entraîneuse" : "l’entraîneur"}, l’écrit en fraction.` },
          { dMin: 10, t: (n, d) => `Sur ${d} tirs, ${x.f ? "la basketteuse" : "le basketteur"} ${x.p} en réussit ${n}. ${IL} écrit la fraction des tirs réussis.` },
          { dMin: 12, t: (n, d) => `${x.f ? "La pâtissière" : "Le pâtissier"} ${x.p} prépare ${d} gâteaux, dont ${n} au chocolat. ${IL} écrit la fraction des gâteaux au chocolat.` },
          { dMin: 10, t: (n, d) => `L’astronome ${x.p} observe le ciel pendant ${d} nuits ; ${n} sont sans nuages. ${IL} écrit la fraction des nuits claires.` },
          { dMin: 12, t: (n, d) => `${x.f ? "La jardinière" : "Le jardinier"} ${x.p} a ${d} rangées de semis ; ${n} ont déjà germé. ${IL} l’écrit en fraction.` },
          { dMin: 10, t: (n, d) => `Dans une chorale de ${d} enfants, ${n} chantent la mélodie. ${x.p}, ${x.f ? "la cheffe" : "le chef"} de chœur, l’écrit en fraction.` },
          { dMin: 20, t: (n, d) => `${x.f ? "L’informaticienne" : "L’informaticien"} ${x.p} a ${d} fichiers à vérifier ; ${n} sont déjà vérifiés. ${IL} écrit la fraction des fichiers vérifiés.` },
          { dMin: 10, t: (n, d) => `${x.f ? "La vétérinaire" : "Le vétérinaire"} ${x.p} soigne ${d} animaux aujourd’hui, dont ${n} chats. ${IL} écrit la fraction de chats.` },
        ];
        for (;;) {
          const [p, q] = fractionIrreductible(9);
          const k = tirer([2, 3, 4, 5, 10]);
          const [n, d] = [p * k, q * k];
          const ok = SITUATIONS.filter((s) => d >= s.dMin && d <= 60);
          if (!ok.length) continue;
          const trouEnBas = Math.random() < 0.5;
          const egalite = trouEnBas ? `${n}/${d} = ${p}/…` : `${n}/${d} = …/${q}`;
          return {
            text: `${tirer(ok).t(n, d)} Quel nombre manque ?\n${egalite}`,
            format: "short",
            expected: [String(trouEnBas ? q : p)],
            comparator: "number_equal",
            explanation:
              DEFINITION_EGALE +
              `Méthode : la partie est ${n}, le tout est ${d} : la fraction est ${n}/${d}. On passe de ${trouEnBas ? `${n} à ${p}` : `${d} à ${q}`} en divisant par ${k}.\n\n` +
              `Calcul : ${trouEnBas ? `${d} ÷ ${k} = ${q}` : `${n} ÷ ${k} = ${p}`}.\n\n` +
              `Conclusion : ${n}/${d} = ${p}/${q}.`,
          };
        }
      }
      // La même quantité avec des parts plus fines : a/b = …/(b × k).
      const y = tirer(PRENOMS.filter((z) => z.p !== x.p));
      const s = tirer(PARTAGES.filter((z) => z.dMax >= 8));
      let a = 1, b = 2, k = 2;
      do {
        [a, b] = fractionIrreductible(6);
        k = tirer([2, 3, 4]);
      } while (b * k > s.dMax);
      const egalite = `${a}/${b} = …/${b * k}`;
      return {
        text: `${x.p} a ${s.pp} ${a}/${b} ${s.du}. ${y.p} veut autant, mais ${s.f ? "sa" : "son"} ${s.le.replace(/^(la|le) /, "")} a ${b * k} ${s.unite} ${egales(s)}. Combien ${deU(s)} lui faut-il ? (${egalite})`,
        format: "short",
        expected: [String(a * k)],
        comparator: "number_equal",
        explanation:
          DEFINITION_EGALE +
          `Méthode : pour passer de ${b} à ${b * k}, on multiplie par ${k}. On multiplie le numérateur par ${k} aussi.\n\n` +
          `Calcul : ${a} × ${k} = ${a * k}.\n\n` +
          `Conclusion : ${a}/${b} = ${a * k}/${b * k} : ${a * k} ${s.unite}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_egale_tpl_simplifier",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 3,
    theme: "neutral",
    hint: "Divise le haut et le bas par 2, 3, 5 ou 10… et recommence tant que c’est possible.",
    tags: ["fraction_nombre", "simplifier", "template"],
    generate: () => {
      const sup = Math.random() < 0.2;
      const [p, q] = sup ? fractionIrreductible(4, true) : fractionIrreductible(9);
      let k = tirer([2, 3, 4, 5, 10]);
      if (q * k > 60 || p * k > 60) k = tirer([2, 3]);
      const [n, d] = [p * k, q * k];
      const s = simplifierPasAPas(n, d)!;
      const x = tirer(PRENOMS);
      const tournures = [
        `Simplifie au maximum : ${n}/${d}.`,
        `${x.p} doit simplifier ${n}/${d} au maximum. Qu’écrit-${il(x)} ?`,
        `Écris ${n}/${d} sous la forme d’une fraction simplifiée au maximum. Aide ${x.p}.`,
        `Dans son cahier, ${x.p} trouve ${n}/${d}. Simplifie cette fraction au maximum.`,
        `${x.p} divise le haut et le bas de ${n}/${d} par le même nombre, autant de fois que possible. Quelle fraction obtient-${il(x)} ? (simplifiée au maximum)`,
      ];
      return {
        text: tirer(tournures),
        format: "short",
        expected: attendusIrreductible(p, q),
        comparator: "exact_text",
        explanation:
          DEFINITION_EGALE +
          "Méthode : on divise le haut et le bas par le même nombre (2, 3, 5, 10…), et on recommence tant que c’est possible.\n\n" +
          `Calcul : ${s.gestes.join(" ; ")}. Donc ${s.chaine}. ${p} et ${q} n’ont plus de diviseur commun autre que 1 : on ne peut plus simplifier.\n\n` +
          `Conclusion : ${n}/${d} simplifiée au maximum, c’est ${p}/${q}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_egale_tpl_simplifier_qcm",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 3,
    theme: "neutral",
    hint: "On divise le haut ET le bas par le MÊME nombre. On ne soustrait jamais.",
    tags: ["fraction_nombre", "simplifier", "piege", "template", "qcm"],
    generate: () => {
      const [p, q] = fractionIrreductible(9);
      let k = tirer([2, 3, 4, 5, 10]);
      if (q * k > 60) k = tirer([2, 3, 4, 5]);
      const [n, d] = [p * k, q * k];
      const bonne = `${p}/${q}`;
      const s = tirer([2, k, n - p].filter((v) => v >= 1 && v < n));
      // Un autre diviseur du bas, pour « diviser par deux nombres différents ».
      const k2 = [2, 3, 4, 5, 10].find((v) => v !== k && d % v === 0 && d / v !== q);
      const candidats = [
        `${n - s}/${d - s}`, // ⛔ son erreur n° 1 : soustraire (6/8 → 4/6)
        `${p}/${d}`, // ne diviser que le numérateur
        `${n}/${q}`, // ne diviser que le dénominateur
        ...(k2 ? [`${p}/${d / k2}`] : []), // diviser par deux nombres différents
        `${p + 1}/${q}`,
        `${p}/${q + 1}`,
      ];
      const pieges = Array.from(new Set(candidats))
        .filter((c) => {
          const [u, v] = c.split("/").map(Number);
          return c !== bonne && u >= 1 && v >= 2 && u * q !== v * p;
        })
        .slice(0, 3);
      const [x, y] = deuxPrenoms();
      const tournures = [
        `Quelle est la fraction ${n}/${d} simplifiée au maximum ?`,
        `${x.p} simplifie ${n}/${d} au maximum. Quel résultat doit-${il(x)} trouver ?`,
        `Parmi ces fractions, laquelle est ${n}/${d} simplifiée au maximum ? Aide ${x.p}.`,
        `${x.p} et ${y.p} ne trouvent pas la même chose en simplifiant ${n}/${d} au maximum. Quelle est la bonne réponse ?`,
      ];
      const etapes = simplifierPasAPas(n, d)!;
      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle([bonne, ...pieges]),
        expected: [bonne],
        comparator: "mcq_exact",
        explanation:
          DEFINITION_EGALE +
          "Méthode : on divise le haut et le bas par le même nombre, tant que c’est possible. On ne soustrait jamais : enlever le même nombre en haut et en bas change la fraction.\n\n" +
          `Calcul : ${etapes.gestes.join(" ; ")}. Donc ${etapes.chaine}.\n\n` +
          `Conclusion : ${n}/${d} simplifiée au maximum, c’est ${bonne}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_egale_tpl_irreductible",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 3,
    theme: "neutral",
    hint: "Cherche un nombre (2, 3, 5…) qui divise à la fois le haut et le bas.",
    tags: ["fraction_nombre", "simplifier", "template", "qcm"],
    generate: () => {
      const simplifiable = Math.random() < 0.5;
      let n: number, d: number, k = 1;
      if (simplifiable) {
        const [p, q] = fractionIrreductible(7);
        k = tirer([2, 3, 3, 5]); // ⚠️ 3 et 5 surtout : 9/15, 15/25 ont un haut et un bas impairs
        [n, d] = [p * k, q * k];
      } else [n, d] = fractionIrreductible(20);
      const x = tirer(PRENOMS);
      const peutOn = Math.random() < 0.7;
      const tournures = peutOn
        ? [
            `Peut-on encore simplifier ${n}/${d} ?`,
            `${x.p} a trouvé ${n}/${d}. Peut-${il(x)} encore simplifier cette fraction ?`,
            `${x.p} veut diviser le haut et le bas de ${n}/${d} par un même nombre autre que 1. Est-ce possible ?`,
            `Le résultat ${deP(x)} est ${n}/${d}. Peut-on le simplifier encore ?`,
          ]
        : [`${n}/${d} est-elle simplifiée au maximum ?`, `${x.p} dit que ${n}/${d} est simplifiée au maximum. A-t-${il(x)} raison ?`];
      const bon = peutOn === simplifiable ? "oui" : "non";
      return {
        text: tirer(tournures),
        format: "qcm",
        choices: shuffle(["oui", "non"]),
        expected: [bon],
        comparator: "mcq_exact",
        explanation:
          DEFINITION_EGALE +
          "Méthode : on cherche un nombre autre que 1 qui divise à la fois le numérateur et le dénominateur.\n\n" +
          (simplifiable
            ? `Calcul : ${n} et ${d} sont tous les deux dans la table de ${k} : ${n} ÷ ${k} = ${n / k} et ${d} ÷ ${k} = ${d / k}. On peut encore simplifier : ${n}/${d} = ${n / k}/${d / k}.\n\n`
            : `Calcul : aucun nombre autre que 1 ne divise à la fois ${n} et ${d}. La fraction ${n}/${d} est simplifiée au maximum.\n\n`) +
          `Conclusion : la réponse est ${bon}.`,
      };
    },
  },
  {
    kind: "template",
    id: "fraction_egale_tpl_erreur",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 4,
    theme: "neutral",
    hint: "Refais le calcul : par quoi a-t-on divisé en haut ? Et en bas ?",
    tags: ["fraction_nombre", "simplifier", "piege", "template", "qcm"],
    // Les trois erreurs que Frédéric voit sur les copies, plus le calcul juste.
    generate: () => {
      const x = tirer(PRENOMS);
      const IL = Il(x);
      const CHOIX = {
        juste: "C’est juste.",
        soustrait: `${IL} a soustrait au lieu de diviser.`,
        numerateur: `${IL} n’a divisé que le numérateur.`,
        differents: `${IL} a divisé par deux nombres différents.`,
      };
      for (;;) {
        const [p, q] = fractionIrreductible(9);
        let k = tirer([2, 3, 4, 5]);
        if (q * k > 60) k = 2;
        const [n, d] = [p * k, q * k];
        const cas = tirer(["juste", "soustrait", "soustrait", "numerateur", "differents"] as const);
        let n2 = p, d2 = q;
        if (cas === "soustrait") {
          const s = tirer([2, k, n - p].filter((v) => v >= 1 && v < n));
          [n2, d2] = [n - s, d - s];
        } else if (cas === "numerateur") [n2, d2] = [p, d];
        else if (cas === "differents") {
          const k2 = [2, 3, 4, 5, 10].find((v) => v !== k && d % v === 0);
          if (!k2) continue;
          [n2, d2] = [p, d / k2];
        }
        // Le cas doit se lire sans ambiguïté sur le calcul écrit.
        const memeValeur = n2 * d === d2 * n;
        if ((cas === "juste") !== memeValeur) continue;
        if (cas !== "soustrait" && n - n2 === d - d2) continue;
        if (d2 < 2 || n2 < 1) continue;
        const ecrit = `${n}/${d} = ${n2}/${d2}`;
        const tournures = [
          `${x.p} simplifie ${n}/${d} et écrit : ${ecrit}. Que penses-tu de son calcul ?`,
          `Au tableau, ${x.p} écrit : ${ecrit}. Qu’en dis-tu ?`,
          `${x.p} veut une fraction plus simple que ${n}/${d}. ${IL} écrit : ${ecrit}. Que penses-tu de sa réponse ?`,
          `Vérifie le calcul ${deP(x)} : ${ecrit}.`,
        ];
        const bonne = CHOIX[cas];
        const raison = {
          juste: `${n} ÷ ${k} = ${p} et ${d} ÷ ${k} = ${q} : le haut et le bas sont divisés par ${k}. C’est juste.`,
          soustrait: `${IL} a enlevé ${n - n2} en haut et en bas. Soustraire change la fraction : il faut diviser. ${n} ÷ ${k} = ${p} et ${d} ÷ ${k} = ${q}, donc ${n}/${d} = ${p}/${q}.`,
          numerateur: `${n} ÷ ${k} = ${p}, mais le dénominateur ${d} n’a pas été divisé. Il faut diviser le haut ET le bas : ${d} ÷ ${k} = ${q}, donc ${n}/${d} = ${p}/${q}.`,
          differents: `En haut, ${n} ÷ ${k} = ${p} ; en bas, ${d} ÷ ${d / d2} = ${d2}. Ce ne sont pas les mêmes nombres. Avec ${k} des deux côtés : ${n}/${d} = ${p}/${q}.`,
        }[cas];
        return {
          text: tirer(tournures),
          format: "qcm",
          choices: shuffle(Object.values(CHOIX)),
          expected: [bonne],
          comparator: "mcq_exact",
          explanation:
            DEFINITION_EGALE +
            "Méthode : on refait le calcul : par quel nombre a-t-on divisé le haut ? Et le bas ?\n\n" +
            `Calcul : ${raison}\n\n` +
            `Conclusion : ${bonne}`,
        };
      }
    },
  },
  {
    kind: "template",
    id: "fraction_egale_tpl_probleme",
    niveau: "6e",
    matiere: "maths",
    notionId: "fraction_nombre",
    microId: "fraction_egale",
    difficulty: 4,
    theme: "neutral",
    hint: "Écris d’abord la fraction « partie sur tout », puis simplifie-la.",
    tags: ["fraction_nombre", "simplifier", "probleme", "template"],
    // Les maths sont TRANSVERSALES : chaque situation a un décor et souvent un
    // métier, au féminin comme au masculin.
    generate: () => {
      type Situation = { totaux: number[]; texte: (x: Prenom, n: number, d: number) => string };
      const SITUATIONS: Situation[] = [
        { totaux: [40, 48, 60, 80, 90], texte: (x, n, d) => `${x.p} a joué ${n} minutes d’un match de ${d} minutes. Quelle fraction du match a-t-${il(x)} jouée ? Simplifie-la au maximum.` },
        { totaux: [4, 6, 8, 10, 12], texte: (x, n, d) => `Une recette est prévue pour ${d} personnes. ${x.p} la prépare pour ${n} personnes. Quelle fraction de la recette prépare-t-${il(x)} ? Simplifie-la au maximum.` },
        { totaux: [16, 24, 32, 48], texte: (x, n, d) => `Un morceau compte ${d} mesures. ${x.p}, ${x.f ? "la batteuse" : "le batteur"}, joue pendant ${n} mesures. Quelle fraction du morceau joue-t-${il(x)} ? Simplifie-la au maximum.` },
        { totaux: [20, 24, 25, 28, 30], texte: (x, n, d) => `Dans la classe ${deP(x)}, ${n} élèves sur ${d} viennent à vélo. Quelle fraction de la classe vient à vélo ? Simplifie-la au maximum.` },
        { totaux: [20, 30, 40, 50, 60], texte: (x, n, d) => `${x.p}, ${x.f ? "boulangère" : "boulanger"}, cuit ${d} baguettes. À midi, ${il(x)} en a vendu ${n}. Quelle fraction des baguettes a-t-${il(x)} vendue ? Simplifie-la au maximum.` },
        { totaux: [60, 80, 90, 100, 120], texte: (x, n, d) => `Un film dure ${d} minutes. ${x.p} en a regardé ${n} minutes. Quelle fraction du film a-t-${il(x)} regardée ? Simplifie-la au maximum.` },
        { totaux: [12, 15, 18, 20, 24, 30], texte: (x, n, d) => `${x.p}, paysagiste, doit planter ${d} arbres. ${Il(x)} en a planté ${n}. Quelle fraction des arbres a-t-${il(x)} plantée ? Simplifie-la au maximum.` },
        { totaux: [6, 8, 10, 12], texte: (x, n, d) => `Une pizza est coupée en ${d} parts égales. ${x.p} en mange ${n}. Quelle fraction de la pizza a-t-${il(x)} mangée ? Simplifie-la au maximum.` },
        { totaux: [8, 12, 16, 20], texte: (x, n, d) => `Une course de natation fait ${d} longueurs. ${x.p} en a déjà nagé ${n}. Quelle fraction de la course a-t-${il(x)} nagée ? Simplifie-la au maximum.` },
        { totaux: [10, 12, 15, 18, 20, 24], texte: (x, n, d) => `Un roman a ${d} chapitres. ${x.p} en a lu ${n}. Quelle fraction du roman a-t-${il(x)} lue ? Simplifie-la au maximum.` },
        { totaux: [20, 24, 30, 36, 40], texte: (x, n, d) => `${x.p}, vétérinaire, a ${d} rendez-vous cette semaine. ${n} sont pour des chats. Quelle fraction des rendez-vous est pour des chats ? Simplifie-la au maximum.` },
      ];
      for (;;) {
        const sit = tirer(SITUATIONS);
        const d = tirer(sit.totaux);
        const n = entierMixte(1, d - 1);
        const s = simplifierPasAPas(n, d);
        if (!s || s.p === n || s.q > 12) continue;
        const x = tirer(PRENOMS);
        return {
          text: sit.texte(x, n, d),
          format: "short",
          expected: attendusIrreductible(s.p, s.q),
          comparator: "exact_text",
          explanation:
            "Définition : une fraction « partie sur tout » s’écrit avec la partie en haut et le tout en bas. On la simplifie en divisant le haut ET le bas par le même nombre.\n\n" +
            `Méthode : la partie est ${n}, le tout est ${d} : on écrit ${n}/${d}, puis on simplifie tant que c’est possible.\n\n` +
            `Calcul : ${s.gestes.join(" ; ")}. Donc ${s.chaine}.\n\n` +
            `Conclusion : la fraction simplifiée au maximum est ${s.p}/${s.q}.`,
        };
      }
    },
  },
];