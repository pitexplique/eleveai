// Compétences BO de mathématiques pour la GRANDE SECTION (maternelle).
// Référence : programme d'enseignement de l'école maternelle, « L'acquisition
// des premiers outils mathématiques », BO n° 41 du 31 octobre 2024, applicable
// à la rentrée 2025 ; colonne « À partir de 5 ans ou dès que les apprentissages
// précédents ont pu être observés ». Plan : manim/PLAN-grande-section.md.

// lib/tutor-v4/knowledge/maths/gs/bo.ts

import type { KnowledgeBoCompetence } from "@/lib/tutor-v4/types";

// Les cinq thématiques du programme, la première coupée en deux (fonction
// cardinale, fonction ordinale), plus les repères d'espace et de temps qui
// relèvent d'un autre domaine (« Se repérer dans le temps et l'espace »).
// ⚠️ Un domaine sans notion n'est pas affiché (`getDomaineMap` le filtre) :
// on les déclare tous dès maintenant, les notions arrivent lot par lot.
export const bo: KnowledgeBoCompetence[] = [
  { boId: "BOGSN1", label: "Découvrir les nombres : les quantités" },
  { boId: "BOGSN2", label: "Découvrir les nombres : le rang" },
  { boId: "BOGSP1", label: "Utiliser les nombres pour résoudre des problèmes" },
  { boId: "BOGSG1", label: "Explorer les solides et les formes planes" },
  { boId: "BOGSM1", label: "Explorer des grandeurs : la longueur, la masse" },
  { boId: "BOGSA1", label: "Se familiariser avec les motifs organisés" },
  { boId: "BOGSE1", label: "Se repérer dans l'espace" },
  // 15/12, Frédéric : « as-tu mis une section durée et date ? » → le temps a sa
  // compétence : chronologie, date du jour, mois et saisons, durées (sablier).
  { boId: "BOGSE2", label: "Se repérer dans le temps : dates et durées" },
];
