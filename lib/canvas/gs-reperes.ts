// lib/canvas/gs-reperes.ts
//
// ⭐ 15/12/2026 — GRANDE SECTION, « Se repérer dans l'espace » et « Le temps :
// dates et durées ». Les types des deux dessins (`gs_espace`, `gs_temps`) et
// les données qu'ils partagent avec les banques (jours, mois, couleurs des
// jours, étapes des petites histoires). Dessins : `GsEspaceCanvas.tsx`,
// `GsTempsCanvas.tsx`. Banques : `questionBank/gs/maths/reperes.bank.ts`,
// `temps.bank.ts`. Source : BO n° 41 du 31/10/2024, « Se repérer dans le temps
// et l'espace », colonnes « à partir de 4 ans » et « à partir de 5 ans ».
//
// ⛔ L'enfant ne lit pas : aucun dessin n'écrit la réponse. Seuls les noms des
// jours et des mois sont écrits (sur le train de la semaine et le tableau de la
// date), comme dans la classe, avec la couleur du jour pour qui ne lit pas.

import type { AnimalId } from "@/lib/canvas/animaux/dessins";

// ─── L'espace ─────────────────────────────────────────────────────────────────

/** Les petits objets dessinés par `GsEspaceCanvas` (boîte de 60 × 60). */
export type GsObjetId =
  | "ballon" | "pomme" | "fleur" | "livre" | "carotte" | "etoile" | "glace"
  | "maison" | "arbre" | "gateau" | "parapluie" | "bonnet";

/** Un animal de la bibliothèque, ou un de ces objets. */
export type GsChose = AnimalId | GsObjetId;

export const GS_OBJETS: readonly GsObjetId[] = [
  "ballon", "pomme", "fleur", "livre", "carotte", "etoile", "glace", "maison", "arbre", "gateau", "parapluie", "bonnet",
];

/** Le nom dit par la voix, avec son article défini. */
export const NOM_OBJET: Record<GsObjetId, string> = {
  ballon: "le ballon", pomme: "la pomme", fleur: "la fleur", livre: "le livre", carotte: "la carotte",
  etoile: "l'étoile", glace: "la glace", maison: "la maison", arbre: "l'arbre", gateau: "le gâteau",
  parapluie: "le parapluie", bonnet: "le bonnet",
};

/** « à côté » : à gauche ou à droite du support, sur le sol. */
export type GsPosition = "sur" | "sous" | "devant" | "derriere" | "cote_gauche" | "cote_droite";
export type GsDirection = "haut" | "bas" | "gauche" | "droite";

export type GsEspaceCanvasData =
  /** Une table ou une boîte, et des animaux placés autour (sur, sous, devant…). */
  | { kind: "gs_espace"; variante: "scene"; support: "table" | "caisse"; places: { chose: GsChose; position: GsPosition }[]; description?: string }
  /** Une file, de gauche à droite (entre, au milieu). */
  | { kind: "gs_espace"; variante: "file"; choses: GsChose[]; description?: string }
  /** Un enfant vu DE DOS : sa gauche est la gauche de celui qui regarde. */
  | {
      kind: "gs_espace"; variante: "dos"; enfant: "fille" | "garcon";
      mainGauche?: GsChose; mainDroite?: GsChose; aGauche?: GsChose; aDroite?: GsChose; devant?: GsChose;
      description?: string;
    }
  /** Un carrefour vu de derrière l'enfant : à gauche, tout droit, à droite. */
  | { kind: "gs_espace"; variante: "carrefour"; enfant: "fille" | "garcon"; gauche: GsChose; toutDroit: GsChose; droite: GsChose; description?: string }
  /** Un tableau à cases (x de gauche à droite, y de haut en bas, depuis 0), un pion, des objets, des flèches. */
  | {
      kind: "gs_espace"; variante: "quadrillage"; colonnes: number; lignes: number;
      pion: { chose: GsChose; x: number; y: number };
      choses: { chose: GsChose; x: number; y: number }[];
      fleches?: GsDirection[];
      description?: string;
    }
  /** Seulement une rangée de flèches, dans un cadre de couleur (réponse en images). */
  | { kind: "gs_espace"; variante: "fleches"; fleches: GsDirection[]; couleur: string; description?: string }
  /** Un seul animal ou objet (réponse en images). */
  | { kind: "gs_espace"; variante: "chose"; chose: GsChose; description?: string };

// ─── Le temps ─────────────────────────────────────────────────────────────────

