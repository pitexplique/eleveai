"use client";

// Pilule de l'accueil, sous la bande des chiffres (09/12, Frédéric : « enlever cette
// section [les fêtes] et ajouter un lien vers l'enquête sur la page d'accueil »).
// Pilule fine, blanche et verte (09/12 : le bleu nuit ne lui plaisait pas) ;
// un clic ouvre la fenêtre de l'enquête de satisfaction.

import { useCallback, useRef, useState } from "react";
import ModaleEnquete from "./ModaleEnquete";

export default function BandeauEnquete({ slug = "avis-eleveai" }: { slug?: string }) {
  const [ouverte, setOuverte] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);
  const fermer = useCallback(() => {
    setOuverte(false);
    bouton.current?.focus();
  }, []);

  return (
    <>
      <button
        ref={bouton}
        type="button"
        onClick={() => setOuverte(true)}
        className="group mx-auto mt-4 flex w-fit max-w-full items-center gap-2 rounded-full bg-white py-1.5 pl-2 pr-4 text-emerald-900 shadow-md ring-2 ring-emerald-300 transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 sm:mt-6 sm:gap-3 sm:pr-5"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cahier-vacances/ti-margo.png" alt="" width={112} height={140} className="h-8 w-auto shrink-0 sm:h-9" />
        <span className="shrink-0 text-sm font-black text-emerald-800 sm:text-base">Tu penses quoi d&apos;EleveAI&nbsp;?</span>
        <span className="hidden rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900 sm:inline">
          Note de 0 à 5 · anonyme
        </span>
        <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-emerald-600 px-3 py-1 text-sm font-black text-white group-hover:bg-emerald-500 sm:text-base">
          <span className="hidden sm:inline">Donne ton avis</span>
          <span className="sr-only sm:hidden">Donne ton avis</span>
          <span aria-hidden="true" className="text-lg font-black text-white transition group-hover:translate-x-1">→</span>
        </span>
      </button>
      {ouverte && <ModaleEnquete slug={slug} onClose={fermer} />}
    </>
  );
}
