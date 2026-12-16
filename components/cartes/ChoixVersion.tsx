"use client";
// ─── Carte mentale : « remplie » ou « à compléter », choisie dans le navigateur ──
// ⭐ 16/12/2026 — la page lisait `searchParams.version` côté serveur, ce qui la
// rendait dynamique : une fonction Vercel à CHAQUE visite (3 400 en 12 h). Le
// serveur rend maintenant les deux versions une fois (page en cache) et ce
// composant affiche celle que demande `?version=a-completer`. Les liens et les
// QR existants ne changent pas.
import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";

export default function ChoixVersion({ remplie, aCompleter }: { remplie: ReactNode; aCompleter: ReactNode }) {
  const version = useSearchParams().get("version");
  return <>{version === "a-completer" ? aCompleter : remplie}</>;
}
