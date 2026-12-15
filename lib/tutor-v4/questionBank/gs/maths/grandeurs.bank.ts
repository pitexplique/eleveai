// lib/tutor-v4/questionBank/gs/maths/grandeurs.bank.ts
//
// ⭐ 15/12/2026 — Grande section, notion « Longueurs et masses » (`grandeurs`).
// Frédéric : « lance tout le coach de GS ». Plan : manim/PLAN-grande-section.md
// (§1, §3 G, §4). Règles communes : en tête de quantite.bank.ts.
//
// PÉRIMÈTRE BO (n° 41 du 31/10/2024, « Explorer des grandeurs », « à partir de
// 5 ans ») :
//   — LONGUEUR : comparer directement, en mettant au MÊME DÉPART (à ★3, des
//     bandes décalées : le bout qui dépasse ne dit pas la plus longue) ; avec
//     une BANDE TÉMOIN quand on ne peut pas rapprocher les objets ; ranger 5
//     objets AU PLUS (l'escalier) ;
//   — MASSE : la balance de type Roberval penche du côté le plus LOURD et reste
//     droite pour deux masses égales ; ranger 3 objets ; ⭐ « gros ne veut pas
//     dire lourd » (le gros sac de coton, le petit sac de sable) ;
//   — vocabulaire dit : plus long, plus court, plus lourd, plus léger, de même
//     masse ; ⛔ aucune mesure, aucun nombre (ni centimètres ni grammes).
// ⭐ L'enfant répond en touchant un DESSIN (`choixDessins`) : l'objet de sa
// couleur, l'objet à peser, ou une balance.

import type { CanvasFigure } from "@/lib/tutor-v4/types";
import type { GsBalance, GsBande, GsGrandeursCanvasData, GsPoids, GsPoidsId } from "@/lib/canvas/gs-problemes-types";
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { auxDessins, couleursDifferentes, entre, maj, melange, troisEtoiles, unParmi, type Couleur, type Niveau, type Q } from "./outils-problemes";

// ─── Les longueurs ────────────────────────────────────────────────────────────

type ObjetLong = { objet: NonNullable<GsGrandeursCanvasData["objet"]>; nom: string; pluriel: string };
const OBJETS_LONGS: readonly ObjetLong[] = [
  { objet: "ruban", nom: "ruban", pluriel: "rubans" },
  { objet: "crayon", nom: "crayon", pluriel: "crayons" },
  { objet: "serpent", nom: "serpent", pluriel: "serpents" },
];

const nomLong = (o: ObjetLong, c: Couleur) => `le ${o.nom} ${c.m}`;
const pastille = (o: ObjetLong, c: Couleur): GsGrandeursCanvasData => ({ kind: "gs_grandeurs", objet: o.objet, pastille: { couleur: c.hex }, description: nomLong(o, c) });

/** Des longueurs entières distinctes entre `min` et `max`, deux à deux écartées d'au moins `ecart`. */
function longueurs(n: number, min: number, max: number, ecart: number): number[] {
  for (let essai = 0; essai < 200; essai++) {
    const l = melange(Array.from({ length: max - min + 1 }, (_, k) => k + min)).slice(0, n);
    const tries = [...l].sort((a, b) => a - b);
    if (tries.every((v, i) => i === 0 || v - tries[i - 1] >= ecart)) return l;
  }
  throw new Error("longueurs : aucun tirage");
}

// ─── 1. Le plus long (comparer, même départ) ──────────────────────────────────

