// lib/tutor-v4/questionBank/gs/maths/comptine.bank.ts
//
// ⭐ 15/12/2026 — Grande section, notion « La comptine des nombres » (`comptine`).
// Frédéric : « lance tout le coach de GS ». Plan : manim/PLAN-grande-section.md
// (§1, §3 C, §4). Règles communes : en tête de quantite.bank.ts.
// `gs_quantite_un_de_plus` (même notion) est écrite dans quantite.bank.ts.
//
// PÉRIMÈTRE BO (n° 41 du 31/10/2024) :
//   — à 4 ans, la comptine jusqu'à SIX ; à 5 ans, jusqu'à TRENTE, en partant de
//     n'importe quel nombre ;
//   — la dire à rebours de DIX à UN ;
//   — compter de deux en deux jusqu'à VINGT ;
//   — ⛔ jamais 0 comme réponse (le compte à rebours s'arrête sur un) ;
//   — ⛔ aucun signe + ni =.
//
// ⭐ LA COMPTINE EST ORALE. La voix dit les nombres, l'enfant touche celui qui
// vient ensuite. Dans l'énoncé, les nombres sont donc écrits EN LETTRES : le
// chiffre ne se voit que sur les boutons (sinon l'enfant recopierait un dessin
// de chiffres au lieu d'écouter). Jusqu'à 10, la rangée 1 → 10 ; de 11 à 20,
// la rangée 0 → 20 ; au-delà, le pavé (★3 seulement, « voire au-delà »).
// ⭐ Une comptine se dit dans la vie : cache-cache, la fusée, les marches, la
// corde à sauter, le maître-nageur, la boulangère qui range ses croissants.
// ⭐ ÉTOILES = ÂGES DU BO (recalées le 16/12/2026, « recale 3 puis 6 puis 10 ») :
// ★1 = avant 4 ans (réponses jusqu'à QUATRE : « un, deux, trois… quatre ») ;
// ★2 = 4 ans (jusqu'à SIX) ; ★3 = 5 ans (jusqu'à TRENTE pour la comptine, à
// rebours depuis dix, de deux en deux jusqu'à vingt, nombre oublié).
// ⛔ Pas de « dix, vingt, trente » de dix en dix : c'est le CP.

