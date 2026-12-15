// Notions de mathématiques pour la GRANDE SECTION (maternelle).
// Référence : BO n° 41 du 31 octobre 2024 (rentrée 2025), colonne « à partir
// de 5 ans ». Plan complet (10 notions, 59 micros) : manim/PLAN-grande-section.md.

// lib/tutor-v4/knowledge/maths/gs/notions.ts

// ⭐ 15/12/2026 — LE PILOTE, puis « lance tout le coach de GS ». Frédéric :
// « faut proposer d'autres notions et si possible de 3 à 7 micros maximum ».
// → 12 notions de 3 à 7 micros (59 micros du coach ; les 3 « vrais objets »
// — solides, règle, inventer un motif — restent pour les fiches et vidéos).
// La notion pilote « Les quantités jusqu'à 10 » (13 micros) est coupée en deux :
// « quantite » garde son identifiant, « comparer » prend les cinq comparaisons.
// ⚠️ Une notion dont aucune micro n'a de banque n'est PAS montrée : voir
// `actives.ts`. Les notions arrivent donc lot par lot sans rien casser.
// ⚠️ Les identifiants ne bougeront plus : la progression des élèves sera rangée
// dessous.

import type { NotionSource } from "@/lib/tutor-v4/knowledge/buildKnowledge";

export const notions: NotionSource[] = [
  { id: "quantite", label: "Voir et compter jusqu'à 10", boId: "BOGSN1", prerequis: [], levels: [1, 2, 3] },
  { id: "comparer", label: "Comparer des quantités", boId: "BOGSN1", prerequis: ["quantite"], levels: [1, 2, 3] },
  { id: "comptine", label: "La comptine des nombres", boId: "BOGSN1", prerequis: [], levels: [1, 2, 3] },
  { id: "composition", label: "Composer les nombres", boId: "BOGSN1", prerequis: ["quantite"], levels: [1, 2, 3] },
  { id: "rang", label: "Le rang et la bande numérique", boId: "BOGSN2", prerequis: ["quantite"], levels: [1, 2, 3] },
  { id: "probleme", label: "Ajouter et enlever", boId: "BOGSP1", prerequis: ["quantite"], levels: [1, 2, 3] },
  { id: "partage", label: "Partager et grouper", boId: "BOGSP1", prerequis: ["probleme"], levels: [1, 2, 3] },
  { id: "formes", label: "Les formes", boId: "BOGSG1", prerequis: [], levels: [1, 2, 3] },
  { id: "grandeurs", label: "Longueurs et masses", boId: "BOGSM1", prerequis: [], levels: [1, 2, 3] },
  { id: "motifs", label: "Les motifs", boId: "BOGSA1", prerequis: [], levels: [1, 2, 3] },
  { id: "reperes", label: "Se repérer dans l'espace", boId: "BOGSE1", prerequis: [], levels: [1, 2, 3] },
  // 15/12 : « une section durée et date » (Frédéric) → 12e notion.
  { id: "temps", label: "Le temps : dates et durées", boId: "BOGSE2", prerequis: [], levels: [1, 2, 3] },
];
