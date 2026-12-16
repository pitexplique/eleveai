// MOYENNE SECTION (maternelle), maths. 16/12/2026, Frédéric : « lance la classe
// Ms et PS dans le coach ». Référence : BO n° 41 du 31/10/2024, colonne
// « À partir de 4 ans ». Plan : manim/PLAN-petite-moyenne-section.md.
import type { NotionSource } from "@/lib/tutor-v4/knowledge/buildKnowledge";

// ⚠️ Les identifiants ne bougeront plus : la progression est rangée dessous.
export const notions: NotionSource[] = [
  { id: "quantite", label: "Voir et compter jusqu'à 6", boId: "BOMSN1", prerequis: [], levels: [1, 2, 3] },
  { id: "comparer", label: "Comparer des quantités", boId: "BOMSN1", prerequis: [], levels: [1, 2, 3] },
  { id: "composition", label: "Un de plus, faire et défaire", boId: "BOMSN1", prerequis: [], levels: [1, 2, 3] },
  { id: "rang", label: "Le rang et la bande des nombres", boId: "BOMSR1", prerequis: [], levels: [1, 2, 3] },
  { id: "probleme", label: "Petits problèmes", boId: "BOMSP1", prerequis: [], levels: [1, 2, 3] },
  { id: "formes", label: "Les formes", boId: "BOMSG1", prerequis: [], levels: [1, 2, 3] },
  { id: "grandeurs", label: "Longueurs et masses", boId: "BOMSM1", prerequis: [], levels: [1, 2, 3] },
  { id: "motifs", label: "Les motifs", boId: "BOMSA1", prerequis: [], levels: [1, 2, 3] },
  { id: "reperes", label: "Se repérer : l'espace, le temps", boId: "BOMSE1", prerequis: [], levels: [1, 2, 3] },
];
