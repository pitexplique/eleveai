// lib/tutor-v4/questionBank/gs/maths/composition.bank.ts
//
// ⭐ 15/12/2026 — Grande section, notion « Composer les nombres » (`composition`).
// Frédéric : « lance tout le coach de GS ». Plan : manim/PLAN-grande-section.md
// (§1, §3 B, §4). Règles communes : en tête de quantite.bank.ts.
//
// PÉRIMÈTRE BO (n° 41 du 31/10/2024) :
//   — composer et décomposer les nombres jusqu'à DIX (« six, c'est quatre et
//     deux ») ; le repère cinq (« huit, c'est cinq et encore trois ») ;
//   — les doubles 2 et 2, 3 et 3, 4 et 4, 5 et 5, DITS : « deux et deux font quatre » ;
//   — SURCOMPTER à partir du plus grand (« je mets six dans ma tête ») ;
//   — ⛔ aucun signe + ni = (ils arrivent au CP) : on dit « et », « ça fait » ;
//   — ⛔ jamais 0 comme réponse : la partie cachée a toujours au moins un objet.
//
// ⭐ L'ENFANT NE LIT PAS : la voix dit tout, l'enfant touche un nombre (rangée
// 1 → 10). Le dessin montre ce qu'on voit ; ce qui est CACHÉ (dans le terrier,
// dans la bergerie) ne se dessine pas : c'est ce qu'on cherche.
// ⭐ LA CORRECTION DIT LE GESTE : « je mets six dans ma tête, et encore un, ça
// fait sept ; et encore un, ça fait huit ».
// ⭐ ÉTOILES = ÂGES DU BO (recalées le 16/12/2026, « recale 3 puis 6 puis 10 ») :
// ★1 = avant 4 ans, jusqu'à QUATRE (le BO : décomposer deux, puis trois, puis
// quatre d'abord) ; ★2 = 4 ans, jusqu'à SIX ; ★3 = 5 ans, jusqu'à DIX (trois
// parts, compléments à dix, surcompter jusqu'à douze).
// ⚠️ Le REPÈRE CINQ ne peut pas se loger sous cinq : à ★1, la boîte montre
// 2 à 4 jetons et l'on cherche ce qui MANQUE pour faire cinq (réponse 1 à 3).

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

// ─── Les mots ─────────────────────────────────────────────────────────────────

const EN_LETTRES = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze"];
const L = (n: number) => EN_LETTRES[n] ?? String(n);
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const mots = (a: AnimalCanvasId) => FICHES[a].pluriel;
const feminin = (a: AnimalCanvasId) => FICHES[a].un.startsWith("une ");
/** « un lapin », « une poule » : le nombre UN s'accorde. */
const unUne = (a: AnimalCanvasId) => (feminin(a) ? "une" : "un");
/** « trois poules », « une poule ». */
const combien = (n: number, a: AnimalCanvasId) => (n === 1 ? FICHES[a].un : `${L(n)} ${mots(a)}`);
const melange = <T,>(t: readonly T[]): T[] => melangeEnPlace([...t]);

/** « six, et encore un, ça fait sept ; et encore un, ça fait huit. » */
function surcompte(depart: number, ajout: number): string {
  const etapes = [L(depart)];
  for (let k = 1; k <= ajout; k++) etapes.push(`${k === 1 ? "" : "et "}encore un, ça fait ${L(depart + k)}`);
  return `${etapes[0]}, ${etapes.slice(1).join(" ; ")}`;
}

// ─── Le format de réponse ─────────────────────────────────────────────────────

function auxNombres(text: string, n: number, explanation: string, canvas?: CanvasFigure): Q {
  return { text, format: "short", expected: [String(n)], comparator: "number_equal", saisie: "pave", explanation, canvas };
}

// ─── Les couleurs (composer) ──────────────────────────────────────────────────

const COULEURS = [
  { hex: "#ef4444", m: "rouges", f: "rouges", m1: "rouge", f1: "rouge" },
  { hex: "#3b82f6", m: "bleus", f: "bleues", m1: "bleu", f1: "bleue" },
  { hex: "#eab308", m: "jaunes", f: "jaunes", m1: "jaune", f1: "jaune" },
] as const;
/** Les animaux qui existent en couleurs (poissons, oiseaux…) sans que ce soit bizarre. */
// ⛔ Pas de chats bleus ni de poules bleues : seulement des animaux qui existent de toutes les couleurs.
const EN_COULEURS: readonly AnimalCanvasId[] = ["poisson", "oiseau", "papillon"];

