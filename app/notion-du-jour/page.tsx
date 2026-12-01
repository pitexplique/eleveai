// /notion-du-jour — « Une notion par jour avec Ti Margo » (28/11/2026).
//
// Adapté de Yangcong (Chine) : une notion = un dessin animé de quelques minutes,
// puis des exercices. Ici : la vidéo paysage, le coach de la micro, puis le short
// de la même micro comme défi. Voir docs/adapter-modeles-chine-coree.md.
//
// 29/11/2026 : la page sort du prototype (plan du site, pied de page, recherche,
// tableau de bord de l'élève, bilan des parents, bouton « projeter » du prof).
// `?projeter=1` : le mode du prof au tableau, en grand, sans carnet.
// ⛔ Aucun prix, aucun paiement.
// ⛔ Pas de série de jours à « casser » ni de classement : pas de pression.
import type { Metadata } from "next";
import { CLASSES_DU_JOUR, estClasseDuJour, libelleClasseDuJour, notionsDeLaClasse } from "@/lib/notion-du-jour";
import NotionDuJourClient from "./NotionDuJourClient";

type Params = { classe?: string; projeter?: string };

export async function generateMetadata({ searchParams }: { searchParams: Promise<Params> }): Promise<Metadata> {
  const { classe, projeter } = await searchParams;
  const ok = estClasseDuJour(classe);
  const label = ok ? libelleClasseDuJour(classe) : null;
  return {
    title: label ? `La notion du jour en ${label} avec Ti Margo` : "Une notion par jour avec Ti Margo, du CP à la Terminale",
    description: label
      ? `Chaque jour, une notion de maths de ${label} en trois petits pas : la vidéo, quelques questions avec le coach, puis un défi en short. Environ 10 minutes.`
      : "Chaque jour, une seule notion de maths du CP à la Terminale, en trois petits pas : la vidéo de Ti Margo, quelques questions avec le coach, puis un défi en short.",
    alternates: { canonical: ok ? `/notion-du-jour?classe=${classe}` : "/notion-du-jour" },
    // Le mode « projeter » est une vue de la même page : pas à indexer.
    ...(projeter ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function NotionDuJourPage({ searchParams }: { searchParams: Promise<Params> }) {
  const { classe: demandee, projeter } = await searchParams;
  const classe = estClasseDuJour(demandee) ? demandee : null;
  return (
    <NotionDuJourClient
      // La page sans classe laisse le navigateur reprendre la dernière classe choisie.
      classe={classe}
      classes={CLASSES_DU_JOUR.map((c) => ({ ...c }))}
      notions={classe ? notionsDeLaClasse(classe) : []}
      projeter={projeter === "1" && Boolean(classe)}
    />
  );
}
