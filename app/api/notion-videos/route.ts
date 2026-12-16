// Lecture publique des VIDÉOS d'une classe, pour le coach.
//   GET ?matiere=maths&classe=6e → {
//     ok,
//     videos:      { [notion_id]: [{url, titre, short}] },  // vidéos de la notion (micro_id vide)
//     videosMicro: { [micro_id]:  [{url, titre, short}] },  // vidéos d'une micro-compétence
//     videosMicroParNotion: { [notion_id]: [{url, titre, short}] }, // les mêmes, rangées par notion (05/12/2026, pour les fiches)
//   }
// Ne renvoie que les ressources de type "video". Aucune donnée sensible.
//
// ⭐ 27/11/2026 — `short` EST DÉCIDÉ ICI, ET PAS PAR L'URL. Le format d'une vidéo
// est le champ `short` de `videos-r2.json` : c'est lui que lisent le lecteur
// (`app/video/[id]/page.tsx`) et le modal. `?format=short` n'est lu par AUCUNE
// page, et 122 des 2 095 lignes du coach contredisaient le registre — assez pour
// que le bouton ▶ serve un short sur 42 micros qui avaient pourtant un cours
// paysage. La table R2 reste au serveur (~160 Ko) : on ne renvoie qu'un booléen.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { trouverVideo } from "@/lib/videos/r2";
import { estShortVideo } from "@/lib/videos/lienVideo";

const SLUG = /^[a-z0-9_-]{1,20}$/;

// ⭐ 16/12/2026 — EN CACHE AU CDN DE VERCEL (1 600 appels en 12 h, 124 ms chacun).
// Les vidéos d'une classe ne changent que quand une série est branchée au coach
// (après le push du soir). Le CDN garde la réponse 1 h par URL (donc par
// matière × classe, une vingtaine de clés), puis la sert encore « périmée »
// pendant qu'il la refait en fond : une fonction par classe et par heure au
// plus. Le navigateur, lui, la garde 5 min (plusieurs boutons ▶ par page).
// Une erreur Supabase n'est PAS mise en cache.
const EN_CACHE = { "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400" };

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const matiere = (searchParams.get("matiere") ?? "").toLowerCase();
  const classe = (searchParams.get("classe") ?? "").toLowerCase();
  if (!SLUG.test(matiere) || !SLUG.test(classe)) {
    return NextResponse.json({ ok: true, videos: {} }, { headers: EN_CACHE });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
  const { data, error } = await supabase
    .from("notion_ressources")
    .select("*")
    .eq("matiere", matiere)
    .eq("classe", classe)
    .eq("type", "video");

  if (error) {
    // Table absente (ou colonne micro_id pas encore ajoutée) : pas de vidéos,
    // le coach n'affiche aucun badge.
    return NextResponse.json({ ok: true, videos: {}, videosMicro: {} }, { headers: { "Cache-Control": "no-store" } });
  }

  // ⭐ L'ORDRE DES PARTIES (20/09/2026). Une leçon en plusieurs vidéos porte son
  // rang dans le titre — « (1/3) », « (2/3) », « (3/3) » — et la requête ne
  // garantit aucun ordre. Trier par titre ne marcherait pas : « Dériver… (3/3) »
  // passerait devant « La fonction… (1/3) ». On lit donc le rang, et à rang égal
  // (ou sans rang) la plus ancienne d'abord, comme avant.
  const rang = (titre: string | null) =>
    Number(titre?.match(/\((\d+)\s*\/\s*\d+\)/)?.[1] ?? Infinity);
  const lignes = [...(data ?? [])].sort(
    (a, b) =>
      // Infinity − Infinity vaut NaN, donc « faux » : on tombe sur la date.
      rang(a.titre) - rang(b.titre) ||
      String(a.created_at).localeCompare(String(b.created_at))
  );

  // Le format, lu au registre ; si la clé y est inconnue (vidéo pas encore
  // déployée), on retombe sur la forme de l'URL plutôt que de mentir.
  const estShort = (url: string) => {
    const id = String(url).replace(/^https?:\/\/[^/]+/, "").match(/\/video\/([^/?#]+)/)?.[1];
    return (id ? trouverVideo(decodeURIComponent(id))?.short : undefined) ?? estShortVideo(url);
  };

  type Sortie = { url: string; titre: string | null; short: boolean };
  const videos: Record<string, Sortie[]> = {};
  const videosMicro: Record<string, Sortie[]> = {};
  const videosMicroParNotion: Record<string, Sortie[]> = {};
  for (const row of lignes) {
    const micro = (row.micro_id ?? "").trim();
    const sortie: Sortie = { url: row.url, titre: row.titre, short: estShort(row.url) };
    if (micro) {
      (videosMicro[micro] ??= []).push(sortie);
      if (row.notion_id) (videosMicroParNotion[row.notion_id] ??= []).push(sortie);
    } else {
      (videos[row.notion_id] ??= []).push(sortie);
    }
  }
  return NextResponse.json({ ok: true, videos, videosMicro, videosMicroParNotion }, { headers: EN_CACHE });
}
