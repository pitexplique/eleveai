// lib/tutor-v4/questionBank/cycle2/francais/illustrer.ts
//
// ⭐ 28/11/2026 — ESSAI DE FRANÇAIS CP → 6e. UN DESSIN À CHAQUE QUESTION DU
// CP AU CE2, comme au coach de maths (règle du 27/11, test d'un enfant de
// 6 ans : « toujours avec des objets »). Mesuré avant : 0 % des 23 000
// questions de français CP-CE2 avaient un dessin.
//
// Deux étages, posés seulement si la question n'a pas DÉJÀ son dessin :
//   1. un MOT DESSINABLE de l'énoncé (ou du mot dicté `aDicter`) devient son
//      dessin : « les chats » → trois chats, « une pomme » → une pomme. Le
//      pluriel se VOIT avant d'être une règle. Aucun mot n'est écrit sous le
//      dessin : il ne doit jamais souffler une orthographe.
//   2. sinon, un enfant de la troupe (Nina, Téo, Zoé, Ravi), calme, toujours
//      le même pour une micro-compétence.
//
// ⛔ On ne lit JAMAIS les propositions du QCM pour choisir le dessin : dans
// « Quel mot est un animal ? », dessiner le chat donnerait la réponse.
// ⛔ Les mots qui ont un autre sens (« orange » couleur, « tu souris ») ne sont
// dessinés qu'après un déterminant.

import type {
  AnimalCanvasId,
  AnimauxCanvasData,
  CanvasFigure,
  ObjetId,
  ObjetsCanvasData,
  PersonnageCanvasData,
  PersonnageId,
  TutorBankItemV4,
  TutorGeneratedQuestionV4,
} from "@/lib/tutor-v4/types";

type Dessin = { kind: "objets"; id: ObjetId } | { kind: "animaux"; id: AnimalCanvasId };

const OBJETS: Record<string, ObjetId> = {
  pomme: "pomme", banane: "banane", ananas: "ananas", orange: "orange", fraise: "fraise",
  ours: "ours", bateau: "bateau", verre: "verre", tasse: "tasse", livre: "livre",
  cartable: "cartable", "clé": "cle", clef: "cle", ballon: "ballon", voiture: "voiture",
  maison: "maison", chapeau: "chapeau", bouteille: "bouteille", bille: "bille",
  coquillage: "coquillage", caisse: "caisse", arbre: "arbre", fleur: "fleur",
  soleil: "soleil", nuage: "nuage", "étoile": "etoile",
};

const ANIMAUX: Record<string, AnimalCanvasId> = {
  chat: "chat", chien: "chien", poule: "poule", poussin: "poussin", canard: "canard",
  oiseau: "oiseau", poisson: "poisson", papillon: "papillon", coccinelle: "coccinelle",
  abeille: "abeille", fourmi: "fourmi", "araignée": "araignee", escargot: "escargot",
  tortue: "tortue", lapin: "lapin", souris: "souris", grenouille: "grenouille",
  vache: "vache", cochon: "cochon", mouton: "mouton", margouillat: "margouillat",
  tangue: "tangue",
};

/** Ces mots ont un autre sens : on ne les dessine qu'après un déterminant. */
const AMBIGUS = new Set(["orange", "souris", "livre", "tasse", "verre", "caisse"]);

const DETERMINANTS: Record<string, number> = {
  un: 1, une: 1, le: 1, la: 1, "l'": 1, mon: 1, ma: 1, ton: 1, ta: 1, son: 1, sa: 1, ce: 1, cet: 1, cette: 1,
  les: 3, des: 3, mes: 3, tes: 3, ses: 3, ces: 3, deux: 2, trois: 3, quatre: 4, cinq: 5,
};

