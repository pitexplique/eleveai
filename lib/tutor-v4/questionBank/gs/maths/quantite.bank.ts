// lib/tutor-v4/questionBank/gs/maths/quantite.bank.ts
//
// ⭐ 15/12/2026 — LA PREMIÈRE BANQUE DE GRANDE SECTION (le pilote). Frédéric :
// « lance ». Plan : manim/PLAN-grande-section.md (§3 A, §4).
//
// PÉRIMÈTRE BO (n° 41 du 31 octobre 2024, maternelle, « Exprimer une quantité
// par un nombre », colonne « à partir de 5 ans ») :
//   — dénombrer, constituer, comparer des collections jusqu'à DIX, « voire
//     au-delà » (★3 monte à douze) ;
//   — associer une quantité, le nom d'un nombre et son écriture chiffrée (1 à 10) ;
//   — les doigts et les constellations du dé (« représentations analogiques ») ;
//   — comparer globalement quand l'une a au moins le DOUBLE de l'autre (« plus
//     que », « moins que »), sinon en comptant chacune ; « autant que » ;
//   — ⛔ aucun signe + ni = (CP) ; ⛔ jamais 0 comme réponse (« ne pas
//     introduire prématurément le nombre zéro »).
//
// ⭐ L'ENFANT NE LIT PAS. Chaque question se DIT (coach sonore d'office en GS) et
// se répond en TOUCHANT : un nombre de la rangée 1 → 10 (`saisie: "pave"`,
// `boutonsNombresDirects`), ou un DESSIN (`choixDessins` : le bouton montre la
// collection ; le texte du choix est un nom que l'oreille comprend, « les
// poissons rouges », jamais la réponse).
// ⭐ VARIER LA TAILLE, LA NATURE ET LA DISPOSITION (point de vigilance du BO) :
// grilles, vrac, grands et petits animaux.
// ⭐ LA CORRECTION DIT LE GESTE DU BO : « un, et encore un, ça fait deux… »,
// jamais le numérotage.
// ⭐ ÉTOILES = ÂGES DU BO (recalées le 16/12/2026, Frédéric : « recale 3 puis 6
// puis 10 ») : ★1 = avant 4 ans, collections jusqu'à TROIS (parfois quatre) ;
// ★2 = « à partir de 4 ans », jusqu'à SIX ; ★3 = « à partir de 5 ans », jusqu'à
// DIX, parfois onze ou douze (« voire au-delà »). Le BO : deux, puis trois,
// avant quatre. « Plus que » sans compter garde le DOUBLE : à ★1, 1 contre 3
// ou 4, 2 contre 4. Les chiffres (reconnaître) ont maintenant trois étoiles.

import type {
  AnimalCanvasId,
  AnimauxCanvasData,
  CanvasFigure,
  TutorBankItemV4,
  TutorGeneratedQuestionV4,
} from "@/lib/tutor-v4/types";
import { FICHES } from "@/lib/canvas/animaux/dessins";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { animauxCanvas, de, entre, unParmi } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

type Q = TutorGeneratedQuestionV4;
type Niveau = 1 | 2 | 3;

// ─── Les animaux de la GS ─────────────────────────────────────────────────────
// Les animaux du monde que connait un enfant de cinq ans. ⛔ La Réunion n'est
// pas tirée par défaut (≈ 4 % des contextes au plus).

const ANIMAUX: readonly AnimalCanvasId[] = [
  "chat", "chien", "poule", "poussin", "canard", "oiseau", "poisson", "papillon",
  "coccinelle", "abeille", "escargot", "tortue", "lapin", "souris", "grenouille",
  "vache", "cochon", "mouton",
];
const GROS: readonly AnimalCanvasId[] = ["vache", "cochon", "mouton", "chien", "tortue"];
const PETITS: readonly AnimalCanvasId[] = ["fourmi", "coccinelle", "abeille", "papillon", "souris", "poussin", "escargot"];

