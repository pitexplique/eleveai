"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { MENTION_TVA, PRIX_LANCEMENT, SUIVI, SUIVI_A_VENIR, SUIVI_DES_MAINTENANT, montant } from "@/lib/tarifs";

/** ⭐ 05/12/2026 — la grille du 27/11, en euros. `null` hors zone europe : un seul tarif. */
type Grille = {
  offreDemandee: "eleve" | "famille";
  eleve: { mensuel: number; annee: number };
  famille: { mensuel: number; annee: number; enfants: number };
  enfantEnPlus: { mensuel: number; annee: number };
};
type Props = {
  ouvert: boolean;
  mensuel: string;
  annee: string;
  normal: { mensuel: string; annee: string } | null;
  grille?: Grille | null;
};

export default function ChoixAbonnement({ ouvert, mensuel: mensuelZone, annee: anneeZone, normal, grille = null }: Props) {
  const [formule, setFormule] = useState<"mensuel" | "annee">("annee");
  const [offre, setOffre] = useState<"eleve" | "famille">(grille?.offreDemandee ?? "famille");
  const [enfantsEnPlus, setEnfantsEnPlus] = useState(0);
  const enPlus = grille && offre === "famille" ? enfantsEnPlus : 0;
  // Le prix affiché = ce que le serveur fera payer (app/api/abonnement/checkout).
  const mensuel = grille
    ? montant((offre === "eleve" ? grille.eleve.mensuel : grille.famille.mensuel) + enPlus * grille.enfantEnPlus.mensuel)
    : mensuelZone;
  const annee = grille
    ? montant((offre === "eleve" ? grille.eleve.annee : grille.famille.annee) + enPlus * grille.enfantEnPlus.annee)
    : anneeZone;
  const [cgv, setCgv] = useState(false);
  const [pasEleve, setPasEleve] = useState(false);
  const [erreur, setErreur] = useState("");
  const [enCours, setEnCours] = useState(false);

  async function commander() {
    setErreur("");
    setEnCours(true);
    try {
      const { data } = await createClient().auth.getSession();
      if (!data.session) {
        window.location.href = "/auth/signin?type=parent&next=/abonnement";
        return;
      }
      const r = await fetch("/api/abonnement/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session.access_token}` },
        body: JSON.stringify({ formule, cgv, pasEleve, ...(grille ? { offre, enfantsEnPlus: enPlus } : {}) }),
      });
      const j = await r.json();
      if (j.url) {
        window.location.href = j.url;
        return;
      }
      setErreur(j.error ?? "Le paiement n'a pas pu s'ouvrir.");
    } catch {
      setErreur("Le paiement n'a pas pu s'ouvrir. Vérifiez votre connexion.");
    }
    setEnCours(false);
  }

  const carte = (f: "mensuel" | "annee", titre: string, prix: string, unite: string, note: string) => (
    <button
      type="button"
      onClick={() => setFormule(f)}
      aria-pressed={formule === f}
      className={`rounded-2xl border-2 p-5 text-left transition ${formule === f ? "border-sky-600 bg-sky-50" : "border-slate-200 bg-white hover:border-sky-300"}`}
    >
      <span className="block text-sm font-black uppercase tracking-wide text-sky-700">{titre}</span>
      <span className="mt-1 block text-3xl font-black">{prix}</span>
      <span className="block text-sm font-bold text-slate-500">{unite}</span>
      <span className="mt-2 block text-sm text-slate-600">{note}</span>
    </button>
  );

  return (
    <main className="min-h-screen bg-white px-4 py-10 text-slate-900 [color-scheme:light]">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-black sm:text-4xl">{SUIVI.nom}</h1>
        <p className="mt-3 text-slate-600">
          Les vidéos, les fiches et les exercices restent offerts à tous. L&apos;abonnement paie le suivi de votre enfant.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
          {SUIVI_DES_MAINTENANT.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <p className="mt-3 text-sm text-slate-600">
          À venir pour les abonnés, sans supplément : {SUIVI_A_VENIR.map((t) => t.charAt(0).toLowerCase() + t.slice(1)).join(", ")}.
          Votre enfant doit avoir un compte par courriel et travailler connecté.{" "}
          <Link href="/suivi/exemple" className="font-bold text-sky-700 underline">Voir un exemple</Link>
        </p>

        {grille && (
          <div className="mt-6">
            <p className="text-sm font-black uppercase tracking-wide text-slate-500">Pour combien d&apos;enfants ?</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {(
                [
                  ["eleve", "Élève", "1 enfant", montant(grille.eleve.mensuel)],
                  ["famille", "Famille", `jusqu'à ${grille.famille.enfants} enfants`, montant(grille.famille.mensuel)],
                ] as const
              ).map(([cle, titre, qui, prix]) => (
                <button
                  key={cle}
                  type="button"
                  onClick={() => setOffre(cle)}
                  aria-pressed={offre === cle}
                  className={`rounded-2xl border-2 p-4 text-left transition ${offre === cle ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-white hover:border-emerald-300"}`}
                >
                  <span className="block text-lg font-black">{titre}</span>
                  <span className="block text-sm font-bold text-slate-600">{qui}</span>
                  <span className="mt-1 block text-sm text-slate-500">{prix} par mois</span>
                </button>
              ))}
            </div>
            {offre === "famille" && (
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                <span className="font-bold text-slate-700">
                  Plus de {grille.famille.enfants} enfants ? {montant(grille.enfantEnPlus.mensuel)} par mois par enfant en plus :
                </span>
                <span className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEnfantsEnPlus((n) => Math.max(0, n - 1))}
                    disabled={enfantsEnPlus === 0}
                    aria-label="Un enfant de moins"
                    className="h-9 w-9 rounded-full border-2 border-slate-300 text-lg font-black disabled:opacity-40"
                  >
                    −
                  </button>
                  <span className="min-w-[6rem] text-center font-black" aria-live="polite">
                    {grille.famille.enfants + enfantsEnPlus} enfants
                  </span>
                  <button
                    type="button"
                    onClick={() => setEnfantsEnPlus((n) => Math.min(17, n + 1))}
                    aria-label="Un enfant de plus"
                    className="h-9 w-9 rounded-full border-2 border-slate-300 text-lg font-black"
                  >
                    +
                  </button>
                </span>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {carte("annee", "À l'année", annee, `par an, ${SUIVI.moisOfferts} mois offerts`, "Renouvelé chaque année, à arrêter quand vous voulez.")}
          {carte("mensuel", "Au mois", mensuel, "par mois", "Prélevé chaque mois, à arrêter quand vous voulez.")}
        </div>
        {normal && (
          <p className="mt-3 text-center text-sm font-bold text-emerald-800">
            {PRIX_LANCEMENT.nom}, au lieu de {normal.mensuel} par mois ou {normal.annee} par an, garanti jusqu&apos;au {PRIX_LANCEMENT.garantiJusquauTexte} tant que l&apos;abonnement continue.
          </p>
        )}
        <p className="mt-2 text-center text-xs text-slate-500">{MENTION_TVA}.</p>

        {!ouvert ? (
          <p className="mt-6 rounded-2xl bg-amber-50 p-4 font-bold text-amber-900 ring-1 ring-amber-200">
            L&apos;abonnement ouvre très bientôt. Rien ne peut être payé pour l&apos;instant.
          </p>
        ) : (
          <>
            <div className="mt-6 space-y-3 text-sm">
              <label className="flex gap-3">
                <input type="checkbox" checked={cgv} onChange={(e) => setCgv(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
                <span>
                  J&apos;ai lu et j&apos;accepte les{" "}
                  <Link href="/cgv" target="_blank" className="font-bold text-sky-700 underline">conditions de vente</Link>.
                  Je suis majeur ou j&apos;ai l&apos;accord de mes parents.
                </span>
              </label>
              <label className="flex gap-3">
                <input type="checkbox" checked={pasEleve} onChange={(e) => setPasEleve(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
                <span>Mon enfant et moi ne sommes ni élèves ni anciens élèves de Frédéric Lacoste.</span>
              </label>
            </div>
            {erreur && <p role="alert" className="mt-4 font-bold text-rose-700">{erreur}</p>}
            <button
              type="button"
              onClick={commander}
              disabled={!cgv || !pasEleve || enCours}
              className="mt-5 w-full rounded-full bg-sky-700 px-6 py-4 text-lg font-black text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {enCours ? "Ouverture du paiement…" : `Commander avec obligation de paiement : ${formule === "annee" ? `${annee} par an` : `${mensuel} par mois`}`}
            </button>
            <p className="mt-3 text-center text-sm text-slate-500">
              14 jours pour changer d&apos;avis, remboursé sans motif. Paiement sécurisé par Stripe.
            </p>
          </>
        )}
        <p className="mt-8 text-center text-sm text-slate-500">
          Vous préférez simplement encourager le site ?{" "}
          <Link href="/soutenir" className="font-bold text-sky-700 underline">Faire un don</Link>
        </p>
      </div>
    </main>
  );
}
