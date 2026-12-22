// lib/tutor-v4/questionBank/ps/maths/ps.bank.ts
//
// ⭐ 16/12/2026 — PETITE SECTION (3 ans). BO, colonne « à aborder avant 4 ans » :
// les quantités jusqu'à TROIS, parfois quatre ; pas de rang, pas de masse ; des
// puzzles de quatre pièces au plus ; un escalier de trois.
// ⭐ DEUX DESSINS, jamais plus, et JAMAIS un chiffre pour répondre : à trois ans
// on ne les lit pas. Phrases courtes. ★1 : un et deux ; ★2 : jusqu'à trois ;
// ★3 : parfois quatre. ⚠️ Comparer sans compter : au moins le double (BO).
// `ps_motif_memoire` n'a pas de banque : le coach ne sait pas encore cacher un
// dessin après l'avoir montré. La micro reste donc invisible (actives.ts).

import type { GsFormeElement, GsFormeId } from "@/lib/canvas/gs-formes";
import type { GsChose } from "@/lib/canvas/gs-problemes-types";
import { NOM_OBJET, type GsDirection, type GsObjetId as ObjetEspace } from "@/lib/canvas/gs-reperes";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/ps/microSkills";
import { animauxCanvas } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";
import type { CanvasFigure, TutorBankItemV4 } from "@/lib/tutor-v4/types";
import {
  auxDessins, auxNombres, BESOINS, cartes, contenants, COULEURS, couleursDifferentes, de, des, EN_LETTRES, enCartes, entre, fabrique, feminin,
  GOURMANDISES, gs, JOUETS, le, maj, melange, moment, nom, reduire, scene, tas, un, unParmi, val, type Niveau, type Q, type QuestionMoment,
} from "../../maternelle/outils";

import { couleurReconnaitre, couleurTrier, pleinVide } from "../../maternelle/couleurs-contenances-solides";

const f = fabrique("ps", microSkills);

/** ★1 : un ou deux ; ★2 : deux ou trois ; ★3 : deux à quatre. */
const tirer = (niv: Niveau) => (niv === 1 ? entre(1, 2) : niv === 2 ? entre(2, 3) : entre(2, 4));
const haut = (niv: Niveau) => niv + 1;
/** Le plus grand nombre montré sur les choix. */
const vu = (niv: Niveau) => Math.max(3, haut(niv));
const deux = (q: Q) => reduire(q, 2);
const combien = (niv: Niveau, q: Q) => enCartes(q, 2, vu(niv));
/** « une pomme », « deux pommes ». */
const choses = (n: number, c: GsChose) => (n === 1 ? un(c) : `${EN_LETTRES[n]} ${des(c)}`);
const OBJETS = [...GOURMANDISES, ...JOUETS];

// ─── Un, deux, trois ──────────────────────────────────────────────────────────

function voir(niv: Niveau): Q {
  const n = tirer(niv);
  const c = unParmi(OBJETS);
  const { choix, bonne } = contenants(c, n, 2, vu(niv));
  return auxDessins(`Où y a-t-il ${n === 1 ? (feminin(c) ? "une seule " : "un seul ") + nom(c) : choses(n, c)} ?`, bonne, choix, `Dans ${bonne}, il y a ${choses(n, c)}.`);
}

function donner(niv: Niveau): Q {
  const b = unParmi(BESOINS.filter((x) => x.o !== "chapeau"));
  const n = tirer(niv);
  const { choix, bonne } = contenants(b.o, n, 2, vu(niv));
  return auxDessins(
    `${maj(le(b.p))} veut ${choses(n, b.o)}. Que lui donnes-tu ?`, bonne, choix,
    `Dans ${bonne}, il y a ${choses(n, b.o)}. C'est juste ce qu'il faut.`,
    scene([tas(b.p, 1)], { taille: 130, description: un(b.p) }),
  );
}

/** Les phrases de GS sont trop longues à trois ans : on garde le dessin, on redit court. */
const dire = (q: Q, text: string, explanation: string): Q => ({ ...q, text, explanation });
const reponse = (q: Q) => String(q.expected?.[0]);
/** « Un, deux, trois. » */
const compte = (n: number) => `${maj(["un", "deux", "trois", "quatre"].slice(0, n).join(", "))}.`;

function compter(niv: Niveau): Q {
  const q = gs("gs_quantite_denombrer_1", (x) => val(x) <= haut(niv));
  return combien(niv, dire(q, `${q.text}`.replace(/^Regarde bien\. /, ""), `On les touche un par un. ${compte(val(q))} Il y en a ${EN_LETTRES[val(q)]}.`));
}

