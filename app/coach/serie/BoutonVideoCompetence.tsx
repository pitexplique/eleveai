"use client";

// ⛔ 22/10/2026 — Frédéric : l'icône vidéo du coach envoyait sur une RECHERCHE
// YouTube. Elle ouvre maintenant la vidéo du site (R2) associée à la compétence :
// la paysage de la micro, sinon son short, sinon la vidéo de la notion. Sans
// vidéo, pas d'icône. Utilisée par le mode simple ET le mode complet.

import { useEffect, useState } from "react";
import { Play, Video } from "lucide-react";
import LienVideoModal from "@/components/LienVideoModal";
import { estShortVideo } from "@/lib/videos/lienVideo";

// ⭐ 27/11/2026 : `short` vient de l'API, qui le lit au registre R2 — pas de la
// forme de l'URL. Le repli `estShortVideo` ne sert plus qu'aux vieilles réponses
// (cache du navigateur) qui n'ont pas encore le champ.
type VideoCoach = { url: string; titre: string | null; short?: boolean };
const estShort = (v: VideoCoach) => v.short ?? estShortVideo(v.url);
type Videos = { notion: Record<string, VideoCoach[]>; micro: Record<string, VideoCoach[]> };

// Une requête par classe et matière, partagée entre les deux modes.
const cache = new Map<string, Promise<Videos>>();
function chargerVideos(matiere: string, classe: string): Promise<Videos> {
  const cle = `${matiere}/${classe}`;
  if (!cache.has(cle)) {
    cache.set(
      cle,
      fetch(`/api/notion-videos?matiere=${matiere}&classe=${classe}`)
        .then((r) => r.json())
        .then((d) => (d?.ok ? { notion: d.videos ?? {}, micro: d.videosMicro ?? {} } : { notion: {}, micro: {} }))
        .catch(() => ({ notion: {}, micro: {} }))
    );
  }
  return cache.get(cle)!;
}

export default function BoutonVideoCompetence({
  matiere,
  classe,
  microId,
  notionId,
  className = "",
}: {
  matiere: string;
  classe: string;
  microId?: string | null;
  notionId?: string | null;
  className?: string;
}) {
  const [videos, setVideos] = useState<Videos | null>(null);
  useEffect(() => {
    let annule = false;
    chargerVideos(matiere, classe).then((v) => {
      if (!annule) setVideos(v);
    });
    return () => {
      annule = true;
    };
  }, [matiere, classe]);

  const deLaMicro = (microId && videos?.micro[microId]) || [];
  const deLaNotion = (notionId && videos?.notion[notionId]) || [];
  // ⛔⛔ CETTE LIGNE NE BOUGE PAS. Elle préfère le PAYSAGE, et c'est le correctif
  // des 42 micros qui servaient un short à la place du cours en novembre (le format
  // n'est pas dans l'URL, donc sans ce `find` le composant prenait la première vidéo
  // venue). Le second bouton s'AJOUTE à côté ; il ne remplace rien.
  const video =
    deLaMicro.find((v) => !estShort(v)) ??
    deLaMicro[0] ??
    deLaNotion.find((v) => !estShort(v)) ??
    deLaNotion[0];
  if (!video) return null;

  // ⭐ 30/11/2026 : le short a sa propre case, comme sur `/coach-ia`. Avant, il était
  // déclaré, servi par l'API, et montré nulle part sur cette page : 947 shorts sur
  // 826 micros, mesurés sur `origin/main`.
  // ⛔ DEUX GARDES, et chacune évite un défaut réel :
  //   1. `v.url !== video.url` — quand une micro n'a QUE son short, `deLaMicro[0]`
  //      fait que `video` EST déjà ce short (43 micros dans ce cas). Sans cette
  //      condition, ces 43 afficheraient deux fois la même vidéo.
  //   2. on cherche dans `deLaMicro` SEULEMENT, jamais dans `deLaNotion` : un short
  //      de la notion appartiendrait à une AUTRE compétence, et un bouton qui mène
  //      ailleurs est pire qu'un bouton de moins.
  const short = deLaMicro.find((v) => estShort(v) && v.url !== video.url);

  // ⭐ 05/11/2026 : la vidéo s'ouvre dans un modal, l'élève garde sa question.
  // ⚠️ `className` RESTE SUR CE BOUTON et ne remonte pas sur un conteneur : c'est une
  // taille, et une taille appartient à l'élément qu'elle dimensionne. Aucun des deux
  // sites d'appel n'en passe aujourd'hui, mais le prochain le fera pour le BOUTON.
  // ⭐ L'HISTOIRE, parce qu'elle a coûté un diagnostic à l'envers. `TutorV4Client`
  // passait `h-8 w-8`, hérité de l'époque où ce bouton était un rond de 40 px avec
  // `w-10` écrit en dur — `w-10` gagnait la cascade, le réglage ne faisait rien.
  // Le 24/11 le rond est devenu une PASTILLE qui vit de son `px-4`, sans plus aucune
  // largeur en dur : `w-8` s'est alors appliqué pour de bon, a forcé 32 px là où le
  // contenu en demande 41, et coupait le mot en « Vidé » en mode complet.
  // ✅ Retiré le 30/11 par `c0012d85c`, une seule ligne, sur `poste2` — ⚠️ PAS sur
  // `main` : ce correctif et ce second bouton attendent le même push. Mesuré ici après
  // coup, les deux changements ensemble : pastille 100 px, `scrollWidth` 100, entière.
  // ⛔ La leçon à garder : un réglage de taille passé de l'extérieur survit au design
  // qui le justifiait. Avant d'en ajouter un, regarder ce que le bouton est DEVENU.
  const principal = (
    <LienVideoModal
      url={video.url}
      titre={video.titre ?? "Regarder la vidéo de cette compétence"}
      ariaLabel="Regarder la vidéo de cette compétence"
      className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-sky-600 px-4 text-sm font-black text-white shadow-sm hover:bg-sky-500 ${className}`}
    >
      {/* 24/11/2026 : le mot « Vidéo » à côté de la caméra — seule, l'icône
          ne se lisait pas comme un bouton pour un élève de 6e. */}
      <Video aria-hidden="true" size={18} strokeWidth={2.5} />
      Vidéo
    </LienVideoModal>
  );

  // ⭐ Sans second bouton, on rend la pastille SEULE — exactement le DOM d'avant. Les
  // 18 micros à paysage seul et les 43 à short seul ne changent donc pas d'un pixel,
  // et le `empty:hidden` du parent (mode simple) continue de fonctionner.
  if (!short) return principal;

  return (
    <span className="inline-flex items-center gap-1">
      {principal}
      {/* La case verticale — le format d'un téléphone. ⭐ Recopiée de
          `app/coach-ia/[matiere]/page.tsx` pour que l'élève reconnaisse le même
          objet d'une page à l'autre. */}
      <LienVideoModal
        url={short.url}
        titre={short.titre ?? "Le short de cette compétence"}
        ariaLabel={`Short : ${short.titre ?? "cette compétence"}`}
        className="flex h-7 w-[18px] items-center justify-center rounded-[5px] border-2 border-rose-300 bg-rose-50 text-rose-600 transition hover:bg-rose-100"
      >
        <Play aria-hidden="true" className="h-2.5 w-2.5 fill-current" />
      </LienVideoModal>
    </span>
  );
}
