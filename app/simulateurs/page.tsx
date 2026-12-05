import type { Metadata } from "next";
import Link from "next/link";
import { NB_MACHINES } from "@/lib/simulateurs";
import MachinesPanel from "@/components/simulateurs/MachinesPanel";
import HubMachines from "@/components/simulateurs/HubMachines";

const PAPER = "#f6f1e4";
const INK = "#1d1c16";

export const metadata: Metadata = {
  title: "Les machines dans ta main — les simulateurs de maths",
  description: `${NB_MACHINES} machines pour comprendre les maths en agissant sur le dessin, du CP à la Terminale : le cyclone, le volcan, le barrage, le lagon, la salle de sport, la loi normale, l'aiguille de Kakeya, la Diagonale des Fous… Chaque machine t'explique, puis t'envoie t'entraîner avec le coach.`,
  alternates: {
    canonical: "/simulateurs",
    languages: { "fr-FR": "/simulateurs", en: "/en/simulators" },
  },
  keywords: [
    "simulateur pédagogique",
    "simulateur maths",
    "machines dans ta main",
    "La Réunion",
    "cyclone",
    "volcan",
    "barrage",
    "lagon",
    "loi normale",
    "exponentielle",
    "loi de Pareto",
    "Diagonale des Fous",
  ],
  openGraph: {
    title: "Les machines dans ta main — les simulateurs d'EleveAI",
    description: `Agis sur le dessin, comprends les maths, puis entraîne-toi avec le coach. ${NB_MACHINES} simulateurs, du CP à la Terminale.`,
    url: "/simulateurs",
    type: "website",
    siteName: "EleveAI",
    locale: "fr_FR",
  },
};

export default function SimulateursPage() {
  return (
    <main className="min-h-screen px-4 pb-16 pt-8 sm:px-6" style={{ backgroundColor: PAPER, color: INK }}>
      <div className="mx-auto max-w-6xl">
        {/* Manchette */}
        <header className="border-b-4 border-double border-[#1d1c16] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#1d1c16]/65">
              Les simulateurs · Comprendre en agissant
            </p>
            <Link
              href="/en/simulators"
              className="rounded-sm border-2 border-cyan-800 bg-cyan-800/[0.06] px-3.5 py-1.5 text-sm font-black text-cyan-800 transition hover:bg-cyan-800 hover:text-[#f0fafc]"
            >
              🌐 In English →
            </Link>
          </div>
          <div className="mt-2 grid items-center gap-5 sm:grid-cols-[1fr_auto]">
            <div>
              <h1 className="font-serif text-4xl font-black leading-none tracking-tight sm:text-6xl">
                Les machines dans ta main
              </h1>
              <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-[#1d1c16]/80">
                {NB_MACHINES} machines où tu agis sur le dessin : tu traces la route du
                cyclone, tu coupes la canne, tu poses les boules du sapin. La machine
                répond et calcule avec toi. Tu comprends d&apos;abord, puis tu{" "}
                <b>t&apos;entraînes avec le coach</b>.
              </p>
            </div>
            <div className="w-full max-w-[280px] justify-self-center border-2 border-cyan-800 bg-cyan-800/[0.05] p-3 sm:justify-self-end">
              <MachinesPanel className="w-full" />
            </div>
          </div>
        </header>

        <HubMachines />

        {/* La règle, rappelée : la machine est une porte, elle ramène au coach. */}
        <div className="mt-12 border-t-2 border-[#1d1c16] pt-5 text-center">
          <p className="mx-auto max-w-2xl font-serif text-lg font-black leading-snug">
            Chaque machine est une porte : elle te fait comprendre — puis elle te
            renvoie t&apos;entraîner.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            <Link
              href="/coach-ia/maths?from=simulateur"
              className="rounded-sm bg-cyan-800 px-5 py-2.5 text-sm font-black text-[#f0fafc] transition hover:bg-[#1d1c16]"
            >
              ✏️ Entraîne-toi avec le Coach →
            </Link>
            <Link
              href="/explorer#parcours"
              className="rounded-sm border-2 border-cyan-800 px-5 py-2.5 text-sm font-black text-cyan-800 transition hover:bg-cyan-800 hover:text-[#f0fafc]"
            >
              🧭 Teste-toi — Évaluation annuelle →
            </Link>
          </div>
          <div className="mt-5 border-t border-[#1d1c16]/15 pt-4">
            <Link
              href="/en/simulators"
              className="inline-flex items-center gap-2 rounded-sm border-2 border-cyan-800 bg-cyan-800/[0.06] px-5 py-2.5 text-sm font-black text-cyan-800 transition hover:bg-cyan-800 hover:text-[#f0fafc]"
            >
              🌐 In English — the simulators in English →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