const LIEUX: Partial<Record<AnimalCanvasId, string>> = {
  chat: "dans le jardin", chien: "au parc", poule: "dans le poulailler", poussin: "dans la paille",
  canard: "sur la mare", oiseau: "dans l'arbre", poisson: "dans l'aquarium", papillon: "sur les fleurs",
  coccinelle: "sur la feuille", abeille: "autour de la ruche", fourmi: "sur le chemin", escargot: "sur la salade",
  tortue: "dans l'herbe", lapin: "dans le pré", souris: "dans la grange", grenouille: "au bord de la mare",
  vache: "dans le pré", cochon: "à la ferme", mouton: "dans la prairie",
};

const mots = (a: AnimalCanvasId) => FICHES[a].pluriel;
const feminin = (a: AnimalCanvasId) => FICHES[a].un.startsWith("une ");
const lieu = (a: AnimalCanvasId) => LIEUX[a] ?? "ici";
/** « 1 vache », « 3 vaches » : le singulier quand il n'y en a qu'un. */
const nAnimaux = (n: number, a: AnimalCanvasId) => (n === 1 ? `1 ${FICHES[a].un.replace(/^une? /, "")}` : `${n} ${mots(a)}`);
const melange = <T,>(t: readonly T[]): T[] => melangeEnPlace([...t]);

/** Des animaux différents, tirés sans remise. */
function animauxDifferents(n: number, dans: readonly AnimalCanvasId[] = ANIMAUX): AnimalCanvasId[] {
  return melange(dans).slice(0, n);
}

/** Trois couleurs que tout enfant nomme. Le nom s'accorde avec l'animal. */
const COULEURS = [
  { hex: "#ef4444", m: "rouges", f: "rouges" },
  { hex: "#3b82f6", m: "bleus", f: "bleues" },
  { hex: "#eab308", m: "jaunes", f: "jaunes" },
] as const;

/** Trois entiers distincts autour de `n`, entre 1 et `max`, dont `n`. */
function voisins(n: number, max: number, ecart: number): number[] {
  const set = new Set<number>([n]);
  const candidats = melange([n - ecart, n + ecart, n - 1, n + 1, n - 2, n + 2]).filter((k) => k >= 1 && k <= max);
  for (const k of candidats) {
    if (set.size >= 3) break;
    set.add(k);
  }
  return [...set];
}

// ─── Les formats de réponse ───────────────────────────────────────────────────

/** On touche le nombre dans la rangée 1 → 10 (au-delà, le pavé de l'enfant). */
function auxNombres(text: string, n: number, explanation: string, canvas?: CanvasFigure): Q {
  return { text, format: "short", expected: [String(n)], comparator: "number_equal", saisie: "pave", explanation, canvas };
}

/** On touche un DESSIN. `choix` : le nom dit par la voix → le dessin du bouton. */
function auxDessins(text: string, bonne: string, choix: Record<string, CanvasFigure>, explanation: string, canvas?: CanvasFigure): Q {
  const choices = melange(Object.keys(choix));
  return { text, format: "qcm", choices, expected: [bonne], comparator: "mcq_exact", explanation, choixDessins: choix, canvas };
}

/** Une collection d'un seul animal. */
function collection(animal: AnimalCanvasId, nombre: number, o: { vrac?: boolean; taille?: number; couleur?: string; colonnes?: number } = {}): AnimauxCanvasData {
  return animauxCanvas({
    groupes: [{ animal, nombre, ...(o.couleur ? { couleur: o.couleur } : {}) }],
    disposition: o.vrac ? "vrac" : "grille",
    colonnes: o.colonnes ?? 5,
    taille: o.taille ?? 44,
    description: `des ${mots(animal)}`,
  });
}

/** « un, et encore un, ça fait deux ; et encore un, ça fait trois… » jusqu'à n. */
function etEncoreUn(n: number): string {
  if (n <= 1) return "Un.";
  const etapes = ["un"];
  for (let k = 2; k <= Math.min(n, 4); k++) etapes.push(`et encore un, ça fait ${k}`);
  return n <= 4 ? `${etapes.join(", ")}.` : `${etapes.join(", ")}… et ainsi de suite jusqu'à ${n}.`;
}