function longueurComparer(niv: Niveau): Q {
  const o = unParmi(OBJETS_LONGS);
  const n = niv === 1 ? 2 : 3;
  const couleurs = couleursDifferentes(n);
  const ls = niv === 1 ? longueurs(2, 3, 11, 3) : niv === 2 ? longueurs(3, 3, 10, 1) : longueurs(3, 5, 9, 1);
  const demandeLong = niv !== 2 || Math.random() < 0.5;
  const cible = demandeLong ? Math.max(...ls) : Math.min(...ls);
  const iCible = ls.indexOf(cible);
  let departs = ls.map(() => 0);
  if (niv === 3) {
    // ★3 : les départs sont décalés, et le bout le plus à droite N'EST PAS
    // celui du plus long (le piège du BO).
    for (let essai = 0; essai < 500; essai++) {
      const d = ls.map(() => entre(0, 4));
      const fins = ls.map((l, i) => l + d[i]);
      if (Math.max(...fins) > fins[iCible]) {
        departs = d;
        break;
      }
    }
  }
  const bandes: GsBande[] = ls.map((l, i) => ({ couleur: couleurs[i].hex, longueur: l, ...(departs[i] ? { depart: departs[i] } : {}) }));
  const choix: Record<string, CanvasFigure> = {};
  couleurs.forEach((c) => (choix[nomLong(o, c)] = pastille(o, c)));
  const bonne = nomLong(o, couleurs[iCible]);
  const mot = demandeLong ? "le plus long" : "le plus court";
  return auxDessins(
    niv === 3
      ? `Regarde bien où commence chaque ${o.nom}. Touche ${mot}.`
      : `Les ${o.pluriel} partent tous du même trait. Touche ${mot}.`,
    bonne,
    choix,
    niv === 3
      ? `Les ${o.pluriel} ne partent pas du même endroit : le bout qui dépasse le plus ne suffit pas. Il faut les mettre au même départ. Alors on voit que ${bonne} est ${mot}.`
      : `Ils partent tous du même trait : on regarde où ils s'arrêtent. ${maj(bonne)} ${demandeLong ? "dépasse les autres" : "s'arrête avant les autres"} : c'est ${mot}.`,
    { kind: "gs_grandeurs", objet: o.objet, panneaux: [{ bandes }], description: `des ${o.pluriel} de couleurs différentes` },
  );
}

// ─── 2. L'escalier (ranger 5 au plus) ─────────────────────────────────────────

function longueurRanger(niv: Niveau): Q {
  const o = OBJETS_LONGS[0]; // les rubans : l'escalier se construit en classe avec des bandes
  const marches = niv === 1 ? 3 : niv === 2 ? 4 : 5;
  const pas = niv === 1 ? 3 : 2;
  const debut = niv === 1 ? entre(2, 3) : niv === 2 ? entre(2, 4) : entre(2, 3);
  const escalier = Array.from({ length: marches }, (_, k) => debut + k * pas);
  const trou = entre(0, marches - 1);
  const juste = escalier[trou];
  const bas = trou > 0 ? escalier[trou - 1] : 0;
  const haut = trou < marches - 1 ? escalier[trou + 1] : 13;
  // Les pièges : hors de l'intervalle ]bas ; haut[, donc ils ne vont pas dans le trou.
  const horsTrou = melange(Array.from({ length: 12 }, (_, k) => k + 1).filter((l) => (l < bas || l > haut) && l >= 2))
    .sort((a, b) => Math.abs(a - juste) - Math.abs(b - juste));
  const nbPieges = niv === 1 ? 1 : 2;
  const pieges: number[] = [];
  for (const l of horsTrou) {
    if (pieges.length >= nbPieges) break;
    if (!pieges.includes(l)) pieges.push(l);
  }
  const candidats = melange([juste, ...pieges]);
  const couleurs = couleursDifferentes(candidats.length);
  const choix: Record<string, CanvasFigure> = {};
  candidats.forEach((_, i) => (choix[nomLong(o, couleurs[i])] = pastille(o, couleurs[i])));
  const bonne = nomLong(o, couleurs[candidats.indexOf(juste)]);
  const gris = "#94a3b8";
  const panneaux = [
    { nom: "l'escalier", bandes: escalier.map((l, k): GsBande => (k === trou ? { couleur: gris, longueur: l, vide: true } : { couleur: gris, longueur: l })) },
    {
      nom: "les rubans",
      bandes: candidats.map((l, i): GsBande => ({ couleur: couleurs[i].hex, longueur: l, ...(niv === 3 ? { depart: entre(0, 2) } : {}) })),
    },
  ];
  const ou =
    trou === 0
      ? "plus court que celui d'en dessous"
      : trou === marches - 1
        ? "plus long que celui du dessus"
        : "plus long que celui du dessus, et plus court que celui d'en dessous";
  return auxDessins(
    `Voici un escalier de rubans, du plus court au plus long. Il manque un ruban à la place du point d'interrogation. Touche le ruban qui va dans le trou.`,
    bonne,
    choix,
    `Dans l'escalier, chaque ruban est un peu plus long que celui du dessus. Le ruban du trou doit être ${ou} : c'est ${bonne}.`,
    { kind: "gs_grandeurs", objet: "ruban", panneaux, description: "un escalier de rubans avec un trou, et des rubans à essayer" },
  );
}

