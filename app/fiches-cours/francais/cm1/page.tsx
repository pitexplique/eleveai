// Sommaire d'une classe : la donnée vit dans lib/fiches/registre.ts, cette page
// n'est qu'un point d'entrée (métadonnées SEO + rendu unifié), comme les pages
// de notion. La liste des fiches n'est PAS écrite ici — voir SommaireClasse.
//
// 03/12/2026 : créée parce que le sitemap déclarait déjà cette adresse (déduite
// des clés du registre) et qu'elle répondait 404.

import type { Metadata } from "next";
import SommaireClasse from "@/components/fiches/SommaireClasse";

export const metadata: Metadata = {
  title: "Français CM1 : cours et exercices corrigés",
  description:
    "Les notions du programme de CM1 en fiches : la phrase et ses types, les classes de mots, le groupe nominal, les accords, les compléments, le présent, l'imparfait, le futur et le passé composé, le vocabulaire, la lecture et l'écriture. À lire en ligne ou à imprimer en PDF.",
};

export default function FichesFrancaisCm1Page() {
  return <SommaireClasse matiere="francais" niveau="cm1" />;
}