function encoreUn(niv: Niveau): Q {
  const c = unParmi(OBJETS);
  const a = niv === 1 ? 1 : niv === 2 ? entre(1, 2) : entre(2, 3);
  const g = feminin(c) ? "une" : "un";
  return combien(niv, auxNombres(
    `Voici ${choses(a, c)}. Et encore ${g} ! Ça fait combien ?`, a + 1,
    `${maj(choses(a, c))}, et encore ${g}, ça fait ${EN_LETTRES[a + 1]}.`,
    scene([tas(c, a, { colonnes: 3 }), tas(c, 1, { mouvement: "arrive" })], { taille: 46, description: `des ${des(c)}` }),
  ));
}

function doigts(niv: Niveau): Q {
  const n = tirer(niv);
  const c = unParmi(OBJETS);
  const { choix, bonne } = contenants(c, n, 2, vu(niv));
  return auxDessins(
    `Regarde les doigts levés. Où y a-t-il autant ${de(des(c))} ?`, bonne, choix,
    `On lève ${EN_LETTRES[n]} doigt${n > 1 ? "s" : ""}. Dans ${bonne}, il y a ${choses(n, c)}. C'est pareil.`,
    { kind: "constellation", variante: "doigts", nombre: n },
  );
}

function associer(niv: Niveau): Q {
  const n = niv === 1 ? entre(1, 2) : entre(1, 3);
  const { choix, bonne } = cartes(n, 2, 3);
  const points = `${EN_LETTRES[n]} point${n > 1 ? "s" : ""}`;
  return auxDessins(
    `Voici le nombre ${EN_LETTRES[n]}. Touche la carte qui a ${points}.`, bonne, choix, `${maj(bonne)} a ${points}.`,
    { kind: "gs_file", style: "bande", cases: [{ nombre: n }], description: "un nombre écrit" },
  );
}

function comptine(niv: Niveau): Q {
  const n = haut(niv);
  const suite = maj(["un", "deux", "trois"].slice(0, n - 1).join(", "));
  const debut = unParmi(["Ti Margo compte", "On monte l'escalier en comptant", "On saute en comptant", "On tape dans les mains en comptant", "On compte les marches", "On range les cubes en comptant"]);
  return combien(niv, auxNombres(`${debut} : « ${suite}… » Et après ?`, n, `${suite}, ${EN_LETTRES[n]}. Après, c'est ${EN_LETTRES[n]}.`));
}

// ─── Plus, pareil ─────────────────────────────────────────────────────────────

function plus(niv: Niveau): Q {
  if (niv === 1) {
    const q = gs("gs_quantite_plus_moins_1");
    return dire(q, "Regarde. Où y a-t-il le plus d'animaux ?", `Il y en a beaucoup plus avec ${reponse(q)}. Ça se voit sans compter.`);
  }
  if (niv === 2) {
    const c = unParmi(OBJETS);
    const [peu, beaucoup] = unParmi([[1, 3], [1, 4], [2, 4]] as const);
    const pile = (n: number, contenant: "panier" | "boite") => scene([tas(c, n, { contenant, colonnes: 2 })], { taille: 100, description: `des ${des(c)}` });
    const auPanier = Math.random() < 0.5;
    const bonne = auPanier ? "le panier" : "la boîte";
    return auxDessins(
      `Où y a-t-il le plus ${de(des(c))} ?`, bonne,
      { "le panier": pile(auPanier ? beaucoup : peu, "panier"), "la boîte": pile(auPanier ? peu : beaucoup, "boite") },
      `Il y en a beaucoup plus dans ${bonne}. Ça se voit sans compter.`,
    );
  }
  const gros = unParmi(["vache", "cochon", "mouton"] as const);
  const petits = unParmi(["coccinelle", "abeille", "souris"] as const);
  const troupe = (a: typeof gros | typeof petits, n: number, taille: number) =>
    animauxCanvas({ groupes: [{ animal: a, nombre: n }], disposition: "grille", colonnes: 2, taille, description: `des ${des(a)}` });
  const bonne = `les ${des(petits)}`;
  return auxDessins(
    "Attention aux gros animaux ! Où y en a-t-il le plus ?", bonne, { [`les ${des(gros)}`]: troupe(gros, 2, 60), [bonne]: troupe(petits, 4, 28) },
    `Les ${des(gros)} prennent plus de place. Mais il y a plus ${de(des(petits))}.`,
  );
}

