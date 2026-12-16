// lib/tutor-v4/questionBank/gs/maths/rang.bank.ts
//
// ⭐ 15/12/2026 — Grande section, notion « Le rang et la bande numérique » (`rang`).
// Frédéric : « lance tout le coach de GS ». Plan : manim/PLAN-grande-section.md
// (§1, §3 D, §4). Règles communes : en tête de quantite.bank.ts.
//
// PÉRIMÈTRE BO (n° 41 du 31/10/2024, « Découvrir les nombres : le rang ») :
//   — premier, deuxième, dernier, avant-dernier ; le rang jusqu'à DIX ;
//   — « on change le point de départ ou le sens du parcours » : la PORTE de la
//     file change de côté (dessin `gs_file`, lib/canvas/gs-file.ts) ;
//   — la bande numérique construite jusqu'à dix (« voire au-delà » : douze) ;
//   — sur une piste, AVANCER c'est ajouter, RECULER c'est retirer ;
//   — ⛔ aucun signe + ni = ; ⛔ jamais 0 comme réponse.
//
// ⭐ L'ENFANT NE LIT PAS : la voix dit tout. Il touche l'ANIMAL de la file (un
// dessin) ou un nombre de la rangée 1 → 10. Les nombres de la bande et de la
// piste sont écrits en chiffres (le BO : « l'écriture chiffrée de 1 à 10 ») ;
// la case cherchée est vide.
// ⭐ PAS DE « GAUCHE » NI DE « DROITE » dans la voix (c'est une autre notion,
// `reperes`) : le départ, c'est la PORTE devant laquelle on fait la queue.
// ⭐ ÉTOILES = ÂGES DU BO (recalées le 16/12/2026, « recale 3 puis 6 puis 10 ») :
// ★1 = avant 4 ans : files de 3 ou 4, bande et piste de 4 cases ;
// ★2 = 4 ans : jusqu'à 6 (premier, deuxième, dernier ; porte de l'autre côté) ;
// ★3 = 5 ans : rang jusqu'à dix, avant-dernier, compter depuis l'autre bout,
// bande jusqu'à dix (parfois douze), reculer sur la piste.

