// « L'intégrale dans ta main » — le simulateur de Terminale spé qui accompagne
// les vidéos « primitives et intégrales » (05/12/2026). Une technicienne de
// l'eau, une pompe dont le débit change : l'élève déplace les bornes sur le
// graphique, affine les tranches, puis compare avec F(b) − F(a).

import type { Metadata } from "next";
import SimulateurIntegraleClient from "./SimulateurIntegraleClient";

export const metadata: Metadata = {
  title: "L'intégrale dans ta main — primitives et intégrales, Terminale",
  description:
    "Déplace les bornes sur le graphique, découpe en tranches de plus en plus fines et compare avec F(b) − F(a) : l'intégrale comme une aire qui s'accumule, avec le volume d'eau d'une pompe. Simulateur de maths, Terminale spécialité, avec des défis corrigés.",
  alternates: { canonical: "/simulateur-integrale" },
  keywords: [
    "intégrale terminale",
    "primitive",
    "aire sous la courbe",
    "somme de Riemann",
    "simulateur maths terminale",
    "maths spécialité",
    "eleveai",
  ],
  openGraph: {
    title: "L'intégrale dans ta main — l'aire sous la courbe, tranche par tranche",
    description:
      "Touche le graphique, affine les tranches, puis demande F(b) − F(a). Le simulateur de Terminale spé d'EleveAI.",
    url: "https://www.eleveai.fr/simulateur-integrale",
    siteName: "EleveAI",
    images: [{ url: "/images/integrale-reservoir.svg", width: 800, height: 500, alt: "L'aire sous une courbe découpée en tranches, à côté d'un réservoir" }],
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <SimulateurIntegraleClient />;
}
