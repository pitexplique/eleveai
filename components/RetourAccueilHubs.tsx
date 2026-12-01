"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ACCES_DIRECTS } from "@/components/accueil/TuilesAcces";

/* ⭐ 01/12/2026 — Frédéric : « manque lien retour vers accueil dans tous les
   hubs », « un lien clair », « en haut à gauche ». Les hubs sont les tuiles de
   l'accueil (ACCES_DIRECTS) : chacun reçoit ce bouton, sous l'en-tête. Une
   nouvelle tuile l'a d'office. */
const HUBS = new Set(ACCES_DIRECTS.map((a) => a.href));

export default function RetourAccueilHubs() {
  const chemin = usePathname();
  if (!chemin || !HUBS.has(chemin.replace(/\/$/, ""))) return null;
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-3">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-black text-sky-700 shadow-sm transition hover:bg-sky-50"
      >
        ← Retour à l’accueil
      </Link>
    </div>
  );
}
