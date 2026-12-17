"use client";

// « MES CLASSES » — le prof inscrit par e-mail crée ses classes ; le site
// fabrique un code de classe, un code par élève et un mot de passe simple
// (« TIGRE27 »). Les cartes à imprimer vivent sur /prof/cartes.
// Le pourquoi (périmètre par rattachement, pas par rôle) : supabase/classes_prof.sql.

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { useEleve } from "@/context/EleveContext";
import AvatarRond from "@/components/AvatarRond";
import { classeDuJourDepuis } from "@/lib/notion-du-jour-regle";
import BlocMessageClasse, { type SeanceAEnvoyer } from "@/components/messages-classe/BlocMessageClasse";
import { NIVEAUX, libelleNiveau } from "@/lib/niveaux-classe";
import { FREE_CLASSES_PER_TEACHER } from "@/lib/tarifs";
import DemoMesClasses from "./DemoMesClasses";

type EleveClasse = {
  code_utilisateur: string;
  nom: string | null;
  mot_de_passe: string | null;
  actif: boolean;
  avatar?: string | null;
  /** Prénom ou pseudo choisi par l'élève (lib/pseudo.ts). */
  pseudo?: string | null;
  /** La classe de l'élève (groupe multi-niveaux, 16/12/2026). */
  classe?: string | null;
};

type Classe = {
  id: string;
  etablissement: string;
  nom_classe: string;
  niveau: string;
  code_etablissement: string;
  nb_eleves: number;
  eleves: EleveClasse[];
};

// ⭐ 16/12/2026 — LE GROUPE MULTI-NIVEAUX (Frédéric : l'AED « suit différents
// élèves de différents niveaux »). Chaque élève a SA classe ; voir
// NIVEAU_MULTI dans lib/server/classesProf.ts.
const MULTI = "multi";
/** Les classes présentes dans un groupe, dans l'ordre CP → Terminale. */
const niveauxDuGroupe = (c: Classe) =>
  NIVEAUX.map((n) => n.v).filter((v) => c.eleves.some((e) => e.classe === v));

