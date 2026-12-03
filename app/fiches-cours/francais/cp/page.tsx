// Sommaire d'une classe : la donnée vit dans lib/fiches/registre.ts, cette page
// n'est qu'un point d'entrée (métadonnées SEO + rendu unifié), comme les pages
// de notion. La liste des fiches n'est PAS écrite ici — voir SommaireClasse.
//
// 03/12/2026 : créée parce que le sitemap déclarait déjà cette adresse (déduite
// des clés du registre) et qu'elle répondait 404.

import type { Metadata } from "next";
import SommaireClasse from "@/components/fiches/SommaireClasse";

export const metadata: Metadata = {
  title: "Français CP : cours et exercices corrigés",
  description:
    "Les notions du programme de CP en fiches : sons et lettres, lecture syllabique, compréhension, lecture à voix haute, copie, écriture de mots, orthographe, vocabulaire, la phrase et les classes de mots. À lire en ligne ou à imprimer en PDF.",
};

export default function FichesFrancaisCpPage() {
  return <SommaireClasse matiere="francais" niveau="cp" />;
}
