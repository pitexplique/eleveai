"use client";

// Fenêtre d'enquête (09/12/2026, idée de Frédéric) — première enquête :
// « Ton avis sur EleveAI ».
//   1. en haut, le titre et l'histogramme des votes (on espère voir
//      apparaître une belle courbe en cloche… bien décalée vers le haut !) ;
//   2. en bas, le choix de la note (0 à 5 par défaut) et une ligne
//      facultative de proposition.
// Ouvert à tous, connectés ou non. Un vote par enquête et par navigateur
// (localStorage). Les enquêtes vivent dans Supabase : supabase/enquetes.sql.

import { useEffect, useRef, useState } from "react";
import { useEleve } from "@/context/EleveContext";
import { createClient } from "@/lib/supabase/client";

type Profil = "eleve" | "prof" | "parent" | "visiteur";

type Enquete = {
  slug: string;
  titre: string;
  accroche: string | null;
  question: string;
  note_min: number;
  note_max: number;
  libelle_min: string | null;
  libelle_max: string | null;
  question_proposition: string | null;
  ouverte: boolean;
};

const PROFILS: { id: Profil; label: string }[] = [
  { id: "eleve", label: "🎒 Élève" },
  { id: "prof", label: "🧑‍🏫 Prof" },
  { id: "parent", label: "👨‍👩‍👧 Parent" },
  { id: "visiteur", label: "👋 Visiteur" },
];

// Identifiant ALÉATOIRE du navigateur (un vote par navigateur et par enquête).
// Il ne dit rien de la personne : le vote reste anonyme.
function idNavigateur() {
  const cle = "eleveai-id-navigateur";
  let id = window.localStorage.getItem(cle);
  if (!id) {
    id = crypto.randomUUID();
    window.localStorage.setItem(cle, id);
  }
  return id;
}

// Page d'où vient le vote : la page en cours (fenêtre ouverte depuis l'accueil),
// ou la page précédente quand on est arrivé sur /avis ou /enquetes/….
function pageDuVote() {
  const ici = window.location.pathname;
  if (!ici.startsWith("/avis") && !ici.startsWith("/enquetes")) return ici;
  try {
    return document.referrer ? new URL(document.referrer).pathname : ici;
  } catch {
    return ici;
  }
}

// Couleur d'une note : du rouge doux (la plus basse) au vert (la plus haute).
function couleur(k: number, n: number) {
  const t = n > 1 ? k / (n - 1) : 1;
  return `hsl(${Math.round(4 + t * 150)} 80% 58%)`;
}

