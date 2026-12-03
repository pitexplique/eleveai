// Sommaire d'une classe : la donnée vit dans lib/fiches/registre.ts, cette page
// n'est qu'un point d'entrée (métadonnées SEO + rendu unifié), comme les pages
// de notion. La liste des fiches n'est PAS écrite ici — voir SommaireClasse.
//
// 03/12/2026 : créée parce que le sitemap déclarait déjà cette adresse (déduite
// des clés du registre) et qu'elle répondait 404.

import type { Metadata } from "next";
import SommaireClasse from "@/components/fiches/SommaireClasse";

export const metadata: Metadata = {
  title: "Maths 3e : cours et exercices corrigés",
  description:
    "Les notions du programme de 3e en fiches : calcul littéral, puissances, racines carrées, arithmétique, équations, fonctions affines, Pythagore, Thalès, trigonométrie, transformations, volumes, statistiques et probabilités. À lire en ligne ou à imprimer en PDF.",
};

export default function FichesMathsTroisiemePage() {
  return <SommaireClasse matiere="maths" niveau="3e" />;
}
