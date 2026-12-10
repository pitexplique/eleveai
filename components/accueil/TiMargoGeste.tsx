"use client";
// components/accueil/TiMargoGeste.tsx
//
// 10/12/2026 — Frédéric, devant les panneaux bleu nuit de l'accueil : « rien ne
// doit être froid », « tout en dessin animé si possible ». Ti Margo fait son
// geste (public/ti-margo/animations, planches CSS) quand le panneau arrive à
// l'écran, et le refait au survol ou au toucher. Avant, sa pose fixe (~10 Ko).
// Décor seulement : jamais de nombre dans l'image.

import { useEffect, useRef, useState } from "react";

export type Geste = "salut" | "bravo" | "encouragement" | "reflechit" | "saut-de-joie" | "danse" | "attente";

export default function TiMargoGeste({
  geste,
  taille = 120,
  className = "",
}: {
  geste: Geste;
  taille?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tour, setTour] = useState(0); // 0 = pas encore vu ; chaque +1 rejoue le geste

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setTour(1);
      return;
    }
    const obs = new IntersectionObserver(
      (entrees) => {
        if (entrees.some((e) => e.isIntersecting)) {
          setTour(1);
          obs.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const rejouer = () => setTour((t) => (t === 0 ? 1 : t + 1));

  return (
    <div
      ref={ref}
      aria-hidden="true"
      onMouseEnter={rejouer}
      onClick={rejouer}
      className={`shrink-0 select-none ${className}`}
      style={{ width: taille, height: taille }}
    >
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/ti-margo/animations/ti-margo-animations.css" precedence="default" />
      {tour === 0 ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/ti-margo/animations/${geste}.png`} alt="" width={taille} height={taille} className="h-full w-full" />
      ) : (
        <div key={tour} className={`ti-margo ti-margo--${geste}`} style={{ width: taille, height: taille }} />
      )}
    </div>
  );
}
