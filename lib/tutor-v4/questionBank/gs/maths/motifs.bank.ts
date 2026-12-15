// lib/tutor-v4/questionBank/gs/maths/motifs.bank.ts
//
// Grande section, notion « Les motifs » (`motifs`), 15/12/2026. Micros : voir
// lib/tutor-v4/knowledge/maths/gs/microSkills.ts ; règles : en tête de
// quantite.bank.ts et manim/PLAN-grande-section.md (§1, §3 H, §4).
//
// PÉRIMÈTRE BO (n° 41 du 31 octobre 2024, maternelle, « Se familiariser avec
// les motifs organisés », colonne « à partir de 5 ans ») :
//   — reconnaître, prolonger, compléter un motif RÉPÉTITIF (colliers, frises) ;
//   — les motifs ÉVOLUTIFS : « un carré, un disque, deux carrés, deux
//     disques… » ;
//   — le même motif avec d'autres objets : des perles devenues formes, gestes
//     ou SONS ; « clap, clap, tambour… » ;
//   — ⛔ pas d'écriture ABAB pour l'enfant : on montre, on dit, jamais de lettres.
// ⭐ « Toute suite cohérente est juste si l'enfant sait dire sa règle » : un QCM
// n'accepte qu'une réponse, donc LE MOTIF DE BASE EST TOUJOURS MONTRÉ AU MOINS
// DEUX FOIS (une seule suite possible). Vérifié à chaque tirage par le script
// de contrôle : une seule période possible, un seul intrus possible.
//
// ⭐ L'ENFANT NE LIT PAS : la voix dit la question, l'enfant touche un DESSIN
// (`choixDessins`) ou un nombre de la rangée 1 → 10. Le nom d'un choix est ce
// que l'oreille distingue : « la perle rouge », « le chat », « le cadre bleu ».
// ⭐ Le dessin : `gs_formes` (lib/canvas/gs-formes.ts, GsFormesCanvas.tsx) :
// collier de perles, rangée de formes, mains / tambour / pied pour les sons.
// ⭐ ÉTOILES = ÂGES DU BO : ★1 « à partir de 4 ans » (deux perles qui
// alternent), ★2 « à partir de 5 ans » (motifs de trois : rouge, bleu, bleu),
// ★3 « voire au-delà » (motifs de quatre, la forme ET la couleur comptent).

