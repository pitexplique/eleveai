// « Le plateau du partage » — le simulateur de l'Aïd el-Fitr (01/12/2026).
// L'élève pose les gâteaux sur le plateau, puis les partage entre les familles.
// Quatre niveaux : compter (CP-CE2), division avec reste (CM), fractions et
// pourcentages (6e-5e), proportionnalité et mois de la lune (4e-3e).

import type { Metadata } from "next";
import SimulateurAidClient from "./SimulateurAidClient";

export const metadata: Metadata = {
  title: "Le plateau du partage — simulateur de maths de l'Aïd el-Fitr",
  description:
    "Pose les gâteaux de l'Aïd sur le plateau et partage-les entre les familles : compter (CP-CE2), division avec reste (CM), fractions et pourcentages (6e-5e), proportionnalité (4e-3e).",
  keywords: ["simulateur aïd el-fitr", "maths aïd", "partage division reste", "fractions pourcentages", "eleveai"],
  alternates: { canonical: "/simulateur-aid-el-fitr" },
  openGraph: {
    title: "Le plateau du partage — le simulateur d'EleveAI",
    description: "Pose les gâteaux, partage-les entre les familles, et calcule.",
    url: "https://www.eleveai.fr/simulateur-aid-el-fitr",
    siteName: "EleveAI",
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <SimulateurAidClient />;
}