// ─── 3. La bande témoin ───────────────────────────────────────────────────────

const LIEUX = ["dans la cour", "dans le jardin", "au parc", "devant l'école", "sous l'arbre"];

function longueurTemoin(niv: Niveau): Q {
  const t = entre(5, 8);
  const n = niv === 2 ? 3 : 2;
  const couleurs = couleursDifferentes(n);
  const lieux = melange(LIEUX).slice(0, n);
  const demandeLong = niv === 1 || Math.random() < 0.5;
  let ls: number[];
  let iBonne: number;
  if (niv === 1) {
    ls = melange([t + entre(2, 3), t - entre(2, 3)]);
    iBonne = ls.indexOf(Math.max(...ls));
  } else if (niv === 2) {
    // Un seul banc d'un côté de la bande, les deux autres de l'autre côté.
    const seul = demandeLong ? t + entre(1, 2) : t - entre(1, 2);
    const autres = demandeLong ? melange([t - 1, t - 2, t - 3]).slice(0, 2) : melange([t + 1, t + 2, t + 3]).slice(0, 2);
    ls = melange([seul, ...autres]);
    iBonne = ls.indexOf(seul);
  } else {
    // ★3 : un banc a JUSTE la longueur de la bande, l'autre la dépasse d'un rien (ou est un rien plus court).
    const autre = Math.random() < 0.5 ? t + 1 : t - 1;
    ls = melange([t, autre]);
    iBonne = demandeLong ? ls.indexOf(Math.max(...ls)) : ls.indexOf(Math.min(...ls));
  }
  const banc = (c: Couleur) => `le banc ${c.m}`;
  const choix: Record<string, CanvasFigure> = {};
  couleurs.forEach((c) => (choix[banc(c)] = { kind: "gs_grandeurs", objet: "banc", pastille: { couleur: c.hex }, description: banc(c) }));
  const bonne = banc(couleurs[iBonne]);
  const mot = demandeLong ? "le plus long" : "le plus court";
  // Chaque banc est à sa place, loin des autres : ils ne partent pas du même
  // endroit d'un panneau à l'autre (on ne compare pas d'un coup d'œil). Dans
  // chaque panneau, la bande de papier part du bout du banc.
  const decalages = melange([0, 1, 2, 3]).slice(0, ls.length);
  const panneaux = ls.map((l, i) => ({
    nom: `${banc(couleurs[i])}, ${lieux[i]}`,
    bandes: [
      { couleur: couleurs[i].hex, longueur: l, depart: decalages[i] },
      { couleur: "#ffffff", longueur: t, temoin: true, depart: decalages[i] },
    ] as GsBande[],
  }));
  const pourChaque = ls
    .map((l, i) => `${banc(couleurs[i])} ${l > t ? "dépasse la bande" : l < t ? "est plus court que la bande" : "est juste aussi long que la bande"}`)
    .join(" ; ");
  return auxDessins(
    `Les bancs sont loin l'un de l'autre : on ne peut pas les mettre côte à côte. Alors on pose la même bande de papier contre chaque banc. Quel banc est ${mot} ?`,
    bonne,
    choix,
    `La bande de papier ne change pas de longueur : elle sert à comparer. ${maj(pourChaque)}. Donc ${bonne} est ${mot}.`,
    { kind: "gs_grandeurs", objet: "banc", panneaux, description: "des bancs dans des lieux différents, et la même bande de papier contre chacun" },
  );
}

// ─── Les masses ───────────────────────────────────────────────────────────────