function chacun(niv: Niveau): Q {
  const b = unParmi(BESOINS);
  const n = niv === 1 ? 2 : niv === 2 ? 3 : 4;
  const { choix, bonne } = contenants(b.o, n, 2, vu(niv));
  return auxDessins(
    `${maj(un(b.o))} pour chaque ${nom(b.p)} ! Touche ce qu'il faut.`, bonne, choix,
    `Avec ${bonne}, chaque ${nom(b.p)} a ${un(b.o)}. Rien ne manque, rien ne reste.`,
    scene([tas(b.p, n, { colonnes: 4 })], { taille: Math.min(90, Math.round(240 / n)), description: `des ${des(b.p)}` }),
  );
}

function pareil(niv: Niveau): Q {
  const q = deux(gs("gs_quantite_meme_nombre_1", (x) => niv === 2 || /sont 2 aussi/.test(`${x.explanation}`) === (niv === 1)));
  const gros = /Regarde les ([^.]+)\./.exec(q.text)?.[1] ?? "animaux";
  return dire(q, `Regarde les ${gros}. Où y en a-t-il autant, mais des petits ?`, `${maj(reponse(q))}, ce sont des petits animaux. Mais il y en a autant que ${de(gros)}. C'est pareil.`);
}

// ─── Ajouter, enlever ─────────────────────────────────────────────────────────

/** Combien d'objets sont dessinés en tout. */
const dessines = (q: Q) => (q.canvas?.kind === "gs_scene" ? (q.canvas.zones ?? []) : []).reduce((s, z) => s + z.tas.reduce((t, x) => t + x.nombre, 0), 0);
/** « Deux poules sont dans la cour. Une poule arrive. Ça fait combien ? » */
const enMots = (t: string) => t.replace(/(^|\. )(\d)/g, (_, a: string, n: string) => a + maj(EN_LETTRES[Number(n)]));
function ajout(niv: Niveau): Q {
  const q = gs("gs_pb_ajout_1", (x) => val(x) <= haut(niv));
  return combien(niv, dire(q, enMots(q.text).replace(/Combien .*$/, "Combien maintenant ?"), `On compte tout le monde. ${compte(val(q))} Il y en a ${EN_LETTRES[val(q)]}.`));
}
function retrait(niv: Niveau): Q {
  const q = gs("gs_pb_retrait_1", (x) => dessines(x) === haut(niv));
  return combien(niv, dire(q, enMots(q.text).replace(/Combien .*$/, "Combien en reste-t-il ?"), `On compte les animaux qui restent. ${compte(val(q))} Il en reste ${EN_LETTRES[val(q)]}.`));
}

function composer(niv: Niveau): Q {
  const c = unParmi(["bille", "cube", "ballon", "jeton", "bonbon", "fleur"] as const);
  const n = haut(niv);
  const a = entre(1, n - 1);
  const [x, y] = couleursDifferentes(2);
  const coul = (k: number, co: typeof x) => (k === 1 ? (feminin(c) ? co.f : co.m) : feminin(c) ? co.fp : co.mp);
  return combien(niv, auxNombres(
    `${maj(choses(a, c))} ${coul(a, x)}, et ${choses(n - a, c)} ${coul(n - a, y)}. Ça fait combien ?`, n,
    `${maj(choses(a, c))}, et encore ${choses(n - a, c)}, ça fait ${EN_LETTRES[n]}.`,
    scene([tas(c, a, { couleur: x.hex, colonnes: 3 }), tas(c, n - a, { couleur: y.hex, colonnes: 3 })], { taille: 46, description: `des ${des(c)} de deux couleurs` }),
  ));
}

// ─── Les formes ───────────────────────────────────────────────────────────────

const FORMES: readonly GsFormeId[] = ["carre", "triangle", "disque"];
const sansRectangle = (q: Q) => !/rectangle/.test(`${q.text} ${q.explanation}`);
function formePareille(niv: Niveau): Q {
  const q = deux(gs(`gs_forme_pareille_${niv === 3 ? 2 : 1}`, sansRectangle));
  return dire(q, niv === 3 ? "Touche la forme pareille. Attention, elle a tourné !" : "Regarde la forme. Touche la pareille.", `${maj(reponse(q))} est pareille. La couleur ne compte pas.`);
}
const seule = (forme: GsFormeId, couleur: string): CanvasFigure => ({ kind: "gs_formes", disposition: "rangee", elements: [{ forme, couleur }], case: 84, description: "une forme" });