function singulier(mot: string): { base: string; pluriel: boolean } {
  if (OBJETS[mot] || ANIMAUX[mot]) return { base: mot, pluriel: false };
  if (mot.endsWith("eaux") && (OBJETS[mot.slice(0, -1)] || ANIMAUX[mot.slice(0, -1)])) return { base: mot.slice(0, -1), pluriel: true };
  if (mot.endsWith("x") && (OBJETS[mot.slice(0, -1)] || ANIMAUX[mot.slice(0, -1)])) return { base: mot.slice(0, -1), pluriel: true };
  if (mot.endsWith("s") && (OBJETS[mot.slice(0, -1)] || ANIMAUX[mot.slice(0, -1)])) return { base: mot.slice(0, -1), pluriel: true };
  return { base: "", pluriel: false };
}

/** Les mots dessinables d'un texte, dans l'ordre, avec leur nombre. */
export function motsDessinables(texte: string): { dessin: Dessin; nombre: number }[] {
  const mots = texte
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/\b([ldjmtsnc])'/g, "$1' ")
    .split(/[^\p{L}']+/u)
    .filter(Boolean);
  const vus = new Set<string>();
  const out: { dessin: Dessin; nombre: number }[] = [];
  mots.forEach((mot, i) => {
    const { base, pluriel } = singulier(mot);
    if (!base || vus.has(base)) return;
    const avant = mots[i - 1] ?? "";
    const det = DETERMINANTS[avant];
    if (AMBIGUS.has(base) && det === undefined) return;
    vus.add(base);
    const nombre = det !== undefined ? (det === 1 && pluriel ? 3 : det) : pluriel ? 3 : 1;
    const dessin: Dessin = OBJETS[base]
      ? { kind: "objets", id: OBJETS[base] }
      : { kind: "animaux", id: ANIMAUX[base] };
    out.push({ dessin, nombre: Math.min(5, Math.max(1, nombre)) });
  });
  return out;
}

const TROUPE: PersonnageId[] = ["nina", "teo", "zoe", "ravi"];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Le dessin d'une question, ou `undefined` si elle en a déjà un. */
export function dessinPourQuestion(
  microId: string,
  q: { text: string; canvas?: CanvasFigure; aDicter?: string },
): CanvasFigure | undefined {
  if (q.canvas) return undefined;
  /* Les textes à lire (« Lis ce texte : … ») sont longs : on n'y prend que le
     premier mot dessinable, pour ne pas couvrir l'écran d'images. */
  const trouves = motsDessinables(`${q.aDicter ?? ""} ${q.text}`);
  if (trouves.length) {
    const premier = trouves[0].dessin.kind;
    const memes = trouves.filter((t) => t.dessin.kind === premier).slice(0, 3);
    if (premier === "objets") {
      const fig: ObjetsCanvasData = {
        kind: "objets",
        mode: "couleur",
        elements: memes.map((t) => ({ quoi: (t.dessin as { id: ObjetId }).id, nombre: t.nombre })),
      };
      return fig;
    }
    const fig: AnimauxCanvasData = {
      kind: "animaux",
      mode: "couleur",
      melange: false,
      taille: 56,
      groupes: memes.map((t) => ({ animal: (t.dessin as { id: AnimalCanvasId }).id, nombre: t.nombre })),
      description: "Le dessin de la question",
    };
    return fig;
  }
  const h = hash(microId);
  const fig: PersonnageCanvasData = {
    kind: "personnage",
    personnage: TROUPE[h % TROUPE.length],
    pose: (["debout", "montre", "assis"] as const)[(h >> 3) % 3],
    expression: /\?\s*$/.test(q.text.trim()) ? "pense" : "sourire",
    mode: "couleur",
    size: { width: 170 },
  };
  return fig;
}

/** Pose un dessin sur chaque question d'une banque de français du cycle 2. */
export function illustrerCycle2Francais(bank: TutorBankItemV4[]): TutorBankItemV4[] {
  return bank.map((item) => {
    if (item.kind === "fixed") {
      const canvas = dessinPourQuestion(item.microId, item);
      return canvas ? { ...item, canvas } : item;
    }
    const generate = item.generate;
    return {
      ...item,
      generate: (ctx) => {
        const q: TutorGeneratedQuestionV4 = generate(ctx);
        const canvas = dessinPourQuestion(item.microId, q);
        return canvas ? { ...q, canvas } : q;
      },
    };
  });
}
