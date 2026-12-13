"use client";

// Pastille « Cyclone en direct » de l'accueil (13/12/2026, Frédéric, à propos
// de Bertrand : « on le met sur la page d'accueil ? »).
// ⭐ Elle ne se montre QUE s'il y a un cyclone EN COURS dans le sud-ouest de
// l'océan Indien (/api/cyclone-direct, bulletins Météo-France via GDACS), puis
// s'efface seule. Lue côté navigateur : l'accueil reste statique.

import Link from "next/link";
import { useEffect, useState } from "react";

type Cyclone = { nom: string; position: { lon: number; lat: number } };

// Distance à La Réunion (même calcul que le simulateur).
function kmDeLaReunion(p: { lon: number; lat: number }) {
  const R = { lon: 55.53, lat: -21.11 };
  const latM = (((p.lat + R.lat) / 2) * Math.PI) / 180;
  return Math.hypot((p.lon - R.lon) * 111.32 * Math.cos(latM), (p.lat - R.lat) * 110.57);
}

// « BERTRAND » → « Bertrand » (13/12, Frédéric : « renomme en cyclone Bertrand »).
const joli = (nom: string) => nom.charAt(0) + nom.slice(1).toLowerCase();

export default function PastilleCyclone() {
  const [c, setC] = useState<Cyclone | null>(null);
  useEffect(() => {
    let vivant = true;
    fetch("/api/cyclone-direct")
      .then((r) => r.json())
      .then((j: { ok: boolean; cyclones?: Cyclone[] }) => {
        if (vivant && j.ok && j.cyclones?.length) setC(j.cyclones[0]);
      })
      .catch(() => {});
    return () => {
      vivant = false;
    };
  }, []);
  if (!c) return null;
  const km = Math.round(kmDeLaReunion(c.position) / 10) * 10;
  return (
    <Link
      href="/simulateur-cyclone"
      className="group mx-auto mt-3 flex w-fit max-w-full items-center gap-2 rounded-full bg-white py-1.5 pl-3 pr-4 text-red-900 shadow-md ring-2 ring-red-300 transition hover:-translate-y-0.5 hover:shadow-lg sm:gap-3 sm:pr-5"
    >
      <span aria-hidden className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
      </span>
      <span className="text-sm font-black sm:text-base">🌀 Cyclone {joli(c.nom)} en direct</span>
      <span className="hidden rounded-full bg-red-50 px-3 py-1 text-sm font-bold sm:inline">
        à {km.toLocaleString("fr-FR")} km de La Réunion · suis sa trace
      </span>
      <span aria-hidden className="text-lg font-black transition group-hover:translate-x-1">→</span>
    </Link>
  );
}
