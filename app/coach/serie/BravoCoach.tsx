"use client";

/* ⭐⭐ 16/12/2026 — LE « BRAVO » QUI SE VOIT.
   Frédéric : « dans le coach, lorsque la réponse est bonne on ne voit pas grand-chose ;
   ce serait bien qu'il dise bravo ou très bien ». En vue simple, une réponse juste
   n'écrivait qu'un petit « Bonne réponse : … » gris sous les choix, et la question
   suivante arrivait aussitôt.

   Ici : un grand mot vert, tiré au hasard, posé en haut de l'écran pendant ~1,8 s.
   - Il ne bloque rien (`pointer-events: none`) : l'élève peut déjà répondre dessous.
   - Apparition en zoom léger puis fondu ; aucun clignotement. Mouvement réduit : il
     apparaît et disparaît, sans zoom.
   - Le ton suit l'âge : primaire enthousiaste (Ti Margo à côté), collège franc,
     lycée sobre (pas d'emoji, plus petit).
   - Le mot est aussi DIT par le coach sonore (voir `verdictOralRef` dans
     TutorV4Client). */

import { useEffect, useState } from "react";

export type TonBravo = "primaire" | "college" | "lycee";

const PRIMAIRE = new Set(["ps", "ms", "gs", "cp", "ce1", "ce2", "cm1", "cm2"]);

/* ⛔ 16/12/2026 — Frédéric précise : le « Bravo ! » est pour la GS → la 6e
   SEULEMENT. De la 5e au lycée, rien ne change : `null` = pas de Bravo. */
export function tonDuBravo(classe: string): TonBravo | null {
  if (PRIMAIRE.has(classe)) return "primaire";
  if (classe === "6e") return "college";
  return null;
}

const MOTS: Record<TonBravo, string[]> = {
  primaire: ["Bravo !", "Très bien !", "Super !", "Génial !", "Bien joué !", "Excellent !", "Magnifique !"],
  college: ["Bravo !", "Très bien !", "Excellent !", "Bien joué !", "Parfait !", "Super !"],
  lycee: ["Très bien.", "Exact.", "Bien vu.", "Parfait.", "Correct."],
};

const EMOJIS = ["🎉", "⭐", "👏", "🌟"];

/** Un mot tiré au hasard, jamais deux fois le même de suite. */
let dernierMot = "";
export function tirerBravo(ton: TonBravo): { mot: string; emoji: string } {
  const choix = MOTS[ton].filter((m) => m !== dernierMot);
  const mot = choix[Math.floor(Math.random() * choix.length)] ?? MOTS[ton][0];
  dernierMot = mot;
  const emoji = ton === "lycee" ? "" : EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  return { mot, emoji };
}

export const DUREE_BRAVO_MS = 1800;

export type Bravo = { id: number; mot: string; emoji: string; ton: TonBravo };

export default function BravoCoach({ bravo }: { bravo: Bravo | null }) {
  const [visible, setVisible] = useState<Bravo | null>(null);

  useEffect(() => {
    if (!bravo) return;
    setVisible(bravo);
    const t = window.setTimeout(() => setVisible(null), DUREE_BRAVO_MS);
    return () => window.clearTimeout(t);
  }, [bravo]);

  if (!visible) return null;
  const { mot, emoji, ton } = visible;

  const taille =
    ton === "primaire"
      ? "text-4xl sm:text-6xl px-5 py-3 sm:px-10 sm:py-5"
      : ton === "college"
      ? "text-3xl sm:text-5xl px-5 py-3 sm:px-9 sm:py-4"
      : "text-2xl sm:text-4xl px-5 py-2 sm:px-8 sm:py-3";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[14vh] z-[60] flex justify-center px-4"
    >
      <style>{STYLE}</style>
      <div
        key={visible.id}
        data-bravo-coach=""
        className={`bravo-coach flex max-w-full items-center gap-2 whitespace-nowrap rounded-3xl sm:gap-3 border-4 font-black tracking-tight shadow-2xl ${taille} ${
          ton === "lycee"
            ? "border-emerald-500 bg-white/95 text-emerald-700"
            : "border-emerald-300 bg-emerald-500 text-white"
        }`}
      >
        {ton === "primaire" ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src="/cahier-vacances/ti-margo.png"
            alt=""
            className="h-11 w-11 shrink-0 object-contain sm:h-20 sm:w-20"
          />
        ) : null}
        {ton === "lycee" ? <span className="text-emerald-500">✓</span> : null}
        <span>{mot}</span>
        {emoji ? <span>{emoji}</span> : null}
      </div>
    </div>
  );
}

const STYLE = `
.bravo-coach { animation: bravo-coach ${DUREE_BRAVO_MS}ms ease-out forwards; }
@keyframes bravo-coach {
  0%   { opacity: 0; transform: scale(0.6); }
  12%  { opacity: 1; transform: scale(1.08); }
  22%  { transform: scale(1); }
  80%  { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.98); }
}
@media (prefers-reduced-motion: reduce) {
  .bravo-coach { animation: bravo-coach-calme ${DUREE_BRAVO_MS}ms linear forwards; }
  @keyframes bravo-coach-calme { 0%, 85% { opacity: 1; } 100% { opacity: 0; } }
}
`;
