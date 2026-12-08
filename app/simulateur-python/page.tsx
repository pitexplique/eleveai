// « Le programme pas à pas » — le simulateur de Terminale spé qui accompagne
// les vidéos « Algorithmique et Python » (07/12/2026). L'épisode phare est le
// seuil avec while : Karim, plombier-chauffagiste, la maison qui refroidit.
// L'élève complète lui-même les pointillés du programme (lignes 4, 5, 6),
// l'exécute ligne par ligne, prédit chaque test du while, puis interprète.

import type { Metadata } from "next";
import SimulateurPythonClient from "./SimulateurPythonClient";

export const metadata: Metadata = {
  title: "Le programme pas à pas — seuil avec while en Python, Terminale",
  description:
    "Complète les pointillés d'un programme de seuil numéroté comme au bac, exécute-le ligne par ligne, prédis chaque test du while et regarde le tableau de suivi se remplir. Puis interprète : 7 dizaines de minutes, soit 70 minutes. Simulateur de maths, Terminale spécialité, avec des défis corrigés.",
  alternates: { canonical: "/simulateur-python" },
  keywords: [
    "algorithme de seuil",
    "boucle while python",
    "suite et python terminale",
    "tableau de suivi",
    "simulateur maths terminale",
    "maths spécialité",
    "eleveai",
  ],
  openGraph: {
    title: "Le programme pas à pas — le seuil avec while, ligne par ligne",
    description:
      "Complète les pointillés, exécute, prédis le while, interprète. Le simulateur Python de Terminale spé d'EleveAI.",
    url: "https://www.eleveai.fr/simulateur-python",
    siteName: "EleveAI",
    images: [{ url: "/images/python-pas-a-pas.svg", width: 800, height: 500, alt: "Un programme Python numéroté, la ligne active surlignée, à côté d'un tableau de suivi" }],
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <SimulateurPythonClient />;
}
