// « La roue des 12 animaux » — le simulateur du Nouvel An chinois (01/12/2026).
// L'élève clique un animal, la lanterne fait défiler les années depuis la Chèvre (2027).
// Quatre niveaux : compter les cases (CP-CE2), ajouter 12 ans (CM), multiples de 12
// (6e-5e), reste de la division par 12 (4e-3e).

import type { Metadata } from "next";
import SimulateurChinoisClient from "./SimulateurChinoisClient";

export const metadata: Metadata = {
  title: "La roue des 12 animaux — simulateur de maths du Nouvel An chinois",
  description:
    "Clique un animal du calendrier chinois et fais défiler les années depuis la Chèvre (2027) : compter (CP-CE2), ajouter 12 ans (CM), multiples de 12 (6e-5e), reste de la division (4e-3e).",
  keywords: ["simulateur nouvel an chinois", "calendrier chinois maths", "12 animaux", "multiples de 12", "reste division", "eleveai"],
  alternates: { canonical: "/simulateur-nouvel-an-chinois" },
  openGraph: {
    title: "La roue des 12 animaux — le simulateur d'EleveAI",
    description: "Clique un animal, la lanterne fait défiler les années, et calcule.",
    url: "https://www.eleveai.fr/simulateur-nouvel-an-chinois",
    siteName: "EleveAI",
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <SimulateurChinoisClient />;
}
