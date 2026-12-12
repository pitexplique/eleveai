// /pays/<pays> — la première classe du programme du pays (la vue est dans
// vue-pays.tsx). 12/12/2026 : Google signalait les adresses à « ?classe= » ;
// chaque classe a maintenant sa propre adresse, /pays/<pays>/<classe>, et
// l'ancienne adresse y redirige en permanent.

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { infoPays } from "@/lib/programmes-pays/pays";
import { VuePays, classeConnue, hrefClassePays, metadataPays } from "./vue-pays";

export async function generateMetadata({ params }: { params: Promise<{ pays: string }> }): Promise<Metadata> {
  const { pays } = await params;
  return metadataPays(pays);
}

export default async function PaysPage({
  params,
  searchParams,
}: {
  params: Promise<{ pays: string }>;
  searchParams: Promise<{ classe?: string | string[] }>;
}) {
  const { pays } = await params;
  const info = infoPays(pays);
  if (!info) notFound();
  const { classe } = await searchParams;
  const cle = Array.isArray(classe) ? classe[0] : classe;
  if (cle) permanentRedirect(classeConnue(info.slug, cle) ? hrefClassePays(info.slug, cle) : `/pays/${info.slug}`);
  return <VuePays pays={info.slug} />;
}