// ─── 1. Voir d'un coup d'œil (dé, cadre de cinq) ──────────────────────────────

function voir(niv: Niveau): Q {
  if (niv <= 2) {
    // ★1 : un, deux, trois (parfois quatre) ; ★2 : quatre, cinq, six.
    const n = niv === 1 ? unParmi([1, 2, 3, 3, 4]) : entre(4, 6);
    if (Math.random() < 0.5) {
      return auxNombres(
        unParmi(["Regarde le dé. Combien de points vois-tu ?", "Combien de points sur le dé ? Regarde bien, sans compter un par un."]),
        n,
        `Sur ce dé, il y a ${n} point${n > 1 ? "s" : ""}. On le reconnait d'un coup d'œil, comme une image qu'on connait.`,
        { kind: "constellation", variante: "de", nombre: n },
      );
    }
    return auxNombres(
      "Combien de jetons dans la boîte ? Regarde bien.",
      n,
      n <= 4 ? `Il y a ${n} jeton${n > 1 ? "s" : ""}.` : n === 5 ? "Il y a 5 jetons : une ligne pleine, c'est cinq." : "La ligne du haut est pleine : c'est cinq. Cinq, et encore un, ça fait 6.",
      { kind: "base_dix", variante: "cadres", nombre: n, cadres: 1 },
    );
  }
  const n = entre(6, 10);
  if (Math.random() < 0.5) {
    return auxNombres(
      "Combien de jetons dans la boîte ?",
      n,
      `La ligne du haut est pleine : c'est cinq. Cinq, et encore ${n - 5}, ça fait ${n}.`,
      { kind: "base_dix", variante: "cadres", nombre: n, cadres: 1 },
    );
  }
  const premier = entre(Math.max(2, n - 6), Math.min(6, n - 1));
  return auxNombres(
    "Regarde les deux dés. Combien de points en tout ?",
    n,
    `On met ${Math.max(premier, n - premier)} dans sa tête, puis on compte les autres points : ça fait ${n}.`,
    { kind: "constellation", variante: "de", nombre: n, premier },
  );
}

// ─── 2. Compter une collection ────────────────────────────────────────────────

function denombrer(niv: Niveau): Q {
  const a = unParmi(ANIMAUX);
  const n = niv === 1 ? unParmi([2, 3, 3, 4]) : niv === 2 ? entre(4, 6) : Math.random() < 0.85 ? entre(7, 10) : entre(11, 12);
  return auxNombres(
    unParmi([
      `Compte les ${mots(a)} ${lieu(a)}. Combien y en a-t-il ?`,
      `Combien ${de(mots(a))} vois-tu ?`,
      `Regarde bien. Combien y a-t-il ${de(mots(a))} ?`,
    ]),
    n,
    `On touche chaque animal une seule fois : ${etEncoreUn(n)} Le dernier nombre dit, c'est combien il y en a : ${n}.`,
    collection(a, n, { vrac: niv === 3, taille: niv === 3 ? 38 : 44 }),
  );
}

// ─── 3. Compter sans oublier (vrac, puis un seul animal parmi d'autres) ───────

function enumerer(niv: Niveau): Q {
  if (niv <= 2) {
    const a = unParmi(ANIMAUX);
    const n = niv === 1 ? entre(3, 4) : entre(5, 6);
    return auxNombres(
      `Les ${mots(a)} sont ${feminin(a) ? "toutes mélangées" : "tout mélangés"}. Compte-les sans en oublier. Combien y en a-t-il ?`,
      n,
      `Pour ne pas en oublier ni en compter deux fois, on part d'un bord et on avance. ${etEncoreUn(n)} Il y en a ${n}.`,
      collection(a, n, { vrac: true, taille: 40 }),
    );
  }
  const [a, b] = animauxDifferents(2);
  const n = entre(5, 8);
  const m = entre(2, 4);
  return auxNombres(
    `Compte seulement les ${mots(a)}. Combien y en a-t-il ?`,
    n,
    `On ne touche que les ${mots(a)}, une seule fois chacun, et on laisse les ${mots(b)}. Il y a ${n} ${mots(a)}.`,
    animauxCanvas({
      groupes: [{ animal: a, nombre: n }, { animal: b, nombre: m }],
      disposition: "vrac",
      taille: 38,
      description: `des ${mots(a)} et des ${mots(b)} mélangés`,
    }),
  );
}

