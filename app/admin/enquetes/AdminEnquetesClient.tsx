"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Enquete = { numero: number; slug: string; titre: string; note_min: number; note_max: number; ouverte: boolean };
type Reponse = {
  id: string;
  note: number;
  profil: "eleve" | "prof" | "parent" | "visiteur" | null;
  connecte: boolean;
  classe: string | null;
  proposition: string | null;
  page: string | null;
  created_at: string;
};

const PROFIL: Record<string, string> = { eleve: "🎒 Élève", prof: "🧑‍🏫 Prof", parent: "👨‍👩‍👧 Parent", visiteur: "👋 Visiteur" };

export default function AdminEnquetesClient() {
  const [enquetes, setEnquetes] = useState<Enquete[] | null>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const [reponses, setReponses] = useState<Reponse[] | null>(null);
  const [seulementPropositions, setSeulementPropositions] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/enquetes")
      .then((r) => r.json())
      .then((d) => {
        if (!d.ok) throw new Error(d.error);
        setEnquetes(d.enquetes);
        if (d.enquetes[0]) setSlug(d.enquetes[0].slug);
      })
      .catch((e) => setErreur(e?.message || "Erreur de chargement"));
  }, []);

  useEffect(() => {
    if (!slug) return;
    setReponses(null);
    fetch(`/api/admin/enquetes?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d) => (d.ok ? setReponses(d.reponses) : setErreur(d.error)))
      .catch(() => setErreur("Erreur de chargement"));
  }, [slug]);

  const enquete = enquetes?.find((e) => e.slug === slug) ?? null;
  const liste = (reponses ?? []).filter((r) => !seulementPropositions || r.proposition);
  const total = reponses?.length ?? 0;
  const moyenne = total
    ? (reponses!.reduce((s, r) => s + r.note, 0) / total).toFixed(2).replace(".", ",")
    : "—";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <Link href="/admin" className="text-sm text-slate-500 hover:underline">← Admin</Link>
        <h1 className="mt-2 text-3xl font-black">Enquêtes</h1>

        {erreur && <p className="mt-4 rounded-xl bg-red-50 p-3 text-red-700">{erreur}</p>}
        {enquetes && enquetes.length === 0 && (
          <p className="mt-4 text-slate-500">Aucune enquête : exécuter supabase/enquetes.sql.</p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {enquetes?.map((e) => (
            <button
              key={e.slug}
              onClick={() => setSlug(e.slug)}
              className={`rounded-full px-4 py-1.5 text-sm font-bold ${
                slug === e.slug ? "bg-emerald-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
              }`}
            >
              n° {e.numero} · {e.titre} {e.ouverte ? "" : "(fermée)"}
            </button>
          ))}
        </div>

        {enquete && (
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <span>
              Lien : <Link href={`/enquetes/${enquete.slug}`} className="font-semibold text-emerald-700 hover:underline">/enquetes/{enquete.slug}</Link>
              {enquete.slug === "avis-eleveai" && <> ou <Link href="/avis" className="font-semibold text-emerald-700 hover:underline">/avis</Link></>}
            </span>
            <span>{total} vote{total > 1 ? "s" : ""} · moyenne <b>{moyenne}</b> / {enquete.note_max}</span>
            <label className="ml-auto flex items-center gap-2">
              <input type="checkbox" checked={seulementPropositions} onChange={(e) => setSeulementPropositions(e.target.checked)} />
              seulement les propositions d&apos;amélioration
            </label>
          </div>
        )}

        {slug && reponses === null && !erreur && <p className="mt-6 text-slate-500">Chargement…</p>}

        <ul className="mt-5 space-y-2">
          {liste.map((r) => (
            <li key={r.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="rounded-lg bg-slate-900 px-2 py-0.5 font-black text-white">{r.note}</span>
                <span>{r.profil ? PROFIL[r.profil] : "—"}</span>
                <span className="text-xs text-slate-500">
                  {r.connecte ? `connecté${r.classe ? ` · ${r.classe}` : ""}` : "non connecté"}
                </span>
                {r.page && <span className="text-xs text-slate-400">depuis {r.page}</span>}
                <span className="ml-auto text-xs text-slate-400">
                  {new Date(r.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}
                </span>
              </div>
              {r.proposition && <p className="mt-2 leading-7">{r.proposition}</p>}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
