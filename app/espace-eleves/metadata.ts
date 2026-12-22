import type { Metadata } from "next";

// La page tient la 2e place de la SERP de marque (constat Bing 25/07) : ce
// texte est la vitrine « élève » vue des moteurs. Aucune promesse datée.
// 07/12/2026 : maths seules (plus « cinq coachs »), plus de « gratuit ».
export const metadata: Metadata = {
  title: "Ton espace élève : coach de maths et tableau de bord, de la PS à la Terminale",
  description:
    "Ton espace EleveAI : le coach de maths de ta classe, les exercices interactifs, les vidéos et ton tableau de bord pour te voir progresser. De la GS à la Terminale.",
  alternates: {
    canonical: "https://www.eleveai.fr/espace-eleves",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "https://www.eleveai.fr/espace-eleves",
    siteName: "EleveAI",
    title: "Espace élèves | EleveAI",
    description:
      "Le coach de maths de ta classe, les exercices, les vidéos et ton tableau de bord, de la PS à la Terminale.",
  },
  twitter: {
    card: "summary",
    title: "Espace élèves | EleveAI",
    description:
      "Entraîne-toi avec le coach de maths et regarde-toi progresser, de la PS à la Terminale.",
  },
};
