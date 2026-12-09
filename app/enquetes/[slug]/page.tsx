import type { Metadata } from "next";
import AvisClient from "@/app/avis/AvisClient";

// Toute enquête EleveAI : /enquetes/<slug> (table enquetes, supabase/enquetes.sql).
export const metadata: Metadata = {
  title: "Enquête EleveAI",
  robots: { index: false },
};

export default async function EnquetePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <AvisClient slug={slug} />;
}