type ObjetPesant = { id: GsPoidsId; nom: string; lourdeur: number; taille: number; feminin: boolean };
const PESANTS: Record<Exclude<GsPoidsId, "paquet">, ObjetPesant> = {
  plume: { id: "plume", nom: "la plume", lourdeur: 1, taille: 0.8, feminin: true },
  ballon: { id: "ballon", nom: "le ballon", lourdeur: 1, taille: 1.35, feminin: false },
  cerise: { id: "cerise", nom: "les cerises", lourdeur: 2, taille: 0.7, feminin: true },
  fraise: { id: "fraise", nom: "la fraise", lourdeur: 2, taille: 0.6, feminin: true },
  nounours: { id: "nounours", nom: "le nounours", lourdeur: 3, taille: 1.3, feminin: false },
  sac_coton: { id: "sac_coton", nom: "le sac de coton", lourdeur: 3, taille: 1.5, feminin: false },
  pomme: { id: "pomme", nom: "la pomme", lourdeur: 4, taille: 0.8, feminin: true },
  orange: { id: "orange", nom: "l'orange", lourdeur: 4, taille: 0.85, feminin: true },
  livre: { id: "livre", nom: "le livre", lourdeur: 6, taille: 1, feminin: false },
  caillou: { id: "caillou", nom: "le caillou", lourdeur: 6, taille: 0.7, feminin: false },
  ananas: { id: "ananas", nom: "l'ananas", lourdeur: 7, taille: 1.1, feminin: false },
  sac_sable: { id: "sac_sable", nom: "le sac de sable", lourdeur: 8, taille: 0.8, feminin: false },
  brique: { id: "brique", nom: "la brique", lourdeur: 8, taille: 0.9, feminin: true },
  citrouille: { id: "citrouille", nom: "la citrouille", lourdeur: 9, taille: 1.45, feminin: true },
  pasteque: { id: "pasteque", nom: "la pastèque", lourdeur: 10, taille: 1.5, feminin: true },
};
const TOUS = Object.values(PESANTS);
/** « gros mais léger » et « petit mais lourd » : le piège du BO. */
const GROS_LEGERS = [PESANTS.ballon, PESANTS.sac_coton, PESANTS.nounours];
const PETITS_LOURDS = [PESANTS.caillou, PESANTS.sac_sable, PESANTS.brique];

/** « du caillou », « de la brique », « de l'orange », « des cerises ». */
function duCote(nomO: string): string {
  if (nomO.startsWith("le ")) return `du ${nomO.slice(3)}`;
  if (nomO.startsWith("les ")) return `des ${nomO.slice(4)}`;
  return `de ${nomO}`;
}
const poids = (o: ObjetPesant): GsPoids => ({ objet: o.id, taille: o.taille });
const seul = (o: ObjetPesant): GsGrandeursCanvasData => ({ kind: "gs_grandeurs", poids: [poids(o)], description: o.nom });
/** « est plus lourd », « est plus lourde », « sont plus lourdes ». */
function estPlus(o: ObjetPesant, lourd: boolean): string {
  const pluriel = o.nom.startsWith("les ");
  const adj = lourd ? (o.feminin ? "lourde" : "lourd") : o.feminin ? "légère" : "léger";
  return `${pluriel ? "sont" : "est"} plus ${adj}${pluriel ? "s" : ""}`;
}

/** Une balance avec `a` et `b`, placés au hasard à gauche ou à droite. */
function peser(a: GsPoids, la: number, b: GsPoids, lb: number): { balance: GsBalance; aGauche: boolean } {
  const aGauche = Math.random() < 0.5;
  const [g, d, lg, ld] = aGauche ? [a, b, la, lb] : [b, a, lb, la];
  return { balance: { gauche: [g], droite: [d], penche: lg > ld ? "gauche" : lg < ld ? "droite" : "egal" }, aGauche };
}

// ─── 4. La balance ────────────────────────────────────────────────────────────

