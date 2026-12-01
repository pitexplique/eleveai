// « Le rythme du maloya » — le simulateur de la Fèt Kaf (01/12/2026).
// L'élève pose les coups du roulèr et du kayamb sur 12 temps, puis joue son rythme.
// Quatre niveaux : compter (CP-CE2), multiplier (CM), fractions et pourcentages
// (6e-5e), tempo et PPCM (4e-3e).

import type { Metadata } from "next";
import SimulateurFetKafClient from "./SimulateurFetKafClient";

export const metadata: Metadata = {
  title: "Le rythme du maloya — simulateur de maths de la Fèt Kaf",
  description:
    "Pose les coups du roulèr et du kayamb sur 12 temps et joue ton maloya : compter (CP-CE2), multiplier (CM), fractions et pourcentages (6e-5e), tempo et PPCM (4e-3e).",
  keywords: ["simulateur fèt kaf", "maloya maths", "20 décembre", "rythme ternaire", "ppcm", "eleveai"],
  alternates: { canonical: "/simulateur-fet-kaf" },
  openGraph: {
    title: "Le rythme du maloya — le simulateur d'EleveAI",
    description: "Pose les coups du roulèr et du kayamb, joue ton rythme, et calcule.",
    url: "https://www.eleveai.fr/simulateur-fet-kaf",
    siteName: "EleveAI",
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <SimulateurFetKafClient />;
}
