// « Les kolams de Dipavali » — le simulateur de Dipavali (01/12/2026).
// L'élève colorie les cases d'une grille de points devant la maison : chaque clic se
// recopie par symétrie (deux axes). Il pose aussi des petites lampes, puis allume.
// Quatre niveaux : compter (CP-CE2), multiplier et périmètre (CM), symétrie, fraction
// et aire (6e-5e), pourcentage et agrandissement (4e-3e).

import type { Metadata } from "next";
import SimulateurDipavaliClient from "./SimulateurDipavaliClient";

export const metadata: Metadata = {
  title: "Les kolams de Dipavali — simulateur de maths de la fête des lumières",
  description:
    "Trace ton kolam symétrique sur la grille de points et pose tes lampes : compter (CP-CE2), multiplier et périmètre (CM), symétrie, fractions et aire (6e-5e), pourcentages et agrandissement (4e-3e).",
  keywords: ["simulateur dipavali", "kolam maths", "fête des lumières", "symétrie axiale", "agrandissement", "eleveai"],
  alternates: { canonical: "/simulateur-dipavali" },
  openGraph: {
    title: "Les kolams de Dipavali — le simulateur d'EleveAI",
    description: "Trace ton kolam symétrique, pose tes lampes, allume, et calcule.",
    url: "https://www.eleveai.fr/simulateur-dipavali",
    siteName: "EleveAI",
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <SimulateurDipavaliClient />;
}
