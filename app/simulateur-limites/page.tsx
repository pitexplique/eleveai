// « La bande et le mur » — le simulateur de Terminale spé qui accompagne les
// vidéos « Limites de fonctions » (08/12/2026). Deux métiers manuels, ceux des
// shorts : Noémie, pâtissière (le gâteau refroidit vers 22 °C : limite finie,
// asymptote horizontale) et Léa, maraîchère (le temps 120/d pour remplir la
// cuve explose quand le débit tend vers 0 : limite infinie, asymptote verticale).

import type { Metadata } from "next";
import SimulateurLimitesClient from "./SimulateurLimitesClient";

export const metadata: Metadata = {
  title: "La bande et le mur — limites de fonctions et asymptotes, Terminale",
  description:
    "Resserre la bande autour de la limite et regarde la courbe y entrer pour ne plus en sortir ; monte le plafond et regarde la courbe le dépasser près du mur. Limite finie en l'infini, limite infinie en un point, asymptotes horizontale et verticale : simulateur de maths, Terminale spécialité, avec des défis corrigés.",
  alternates: { canonical: "/simulateur-limites" },
  keywords: [
    "limite de fonction terminale",
    "asymptote horizontale",
    "asymptote verticale",
    "limite en l'infini",
    "limite en un point",
    "simulateur maths terminale",
    "maths spécialité",
    "eleveai",
  ],
  openGraph: {
    title: "La bande et le mur — les limites de fonctions, sur le dessin",
    description:
      "Une bande que la courbe ne quitte plus, un plafond qu'elle finit toujours par passer. Le simulateur de Terminale spé d'EleveAI.",
    url: "https://www.eleveai.fr/simulateur-limites",
    siteName: "EleveAI",
    images: [{ url: "/images/limites-bande-mur.svg", width: 800, height: 500, alt: "Une courbe qui entre dans une bande autour de son asymptote horizontale, à côté d'une courbe qui longe un mur vertical" }],
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <SimulateurLimitesClient />;
}
