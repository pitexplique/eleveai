// lib/tutor-v4/questionBank/gs/maths/partage.bank.ts
//
// ⭐ 15/12/2026 — Grande section, notion « Partager et grouper » (`partage`).
// Frédéric : « lance tout le coach de GS ». Plan : manim/PLAN-grande-section.md
// (§1, §3 E, §4). Règles communes : en tête de quantite.bank.ts.
//
// PÉRIMÈTRE BO (n° 41 du 31/10/2024, problèmes « à partir de 5 ans ») :
//   — GROUPEMENT : autant dans chaque assiette, combien en tout ? (et, à ★3,
//     combien de boîtes pour tout ranger ?) ;
//   — PARTAGE équitable, « avec reste » à ★3 : on distribue un par un, on
//     s'arrête quand il n'y en a plus assez pour tout le monde ;
//   — DÉPLACEMENT sur la bande numérique : d'où est parti le pion ?
//   — ⛔ aucun signe ni écriture « 3 × 2 », « 6 ÷ 2 » ; ⛔ jamais 0 comme
//     réponse (le reste vaut toujours au moins un) ;
//   — étoiles = âges du BO (recalées le 16/12, « recale 3 puis 6 puis 10 ») :
//     ★1 « avant 4 ans », jusqu'à TROIS (parfois quatre) : deux ou trois
//     assiettes d'UN gâteau, deux gâteaux pour deux poupées, le pion avance
//     d'une case sur une bande de 4 ; ★2 « à partir de 4 ans », jusqu'à SIX ;
//     ★3 « à partir de 5 ans », jusqu'à DIX (parfois douze) : c'est là que
//     viennent le groupement à l'envers (« combien de boîtes ? ») et le
//     partage AVEC RESTE, qui n'ont pas de sens avec trois objets ;
//   — la correction dit le GESTE : « un pour toi, un pour toi… », « 2, et
//     encore 2, ça fait 4 », jamais une opération.

import type { GsChose, GsObjetId, GsZone } from "@/lib/canvas/gs-problemes-types";
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import {
  auxNombres,
  COULEURS,
  de,
  des,
  entre,
  EN_LETTRES,
  feminin,
  maj,
  nom,
  un,
  scene,
  tas,
  troisEtoiles,
  unParmi,
  type Niveau,
  type Q,
} from "./outils-problemes";

/** « 2, et encore 2, ça fait 4, et encore 2, ça fait 6. » */
function parPaquets(par: number, paquets: number): string {
  const etapes = [String(par)];
  for (let k = 2; k <= paquets; k++) etapes.push(`et encore ${par}, ça fait ${par * k}`);
  return `${etapes.join(", ")}.`;
}

// ─── 1. Autant dans chaque assiette (le groupement) ───────────────────────────

type Rangement = {
  contenant: NonNullable<GsZone["contenant"]>;
  /** « assiettes », « nids », « boîtes », « paniers ». */
  lesContenants: string;
  /** « sur chaque assiette », « dans chaque nid ». */
  dansChaque: string;
  choses: readonly GsObjetId[];
  /** Qui range, pour ★3 : « Le pâtissier range … ». */
  qui: string;
  verbe: string;
};
const RANGEMENTS: readonly Rangement[] = [
  { contenant: "assiette", lesContenants: "assiettes", dansChaque: "sur chaque assiette", choses: ["gateau", "fraise", "biscuit"], qui: "Le pâtissier", verbe: "pose" },
  { contenant: "nid", lesContenants: "nids", dansChaque: "dans chaque nid", choses: ["oeuf"], qui: "La fermière", verbe: "range" },
  { contenant: "boite", lesContenants: "boîtes", dansChaque: "dans chaque boîte", choses: ["bille", "cube", "bonbon"], qui: "La maîtresse", verbe: "range" },
  { contenant: "panier", lesContenants: "paniers", dansChaque: "dans chaque panier", choses: ["pomme", "carotte"], qui: "Le jardinier", verbe: "met" },
];