function masseBalance(niv: Niveau): Q {
  if (niv === 2) {
    // Deux paquets pareils, de deux couleurs : seule la balance dit lequel est lourd.
    const [c1, c2] = couleursDifferentes(2);
    const lourd = Math.random() < 0.5 ? c1 : c2;
    const leger = lourd === c1 ? c2 : c1;
    const demandeLourd = Math.random() < 0.5;
    const p = (c: Couleur): GsPoids => ({ objet: "paquet", couleur: c.hex });
    const { balance } = peser(p(lourd), 2, p(leger), 1);
    const nomP = (c: Couleur) => `le paquet ${c.m}`;
    const bonne = nomP(demandeLourd ? lourd : leger);
    return auxDessins(
      `Les deux paquets ont la même taille. Regarde la balance. Touche le paquet le plus ${demandeLourd ? "lourd" : "léger"}.`,
      bonne,
      {
        [nomP(c1)]: { kind: "gs_grandeurs", poids: [p(c1)], description: nomP(c1) },
        [nomP(c2)]: { kind: "gs_grandeurs", poids: [p(c2)], description: nomP(c2) },
      },
      `La balance descend du côté le plus lourd, et monte du côté le plus léger. Elle descend du côté du ${nomP(lourd).slice(3)} : ${nomP(lourd)} est le plus lourd, ${nomP(leger)} est le plus léger.`,
      { kind: "gs_grandeurs", balances: [balance], description: "une balance qui penche, avec deux paquets" },
    );
  }
  let a: ObjetPesant;
  let b: ObjetPesant;
  if (niv === 1) {
    // ★1 : le plus lourd est aussi le plus gros (la pastèque et la cerise).
    do {
      [a, b] = melange(TOUS).slice(0, 2);
    } while (Math.abs(a.lourdeur - b.lourdeur) < 4 || (a.lourdeur > b.lourdeur) !== (a.taille > b.taille));
  } else {
    // ★3 : le gros est le plus léger (« gros ne veut pas dire lourd »).
    a = unParmi(GROS_LEGERS);
    b = unParmi(PETITS_LOURDS);
  }
  const lourd = a.lourdeur > b.lourdeur ? a : b;
  const leger = lourd === a ? b : a;
  const demandeLourd = niv === 1 || Math.random() < 0.5;
  const { balance } = peser(poids(a), a.lourdeur, poids(b), b.lourdeur);
  const bonne = (demandeLourd ? lourd : leger).nom;
  return auxDessins(
    `La balance penche d'un côté. Qu'est-ce qui est le plus ${demandeLourd ? "lourd" : "léger"} ?`,
    bonne,
    { [a.nom]: seul(a), [b.nom]: seul(b) },
    niv === 3
      ? `Attention : gros ne veut pas dire lourd ! La balance descend du côté le plus lourd : du côté ${duCote(lourd.nom)}. ${maj(lourd.nom)} ${estPlus(lourd, true)}, même s'il est petit ; ${leger.nom} ${estPlus(leger, false)}.`.replace(
          "même s'il est petit",
          lourd.feminin ? "même si elle est petite" : "même s'il est petit",
        )
      : `La balance descend du côté le plus lourd : du côté ${duCote(lourd.nom)}. ${maj(lourd.nom)} ${estPlus(lourd, true)} que ${leger.nom}.`,
    { kind: "gs_grandeurs", balances: [balance], description: `une balance qui penche, avec ${a.nom} et ${b.nom}` },
  );
}

// ─── 5. Du plus léger au plus lourd (3 objets, deux pesées) ───────────────────