// ─── 4. Prendre juste ce qu'il faut (un repas par animal) ─────────────────────

const REPAS: readonly { animal: AnimalCanvasId; un: string; des: string }[] = [
  { animal: "lapin", un: "une carotte", des: "carottes" },
  { animal: "chien", un: "un os", des: "os" },
  { animal: "chat", un: "un bol de lait", des: "bols de lait" },
  { animal: "souris", un: "un morceau de fromage", des: "morceaux de fromage" },
  { animal: "vache", un: "une botte de foin", des: "bottes de foin" },
  { animal: "cochon", un: "une pomme", des: "pommes" },
  { animal: "poule", un: "un grain de maïs", des: "grains de maïs" },
  { animal: "escargot", un: "une feuille de salade", des: "feuilles de salade" },
];

function constituer(niv: Niveau): Q {
  const r = unParmi(REPAS);
  const n = niv === 1 ? unParmi([2, 3, 3, 4]) : niv === 2 ? entre(4, 6) : Math.random() < 0.85 ? entre(7, 10) : entre(11, 12);
  return auxNombres(
    `Chaque ${FICHES[r.animal].un.replace(/^une? /, "")} veut ${r.un}. Combien de ${r.des} faut-il apporter, en un seul voyage ?`,
    n,
    `Il faut juste autant de ${r.des} que de ${mots(r.animal)}. On compte les ${mots(r.animal)} : il y en a ${n}. On apporte donc ${n} ${r.des}, ni plus ni moins.`,
    collection(r.animal, n, { vrac: niv === 3 }),
  );
}

// ─── 5. Même nombre, objets différents (la taille ne compte pas) ──────────────

function memeNombre(niv: Niveau): Q {
  const gros = unParmi(GROS);
  const n = niv === 1 ? entre(2, 3) : niv === 2 ? entre(4, 5) : entre(6, 10);
  const petits = animauxDifferents(3, PETITS);
  const nombres = melange(voisins(n, niv === 1 ? 4 : niv === 2 ? 6 : 10, 1));
  const choix: Record<string, CanvasFigure> = {};
  let bonne = "";
  let bonneFem = false;
  nombres.forEach((k, i) => {
    const p = petits[i];
    const nom = `les ${mots(p)}`;
    choix[nom] = collection(p, k, { vrac: niv === 3, taille: 26 });
    if (k === n) {
      bonne = nom;
      bonneFem = feminin(p);
    }
  });
  return auxDessins(
    `Regarde les ${mots(gros)}. Touche le groupe où il y a autant d'animaux que de ${mots(gros)}.`,
    bonne,
    choix,
    `Il y a ${n} ${mots(gros)}. ${bonne.charAt(0).toUpperCase() + bonne.slice(1)} sont ${n} aussi : c'est autant, même ${bonneFem ? "si elles sont beaucoup plus petites" : "s'ils sont beaucoup plus petits"}. Pour savoir combien il y en a, la taille ne compte pas.`,
    collection(gros, n, { taille: 56 }),
  );
}

// ─── 6. Un de plus, un de moins ───────────────────────────────────────────────

