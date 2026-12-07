"use client";

// Les deux morceaux de /espace-eleves qui ont besoin du navigateur (07/12/2026) :
// le bouton du haut (il change si l'élève est connecté) et l'aperçu du tableau
// de bord (« Léa, CE2 », les mêmes cartes et les mêmes données que
// /dashboard-eleve sans compte : app/dashboard-eleve/DemoTableauDeBord.tsx).
// ⛔ Aucun appel réseau ici : tout vient de donneesExemple.ts.

import Link from "next/link";
import { useMemo, useState } from "react";

import { useEleve } from "@/context/EleveContext";
import CarteCockpit from "@/app/dashboard-eleve/CarteCockpit";
import CarteMonJardin from "@/app/dashboard-eleve/CarteMonJardin";
import { CLASSE_EXEMPLE_AFFICHEE, PRENOM_EXEMPLE, construireExemple } from "@/app/dashboard-eleve/donneesExemple";

function useConnecte() {
  const contexte = useEleve() as unknown as { eleve?: unknown | null };
  return Boolean(contexte.eleve);
}

/** L'appel du haut : UN bouton. Connecté → son tableau de bord ; sinon → le code de classe. */
export function BoutonMonEspace() {
  const connecte = useConnecte();
  const bouton =
    "inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-lg font-black text-white shadow-lg ring-4 ring-emerald-200 transition hover:bg-emerald-500";

  if (connecte) {
    return (
      <Link href="/dashboard-eleve" className={bouton}>
        Mon tableau de bord ›
      </Link>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <Link href="/auth/signin-eleve" className={bouton}>
        J&apos;ai un code de classe ›
      </Link>
      <Link
        href="/auth/signin?mode=eleve&inscription=1&next=/dashboard-eleve"
        className="text-base font-bold text-teal-800 underline underline-offset-2 hover:text-teal-600"
      >
        Créer mon compte
      </Link>
    </div>
  );
}

/** L'aperçu du tableau de bord : Cockpit ou Jardin, rempli avec l'élève d'exemple. */
export function ApercuTableauDeBord() {
  const connecte = useConnecte();
  // Les dates de l'exemple sont calculées une fois, à l'affichage.
  const exemple = useMemo(() => construireExemple(Date.now()), []);
  const [vue, setVue] = useState<"cockpit" | "jardin">("cockpit");

  return (
    <div className="rounded-3xl bg-gradient-to-br from-emerald-50 via-sky-50 to-yellow-50 p-3 ring-1 ring-slate-200 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-base font-bold text-slate-900 sm:text-lg">
          <span className="mr-2 inline-block rounded-full bg-amber-300 px-3 py-0.5 text-sm font-black uppercase tracking-wide text-amber-950">
            Exemple
          </span>
          Le tableau de bord de {PRENOM_EXEMPLE}, en {CLASSE_EXEMPLE_AFFICHEE}.
        </p>
        <div role="tablist" aria-label="Choisis ta vue" className="inline-flex gap-1 rounded-full bg-white p-1.5 shadow ring-1 ring-slate-200">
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
              className={`rounded-full px-4 py-2 text-base font-black transition ${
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
        <CarteCockpit seances={exemple.seances} notions={exemple.notions} titreNotion={exemple.titreNotion} periodeInitiale={7} />
      )}

      <div className="mt-6 text-center">
        <Link
          href="/dashboard-eleve"
          className="inline-flex rounded-full bg-emerald-600 px-7 py-3.5 text-lg font-black text-white shadow-lg transition hover:bg-emerald-500"
        >
          {connecte ? "Voir le mien ›" : "Voir l'exemple en entier ›"}
        </Link>
      </div>
    </div>
  );
}
