import type { Metadata } from "next";
import AvisClient from "./AvisClient";

// Avis sur EleveAI (09/12/2026) : vote de 0 à 5 ouvert à tous, histogramme public.
export const metadata: Metadata = {
  title: "Ton avis sur EleveAI",
  description: "Donne ta note à EleveAI, de 0 à 5, et vois ce qu'en pensent les autres.",
};

export default function AvisPage() {
  return <AvisClient />;
}
