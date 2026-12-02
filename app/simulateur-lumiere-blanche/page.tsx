// « Le mélange des couleurs et des pensées » — le disque de Newton de l'île (02/12/2026).
// Frédéric : « À La Réunion, ce qu'on aime bien, c'est le mélange des couleurs et le
// mélange des pensées. Ça crée la lumière blanche. »
// L'élève colorie les parts d'un disque, le fait tourner et voit naître le blanc ;
// en option, il croise trois lumières rouge, verte et bleue.
// Quatre niveaux : compter (CP-CE2), fractions (CM), angles (6e-5e), pourcentages (4e-3e).

import type { Metadata } from "next";
import SimulateurLumiereBlancheClient from "./SimulateurLumiereBlancheClient";

export const metadata: Metadata = {
  title: "Le mélange des couleurs et des pensées — le disque de Newton, simulateur de maths",
  description:
    "Colorie les parts d'un disque de Newton, fais-le tourner et fais naître la lumière blanche : compter (CP-CE2), fractions (CM), angles et 360° (6e-5e), proportions et pourcentages (4e-3e).",
  keywords: ["disque de newton", "lumière blanche", "mélange des couleurs", "fractions du disque", "angles 360", "eleveai"],
  alternates: { canonical: "/simulateur-lumiere-blanche" },
  openGraph: {
    title: "Le mélange des couleurs et des pensées — le simulateur d'EleveAI",
    description: "Colorie le disque, fais-le tourner : toutes les couleurs ensemble font la lumière blanche.",
    url: "https://www.eleveai.fr/simulateur-lumiere-blanche",
    siteName: "EleveAI",
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <SimulateurLumiereBlancheClient />;
}