/** Les jours, du lundi au dimanche. */
export const JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"] as const;
/** Une couleur par jour, comme sur les étiquettes de la classe (pour qui ne lit pas encore). */
export const COULEURS_JOURS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6", "#ec4899"] as const;
export const MOIS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
] as const;

export type GsSaison = "hiver" | "printemps" | "ete" | "automne";
export const NOM_SAISON: Record<GsSaison, string> = { hiver: "l'hiver", printemps: "le printemps", ete: "l'été", automne: "l'automne" };
/** Le petit dessin d'un mois sur le tableau de la date (hémisphère nord). */
export function saisonDuMois(m: number): GsSaison {
  if (m === 11 || m <= 1) return "hiver";
  if (m <= 4) return "printemps";
  if (m <= 7) return "ete";
  return "automne";
}

/** Les petites histoires en trois images : d'abord, ensuite, enfin. */
export type GsHistoire = "fleur" | "bonhomme" | "poussin" | "gateau" | "tour" | "pomme";
export const ETAPES: Record<GsHistoire, readonly [string, string, string]> = {
  fleur: ["la graine dans la terre", "la petite pousse", "la grande fleur"],
  bonhomme: ["la boule de neige", "le bonhomme de neige", "le bonhomme qui a fondu"],
  poussin: ["l'œuf", "l'œuf qui craque", "le poussin"],
  gateau: ["la pâte dans le bol", "le gâteau dans le four", "le gâteau avec les bougies"],
  tour: ["un seul cube", "la petite tour", "la grande tour"],
  pomme: ["la pomme entière", "la pomme croquée", "le trognon"],
};

/** Des moments vécus, rangés de très court (1) à très long (5). */
export type GsActivite = "clin" | "bougies" | "mains" | "dents" | "dessin_anime" | "repas" | "recreation" | "nuit" | "vacances";
export const ACTIVITES: Record<GsActivite, { nom: string; duree: number }> = {
  clin: { nom: "cligner des yeux", duree: 1 },
  bougies: { nom: "souffler les bougies", duree: 1 },
  mains: { nom: "se laver les mains", duree: 2 },
  dents: { nom: "se brosser les dents", duree: 2 },
  dessin_anime: { nom: "regarder un dessin animé", duree: 3 },
  repas: { nom: "manger le repas", duree: 3 },
  recreation: { nom: "jouer à la récréation", duree: 3 },
  nuit: { nom: "dormir toute la nuit", duree: 4 },
  vacances: { nom: "partir en vacances", duree: 5 },
};

export type GsTenue = "froid" | "chaud" | "pluie";

export type GsTempsCanvasData =
  /** Une image d'une petite histoire (0 = d'abord, 1 = ensuite, 2 = enfin). */
  | { kind: "gs_temps"; variante: "etape"; histoire: GsHistoire; etape: 0 | 1 | 2; description?: string }
  /** Trois images côte à côte, dans l'ordre donné ; `cache` remplace une case par « ? ». */
  | { kind: "gs_temps"; variante: "frise"; histoire: GsHistoire; ordre: number[]; cache?: number; couleur?: string; description?: string }
  /** Le train des sept jours (0 = lundi) ; `aujourdhui` porte l'étoile, `cache` montre « ? ». */
  | { kind: "gs_temps"; variante: "semaine"; aujourdhui?: number; cache?: number; description?: string }
  /** Le tableau de la date, comme au tableau de la classe (jour 0 = lundi, mois 0 = janvier). */
  | { kind: "gs_temps"; variante: "date"; jour: number; numero: number; mois: number; couleur?: string; description?: string }
  /** Un paysage de saison : le ciel, l'arbre, le sol, un enfant habillé pour le temps qu'il fait. */
  | { kind: "gs_temps"; variante: "saison"; saison: GsSaison; description?: string }
  /** L'arbre seul, à une saison. */
  | { kind: "gs_temps"; variante: "arbre"; saison: GsSaison; description?: string }
  /** Un enfant habillé pour le froid, le chaud ou la pluie. */
  | { kind: "gs_temps"; variante: "habits"; tenue: GsTenue; description?: string }
  /** Un moment vécu (dormir, se laver les mains…). */
  | { kind: "gs_temps"; variante: "activite"; activite: GsActivite; description?: string }
  /** Un sablier : `reste` = la part du sable encore en haut (0 = fini, 1 = on vient de le retourner). */
  | { kind: "gs_temps"; variante: "sablier"; reste: number; couleur?: string; description?: string };
