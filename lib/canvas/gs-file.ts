// lib/canvas/gs-file.ts
//
// ─── LA FILE, LA BANDE ET LA PISTE (grande section, 15/12/2026) ──────────────
// Le type du canvas `gs_file` (dessin : `GsFileCanvas.tsx`). Une rangée de
// cases, trois façons de la montrer :
//   • `file`  : des animaux qui font la queue devant une PORTE (le départ).
//               Le BO : « premier, deuxième, dernier, avant-dernier » ; « on
//               change le point de départ ou le sens » → la porte change de côté.
//   • `bande` : la bande numérique de la classe (1 à 10, « voire au-delà »),
//               cases jointives ; une case vide se retrouve.
//   • `piste` : la piste du jeu de l'oie : un PION sur une case, le DÉ à côté.
//               « Avancer, c'est ajouter ; reculer, c'est retirer. »
// ⛔ Le dessin n'écrit JAMAIS la réponse : une case cherchée est `vide`.

import type { AnimalId } from "./animaux/dessins";

export type GsFileCase = {
  /** Un animal dans la case (style `file`). */
  animal?: AnimalId;
  /** Le nombre écrit dans la case (styles `bande` et `piste`). */
  nombre?: number;
  /** Case vide : celle qu'on cherche (rien n'y est écrit). */
  vide?: boolean;
  /** Case entourée (orange) : « la case orange ». */
  marque?: boolean;
};

export type GsFileCanvasData = {
  kind: "gs_file";
  style: "file" | "bande" | "piste";
  cases: GsFileCase[];
  /** Style `file` : de quel côté est la porte (défaut gauche). Les animaux la regardent. */
  depart?: "gauche" | "droite";
  /** Style `piste` : l'indice (0 = première case) de la case où est le pion. */
  pion?: number;
  /** Style `piste` : la face du dé posée à côté (1 à 6). */
  de?: number;
  /** Style `bande` : un cadre coloré autour (une carte-nombre : « la carte rouge »). */
  cadre?: string;
  /** Texte lu par les lecteurs d'écran ; jamais la réponse. */
  description?: string;
};