function masseRanger(niv: Niveau): Q {
  const [cLourd, cMilieu, cLeger] = couleursDifferentes(3);
  // ★3 : les tailles trompent (le plus lourd est le plus petit).
  const tailles = niv === 3 ? [0.75, 1, 1.3] : [1, 1, 1];
  const p = (c: Couleur, i: number): GsPoids => ({ objet: "paquet", couleur: c.hex, taille: tailles[i] });
  const lourdP = p(cLourd, 0);
  const milieuP = p(cMilieu, 1);
  const legerP = p(cLeger, 2);
  const nomP = (c: Couleur) => `le paquet ${c.m}`;
  const pesees =
    niv === 1
      ? [peser(lourdP, 3, milieuP, 2), peser(lourdP, 3, legerP, 1)]
      : [peser(lourdP, 3, milieuP, 2), peser(milieuP, 2, legerP, 1)];
  const ordre = melange([0, 1]);
  const balances = ordre.map((i) => pesees[i].balance);
  const demande: "lourd" | "leger" | "milieu" = niv < 3 ? "lourd" : unParmi(["leger", "milieu"] as const);
  const cible = demande === "lourd" ? cLourd : demande === "leger" ? cLeger : cMilieu;
  const choix: Record<string, CanvasFigure> = {};
  [[cLourd, 0], [cMilieu, 1], [cLeger, 2]].forEach(([c, i]) => {
    const coul = c as Couleur;
    choix[nomP(coul)] = { kind: "gs_grandeurs", poids: [p(coul, i as number)], description: nomP(coul) };
  });
  const question =
    demande === "lourd"
      ? "Regarde les deux balances. Quel paquet est le plus lourd des trois ?"
      : demande === "leger"
        ? "Regarde les deux balances. Quel paquet est le plus léger des trois ?"
        : "Range les trois paquets du plus léger au plus lourd, dans ta tête. Touche celui du milieu.";
  const phrases =
    niv === 1
      ? `${maj(nomP(cLourd))} fait descendre les deux balances : il est plus lourd que ${nomP(cMilieu)}, et plus lourd que ${nomP(cLeger)}.`
      : `Sur une balance, ${nomP(cLourd)} est plus lourd que ${nomP(cMilieu)}. Sur l'autre, ${nomP(cMilieu)} est plus lourd que ${nomP(cLeger)}. Du plus léger au plus lourd : ${nomP(cLeger)}, ${nomP(cMilieu)}, ${nomP(cLourd)}.`;
  return auxDessins(
    question,
    nomP(cible),
    choix,
    `${phrases} ${niv === 3 ? "Attention : le plus gros n'est pas le plus lourd ! " : ""}La réponse : ${nomP(cible)}.`,
    { kind: "gs_grandeurs", balances, description: "deux balances et trois paquets de couleurs" },
  );
}

// ─── 6. Même masse (la balance reste droite) ──────────────────────────────────

const FRUITS: readonly { id: GsPoidsId; pluriel: string }[] = [
  { id: "pomme", pluriel: "pommes" },
  { id: "orange", pluriel: "oranges" },
  { id: "fraise", pluriel: "fraises" },
  { id: "livre", pluriel: "livres" },
];

const PAIRES_EGALES: readonly [ObjetPesant, ObjetPesant][] = [
  [PESANTS.sac_coton, PESANTS.sac_sable],
  [PESANTS.nounours, PESANTS.livre],
  [PESANTS.citrouille, PESANTS.brique],
];