function unDePlus(niv: Niveau): Q {
  const a = unParmi(ANIMAUX);
  const nom = FICHES[a].un.replace(/^une? /, "");
  const un = feminin(a) ? "une" : "un";
  const autre = feminin(a) ? "une autre" : "un autre";
  if (niv === 3) {
    const n = entre(5, 11);
    const plus = Math.random() < 0.5;
    return auxNombres(
      plus
        ? `Tu as ${n} billes. On t'en donne encore une. Combien en as-tu maintenant ?`
        : `Tu as ${n} billes. Tu en perds une. Combien en as-tu maintenant ?`,
      plus ? n + 1 : n - 1,
      plus
        ? `${n}, et encore un, ça fait ${n + 1} : c'est le nombre qui vient juste après ${n}.`
        : `Une de moins que ${n}, c'est ${n - 1} : le nombre qui vient juste avant ${n}.`,
    );
  }
  const n = niv === 1 ? entre(2, 3) : entre(2, 5);
  const plus = niv === 1 || Math.random() < 0.5;
  return auxNombres(
    plus
      ? `Compte les ${mots(a)}. Puis ${autre} ${nom} arrive. Combien y en a-t-il maintenant ?`
      : `Compte les ${mots(a)}. Puis ${un} ${nom} s'en va. Combien en reste-t-il ?`,
    plus ? n + 1 : n - 1,
    plus
      ? `Il y en avait ${n}. ${n}, et encore un, ça fait ${n + 1}.`
      : `Il y en avait ${n}. Un de moins, c'est le nombre juste avant : ${n - 1}.`,
    collection(a, n),
  );
}

// ─── 7. Les nombres avec les doigts ───────────────────────────────────────────

function doigts(niv: Niveau): Q {
  if (niv === 3 && Math.random() < 0.5) {
    const leves = entre(3, 8);
    return auxNombres(
      "Regarde les deux mains. Combien de doigts sont pliés ?",
      10 - leves,
      `Deux mains, c'est dix doigts. ${leves} sont levés, donc ${10 - leves} sont pliés : ${leves} et ${10 - leves}, ça fait dix.`,
      { kind: "constellation", variante: "doigts", nombre: leves, deuxMains: true },
    );
  }
  const n = niv === 1 ? unParmi([1, 2, 3, 3, 4]) : niv === 2 ? entre(4, 6) : entre(7, 10);
  return auxNombres(
    unParmi(["Combien de doigts sont levés ?", "Regarde les mains. Quel nombre montrent-elles ?"]),
    n,
    n <= 5
      ? `${n === 5 ? "Une main pleine, c'est cinq." : `On voit ${n} doigt${n > 1 ? "s" : ""} levé${n > 1 ? "s" : ""}.`}`
      : `Une main pleine, c'est cinq. Cinq, et encore ${n - 5}, ça fait ${n}.`,
    { kind: "constellation", variante: "doigts", nombre: n },
  );
}

// ─── 8. Quantité, mot, chiffre ────────────────────────────────────────────────

function associer(niv: Niveau): Q {
  const a = unParmi(ANIMAUX);
  const n = niv === 1 ? entre(2, 3) : niv === 2 ? entre(4, 6) : entre(6, 10);
  const nombres = melange(voisins(n, niv === 1 ? 4 : niv === 2 ? 6 : 10, 1));
  const choix: Record<string, CanvasFigure> = {};
  let bonne = "";
  nombres.forEach((k, i) => {
    const c = COULEURS[i];
    const nom = `les ${mots(a)} ${feminin(a) ? c.f : c.m}`;
    choix[nom] = collection(a, k, { couleur: c.hex, taille: 28 });
    if (k === n) bonne = nom;
  });
  if (niv === 3) {
    return auxDessins(
      `Touche le groupe où il y a autant ${de(mots(a))} que de points sur le dé.`,
      bonne,
      choix,
      `Le dé montre ${n}. Il faut le groupe de ${n} ${mots(a)} : ${bonne}.`,
      { kind: "constellation", variante: "de", nombre: n },
    );
  }
  return auxDessins(
    niv === 1 ? `Touche le groupe de ${n} ${mots(a)}.` : `Touche le groupe de **${n}** ${mots(a)}.`,
    bonne,
    choix,
    `On compte chaque groupe. Celui qui a ${n} ${mots(a)}, ce sont ${bonne}.`,
  );
}

// ─── 9. Les chiffres de 1 à 10 ────────────────────────────────────────────────
// La voix dit le nombre, l'enfant touche le CHIFFRE dans la rangée 1 → 10.
// ⚠️ Le nombre est écrit EN LETTRES dans l'énoncé : le chiffre ne doit pas se
// voir ailleurs que sur les boutons.