import type { AnimalCanvasId, CanvasFigure, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import type { GsFileCanvasData } from "@/lib/canvas/gs-file";
import { FICHES } from "@/lib/canvas/animaux/dessins";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { animauxCanvas, entre, le, unParmi } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

type Q = TutorGeneratedQuestionV4;
type Niveau = 1 | 2 | 3;

// ─── Les mots ─────────────────────────────────────────────────────────────────

const RANGS = ["", "premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième"];
const EN_LETTRES = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze"];
const L = (n: number) => EN_LETTRES[n] ?? String(n);
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const feminin = (a: AnimalCanvasId) => FICHES[a].un.startsWith("une ");
const melange = <T,>(t: readonly T[]): T[] => melangeEnPlace([...t]);
/** « premier, deuxième, troisième » jusqu'à k. */
const rangsJusqua = (k: number) => RANGS.slice(1, k + 1).join(", ");

// ⛔ La Réunion n'est pas tirée (≈ 4 % des contextes au plus).
const ANIMAUX: readonly AnimalCanvasId[] = [
  "chat", "chien", "poule", "poussin", "canard", "oiseau", "poisson", "papillon",
  "coccinelle", "abeille", "escargot", "tortue", "lapin", "souris", "grenouille",
  "vache", "cochon", "mouton",
];

const SCENES_FILE: readonly string[] = [
  "Les animaux font la queue devant la porte de l'école.",
  "Les animaux attendent devant la porte de la boulangerie.",
  "Les animaux font la queue pour entrer chez le vétérinaire.",
  "Les animaux attendent pour monter dans le train.",
  "Les animaux font la queue devant la porte du cinéma.",
  "Les animaux attendent leur tour devant la porte du médecin.",
];

// ─── Les formats de réponse ───────────────────────────────────────────────────

function auxNombres(text: string, n: number, explanation: string, canvas?: CanvasFigure): Q {
  return { text, format: "short", expected: [String(n)], comparator: "number_equal", saisie: "pave", explanation, canvas };
}

/** On touche un ANIMAL : chaque bouton montre l'animal seul, la voix dit son nom. */
function auxAnimaux(text: string, bonne: AnimalCanvasId, autres: readonly AnimalCanvasId[], explanation: string, canvas: CanvasFigure): Q {
  const tous = [bonne, ...[...new Set(autres)].filter((a) => a !== bonne)].slice(0, 3);
  const choixDessins: Record<string, CanvasFigure> = {};
  for (const a of tous) {
    choixDessins[le(a)] = animauxCanvas({ groupes: [{ animal: a, nombre: 1 }], taille: 64, description: FICHES[a].un });
  }
  return {
    text,
    format: "qcm",
    choices: melange(Object.keys(choixDessins)),
    expected: [le(bonne)],
    comparator: "mcq_exact",
    explanation,
    choixDessins,
    canvas,
  };
}

/** Une file de n animaux tous différents, la porte d'un côté. */
function file(n: number, depart: "gauche" | "droite" = "gauche") {
  const animaux = melange(ANIMAUX).slice(0, n);
  // `animaux[0]` est le PREMIER : le plus près de la porte.
  const cases = depart === "gauche" ? animaux.map((animal) => ({ animal })) : [...animaux].reverse().map((animal) => ({ animal }));
  const canvas: GsFileCanvasData = {
    kind: "gs_file",
    style: "file",
    depart,
    cases,
    description: "des animaux qui font la queue devant une porte",
  };
  return { animaux, canvas };
}

/** Le k-ième depuis la porte (1 = premier). */
const kieme = (animaux: readonly AnimalCanvasId[], k: number) => animaux[k - 1];

/** Deux pièges : le même rang compté depuis l'autre bout, et un voisin. */
function pieges(animaux: readonly AnimalCanvasId[], k: number): AnimalCanvasId[] {
  const n = animaux.length;
  const out: AnimalCanvasId[] = [];
  const miroir = n + 1 - k;
  if (miroir !== k) out.push(animaux[miroir - 1]);
  const voisins = melange([k - 1, k + 1].filter((j) => j >= 1 && j <= n && j !== miroir));
  for (const j of voisins) out.push(animaux[j - 1]);
  for (const a of melange(animaux)) out.push(a);
  return out.filter((a) => a !== animaux[k - 1]);
}

// ─── 1. Premier, dernier ──────────────────────────────────────────────────────

function premierDernier(niv: Niveau): Q {
  const n = niv === 1 ? 3 : niv === 2 ? entre(4, 6) : entre(6, 8);
  const depart = niv === 3 && Math.random() < 0.5 ? "droite" : "gauche";
  const { animaux, canvas } = file(n, depart);
  const quoi = niv === 1 ? unParmi(["premier", "dernier"] as const) : niv === 2 ? unParmi(["premier", "deuxième", "dernier"] as const) : unParmi(["avant-dernier", "deuxième", "avant-dernier"] as const);
  const k = quoi === "premier" ? 1 : quoi === "deuxième" ? 2 : quoi === "dernier" ? n : n - 1;
  const bonne = kieme(animaux, k);
  const aide =
    quoi === "premier"
      ? "Le premier, c'est celui qui est juste devant la porte."
      : quoi === "dernier"
        ? "Le dernier, c'est celui qui est tout au bout de la file, le plus loin de la porte."
        : quoi === "deuxième"
          ? "On part de la porte : premier, deuxième."
          : "L'avant-dernier, c'est celui qui est juste avant le dernier.";
  return auxAnimaux(
    `${unParmi(SCENES_FILE)} Touche l'animal qui est ${quoi === "avant-dernier" ? "l'avant-dernier" : `le ${quoi}`} de la file.`,
    bonne,
    pieges(animaux, k),
    `${aide} Ici, c'est ${le(bonne)}.`,
    canvas,
  );
}

// ─── 2. Trouver le rang (jusqu'à dix) ─────────────────────────────────────────

function compterRang(niv: Niveau): Q {
  const n = niv === 1 ? 4 : niv === 2 ? 6 : 10;
  const { animaux, canvas } = file(n);
  const k = niv === 1 ? entre(2, 3) : niv === 2 ? entre(3, 6) : entre(5, 10);
  const cible = kieme(animaux, k);
  const explication = `On part de la porte et on avance, un animal à la fois : ${rangsJusqua(k)}. ${maj(le(cible))} est ${RANGS[k]}.`;
  if (niv === 3 && Math.random() < 0.5) {
    return auxNombres(
      `${unParmi(SCENES_FILE)} À quelle place est ${le(cible)} ? Touche le nombre.`,
      k,
      `${explication} C'est la place ${L(k)} (${k}).`,
      canvas,
    );
  }
  return auxAnimaux(
    `${unParmi(SCENES_FILE)} Touche le ${RANGS[k]} animal de la file.`,
    cible,
    pieges(animaux, k),
    explication,
    canvas,
  );
}

// ─── 3. Partir de l'autre bout ────────────────────────────────────────────────

function sens(niv: Niveau): Q {
  if (niv === 3) {
    // La même file, comptée depuis la porte puis depuis le bout.
    const n = entre(6, 10);
    const { animaux, canvas } = file(n, unParmi(["gauche", "droite"] as const));
    let k = entre(2, n - 1);
    while (n + 1 - k === k) k = entre(2, n - 1);
    const cible = kieme(animaux, k);
    const depuisBout = n + 1 - k;
    return auxNombres(
      `${maj(le(cible))} est ${RANGS[k]} en partant de la porte. Et si l'on compte en partant du bout de la file, à quelle place est ${feminin(cible) ? "elle" : "il"} ?`,
      depuisBout,
      `On part du bout de la file, le plus loin de la porte, et on avance vers ${le(cible)} : ${rangsJusqua(depuisBout)}. En partant du bout, ${le(cible)} est à la place ${L(depuisBout)} (${depuisBout}). Le rang change quand on change de départ.`,
      canvas,
    );
  }
  // ★1 et ★2 : la porte est de l'AUTRE côté (à droite) : on compte dans l'autre sens.
  const n = niv === 1 ? 3 : 6;
  const { animaux, canvas } = file(n, "droite");
  const k = niv === 1 ? unParmi([1, 2]) : entre(2, 5);
  const cible = kieme(animaux, k);
  return auxAnimaux(
    `Regarde bien où est la porte ! ${unParmi(SCENES_FILE)} Touche le ${RANGS[k]} animal de la file.`,
    cible,
    pieges(animaux, k),
    `Cette fois, la porte est de l'autre côté : on part de la porte. ${maj(rangsJusqua(k))} : c'est ${le(cible)}.`,
    canvas,
  );
}

// ─── 4. La bande numérique ────────────────────────────────────────────────────

function bande(niv: Niveau): Q {
  const n = niv === 1 ? 4 : niv === 2 ? 6 : Math.random() < 0.6 ? 10 : 12;
  const cherche = entre(2, n);
  const autre = niv === 3 ? unParmi(Array.from({ length: n - 1 }, (_, i) => i + 2).filter((j) => j < cherche - 3 || j > cherche + 1)) : -1;
  const canvas: GsFileCanvasData = {
    kind: "gs_file",
    style: "bande",
    cases: Array.from({ length: n }, (_, i) => {
      const v = i + 1;
      if (v === cherche) return { nombre: v, vide: true, marque: niv === 3 };
      if (v === autre) return { nombre: v, vide: true };
      return { nombre: v };
    }),
    description: "la bande des nombres, avec une case vide",
  };
  return auxNombres(
    niv === 3
      ? "Deux nombres se sont envolés de la bande. Quel nombre va dans la case orange ?"
      : unParmi(["Un nombre s'est envolé de la bande. Lequel ? Touche-le.", "Sur la bande des nombres, une case est vide. Quel nombre va dedans ?"]),
    cherche,
    `On lit la bande depuis le début : ${Array.from({ length: Math.min(cherche - 1, 3) }, (_, i) => cherche - Math.min(cherche - 1, 3) + i).join(", ")}… La case vide vient juste après ${cherche - 1} : c'est ${L(cherche)} (${cherche}).`,
    canvas,
  );
}

// ─── 5. Avancer, reculer (le jeu de l'oie) ────────────────────────────────────

function piste(n: number, pion: number, de: number, marque?: number): GsFileCanvasData {
  return {
    kind: "gs_file",
    style: "piste",
    cases: Array.from({ length: n }, (_, i) => ({ nombre: i + 1, marque: marque === i + 1 })),
    pion: pion - 1,
    de,
    description: "une piste de jeu, un pion et un dé",
  };
}

function avancer(niv: Niveau): Q {
  const n = niv === 1 ? 4 : niv === 2 ? 6 : 10;
  if (niv === 3) {
    if (Math.random() < 0.5) {
      // Reculer : retirer.
      const a = entre(5, 10);
      const d = entre(1, Math.min(4, a - 1));
      return auxNombres(
        `Oh, une case piège ! Le pion bleu doit RECULER d'autant de cases que de points sur le dé. Sur quel nombre arrive-t-il ?`,
        a - d,
        `Le pion est sur le ${a}. Il recule case par case en comptant les points du dé : ${Array.from({ length: d }, (_, i) => a - i - 1).join(", ")}. Il arrive sur le ${a - d}. Reculer, c'est retirer.`,
        piste(n, a, d),
      );
    }
    // Quel dé faut-il pour arriver sur la case orange ?
    const a = entre(1, 6);
    const d = entre(2, Math.min(6, n - a));
    return auxNombres(
      "Le pion bleu veut arriver sur la case orange. Combien de points faut-il sur le dé ?",
      d,
      `Le pion est sur le ${a}. On avance jusqu'à la case orange en comptant les cases : ${Array.from({ length: d }, (_, i) => L(i + 1)).join(", ")}. Il faut ${L(d)} point${d > 1 ? "s" : ""} sur le dé.`,
      piste(n, a, 0, a + d),
    );
  }
  const a = entre(1, niv === 1 ? 2 : 3);
  const d = entre(1, n - a);
  return auxNombres(
    `Le pion bleu avance d'autant de cases que de points sur le dé. Sur quel nombre arrive-t-il ?`,
    a + d,
    `Le pion est sur le ${a}. On compte les points du dé, et on avance d'une case pour chaque point : ${Array.from({ length: d }, (_, i) => a + i + 1).join(", ")}. Il arrive sur le ${a + d}. Avancer, c'est ajouter.`,
    piste(n, a, d),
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
    notionId: NOTION_DE[microId] ?? "rang",
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["gs", NOTION_DE[microId] ?? "rang", "canvas", "template"],
    generate: () => famille(difficulty),
  };
}

/** Trois étoiles par micro : ★1 avant 4 ans (jusqu'à 3, parfois 4), ★2 « 4 ans » (jusqu'à 6), ★3 « 5 ans » (jusqu'à 10, voire au-delà). */
function troisEtoiles(microId: string, hints: [string, string, string], famille: (niv: Niveau) => Q): TutorBankItemV4[] {
  return [gab(microId, 1, hints[0], famille), gab(microId, 2, hints[1], famille), gab(microId, 3, hints[2], famille)];
}

export const rangGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_rang_premier_dernier", ["Cherche d'abord la porte.", "Pars de la porte.", "Cherche d'abord la porte, puis le dernier."], premierDernier),
  ...troisEtoiles("gs_rang_compter", ["Pars de la porte : premier, deuxième…", "Pars de la porte et avance, un animal à la fois.", "Pars de la porte, sans en sauter aucun."], compterRang),
  ...troisEtoiles("gs_rang_sens", ["Où est la porte ? On part de là.", "Où est la porte ? On part de là.", "Pars du bout de la file, cette fois."], sens),
  ...troisEtoiles("gs_rang_bande", ["Lis la bande depuis le début.", "Regarde le nombre juste avant la case vide.", "Regarde le nombre juste avant la case orange."], bande),
  ...troisEtoiles("gs_rang_avancer", ["Une case pour chaque point du dé.", "Compte les points du dé, puis avance case par case.", "Compte les cases une à une, depuis le pion."], avancer),
];