export default function ModaleEnquete({ slug, onClose }: { slug: string; onClose: () => void }) {
  const { eleve } = useEleve();
  const cleVote = `eleveai-enquete-${slug}`;

  const [enquete, setEnquete] = useState<Enquete | null>(null);
  const [comptes, setComptes] = useState<number[] | null>(null);
  const [chargement, setChargement] = useState<"en-cours" | "ok" | "erreur">("en-cours");
  const [note, setNote] = useState<number | null>(null);
  const [profil, setProfil] = useState<Profil | null>(null);
  const [proposition, setProposition] = useState("");
  const [hp, setHp] = useState("");
  const [dejaVote, setDejaVote] = useState<number | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [connecteEmail, setConnecteEmail] = useState(false);

  useEffect(() => {
    fetch(`/api/enquetes/${slug}`)
      .then((r) => r.json())
      .then((d) => {
        if (!d.ok) throw new Error();
        setEnquete(d.enquete);
        setComptes(d.comptes);
        setChargement("ok");
      })
      .catch(() => setChargement("erreur"));
    const v = window.localStorage.getItem(cleVote);
    if (v !== null && /^-?\d+$/.test(v)) setDejaVote(Number(v));
    createClient()
      .auth.getUser()
      .then(({ data }) => setConnecteEmail(!!data.user))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useEffect(() => {
    if (eleve) setProfil((p) => p ?? "eleve");
  }, [eleve]);

  // Le clavier entre dans la fenêtre à l'ouverture.
  const panneau = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panneau.current?.focus();
  }, []);

  // Échap ferme la fenêtre.
  useEffect(() => {
    const f = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onClose]);

  async function voter() {
    if (!enquete || note === null) return setErreur("Choisis une note.");
    setErreur(null);
    setEnvoi(true);
    try {
      const res = await fetch(`/api/enquetes/${slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hp,
          note,
          profil: profil ?? "",
          proposition,
          page: pageDuVote(),
          // Anonyme : on dit seulement si la personne est connectée, et sa classe.
          connecte: !!eleve || connecteEmail,
          classe: eleve?.classe ?? "",
          id_navigateur: idNavigateur(),
        }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d.ok) throw new Error(d.error || "Erreur lors de l'envoi.");
      window.localStorage.setItem(cleVote, String(note));
      setDejaVote(note);
      setComptes((c) => (c ? c.map((n, k) => (k === note - enquete.note_min ? n + 1 : n)) : c));
    } catch (e: any) {
      setErreur(e?.message || "Erreur lors de l'envoi. Réessaie.");
    } finally {
      setEnvoi(false);
    }
  }

  const notes = enquete
    ? Array.from({ length: enquete.note_max - enquete.note_min + 1 }, (_, k) => enquete.note_min + k)
    : [0, 1, 2, 3, 4, 5];
  const total = comptes ? comptes.reduce((a, b) => a + b, 0) : 0;
  const max = comptes ? Math.max(1, ...comptes) : 1;
  const moyenne =
    total && enquete
      ? (comptes!.reduce((s, n, k) => s + n * (enquete.note_min + k), 0) / total)
          .toFixed(1)
          .replace(".", ",")
      : null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="titre-enquete"
    >
      <div
        ref={panneau}
        tabIndex={-1}
        className="relative max-h-[95vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-3 top-3 rounded-full p-2 text-xl leading-none text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          ✕
        </button>

        {/* ===== SECTION 1 : titre + histogramme ===== */}
        <section className="rounded-t-3xl bg-gradient-to-b from-emerald-50 to-white px-5 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-7">
          <h2 id="titre-enquete" className="px-7 text-center text-xl font-black tracking-tight sm:text-2xl">
            {enquete?.titre ?? (chargement === "erreur" ? "Enquête indisponible" : "…")}
          </h2>
          {enquete?.accroche && (
            <div className="mt-3 flex items-end gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cahier-vacances/ti-margo.png"
                alt="Ti Margo"
                width={112}
                height={140}
                className="h-14 w-auto shrink-0 object-contain sm:h-20"
              />
              <p className="relative mb-2 rounded-2xl rounded-bl-sm border-2 border-amber-300 bg-amber-50 px-3 py-2 text-sm font-bold leading-snug text-amber-950">
                {enquete.accroche}
              </p>
            </div>
          )}
          <p className="mt-1 text-center text-sm text-slate-500">
            {chargement === "en-cours"
              ? "Chargement des votes…"
              : chargement === "erreur"
                ? "Réessaie un peu plus tard."
                : total === 0
                  ? "Aucun vote pour l'instant : sois le premier !"
                  : `${total} vote${total > 1 ? "s" : ""} · moyenne ${moyenne} / ${enquete!.note_max}`}
          </p>

          <div className="mt-3 flex h-24 items-end justify-between gap-2 sm:mt-5 sm:h-36" aria-label="Répartition des votes">
            {notes.map((v, k) => {
              const n = comptes?.[k] ?? 0;
              const h = comptes ? Math.max(4, (n / max) * 100) : 4;
              return (
                <div key={v} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-xs font-bold tabular-nums text-slate-600">{comptes ? n : ""}</span>
                  <div
                    className={`w-full rounded-t-lg transition-all duration-700 ${
                      dejaVote === v ? "ring-2 ring-slate-900 ring-offset-1" : ""
                    }`}
                    style={{ height: `${h}%`, backgroundColor: couleur(k, notes.length) }}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-1 flex justify-between gap-2 border-t border-slate-200 pt-1">
            {notes.map((v) => (
              <span key={v} className="flex-1 text-center text-sm font-black text-slate-700">{v}</span>
            ))}
          </div>
        </section>

        {/* ===== SECTION 2 : le choix ===== */}
        {enquete && (
          <section className="border-t border-slate-100 px-5 pb-5 pt-4 sm:px-6 sm:pb-7 sm:pt-5">
            {dejaVote !== null ? (
              <div className="text-center">
                <p className="text-4xl" aria-hidden>🙏</p>
                <p className="mt-2 text-lg font-black text-emerald-700">
                  Merci ! Tu as donné {dejaVote} / {enquete.note_max}.
                </p>
                <p className="mt-1 text-sm text-slate-500">Ton vote est dans l&apos;histogramme ci-dessus.</p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 rounded-full bg-emerald-600 px-6 py-2.5 font-bold text-white hover:bg-emerald-500"
                >
                  Fermer
                </button>
              </div>
            ) : !enquete.ouverte ? (
              <p className="text-center font-semibold text-slate-600">Cette enquête est terminée. Merci à tous !</p>
            ) : (
              <>
                <input
                  type="text"
                  value={hp}
                  onChange={(e) => setHp(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <p className="text-center text-base font-bold">{enquete.question}</p>
                <div
                  className="mt-3 grid gap-2"
                  style={{ gridTemplateColumns: `repeat(${notes.length}, minmax(0, 1fr))` }}
                >
                  {notes.map((v, k) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setNote(v)}
                      aria-pressed={note === v}
                      className={`aspect-square rounded-2xl border-2 text-2xl font-black text-slate-900 transition hover:scale-105 ${
                        note === v ? "scale-105 border-slate-900 shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: couleur(k, notes.length) }}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                {(enquete.libelle_min || enquete.libelle_max) && (
                  <div className="mt-1 flex justify-between text-xs text-slate-500">
                    <span>{enquete.libelle_min}</span>
                    <span>{enquete.libelle_max}</span>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <span className="self-center text-sm text-slate-500">Tu es :</span>
                  {PROFILS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProfil(profil === p.id ? null : p.id)}
                      aria-pressed={profil === p.id}
                      className={`rounded-full px-3 py-1 text-sm font-semibold transition ${
                        profil === p.id ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                {enquete.question_proposition && (
                  <>
                    <label htmlFor="proposition-enquete" className="mt-4 block text-sm font-semibold text-slate-700">
                      {enquete.question_proposition}{" "}
                      <span className="font-normal text-slate-400">(facultatif)</span>
                    </label>
                    <input
                      id="proposition-enquete"
                      type="text"
                      value={proposition}
                      maxLength={300}
                      onChange={(e) => setProposition(e.target.value)}
                      placeholder="En une phrase…"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-base outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    />
                  </>
                )}

                {erreur && (
                  <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{erreur}</p>
                )}

                <button
                  type="button"
                  onClick={voter}
                  disabled={envoi || note === null}
                  className="mt-5 w-full rounded-full bg-emerald-600 px-6 py-3 text-lg font-black text-white transition hover:bg-emerald-500 disabled:opacity-40"
                >
                  {envoi ? "Envoi…" : "Voter"}
                </button>
                <p className="mt-2 text-center text-xs text-slate-400">🔒 Ton vote est anonyme.</p>
              </>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
