// Micro-compétences de mathématiques pour la GRANDE SECTION (maternelle).
// Référence : BO n° 41 du 31 octobre 2024 (rentrée 2025), « Exprimer une
// quantité par un nombre », colonne « À partir de 5 ans ». Plan :
// manim/PLAN-grande-section.md (§3, notion A).

// lib/tutor-v4/knowledge/maths/gs/microSkills.ts

// ⚠️ L'ENFANT NE LIT PAS. Ces intitulés sont pour l'adulte (parent, maître) et
// pour la voix ; ils restent courts et dits comme on parle à un enfant.
//
// PÉRIMÈTRE DE LA GS — ce qui suit décide de chaque question :
//   — on dénombre et on constitue des collections jusqu'à DIX, « voire
//     au-delà » (★3 va jusqu'à douze) ;
//   — on écrit et on reconnait les chiffres de 1 à 10 ;
//   — ⛔ AUCUN signe + ni = : ils n'arrivent qu'au CP ;
//   — ⛔ le ZÉRO n'est pas introduit trop tôt : aucune question n'a 0 pour
//     réponse dans cette notion ;
//   — on varie la TAILLE, la NATURE et la DISPOSITION des objets : trois
//     vaches, c'est autant que trois fourmis ;
//   — on compare globalement (sans compter) quand l'une des collections a au
//     moins le double de l'autre ; sinon on compte chacune ;
//   — la correction dit « un, et encore un, ça fait deux » : le geste du BO,
//     jamais le numérotage.
//
// ÉTOILES = LES ÂGES DU BO : ★1 « à partir de 4 ans » (jusqu'à six), ★2
// « à partir de 5 ans » (jusqu'à dix), ★3 « voire au-delà ».

import type { MicroSkillSource } from "@/lib/tutor-v4/knowledge/buildKnowledge";

export const microSkills: MicroSkillSource[] = [
  { id: "gs_quantite_voir", label: "Voir d'un coup d'œil", notionId: "quantite", prerequis: [] },
  { id: "gs_quantite_denombrer", label: "Compter une collection", notionId: "quantite", prerequis: ["gs_quantite_voir"] },
  { id: "gs_quantite_enumerer", label: "Compter sans oublier", notionId: "quantite", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_quantite_constituer", label: "Prendre juste ce qu'il faut", notionId: "quantite", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_quantite_meme_nombre", label: "Même nombre, objets différents", notionId: "quantite", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_quantite_un_de_plus", label: "Un de plus, un de moins", notionId: "quantite", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_quantite_doigts", label: "Les nombres avec les doigts", notionId: "quantite", prerequis: ["gs_quantite_voir"] },
  { id: "gs_quantite_associer", label: "Quantité, mot, chiffre", notionId: "quantite", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_quantite_chiffres", label: "Les chiffres de 1 à 10", notionId: "quantite", prerequis: [] },
  { id: "gs_quantite_plus_moins", label: "Où y en a-t-il plus ?", notionId: "quantite", prerequis: [] },
  { id: "gs_quantite_autant", label: "Autant que", notionId: "quantite", prerequis: ["gs_quantite_plus_moins"] },
  { id: "gs_quantite_comparer", label: "Comparer en comptant", notionId: "quantite", prerequis: ["gs_quantite_denombrer", "gs_quantite_plus_moins"] },
  { id: "gs_quantite_ranger", label: "Ranger des quantités", notionId: "quantite", prerequis: ["gs_quantite_comparer"] },
];
