// lib/tutor-v4/questionBank/gs/maths/reperes.bank.ts
//
// ⭐ 15/12/2026 — Grande section, notion « Se repérer dans l'espace »
// (`reperes`). Frédéric : « lance tout le coach de GS ». Plan :
// manim/PLAN-grande-section.md (§1, §3 I, §4). Dessin : `kind: "gs_espace"`
// (lib/canvas/GsEspaceCanvas.tsx, types dans lib/canvas/gs-reperes.ts).
//
// PÉRIMÈTRE BO (n° 41 du 31 octobre 2024, « Se repérer dans le temps et
// l'espace », partie « Se repérer dans l'espace ») :
//   — « situer des objets entre eux » ; le vocabulaire : sur, sous, devant,
//     derrière, à côté (avant 4 ans et à 4 ans), au milieu, entre, à droite,
//     à gauche (à partir de 4 ans) ;
//   — à 5 ans : « distinguer la gauche de la droite dans ses déplacements »,
//     « décrire la place d'un objet parmi d'autres dans un rang », « réaliser
//     le trajet demandé à partir de sa représentation » ; « déterminer l'effet
//     d'un déplacement sur un jeu de plateau » (à 4 ans) → le tableau à cases
//     et ses flèches.
//
// ⭐ L'ENFANT NE LIT PAS : la voix dit la question, l'enfant touche un DESSIN
// (`choixDessins`). Le nom du choix (« le chat ») est dit par la voix et écrit
// en petit pour l'adulte : c'est QUI, jamais OÙ (la position est la réponse).
// ⭐ GAUCHE, DROITE : l'enfant du dessin est TOUJOURS vu de dos (le BO :
// « construire une image orientée de son corps ») ; sa droite est la droite de
// l'élève. ⛔ Jamais un personnage de face pour la gauche et la droite en GS.
// ⭐ ÉTOILES = ÂGES DU BO : ★1 « à partir de 4 ans », ★2 « à partir de 5 ans »,
// ★3 « voire au-delà ».
// ⛔ Aucun nombre, aucun signe + ou =. Pas de La Réunion ici (≈ 4 % au plus du
// site : les animaux et les objets sont ceux de partout).

