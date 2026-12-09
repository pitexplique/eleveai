"use client";

// Bouton de l'accueil (09/12, Frédéric) : Ti Margo demande « Tu penses quoi
// d'EleveAI ? » ; un clic ouvre la fenêtre de l'enquête de satisfaction
// (histogramme des votes 0 à 5 + vote).

import { useCallback, useRef, useState } from "react";
import ModaleEnquete from "./ModaleEnquete";

export default function BoutonEnquete({ slug = "avis-eleveai" }: { slug?: string }) {
  const [ouverte, setOuverte] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);
  const fermer = useCallback(() => {
    setOuverte(false);
    bouton.current?.focus(); // le clavier revient sur le bouton
  }, []);

  return (
    <>
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-3xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-emerald-50 p-5 sm:flex-row sm:p-6">
        <div className="flex items-end gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cahier-vacances/ti-margo.png"
            alt="Ti Margo"
            width={112}
            height={140}
            className="h-24 w-auto shrink-0 object-contain"
          />
          <p className="mb-3 rounded-3xl rounded-bl-sm border-4 border-amber-300 bg-white px-4 py-2 text-xl font-black leading-snug text-amber-950 sm:text-2xl">
            Tu penses quoi d&apos;EleveAI&nbsp;?
          </p>
        </div>
        <button
          ref={bouton}
          type="button"
          onClick={() => setOuverte(true)}
          className="shrink-0 rounded-full bg-emerald-600 px-6 py-3 text-lg font-black text-white shadow-md transition hover:bg-emerald-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 sm:ml-auto"
        >
          ⭐ Donne ton avis
        </button>
      </div>
      {ouverte && <ModaleEnquete slug={slug} onClose={fermer} />}
    </>
  );
}
