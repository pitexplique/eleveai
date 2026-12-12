// Pastille « Cahiers de vacances » de l'accueil, sous la bande des chiffres, à côté
// de celle de l'enquête (12/12/2026, Frédéric : « où on branche les cahiers de
// vacances dans la page d'accueil ? » → « 1 2 et 3 »).
// ⭐ Elle ne se montre QUE pendant les vacances, puis s'efface seule :
//   - l'été austral (vacances de La Réunion) : du 1er décembre au 31 janvier ;
//   - l'été de métropole : juillet et août.
// L'accueil se régénère toutes les heures (`revalidate = 3600`) : la date est relue.

import Link from "next/link";

export function enVacances(d = new Date()): "noel" | "ete" | null {
  const m = d.getMonth() + 1;
  if (m === 12 || m === 1) return "noel";
  if (m === 7 || m === 8) return "ete";
  return null;
}

export default function PastilleCahiers() {
  const saison = enVacances();
  if (!saison) return null;
  return (
    <Link
      href="/cahier-vacances"
      className="group mx-auto mt-3 flex w-fit max-w-full items-center gap-2 rounded-full bg-white py-1.5 pl-3 pr-4 text-amber-900 shadow-md ring-2 ring-amber-300 transition hover:-translate-y-0.5 hover:shadow-lg sm:gap-3 sm:pr-5"
    >
      <span aria-hidden className="text-xl sm:text-2xl">{saison === "noel" ? "🎄" : "☀️"}</span>
      <span className="text-sm font-black sm:text-base">Cahiers de vacances</span>
      <span className="hidden rounded-full bg-amber-100 px-3 py-1 text-sm font-bold sm:inline">
        À imprimer · gratuits · du CP au Bac
      </span>
      <span aria-hidden className="text-lg font-black transition group-hover:translate-x-1">→</span>
    </Link>
  );
}
