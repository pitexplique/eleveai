"use client";

// 🎬 LE TABLEAU DE BORD D'EXEMPLE (05/12/2026). Un visiteur sans compte ne
// voyait jamais ce qu'on lui propose : un mur « Tu dois être connecté ». Il
// voit maintenant le VRAI tableau de bord (mêmes cartes que l'élève connecté :
// cockpit, jardin, « Mes notions »), rempli avec « Léa, CE2 ».
//
// ⛔ Aucun appel réseau, aucune écriture : tout vient de donneesExemple.ts.
// ⛔ Les cartes qui écrivent ou n'ont pas de sens sans compte (pseudo, avatar,
//    passions, code parent, journal, récompenses, message de la classe, avis)
//    ne sont PAS montées ici.
// ⛔ Ni prix ni offre dans cette page : un bandeau, un bouton, un lien.

import Link from "next/link";
import { useMemo, useState } from "react";

import CarteCockpit from "./CarteCockpit";
import CarteMesNotions from "./CarteMesNotions";
import CarteMonJardin from "./CarteMonJardin";
import { CLASSE_EXEMPLE_AFFICHEE, PRENOM_EXEMPLE, construireExemple } from "./donneesExemple";

const LIEN_INSCRIPTION = "/auth/signin?mode=eleve&inscription=1&next=/dashboard-eleve";
const LIEN_CONNEXION = "/auth/signin?mode=eleve&next=/dashboard-eleve";

export default function DemoTableauDeBord() {
  // Les dates de l'exemple sont calculées une fois, à l'affichage.
  const exemple = useMemo(() => construireExemple(Date.now()), []);
  // Le choix de la vue n'est PAS gardé dans le navigateur : c'est une visite.
  const [vue, setVue] = useState<"cockpit" | "jardin">("cockpit");
  const { semaine } = exemple;

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-sky-50 to-yellow-50 px-4 py-6 text-slate-950 sm:py-8">
      <section className="mx-auto max-w-7xl">
        {/* ── Le bandeau : c'est un exemple, et voici comment avoir le sien ── */}
        <div className="rounded-3xl border-2 border-amber-300 bg-amber-50 p-4 shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-5">
          <p className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
            <span className="mr-2 inline-block rounded-full bg-amber-300 px-3 py-0.5 text-sm font-black uppercase tracking-wide text-amber-950">
              Exemple
            </span>
            Voici le tableau de bord de {PRENOM_EXEMPLE}, en {CLASSE_EXEMPLE_AFFICHEE}. Crée ton compte pour avoir le tien.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-0 sm:shrink-0 sm:flex-col sm:items-end sm:gap-y-1">
            <Link
              href={LIEN_INSCRIPTION}
              className="inline-flex rounded-full bg-emerald-600 px-6 py-3 text-base font-black text-white shadow-lg transition hover:bg-emerald-500"
            >
              Créer mon compte
            </Link>
            <Link href={LIEN_CONNEXION} className="text-sm font-semibold text-slate-600 underline underline-offset-2 hover:text-slate-900">
              J&apos;ai déjà un compte
            </Link>
          </div>
        </div>

        {/* ── L'en-tête, comme celui de l'élève connecté ── */}
        <div className="mt-5 rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-2xl backdrop-blur-xl sm:p-6">
          <h1 className="text-3xl font-black md:text-5xl">Mon tableau de bord</h1>
          <p className="mt-2 text-lg font-black text-slate-800">
            {PRENOM_EXEMPLE}, {CLASSE_EXEMPLE_AFFICHEE} 👋
          </p>
          <p className="mt-1 font-semibold text-slate-700">
            Cette semaine : {semaine.jours} jours, {semaine.questions} questions, {semaine.pourcentage} % de réponses justes
            {" "}({semaine.justes} bonnes réponses sur {semaine.questions}).
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-600">
            Tout ce que tu fais au coach et dans les fiches d&apos;exercices se range ici, tout seul.
          </p>
        </div>

        {/* ✈️ / 🌿 Les deux vues, comme pour l'élève connecté. */}
        <div className="mt-6 flex justify-center">
          <div role="tablist" aria-label="Choisis ta vue" className="inline-flex gap-1 rounded-full bg-white/90 p-1.5 shadow-lg ring-1 ring-slate-200">
            {([
              { id: "cockpit", label: "✈️ Cockpit", actif: "bg-slate-900 text-white" },
              { id: "jardin", label: "🌿 Mon jardin", actif: "bg-emerald-600 text-white" },
            ] as const).map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={vue === c.id}
                onClick={() => setVue(c.id)}
                className={`rounded-full px-4 py-2.5 text-base font-black transition sm:px-5 ${
                  vue === c.id ? `${c.actif} shadow` : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {vue === "jardin" ? (
          <CarteMonJardin notions={exemple.notions} />
        ) : (
          <CarteCockpit
            seances={exemple.seances}
            notions={exemple.notions}
            titreNotion={exemple.titreNotion}
            periodeInitiale={7}
          />
        )}

        <CarteMesNotions notions={exemple.notions} />

        {/* ── En bas d'une longue page : le même bouton, pas une autre offre ── */}
        <div className="mt-6 rounded-3xl border-2 border-amber-300 bg-amber-50 p-5 text-center shadow-lg">
          <p className="text-lg font-black text-slate-900">
            C&apos;était l&apos;exemple de {PRENOM_EXEMPLE}. Et le tien, il ressemblera à quoi ?
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link
              href={LIEN_INSCRIPTION}
              className="inline-flex rounded-full bg-emerald-600 px-6 py-3 text-base font-black text-white shadow-lg transition hover:bg-emerald-500"
            >
              Créer mon compte
            </Link>
            <Link href={LIEN_CONNEXION} className="text-sm font-semibold text-slate-600 underline underline-offset-2 hover:text-slate-900">
              J&apos;ai déjà un compte
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
