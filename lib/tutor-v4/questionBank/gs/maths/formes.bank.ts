// lib/tutor-v4/questionBank/gs/maths/formes.bank.ts
//
// Grande section, notion « Les formes » (`formes`), 15/12/2026. Micros : voir
// lib/tutor-v4/knowledge/maths/gs/microSkills.ts ; règles : en tête de
// quantite.bank.ts et manim/PLAN-grande-section.md (§1, §3 F, §4).
//
// PÉRIMÈTRE BO (n° 41 du 31 octobre 2024, maternelle, « Explorer les solides et
// les formes planes », colonne « à partir de 5 ans ») :
//   — reconnaître, trier, classer, nommer le CARRÉ, le RECTANGLE, le TRIANGLE
//     et le DISQUE (jamais « rond » dans la voix), dans TOUTES les orientations,
//     de toutes les tailles et de toutes les couleurs : carrés PENCHÉS,
//     triangles QUELCONQUES (pas seulement « la pointe en haut ») ;
//   — reproduire un assemblage (puzzle, pavage) de huit pièces au plus ;
//   — vocabulaire de l'adulte : côté, SOMMET (pas « pointe »), disque.
//   — ⛔ AUCUN SOLIDE EN PERSPECTIVE (« les représentations en perspective de
//     solides ne sont pas abordées ou utilisées en maternelle ») : les solides
//     restent de vrais objets, hors du coach.
//
// ⭐ L'ENFANT NE LIT PAS : la voix dit la question, l'enfant touche un DESSIN
// (`choixDessins`) ou un nombre de la rangée 1 → 10. Le nom d'un choix est ce
// que l'oreille distingue : SA COULEUR (« la forme rouge », « la boîte
// bleue »), jamais le nom de la forme quand c'est lui qu'on cherche.
// ⭐ Le dessin : `gs_formes` (lib/canvas/gs-formes.ts, GsFormesCanvas.tsx).
// ⭐ ÉTOILES = ÂGES DU BO : ★1 « à partir de 4 ans » (formes posées droites,
// très différentes), ★2 « à partir de 5 ans » (tournées, plus grandes, carré et
// rectangle côte à côte), ★3 « voire au-delà » (triangles quelconques, formes
// ouvertes qui ne sont PAS des triangles, pièges de taille).

