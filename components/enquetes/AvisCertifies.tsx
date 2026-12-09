"use client";

// Section « Avis certifiés » de l'accueil (09/12, Frédéric : « et afficher », « une
// section avis certifiés »). Affiche les VRAIS votes de l'enquête de satisfaction
// (Supabase, enquetes_reponses) : histogramme 0 à 5, nombre de votes, moyenne.
// Certifiés = des votes réels, anonymes, un par navigateur ; jamais inventés.
// En dessous, Ti Margo invite à voter (BoutonEnquete).

import { useEffect, useState } from "react";
import BoutonEnquete from "./BoutonEnquete";

function couleur(k: number, n: number) {
  const t = n > 1 ? k / (n - 1) : 1;
  return `hsl(${Math.round(4 + t * 150)} 80% 58%)`;
}

// La moyenne en 5 étoiles (sur l'échelle de l'enquête ramenée à 5), étoiles remplies à la fraction près.
function Etoiles({ valeur }: { valeur: number }) {
  return (
    <span className="relative inline-block text-3xl leading-none tracking-wider sm:text-4xl" aria-hidden="true">
      <span className="text-slate-200">★★★★★</span>
      <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-amber-400" style={{ width: `${(valeur / 5) * 100}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

export default function AvisCertifies({ slug = "avis-eleveai" }: { slug?: string }) {
  const [comptes, setComptes] = useState<number[] | null>(null);
  const [noteMin, setNoteMin] = useState(0);
  const [noteMax, setNoteMax] = useState(5);

  useEffect(() => {
    fetch(`/api/enquetes/${slug}`)
      .then((r) => r.json())
      .then((d) => {
        if (!d.ok) return;
        setComptes(d.comptes);
        setNoteMin(d.enquete.note_min);
        setNoteMax(d.enquete.note_max);
      })
      .catch(() => {});
  }, [slug]);

  const total = comptes ? comptes.reduce((a, b) => a + b, 0) : 0;
  const max = comptes ? Math.max(1, ...comptes) : 1;
  const moyenneNombre = total ? comptes!.reduce((s, n, k) => s + n * (noteMin + k), 0) / total : null;
  const moyenne = total
    ? (comptes!.reduce((s, n, k) => s + n * (noteMin + k), 0) / total).toFixed(1).replace(".", ",")
    : null;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-sm font-black text-emerald-800">
          ✅ Avis certifiés
        </p>
        {moyenne && (
          <div className="mt-3" role="img" aria-label={`Note moyenne : ${moyenne} sur ${noteMax}`}>
            <Etoiles valeur={(moyenneNombre! / noteMax) * 5} />
          </div>
        )}
        <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
          {moyenne ? (
            <>
              <span className="text-emerald-700">{moyenne}</span> / {noteMax}
              <span className="ml-2 text-base font-bold text-slate-500 sm:text-lg">
                sur {total} vote{total > 1 ? "s" : ""}
              </span>
            </>
          ) : (
            "Les premiers avis arrivent"
          )}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          De vrais votes d&apos;élèves, de profs et de parents. Anonymes, un par personne, jamais modifiés.
        </p>
      </div>

      {comptes && total > 0 && (
        <div className="mx-auto mt-5 max-w-md">
          <div className="flex h-28 items-end justify-between gap-2" aria-label="Répartition des votes">
            {comptes.map((n, k) => (
              <div key={k} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span className="text-xs font-bold tabular-nums text-slate-600">{n}</span>
                <div
                  className="w-full rounded-t-lg"
                  style={{ height: `${Math.max(4, (n / max) * 100)}%`, backgroundColor: couleur(k, comptes.length) }}
                />
              </div>
            ))}
          </div>
          <div className="mt-1 flex justify-between gap-2 border-t border-slate-200 pt-1">
            {comptes.map((_, k) => (
              <span key={k} className="flex-1 text-center text-sm font-black text-slate-700">{noteMin + k}</span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6">
        <BoutonEnquete slug={slug} />
      </div>
    </div>
  );
}
