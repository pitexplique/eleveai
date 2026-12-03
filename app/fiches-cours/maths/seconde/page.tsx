// Sommaire d'une classe : la donnée vit dans lib/fiches/registre.ts, cette page
// n'est qu'un point d'entrée (métadonnées SEO + rendu unifié), comme les pages
// de notion. La liste des fiches n'est PAS écrite ici — voir SommaireClasse.
//
// 03/12/2026 : créée parce que le sitemap déclarait déjà cette adresse (déduite
// des clés du registre) et qu'elle répondait 404.

import type { Metadata } from "next";
import SommaireClasse from "@/components/fiches/SommaireClasse";

export const metadata: Metadata = {
  title: "Maths seconde : cours et exercices corrigés",
  description:
    "Les notions du programme de seconde en fiches : nombres réels et intervalles, puissances, racines carrées, calcul littéral, identités remarquables, équations et inéquations, fonctions, vecteurs, repérage, statistiques, évolutions et Python. À lire en ligne ou à imprimer en PDF.",
};

export default function FichesMathsSecondePage() {
  return <SommaireClasse matiere="maths" niveau="seconde" />;
}
