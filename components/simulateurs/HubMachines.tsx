"use client";

// LE HUB DES MACHINES, FILTRÉ PAR NIVEAU — 05/12 (tour du site par Fable).
// Avant : 24 cartes sans aucune indication de classe ; un élève de CP et un
// élève de Terminale voyaient la même liste, et le cyclone (le préféré des
// élèves de Frédéric) arrivait en 8e position, à 17 écrans de téléphone.
// Maintenant : un filtre École / Collège / Lycée, une pastille sur chaque
// carte, trois rubriques qui disent ce qu'elles contiennent, le cyclone devant.

import { useState } from "react";
import CarteMachine from "@/components/simulateurs/CarteMachine";
import { MACHINES, NOM_NIVEAU, type Machine, type Niveau, type Rubrique } from "@/lib/simulateurs";

const RUBRIQUES: { id: Rubrique; titre: string; sous: string }[] = [
  {
    id: "nature",
    titre: "La nature et les métiers",
    sous: "Le cyclone, le volcan, l'usine, l'hôtel : le réel transformé en machine.",
  },
  {
    id: "fetes",
    titre: "Les fêtes",
    sous: "Noël, Dipavali, l'Aïd, la Fèt Kaf, le Nouvel An chinois : compter, partager, mesurer.",
  },
  {
    id: "maths",
    titre: "Un peu de maths",
    sous: "Des histoires pour tous, des maths qui vont loin : surtout pour le lycée.",
  },
];

const FILTRES: { id: Niveau | "tout"; nom: string }[] = [
  { id: "tout", nom: "Toutes" },
  { id: "ecole", nom: "École · CP → CM2" },
  { id: "college", nom: "Collège · 6e → 3e" },
  { id: "lycee", nom: "Lycée" },
];

/** Le préféré d'abord, puis l'ordre du catalogue. */
function ordonner(machines: Machine[]): Machine[] {
  return [...machines].sort((a, b) => Number(Boolean(b.prefere)) - Number(Boolean(a.prefere)));
}

export default function HubMachines() {
  const [niveau, setNiveau] = useState<Niveau | "tout">("tout");
  const visibles = MACHINES.filter((m) => niveau === "tout" || m.niveaux.includes(niveau));

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Choisir un niveau">
        <span className="mr-1 text-sm font-black">Pour quelle classe ?</span>
        {FILTRES.map((f) => {
          const actif = f.id === niveau;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={actif}
              onClick={() => setNiveau(f.id)}
              className={`min-h-[44px] rounded-sm border-2 border-cyan-800 px-4 py-2 text-sm font-black transition ${
                actif ? "bg-cyan-800 text-[#f0fafc]" : "bg-cyan-800/[0.06] text-cyan-800 hover:bg-cyan-800/15"
              }`}
            >
              {f.nom}
            </button>
          );
        })}
        <span className="text-sm font-bold text-[#1d1c16]/60" aria-live="polite">
          {visibles.length} machine{visibles.length > 1 ? "s" : ""}
        </span>
      </div>

      {RUBRIQUES.map((r) => {
        const machines = ordonner(visibles.filter((m) => m.rubrique === r.id));
        if (machines.length === 0) return null;
        return (
          <section key={r.id} className="mt-10">
            <h2 className="font-serif text-2xl font-black sm:text-3xl">{r.titre}</h2>
            <p className="mt-1 text-sm text-[#1d1c16]/60">{r.sous}</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {machines.map((m) => (
                <CarteMachine
                  key={m.href}
                  href={m.href}
                  image={m.image}
                  emoji={m.emoji}
                  titre={m.nom}
                  texte={m.notion}
                  cta={`🎛️ ${m.cta} →`}
                  pastilles={m.niveaux.map((n) => NOM_NIVEAU[n])}
                  ruban={m.prefere ? "⭐ Le préféré des élèves" : null}
                />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