function enCouleur(a: AnimalCanvasId, n: number, c: (typeof COULEURS)[number]): string {
  const fem = feminin(a);
  return n === 1 ? `${FICHES[a].un} ${fem ? c.f1 : c.m1}` : `${L(n)} ${mots(a)} ${fem ? c.f : c.m}`;
}

// ─── 1. Trois et deux, ça fait… (composer) ────────────────────────────────────

function composer(niv: Niveau): Q {
  const parts = niv === 3 ? 3 : 2;
  const total = niv === 1 ? unParmi([2, 3, 3, 4, 4]) : niv === 2 ? entre(5, 6) : entre(7, 10);
  if (parts === 2 && Math.random() < 0.35) {
    // Les jetons de la boîte de dix : des rouges, puis des bleus.
    const rouges = entre(niv === 2 ? 2 : 1, total - (niv === 2 ? 2 : 1));
    const bleus = total - rouges;
    const g = Math.max(rouges, bleus);
    return auxNombres(
      `Dans la boîte, il y a ${L(rouges)} jeton${rouges > 1 ? "s" : ""} rouge${rouges > 1 ? "s" : ""} et ${L(bleus)} jeton${bleus > 1 ? "s" : ""} bleu${bleus > 1 ? "s" : ""}. Combien de jetons en tout ?`,
      total,
      `${maj(L(rouges))} et ${L(bleus)}, ça fait ${L(total)}. On met ${L(g)} dans sa tête, et on continue : ${surcompte(g, total - g)}. Il y a ${L(total)} jetons (${total}).`,
      { kind: "base_dix", variante: "cadres", nombre: rouges, ajout: bleus, cadres: 1 },
    );
  }
  const a = unParmi(EN_COULEURS);
  // Des parts d'au moins un ; à ★2, chaque part a au moins deux.
  const min = niv === 2 ? 2 : 1;
  let t: number[] = [];
  do {
    t = [];
    let reste = total;
    for (let i = 0; i < parts - 1; i++) {
      const k = entre(min, reste - min * (parts - 1 - i));
      t.push(k);
      reste -= k;
    }
    t.push(reste);
  } while (t.some((k) => k < min) || (parts === 3 && t.some((k) => k > 5)));
  const couleurs = melange(COULEURS).slice(0, parts);
  const lesParts = t.map((k, i) => enCouleur(a, k, couleurs[i]));
  const dit = lesParts.length === 2 ? `${lesParts[0]} et ${lesParts[1]}` : `${lesParts[0]}, ${lesParts[1]} et ${lesParts[2]}`;
  const LIEU: Partial<Record<AnimalCanvasId, string>> = {
    poisson: "Dans l'aquarium", oiseau: "Dans l'arbre", papillon: "Dans le jardin",
  };
  const canvas: AnimauxCanvasData = animauxCanvas({
    groupes: t.map((k, i) => ({ animal: a, nombre: k, couleur: couleurs[i].hex })),
    melange: false,
    colonnes: 5,
    taille: 40,
    description: `des ${mots(a)} de ${parts === 2 ? "deux" : "trois"} couleurs`,
  });
  return auxNombres(
    `${LIEU[a] ?? "Ici"}, il y a ${dit}. Combien y a-t-il ${de(mots(a))} en tout ?`,
    total,
    parts === 2
      ? `${maj(L(Math.max(...t)))} et ${L(Math.min(...t))}, ça fait ${L(total)}. On met ${L(Math.max(...t))} dans sa tête, et on continue : ${surcompte(Math.max(...t), Math.min(...t))}. Il y a ${L(total)} ${mots(a)} (${total}).`
      : `On réunit les trois couleurs : ${t.map(L).join(", ")}… ça fait ${L(total)} ${mots(a)} en tout (${total}).`,
    canvas,
  );
}

// ─── 2. Décomposer : combien sont cachés ? ────────────────────────────────────

