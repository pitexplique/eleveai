"use client";

// LES DÉFIS À TROIS NIVEAUX, communs au calendrier de l'Avent (/noel) et aux
// fêtes de l'île (/fetes/…) — 28/11/2026. Couleurs fixes pour fond sombre.

import type { Niveau, Question } from "@/lib/noel/calendrier";
import { NIVEAUX } from "@/lib/noel/calendrier";

export const LETTRES = ["A", "B", "C"];

/* ─── Les trois niveaux ───────────────────────────────────────────────────── */
export function ChoixNiveau({ niveau, onChoix, ardoise = false }: { niveau: Niveau; onChoix: (n: Niveau) => void; ardoise?: boolean }) {
  return (
    <div className="mx-auto flex max-w-lg justify-center gap-2" role="group" aria-label="Choisis ton niveau">
      {NIVEAUX.map((n) => {
        const actif = n.id === niveau;
        return (
          <button
            key={n.id}
            type="button"
            aria-pressed={actif}
            onClick={() => onChoix(n.id)}
            className={`flex-1 rounded-xl border-2 px-2 py-2 text-center font-black transition ${
              actif
                ? "border-amber-300 bg-amber-300/15 text-amber-200"
                : ardoise
                  ? "border-white/20 text-white/80 hover:border-white/50"
                  : "border-white/15 text-sky-100 hover:border-white/40"
            }`}
          >
            <span className="block text-sm sm:text-base">{n.label}</span>
            <span className="block text-xs font-bold opacity-80">{n.classes}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ─── Les trois choix A, B, C ─────────────────────────────────────────────── */
export function Choix({ q, choisi, onChoix, grand = false }: { q: Question; choisi: number | null; onChoix: (i: number) => void; grand?: boolean }) {
  return (
    <div className={`grid gap-2 ${grand ? "sm:grid-cols-3 sm:gap-4" : "sm:grid-cols-3"}`}>
      {q.choix.map((c, i) => {
        const fini = choisi !== null;
        const bon = i === q.bonne;
        const etat = !fini
          ? "border-white/25 bg-white/5 hover:border-amber-300 hover:bg-white/10"
          : bon
            ? "border-emerald-400 bg-emerald-500/25"
            : i === choisi
              ? "border-orange-300/70 bg-orange-400/15 opacity-90"
              : "border-white/10 opacity-50";
        return (
          <button
            key={i}
            type="button"
            disabled={fini}
            onClick={() => onChoix(i)}
            className={`flex items-center gap-3 rounded-xl border-2 px-3 text-left font-black transition ${grand ? "py-4 text-2xl sm:text-4xl" : "py-3 text-lg"} ${etat}`}
          >
            <span className={`flex shrink-0 items-center justify-center rounded-lg bg-white/15 ${grand ? "h-10 w-10 text-xl sm:h-12 sm:w-12 sm:text-2xl" : "h-8 w-8 text-base"}`}>
              {LETTRES[i]}
            </span>
            <span>{c}</span>
            {fini && bon && <span aria-hidden="true" className="ml-auto">✅</span>}
          </button>
        );
      })}
    </div>
  );
}