const EN_LETTRES = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"];

function chiffres(niv: Niveau): Q {
  const n = niv === 1 ? entre(1, 4) : niv === 2 ? entre(4, 6) : entre(7, 10);
  return auxNombres(
    unParmi([`Touche le nombre ${EN_LETTRES[n]}.`, `Où est le ${EN_LETTRES[n]} ? Touche-le.`]),
    n,
    `${EN_LETTRES[n].charAt(0).toUpperCase() + EN_LETTRES[n].slice(1)} s'écrit avec ${n === 10 ? "deux chiffres : un 1 et un 0" : `le chiffre ${n}`}.`,
  );
}

// ─── 10. Où y en a-t-il plus ? (sans compter : au moins le double) ────────────

function plusMoins(niv: Niveau): Q {
  const [a, b] = niv === 3 ? [unParmi(GROS), unParmi(PETITS)] : animauxDifferents(2);
  // Au moins le DOUBLE (BO). ★1 : 1 contre 3 ou 4, 2 contre 4 ; ★2 : jusqu'à six ; ★3 : jusqu'à dix.
  const [peu, beaucoup] =
    niv === 1
      ? unParmi([[1, 3], [1, 4], [2, 4]] as const)
      : niv === 2
        ? unParmi([[1, 4], [2, 4], [2, 5], [2, 6], [3, 6]] as const)
        : (() => { const p = entre(2, 4); return [p, entre(Math.max(2 * p, 5), 10)] as const; })();
  // ★3 : les GROS animaux sont les MOINS nombreux… et l'on demande le plus.
  const [na, nb] = niv === 3 ? [peu, beaucoup] : melange([peu, beaucoup]);
  const demandePlus = niv !== 2;
  const nomA = `les ${mots(a)}`;
  const nomB = `les ${mots(b)}`;
  const bonne = demandePlus ? (na > nb ? nomA : nomB) : na < nb ? nomA : nomB;
  return auxDessins(
    demandePlus
      ? "Sans compter : touche le groupe où il y a le plus d'animaux."
      : "Sans compter : touche le groupe où il y a le moins d'animaux.",
    bonne,
    {
      [nomA]: collection(a, na, { vrac: true, taille: niv === 3 ? 52 : 34 }),
      [nomB]: collection(b, nb, { vrac: true, taille: niv === 3 ? 22 : 34 }),
    },
    niv === 3
      ? `Les ${mots(a)} sont ${feminin(a) ? "grosses, mais elles sont peu nombreuses" : "gros, mais ils sont peu nombreux"}. Il y a plus ${de(mots(b))} : la taille ne compte pas.`
      : `Un groupe a beaucoup plus d'animaux que l'autre : ça se voit sans compter. La bonne réponse : ${bonne}.`,
  );
}

// ─── 11. Autant que (terme à terme : les rangées alignées) ────────────────────

function autant(niv: Niveau): Q {
  const [a, b] = animauxDifferents(2);
  const n = niv === 1 ? entre(2, 3) : niv === 2 ? entre(4, 5) : entre(7, 10);
  const nombres = melange(voisins(n, niv === 1 ? 4 : niv === 2 ? 6 : 10, 1));
  const choix: Record<string, CanvasFigure> = {};
  let bonne = "";
  nombres.forEach((k, i) => {
    const c = COULEURS[i];
    const nom = `les ${mots(b)} ${feminin(b) ? c.f : c.m}`;
    // Une seule rangée par groupe, comme le modèle : on met un animal en face de chaque animal.
    choix[nom] = collection(b, k, { couleur: c.hex, taille: 26, colonnes: 10 });
    if (k === n) bonne = nom;
  });
  return auxDessins(
    `Touche le groupe où il y a autant ${de(mots(b))} que ${de(mots(a))}.`,
    bonne,
    choix,
    `On met un animal en face de chaque animal. Avec ${bonne}, chaque ${FICHES[a].un.replace(/^une? /, "")} a un partenaire et il n'en reste aucun : il y a autant ${de(mots(b))} que ${de(mots(a))}, ${n} et ${n}.`,
    collection(a, n, { colonnes: 10, taille: 34 }),
  );
}