const CACHETTES: readonly { a: AnimalCanvasId; ou: string; dehors: string }[] = [
  { a: "lapin", ou: "dans le terrier", dehors: "dans l'herbe" },
  { a: "poussin", ou: "sous les ailes de la poule", dehors: "dans la paille" },
  { a: "mouton", ou: "dans la bergerie", dehors: "dans le pré" },
  { a: "poule", ou: "dans le poulailler", dehors: "dans la cour" },
  { a: "vache", ou: "dans l'étable", dehors: "dans le pré" },
  { a: "cochon", ou: "dans la porcherie", dehors: "dans la boue" },
  { a: "abeille", ou: "dans la ruche", dehors: "sur les fleurs" },
  { a: "souris", ou: "dans le trou du mur", dehors: "dans la grange" },
  { a: "poisson", ou: "derrière le rocher", dehors: "dans le bassin" },
  { a: "coccinelle", ou: "sous la feuille", dehors: "sur la feuille" },
  { a: "canard", ou: "derrière les roseaux", dehors: "sur la mare" },
  { a: "grenouille", ou: "sous les nénuphars", dehors: "au bord de la mare" },
];

function decomposer(niv: Niveau): Q {
  if (niv === 3 && Math.random() < 0.5) {
    // Les compléments à dix : la boîte de dix cases.
    const n = entre(3, 9);
    return auxNombres(
      unParmi([
        "La boîte a dix cases. Combien de jetons faut-il encore pour la remplir ?",
        "Pour avoir dix jetons, il faut remplir toute la boîte. Combien de jetons manque-t-il ?",
      ]),
      10 - n,
      `La boîte pleine, c'est dix. On compte les cases vides : il en manque ${L(10 - n)}. ${maj(L(n))} et ${L(10 - n)}, ça fait dix.`,
      { kind: "base_dix", variante: "cadres", nombre: n, cadres: 1 },
    );
  }
  const c = unParmi(CACHETTES);
  const total = niv === 1 ? unParmi([2, 3, 3, 4, 4]) : niv === 2 ? entre(5, 6) : entre(7, 10);
  const vus = entre(1, total - 1);
  const caches = total - vus;
  const fem = feminin(c.a);
  return auxNombres(
    `Il y a ${L(total)} ${mots(c.a)} en tout. ${maj(combien(vus, c.a))} ${vus === 1 ? "est" : "sont"} ${c.dehors} : regarde. ${fem ? "Les autres sont cachées" : "Les autres sont cachés"} ${c.ou}. Combien ${fem ? "sont cachées" : "sont cachés"} ?`,
    caches,
    `On en voit ${L(vus)}. On met ${L(vus)} dans sa tête et on continue jusqu'à ${L(total)} en levant les doigts : ${surcompte(vus, caches)}. On a levé ${L(caches)} doigt${caches > 1 ? "s" : ""} : ${L(total)}, c'est ${L(vus)} et ${L(caches)}.`,
    animauxCanvas({
      groupes: [{ animal: c.a, nombre: vus }],
      taille: 46,
      description: `des ${mots(c.a)} ${c.dehors}`,
    }),
  );
}

// ─── 3. Le repère cinq ────────────────────────────────────────────────────────

function cinq(niv: Niveau): Q {
  if (niv === 1) {
    // Compléter la ligne de cinq (cinq ne se loge pas sous cinq : voir l'en-tête).
    const n = entre(2, 4);
    return auxNombres(
      "Regarde la ligne du haut de la boîte. Combien de jetons faut-il encore pour la remplir ?",
      5 - n,
      `Une ligne pleine, c'est cinq. Il y a ${L(n)} jeton${n > 1 ? "s" : ""} : il manque ${L(5 - n)} jeton${5 - n > 1 ? "s" : ""}. ${maj(L(n))} et ${L(5 - n)}, ça fait cinq.`,
      { kind: "base_dix", variante: "cadres", nombre: n, cadres: 1 },
    );
  }
  if (niv === 2) {
    // La main pleine : combien de doigts faut-il encore lever ?
    const leves = entre(1, 4);
    return auxNombres(
      "Combien de doigts faut-il encore lever pour avoir la main pleine ?",
      5 - leves,
      `Une main pleine, c'est cinq. ${maj(L(leves))} doigt${leves > 1 ? "s sont levés" : " est levé"} : il faut en lever encore ${L(5 - leves)}. ${maj(L(leves))} et ${L(5 - leves)}, ça fait cinq.`,
      { kind: "constellation", variante: "doigts", nombre: leves, description: "une main, quelques doigts levés" },
    );
  }
  const n = entre(6, 10);
  if (Math.random() < 0.5) {
    return auxNombres(
      "La ligne du haut est pleine : c'est cinq. Combien de jetons y a-t-il sur la ligne du bas ?",
      n - 5,
      `En bas, il y a ${L(n - 5)} jeton${n - 5 > 1 ? "s" : ""}. Cinq, et encore ${L(n - 5)}, ça fait ${L(n)} : ${L(n)}, c'est cinq et ${L(n - 5)}.`,
      { kind: "base_dix", variante: "cadres", nombre: n, cadres: 1 },
    );
  }
  return auxNombres(
    `Pour montrer ${L(n)} avec tes doigts, tu lèves d'abord une main pleine. Combien de doigts faut-il lever sur l'autre main ?`,
    n - 5,
    `Une main pleine, c'est cinq. ${maj(L(n))}, c'est cinq et encore ${L(n - 5)} : on lève ${L(n - 5)} doigt${n - 5 > 1 ? "s" : ""} sur l'autre main.`,
    { kind: "constellation", variante: "doigts", nombre: 5, deuxMains: true, description: "une main pleine, l'autre fermée" },
  );
}

