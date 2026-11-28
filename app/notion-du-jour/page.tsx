// /notion-du-jour — « Une notion par jour avec Ti Margo » (prototype, 28/11/2026).
//
// Adapté de Yangcong (Chine) : une notion = un dessin animé de quelques minutes,
// puis des exercices. Ici : la vidéo paysage, le coach de la micro, puis le short
// de la même micro comme défi. Voir docs/adapter-modeles-chine-coree.md.
//
// ⛔ PROTOTYPE : noindex, aucun lien depuis le site, aucun prix, aucun paiement.
// ⛔ Pas de série de jours à « casser » ni de classement : pas de pression.
import type { Metadata } from "next";
import { CLASSES_DU_JOUR, estClasseDuJour, notionsDeLaClasse } from "@/lib/notion-du-jour";
import NotionDuJourClient from "./NotionDuJourClient";

export const metadata: Metadata = {
  title: "Une notion par jour avec Ti Margo",
  description:
    "Chaque jour, une seule notion de maths en trois petits pas : la vidéo de Ti Margo, quelques questions avec le coach, puis un défi en short.",
  robots: { index: false, follow: false },
};

export default async function NotionDuJourPage({
  searchParams,
}: {
  searchParams: Promise<{ classe?: string }>;
}) {
  const { classe: demandee } = await searchParams;
  const classe = estClasseDuJour(demandee) ? demandee : null;
  return (
    <NotionDuJourClient
      // La page sans classe laisse le navigateur reprendre la dernière classe choisie.
      classe={classe}
      classes={CLASSES_DU_JOUR.map((c) => ({ ...c }))}
      notions={classe ? notionsDeLaClasse(classe) : []}
    />
  );
}