import type { AnimalCanvasId, CanvasFigure, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { FICHES } from "@/lib/canvas/animaux/dessins";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { animauxCanvas, de, entre, unParmi } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";

type Q = TutorGeneratedQuestionV4;
type Niveau = 1 | 2 | 3;

// ─── Les nombres en lettres (1 à 30) ──────────────────────────────────────────

const UNITES = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix",
  "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];

/** 1 → « un », 21 → « vingt et un », 27 → « vingt-sept », 30 → « trente ». */
export function enLettres(n: number): string {
  if (n < 20) return UNITES[n];
  const dizaine = n < 30 ? "vingt" : "trente";
  const u = n % 10;
  if (u === 0) return dizaine;
  if (u === 1) return `${dizaine} et un`;
  return `${dizaine}-${UNITES[u]}`;
}
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** « quatre, cinq, six » */
const suite = (t: readonly number[]) => t.map(enLettres).join(", ");

// ─── Le format de réponse ─────────────────────────────────────────────────────

/** On touche le nombre (rangée 1 → 10, 0 → 20, au-delà le pavé). */
function auxNombres(text: string, n: number, explanation: string, canvas?: CanvasFigure): Q {
  return { text, format: "short", expected: [String(n)], comparator: "number_equal", saisie: "pave", explanation, canvas };
}

// ─── Les petites scènes où l'on compte à voix haute ───────────────────────────

const PRENOMS = ["Lou", "Téo", "Inès", "Malo", "Jade", "Yanis", "Lina", "Sacha", "Emma", "Noé", "Amir", "Zoé"];

/** Une phrase qui pose la scène, puis « … ». `p` : le prénom. */
const SCENES_APRES: readonly ((p: string) => string)[] = [
  (p) => `${p} joue à cache-cache. ${p} compte, les yeux fermés :`,
  (p) => `${p} monte les marches de l'escalier en comptant :`,
  (p) => `${p} saute à la corde. Ses amis comptent les sauts :`,
  (p) => `${p} range les croissants de la boulangerie en comptant :`,
  (p) => `Au jardin, ${p} plante des graines en comptant :`,
  (p) => `À la piscine, ${p} compte les longueurs avec le maître-nageur :`,
  (p) => `${p} fait rebondir son ballon en comptant :`,
  (p) => `${p} ramasse des pommes dans le verger en comptant :`,
];

// ─── 1. Le nombre d'après (jusqu'à trente) ────────────────────────────────────

function apres(niv: Niveau): Q {
  const p = unParmi(PRENOMS);
  const scene = unParmi(SCENES_APRES)(p);
  // ★1 : on part de un, on s'arrête avant dix. ★2 : on part d'ailleurs, jusqu'à vingt.
  // ★3 : au-delà de vingt, jusqu'à trente.
  // ★1 : « un, deux, trois… » → quatre au plus. ★2 : jusqu'à six. ★3 : de n'importe
  // quel nombre, jusqu'à trente.
  const dernier = niv === 1 ? entre(2, 3) : niv === 2 ? entre(4, 5) : entre(6, 29);
  const depart = niv === 3 ? Math.max(1, dernier - entre(2, 3)) : 1;
  const dits = Array.from({ length: dernier - depart + 1 }, (_, k) => depart + k);
  const r = dernier + 1;
  const passage = dernier % 10 === 9;
  return auxNombres(
    `${scene} « ${maj(suite(dits))}… ». Quel nombre vient juste après ?`,
    r,
    passage
      ? `Après ${enLettres(dernier)}, on change de dizaine : ${enLettres(r)} (${r}). ${maj(suite(dits.slice(-2)))}, ${enLettres(r)}.`
      : `On continue la comptine : ${suite(dits.slice(-2))}, ${enLettres(r)}. Après ${enLettres(dernier)} vient ${enLettres(r)} (${r}).`,
  );
}

// ─── 2. Le compte à rebours (de dix à un) ─────────────────────────────────────

const SCENES_REBOURS: readonly string[] = [
  "La fusée va décoller ! Tout le monde compte à rebours :",
  "Le feu d'artifice va commencer. On compte à rebours :",
  "La course va partir. L'arbitre compte à rebours :",
  "Le gâteau sort bientôt du four. Le pâtissier compte à rebours :",
  "Le bateau va quitter le port. Le capitaine compte à rebours :",
];

function rebours(niv: Niveau): Q {
  const scene = unParmi(SCENES_REBOURS);
  if (niv === 3 && Math.random() < 0.5) {
    // Le nombre OUBLIÉ dans le compte à rebours.
    const depart = 10;
    const oublie = entre(3, 8);
    const dits = Array.from({ length: depart - oublie + 3 }, (_, k) => depart - k).filter((k) => k !== oublie && k >= 1);
    return auxNombres(
      `Écoute bien : « ${maj(suite(dits))} ». Un nombre a été oublié. Lequel ?`,
      oublie,
      `À rebours, on dit : ${suite([oublie + 1, oublie, oublie - 1])}. Entre ${enLettres(oublie + 1)} et ${enLettres(oublie - 1)}, il manquait ${enLettres(oublie)} (${oublie}).`,
    );
  }
  // ★1 : depuis quatre au plus. ★2 : depuis six. ★3 : depuis dix (parfois douze).
  const depart = niv === 1 ? entre(3, 4) : niv === 2 ? entre(5, 6) : Math.random() < 0.8 ? 10 : entre(11, 12);
  const combien = niv === 3 ? entre(3, 6) : entre(2, depart - 1);
  const dits = Array.from({ length: combien }, (_, k) => depart - k);
  const dernier = dits[dits.length - 1];
  const r = dernier - 1;
  return auxNombres(
    `${scene} « ${maj(suite(dits))}… ». Quel nombre vient ensuite ?`,
    r,
    `À rebours, on dit les nombres à l'envers : chaque nombre est celui qui vient juste AVANT. ${maj(suite(dits.slice(-2)))}, puis ${enLettres(r)} (${r}).${r === 1 ? " Et après un… décollage !" : ""}`,
  );
}

// ─── 3. De deux en deux (jusqu'à vingt) ───────────────────────────────────────
// ★2 : des animaux qui marchent DEUX PAR DEUX ; on les compte de deux en deux.

const EN_PAIRES: readonly AnimalCanvasId[] = ["canard", "poussin", "mouton", "lapin", "cochon", "chien", "tortue", "vache"];

function deux(niv: Niveau): Q {
  // ★1 : deux paires (quatre) ; ★2 : trois paires (six) ; ★3 : à voix haute, jusqu'à vingt.
  if (niv <= 2) {
    const a = unParmi(EN_PAIRES);
    const paires = niv === 1 ? 2 : 3;
    const n = 2 * paires;
    const mots = FICHES[a].pluriel;
    const dits = Array.from({ length: paires }, (_, k) => 2 * (k + 1));
    return auxNombres(
      `Les ${mots} marchent deux par deux. Compte-les de deux en deux : « ${maj(suite(dits.slice(0, -1)))}… ». Combien y a-t-il ${de(mots)} ?`,
      n,
      `Chaque ligne a deux ${mots}. On compte de deux en deux, une ligne à la fois : ${suite(dits)}. Il y a ${enLettres(n)} ${mots} (${n}).`,
      animauxCanvas({
        groupes: [{ animal: a, nombre: n }],
        colonnes: 2,
        taille: 40,
        description: `des ${mots} rangés deux par deux`,
      }),
    );
  }
  const scene = unParmi([
    "On compte les chaussettes deux par deux :",
    "Le fermier compte les bottes rangées par paires :",
    "La maîtresse compte les enfants qui se donnent la main deux par deux :",
    "On compte les yeux des chats de deux en deux :",
    "Le cordonnier compte les chaussures par paires :",
  ]);
  // ★3 : jusqu'à vingt, en partant de deux ou de un (les nombres impairs).
  const impairs = Math.random() < 0.5;
  const premier = impairs ? 1 : 2;
  const combien = entre(4, 8);
  const dits = Array.from({ length: combien }, (_, k) => premier + 2 * k);
  const r = premier + 2 * combien;
  const texte = impairs
    ? `Cette fois, on part de un et on compte de deux en deux : « ${maj(suite(dits))}… ». Quel nombre vient ensuite ?`
    : `${scene} « ${maj(suite(dits))}… ». Quel nombre vient ensuite ?`;
  return auxNombres(
    texte,
    r,
    `De deux en deux, on saute un nombre à chaque fois. Après ${enLettres(r - 2)}, on saute ${enLettres(r - 1)} et on dit ${enLettres(r)} (${r}).`,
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
    notionId: NOTION_DE[microId] ?? "comptine",
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["gs", NOTION_DE[microId] ?? "comptine", "oral", "template"],
    generate: () => famille(difficulty),
  };
}

/** Trois étoiles par micro : ★1 avant 4 ans (jusqu'à 3, parfois 4), ★2 « 4 ans » (jusqu'à 6), ★3 « 5 ans » (jusqu'à 10, voire au-delà). */
function troisEtoiles(microId: string, hints: [string, string, string], famille: (niv: Niveau) => Q): TutorBankItemV4[] {
  return [gab(microId, 1, hints[0], famille), gab(microId, 2, hints[1], famille), gab(microId, 3, hints[2], famille)];
}

export const comptineGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_comptine_apres", ["Redis la comptine tout bas, et continue.", "Redis la comptine tout bas, et continue.", "Redis les derniers nombres, et continue."], apres),
  ...troisEtoiles("gs_comptine_rebours", ["À rebours, on recule : le nombre juste avant.", "À rebours, on recule : le nombre juste avant.", "Redis le compte à rebours tout bas, doucement."], rebours),
  ...troisEtoiles("gs_comptine_deux", ["Compte une ligne à la fois : deux de plus.", "Compte une ligne à la fois : deux de plus.", "Dis un nombre tout bas, et le suivant tout fort."], deux),
];