import type { CanvasFigure, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import type { GsFormeElement, GsFormesCanvasData } from "@/lib/canvas/gs-formes";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { entre, unParmi } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

type Q = TutorGeneratedQuestionV4;
type Niveau = 1 | 2 | 3;
type Famille = "carre" | "rectangle" | "triangle" | "disque";
type Pt = [number, number];

const melange = <T,>(t: readonly T[]): T[] => melangeEnPlace([...t]);
const FAMILLES: readonly Famille[] = ["carre", "rectangle", "triangle", "disque"];
const NOM: Record<Famille, string> = { carre: "carré", rectangle: "rectangle", triangle: "triangle", disque: "disque" };
const NOMS: Record<Famille, string> = { carre: "carrés", rectangle: "rectangles", triangle: "triangles", disque: "disques" };
const Maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const EN_LETTRES = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit"];

/** Ce que l'on dit d'une forme pour la reconnaître (le vocabulaire du BO). */
const PORTRAIT: Record<Famille, string> = {
  carre: "il a quatre côtés de la même longueur, et quatre sommets",
  rectangle: "il a quatre côtés, deux longs et deux courts, et quatre sommets",
  triangle: "il a trois côtés et trois sommets",
  disque: "il n'a ni côté droit ni sommet",
};

/** Six couleurs que tout enfant nomme, au masculin et au féminin. */
const COULEURS = [
  { hex: "#ef4444", m: "rouge", f: "rouge" },
  { hex: "#3b82f6", m: "bleu", f: "bleue" },
  { hex: "#eab308", m: "jaune", f: "jaune" },
  { hex: "#22c55e", m: "vert", f: "verte" },
  { hex: "#a855f7", m: "violet", f: "violette" },
  { hex: "#f97316", m: "orange", f: "orange" },
] as const;
type Couleur = (typeof COULEURS)[number];

// ─── Les triangles : jamais seulement « la pointe en haut » (BO) ──────────────
// Dans la boite unité [-0.5 ; 0.5]². Quatre allures bien différentes.
const TRIANGLES: Record<string, Pt[]> = {
  classique: [[0, -0.46], [0.5, 0.4], [-0.5, 0.4]],
  droit: [[-0.42, -0.45], [-0.42, 0.45], [0.48, 0.45]],
  pointu: [[0.02, -0.5], [0.2, 0.5], [-0.2, 0.5]],
  plat: [[-0.5, 0.25], [0.5, 0.25], [-0.18, -0.25]],
};
const TYPES_TRIANGLE = Object.keys(TRIANGLES);
const ROTATIONS = [0, 20, 35, 50, 70, 90, 115, 140, 160, 180, 205, 230, 250, 290, 320];

// ─── Les formats de réponse (comme quantite.bank.ts) ──────────────────────────

function auxNombres(text: string, n: number, explanation: string, canvas?: CanvasFigure): Q {
  return { text, format: "short", expected: [String(n)], comparator: "number_equal", saisie: "pave", explanation, canvas };
}

function auxDessins(text: string, bonne: string, choix: Record<string, CanvasFigure>, explanation: string, canvas?: CanvasFigure): Q {
  const choices = melange(Object.keys(choix));
  return { text, format: "qcm", choices, expected: [bonne], comparator: "mcq_exact", explanation, choixDessins: choix, canvas };
}

// ─── Les dessins ──────────────────────────────────────────────────────────────

type Opts = { rotation?: number; taille?: number; triangle?: string; allonge?: number; ouvert?: boolean };

/** Une forme de la famille, dans sa case. */
function forme(f: Famille, couleur: string, o: Opts = {}): GsFormeElement {
  const el: GsFormeElement = { forme: f, couleur };
  if (o.taille) el.taille = o.taille;
  if (o.rotation && f !== "disque") el.rotation = o.rotation;
  if (f === "triangle") el.sommets = TRIANGLES[o.triangle ?? "classique"];
  if (f === "rectangle") el.allonge = o.allonge ?? 1.9;
  if (o.ouvert) el.ouvert = true;
  return el;
}

function dessin(elements: GsFormeElement[], o: Partial<GsFormesCanvasData> = {}): GsFormesCanvasData {
  return { kind: "gs_formes", disposition: "rangee", elements, description: "des formes", ...o };
}

/** Une forme seule, en grand : le dessin d'un bouton. */
const seule = (el: GsFormeElement, cadre?: string): GsFormesCanvasData => dessin([el], { case: 84, ...(cadre ? { cadre } : {}) });

/** Une forme « bien tournée » de la famille, au hasard (★2, ★3). */
function variee(f: Famille, couleur: string, niv: Niveau): GsFormeElement {
  return forme(f, couleur, {
    rotation: niv === 1 ? unParmi([0, 0, 180]) : unParmi(ROTATIONS),
    taille: niv === 1 ? entre(70, 84) / 100 : f === "rectangle" ? entre(70, 95) / 100 : entre(58, 92) / 100,
    triangle: niv === 3 ? unParmi(TYPES_TRIANGLE) : unParmi(["classique", "droit", "classique"]),
    allonge: entre(17, 23) / 10,
  });
}

/** La famille « voisine », celle qui trompe : le carré et le rectangle. */
const VOISINE: Record<Famille, Famille> = { carre: "rectangle", rectangle: "carre", triangle: "carre", disque: "carre" };

/** Des choix nommés par leur couleur : `noms[i]` → le dessin `els[i]`. */
function choixParCouleur(els: GsFormeElement[], mot: "la forme" | "la boîte", couleurs: readonly Couleur[]) {
  const choix: Record<string, CanvasFigure> = {};
  const noms: string[] = [];
  els.forEach((el, i) => {
    const c = couleurs[i];
    const nom = `${mot} ${c.f}`;
    noms.push(nom);
    choix[nom] = seule({ ...el, couleur: c.hex });
  });
  return { choix, noms };
}

// ─── 1. La même forme ─────────────────────────────────────────────────────────

function pareille(niv: Niveau): Q {
  const [c0, ...autres] = melange(COULEURS);
  if (niv === 3) {
    // ★3 : que des triangles, d'allures différentes. Le bon est TOURNÉ et d'une autre taille.
    const [t, ...pieges] = melange(TYPES_TRIANGLE);
    const r0 = unParmi([0, 0, 30, 180]);
    const modele = forme("triangle", c0.hex, { triangle: t, rotation: r0, taille: 0.7 });
    const bon = forme("triangle", "", { triangle: t, rotation: r0 + unParmi([60, 90, 120, 150, 180, 210, 270]), taille: unParmi([0.55, 0.9]) });
    const faux = pieges.slice(0, 2).map((p) => forme("triangle", "", { triangle: p, rotation: unParmi(ROTATIONS), taille: entre(60, 85) / 100 }));
    const { choix, noms } = choixParCouleur([bon, ...faux], "la forme", autres);
    return auxDessins(
      "Regarde bien ce triangle. Touche le triangle pareil. Attention, il a tourné !",
      noms[0],
      choix,
      `Tous ont trois côtés et trois sommets, mais ils n'ont pas la même allure. ${Maj(noms[0])} est pareille au modèle : on l'a tournée et ${bon.taille! > 0.7 ? "agrandie" : "rétrécie"}, c'est toujours le même triangle.`,
      seule(modele),
    );
  }
  const f = unParmi(niv === 1 ? FAMILLES : (["carre", "rectangle", "triangle"] as const));
  const modele = forme(f, c0.hex, { taille: 0.72, rotation: niv === 1 ? 0 : unParmi([0, 0, 25]) });
  const bon = niv === 1 ? forme(f, "", { taille: 0.74 }) : forme(f, "", { rotation: unParmi(ROTATIONS.slice(1)), taille: unParmi([0.52, 0.92]) });
  const pieges: Famille[] =
    niv === 1 ? melange(FAMILLES.filter((x) => x !== f && x !== VOISINE[f])).slice(0, 2) : [VOISINE[f], unParmi(FAMILLES.filter((x) => x !== f && x !== VOISINE[f]))];
  const faux = pieges.map((p) => (niv === 1 ? forme(p, "", { taille: 0.74 }) : variee(p, "", 2)));
  const { choix, noms } = choixParCouleur([bon, ...faux], "la forme", autres);
  return auxDessins(
    niv === 1 ? "Regarde la forme. Touche la forme pareille." : "Touche la forme pareille. Attention, elle a pu tourner, ou grandir !",
    noms[0],
    choix,
    `Le modèle est un ${NOM[f]} : ${PORTRAIT[f]}. ${Maj(noms[0])} aussi${niv === 1 ? "" : ", même tournée et d'une autre taille"}. La couleur ne compte pas.`,
    seule(modele),
  );
}

// ─── 2. C'est un triangle ou pas ? ────────────────────────────────────────────

function trier(niv: Niveau): Q {
  const cs = melange(COULEURS);
  if (niv === 3) {
    // ★3 : UN SEUL vrai triangle (ou carré) ; les pièges : la même forme OUVERTE,
    // la voisine, une autre.
    const f = unParmi(["triangle", "carre"] as const);
    const vrai = f === "triangle" ? forme("triangle", "", { triangle: unParmi(["droit", "plat", "pointu"]), rotation: unParmi(ROTATIONS) }) : forme("carre", "", { rotation: entre(25, 65), taille: 0.66 });
    const ouvert = f === "triangle" ? forme("triangle", "", { triangle: unParmi(TYPES_TRIANGLE), rotation: unParmi(ROTATIONS), ouvert: true }) : forme("carre", "", { rotation: unParmi([0, 15, 40]), ouvert: true, taille: 0.7 });
    const voisine = f === "triangle" ? forme("rectangle", "", { rotation: unParmi(ROTATIONS), allonge: 2.2 }) : forme("rectangle", "", { rotation: unParmi([0, 30, 60]), allonge: 1.45, taille: 0.82 });
    const autre = forme(f === "triangle" ? "disque" : "triangle", "", { taille: 0.7, triangle: "classique", rotation: unParmi(ROTATIONS) });
    const { choix, noms } = choixParCouleur([vrai, ouvert, voisine, autre], "la forme", cs);
    return auxDessins(
      `Une seule de ces formes est un vrai ${NOM[f]}. Touche-la.`,
      noms[0],
      choix,
      `${Maj(noms[0])} est un ${NOM[f]} : ${PORTRAIT[f]}, même ${f === "carre" ? "penché" : "tourné"}. ${Maj(noms[1])} n'est pas fermée : un côté s'arrête avant le sommet, ce n'est pas un ${NOM[f]}. ${f === "carre" ? `${Maj(noms[2])} a deux côtés plus longs : c'est un rectangle.` : `${Maj(noms[2])} a quatre côtés.`}`,
    );
  }
  const f = niv === 1 ? unParmi(["triangle", "carre", "disque"] as const) : unParmi(["triangle", "carre"] as const);
  const intrusFam: Famille = niv === 1 ? unParmi(FAMILLES.filter((x) => x !== f && x !== VOISINE[f])) : f === "carre" ? "rectangle" : unParmi(["carre", "rectangle"] as const);
  const memes = [0, 1, 2].map(() =>
    niv === 1
      ? forme(f, "", { taille: entre(55, 85) / 100, rotation: unParmi([0, 0, 180, 30]), triangle: "classique" })
      : forme(f, "", { taille: entre(60, 88) / 100, rotation: f === "carre" ? unParmi([0, 20, 35, 45, 60]) : unParmi(ROTATIONS), triangle: unParmi(TYPES_TRIANGLE) }),
  );
  const intrus = forme(intrusFam, "", { taille: entre(60, 80) / 100, rotation: niv === 1 ? 0 : unParmi([0, 20, 45, 90]), allonge: niv === 2 && f === "carre" ? 1.6 : 1.9 });
  const { choix, noms } = choixParCouleur([intrus, ...memes], "la forme", cs);
  return auxDessins(
    `Trois formes sont des ${NOMS[f]}. Touche celle qui n'est pas un ${NOM[f]}.`,
    noms[0],
    choix,
    `Un ${NOM[f]} : ${PORTRAIT[f]}${niv === 2 ? ", même tourné, même petit" : ""}. ${Maj(noms[0])} est un ${NOM[intrusFam]} : ${PORTRAIT[intrusFam]}.`,
  );
}

// ─── 3. Ranger par formes ─────────────────────────────────────────────────────

function classer(niv: Niveau): Q {
  if (niv === 3) {
    // ★3 : trois boîtes ; une seule ne contient QUE la forme demandée.
    const f = unParmi(FAMILLES);
    const cadres = melange(COULEURS).slice(0, 3);
    const boite = (intrus: boolean): GsFormeElement[] => {
      const els = [0, 1, 2, 3].map(() => variee(f, unParmi(COULEURS).hex, 3));
      if (intrus) {
        const v = f === "disque" ? unParmi(["carre", "triangle"] as const) : VOISINE[f] === f ? "carre" : unParmi([VOISINE[f], unParmi(FAMILLES.filter((x) => x !== f))]);
        els[entre(0, 3)] = variee(v, unParmi(COULEURS).hex, 2);
      }
      return els;
    };
    const choix: Record<string, CanvasFigure> = {};
    const noms = cadres.map((c) => `la boîte ${c.f}`);
    [false, true, true].forEach((intrus, i) => {
      choix[noms[i]] = dessin(boite(intrus), { disposition: "vrac", colonnes: 2, case: 44, graine: entre(1, 999_999), cadre: cadres[i].hex, description: "une boîte de formes" });
    });
    return auxDessins(
      `On range les ${NOMS[f]} dans une boîte. Une seule boîte n'a que des ${NOMS[f]}. Touche-la.`,
      noms[0],
      choix,
      `Dans ${noms[0]}, il n'y a que des ${NOMS[f]}, ${f === "disque" ? "petits ou grands" : "même tournés, même petits"}. Dans les deux autres, une forme n'est pas un ${NOM[f]}.`,
    );
  }
  const f = unParmi(FAMILLES);
  const n = niv === 1 ? entre(2, 5) : entre(3, 6);
  const autresFam = niv === 1 ? [unParmi(FAMILLES.filter((x) => x !== f && x !== VOISINE[f]))] : FAMILLES.filter((x) => x !== f);
  const m = niv === 1 ? entre(2, 4) : entre(4, 10 - n);
  const autres = Array.from({ length: m }, (_, i) =>
    // ★2 : la voisine (carré ↔ rectangle) est toujours là.
    variee(niv === 2 && i === 0 ? VOISINE[f] : unParmi(autresFam), unParmi(COULEURS).hex, niv),
  );
  const memes = Array.from({ length: n }, () => variee(f, unParmi(COULEURS).hex, niv));
  const els = melange([...memes, ...autres]);
  return auxNombres(
    niv === 1 ? `Compte les ${NOMS[f]}. Combien y en a-t-il ?` : `Range dans ta tête : combien y a-t-il de ${NOMS[f]} ?`,
    n,
    `Un ${NOM[f]} : ${PORTRAIT[f]}${niv === 2 ? (f === "disque" ? ", petit ou grand, de n'importe quelle couleur" : ", même tourné, de n'importe quelle couleur") : ""}. On les met ensemble, puis on les compte : il y en a ${n}.`,
    dessin(els, { disposition: "vrac", colonnes: els.length > 8 ? 5 : 4, case: 52, graine: entre(1, 999_999), description: "des formes mélangées" }),
  );
}

// ─── 4. Nommer les formes ─────────────────────────────────────────────────────

function nommer(niv: Niveau): Q {
  const cs = melange(COULEURS);
  if (niv === 3) {
    const f = unParmi(["carre", "rectangle", "triangle"] as const);
    const els: GsFormeElement[] =
      f === "carre"
        ? [forme("carre", "", { rotation: 45, taille: 0.62 }), forme("rectangle", "", { rotation: unParmi([0, 30]), allonge: 1.45, taille: 0.8 }), forme("triangle", "", { triangle: "droit", rotation: unParmi(ROTATIONS) }), forme("disque", "", { taille: 0.6 })]
        : f === "rectangle"
          ? [forme("rectangle", "", { rotation: unParmi([65, 90, 115]), allonge: 2.3, taille: 0.9 }), forme("carre", "", { rotation: unParmi([0, 20]), taille: 0.66 }), forme("triangle", "", { triangle: "plat", rotation: unParmi(ROTATIONS) }), forme("triangle", "", { triangle: "pointu", rotation: 90 })]
          : [forme("triangle", "", { triangle: unParmi(["pointu", "plat", "droit"]), rotation: unParmi([160, 180, 200, 250]) }), forme("triangle", "", { triangle: "classique", ouvert: true, rotation: unParmi([0, 40]) }), forme("carre", "", { rotation: 45, taille: 0.62 }), forme("rectangle", "", { rotation: unParmi([0, 30]) })];
    const { choix, noms } = choixParCouleur(els, "la forme", cs);
    return auxDessins(
      `Touche le ${NOM[f]}. Attention aux pièges !`,
      noms[0],
      choix,
      f === "carre"
        ? `${Maj(noms[0])} est un carré penché : ses quatre côtés ont la même longueur. ${Maj(noms[1])} est un rectangle : deux côtés sont plus longs.`
        : f === "rectangle"
          ? `${Maj(noms[0])} est un rectangle debout : deux côtés longs, deux côtés courts. ${Maj(noms[1])} est un carré.`
          : `${Maj(noms[0])} est un triangle, même la tête en bas : trois côtés, trois sommets. ${Maj(noms[1])} n'est pas fermée : ce n'est pas un triangle.`,
    );
  }
  const f = unParmi(FAMILLES);
  const autres = niv === 1 ? melange(FAMILLES.filter((x) => x !== f && x !== VOISINE[f])).slice(0, 2) : melange(FAMILLES.filter((x) => x !== f));
  const els = [f, ...autres].map((x) => (niv === 1 ? forme(x, "", { taille: 0.74 }) : variee(x, "", 2)));
  const { choix, noms } = choixParCouleur(els, "la forme", cs);
  return auxDessins(
    `Touche le ${NOM[f]}.`,
    noms[0],
    choix,
    `Le ${NOM[f]}, c'est ${noms[0]} : ${PORTRAIT[f]}.`,
  );
}

// ─── 5. Puzzles et pavages ────────────────────────────────────────────────────
// Les pièces sont posées EN CASES (disposition `libre`). Un triangle a toujours
// ses `sommets` ; carrés, rectangles et disques sont droits (x, y, largeur, hauteur).

type Piece = GsFormeElement & { forme: Famille };
type Assemblage = { nom: string; de: string; fem?: boolean; grille: { largeur: number; hauteur: number }; pieces: Piece[] };

const tri = (s: Pt[]): Piece => ({ forme: "triangle", sommets: s });
const rect = (x: number, y: number, l: number, h: number): Piece => ({ forme: Math.abs(l - h) < 0.01 ? "carre" : "rectangle", x, y, largeur: l, hauteur: h });
const disq = (x: number, y: number, d: number): Piece => ({ forme: "disque", x, y, largeur: d, hauteur: d });

// Huit pièces au plus (BO). Pas de pièce posée SUR une autre : un vrai puzzle.
const ASSEMBLAGES: readonly Assemblage[] = [
  { nom: "la maison", de: "de la maison", fem: true, grille: { largeur: 5, hauteur: 4.8 }, pieces: [tri([[0.5, 2], [3.5, 2], [2, 0.5]]), rect(2, 3.25, 2.5, 2.5), disq(4.3, 0.8, 0.9)] },
  { nom: "le sapin", de: "du sapin", grille: { largeur: 4, hauteur: 5 }, pieces: [tri([[2, 0.4], [3.5, 3.4], [0.5, 3.4]]), rect(2, 4, 0.8, 1.2)] },
  { nom: "le bonhomme", de: "du bonhomme", grille: { largeur: 5, hauteur: 5.5 }, pieces: [disq(2.5, 0.9, 1.4), rect(2.5, 2.5, 1.8, 1.8), rect(0.9, 2, 1.4, 0.5), rect(4.1, 2, 1.4, 0.5), rect(2.1, 4.3, 0.6, 1.8), rect(2.9, 4.3, 0.6, 1.8)] },
  { nom: "le train", de: "du train", grille: { largeur: 4.8, hauteur: 3.7 }, pieces: [rect(1.2, 1.7, 1.6, 1.6), rect(0.8, 0.55, 0.4, 0.7), rect(3.3, 1.9, 2.2, 1.2), disq(0.8, 2.9, 0.8), disq(1.6, 2.9, 0.8), disq(2.8, 2.9, 0.8), disq(3.8, 2.9, 0.8)] },
  { nom: "le bateau", de: "du bateau", grille: { largeur: 5, hauteur: 4.4 }, pieces: [rect(2.5, 3.4, 4, 1.2), tri([[2.6, 0.3], [2.6, 2.7], [4.2, 2.7]]), tri([[2.4, 0.9], [2.4, 2.7], [1, 2.7]]), disq(0.8, 0.8, 0.9)] },
  { nom: "la fusée", de: "de la fusée", fem: true, grille: { largeur: 4, hauteur: 5.9 }, pieces: [tri([[2, 0.3], [2.8, 1.6], [1.2, 1.6]]), rect(2, 3.1, 1.6, 3), tri([[1.2, 3.4], [1.2, 4.6], [0.3, 4.6]]), tri([[2.8, 3.4], [2.8, 4.6], [3.7, 4.6]]), tri([[1.5, 4.6], [2.5, 4.6], [2, 5.6]])] },
  { nom: "le poisson", de: "du poisson", grille: { largeur: 4.9, hauteur: 3.4 }, pieces: [disq(2, 1.7, 2.6), tri([[3.3, 1.7], [4.6, 0.7], [4.6, 2.7]]), disq(0.45, 0.45, 0.5)] },
  { nom: "le château", de: "du château", grille: { largeur: 6, hauteur: 4.8 }, pieces: [rect(1, 3, 1.2, 3), rect(5, 3, 1.2, 3), rect(3, 3.7, 2.8, 1.6), tri([[0.3, 1.5], [1.7, 1.5], [1, 0.3]]), tri([[4.3, 1.5], [5.7, 1.5], [5, 0.3]])] },
];

type Boite = { x0: number; y0: number; x1: number; y1: number };
function boite(p: GsFormeElement): Boite {
  if (p.sommets) {
    const xs = p.sommets.map((s) => s[0]);
    const ys = p.sommets.map((s) => s[1]);
    return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
  }
  const l = p.largeur ?? 1;
  const h = p.hauteur ?? l;
  return { x0: (p.x ?? 0) - l / 2, y0: (p.y ?? 0) - h / 2, x1: (p.x ?? 0) + l / 2, y1: (p.y ?? 0) + h / 2 };
}
function deplacer<T extends GsFormeElement>(p: T, dx: number, dy: number): T {
  if (p.sommets) return { ...p, sommets: p.sommets.map(([a, b]) => [a + dx, b + dy] as Pt) };
  return { ...p, x: (p.x ?? 0) + dx, y: (p.y ?? 0) + dy };
}

/** Des pièces posées côte à côte, à leur VRAIE taille, dans une zone `libre`.
 *  Au-delà de `largeurMax` cases, on passe à la ligne (une boîte de pièces). */
function etaler(pieces: GsFormeElement[], C: number, cadre?: string, largeurMax = Infinity): GsFormesCanvasData {
  const M = 0.3;
  let x = M;
  let y = M;
  let ligne = 0;
  let large = 0;
  const poses = pieces.map((p) => {
    const b = boite(p);
    const w = b.x1 - b.x0;
    if (x > M && x + w + M > largeurMax) {
      y += ligne + M;
      x = M;
      ligne = 0;
    }
    const q = deplacer(p, x - b.x0, y - b.y0);
    x += w + M;
    large = Math.max(large, x);
    ligne = Math.max(ligne, b.y1 - b.y0);
    return q;
  });
  return { kind: "gs_formes", disposition: "libre", elements: poses, grille: { largeur: large, hauteur: y + ligne + M }, case: C, description: "des pièces de puzzle", ...(cadre ? { cadre } : {}) };
}

/** Une pièce de la famille `f` qui tient dans la boite `b` (un piège à la bonne taille). */
function pieceDans(f: Famille, b: Boite, echelle = 1): Piece {
  const w = (b.x1 - b.x0) * echelle;
  const h = (b.y1 - b.y0) * echelle;
  const s = Math.max(0.6, Math.min(w, h, (w + h) / 2));
  if (f === "carre") return rect(0, 0, s, s);
  if (f === "disque") return disq(0, 0, s);
  if (f === "rectangle") {
    const long = Math.max(w, h, s * 1.8);
    return rect(0, 0, long, long / 2);
  }
  const L = Math.max(w, s);
  const H = Math.max(h, s * 0.8);
  return tri([[L / 2, 0], [L, H], [0, H]]);
}

const tailleCase = (grille: { largeur: number }) => Math.min(56, Math.floor(330 / grille.largeur));

function colorer(pieces: Piece[]): Piece[] {
  const teintes = melange(COULEURS);
  return pieces.map((p, i) => ({ ...p, couleur: teintes[i % teintes.length].hex }));
}

/** ★2 : le carrelage, le mur, la couverture : un pavage où un carreau manque. */
function pavage(): { titre: string; grille: { largeur: number; hauteur: number }; pieces: Piece[]; trou: number; piege: Piece; nomFam: Famille } {
  const sorte = unParmi(["carreaux", "triangles", "briques"] as const);
  const [a, b] = melange(COULEURS);
  const pieces: Piece[] = [];
  if (sorte === "carreaux") {
    for (let l = 0; l < 3; l++) for (let c = 0; c < 5; c++) pieces.push({ ...rect(c + 0.5, l + 0.5, 1, 1), couleur: (l + c) % 2 ? a.hex : b.hex });
    return { titre: unParmi(["le carrelage de la salle de bain", "le damier du tapis", "le carrelage de la terrasse"]), grille: { largeur: 5, hauteur: 3 }, pieces, trou: entre(0, 14), piege: rect(0, 0, 0.55, 0.55), nomFam: "carre" };
  }
  if (sorte === "triangles") {
    for (let l = 0; l < 3; l++)
      for (let c = 0; c < 4; c++) {
        pieces.push({ ...tri([[c, l], [c + 1, l], [c, l + 1]]), couleur: a.hex });
        pieces.push({ ...tri([[c + 1, l], [c + 1, l + 1], [c, l + 1]]), couleur: b.hex });
      }
    return { titre: unParmi(["la couverture en patchwork", "le carrelage de la cuisine", "le tapis de la chambre"]), grille: { largeur: 4, hauteur: 3 }, pieces, trou: entre(0, 23), piege: tri([[0, 0], [0.55, 0], [0, 0.55]]), nomFam: "triangle" };
  }
  const pleines: number[] = [];
  for (let l = 0; l < 3; l++) {
    if (l % 2 === 0) {
      for (let c = 0; c < 3; c++) {
        pleines.push(pieces.length);
        pieces.push({ ...rect(2 * c + 1, l + 0.5, 2, 1), couleur: c % 2 ? a.hex : b.hex });
      }
    } else {
      pieces.push({ ...rect(0.5, l + 0.5, 1, 1), couleur: a.hex });
      for (let c = 0; c < 2; c++) {
        pleines.push(pieces.length);
        pieces.push({ ...rect(2 * c + 2, l + 0.5, 2, 1), couleur: c % 2 ? a.hex : b.hex });
      }
      pieces.push({ ...rect(5.5, l + 0.5, 1, 1), couleur: b.hex });
    }
  }
  return { titre: unParmi(["le mur de briques", "le muret du jardin", "le mur de la cabane"]), grille: { largeur: 6, hauteur: 3 }, pieces, trou: unParmi(pleines), piege: rect(0, 0, 3, 1), nomFam: "rectangle" };
}

function assembler(niv: Niveau): Q {
  const cs = melange(COULEURS);
  if (niv === 2) {
    const p = pavage();
    const C = tailleCase(p.grille);
    const manque = p.pieces[p.trou];
    const autreFam: Famille = p.nomFam === "carre" ? unParmi(["triangle", "disque"] as const) : p.nomFam === "triangle" ? "carre" : "carre";
    const autre = autreFam === "carre" ? rect(0, 0, 1, 1) : autreFam === "disque" ? disq(0, 0, 1) : tri([[0, 0], [1, 0], [0, 1]]);
    const cands: Piece[] = [{ ...manque }, { ...autre }, { ...p.piege }];
    const choix: Record<string, CanvasFigure> = {};
    const noms = cands.map((_, i) => `la pièce ${cs[i].f}`);
    cands.forEach((q, i) => {
      choix[noms[i]] = etaler([{ ...q, couleur: cs[i].hex }], C);
    });
    const pieces = p.pieces.map((q, i) => (i === p.trou ? { ...q, trou: true } : q));
    return auxDessins(
      `Regarde ${p.titre}. Un morceau est tombé. Touche la pièce qui va dans le trou.`,
      noms[0],
      choix,
      `Le trou a la forme d'un ${NOM[p.nomFam]}, de la taille des autres morceaux. ${Maj(noms[0])} rentre pile. ${Maj(noms[2])} est aussi un ${NOM[p.nomFam]}, mais ${p.nomFam === "rectangle" ? "trop long" : "trop petit"}.`,
      { kind: "gs_formes", disposition: "libre", elements: pieces, grille: p.grille, case: C, description: p.titre },
    );
  }
  const a = unParmi(ASSEMBLAGES);
  const pieces = colorer(a.pieces);
  const C = tailleCase(a.grille);
  if (niv === 1) {
    const k = entre(0, pieces.length - 1);
    const manque = pieces[k];
    const b = boite(manque);
    const pieges = melange(FAMILLES.filter((f) => f !== manque.forme && f !== (manque.forme === "rectangle" ? "carre" : manque.forme === "carre" ? "rectangle" : ""))).slice(0, 2);
    const cands: GsFormeElement[] = [manque, ...pieges.map((f) => pieceDans(f, b))];
    const choix: Record<string, CanvasFigure> = {};
    const noms = cands.map((_, i) => `la pièce ${cs[i].f}`);
    cands.forEach((q, i) => {
      choix[noms[i]] = etaler([{ ...q, couleur: cs[i].hex }], C);
    });
    return auxDessins(
      `Il manque une pièce au puzzle ${a.de}. Touche la pièce qui manque.`,
      noms[0],
      choix,
      `Le trou a la forme d'un ${NOM[manque.forme]} : ${PORTRAIT[manque.forme]}. ${Maj(noms[0])} est un ${NOM[manque.forme]} : elle rentre pile dans le trou.`,
      { kind: "gs_formes", disposition: "libre", elements: pieces.map((q, i) => (i === k ? { ...q, trou: true, couleur: undefined } : q)), grille: a.grille, case: C, description: `le puzzle ${a.de}` },
    );
  }
  // ★3 : quelles pièces faut-il pour refaire le dessin ? Une boîte juste ; une
  // boîte où une pièce a changé de forme ; une boîte où il manque une pièce.
  const k = entre(0, pieces.length - 1);
  const change = pieces[k];
  const autreFam = unParmi(FAMILLES.filter((f) => f !== change.forme && !(f === "carre" && change.forme === "rectangle") && !(f === "rectangle" && change.forme === "carre")));
  const fausse1 = pieces.map((q, i) => (i === k ? { ...pieceDans(autreFam, boite(q)), couleur: q.couleur } : q));
  const enleve = entre(0, pieces.length - 1);
  const fausse2 = pieces.length > 2 ? pieces.filter((_, i) => i !== enleve) : [...pieces, { ...pieceDans(unParmi(FAMILLES), boite(pieces[0])), couleur: pieces[0].couleur }];
  // Les boîtes : pièces à leur vraie taille, sur plusieurs lignes (5 cases au plus).
  const Cb = 24;
  const LB = Math.max(5, ...pieces.map((q) => boite(q).x1 - boite(q).x0 + 0.6));
  const noms = cs.slice(0, 3).map((c) => `la boîte ${c.f}`);
  const choix: Record<string, CanvasFigure> = {
    [noms[0]]: etaler(melange(pieces), Cb, cs[0].hex, LB),
    [noms[1]]: etaler(melange(fausse1), Cb, cs[1].hex, LB),
    [noms[2]]: etaler(melange(fausse2), Cb, cs[2].hex, LB),
  };
  const compte = (f: Famille) => pieces.filter((q) => q.forme === f).length;
  const liste = FAMILLES.filter((f) => compte(f) > 0).map((f) => `${EN_LETTRES[compte(f)]} ${compte(f) === 1 ? NOM[f] : NOMS[f]}`);
  return auxDessins(
    `Regarde ${a.nom}. Avec quelle boîte de pièces peut-on ${a.fem ? "la" : "le"} refaire ?`,
    noms[0],
    choix,
    `${Maj(a.nom)} est ${a.fem ? "faite" : "fait"} avec ${liste.length > 1 ? `${liste.slice(0, -1).join(", ")} et ${liste[liste.length - 1]}` : liste[0]}. ${Maj(noms[0])} a juste ces pièces. Dans ${noms[1]}, une pièce n'a pas la bonne forme ; dans ${noms[2]}, ${fausse2.length < pieces.length ? "il manque une pièce" : "il y a une pièce de trop"}.`,
    { kind: "gs_formes", disposition: "libre", elements: pieces, grille: a.grille, case: C, description: a.nom },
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
    notionId: NOTION_DE[microId] ?? "formes",
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["gs", NOTION_DE[microId] ?? "formes", "canvas", "template"],
    generate: () => famille(difficulty),
  };
}

function troisEtoiles(microId: string, hints: [string, string, string], famille: (niv: Niveau) => Q): TutorBankItemV4[] {
  return [gab(microId, 1, hints[0], famille), gab(microId, 2, hints[1], famille), gab(microId, 3, hints[2], famille)];
}

export const formesGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_forme_pareille", ["Regarde les côtés et les sommets. La couleur ne compte pas.", "Tourne la forme dans ta tête.", "Regarde l'allure du triangle : long, pointu, plat ?"], pareille),
  ...troisEtoiles("gs_forme_trier", ["Compte les côtés de chaque forme.", "Un carré a quatre côtés pareils, même penché.", "Une forme doit être fermée : suis son bord avec ton doigt."], trier),
  ...troisEtoiles("gs_forme_classer", ["Cherche une forme, puis une autre, sans en oublier.", "Tourne les formes dans ta tête. La couleur ne compte pas.", "Regarde chaque forme de chaque boîte."], classer),
  ...troisEtoiles("gs_forme_nommer", ["Un triangle a trois côtés ; un carré en a quatre.", "Les formes ont tourné : compte les côtés.", "Compte les côtés, et regarde s'ils ont la même longueur."], nommer),
  ...troisEtoiles("gs_forme_assembler", ["Regarde la forme du trou.", "Regarde la forme ET la taille du trou.", "Compte les pièces de chaque forme."], assembler),
];
