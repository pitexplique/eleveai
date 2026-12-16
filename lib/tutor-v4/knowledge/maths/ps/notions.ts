// PETITE SECTION (maternelle), maths. 16/12/2026, Frédéric : « lance la classe
// Ms et PS dans le coach ». Référence : BO n° 41 du 31/10/2024, colonne
// « À aborder avant 4 ans ». Plan : manim/PLAN-petite-moyenne-section.md.
import type { NotionSource } from "@/lib/tutor-v4/knowledge/buildKnowledge";

// ⚠️ Les identifiants ne bougeront plus : la progression est rangée dessous.
export const notions: NotionSource[] = [
  { id: "quantite", label: "Un, deux, trois", boId: "BOPSN1", prerequis: [], levels: [1, 2, 3] },
  { id: "comparer", label: "Plus, pareil", boId: "BOPSN1", prerequis: [], levels: [1, 2, 3] },
  { id: "probleme", label: "Ajouter, enlever", boId: "BOPSP1", prerequis: [], levels: [1, 2, 3] },
  { id: "formes", label: "Les formes et les longueurs", boId: "BOPSG1", prerequis: [], levels: [1, 2, 3] },
  { id: "motifs", label: "Les colliers", boId: "BOPSA1", prerequis: [], levels: [1, 2, 3] },
  { id: "reperes", label: "Se repérer : l'espace, le temps", boId: "BOPSE1", prerequis: [], levels: [1, 2, 3] },
];
