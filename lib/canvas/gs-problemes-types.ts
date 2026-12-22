// lib/canvas/gs-problemes-types.ts
//
// ⭐ 15/12/2026 — GRANDE SECTION : les dessins des problèmes, des longueurs et
// des masses (manim/PLAN-grande-section.md, §3 E et G).
//   • `gs_scene` (GsSceneCanvas.tsx) : des tas d'objets ou d'animaux, posés
//     dans des boîtes (ouvertes ou FERMÉES : on ne voit plus ce qu'il y a
//     dedans), des assiettes, des nids, des paniers ; une flèche quand des
//     objets ARRIVENT ou PARTENT ; la bande numérique et son pion.
//   • `gs_grandeurs` (GsGrandeursCanvas.tsx) : des bandes (rubans, crayons,
//     serpents, bancs) de longueurs entières, posées au même départ ou non,
//     la bande témoin ; des balances de Roberval qui penchent du côté lourd.
// ⛔ Le dessin n'écrit JAMAIS la réponse : aucun nombre, sauf les cases de la
// bande numérique (c'est l'outil de l'enfant), et aucune masse ni longueur.

import type { AnimalId } from "@/lib/canvas/animaux/dessins";

// ─── La scène d'un problème ───────────────────────────────────────────────────

/** Les objets dessinés de la GS (en plus des animaux de `lib/canvas/animaux`). */
export type GsObjetId =
  | "bille" | "cube" | "jeton" | "gateau" | "pomme" | "fraise" | "carotte"
  | "oeuf" | "bonbon" | "ballon" | "fleur" | "velo" | "poupee" | "enfant"
  | "biscuit" | "os" | "chapeau";

export type GsChose = AnimalId | GsObjetId;

export type GsTas = {
  chose: GsChose;
  nombre: number;
  /** La couleur principale, seulement quand elle aide à nommer (« les billes bleues »). */
  couleur?: string;
};

export type GsZone = {
  /** Écrit sous la zone, pour l'adulte (« Lou », « dans la cour »). Jamais un nombre. */
  nom?: string;
  /** `boite_fermee` : la boîte est fermée, son contenu NE SE VOIT PAS. */
  contenant?: "boite" | "boite_fermee" | "assiette" | "nid" | "panier";
  tas: GsTas[];
  /** `arrive` : une flèche de cette zone vers la précédente (ils arrivent).
   *  `part` : une flèche de la précédente vers celle-ci, objets pâlis (ils s'en vont). */
  mouvement?: "arrive" | "part";
  /** Objets par ligne dans la zone (défaut : 5, 3 dans une assiette). */
  colonnes?: number;
  /** Vrac : objets légèrement décalés (il faut pointer pour compter). */
  vrac?: boolean;
};

export type GsSceneCanvasData = {
  kind: "gs_scene";
  zones?: GsZone[];
  /** La bande numérique de 1 à `jusqua` (≤ 12), le pion sur la case `pion`. */
  bande?: { jusqua: number; pion?: number; couleurPion?: string };
  /** Côté d'un objet en px (défaut 40). */
  taille?: number;
  /** Une zone par ligne, toutes calées à gauche : les rangées s'alignent
   *  (un objet en face de chaque objet : « combien en manque-t-il ? »). */
  empiler?: boolean;
  graine?: number;
  /** Texte lu par les lecteurs d'écran ; jamais la réponse. */
  description?: string;
};

// ─── Longueurs et masses ──────────────────────────────────────────────────────

export type GsBande = {
  couleur: string;
  /** En unités (1 à 12) ; jamais écrite. */
  longueur: number;
  /** Décalage du départ, en unités (défaut 0 : même départ). */
  depart?: number;
  /** La bande témoin : papier blanc hachuré. */
  temoin?: boolean;
  /** Une marche VIDE de l'escalier : seulement un point d'interrogation au départ. */
  vide?: boolean;
};

export type GsPanneau = { nom?: string; bandes: GsBande[] };

export type GsPoidsId =
  | "plume" | "ballon" | "cerise" | "fraise" | "nounours" | "pomme" | "orange"
  | "livre" | "caillou" | "brique" | "ananas" | "citrouille" | "pasteque"
  | "sac_coton" | "sac_sable" | "paquet";

/** ⭐ 22/12/2026 — les SOLIDES, en vrais objets du quotidien (jamais un solide
 *  géométrique en perspective, BO) : des boules, des cubes, des cylindres, un pavé. */
export type GsSolideId = "balle" | "bille" | "de" | "cube_bois" | "glacon" | "conserve" | "rouleau" | "bougie" | "boite_chaussures";

export type GsPoids = {
  objet: GsPoidsId | GsSolideId;
  /** Échelle du dessin (défaut 1 ; 0,6 petit, 1,5 gros). La taille ne dit pas la masse. */
  taille?: number;
  /** Pour `paquet` : la couleur qui le nomme. */
  couleur?: string;
};

export type GsBalance = {
  gauche: GsPoids[];
  droite: GsPoids[];
  /** Le côté qui descend ; `egal` : le fléau reste droit. */
  penche: "gauche" | "droite" | "egal";
};

/** ⭐ 22/12/2026 — un récipient vu de FACE, rempli jusqu'à `niveau` (plein, vide,
 *  le plus rempli). Demandé par les programmes du Maroc, du Sénégal et de la
 *  Côte d'Ivoire ; la contenance n'est pas au programme français de maternelle. */
export type GsVerre = {
  /** De 0 (vide) à 1 (plein) ; jamais écrit. */
  niveau: number;
  recipient?: "verre" | "bouteille" | "seau" | "bocal";
  /** La couleur de ce qu'il y a dedans (jus, eau, sable…). */
  liquide?: string;
  /** Largeur relative (défaut 1 ; 0,6 étroit, 1,5 large) : même hauteur, pas même contenance. */
  largeur?: number;
};

export type GsGrandeursCanvasData = {
  kind: "gs_grandeurs";
  /** L'aspect des bandes. */
  objet?: "ruban" | "crayon" | "serpent" | "banc";
  /** Les bandes, par panneaux à la MÊME échelle (un panneau = un lieu). */
  panneaux?: GsPanneau[];
  /** Un objet seul, petit, pour un bouton de réponse (la couleur le nomme). */
  pastille?: { couleur: string };
  balances?: GsBalance[];
  /** Des objets seuls, posés sur la table (bouton de réponse). */
  poids?: GsPoids[];
  /** Des récipients posés sur la table, à la même échelle. */
  verres?: GsVerre[];
  /** Un cadre coloré autour des récipients : le choix se nomme « le cadre rouge ». */
  cadre?: string;
  description?: string;
};