import type { CanvasFigure, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { FICHES } from "@/lib/canvas/animaux/dessins";
import type { AnimalId } from "@/lib/canvas/animaux/dessins";
import { NOM_OBJET, type GsChose, type GsDirection, type GsObjetId, type GsPosition } from "@/lib/canvas/gs-reperes";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { entre, unParmi } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

type Q = TutorGeneratedQuestionV4;
type Niveau = 1 | 2 | 3;

const melange = <T,>(t: readonly T[]): T[] => melangeEnPlace([...t]);

// ─── Les animaux, les objets, les prénoms ─────────────────────────────────────

/** Des animaux dessinés EN ENTIER, que tout enfant nomme. ⛔ Pas le chien, le
 *  cochon, la vache ni le mouton : leur dessin n'est qu'une tête, qui flottait
 *  en l'air à côté de la boîte (planche du 15/12). */
const ANIMAUX: readonly AnimalId[] = ["chat", "lapin", "souris", "poule", "canard", "tortue", "grenouille", "poussin", "escargot"];
/** Les objets qu'on tient dans la main. */
const EN_MAIN: readonly GsObjetId[] = ["ballon", "pomme", "fleur", "livre", "glace", "parapluie", "carotte", "etoile"];
/** Ce qu'on trouve sur le tableau à cases. */
const A_TROUVER: readonly GsObjetId[] = ["carotte", "pomme", "fleur", "ballon", "etoile", "glace", "gateau", "maison"];

const FILLES = ["Nina", "Lina", "Jade", "Inès", "Léa", "Zoé", "Maëlys", "Aya"] as const;
const GARCONS = ["Téo", "Noé", "Sacha", "Adam", "Hugo", "Ilyes", "Malo", "Tom"] as const;

function enfant(): { prenom: string; genre: "fille" | "garcon"; elle: string } {
  return Math.random() < 0.5
    ? { prenom: unParmi(FILLES), genre: "fille", elle: "elle" }
    : { prenom: unParmi(GARCONS), genre: "garcon", elle: "il" };
}

/** « le chat », « la poule », « l'étoile ». */
function le(c: GsChose): string {
  if (c in FICHES) {
    const un = FICHES[c as AnimalId].un;
    const nom = un.replace(/^une? /, "");
    if (/^[aeéèêiîoôuh]/i.test(nom)) return `l'${nom}`;
    return un.startsWith("une ") ? `la ${nom}` : `le ${nom}`;
  }
  return NOM_OBJET[c as GsObjetId];
}
const Le = (c: GsChose) => le(c).charAt(0).toUpperCase() + le(c).slice(1);
const estFeminin = (c: GsChose) =>
  c in FICHES ? FICHES[c as AnimalId].un.startsWith("une ") : le(c).startsWith("la ") || c === "etoile";

const dessin = (chose: GsChose): CanvasFigure => ({ kind: "gs_espace", variante: "chose", chose });

// ─── Les formats de réponse ───────────────────────────────────────────────────

/** On touche un DESSIN. `choix` : le nom dit par la voix → le dessin du bouton. */
function auxDessins(text: string, bonne: string, choix: Record<string, CanvasFigure>, explanation: string, canvas?: CanvasFigure): Q {
  const choices = melange(Object.keys(choix));
  return { text, format: "qcm", choices, expected: [bonne], comparator: "mcq_exact", explanation, choixDessins: choix, canvas };
}

/** Les choix sont des animaux ou des objets : le bouton montre la chose. */
function choisirParmi(text: string, bonne: GsChose, autres: GsChose[], explanation: string, canvas: CanvasFigure): Q {
  const choix: Record<string, CanvasFigure> = {};
  for (const c of [bonne, ...autres]) choix[le(c)] = dessin(c);
  return auxDessins(text, le(bonne), choix, explanation, canvas);
}

// ─── 1. Où est le chat ? (sur, sous, devant, derrière, à côté, entre, au milieu) ──

const DIT: Record<GsPosition, string> = {
  sur: "sur",
  sous: "sous",
  devant: "devant",
  derriere: "derrière",
  cote_gauche: "à côté de",
  cote_droite: "à côté de",
};

/** Pourquoi c'est là : la phrase de la correction. */
function pourquoi(c: GsChose, p: GsPosition, support: string): string {
  const il = estFeminin(c) ? "elle" : "il";
  switch (p) {
    case "sur":
      return `${Le(c)} est sur ${support} : ${il} est posé${estFeminin(c) ? "e" : ""} dessus.`;
    case "sous":
      return `${Le(c)} est sous ${support} : ${support} est au-dessus de sa tête.`;
    case "devant":
      return `${Le(c)} est devant ${support} : ${il} cache le bas de ${support}.`;
    case "derriere":
      return `${Le(c)} est derrière ${support} : ${support} cache une partie de son corps.`;
    default:
      return `${Le(c)} est à côté de ${support}, par terre.`;
  }
}

function position(niv: Niveau): Q {
  if (niv === 1) {
    // ★1 : sur et sous, une table, deux animaux.
    const [a, b] = melange(ANIMAUX).slice(0, 2);
    const demande: GsPosition = Math.random() < 0.5 ? "sur" : "sous";
    const bonne = demande === "sur" ? a : b;
    return choisirParmi(
      `Regarde la table. Qui est ${DIT[demande]} la table ?`,
      bonne,
      [demande === "sur" ? b : a],
      `${pourquoi(a, "sur", "la table")} ${pourquoi(b, "sous", "la table")}`,
      { kind: "gs_espace", variante: "scene", support: "table", places: [{ chose: a, position: "sur" }, { chose: b, position: "sous" }] },
    );
  }
  if (niv === 2) {
    // ★2 : la boîte, trois animaux. Devant, derrière, à côté, sur (jamais « sur »
    // et « derrière » ensemble : ils se toucheraient sur le dessin).
    const jeux: GsPosition[][] = [
      ["devant", "derriere", "cote_gauche"],
      ["devant", "derriere", "cote_droite"],
      ["sur", "devant", "cote_gauche"],
      ["sur", "devant", "cote_droite"],
      ["derriere", "cote_gauche", "devant"],
    ];
    const positions = unParmi(jeux);
    const animaux = melange(ANIMAUX).slice(0, 3);
    const places = positions.map((p, i) => ({ chose: animaux[i], position: p }));
    const k = entre(0, 2);
    const demande = positions[k];
    const bonne = animaux[k];
    return choisirParmi(
      `Regarde la boîte. Qui est ${DIT[demande]} la boîte ?`,
      bonne,
      animaux.filter((x) => x !== bonne),
      `${pourquoi(bonne, demande, "la boîte")} ${places
        .filter((p) => p.chose !== bonne)
        .map((p) => pourquoi(p.chose, p.position, "la boîte"))
        .join(" ")}`,
      { kind: "gs_espace", variante: "scene", support: "caisse", places },
    );
  }
  // ★3 : la file. Entre deux animaux, ou au milieu.
  if (Math.random() < 0.6) {
    const file = melange(ANIMAUX).slice(0, 5);
    const i = entre(1, 3);
    const bonne = file[i];
    const autres = file.filter((_, k) => k !== i - 1 && k !== i && k !== i + 1).slice(0, 2);
    return choisirParmi(
      `Les animaux font la queue. Qui est entre ${le(file[i - 1])} et ${le(file[i + 1])} ?`,
      bonne,
      autres,
      `${Le(bonne)} a ${le(file[i - 1])} d'un côté et ${le(file[i + 1])} de l'autre : ${estFeminin(bonne) ? "elle" : "il"} est entre les deux.`,
      { kind: "gs_espace", variante: "file", choses: file },
    );
  }
  const n = unParmi([3, 5]);
  const file = melange(ANIMAUX).slice(0, n);
  const m = (n - 1) / 2;
  const bonne = file[m];
  const autres = melange(file.filter((_, k) => k !== m)).slice(0, 2);
  return choisirParmi(
    "Les animaux font la queue. Qui est au milieu de la file ?",
    bonne,
    autres,
    `${Le(bonne)} est au milieu : il y a autant d'animaux d'un côté que de l'autre, ${n === 3 ? "un" : "deux"} à gauche et ${n === 3 ? "un" : "deux"} à droite.`,
    { kind: "gs_espace", variante: "file", choses: file },
  );
}

// ─── 2. Gauche, droite (un enfant vu de dos) ──────────────────────────────────

const VU_DE_DOS = "On le voit de dos, comme si tu étais derrière : sa droite est du même côté que ta droite.";

function gaucheDroite(niv: Niveau): Q {
  const e = enfant();
  const deDos = VU_DE_DOS.replace("On le voit", e.genre === "fille" ? "On la voit" : "On le voit");
  if (niv === 1) {
    // ★1 : un objet dans chaque main.
    const [g, d] = melange(EN_MAIN).slice(0, 2);
    const droite = Math.random() < 0.5;
    const bonne = droite ? d : g;
    return choisirParmi(
      `${e.prenom} est de dos. Que tient-${e.elle} dans sa main ${droite ? "droite" : "gauche"} ?`,
      bonne,
      [droite ? g : d],
      `${deDos} Dans sa main droite, ${le(d)} ; dans sa main gauche, ${le(g)}. Lève ta main ${droite ? "droite" : "gauche"} : ${le(bonne)} est de ce côté.`,
      { kind: "gs_espace", variante: "dos", enfant: e.genre, mainGauche: g, mainDroite: d },
    );
  }
  if (niv === 2) {
    // ★2 : un animal à gauche, un à droite, un devant.
    const [g, d, v] = melange(ANIMAUX).slice(0, 3);
    const droite = Math.random() < 0.5;
    const bonne = droite ? d : g;
    return choisirParmi(
      `${e.prenom} est de dos. Quel animal est à sa ${droite ? "droite" : "gauche"} ?`,
      bonne,
      [droite ? g : d, v],
      `${deDos} ${Le(d)} est à sa droite, ${le(g)} à sa gauche, et ${le(v)} est devant ${e.elle === "elle" ? "elle" : "lui"}.`,
      { kind: "gs_espace", variante: "dos", enfant: e.genre, aGauche: g, aDroite: d, devant: v },
    );
  }
  // ★3 : le carrefour. Tourner à gauche, à droite, ou aller tout droit.
  const [g, d, t] = melange(ANIMAUX).slice(0, 3);
  const choixTour = unParmi(["gauche", "droite", "gauche", "droite", "tout droit"] as const);
  const bonne = choixTour === "gauche" ? g : choixTour === "droite" ? d : t;
  return choisirParmi(
    choixTour === "tout droit"
      ? `${e.prenom} arrive au carrefour et va tout droit. Quel animal va-t-${e.elle} trouver ?`
      : `${e.prenom} arrive au carrefour et tourne à ${choixTour}. Quel animal va-t-${e.elle} trouver ?`,
    bonne,
    [g, d, t].filter((x) => x !== bonne),
    choixTour === "tout droit"
      ? `Tout droit, c'est devant ${e.elle === "elle" ? "elle" : "lui"}, sans tourner : ${e.elle} trouve ${le(t)}.`
      : `${deDos} En tournant à ${choixTour}, ${e.elle} trouve ${le(bonne)}.`,
    { kind: "gs_espace", variante: "carrefour", enfant: e.genre, gauche: g, droite: d, toutDroit: t },
  );
}

// ─── 3. Le chemin en flèches (tableau à cases) ────────────────────────────────

const PAS: Record<GsDirection, [number, number]> = { droite: [1, 0], gauche: [-1, 0], haut: [0, -1], bas: [0, 1] };
const OPPOSE: Record<GsDirection, GsDirection> = { droite: "gauche", gauche: "droite", haut: "bas", bas: "haut" };
const DIT_FLECHE: Record<GsDirection, string> = { droite: "vers la droite", gauche: "vers la gauche", haut: "vers le haut", bas: "vers le bas" };

type Case = { x: number; y: number };
const memeCase = (a: Case, b: Case) => a.x === b.x && a.y === b.y;

function suivre(depart: Case, fleches: GsDirection[]): Case {
  return fleches.reduce((c, d) => ({ x: c.x + PAS[d][0], y: c.y + PAS[d][1] }), depart);
}

/** Un chemin de `n` flèches, en `tournants` + 1 morceaux droits, qui reste dans le tableau. */
function tirerChemin(cols: number, lignes: number, n: number, tournants: number): { depart: Case; fleches: GsDirection[] } {
  for (let essai = 0; essai < 500; essai++) {
    const depart = { x: entre(0, cols - 1), y: entre(0, lignes - 1) };
    const morceaux = tournants + 1;
    const longueurs = Array.from({ length: morceaux }, () => 1);
    for (let k = morceaux; k < n; k++) longueurs[entre(0, morceaux - 1)]++;
    const fleches: GsDirection[] = [];
    let precedente: GsDirection | null = null;
    for (const lg of longueurs) {
      const possibles = (["droite", "gauche", "haut", "bas"] as GsDirection[]).filter(
        (d) => precedente === null || (d !== precedente && d !== OPPOSE[precedente]),
      );
      const d = unParmi(possibles);
      for (let k = 0; k < lg; k++) fleches.push(d);
      precedente = d;
    }
    // Le chemin reste dans le tableau à chaque pas.
    let c = depart;
    let dedans = true;
    for (const d of fleches) {
      c = { x: c.x + PAS[d][0], y: c.y + PAS[d][1] };
      if (c.x < 0 || c.y < 0 || c.x >= cols || c.y >= lignes) dedans = false;
    }
    if (dedans) return { depart, fleches };
  }
  throw new Error("gs_espace_fleches : aucun chemin trouvé");
}

/** « une flèche vers la droite, puis deux vers le haut ». */
function lireFleches(fleches: GsDirection[]): string {
  const morceaux: { d: GsDirection; n: number }[] = [];
  for (const d of fleches) {
    const der = morceaux[morceaux.length - 1];
    if (der && der.d === d) der.n++;
    else morceaux.push({ d, n: 1 });
  }
  const nombre = ["", "une", "deux", "trois", "quatre", "cinq"];
  return morceaux
    .map((m, i) => `${i === 0 ? "" : "puis "}${nombre[m.n]} case${m.n > 1 ? "s" : ""} ${DIT_FLECHE[m.d]}`)
    .join(", ");
}

const PIONS: readonly AnimalId[] = ["lapin", "souris", "poule", "tortue", "chien", "chat", "escargot", "coccinelle"];
const COULEURS_CHEMINS = [
  { hex: "#dc2626", nom: "les flèches rouges" },
  { hex: "#2563eb", nom: "les flèches bleues" },
  { hex: "#16a34a", nom: "les flèches vertes" },
] as const;

function fleches(niv: Niveau): Q {
  const pion = unParmi(PIONS);
  const cols = niv === 1 ? 4 : 5;
  const lignes = niv === 1 ? 4 : 5;

  if (niv <= 2) {
    // ★1 : une ou deux flèches dans le même sens. ★2 : trois ou quatre flèches, un virage.
    const n = niv === 1 ? entre(1, 2) : entre(3, 4);
    const { depart, fleches: fl } = tirerChemin(cols, lignes, n, niv === 1 ? 0 : 1);
    const arrivee = suivre(depart, fl);
    // Les pièges : une case trop tôt, une case trop loin, ou l'autre sens.
    const pieges: Case[] = [];
    const tropTot = suivre(depart, fl.slice(0, -1));
    const tropLoin = suivre(arrivee, [fl[fl.length - 1]]);
    const autreSens = suivre(depart, fl.map((d) => (d === fl[0] ? OPPOSE[d] : d)));
    const voisines = [tropTot, tropLoin, autreSens, ...(["droite", "gauche", "haut", "bas"] as GsDirection[]).map((d) => suivre(arrivee, [d]))];
    for (const c of voisines) {
      if (pieges.length >= 2) break;
      const dedans = c.x >= 0 && c.y >= 0 && c.x < cols && c.y < lignes;
      if (dedans && !memeCase(c, depart) && !memeCase(c, arrivee) && !pieges.some((p) => memeCase(p, c))) pieges.push(c);
    }
    const [bonne, ...autres] = melange(A_TROUVER).slice(0, 1 + pieges.length);
    const choses = [{ chose: bonne as GsChose, ...arrivee }, ...pieges.map((c, i) => ({ chose: autres[i] as GsChose, ...c }))];
    return choisirParmi(
      `${Le(pion)} suit les flèches rouges : une flèche, c'est une case. Qu'est-ce qu'${estFeminin(pion) ? "elle" : "il"} trouve à la fin ?`,
      bonne,
      autres,
      `On part de la case où est ${le(pion)} et on avance d'une case pour chaque flèche : ${lireFleches(fl)}. On arrive sur ${le(bonne)}.`,
      { kind: "gs_espace", variante: "quadrillage", colonnes: cols, lignes, pion: { chose: pion, ...depart }, choses, fleches: fl },
    );
  }

  // ★3 : CODER le chemin. Trois rangées de flèches ; une seule mène à la carotte.
  for (let essai = 0; essai < 200; essai++) {
    const n = entre(3, 4);
    const { depart, fleches: fl } = tirerChemin(cols, lignes, n, 1);
    const arrivee = suivre(depart, fl);
    const horizontale = fl.find((d) => d === "droite" || d === "gauche")!;
    const miroir = fl.map((d) => (d === horizontale ? OPPOSE[d] : d)); // la gauche et la droite confondues
    const tropCourt = fl.slice(0, -1); // une flèche oubliée
    const chemins = [fl, miroir, tropCourt];
    const cles = chemins.map((c) => c.join(","));
    if (new Set(cles).size < 3) continue;
    if (chemins.slice(1).some((c) => memeCase(suivre(depart, c), arrivee))) continue;
    const but: GsObjetId = unParmi(["carotte", "pomme", "fleur", "etoile", "gateau"]);
    const ordre = melange([0, 1, 2]);
    const choix: Record<string, CanvasFigure> = {};
    let bonne = "";
    chemins.forEach((c, i) => {
      const coul = COULEURS_CHEMINS[ordre[i]];
      choix[coul.nom] = { kind: "gs_espace", variante: "fleches", fleches: c, couleur: coul.hex };
      if (i === 0) bonne = coul.nom;
    });
    return auxDessins(
      `Quelles flèches mènent ${le(pion)} jusqu'à ${le(but)} ?`,
      bonne,
      choix,
      `Le bon chemin : ${lireFleches(fl)}. Avec une flèche de moins, on s'arrête trop tôt ; si l'on confond la gauche et la droite, on part du mauvais côté.`,
      { kind: "gs_espace", variante: "quadrillage", colonnes: cols, lignes, pion: { chose: pion, ...depart }, choses: [{ chose: but, ...arrivee }] },
    );
  }
  throw new Error("gs_espace_fleches ★3 : aucun chemin trouvé");
}

// ─── Les gabarits ─────────────────────────────────────────────────────────────

const NOTION_DE: Record<string, string> = Object.fromEntries(microSkills.map((m) => [m.id, m.notionId]));

function gab(microId: string, difficulty: Niveau, hint: string, famille: (niv: Niveau) => Q): TutorBankItemV4 {
  return {
    kind: "template",
    id: `${microId}_${difficulty}`,
    niveau: "gs",
    matiere: "maths",
    notionId: NOTION_DE[microId] ?? "reperes",
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["gs", "reperes", "canvas", "template"],
    generate: () => famille(difficulty),
  };
}

function troisEtoiles(microId: string, hints: [string, string, string], famille: (niv: Niveau) => Q): TutorBankItemV4[] {
  return [gab(microId, 1, hints[0], famille), gab(microId, 2, hints[1], famille), gab(microId, 3, hints[2], famille)];
}

export const reperesGsBank: TutorBankItemV4[] = [
  ...troisEtoiles(
    "gs_espace_position",
    ["Sur, c'est posé dessus. Sous, c'est en dessous.", "Derrière, on est un peu caché.", "Entre, c'est un voisin de chaque côté."],
    position,
  ),
  ...troisEtoiles(
    "gs_espace_gauche_droite",
    ["Lève ta main droite : c'est le même côté.", "Tu es derrière l'enfant : sa droite est ta droite.", "Mets-toi à sa place, sur le chemin."],
    gaucheDroite,
  ),
  ...troisEtoiles(
    "gs_espace_fleches",
    ["Une flèche, une case. Suis-la avec ton doigt.", "Une flèche, une case. Suis-les une par une avec ton doigt.", "Essaie chaque chemin avec ton doigt."],
    fleches,
  ),
];