export default function MesClassesClient() {
  const { eleve: user, pret } = useEleve();
  const token = user?.token ?? null;
  // 16/12/2026 — l'AED (assistant d'éducation) lit SES mots, pas ceux d'un prof.
  const estAed = user?.type_utilisateur === "aed";

  const [classes, setClasses] = useState<Classe[] | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [ouverte, setOuverte] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  // ⭐ 24/11 — compte e-mail qui n'est pas (encore) un compte prof : on le dit
  // tout de suite, au lieu de laisser remplir le formulaire pour un refus.
  const [refusProf, setRefusProf] = useState(false);
  // ⭐ 24/11 — le prof de chaque semaine vient pour SES classes : le
  // formulaire « Nouvelle classe » se replie dès qu'il en a une.
  const [formOuvert, setFormOuvert] = useState(false);
  // 📤 24/11 — séance préparée dans le coach (« 📤 Envoyer à ma classe ») :
  // ?seance=<chemin du coach>&titre=<notion>. Le bloc message monte en haut.
  const [seance, setSeance] = useState<SeanceAEnvoyer | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const lien = q.get("seance") ?? "";
    if (lien.startsWith("/coach") && !lien.includes("//")) {
      setSeance({ lien, titre: (q.get("titre") ?? "").slice(0, 120) || "exercices du coach" });
    }
  }, []);
  useEffect(() => {
    const lire = () => {
      if (window.location.hash === "#nouvelle-classe") setFormOuvert(true);
    };
    lire();
    window.addEventListener("hashchange", lire);
    return () => window.removeEventListener("hashchange", lire);
  }, []);

  const [etablissement, setEtablissement] = useState("");
  // ⭐ 27/10/2026 — Frédéric : « l'élève devrait taper 3 lettres max », « on peut
  // demander 5 lettres à la saisie tout simplement » : le sigle commence le code.
  const [sigle, setSigle] = useState("");
  const [nomClasse, setNomClasse] = useState("");
  const [niveau, setNiveau] = useState("6e");
  const [nbEleves, setNbEleves] = useState(30);
  // Groupe multi-niveaux : la classe de chaque élève, dans l'ordre des cartes.
  const [niveauxEleves, setNiveauxEleves] = useState<string[]>([]);
  // « + Ajouter un élève » d'un groupe multi-niveaux : sa classe d'abord.
  const [niveauAjout, setNiveauAjout] = useState("");
  // 16/12/2026 — l'AED suit quelques élèves de classes différentes : son
  // formulaire s'ouvre en multi-niveaux, avec 5 élèves (elle peut tout changer).
  useEffect(() => {
    if (!estAed) return;
    setNiveau(MULTI);
    setNbEleves(5);
    // ⛔ Pas « Mon groupe » : le nom fait le code des élèves (4 lettres).
    setNomClasse("Suivi");
  }, [estAed]);
  const multi = niveau === MULTI;
  const nbValide = Number.isFinite(nbEleves) ? Math.max(0, Math.min(40, Math.floor(nbEleves))) : 0;
  const niveauxSaisis = Array.from({ length: nbValide }, (_, i) => niveauxEleves[i] ?? "");

  // ⭐ 28/10 : un bouton qui ne réagit pas, c'est pire qu'un message. Sans
  // jeton (session ancienne ou simulée), on le DIT au lieu de rester muet.
  const SANS_JETON =
    "Ta session ne permet pas de créer de classe : déconnecte-toi puis reconnecte-toi.";

  // Le bouton s'allume quand tout ce qui est obligatoire est rempli.
  const complet =
    etablissement.trim() !== "" &&
    nomClasse.trim() !== "" &&
    nbEleves >= 1 &&
    nbEleves <= 40 &&
    (!multi || niveauxSaisis.every((v) => v !== ""));

  const charger = useCallback(async () => {
    // Session pas encore lue (premier rendu) : on attend, sans message d'erreur.
    if (!pret) return;
    if (!token) {
      setErreur(SANS_JETON);
      setClasses([]);
      return;
    }
    const res = await fetch("/api/prof/classes", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const d = await res.json().catch(() => ({}));
    if (!res.ok || !d?.ok) {
      setRefusProf(res.status === 403);
      setErreur(d?.error ?? "Impossible de charger tes classes.");
      setClasses([]);
      return;
    }
    setRefusProf(false);
    setErreur(null);
    setClasses(d.classes ?? []);
    if (d.classes?.[0] && !etablissement)
      setEtablissement(d.classes[0].etablissement);
  }, [token, etablissement, pret]);

  useEffect(() => {
    charger();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, pret]);

  async function creer(e: FormEvent) {
    e.preventDefault();
    if (!token) {
      setErreur(SANS_JETON);
      return;
    }
    if (!complet || envoi) return;
    setEnvoi(true);
    setErreur(null);
    try {
      const res = await fetch("/api/prof/classes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          etablissement,
          sigle,
          nom_classe: nomClasse,
          niveau,
          nb_eleves: nbEleves,
          ...(multi ? { niveaux: niveauxSaisis } : {}),
        }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d?.ok) {
        setErreur(d?.error ?? "Création impossible.");
        return;
      }
      setNomClasse("");
      setNiveauxEleves([]);
      setFormOuvert(false);
      setOuverte(d.code_etablissement);
      await charger();
    } catch {
      setErreur("Le serveur ne répond pas. Vérifie ta connexion et réessaie.");
    } finally {
      setEnvoi(false);
    }
  }

  async function agir(code: string, body: Record<string, unknown>) {
    if (!token) return;
    const res = await fetch("/api/prof/classes/eleve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ code_etablissement: code, ...body }),
    });
    const d = await res.json().catch(() => ({}));
    if (!res.ok || !d?.ok) setErreur(d?.error ?? "Modification impossible.");
    await charger();
  }

  // ⭐ 24/11 : avant, un prof connecté voyait une seconde la page
  // « Créer mon compte prof » (session pas encore lue).
  if (!pret) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-500">
        <p className="mx-auto max-w-4xl">Chargement…</p>
      </main>
    );
  }

  // 🎬 05/12/2026 — SANS COMPTE : la porte du tunnel prof (19/11) montre maintenant
  // une classe d'EXEMPLE et la semaine de six élèves, avec les mêmes trois étapes,
  // les classes offertes et les mêmes boutons. ⛔ Aucun prix. Voir DemoMesClasses.
  if (!user) {
    return <DemoMesClasses />;
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-3xl font-black text-slate-900">Mes classes</h1>
        <p className="mt-2 text-slate-600">
          {estAed
            ? "Crée ton groupe : tes élèves peuvent être de classes différentes. Le site fabrique le code du groupe, un code par élève et un mot de passe simple. Imprime les cartes et distribue-les."
            : "Crée une classe : le site fabrique le code de la classe, un code par élève et un mot de passe simple. Imprime les cartes et distribue-les."}
        </p>

        {/* ⭐ 19/11/2026 : les classes offertes, dites en clair (sans prix).
            La limite n'agit pas tant que la vente est fermée
            (LIMITE_CLASSES_ACTIVE) : on ne parle que de ce qui reste. */}
        {!refusProf && classes !== null && classes.length < FREE_CLASSES_PER_TEACHER && (
          <p className="mt-3 inline-block rounded-full bg-violet-50 px-4 py-1.5 text-sm font-bold text-violet-900 ring-1 ring-violet-200">
            {classes.length === 0
              ? `Tes ${FREE_CLASSES_PER_TEACHER} classes sont offertes.`
              : `Il te reste ${FREE_CLASSES_PER_TEACHER - classes.length} classe${FREE_CLASSES_PER_TEACHER - classes.length > 1 ? "s" : ""} offerte${FREE_CLASSES_PER_TEACHER - classes.length > 1 ? "s" : ""}.`}
          </p>
        )}


        {erreur && !refusProf && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {erreur}
          </p>
        )}

        {refusProf && (
          <section className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
            {/* ⭐ 05/12/2026 : dire ce qui se passe et quoi attendre. L'administrateur
                est prévenu par courriel dès l'inscription (/api/prof-a-valider). */}
            <h2 className="text-lg font-black">Ton compte {estAed ? "AED/AESH" : "prof"} attend sa validation</h2>
            <p className="mt-2 text-sm">
              {estAed
                ? "Ici, on crée des comptes pour des élèves : nous vérifions donc à la main que tu travailles bien dans un établissement."
                : "Ton adresse n'est pas une adresse académique : nous vérifions à la main que tu es bien enseignant."}{" "}
              Tu n&apos;as rien à faire : nous avons été prévenus à ton inscription et nous ouvrons
              ton compte au plus vite, en général dans la journée. Reviens sur cette page : la
              création de {estAed ? "ton groupe" : "classe"} s&apos;ouvrira ici.
            </p>
            <p className="mt-2 text-sm">
              En attendant, le coach, les fiches d&apos;exercices et les énigmes à projeter
              marchent déjà sans classe.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold">
              <Link href="/contact" className="rounded-xl bg-amber-600 px-4 py-2 text-white hover:bg-amber-500">
                Nous écrire
              </Link>
              <Link
                href={`/auth/signin?type=${estAed ? "aed" : "prof"}&inscription=1&next=/prof/classes`}
                className="rounded-xl border border-amber-400 bg-white px-4 py-2 text-amber-900 hover:bg-amber-100"
              >
                Utiliser une autre adresse
              </Link>
            </div>
          </section>
        )}


        {/* 📤 Une séance arrive du coach : on l'envoie d'abord, en haut. */}
        {!!classes?.length && seance && (
          <div className="mt-6">
            <BlocMessageClasse token={token} seance={seance} />
          </div>
        )}

        <section className="mt-8 space-y-4">
          {classes === null && <p className="text-slate-500">Chargement…</p>}
          {classes?.length === 0 && !erreur && (
            <p className="text-slate-500">
              {estAed ? "Pas encore de groupe. Crée le premier ci-dessous." : "Pas encore de classe. Crée la première ci-dessous."}
            </p>
          )}
          {classes?.map((c) => (
            <article
              key={c.id}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <header className="flex flex-wrap items-center gap-3 p-5">
                {/* ⭐ 24/11 : le code de la classe est ce que les élèves tapent :
                    il se lit de loin (projeté), sur sa propre ligne. */}
                <div className="flex w-full flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-black text-slate-900">
                      {c.nom_classe}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {c.etablissement} · {c.eleves.length} élèves
                      {c.niveau === MULTI ? " · multi-niveaux" : ""}
                    </p>
                  </div>
                  <p className="text-right text-xs font-semibold text-slate-500">
                    Code classe
                    <span className="ml-2 inline-block rounded-lg bg-slate-900 px-3 py-1 align-middle font-mono text-xl font-black tracking-wider text-white">
                      {c.code_etablissement}
                    </span>
                    <span className="mt-1 block">
                      Les élèves se connectent sur <span className="font-mono font-bold text-slate-700">eleveai.fr</span> →
                      Connexion → « J’ai la carte de mon prof »
                    </span>
                  </p>
                </div>
                <Link
                  href={`/prof/classes/direct?code=${encodeURIComponent(c.code_etablissement)}`}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-500"
                >
                  🟢 En direct
                </Link>
                {/* ☀️ 29/11 — la notion du jour de CE niveau, en grand au tableau
                    (mode « projeter » : gros texte, pas de carnet). */}
                {c.niveau === MULTI && niveauxDuGroupe(c).some((v) => classeDuJourDepuis(v)) && (
                  <span className="flex flex-wrap items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-sm font-bold text-amber-950">
                    ☀️ Notion du jour :
                    {niveauxDuGroupe(c)
                      .filter((v) => classeDuJourDepuis(v))
                      .map((v) => (
                        <a
                          key={v}
                          href={`/notion-du-jour?classe=${classeDuJourDepuis(v)}&projeter=1`}
                          target="_blank"
                          rel="noopener"
                          className="rounded-lg bg-white px-2 py-0.5 ring-1 ring-amber-300 hover:bg-amber-100"
                        >
                          {libelleNiveau(v)}
                        </a>
                      ))}
                  </span>
                )}
                {c.niveau === MULTI && niveauxDuGroupe(c).length > 0 && (
                  <span className="flex flex-wrap items-center gap-1.5 rounded-xl border border-violet-300 bg-violet-50 px-3 py-1.5 text-sm font-bold text-violet-900">
                    🎯 Coach :
                    {niveauxDuGroupe(c).map((v) => (
                      <Link
                        key={v}
                        href={`/coach-ia/maths?classe=${encodeURIComponent(v)}`}
                        className="rounded-lg bg-white px-2 py-0.5 ring-1 ring-violet-300 hover:bg-violet-100"
                      >
                        {libelleNiveau(v)}
                      </Link>
                    ))}
                  </span>
                )}
                {c.niveau !== MULTI && classeDuJourDepuis(c.niveau) && (
                  <a
                    href={`/notion-du-jour?classe=${classeDuJourDepuis(c.niveau)}&projeter=1`}
                    target="_blank"
                    rel="noopener"
                    className="rounded-xl border border-amber-300 bg-amber-100 px-4 py-2 text-sm font-bold text-amber-950 hover:bg-amber-200"
                    title="S'ouvre dans un nouvel onglet, prêt à projeter"
                  >
                    ☀️ Projeter la notion du jour
                  </a>
                )}
                {/* ⭐ 24/11 — choisir (cocher) les exercices du coach pour CE niveau. */}
                {c.niveau !== MULTI && (
                <Link
                  href={`/coach-ia/maths?classe=${encodeURIComponent(c.niveau)}`}
                  className="rounded-xl border border-violet-300 bg-violet-50 px-4 py-2 text-sm font-bold text-violet-900 hover:bg-violet-100"
                  title="Dans le coach, déplie une notion et coche les séries de la séance, puis « Lien élèves »"
                >
                  🎯 Exercices du coach
                </Link>
                )}
                <Link
                  href={`/prof/classes/bilan?code=${encodeURIComponent(c.code_etablissement)}`}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-50"
                >
                  📊 Bilan
                </Link>
                <Link
                  href={`/prof/classes/bulletin?code=${encodeURIComponent(c.code_etablissement)}`}
                  className="rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-900 hover:bg-indigo-100"
                >
                  📝 Bulletin
                </Link>
                <Link
                  href={`/prof/classes/compte-rendu?code=${encodeURIComponent(c.code_etablissement)}`}
                  className="rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-900 hover:bg-indigo-100"
                  title="Une page par élève, à imprimer ou à copier"
                >
                  📄 Compte rendu par élève
                </Link>
                <Link
                  href={`/prof/classes/podium?code=${encodeURIComponent(c.code_etablissement)}`}
                  className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-900 hover:bg-amber-100"
                >
                  🏆 Podium
                </Link>
                <Link
                  href={`/prof/cartes?code=${encodeURIComponent(c.code_etablissement)}`}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-700"
                >
                  🖨️ Imprimer les cartes
                </Link>
                <button
                  onClick={() =>
                    setOuverte(
                      ouverte === c.code_etablissement
                        ? null
                        : c.code_etablissement,
                    )
                  }
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-50"
                >
                  {ouverte === c.code_etablissement
                    ? "Masquer les élèves"
                    : "Voir les élèves"}
                </button>
              </header>

              {ouverte === c.code_etablissement && (
                <div className="border-t border-slate-200 p-5">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-slate-500">
                        <th className="py-1">Code de l’élève</th>
                        <th className="py-1">Prénom (facultatif)</th>
                        {c.niveau === MULTI && <th className="py-1">Classe</th>}
                        <th className="py-1">Mot de passe</th>
                        <th className="py-1" />
                      </tr>
                    </thead>
                    <tbody>
                      {c.eleves.map((e) => (
                        <tr
                          key={e.code_utilisateur}
                          className="border-t border-slate-100"
                        >
                          <td className="py-1.5 font-mono font-bold">
                            <span className="inline-flex items-center gap-2">
                              <AvatarRond avatar={e.avatar} taille="s" />
                              {e.code_utilisateur}
                            </span>
                            {e.pseudo && (
                              <span className="ml-2 font-sans text-xs font-semibold italic text-violet-700" title="Prénom ou pseudo choisi par l'élève">
                                « {e.pseudo} »
                              </span>
                            )}
                          </td>
                          <td className="py-1.5">
                            <input
                              defaultValue={e.nom ?? ""}
                              onBlur={(ev) => {
                                const v = ev.target.value.trim();
                                if (v !== (e.nom ?? "")) {
                                  agir(c.code_etablissement, {
                                    action: "prenom",
                                    code_utilisateur: e.code_utilisateur,
                                    nom: v,
                                  });
                                }
                              }}
                              className="w-full rounded border border-transparent px-2 py-1 hover:border-slate-200 focus:border-slate-300"
                            />
                          </td>
                          {c.niveau === MULTI && (
                            <td className="py-1.5">
                              <select
                                value={e.classe ?? ""}
                                aria-label={`Classe de ${e.nom ?? e.code_utilisateur}`}
                                onChange={(ev) =>
                                  agir(c.code_etablissement, {
                                    action: "niveau",
                                    code_utilisateur: e.code_utilisateur,
                                    niveau: ev.target.value,
                                  })
                                }
                                className="rounded border border-slate-200 px-2 py-1"
                              >
                                {!e.classe && <option value="">—</option>}
                                {NIVEAUX.map((n) => (
                                  <option key={n.v} value={n.v}>
                                    {n.l}
                                  </option>
                                ))}
                              </select>
                            </td>
                          )}
                          <td className="py-1.5 font-mono">{e.mot_de_passe}</td>
                          <td className="py-1.5 text-right">
                            <button
                              onClick={() =>
                                agir(c.code_etablissement, {
                                  action: "nouveau-mdp",
                                  code_utilisateur: e.code_utilisateur,
                                })
                              }
                              className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                            >
                              Nouveau mot de passe
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {c.niveau === MULTI && (
                      <select
                        value={niveauAjout}
                        onChange={(ev) => setNiveauAjout(ev.target.value)}
                        aria-label="Classe du nouvel élève"
                        className="rounded-lg border border-slate-300 px-2 py-1.5 text-sm"
                      >
                        <option value="">Sa classe…</option>
                        {NIVEAUX.map((n) => (
                          <option key={n.v} value={n.v}>
                            {n.l}
                          </option>
                        ))}
                      </select>
                    )}
                    <button
                      onClick={() =>
                        agir(
                          c.code_etablissement,
                          c.niveau === MULTI ? { action: "ajouter", niveau: niveauAjout } : { action: "ajouter" },
                        )
                      }
                      disabled={c.niveau === MULTI && !niveauAjout}
                      className="rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      + Ajouter un élève
                    </button>
                  </div>
                </div>
              )}
            </article>
          ))}
        </section>

        {/* ⭐ 19/11/2026 — « ET MAINTENANT ? » Une fois la classe créée, le prof
            ne savait pas quoi faire. Trois étapes, vers les outils qui existent. */}
        {classes && classes.length > 0 && (
          <section className="mt-6 rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
            <h2 className="text-lg font-black text-slate-900">Et maintenant ?</h2>
            <ol className="mt-3 grid gap-3 sm:grid-cols-3">
              <li className="rounded-xl bg-white p-4 ring-1 ring-violet-100">
                <p className="font-black text-violet-800">1. Imprimer les cartes</p>
                <p className="mt-1 text-sm text-slate-600">Un code et un mot de passe par élève, à distribuer.</p>
                <Link href={`/prof/cartes?code=${encodeURIComponent(classes[0].code_etablissement)}`} className="mt-2 inline-block text-sm font-bold text-violet-800 underline">
                  Les cartes de {classes[0].nom_classe}
                </Link>
              </li>
              <li className="rounded-xl bg-white p-4 ring-1 ring-violet-100">
                <p className="font-black text-violet-800">2. Projeter, puis entraîner</p>
                <p className="mt-1 text-sm text-slate-600">20 min de cours, 25 min de coach et vidéos, 10 min de synthèse.</p>
                <span className="mt-2 flex flex-wrap gap-x-3 text-sm font-bold">
                  <Link href="/seances" className="text-violet-800 underline">Exemples de séances</Link>
                  <Link href="/enigmes-maths" className="text-violet-800 underline">Énigmes à projeter</Link>
                </span>
              </li>
              <li className="rounded-xl bg-white p-4 ring-1 ring-violet-100">
                <p className="font-black text-violet-800">3. Suivre, en classe et le soir</p>
                <p className="mt-1 text-sm text-slate-600">En direct pendant la séance, puis le bulletin : les notes à copier dans Pronote.</p>
                <span className="mt-2 flex flex-wrap gap-x-3 text-sm font-bold">
                  <Link href={`/prof/classes/direct?code=${encodeURIComponent(classes[0].code_etablissement)}`} className="text-violet-800 underline">En direct</Link>
                  <Link href={`/prof/classes/bulletin?code=${encodeURIComponent(classes[0].code_etablissement)}`} className="text-violet-800 underline">Bulletin</Link>
                </span>
              </li>
            </ol>
          </section>
        )}

        {/* ✉️ Message à la classe (24/11/2026) ; key : se recharge après une création. */}
        {!!classes?.length && !seance && (
          <div className="mt-8">
            <BlocMessageClasse key={classes.length} token={token} />
          </div>
        )}


        {/* Nouvelle classe : ouvert d'office tant qu'il n'y a pas de classe. */}
        {!refusProf && classes !== null && (
          <div id="nouvelle-classe" className="mt-6 scroll-mt-24">
            {classes && classes.length > 0 && !formOuvert ? (
              <button
                type="button"
                onClick={() => setFormOuvert(true)}
                className="rounded-xl border-2 border-dashed border-violet-300 bg-white px-5 py-3 font-bold text-violet-800 hover:bg-violet-50"
              >
                {estAed ? "+ Créer un autre groupe" : "+ Créer une autre classe"}
              </button>
            ) : (
            <form
              onSubmit={creer}
              className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2"
            >
              <h2 className="text-lg font-black text-slate-900 sm:col-span-2">
                {estAed ? "Nouveau groupe" : "Nouvelle classe"}
              </h2>
              <label className="space-y-1 text-sm font-semibold text-slate-800">
                Établissement
                <input
                  required
                  value={etablissement}
                  onChange={(e) => setEtablissement(e.target.value)}
                  placeholder="Collège Saint-Joseph"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
                />
              </label>
              <label className="space-y-1 text-sm font-semibold text-slate-800">
                Sigle (5 lettres au plus)
                <input
                  value={sigle}
                  onChange={(e) => setSigle(e.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 5))}
                  placeholder="CSJ"
                  maxLength={5}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono font-normal uppercase"
                />
                <span className="block text-xs font-normal text-slate-500">
                  Le code que tapent les élèves commence par lui : {(sigle || "CSJ") + (multi ? "SUIV" : "6A")}. Vide : les initiales de
                  l&apos;établissement.
                </span>
              </label>
              <label className="space-y-1 text-sm font-semibold text-slate-800">
                {multi ? "Nom du groupe" : "Nom de la classe"}
                <input
                  required
                  value={nomClasse}
                  onChange={(e) => setNomClasse(e.target.value)}
                  placeholder={multi ? "Suivi" : "6e A"}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
                />
              </label>
              <label className="space-y-1 text-sm font-semibold text-slate-800">
                Niveau
                <select
                  value={niveau}
                  onChange={(e) => setNiveau(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
                >
                  {estAed && <option value={MULTI}>Multi-niveaux (élèves de classes différentes)</option>}
                  {NIVEAUX.map((n) => (
                    <option key={n.v} value={n.v}>
                      {n.l}
                    </option>
                  ))}
                  {!estAed && <option value={MULTI}>Multi-niveaux (élèves de classes différentes)</option>}
                </select>
                {multi && (
                  <span className="block text-xs font-normal text-slate-500">
                    Pour suivre des élèves de classes différentes (AED/AESH, soutien) : chacun travaille à son niveau.
                  </span>
                )}
              </label>
              <label className="space-y-1 text-sm font-semibold text-slate-800">
                Nombre d&apos;élèves
                <input
                  type="number"
                  min={1}
                  max={40}
                  required
                  value={nbEleves}
                  onChange={(e) => setNbEleves(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
                />
              </label>
              {multi && nbValide > 0 && (
                <fieldset className="sm:col-span-2">
                  <legend className="text-sm font-semibold text-slate-800">La classe de chaque élève</legend>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {niveauxSaisis.map((v, i) => (
                      <label key={i} className="flex items-center gap-2 text-sm text-slate-700">
                        <span className="w-16 shrink-0 font-mono text-xs text-slate-500">Élève {String(i + 1).padStart(2, "0")}</span>
                        <select
                          value={v}
                          onChange={(ev) => {
                            const t = [...niveauxSaisis];
                            t[i] = ev.target.value;
                            setNiveauxEleves(t);
                          }}
                          className={`w-full rounded-lg border px-2 py-1.5 ${v ? "border-slate-300" : "border-amber-400 bg-amber-50"}`}
                        >
                          <option value="">Classe…</option>
                          {NIVEAUX.map((n) => (
                            <option key={n.v} value={n.v}>
                              {n.l}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
              <div className="flex flex-col justify-end gap-1.5">
                {/* 28/10 (Frédéric) : gris tant qu'il manque un champ, en
                    surbrillance quand tout est rempli, roue pendant la création. */}
                <button
                  type="submit"
                  disabled={!complet || envoi}
                  aria-busy={envoi}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-bold transition ${
                    envoi
                      ? "cursor-wait bg-emerald-600 text-white"
                      : complet
                        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-4 ring-emerald-200 hover:bg-emerald-500"
                        : "cursor-not-allowed bg-slate-200 text-slate-500"
                  }`}
                >
                  {envoi && (
                    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.3" strokeWidth="4" />
                      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                  )}
                  {envoi ? "Création en cours…" : multi ? "Créer le groupe" : "Créer la classe"}
                </button>
                {!complet && !envoi && (
                  <span className="text-center text-xs text-slate-500">
                    {multi
                      ? "Remplis l’établissement, le nom du groupe, le nombre d’élèves (1 à 40) et la classe de chacun."
                      : "Remplis l’établissement, le nom de la classe et le nombre d’élèves (1 à 40)."}
                  </span>
                )}
              </div>
            </form>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