// ─── 12. Comparer en comptant (les nombres sont proches) ──────────────────────

function comparer(niv: Niveau): Q {
  if (niv === 3) {
    const x = entre(2, 9);
    let y = entre(2, 10);
    while (y === x) y = entre(2, 10);
    const plus = Math.random() < 0.5;
    const bonne = String(plus ? Math.max(x, y) : Math.min(x, y));
    return {
      text: plus ? "Touche le plus grand nombre." : "Touche le plus petit nombre.",
      format: "qcm",
      choices: melange([String(x), String(y)]),
      expected: [bonne],
      comparator: "mcq_exact",
      explanation: `${Math.min(x, y)} vient avant ${Math.max(x, y)} quand on compte : ${Math.max(x, y)} est le plus grand.`,
    };
  }
  const [a, b] = animauxDifferents(2);
  const max = niv === 1 ? 4 : 6;
  const na = entre(2, max - 1);
  const nb = na + unParmi([-2, -1, 1, 2].filter((d) => na + d >= 1 && na + d <= max));
  const nomA = `les ${mots(a)}`;
  const nomB = `les ${mots(b)}`;
  const bonne = na > nb ? nomA : nomB;
  return auxDessins(
    "Compte bien chaque groupe. Touche celui où il y a le plus d'animaux.",
    bonne,
    {
      [nomA]: collection(a, na, { vrac: niv === 2, taille: 32 }),
      [nomB]: collection(b, nb, { vrac: niv === 2, taille: 32 }),
    },
    `Il y a ${nAnimaux(na, a)} et ${nAnimaux(nb, b)}. ${Math.max(na, nb)}, c'est plus que ${Math.min(na, nb)} : il y a plus ${de(na > nb ? mots(a) : mots(b))}.`,
  );
}

// ─── 13. Ranger des quantités ─────────────────────────────────────────────────

function ranger(niv: Niveau): Q {
  const a = unParmi(ANIMAUX);
  // ★1 : trois groupes parmi 1 à 4 ; ★2 : parmi 2 à 6 ; ★3 : parmi 2 à 10.
  const [min, max] = niv === 1 ? [1, 4] : niv === 2 ? [2, 6] : [2, 10];
  const nombres = melange([...new Set(melange(Array.from({ length: max - min + 1 }, (_, k) => k + min)).slice(0, 3))]);
  const tries = [...nombres].sort((x, y) => x - y);
  const cible = niv === 1 ? tries[0] : niv === 2 ? tries[2] : tries[1];
  const choix: Record<string, CanvasFigure> = {};
  let bonne = "";
  nombres.forEach((k, i) => {
    const c = COULEURS[i];
    const nom = `les ${mots(a)} ${feminin(a) ? c.f : c.m}`;
    choix[nom] = collection(a, k, { couleur: c.hex, taille: 26 });
    if (k === cible) bonne = nom;
  });
  const question =
    niv === 1
      ? `Touche le groupe où il y a le moins ${de(mots(a))}.`
      : niv === 2
        ? `Touche le groupe où il y a le plus ${de(mots(a))}.`
        : `Range les groupes du plus petit au plus grand. Touche celui du milieu.`;
  return auxDessins(
    question,
    bonne,
    choix,
    `Les groupes ont ${tries[0]}, ${tries[1]} et ${tries[2]} ${mots(a)}. Rangés du plus petit au plus grand : ${tries.join(", puis ")}. ${niv === 1 ? "Le moins" : niv === 2 ? "Le plus" : "Celui du milieu"}, ce sont ${bonne}.`,
  );
}

// ─── Les gabarits ─────────────────────────────────────────────────────────────

const NOTION_DE: Record<string, string> = Object.fromEntries(microSkills.map((m) => [m.id, m.notionId]));