import type { AnimalCanvasId, CanvasFigure, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import type { GsFormeElement, GsFormeId, GsFormesCanvasData } from "@/lib/canvas/gs-formes";
import { FICHES } from "@/lib/canvas/animaux/dessins";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { animauxCanvas, entre, unParmi } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

type Q = TutorGeneratedQuestionV4;
type Niveau = 1 | 2 | 3;

const melange = <T,>(t: readonly T[]): T[] => melangeEnPlace([...t]);
const Maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const EN_LETTRES = ["", "un", "deux", "trois", "quatre", "cinq", "six"];

const COULEURS = [
  { hex: "#ef4444", m: "rouge", f: "rouge", mp: "rouges", fp: "rouges" },
  { hex: "#3b82f6", m: "bleu", f: "bleue", mp: "bleus", fp: "bleues" },
  { hex: "#eab308", m: "jaune", f: "jaune", mp: "jaunes", fp: "jaunes" },
  { hex: "#22c55e", m: "vert", f: "verte", mp: "verts", fp: "vertes" },
  { hex: "#a855f7", m: "violet", f: "violette", mp: "violets", fp: "violettes" },
  { hex: "#f97316", m: "orange", f: "orange", mp: "orange", fp: "orange" },
] as const;
type Couleur = (typeof COULEURS)[number];

// ─── Les jetons d'un motif ────────────────────────────────────────────────────
// Un jeton = un dessin et ses mots : « la perle rouge », « une perle rouge »,
// « perles rouges ».

type Jeton = { el: GsFormeElement; le: string; un: string; des: string };

function perle(c: Couleur): Jeton {
  return { el: { forme: "perle", couleur: c.hex }, le: `la perle ${c.f}`, un: `une perle ${c.f}`, des: `perles ${c.fp}` };
}

type FormeMotif = "carre" | "rectangle" | "disque" | "triangle" | "etoile" | "coeur";
const MOTS: Record<FormeMotif, { le: string; un: string; des: string; fem: boolean }> = {
  carre: { le: "le carré", un: "un carré", des: "carrés", fem: false },
  rectangle: { le: "le rectangle", un: "un rectangle", des: "rectangles", fem: false },
  disque: { le: "le disque", un: "un disque", des: "disques", fem: false },
  triangle: { le: "le triangle", un: "un triangle", des: "triangles", fem: false },
  etoile: { le: "l'étoile", un: "une étoile", des: "étoiles", fem: true },
  coeur: { le: "le cœur", un: "un cœur", des: "cœurs", fem: false },
};

/** Une forme colorée ; `seule` : on ne dit pas sa couleur (une couleur par forme). */
function formeJeton(f: FormeMotif, c: Couleur, seule = false): Jeton {
  const m = MOTS[f];
  const el: GsFormeElement = { forme: f, couleur: c.hex, taille: 0.72 };
  if (seule) return { el, le: m.le, un: m.un, des: m.des };
  return { el, le: `${m.le} ${m.fem ? c.f : c.m}`, un: `${m.un} ${m.fem ? c.f : c.m}`, des: `${m.des} ${m.fem ? c.fp : c.mp}` };
}

/** Les sons d'un motif sonore : ce que dit la voix, et le dessin qui va avec. */
type Son = { forme: GsFormeId; bruit: string; le: string; un: string; des: string; geste: string };
const SONS: readonly Son[] = [
  { forme: "mains", bruit: "clap", le: "les mains", un: "les mains", des: "mains", geste: "on tape dans les mains" },
  { forme: "tambour", bruit: "boum", le: "le tambour", un: "le tambour", des: "tambours", geste: "on tape sur le tambour" },
  { forme: "pied", bruit: "tap", le: "le pied", un: "le pied", des: "pieds", geste: "on tape du pied" },
];

// ─── Les motifs : structures, séries, règles ──────────────────────────────────

/** La base du motif, en indices de jetons. */
type Base = number[];
const BASES: Record<Niveau, readonly Base[]> = {
  1: [[0, 1]],
  2: [[0, 0, 1], [0, 1, 1], [0, 1, 2]],
  3: [[0, 0, 1, 1], [0, 0, 1, 2], [0, 1, 1, 2], [0, 1, 0, 2], [0, 1, 2, 2]],
};
const serie = (base: Base, n: number) => Array.from({ length: n }, (_, i) => base[i % base.length]);
const nbJetons = (base: Base) => new Set(base).size;

/** La règle dite : « une perle rouge, deux perles bleues ». */
function regle(base: Base, j: readonly { un: string; des: string }[]): string {
  const morceaux: string[] = [];
  for (let i = 0; i < base.length; ) {
    let k = i;
    while (k < base.length && base[k] === base[i]) k++;
    const n = k - i;
    morceaux.push(n === 1 ? j[base[i]].un : `${EN_LETTRES[n]} ${j[base[i]].des}`);
    i = k;
  }
  return morceaux.join(", ");
}

/** La forme d'une règle, sans ses objets : « rouge, bleu, bleu » = « carré, disque, disque ».
 *  Les rotations sont la MÊME règle (bleu, bleu, rouge… c'est le même collier). */
function canon(base: Base): string {
  let meilleur = "";
  for (let r = 0; r < base.length; r++) {
    const tour = [...base.slice(r), ...base.slice(0, r)];
    const noms = new Map<number, number>();
    const s = tour.map((x) => {
      if (!noms.has(x)) noms.set(x, noms.size);
      return noms.get(x);
    }).join("");
    if (!meilleur || s < meilleur) meilleur = s;
  }
  return meilleur;
}

// ─── Les formats de réponse ───────────────────────────────────────────────────

function auxNombres(text: string, n: number, explanation: string, canvas?: CanvasFigure): Q {
  return { text, format: "short", expected: [String(n)], comparator: "number_equal", saisie: "pave", explanation, canvas };
}

function auxDessins(text: string, bonne: string, choix: Record<string, CanvasFigure>, explanation: string, canvas?: CanvasFigure): Q {
  const choices = melange(Object.keys(choix));
  return { text, format: "qcm", choices, expected: [bonne], comparator: "mcq_exact", explanation, choixDessins: choix, canvas };
}

// ─── Les dessins ──────────────────────────────────────────────────────────────

function rangee(elements: GsFormeElement[], o: Partial<GsFormesCanvasData> = {}): GsFormesCanvasData {
  const c = Math.max(26, Math.min(56, Math.floor(360 / Math.max(1, elements.length))));
  return { kind: "gs_formes", disposition: "rangee", elements, case: c, description: "un motif", ...o };
}
const seul = (el: GsFormeElement): GsFormesCanvasData => ({ kind: "gs_formes", disposition: "rangee", elements: [el], case: 76, description: "un élément du motif" });

/** Le motif dessiné : collier pour des perles, rangée sinon. */
function motif(els: GsFormeElement[], o: Partial<GsFormesCanvasData> = {}): GsFormesCanvasData {
  return rangee(els, { ...o, disposition: els.every((e) => e.forme === "perle" || e.vide || e.cache) ? "collier" : "rangee" });
}

/** Les jetons d'un niveau, plus UN jeton piège (qui n'est pas dans le motif). */
function tirerJetons(niv: Niveau, k: number): { jetons: Jeton[]; piege: Jeton } {
  if (niv < 3) {
    const cs = melange(COULEURS);
    return { jetons: cs.slice(0, k).map(perle), piege: perle(cs[k]) };
  }
  // ★3 : la forme ET la couleur comptent. Deux formes, deux couleurs, croisées ;
  // le piège mélange la forme de l'un et la couleur de l'autre.
  const [f1, f2] = melange(["carre", "disque", "triangle", "etoile", "coeur"] as const);
  const [c1, c2] = melange(COULEURS);
  const combos = melange([formeJeton(f1, c1), formeJeton(f1, c2), formeJeton(f2, c1), formeJeton(f2, c2)]);
  return { jetons: combos.slice(0, k), piege: combos[k] };
}

/** Les choix : les jetons du motif et le piège, chacun en grand. */
function choixJetons(jetons: Jeton[], piege: Jeton) {
  const choix: Record<string, CanvasFigure> = {};
  for (const j of [...jetons, piege]) choix[j.le] = seul(j.el);
  return choix;
}

// ─── 1. Continuer le collier ──────────────────────────────────────────────────

function continuer(niv: Niveau): Q {
  const base = unParmi(BASES[niv]);
  const { jetons, piege } = tirerJetons(niv, nbJetons(base));
  // Au moins deux fois la base, puis un bout au hasard.
  const n = base.length * (niv === 1 ? entre(2, 3) : 2) + entre(0, base.length - 1);
  const s = serie(base, n);
  const suivant = jetons[base[n % base.length]];
  const perles = niv < 3;
  return auxDessins(
    perles
      ? unParmi(["Regarde le collier. Quelle perle vient après ?", "Continue le collier : quelle perle faut-il enfiler maintenant ?"])
      : "Regarde bien la forme et la couleur. Qu'est-ce qui vient après ?",
    suivant.le,
    choixJetons(jetons, piege),
    `La règle : ${regle(base, jetons)} ; et on recommence. Après ${jetons[s[n - 1]].le}, il faut ${suivant.le}.`,
    motif([...s.map((k) => ({ ...jetons[k].el })), { forme: "perle", vide: true }]),
  );
}

// ─── 2. La perle cachée ───────────────────────────────────────────────────────

function cache(niv: Niveau): Q {
  const base = unParmi(BASES[niv]);
  const { jetons, piege } = tirerJetons(niv, nbJetons(base));
  const n = base.length * (niv === 3 ? 2 : 3) + (niv === 3 ? entre(0, 2) : 0);
  const s = serie(base, n);
  const p = entre(1, n - 1);
  const cachee = jetons[s[p]];
  const perles = niv < 3;
  return auxDessins(
    perles ? "Une perle est cachée sous le gobelet. Laquelle ?" : "Une forme est cachée sous le gobelet. Laquelle ?",
    cachee.le,
    choixJetons(jetons, piege),
    `La règle : ${regle(base, jetons)} ; et on recommence. Sous le gobelet, il y a ${cachee.le}.`,
    motif(s.map((k, i) => (i === p ? { forme: jetons[k].el.forme, cache: true } : { ...jetons[k].el }))),
  );
}

// ─── 3. L'intrus ──────────────────────────────────────────────────────────────
// Trois animaux sous trois éléments : on touche l'animal sous celui qui casse la
// règle. ⭐ Le générateur vérifie qu'UN SEUL élément peut être l'intrus.

const REPERES: readonly AnimalCanvasId[] = ["chat", "chien", "lapin", "canard", "poussin", "cochon", "mouton", "poule", "vache", "tortue"];
const leAnimal = (a: AnimalCanvasId) => FICHES[a].un.replace(/^un /, "le ").replace(/^une /, "la ");

/** Les positions qui, changées, rendent la série régulière (période ≤ `max`). */
export function intrusPossibles(s: readonly number[], max: number): number[] {
  const ok = new Set<number>();
  for (let P = 1; P <= max; P++) {
    for (let q = 0; q < s.length; q++) {
      let bon = true;
      for (let r = 0; r < P && bon; r++) {
        const vus = s.filter((_, i) => i % P === r && i !== q);
        if (vus.length === 0 || vus.some((x) => x !== vus[0])) bon = false;
      }
      // q doit vraiment casser la règle de sa classe.
      const autres = s.filter((_, i) => i % P === q % P && i !== q);
      if (bon && autres.length > 0 && autres[0] !== s[q]) ok.add(q);
    }
  }
  return [...ok];
}

function intrus(niv: Niveau): Q {
  for (;;) {
    const base = unParmi(BASES[niv]);
    const { jetons, piege } = tirerJetons(niv, nbJetons(base));
    const n = base.length * 3 + (niv === 1 ? entre(0, 2) : 0);
    const s = serie(base, n);
    const p = entre(1, n - 1);
    // ★1 : une perle d'une AUTRE couleur ; ★2, ★3 : un jeton du motif, mal placé.
    const autre = niv === 1 ? jetons.length : unParmi(jetons.map((_, k) => k).filter((k) => k !== s[p]));
    const tous = [...jetons, piege];
    const t = [...s];
    t[p] = autre;
    if (intrusPossibles(t, base.length).join() !== String(p)) continue;
    const autresPos = melange(Array.from({ length: n }, (_, i) => i).filter((i) => i !== p)).slice(0, 2);
    const [a0, a1, a2] = melange(REPERES).slice(0, 3);
    const sous = new Map<number, AnimalCanvasId>([[p, a0], [autresPos[0], a1], [autresPos[1], a2]]);
    const choix: Record<string, CanvasFigure> = {};
    for (const a of [a0, a1, a2]) choix[leAnimal(a)] = animauxCanvas({ groupes: [{ animal: a, nombre: 1 }], disposition: "grille", taille: 64, description: FICHES[a].un });
    const perles = niv < 3;
    return auxDessins(
      perles
        ? "Une perle casse la règle du collier. Touche l'animal qui est sous cette perle."
        : "Une forme casse la règle. Touche l'animal qui est sous cette forme.",
      leAnimal(a0),
      choix,
      `La règle : ${regle(base, jetons)} ; et on recommence. L'intrus, c'est ${tous[t[p]].le} qui est au-dessus ${leAnimal(a0).replace(/^la /, "de la ").replace(/^le /, "du ")} : à sa place, il faudrait ${jetons[s[p]].le}.`,
      // Des cases plus grandes : les animaux repères doivent se reconnaître.
      motif(t.map((k, i) => ({ ...tous[k].el, ...(sous.has(i) ? { repere: sous.get(i) } : {}) })), { case: 50 }),
    );
  }
}

// ─── 4. Un de plus à chaque fois (motifs évolutifs) ───────────────────────────

/** Deux jetons, une couleur par forme : « un carré, un disque, deux carrés… ». */
function paire(): [Jeton, Jeton, Jeton] {
  const [f1, f2, f3] = melange(["carre", "disque", "triangle", "etoile", "coeur"] as const);
  const [c1, c2, c3] = melange(COULEURS);
  return [formeJeton(f1, c1, true), formeJeton(f2, c2, true), formeJeton(f3, c3, true)];
}

/** Les paquets : [jeton, nombre], à la suite. */
const deplier = (paquets: [number, number][]) => paquets.flatMap(([j, n]) => Array<number>(n).fill(j));

function evolutif(niv: Niveau): Q {
  const [A, B, C] = paire();
  const J = [A, B];
  if (niv === 1) {
    // 1 A, 1 B, 2 A, 2 B, 3 A, 3 B… coupé après un paquet A, après un paquet B,
    // ou au milieu d'un paquet.
    const paquets: [number, number][] = [[0, 1], [1, 1], [0, 2], [1, 2], [0, 3], [1, 3]];
    const coupe = unParmi(["apresA", "apresB", "milieu"] as const);
    let vus: number[];
    let suivant: number;
    if (coupe === "apresA") {
      vus = deplier(paquets.slice(0, 5));
      suivant = 1;
    } else if (coupe === "apresB") {
      vus = deplier(paquets.slice(0, 4));
      suivant = 0;
    } else {
      vus = [...deplier(paquets.slice(0, 4)), 0, 0];
      suivant = 0;
    }
    const choix: Record<string, CanvasFigure> = {};
    for (const j of [A, B, C]) choix[j.le] = seul(j.el);
    return auxDessins(
      `Regarde : ${A.un}, ${B.un}, deux ${A.des}, deux ${B.des}… Qu'est-ce qui vient après ?`,
      J[suivant].le,
      choix,
      `À chaque fois, il y en a un de plus : ${A.un}, ${B.un} ; deux ${A.des}, deux ${B.des} ; trois ${A.des}, trois ${B.des}. ${coupe === "apresA" ? `Les trois ${A.des} sont là : maintenant, il faut ${B.le}.` : coupe === "apresB" ? `Après deux ${B.des}, il faut trois ${A.des} : on commence par ${A.le}.` : `Il faut trois ${A.des}, et il n'y en a que deux : encore ${A.le}.`}`,
      rangee([...vus.map((k) => ({ ...J[k].el })), { forme: "carre", vide: true }]),
    );
  }
  if (niv === 2) {
    const sorte = unParmi(["les deux grandissent", "A grandit", "A part de deux"] as const);
    const paquets: [number, number][] =
      sorte === "les deux grandissent"
        ? [[0, 1], [1, 1], [0, 2], [1, 2], [0, 3], [1, 3]]
        : sorte === "A grandit"
          ? [[0, 1], [1, 1], [0, 2], [1, 1], [0, 3], [1, 1]]
          : [[0, 2], [1, 1], [0, 3], [1, 1], [0, 4], [1, 1]];
    const reponse = paquets[4][1] + 1;
    return auxNombres(
      `Les ${A.des} vont par paquets qui grandissent. Combien de ${A.des} dans le prochain paquet ?`,
      reponse,
      `Les paquets de ${A.des} : ${paquets.filter((q) => q[0] === 0).map((q) => q[1]).join(", puis ")}. Un de plus à chaque fois : le prochain paquet a ${reponse} ${A.des}.`,
      rangee([...deplier(paquets).map((k) => ({ ...J[k].el })), { forme: "carre", vide: true }]),
    );
  }
  // ★3 : des paquets qui RAPETISSENT, ou on demande les B.
  if (Math.random() < 0.5) {
    const depart = entre(4, 5);
    const paquets: [number, number][] = [[0, depart], [1, 1], [0, depart - 1], [1, 1], [0, depart - 2], [1, 1]];
    const reponse = depart - 3;
    return auxNombres(
      `Attention, ici les paquets de ${A.des} changent. Combien de ${A.des} dans le prochain paquet ?`,
      reponse,
      `Les paquets de ${A.des} : ${depart}, puis ${depart - 1}, puis ${depart - 2}. Un de MOINS à chaque fois : le prochain paquet a ${reponse === 1 ? `un seul ${MOTS_SIMPLE(A)}` : `${reponse} ${A.des}`}.`,
      rangee([...deplier(paquets).map((k) => ({ ...J[k].el })), { forme: "carre", vide: true }]),
    );
  }
  const paquets: [number, number][] = [[0, 1], [1, 1], [0, 2], [1, 2], [0, 3]];
  return auxNombres(
    `Regarde bien les ${B.des}. Combien de ${B.des} faudra-t-il dans le prochain paquet ?`,
    3,
    `${Maj(A.un)}, ${B.un} ; deux ${A.des}, deux ${B.des} ; trois ${A.des}… et donc trois ${B.des} : autant de ${B.des} que de ${A.des} juste avant.`,
    rangee([...deplier(paquets).map((k) => ({ ...J[k].el })), { forme: "carre", vide: true }]),
  );
}
/** « un carré » → « carré » (pour « un seul carré »). */
const MOTS_SIMPLE = (j: Jeton) => j.un.replace(/^une? /, "");

// ─── 5. La même règle avec d'autres objets ────────────────────────────────────

/** Trois familles d'objets, une par choix : leurs noms se distinguent à l'oreille. */
function familles(): Jeton[][] {
  const cs = melange(COULEURS);
  const formes = melange(["carre", "disque", "triangle"] as const).map((f, i) => formeJeton(f, cs[i], true));
  const fetes = melange(["etoile", "coeur", "rectangle"] as const).map((f, i) => formeJeton(f, cs[i + 3], true));
  // Les gestes : mains, pied, tambour (ici on regarde, on n'écoute pas).
  const gestes: Jeton[] = SONS.map((s) => ({ el: { forme: s.forme }, le: s.le, un: s.un, des: s.des }));
  return melange([formes, fetes, gestes]);
}

function nomFamille(base: Base, j: Jeton[]): string {
  const vus = [...new Set(base)].map((k) => `les ${j[k].des}`);
  return vus.length === 2 ? `${vus[0]} et ${vus[1]}` : `${vus.slice(0, -1).join(", ")} et ${vus[vus.length - 1]}`;
}

function memeRegle(niv: Niveau): Q {
  const base = unParmi(BASES[niv]);
  const cs = melange(COULEURS);
  const perles = cs.slice(0, 3).map(perle);
  // Les règles pièges : une autre forme de règle (jamais une simple rotation).
  const pieges = melange([...BASES[1], ...BASES[2], ...BASES[3]].filter((b) => canon(b) !== canon(base) && Math.abs(b.length - base.length) <= 1));
  const vues = new Set<string>([canon(base)]);
  const regles: Base[] = [base];
  for (const b of pieges) {
    if (regles.length >= 3) break;
    if (vues.has(canon(b))) continue;
    vues.add(canon(b));
    regles.push(b);
  }
  const L = niv === 3 ? 8 : 6;
  const fams = familles();
  const choix: Record<string, CanvasFigure> = {};
  const noms: string[] = [];
  regles.forEach((b, i) => {
    const nom = nomFamille(b, fams[i]);
    noms.push(nom);
    choix[nom] = rangee(serie(b, L).map((k) => ({ ...fams[i][k].el })), { case: 34 });
  });
  return auxDessins(
    "Regarde le collier. Touche la rangée qui a la même règle, avec d'autres objets.",
    noms[0],
    choix,
    `Le collier : ${regle(base, perles)} ; et on recommence. Avec ${noms[0]} : ${regle(base, fams[0])} ; et on recommence. Les objets changent, la règle reste la même.`,
    motif(serie(base, Math.max(L, base.length * 2)).map((k) => ({ ...perles[k].el }))),
  );
}

// ─── 6. Le motif qu'on entend ─────────────────────────────────────────────────
// La voix dit les sons (« clap, clap, boum »), l'enfant touche le dessin.

const dire = (s: number[], sons: readonly Son[], base: number) =>
  s.map((k, i) => `${sons[k].bruit}${(i + 1) % base === 0 && i + 1 < s.length ? " ;" : ","}`).join(" ").replace(/,$/, "");

function sonore(niv: Niveau): Q {
  const sons = melange(SONS);
  const legende = (k: number[]) => [...new Set(k)].map((i) => `${Maj(sons[i].bruit)} : ${sons[i].geste}`).join(". ");
  if (niv === 3) {
    const base = unParmi([[0, 1, 2], [0, 0, 1, 2], [0, 1, 1, 2], [0, 1, 2, 2]] as Base[]);
    const n = base.length * 2 + entre(0, base.length - 1);
    const s = serie(base, n);
    const suivant = sons[base[n % base.length]];
    const choix: Record<string, CanvasFigure> = {};
    for (const son of sons) choix[son.le] = seul({ forme: son.forme });
    return auxDessins(
      `Écoute bien : ${dire(s, sons, base.length)}… Quel son vient après ? Touche son dessin.`,
      suivant.le,
      choix,
      `On entend ${base.map((k) => sons[k].bruit).join(", ")} ; et on recommence. Après ${sons[s[n - 1]].bruit}, c'est ${suivant.bruit} : ${suivant.geste}.`,
    );
  }
  // ★1, ★2 : quelle rangée de dessins va avec ce qu'on entend ?
  const base = unParmi(niv === 1 ? ([[0, 1]] as Base[]) : ([[0, 0, 1], [0, 1, 1]] as Base[]));
  const L = 6;
  const autres: Base[] = niv === 1 ? [[0, 0, 1], [0, 1, 1]] : [base[1] === 0 ? [0, 1, 1] : [0, 0, 1], [0, 1]];
  const cadres = melange(COULEURS).slice(0, 3);
  const choix: Record<string, CanvasFigure> = {};
  const noms = cadres.map((c) => `le cadre ${c.m}`);
  [base, ...autres].forEach((b, i) => {
    choix[noms[i]] = rangee(serie(b, L).map((k) => ({ forme: sons[k].forme })), { case: 40, cadre: cadres[i].hex, description: "des sons dessinés" });
  });
  return auxDessins(
    `Écoute bien : ${dire(serie(base, L), sons, base.length)}. Touche les dessins qui vont avec.`,
    noms[0],
    choix,
    `${legende(base)}. On entend ${base.map((k) => sons[k].bruit).join(", ")}, et on recommence : c'est ${noms[0]}.`,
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
    notionId: NOTION_DE[microId] ?? "motifs",
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["gs", NOTION_DE[microId] ?? "motifs", "canvas", "template"],
    generate: () => famille(difficulty),
  };
}

function troisEtoiles(microId: string, hints: [string, string, string], famille: (niv: Niveau) => Q): TutorBankItemV4[] {
  return [gab(microId, 1, hints[0], famille), gab(microId, 2, hints[1], famille), gab(microId, 3, hints[2], famille)];
}

export const motifsGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_motif_continuer", ["Dis les couleurs tout haut : rouge, bleu, rouge, bleu…", "Cherche ce qui revient à chaque fois.", "Regarde la forme ET la couleur."], continuer),
  ...troisEtoiles("gs_motif_cache", ["Dis le collier tout haut, et arrête-toi au gobelet.", "Cherche ce qui revient, puis regarde sous le gobelet.", "Regarde la forme ET la couleur."], cache),
  ...troisEtoiles("gs_motif_intrus", ["Une perle n'est pas de la bonne couleur.", "Dis le collier tout haut : où ça ne va plus ?", "Regarde la forme ET la couleur de chacune."], intrus),
  ...troisEtoiles("gs_motif_evolutif", ["À chaque fois, il y en a un de plus.", "Compte chaque paquet.", "Compte chaque paquet : il grandit ou il rapetisse ?"], evolutif),
  ...troisEtoiles("gs_motif_meme_regle", ["Dis la règle du collier, puis celle de chaque rangée.", "Combien de fois revient chaque objet ?", "Dis la règle tout haut avec tes mots."], memeRegle),
  ...troisEtoiles("gs_motif_sonore", ["Tape les sons avec tes mains en même temps.", "Compte combien de fois revient chaque son.", "Répète les sons tout bas, puis continue."], sonore),
];