// ─── 4. Les doubles ───────────────────────────────────────────────────────────

const PAREILS: readonly AnimalCanvasId[] = ["coccinelle", "poussin", "poisson", "papillon", "escargot", "canard", "lapin", "chat", "oiseau", "grenouille"];

/** Deux groupes pareils de k animaux, côte à côte. */
function deuxGroupes(a: AnimalCanvasId, k: number): AnimauxCanvasData {
  return animauxCanvas({
    collections: [{ groupes: [{ animal: a, nombre: k }] }, { groupes: [{ animal: a, nombre: k }] }],
    taille: 40,
    description: `deux groupes pareils de ${mots(a)}`,
  });
}

function doubles(niv: Niveau): Q {
  if (niv === 3 && Math.random() < 0.5) {
    // Le double à l'envers : partager en deux groupes pareils.
    const a = unParmi(PAREILS);
    const k = entre(2, 5);
    const n = 2 * k;
    return auxNombres(
      `Il y a ${L(n)} ${mots(a)}. On fait deux groupes pareils, avec autant ${de(mots(a))} dans chaque groupe. Combien ${de(mots(a))} dans chaque groupe ?`,
      k,
      `${maj(L(k))} et ${L(k)}, ça fait ${L(n)} : dans chaque groupe, il y a ${L(k)} ${mots(a)}.`,
      animauxCanvas({ groupes: [{ animal: a, nombre: n }], colonnes: n > 6 ? 5 : n, taille: 40, description: `des ${mots(a)} à partager` }),
    );
  }
  if (niv === 3) {
    // Quatre et quatre, cinq et cinq : les deux dés pareils.
    const k = entre(4, 5);
    return auxNombres(
      `${maj(L(k))} et ${L(k)}, ça fait combien ?`,
      2 * k,
      `${maj(L(k))} et ${L(k)} font ${L(2 * k)}. C'est un double : deux fois le même nombre. On le sait par cœur, comme une comptine.`,
      { kind: "constellation", variante: "de", nombre: 2 * k, premier: k, description: "deux dés pareils" },
    );
  }
  const k = niv === 1 ? entre(1, 2) : entre(2, 3);
  const n = 2 * k;
  if (niv === 2 && Math.random() < 0.5) {
    const canvas: CanvasFigure = deuxGroupes(unParmi(PAREILS), k);
    return auxNombres(
      `${maj(L(k))} et ${L(k)}, ça fait combien ?`,
      n,
      `${maj(L(k))} et ${L(k)} font ${L(n)}. C'est un double : deux fois le même nombre. On le sait par cœur, comme une comptine.`,
      canvas,
    );
  }
  const a = unParmi(PAREILS);
  return auxNombres(
    k === 1
      ? `Il y a ${unUne(a)} ${FICHES[a].un.replace(/^une? /, "")} de chaque côté. Combien ${de(mots(a))} en tout ?`
      : `Il y a ${L(k)} ${mots(a)} de chaque côté. Combien ${de(mots(a))} en tout ?`,
    n,
    `${maj(L(k))} et ${L(k)}, ça fait ${L(n)}. ${surcompte(k, k).replace(/^./, (c) => c.toUpperCase())}.`,
    deuxGroupes(a, k),
  );
}

// ─── 5. Surcompter : le plus grand dans la tête ───────────────────────────────