function gab(microId: string, difficulty: Niveau, hint: string, famille: (niv: Niveau) => Q): TutorBankItemV4 {
  return {
    kind: "template",
    id: `${microId}_${difficulty}`,
    niveau: "gs",
    matiere: "maths",
    // 15/12 : la notion pilote est coupée en deux (« quantite », « comparer ») :
    // la notion vient de la micro, pas d'ici.
    notionId: NOTION_DE[microId] ?? "quantite",
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["gs", NOTION_DE[microId] ?? "quantite", "canvas", "template"],
    generate: () => famille(difficulty),
  };
}

/** Trois étoiles par micro : ★1 avant 4 ans (jusqu'à 3, parfois 4), ★2 « 4 ans » (jusqu'à 6), ★3 « 5 ans » (jusqu'à 10, voire au-delà). */
function troisEtoiles(microId: string, hints: [string, string, string], famille: (niv: Niveau) => Q): TutorBankItemV4[] {
  return [gab(microId, 1, hints[0], famille), gab(microId, 2, hints[1], famille), gab(microId, 3, hints[2], famille)];
}

export const quantiteGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_quantite_voir", ["Regarde bien : tu le reconnais sans compter un par un.", "Regarde bien : tu le reconnais sans compter un par un.", "Une ligne pleine, c'est cinq ; deux dés : le plus grand dans ta tête."], voir),
  ...troisEtoiles("gs_quantite_denombrer", ["Touche chaque animal une seule fois.", "Touche chaque animal une seule fois, sans en oublier.", "Pars d'un bord et avance : n'en oublie aucun."], denombrer),
  ...troisEtoiles("gs_quantite_enumerer", ["Pars d'un bord et avance doucement.", "Pars d'un bord : ceux que tu as comptés, ne les recompte pas.", "Ne touche que les animaux qu'on te demande."], enumerer),
  ...troisEtoiles("gs_quantite_constituer", ["Il en faut un pour chaque animal.", "Compte les animaux : il en faut autant.", "Compte les animaux sans en oublier : il en faut autant."], constituer),
  ...troisEtoiles("gs_quantite_meme_nombre", ["Compte les gros animaux, puis chaque groupe.", "La taille ne compte pas : compte !", "Même tout mélangés, compte chaque groupe."], memeNombre),
  ...troisEtoiles("gs_quantite_un_de_plus", ["Compte, puis ajoute un.", "Un de plus : le nombre juste après. Un de moins : le nombre juste avant.", "Récite les nombres dans ta tête."], unDePlus),
  ...troisEtoiles("gs_quantite_doigts", ["Compte les doigts levés.", "Une main pleine, c'est cinq.", "Deux mains, c'est dix doigts."], doigts),
  ...troisEtoiles("gs_quantite_associer", ["Compte chaque groupe.", "Compte chaque groupe et cherche le bon nombre.", "Compte les points du dé, puis chaque groupe."], associer),
  ...troisEtoiles("gs_quantite_chiffres", ["Écoute bien le nombre, puis cherche son chiffre.", "Écoute bien le nombre, puis cherche son chiffre.", "Écoute bien le nombre, puis cherche son chiffre."], chiffres),
  ...troisEtoiles("gs_quantite_plus_moins", ["Ne compte pas : regarde !", "Ne compte pas : regarde où il y en a peu.", "Attention : gros ne veut pas dire nombreux."], plusMoins),
  ...troisEtoiles("gs_quantite_autant", ["Mets un animal en face de chaque animal.", "Un en face de chaque : il ne doit en rester aucun.", "Un en face de chaque : il ne doit en rester aucun."], autant),
  ...troisEtoiles("gs_quantite_comparer", ["Compte chaque groupe, puis compare.", "Compte chaque groupe sans en oublier.", "Le plus grand nombre vient plus loin quand on compte."], comparer),
  ...troisEtoiles("gs_quantite_ranger", ["Compte chaque groupe.", "Compte chaque groupe.", "Range dans ta tête : le plus petit, celui du milieu, le plus grand."], ranger),
];
