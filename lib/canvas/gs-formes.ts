// lib/canvas/gs-formes.ts
//
// ─── LES FORMES, LES COLLIERS ET LES SONS (grande section, 15/12/2026) ───────
// Le type du canvas `gs_formes` (dessin : `GsFormesCanvas.tsx`), pour les
// notions « Les formes » et « Les motifs » du coach de GS
// (manim/PLAN-grande-section.md, §1 et §3 F, H). Quatre dispositions :
//   • `rangee`  : des éléments alignés (un motif, une boîte de pièces) ;
//   • `collier` : les mêmes, enfilés sur un fil (les perles) ;
//   • `vrac`    : éparpillés, chacun dans sa case, légèrement décalés (trier,
//                 classer) ; `graine` fixe le décalage ;
//   • `libre`   : chaque pièce à sa place, en CASES (`x`, `y`, `largeur`,
//                 `hauteur`, ou les `sommets` d'un triangle) : les puzzles,
//                 les pavages, la pièce qui manque (`trou`).
// ⭐ BO : carré, rectangle, triangle, DISQUE (jamais « rond »), montrés dans
// toutes les orientations, carrés penchés, triangles quelconques.
// ⛔ AUCUN SOLIDE EN PERSPECTIVE : tout est plat, vu de face.
// ⛔ Le dessin n'écrit JAMAIS la réponse : un élément cherché est `cache`
// (un gobelet « ? ») ou `vide` (une case en pointillés « ? »).

import type { AnimalId } from "./animaux/dessins";

export type GsFormeId =
  | "carre"
  | "rectangle"
  | "triangle"
  | "disque"
  | "perle"
  | "etoile"
  | "coeur"
  // Les sons d'un motif sonore, en image :
  | "mains" // clap : on tape dans les mains
  | "tambour" // boum : on tape sur le tambour
  | "pied"; // tap : on tape du pied

export type GsFormeElement = {
  forme: GsFormeId;
  /** Couleur de remplissage (défaut : une teinte par forme). */
  couleur?: string;
  /** Échelle dans sa case, 1 = toute la case (défaut 0.78). Rangée, collier, vrac. */
  taille?: number;
  /** Rotation en degrés (sens des aiguilles d'une montre). */
  rotation?: number;
  /** Rectangle : longueur / largeur (défaut 1.8). */
  allonge?: number;
  /** Triangle quelconque : trois sommets. Rangée, vrac : dans la boite unité
   *  [-0.5 ; 0.5]². Libre : en cases, absolus. */
  sommets?: [number, number][];
  /** La forme n'est pas fermée (un côté s'arrête avant le sommet) : ce n'est
   *  donc PAS un triangle ni un carré. Dessinée en trait seul. */
  ouvert?: boolean;
  /** Caché sous un gobelet gris marqué « ? » (la perle cachée). */
  cache?: boolean;
  /** Une case en pointillés marquée « ? » : ce qui vient après. */
  vide?: boolean;
  /** Un petit animal dessiné SOUS l'élément : le repère que l'on touche
   *  (« touche l'animal sous la perle qui casse la règle »). */
  repere?: AnimalId;
  // ─── Disposition `libre` (en cases) ───
  /** Centre de la pièce. */
  x?: number;
  y?: number;
  /** Largeur et hauteur de la pièce (le diamètre pour un disque). */
  largeur?: number;
  hauteur?: number;
  /** La pièce manque : seul son contour en pointillés reste. */
  trou?: boolean;
};

export type GsFormesCanvasData = {
  kind: "gs_formes";
  disposition?: "rangee" | "collier" | "vrac" | "libre";
  elements: GsFormeElement[];
  /** `vrac` : éléments par ligne (défaut 4). */
  colonnes?: number;
  /** `libre` : la taille de la zone, en cases. */
  grille?: { largeur: number; hauteur: number };
  /** Côté d'une case en px (défaut 56). */
  case?: number;
  /** Un cadre coloré autour du dessin : les choix se nomment « le cadre rouge ». */
  cadre?: string;
  /** `vrac` : fixe le petit décalage de chaque élément. */
  graine?: number;
  /** Texte lu par les lecteurs d'écran ; jamais la réponse. */
  description?: string;
};