const ENTREES: readonly { a: AnimalCanvasId; qui: string; ou: string; verbe: string }[] = [
  { a: "mouton", qui: "Le berger", ou: "dans la bergerie", verbe: "fait entrer" },
  { a: "poule", qui: "La fermière", ou: "dans le poulailler", verbe: "fait rentrer" },
  { a: "poisson", qui: "Le pêcheur", ou: "dans son seau", verbe: "pêche" },
  { a: "vache", qui: "Le fermier", ou: "dans l'étable", verbe: "fait entrer" },
  { a: "abeille", qui: "L'apicultrice", ou: "dans la ruche", verbe: "voit rentrer" },
  { a: "lapin", qui: "La vétérinaire", ou: "dans l'enclos", verbe: "fait entrer" },
  { a: "cochon", qui: "Le fermier", ou: "dans la porcherie", verbe: "fait entrer" },
  { a: "chien", qui: "La gardienne du refuge", ou: "dans le chenil", verbe: "fait entrer" },
];

function surcompter(niv: Niveau): Q {
  const e = unParmi(ENTREES);
  // ★1 : deux ou trois dans la tête, et encore un ; ★2 : jusqu'à six ; ★3 : jusqu'à douze.
  const grand = niv === 1 ? entre(2, 3) : niv === 2 ? entre(3, 5) : entre(5, 9);
  const ajout = niv === 1 ? 1 : niv === 2 ? entre(1, 6 - grand) : entre(1, 3);
  const total = grand + ajout;
  const fem = feminin(e.a);
  const verbe = e.a === "poisson" ? "pêche encore" : `${e.verbe} encore`;
  return auxNombres(
    `${maj(L(grand))} ${mots(e.a)} sont déjà ${e.ou} : on ne les voit plus. ${e.qui} en ${verbe} ${ajout === 1 ? unUne(e.a) : L(ajout)} : ${ajout === 1 ? (fem ? "la voici" : "le voici") : "les voici"}. Combien ${de(mots(e.a))} y a-t-il ${e.ou} maintenant ?`,
    total,
    `On ne recompte pas ${fem ? "celles" : "ceux"} qu'on ne voit plus : on met ${L(grand)} dans sa tête, et on continue avec ${ajout === 1 ? `${fem ? "celle" : "celui"} qu'on voit` : `${fem ? "celles" : "ceux"} qu'on voit`} : ${surcompte(grand, ajout)}. Il y en a ${L(total)} (${total}).`,
    animauxCanvas({
      groupes: [{ animal: e.a, nombre: ajout }],
      taille: 52,
      description: `des ${mots(e.a)} qui arrivent`,
    }),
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
    notionId: NOTION_DE[microId] ?? "composition",
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["gs", NOTION_DE[microId] ?? "composition", "canvas", "template"],
    generate: () => famille(difficulty),
  };
}

/** Trois étoiles par micro : ★1 avant 4 ans (jusqu'à 3, parfois 4), ★2 « 4 ans » (jusqu'à 6), ★3 « 5 ans » (jusqu'à 10, voire au-delà). */
function troisEtoiles(microId: string, hints: [string, string, string], famille: (niv: Niveau) => Q): TutorBankItemV4[] {
  return [gab(microId, 1, hints[0], famille), gab(microId, 2, hints[1], famille), gab(microId, 3, hints[2], famille)];
}

export const compositionGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_compo_composer", ["Compte une couleur, puis continue avec l'autre.", "Mets le plus grand groupe dans ta tête, puis continue.", "Compte une couleur, puis la suivante, sans t'arrêter."], composer),
  ...troisEtoiles("gs_compo_decomposer", ["Lève un doigt pour chaque animal caché.", "Mets dans ta tête ceux que tu vois, et continue jusqu'au total.", "Compte les cases vides."], decomposer),
  ...troisEtoiles("gs_compo_cinq", ["Une ligne pleine, c'est cinq.", "Une main pleine, c'est cinq.", "Une ligne pleine, ou une main pleine, c'est cinq."], cinq),
  ...troisEtoiles("gs_compo_doubles", ["Compte d'un côté, puis continue de l'autre.", "Deux fois le même nombre : un double.", "Un double : deux fois le même nombre."], doubles),
  ...troisEtoiles("gs_calcul_surcompter", ["Mets le nombre dans ta tête, puis continue.", "Ne recompte pas : mets le grand nombre dans ta tête.", "Grand nombre dans la tête, et lève un doigt pour chaque nouveau."], surcompter),
];
