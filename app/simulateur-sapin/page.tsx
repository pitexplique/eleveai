// « Le sapin à décorer » — le deuxième simulateur de Noël (01/12/2026, après le
// traîneau). L'élève pose des boules de couleur sur les rangées du sapin
// (1, 2, 3… places), ajoute l'étoile et la guirlande, puis allume.
// Quatre niveaux : compter (CP-CE2), nombres triangulaires et prix (CM),
// fractions, pourcentages et symétrie (6e-5e), probabilités et n(n+1)/2 (4e-3e).

import type { Metadata } from "next";
import SimulateurSapinClient from "./SimulateurSapinClient";

export const metadata: Metadata = {
  title: "Le sapin à décorer — simulateur de maths de Noël",
  description:
    "Pose les boules sur les rangées du sapin et allume-le : compter les couleurs (CP-CE2), 1 + 2 + 3 + … et les prix (CM), fractions, pourcentages et symétrie (6e-5e), probabilités et n(n+1)/2 (4e-3e).",
  keywords: ["simulateur sapin de noël", "maths de noël", "nombres triangulaires", "symétrie axiale", "probabilité", "eleveai"],
  alternates: { canonical: "/simulateur-sapin" },
  openGraph: {
    title: "Le sapin à décorer — le simulateur d'EleveAI",
    description: "Décore ton sapin, allume-le, et calcule avec tes boules.",
    url: "https://www.eleveai.fr/simulateur-sapin",
    siteName: "EleveAI",
    images: [{ url: "/images/sapin-a-decorer.svg", width: 800, height: 480, alt: "Un sapin décoré de boules dans la nuit" }],
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <SimulateurSapinClient />;
}