function groupement(niv: Niveau): Q {
  const r = unParmi(RANGEMENTS);
  const c = unParmi(r.choses);
  if (niv === 3 && Math.random() < 0.5) {
    // ★3 : le groupement à l'envers. Combien de boîtes pour tout ranger ?
    const [total, par] = unParmi([[6, 2], [8, 2], [10, 2], [6, 3], [9, 3], [8, 4], [10, 5], [12, 2], [12, 3]] as const);
    const paquets = total / par;
    const lesContenants = r.contenant === "nid" ? "boîtes" : r.lesContenants;
    const dansChaque = r.contenant === "nid" ? "dans chaque boîte" : r.dansChaque;
    return auxNombres(
      `${r.qui} ${r.verbe} ces ${total} ${des(c)} : ${par} ${dansChaque}. Combien ${de(lesContenants)} lui faut-il ?`,
      paquets,
      `On fait des paquets de ${par} jusqu'à ce qu'il n'en reste plus : ${parPaquets(par, paquets)} On a fait ${paquets} paquets : il faut ${paquets} ${lesContenants}.`,
      scene([tas(c, total, { colonnes: total > 10 ? 6 : 5, vrac: true })], { taille: 38, description: `des ${des(c)} à ranger dans des ${lesContenants}` }),
    );
  }
  const [paquets, par] =
    niv === 1
      ? unParmi([[2, 1], [3, 1], [2, 1], [3, 1], [2, 2]] as const)
      : niv === 2
        ? unParmi([[2, 2], [3, 2], [2, 3]] as const)
        : unParmi([[4, 2], [5, 2], [3, 3], [2, 4], [2, 5]] as const);
  const total = paquets * par;
  return auxNombres(
    `Il y a ${paquets} ${r.lesContenants}. ${maj(r.dansChaque)}, il y a ${par === 1 ? un(c) : `${par} ${des(c)}`}. Combien ${de(des(c))} en tout ?`,
    total,
    `On compte ${r.lesContenants.replace(/s$/, "")} après ${r.lesContenants.replace(/s$/, "")} : ${parPaquets(par, paquets)} En tout, ${total} ${des(c)}.`,
    scene(
      Array.from({ length: paquets }, () => tas(c, par, { contenant: r.contenant, colonnes: par <= 3 ? par : 3 })),
      { taille: 34, description: `${paquets} ${r.lesContenants} pleins de ${des(c)}` },
    ),
  );
}

// ─── 2. Partager pareil (avec un reste à ★3) ──────────────────────────────────

type Partage = { qui: GsChose; quoi: GsObjetId };
const PARTAGES: readonly Partage[] = [
  { qui: "lapin", quoi: "carotte" },
  { qui: "chien", quoi: "os" },
  { qui: "poupee", quoi: "gateau" },
  { qui: "enfant", quoi: "biscuit" },
  { qui: "enfant", quoi: "bille" },
  { qui: "cochon", quoi: "pomme" },
  { qui: "poupee", quoi: "fraise" },
];

