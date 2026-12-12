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

/* ⭐ 12/12/2026 — LA PLANCHE LYCÉE (Frédéric : l'essai « pour la terminale spé, pas les vidéos mais le coach »).
   Le style des vidéos lycée (manim/CHARTE-LYCEE.md, lycee_commun.py) : fond ARDOISE quadrillé, une encre
   (la craie), un seul accent orange, et Ti Margo devenu une SIGNATURE : le margouillat dessiné, posé sur le
   mur en haut à droite, immobile. Même dessin que `margouillat()` de lycee_commun.py (vu de dessus, tête
   vers la droite, 1 unité = 50 px), mêmes couleurs ardoise. */
const ARDOISE = "#1b2733";
const CRAIE = "#eef2f6";
const ACCENT_LYCEE = "#f59e4b";

function MargouillatMur({ className = "" }: { className?: string }) {
  const corps = "#93b25a";
  const trait = "#c7dba0";
  const patte = (x: number, sy: number) => {
    const dx = x > 0 ? 0.1 : -0.12;
    const main: [number, number] = [x + dx, 0.22 * sy];
    return (
      <g key={`${x}-${sy}`}>
        <line x1={x} y1={0.09 * sy} x2={main[0]} y2={main[1]} />
        {[[0.06, 0.03], [0, 0.07], [-0.06, 0.04]].map(([ddx, ddy]) => (
          <line key={`${ddx}`} x1={main[0]} y1={main[1]} x2={main[0] + ddx} y2={(0.22 + ddy) * sy} />
        ))}
      </g>
    );
  };
  return (
    <svg viewBox="-0.82 -0.36 1.3 0.72" aria-hidden="true" className={className}>
      {/* y vers le BAS en SVG : on retourne le dessin de Manim (y vers le haut) */}
      <g transform="scale(1,-1)">
        <path d="M -0.18 0 C -0.44 0.04 -0.58 -0.10 -0.76 -0.02" fill="none" stroke="#6f8a3e" strokeWidth={0.05} strokeLinecap="round" />
        <g stroke={trait} strokeWidth={0.022} strokeLinecap="round">
          {patte(-0.14, 1)}
          {patte(-0.14, -1)}
          {patte(0.12, 1)}
          {patte(0.12, -1)}
        </g>
        <ellipse cx={0} cy={0} rx={0.22} ry={0.1} fill={corps} stroke={trait} strokeWidth={0.012} />
        <ellipse cx={0.3} cy={0} rx={0.13} ry={0.095} fill={corps} stroke={trait} strokeWidth={0.012} />
        <circle cx={0.35} cy={0.055} r={0.026} fill="#1d1c16" />
        <circle cx={0.35} cy={-0.055} r={0.026} fill="#1d1c16" />
      </g>
    </svg>
  );
}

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
  if (sobre) {
    return (
      <div
        data-scene-planche=""
        data-planche-lycee=""
        className="relative overflow-hidden rounded-3xl shadow-md ring-1 ring-slate-900/40"
        style={{
          background: ARDOISE,
          backgroundImage: [
            "linear-gradient(rgba(238,242,246,.13) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(238,242,246,.13) 1px, transparent 1px)",
            "linear-gradient(rgba(238,242,246,.06) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(238,242,246,.06) 1px, transparent 1px)",
          ].join(","),
          backgroundSize: "80px 80px, 80px 80px, 16px 16px, 16px 16px",
        }}
      >
        <style>{`
          @keyframes planche-apparait { from { opacity: 0; transform: translateY(8px) scale(.96); } to { opacity: 1; transform: none; } }
          [data-scene-planche] [data-choix-planche] { animation: planche-apparait .35s ease-out both; }
          @media (prefers-reduced-motion: reduce) {
            [data-scene-planche] * { animation: none !important; }
          }
        `}</style>

        {/* Ti Margo, signature : le margouillat posé sur le mur, en haut à droite, immobile. */}
        <MargouillatMur className={`absolute right-3 -top-1 z-20 rotate-[-25deg] sm:right-5 ${grand ? "w-40" : "w-24 sm:w-32"}`} />

        <div className="relative grid items-center gap-4 p-3 pt-14 sm:p-5 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(300px,400px)] lg:gap-6 lg:p-6 lg:pt-20">
          <div
            className="flex min-h-[260px] w-full items-center justify-center rounded-xl border-2 p-3 sm:min-h-[320px] sm:p-4"
            style={{ borderColor: "rgba(238,242,246,.35)", background: "rgba(16,24,32,.55)", color: CRAIE }}
          >
            {tableau}
          </div>

          {/* La carte : une feuille du carnet posée sur l'ardoise (les boutons du coach restent lisibles). */}
          <div
            className="relative z-10 rounded-2xl border-[3px] px-4 pb-4 pt-7 shadow-xl sm:px-5"
            style={{ background: "#f7f3e8", borderColor: "#1f3a67" }}
          >
            <div
              className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full px-5 py-1 text-base font-black shadow-sm"
              style={{ background: ACCENT_LYCEE, color: ARDOISE }}
            >
              Question !
            </div>
            {carte}
          </div>
        </div>
      </div>
    );
  }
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
