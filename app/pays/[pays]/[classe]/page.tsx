// /pays/<pays>/<classe> — une classe du programme d'un pays (12/12/2026 :
// remplace /pays/<pays>?classe=<classe>, que Google signalait). La première
// classe du pays reste servie par /pays/<pays> : son adresse ici y redirige.

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { CLASSES_PAYS, PAYS, infoPays } from "@/lib/programmes-pays/pays";
import { VuePays, classeConnue, hrefClassePays, metadataPays } from "../vue-pays";

export function generateStaticParams() {
  return PAYS.flatMap((p) => CLASSES_PAYS[p.slug].flatMap((g) => g.classes).map((c) => ({ pays: p.slug, classe: c.cle })));
}

export async function generateMetadata({ params }: { params: Promise<{ pays: string; classe: string }> }): Promise<Metadata> {
  const { pays, classe } = await params;
  return metadataPays(pays, decodeURIComponent(classe));
}

export default async function PaysClassePage({ params }: { params: Promise<{ pays: string; classe: string }> }) {
  const { pays, classe } = await params;
  const cle = decodeURIComponent(classe);
  const info = infoPays(pays);
  if (!info || !classeConnue(info.slug, cle)) notFound();
  const href = hrefClassePays(info.slug, cle);
  if (href === `/pays/${info.slug}`) permanentRedirect(href);
  return <VuePays pays={info.slug} classe={cle} />;
}
