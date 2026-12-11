"use client";

/* ⭐ 10/12/2026 — LA QUESTION POSÉE COMME UNE IMAGE DE LA PLANCHE TI MARGO.
   Frédéric, sur la planche d'une vidéo Ti Margo (CE2, « facteur / produit ») :
   « chaque question devrait être posée comme une image de la planche ». Un
   élève de CP n'arrivait pas à lire la page du coach. Dans la vidéo, il n'y a
   presque rien à lire, parce que :
   - Ti Margo est devant le tableau, à gauche ;
   - le dessin est en grand sur le tableau vert ;
   - la carte blanche « Question ! » est à droite, avec les choix A, B, C qui
     arrivent un par un.
   Première version pour la symétrie axiale de 6e (essai en classe avec ses 6e),
   et partout avec `?planche=1` dans l'adresse ; `?planche=0` la coupe.
   Sur téléphone : le tableau, puis la carte en dessous, sans Ti Margo. */

import type { ReactNode } from "react";

export default function ScenePlanche({
  tableau,
  carte,
  grand = false,
  personnage = "/cahier-vacances/ti-margo.png",
  sobre = false,
}: {
  /** Ce qui s'affiche au tableau vert : le dessin, ou l'énoncé à la craie. */
  tableau: ReactNode;
  /** Le contenu de la carte « Question ! » : énoncé, 🔊, réponses. */
  carte: ReactNode;
  /** Affichage classe (projection). */
  grand?: boolean;
  /** L'image du personnage devant le tableau : Ti Margo, du CP à la 4e (11/12/2026 : la version ado écartée). */
  personnage?: string;
  /** Lycée (11/12/2026, « de la terminale jusqu'au CP ») : comme dans la charte des vidéos lycée,
   *  Ti Margo devient une signature, plus petit et immobile dans le coin, sans se balancer. */
  sobre?: boolean;
}) {
  return (
    <div
      data-scene-planche=""
      className="relative overflow-hidden rounded-3xl shadow-md ring-1 ring-amber-900/20"
      style={{ background: "linear-gradient(#fbeed3 0%, #f6e3bb 78%, #c98b4f 78%, #b97a42 100%)" }}
    >
      <style>{`
        @keyframes planche-margo { 0%,100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-6px) rotate(1deg); } }
        @keyframes planche-apparait { from { opacity: 0; transform: translateY(8px) scale(.96); } to { opacity: 1; transform: none; } }
        [data-scene-planche] [data-choix-planche] { animation: planche-apparait .35s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          [data-scene-planche] * { animation: none !important; }
        }
      `}</style>

      {/* La fenêtre de la classe, comme dans les films. */}
      <div
        aria-hidden="true"
        className="absolute left-4 top-4 hidden h-24 w-20 rounded-sm border-[6px] border-white bg-sky-300 shadow-sm md:block"
      >
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-white" />
        <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-white" />
      </div>
      {/* Les lattes du plancher. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[22%]"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent 0 118px, rgba(90,50,20,.25) 118px 121px)" }}
      />

      <div className="relative grid items-center gap-4 p-3 sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(300px,400px)] lg:gap-6 lg:p-6">
        <div className="relative flex items-end md:pl-24 lg:pl-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={personnage}
            alt=""
            aria-hidden="true"
            width={112}
            height={140}
            className={`absolute bottom-[-12px] left-[-8px] z-10 hidden w-auto object-contain drop-shadow-md md:block ${sobre ? (grand ? "h-44" : "h-32 lg:h-36") : grand ? "h-64" : "h-52 lg:h-60"}`}
            style={sobre ? undefined : { animation: "planche-margo 3.2s ease-in-out infinite", transformOrigin: "bottom center" }}
          />
          <div
            className="flex min-h-[260px] w-full items-center justify-center rounded-xl border-[10px] border-amber-800 p-3 shadow-[inset_0_0_30px_rgba(0,0,0,.35)] sm:min-h-[320px] sm:p-4"
            style={{ background: "#21483a" }}
          >
            {tableau}
          </div>
        </div>

        <div className="relative z-10 rounded-2xl border-[3px] border-slate-700 bg-white px-4 pb-4 pt-7 shadow-xl sm:px-5">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-5 py-1 text-base font-black text-amber-950 shadow-sm ring-2 ring-amber-600">
            Question !
          </div>
          {carte}
        </div>
      </div>
    </div>
  );
}
