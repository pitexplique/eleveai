// Notions de mathématiques pour la GRANDE SECTION (maternelle).
// Référence : BO n° 41 du 31 octobre 2024 (rentrée 2025), colonne « à partir
// de 5 ans ». Plan complet (10 notions, 59 micros) : manim/PLAN-grande-section.md.

// lib/tutor-v4/knowledge/maths/gs/notions.ts

// ⭐ 15/12/2026 — LE PILOTE. Frédéric : « lance ». Une seule notion d'abord,
// les quantités jusqu'à dix, essayée par un enfant de GS avant d'écrire les
// neuf autres (composer, comptine, rang, problèmes, formes, longueur, masse,
// motifs, repères).
// ⚠️ Les identifiants ne bougeront plus : la progression des élèves sera rangée
// dessous.

import type { NotionSource } from "@/lib/tutor-v4/knowledge/buildKnowledge";

export const notions: NotionSource[] = [
  { id: "quantite", label: "Les quantités jusqu'à 10", boId: "BOGSN1", prerequis: [], levels: [1, 2, 3] },
];