function massePareil(niv: Niveau): Q {
  if (niv === 1) {
    // Trois balances : la droite porte autant de fruits pareils de chaque côté.
    const fruits = melange(FRUITS).slice(0, 3);
    const iBonne = entre(0, 2);
    const choix: Record<string, CanvasFigure> = {};
    let bonne = "";
    fruits.forEach((f, i) => {
      const k = entre(1, 2);
      const un: GsPoids = { objet: f.id, taille: 0.65 };
      const g = Array.from({ length: k }, () => un);
      const d = Array.from({ length: i === iBonne ? k : k + 1 }, () => un);
      const aGauche = Math.random() < 0.5;
      const balance: GsBalance = aGauche ? { gauche: g, droite: d, penche: i === iBonne ? "egal" : "droite" } : { gauche: d, droite: g, penche: i === iBonne ? "egal" : "gauche" };
      const nomB = `la balance des ${f.pluriel}`;
      choix[nomB] = { kind: "gs_grandeurs", balances: [balance], description: nomB };
      if (i === iBonne) bonne = nomB;
    });
    return auxDessins(
      "Touche la balance où les deux côtés ont la même masse.",
      bonne,
      choix,
      `Quand les deux côtés ont la même masse, la balance ne penche pas : elle reste droite. C'est ${bonne} : il y a autant de fruits pareils de chaque côté.`.replace(
        "autant de fruits pareils",
        bonne.endsWith("livres") ? "autant de livres pareils" : "autant de fruits pareils",
      ),
    );
  }
  const [gros, petit] = unParmi(PAIRES_EGALES);
  if (niv === 2) {
    // Une fois sur deux la balance reste droite ; sinon le PETIT fait pencher
    // (« gros ne veut pas dire lourd ») : la réponse « même masse » n'est pas
    // toujours la bonne.
    const egal = gros === PESANTS.citrouille || Math.random() < 0.5;
    const lourdPetit = egal ? petit : unParmi(PETITS_LOURDS.filter((o) => o !== petit && o.lourdeur > gros.lourdeur));
    const lp = egal ? 1 : 2;
    const { balance } = peser(poids(gros), 1, poids(lourdPetit), lp);
    const pareil = "ils ont la même masse";
    const bonne = egal ? pareil : lourdPetit.nom;
    return auxDessins(
      `Regarde la balance. Qu'est-ce qui est le plus lourd : ${gros.nom} ou ${lourdPetit.nom} ?`,
      bonne,
      {
        [gros.nom]: seul(gros),
        [lourdPetit.nom]: seul(lourdPetit),
        [pareil]: { kind: "gs_grandeurs", balances: [{ gauche: [poids(gros)], droite: [poids(lourdPetit)], penche: "egal" }], description: pareil },
      },
      egal
        ? `La balance reste droite : aucun n'est plus lourd, ils ont la même masse. ${maj(gros.nom)} est plus gros, mais pas plus lourd : gros ne veut pas dire lourd.`
        : `La balance penche du côté ${duCote(lourdPetit.nom)} : ${lourdPetit.nom} ${estPlus(lourdPetit, true)}, même ${lourdPetit.feminin ? "si elle est petite" : "s'il est petit"}. Gros ne veut pas dire lourd.`,
      { kind: "gs_grandeurs", balances: [balance], description: `une balance, avec ${gros.nom} et ${lourdPetit.nom}` },
    );
  }
  // ★3 : deux pesées. Lequel a la même masse que le petit objet ?
  let autre: ObjetPesant;
  do {
    autre = unParmi(TOUS);
  } while (autre === gros || autre === petit || Math.abs(autre.lourdeur - petit.lourdeur) < 2 || autre.nom.startsWith("les "));
  // La masse « vraie » de la paire égale : celle du petit.
  const m = petit.lourdeur;
  const balances = melange([peser(poids(petit), m, poids(gros), m).balance, peser(poids(petit), m, poids(autre), autre.lourdeur).balance]);
  const bonne = gros.nom;
  return auxDessins(
    `Regarde les deux balances. Qu'est-ce qui a la même masse que ${petit.nom} ?`,
    bonne,
    { [gros.nom]: seul(gros), [autre.nom]: seul(autre) },
    `Avec ${gros.nom}, la balance reste droite : ${gros.nom} et ${petit.nom} ont la même masse, même si l'un est bien plus gros. Avec ${autre.nom}, la balance penche : ce n'est pas la même masse.`,
    { kind: "gs_grandeurs", balances, description: `deux balances avec ${petit.nom}` },
  );
}

// ─── Les gabarits ─────────────────────────────────────────────────────────────

export const grandeursGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_longueur_comparer", ["Ils partent du même trait : regarde où ils s'arrêtent.", "Regarde où chacun s'arrête.", "Attention : ils ne partent pas du même endroit !"], longueurComparer),
  ...troisEtoiles("gs_longueur_ranger", ["Chaque marche est un peu plus longue que celle du dessus.", "Compare avec la marche du dessus et celle du dessous.", "Compare avec la marche du dessus et celle du dessous."], longueurRanger),
  ...troisEtoiles("gs_longueur_temoin", ["Regarde si le banc dépasse la bande de papier.", "Un seul banc n'est pas comme les autres face à la bande.", "Juste aussi long que la bande : c'est la même longueur."], longueurTemoin),
  ...troisEtoiles("gs_masse_balance", ["La balance descend du côté le plus lourd.", "Le côté lourd descend, le côté léger monte.", "Gros ne veut pas dire lourd : regarde la balance !"], masseBalance),
  ...troisEtoiles("gs_masse_ranger", ["Lequel fait descendre les deux balances ?", "Regarde chaque balance, l'une après l'autre.", "Range dans ta tête : le plus léger, celui du milieu, le plus lourd."], masseRanger),
  ...troisEtoiles("gs_masse_pareil", ["Même masse : la balance reste droite.", "La balance reste droite : que veut dire ce dessin ?", "Cherche la balance qui reste droite."], massePareil),
];