function rangerForme(niv: Niveau): Q {
  const [bonneForme, autre] = melange(FORMES);
  const [a, b, c, d] = melange(COULEURS);
  // ★3 : le piège a la couleur d'une forme de la boîte ; on range selon la FORME.
  const cPiege = niv === 3 ? a : d;
  const bonne = `la forme ${c.f}`;
  const elements: GsFormeElement[] = [a, b, ...(niv === 1 ? [] : [a])].map((co, i) => ({ forme: bonneForme, couleur: co.hex, taille: [0.8, 0.6, 0.7][i] }));
  return auxDessins(
    "Ces formes vont ensemble. Laquelle va avec elles ?", bonne, { [bonne]: seule(bonneForme, c.hex), [`la forme ${cPiege.f}`]: seule(autre, cPiege.hex) },
    `${maj(bonne)} a la même forme que les autres. La couleur ne compte pas.`,
    { kind: "gs_formes", disposition: "rangee", elements, case: 70, description: "des formes rangées ensemble" },
  );
}

function trou(niv: Niveau): Q {
  const k = niv === 1 ? 2 : 3;
  const formes = melange(FORMES).slice(0, k);
  const p = entre(0, k - 1);
  const cs = melange(COULEURS);
  const elements = formes.map((forme, i): GsFormeElement => {
    const x = i * 1.5 + 0.8;
    const el: GsFormeElement = forme === "triangle" ? { forme, sommets: [[x, 0.25], [x + 0.55, 1.35], [x - 0.55, 1.35]] } : { forme, x, y: 0.8, largeur: 1.1, hauteur: 1.1 };
    return i === p ? { ...el, trou: true } : { ...el, couleur: cs[2 + i].hex };
  });
  const piege = unParmi(FORMES.filter((x) => x !== formes[p]));
  const bonne = `la pièce ${cs[0].f}`;
  return auxDessins(
    "Quelle pièce va dans le trou ?", bonne, { [bonne]: seule(formes[p], cs[0].hex), [`la pièce ${cs[1].f}`]: seule(piege, cs[1].hex) },
    `${maj(bonne)} a la même forme que le trou : elle rentre.`,
    { kind: "gs_formes", disposition: "libre", elements, grille: { largeur: k * 1.5 + 0.1, hauteur: 1.6 }, case: 64, description: "une planche avec un trou" },
  );
}

const pieces = (q: Q) => (q.canvas as { elements: unknown[] }).elements.length;
function assembler(niv: Niveau): Q {
  const q = deux(gs("gs_forme_assembler_1", (x) => pieces(x) <= niv + 1));
  return dire(q, q.text.replace("Touche la pièce qui manque.", "Laquelle ?"), `${maj(reponse(q))} a la même forme que le trou : elle rentre.`);
}

// ─── Les longueurs ────────────────────────────────────────────────────────────

/** Deux bandes au même départ ; l'écart rétrécit d'une étoile à l'autre. */
function plusLong(niv: Niveau): Q {
  const q = gs("gs_longueur_comparer_1", (x) => {
    const b = x.canvas?.kind === "gs_grandeurs" ? x.canvas.panneaux?.[0]?.bandes : undefined;
    return !!b && Math.abs(b[0].longueur - b[1].longueur) >= 5 - niv;
  });
  return dire(q, "Regarde bien. Touche le plus long.", `${maj(reponse(q))} va plus loin que l'autre : c'est le plus long.`);
}
/** L'escalier de trois : la marche du haut, du bas, ou du milieu. */
function escalier(): Q {
  const q = gs("gs_longueur_ranger_1");
  return dire(q, "Voici un petit escalier. Il manque une marche. Laquelle va dans le trou ?", `Les marches sont de plus en plus longues. Dans le trou, il faut ${reponse(q)}.`);
}
function perleCachee(): Q {
  const q = deux(gs("gs_motif_cache_1"));
  return dire(q, "Une perle est cachée sous le gobelet. Laquelle ?", `On dit les couleurs, l'une après l'autre. Sous le gobelet, il y a ${reponse(q)}.`);
}