function partage(niv: Niveau): Q {
  const p = unParmi(PARTAGES);
  // ★3 : une fois sur deux, le partage AVEC RESTE (il en reste toujours au moins un).
  const avecReste = niv === 3 && Math.random() < 0.5;
  const [total, parts] =
    niv === 1
      ? unParmi([[2, 2], [3, 3], [2, 2], [4, 2]] as const)
      : niv === 2
        ? unParmi([[4, 2], [6, 2], [6, 3]] as const)
        : avecReste
          ? unParmi([[5, 2], [7, 2], [9, 2], [7, 3], [8, 3], [10, 3], [11, 2]] as const)
          : unParmi([[8, 2], [10, 2], [9, 3], [8, 4], [10, 5]] as const);
  const chacun = Math.floor(total / parts);
  const reste = total % parts;
  const lesQui = `les ${des(p.qui)}`;
  const dessin = scene(
    [tas(p.quoi, total, { colonnes: 6, vrac: niv >= 2 }), tas(p.qui, parts, { colonnes: parts, nom: lesQui })],
    { taille: 38, description: `des ${des(p.quoi)} à partager entre ${parts} ${des(p.qui)}` },
  );
  const geste = `On donne ${feminin(p.quoi) ? "une" : "un"} ${nom(p.quoi)} à chaque ${nom(p.qui)}, ${feminin(p.qui) ? "chacune" : "chacun"} son tour, puis on recommence.`;
  const chaque = `chaque ${nom(p.qui)}`;
  if (!avecReste) {
    return auxNombres(
      `Il faut partager ces ${des(p.quoi)} entre les ${parts} ${des(p.qui)}. ${maj(chaque)} doit en avoir autant. Combien ${de(des(p.quoi))} pour ${chaque} ?`,
      chacun,
      `${geste} Quand il n'en reste plus, ${chaque} en a ${chacun}. ${maj(chacun === 1 ? (feminin(p.quoi) ? "une" : "un") : EN_LETTRES[chacun])} pour ${chaque} : c'est pareil pour ${feminin(p.qui) ? "toutes" : "tous"}.`,
      dessin,
    );
  }
  const demandeReste = Math.random() < 0.5;
  return auxNombres(
    demandeReste
      ? `On partage ces ${des(p.quoi)} entre les ${parts} ${des(p.qui)}. ${maj(chaque)} doit en avoir autant, sans rien couper. Combien en reste-t-il à la fin ?`
      : `On partage ces ${des(p.quoi)} entre les ${parts} ${des(p.qui)}. ${maj(chaque)} doit en avoir autant, sans rien couper. Combien ${de(des(p.quoi))} pour ${chaque} ?`,
    demandeReste ? reste : chacun,
    `${geste} Quand il n'y en a plus assez pour tout le monde, on s'arrête. ${maj(chaque)} en a ${chacun}, et il en reste ${reste}.`,
    dessin,
  );
}

// ─── 3. D'où est parti le pion ? (le déplacement sur la bande) ────────────────

function depart(niv: Niveau): Q {
  const couleur = unParmi(COULEURS);
  const pion = `le pion ${couleur.m}`;
  if (niv === 3 && Math.random() < 0.5) {
    // ★3 : il a RECULÉ (on dit « reculé », il faut avancer pour retrouver le départ).
    const k = entre(2, 4);
    const arrivee = entre(2, 10 - k);
    const dep = arrivee + k;
    return auxNombres(
      `${maj(pion)} a reculé de ${k} cases. Il est arrivé ici. Sur quelle case était-il au départ ?`,
      dep,
      `Il a reculé : pour retrouver son départ, on fait le chemin à l'envers, en avançant de ${k} cases depuis la case ${arrivee}. On arrive sur la case ${dep}.`,
      scene([], { bande: { jusqua: 10, pion: arrivee, couleurPion: couleur.hex }, description: "une bande numérique et un pion" }),
    );
  }
  const jusqua = niv === 1 ? 4 : niv === 2 ? 6 : Math.random() < 0.8 ? 10 : 12;
  const k = niv === 1 ? 1 : niv === 2 ? entre(1, 2) : entre(2, 5);
  const arrivee = entre(k + 1, jusqua);
  const dep = arrivee - k;
  return auxNombres(
    `${maj(pion)} a avancé de ${k === 1 ? "une case" : `${k} cases`}. Il est arrivé ici. Sur quelle case était-il au départ ?`,
    dep,
    `Pour retrouver son départ, on fait le chemin à l'envers : on recule de ${k === 1 ? "une case" : `${k} cases`} depuis la case ${arrivee}. On arrive sur la case ${dep}.`,
    scene([], { bande: { jusqua, pion: arrivee, couleurPion: couleur.hex }, description: "une bande numérique et un pion" }),
  );
}

// ─── Les gabarits ─────────────────────────────────────────────────────────────

export const partageGsBank: TutorBankItemV4[] = [
  ...troisEtoiles("gs_pb_groupement", ["Compte ce qu'il y a dans chaque assiette, puis continue.", "Compte paquet après paquet, sans recommencer.", "Fais des paquets jusqu'à ce qu'il n'en reste plus."], groupement),
  ...troisEtoiles("gs_pb_partage", ["Un pour chacun, puis on recommence.", "Un pour chacun, chacun son tour, jusqu'au bout.", "Arrête-toi quand il n'y en a plus assez pour tout le monde."], partage),
  ...troisEtoiles("gs_pb_depart", ["Fais le chemin à l'envers : recule.", "Fais le chemin à l'envers : recule d'autant de cases.", "Écoute bien : il a avancé ou reculé ?"], depart),
];
