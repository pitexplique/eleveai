"use client";

// Les défis d'une fête (gabarit commun, voir lib/fetes/fetes.ts) : niveau au choix,
// chaque défi se fait sur place ou se PROJETTE en plein écran sur fond ardoise.

import { useEffect, useRef, useState } from "react";
import { ChoixNiveau, Choix, LETTRES } from "@/components/fetes/DefiTroisNiveaux";
import type { DefiFete, Niveau } from "@/lib/fetes/fetes";

const CLE_NIVEAU = "noel-niveau"; // le même que le calendrier : l'élève garde son niveau

export default function DefisFete({ defis }: { defis: DefiFete[] }) {
  const [niveau, setNiveau] = useState<Niveau>("cm");
  useEffect(() => {
    try {
      const n = localStorage.getItem(CLE_NIVEAU);
      if (n === "ecole" || n === "cm" || n === "college") setNiveau(n);
    } catch {}
  }, []);
  function choisir(n: Niveau) {
    setNiveau(n);
    try {
      localStorage.setItem(CLE_NIVEAU, n);
    } catch {}
  }

  if (defis.length === 0) {
    return (
      <p className="mx-auto max-w-md rounded-2xl bg-white/10 px-4 py-3 text-center font-bold ring-1 ring-white/20">
        🦎 Ti Margo prépare les défis de cette fête. Reviens bientôt !
      </p>
    );
  }
  return (
    <div>
      <ChoixNiveau niveau={niveau} onChoix={choisir} />
      <div className="mt-6 space-y-6">
        {defis.map((d, i) => (
          <CarteFete key={`${i}-${niveau}`} defi={d} numero={i + 1} niveau={niveau} />
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-white/75">
        En classe : « Projeter » met le défi en grand sur fond d&rsquo;ardoise. Laissez chercher, votez A, B ou C, puis montrez la solution.
      </p>
    </div>
  );
}

function CarteFete({ defi, numero, niveau }: { defi: DefiFete; numero: number; niveau: Niveau }) {
  const q = defi.questions[niveau];
  const [choisi, setChoisi] = useState<number | null>(null);
  const [plein, setPlein] = useState(false);
  const zone = useRef<HTMLElement>(null);

  useEffect(() => {
    const suivre = () => setPlein(document.fullscreenElement === zone.current);
    document.addEventListener("fullscreenchange", suivre);
    return () => document.removeEventListener("fullscreenchange", suivre);
  }, []);

  function projeter() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else zone.current?.requestFullscreen?.().catch(() => {});
  }

  return (
    <article
      ref={zone}
      className={`mx-auto max-w-3xl rounded-3xl p-5 ring-1 sm:p-7 ${
        plein ? "max-w-none overflow-auto rounded-none bg-[#2b3a33] p-[5vw] ring-0" : "bg-black/25 ring-white/15"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className={`font-black uppercase tracking-wide text-amber-200 ${plein ? "text-2xl" : "text-sm"}`}>
          {defi.emoji} Défi {numero} · {defi.titre}
        </p>
        <button type="button" onClick={projeter} className="shrink-0 rounded-lg border-2 border-white/30 px-3 py-1 text-sm font-black hover:border-white/60">
          {plein ? "✕ Fermer" : "⛶ Projeter"}
        </button>
      </div>
      <h2 className={`mt-3 leading-snug ${plein ? "font-[cursive] text-3xl sm:text-5xl" : "text-xl font-bold sm:text-2xl"}`}>{q.enonce}</h2>
      <div className="mt-5">
        <Choix q={q} choisi={choisi} onChoix={setChoisi} grand={plein} />
      </div>
      {choisi !== null && (
        <div className={`mt-5 rounded-2xl bg-black/30 p-4 ring-1 ring-white/10 ${plein ? "text-2xl sm:text-3xl" : ""}`} aria-live="polite">
          <p className="font-black">{choisi === q.bonne ? "🎉 Bravo, c'est juste !" : `La bonne réponse est ${LETTRES[q.bonne]}.`}</p>
          <p className="mt-1 text-white/90">{q.solution}</p>
        </div>
      )}
    </article>
  );
}