function aussiLong(niv: Niveau): Q {
  const ecart = 5 - niv;
  const l = entre(5, 7);
  const autre = Math.random() < 0.5 ? l + ecart : l - ecart;
  const [a, b] = couleursDifferentes(2);
  const juste = `le ruban ${a.m}`;
  const faux = `le ruban ${b.m}`;
  const pastille = (couleur: string): CanvasFigure => ({ kind: "gs_grandeurs", objet: "ruban", pastille: { couleur }, description: "un ruban" });
  return auxDessins(
    "Regarde le ruban gris, en haut. Quel ruban est aussi long que lui ?", juste, { [juste]: pastille(a.hex), [faux]: pastille(b.hex) },
    `${maj(juste)} s'arrête juste comme le ruban gris : il est aussi long. ${maj(faux)} est plus ${autre > l ? "long" : "court"}.`,
    {
      kind: "gs_grandeurs", objet: "ruban", description: "un ruban gris et deux rubans de couleur",
      panneaux: [{ bandes: [{ couleur: "#94a3b8", longueur: l }, ...melange([{ couleur: a.hex, longueur: l }, { couleur: b.hex, longueur: autre }])] }],
    },
  );
}

// ─── Les colliers ─────────────────────────────────────────────────────────────

function copier(niv: Niveau): Q {
  // Trois couleurs de perles au plus, les deux autres pour les cadres.
  const [a, b, c, c1, c2] = melange(COULEURS);
  const L = niv === 1 ? 3 : niv === 2 ? 4 : 6;
  const modele = Array.from({ length: L }, (_, i) => (i % 2 ? b : a));
  // ★1 : une autre couleur ; ★2, ★3 : les mêmes couleurs, dans un autre ordre.
  const piege = niv === 1 ? modele.map((x) => (x === b ? c : x)) : niv === 2 ? [a, a, b, b] : [a, a, b, a, a, b];
  const collier = (cs: typeof modele, cadre?: string): CanvasFigure => ({
    kind: "gs_formes", disposition: "collier", elements: cs.map((x) => ({ forme: "perle" as const, couleur: x.hex })), case: 38, ...(cadre ? { cadre } : {}), description: "un collier",
  });
  const bonne = `le cadre ${c1.m}`;
  return auxDessins(
    "Regarde le collier. Où est le même ?", bonne, { [bonne]: collier(modele, c1.hex), [`le cadre ${c2.m}`]: collier(piege, c2.hex) },
    `On regarde perle après perle : dans ${bonne}, c'est le même collier.`, collier(modele),
  );
}

// ─── L'espace et le temps ─────────────────────────────────────────────────────

const position = (niv: Niveau) => (niv === 3 ? deux(gs("gs_espace_position_2")) : gs("gs_espace_position_1"));

function chemin(niv: Niveau): Q {
  const [but, autre] = melange<ObjetEspace>(["maison", "arbre", "fleur", "ballon", "pomme"]);
  const pion = unParmi(["chat", "chien", "lapin", "tortue"] as const);
  // Le pion part d'un coin du haut. ★1 : deux cases ; ★2 : un choix de plus près ; ★3 : on tourne.
  const x0 = Math.random() < 0.5 ? 0 : 2;
  const h: GsDirection = x0 === 0 ? "droite" : "gauche";
  const couche = Math.random() < 0.5;
  const fleches: GsDirection[] = couche ? [h, h] : ["bas", "bas"];
  if (niv === 3) fleches.push(couche ? "bas" : h);
  let x = x0;
  let y = 0;
  for (const d of fleches) {
    if (d === "bas") y++;
    else x += d === "droite" ? 1 : -1;
  }
  const ailleurs = niv === 2 ? { x: 1, y: 1 } : couche ? { x: x0, y: 2 } : { x: 2 - x0, y: 0 };
  const dessin = (o: ObjetEspace): CanvasFigure => ({ kind: "gs_espace", variante: "chose", chose: o });
  return auxDessins(
    `${maj(le(pion))} suit les flèches. Où arrive-t-${feminin(pion) ? "elle" : "il"} ?`, NOM_OBJET[but], { [NOM_OBJET[but]]: dessin(but), [NOM_OBJET[autre]]: dessin(autre) },
    `On suit les flèches avec le doigt. Au bout, il y a ${NOM_OBJET[but]}.`,
    { kind: "gs_espace", variante: "quadrillage", colonnes: 3, lignes: 3, pion: { chose: pion, x: x0, y: 0 }, choses: [{ chose: but, x, y }, { chose: autre, ...ailleurs }], fleches, description: "un chemin avec des flèches" },
  );
}

const JOUR_NUIT: readonly QuestionMoment[] = [
  { texte: "C'est la nuit. Que fait-on ?", bonne: "nuit", pieges: ["recreation", "repas"], dire: "La nuit, on dort." },
  { texte: "La lune est dans le ciel, tout est noir. Que fait-on ?", bonne: "nuit", pieges: ["recreation", "repas"], dire: "Quand il fait nuit, on dort." },
  { texte: "Le soleil brille, on est dans la cour. Que fait-on ?", bonne: "recreation", pieges: ["nuit"], dire: "Le jour, dans la cour, on joue." },
  { texte: "C'est midi, on a faim. Que fait-on ?", bonne: "repas", pieges: ["nuit", "recreation"], dire: "À midi, on mange." },
];
const AVANT_APRES: readonly QuestionMoment[] = [
  { texte: "Avant de manger, que fait-on ?", bonne: "mains", pieges: ["nuit"], dire: "Avant de manger, on se lave les mains." },
  { texte: "Après le repas, que fait-on pour avoir les dents propres ?", bonne: "dents", pieges: ["repas", "recreation"], dire: "Après le repas, on se brosse les dents." },
  { texte: "Après l'histoire du soir, que fait-on ?", bonne: "nuit", pieges: ["recreation", "repas"], dire: "Après l'histoire du soir, on dort." },
];
const jourNuit = (niv: Niveau) => moment(unParmi(niv === 1 ? JOUR_NUIT.slice(0, 3) : JOUR_NUIT), 2);
const avantApres = (niv: Niveau) => (niv === 1 ? moment(unParmi(AVANT_APRES), 2) : deux(gs("gs_temps_ordre_1")));

export const psBank: TutorBankItemV4[] = [
  ...f("ps_quantite_voir", "Regarde bien les deux dessins.", voir),
  ...f("ps_quantite_donner", "Montre avec tes doigts, puis regarde.", donner),
  ...f("ps_quantite_compter", "Touche-les un par un.", compter),
  ...f("ps_quantite_encore_un", "Montre avec tes doigts.", encoreUn),
  ...f("ps_quantite_doigts", "Fais pareil avec ta main.", doigts),
  ...f("ps_quantite_associer", "Montre le nombre avec tes doigts.", associer),
  ...f("ps_quantite_comptine", "Récite avec tes doigts.", comptine),
  ...f("ps_comparer_plus_moins", "Ne compte pas : regarde !", plus),
  ...f("ps_comparer_chacun", "Un pour lui, un pour lui…", chacun),
  ...f("ps_comparer_pareil", "Petits ou gros, ça ne change rien.", pareil),
  ...f("ps_pb_ajout", "Montre avec tes doigts.", ajout),
  ...f("ps_pb_retrait", "Regarde ceux qui restent.", retrait),
  ...f("ps_compo_composer", "Montre avec tes doigts.", composer),
  ...f("ps_forme_pareille", "Suis le bord avec ton doigt.", formePareille),
  ...f("ps_forme_ranger", "Regarde la forme, pas la couleur.", rangerForme),
  ...f("ps_forme_trou", "Suis le bord du trou avec ton doigt.", trou),
  ...f("ps_forme_assembler", "Suis le bord du trou avec ton doigt.", assembler),
  // 22/12/2026 : compléments demandés par les programmes des pays (hors BO de maths).
  ...f("ps_couleur_reconnaitre", "Dis la couleur de chaque dessin.", couleurReconnaitre(2)),
  ...f("ps_couleur_trier", "Regarde la couleur.", couleurTrier(2)),
  ...f("ps_contenance_plein_vide", "Regarde jusqu'où ça monte.", pleinVide),
  ...f("ps_longueur_comparer", "Regarde où chacun s'arrête.", plusLong),
  ...f("ps_longueur_pareil", "Regarde où chaque ruban s'arrête.", aussiLong),
  ...f("ps_longueur_escalier", "Chaque marche est plus longue.", escalier),
  ...f("ps_motif_copier", "Dis les couleurs à voix haute.", copier),
  ...f("ps_motif_cache", "Dis les couleurs à voix haute.", perleCachee),
  ...f("ps_espace_position", "Regarde bien la place de chacun.", position),
  ...f("ps_espace_parcours", "Suis les flèches avec ton doigt.", chemin),
  ...f("ps_temps_jour_nuit", "Pense à ta journée.", jourNuit),
  ...f("ps_temps_avant_apres", "Raconte dans ta tête.", avantApres),
];
