"use client";

// 04/12/2026 — beaucoup de profs arrivent par e-mail : trois blocs en tête du
// tableau de bord prof, lus sur LEURS classes (/api/prof/a-surveiller) et pas
// sur le code d'établissement du compte.
//   1. « Premiers pas » : créer sa classe → cartes de connexion → 1re séance.
//      Disparaît quand les trois étapes sont faites.
//   2. « Préparer ma séance » : la séance type 20 min cours + 25 min coach et
//      vidéos + 10 min synthèse, en liens prêts pour la classe choisie.
//   3. « À surveiller cette semaine » : élèves sans activité depuis 7 jours,
//      micros les plus ratées au coach (14 jours). Le SUIVI façon IXL.

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { classeDuJourDepuis } from "@/lib/notion-du-jour-regle";
import { libelleNiveau, lienFichesExercices } from "@/lib/niveaux-classe";
import MenusDuJour from "./MenusDuJour";

type ClasseSuivie = {
  code_etablissement: string;
  nom_classe: string;
  niveau: string;
  nb_eleves: number;
  nb_actifs: number;
  inactifs: { code: string; nom: string }[];
  microsFaibles: { id: string; libelle: string; taux: number; reponses: number }[];
  seancesCoach: number;
  /** 🏠 Hors temps de classe, 7 jours : minutes estimées et ce qui a été fait. */
  maison?: {
    code: string;
    nom: string;
    minutes: number;
    moments: string[];
    coach: { libelle: string; j: number; t: number }[];
    videos: string[];
  }[];
};

/** Le travail à la maison d'une classe : une ligne par élève, détail au clic. */
function TravailMaison({ maison }: { maison: NonNullable<ClasseSuivie["maison"]> }) {
  const [tout, setTout] = useState(false);
  const liste = tout ? maison : maison.slice(0, 6);
  return (
    <div className="mt-3 rounded-xl bg-white p-3 ring-1 ring-sky-200">
      <p className="text-xs font-black uppercase text-sky-800">🏠 Travail à la maison (7 jours)</p>
      {maison.length === 0 ? (
        <p className="mt-1 text-sm font-semibold text-slate-500">Personne n&apos;a encore travaillé hors de la classe cette semaine.</p>
      ) : (
        <ul className="mt-1 divide-y divide-slate-100">
          {liste.map((e) => (
            <li key={e.code}>
              <details className="group py-1">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-2 text-sm font-semibold">
                  <span>
                    <span className="font-black">{e.nom}</span>
                    <span className="text-slate-500"> · {e.moments.slice(0, 3).join(", ")}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-sky-100 px-2 py-0.5 text-xs font-black text-sky-900">{e.minutes} min</span>
                </summary>
                <div className="mt-1 space-y-0.5 pl-2 text-xs font-semibold text-slate-600">
                  {e.coach.slice(0, 2).map((c) => (
                    <p key={c.libelle}>
                      🧠 {c.libelle} : {c.j}/{c.t}
                    </p>
                  ))}
                  {e.videos.slice(0, 1).map((v) => (
                    <p key={v}>🎬 {v}</p>
                  ))}
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
      {maison.length > 6 && (
        <button onClick={() => setTout(!tout)} className="mt-1 text-xs font-black text-sky-800 underline">
          {tout ? "Réduire" : `Voir les ${maison.length} élèves`}
        </button>
      )}
    </div>
  );
}

const NIVEAUX: { v: string; l: string }[] = [
  { v: "cp", l: "CP" }, { v: "ce1", l: "CE1" }, { v: "ce2", l: "CE2" },
  { v: "cm1", l: "CM1" }, { v: "cm2", l: "CM2" },
  { v: "6e", l: "6e" }, { v: "5e", l: "5e" }, { v: "4e", l: "4e" }, { v: "3e", l: "3e" },
  { v: "seconde", l: "Seconde" }, { v: "premiere-spe", l: "Première" }, { v: "terminale-spe", l: "Terminale" },
];

const CLE_CARTES = "eleveai-prof-cartes-vues";

export default function BlocsSuiviProf({ token, estAed = false }: { token: string; estAed?: boolean }) {
  const [classes, setClasses] = useState<ClasseSuivie[] | null>(null);
  const [cartesVues, setCartesVues] = useState(false);
  const [choix, setChoix] = useState<string>("");
  const [onglet, setOnglet] = useState<Onglet>("seance");
  const [notion, setNotion] = useState("");
  const [brouillon, setBrouillon] = useState("");
  const [genere, setGenere] = useState("");
  const [microsTrouvees, setMicrosTrouvees] = useState<MicroTrouvee[]>([]);
  const [microChoisie, setMicroChoisie] = useState<MicroTrouvee | null>(null);
  const [recherche, setRecherche] = useState(false);
  const [copie, setCopie] = useState(false);
  // ⭐ 05/12/2026 — compte prof pas encore validé (adresse non académique) : le
  // serveur répond 403. On le DIT, au lieu d'afficher « Crée ta classe » comme
  // si tout allait bien (le prof ne le découvrait qu'en cliquant).
  const [enAttente, setEnAttente] = useState(false);

  useEffect(() => {
    try {
      setCartesVues(localStorage.getItem(CLE_CARTES) === "1");
    } catch {
      /* stockage bloqué : l'étape reste à cocher */
    }
    let annule = false;
    fetch("/api/prof/a-surveiller", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => {
        if (!annule && r.status === 403) setEnAttente(true);
        return r.json();
      })
      .then((d) => {
        if (!annule) setClasses(d?.ok ? (d.classes as ClasseSuivie[]) : []);
      })
      .catch(() => {
        if (!annule) setClasses([]);
      });
    return () => {
      annule = true;
    };
  }, [token]);

  const marquerCartes = () => {
    try {
      localStorage.setItem(CLE_CARTES, "1");
    } catch {
      /* rien */
    }
    setCartesVues(true);
  };

  // Choix de la séance : une classe du prof (code) ou, sans classe, un niveau.
  const options = useMemo(
    () =>
      // Un groupe multi-niveaux (AED, 16/12/2026) n'a pas UN niveau à projeter :
      // il n'entre pas dans ce choix.
      classes && classes.some((c) => c.niveau !== "multi")
        ? classes.filter((c) => c.niveau !== "multi").map((c) => ({ v: c.code_etablissement, l: `${c.nom_classe} (${libelleNiveau(c.niveau)})`, niveau: c.niveau, code: c.code_etablissement }))
        : NIVEAUX.map((n) => ({ v: n.v, l: n.l, niveau: n.v, code: null as string | null })),
    [classes]
  );
  const courant = options.find((o) => o.v === choix) ?? options.find((o) => o.code) ?? options.find((o) => o.v === "6e")!;

  if (classes === null) return null;

  const aUneClasse = classes.length > 0;
  const aDesEleves = classes.some((c) => c.nb_actifs > 0 || c.seancesCoach > 0);
  const etapes = [
    enAttente
      ? { fait: false, titre: `Ton compte ${estAed ? "AED/AESH" : "prof"} attend sa validation`, texte: `Tu n'as rien à faire : nous avons été prévenus à ton inscription et nous ouvrons ton compte au plus vite, en général dans la journée. Tu pourras alors créer ${estAed ? "ton groupe" : "ta classe"}.`, href: "/prof/classes", bouton: "Voir où ça en est" }
      : { fait: aUneClasse, titre: estAed ? "Crée ton groupe" : "Crée ta classe", texte: estAed ? "Tes élèves peuvent être de classes différentes. Le site fabrique un code et un mot de passe simple par élève." : "Le site fabrique un code et un mot de passe simple par élève.", href: "/prof/classes", bouton: estAed ? "Créer mon groupe" : "Créer ma classe" },
    { fait: cartesVues || aDesEleves, titre: "Imprime les cartes de connexion", texte: "Une petite carte par élève : il tape son code, il est dans ta classe.", href: aUneClasse ? `/prof/cartes?code=${encodeURIComponent(classes[0].code_etablissement)}` : "/prof/cartes", bouton: "Voir les cartes", auClic: marquerCartes },
    { fait: aDesEleves, titre: "Lance une première séance", texte: "Projette la notion du jour, puis les élèves passent au coach : tu les suis en direct.", href: "#preparer-seance", bouton: "Préparer ma séance" },
  ];
  const premiersPasFinis = etapes.every((e) => e.fait);

  const niveau = courant.niveau;
  const code = courant.code;
  const classeJour = classeDuJourDepuis(niveau);
  const temps = [
    {
      duree: "20 min",
      titre: "Le cours",
      cls: "bg-sky-50 ring-sky-200",
      liens: [
        ...(classeJour ? [{ href: `/notion-du-jour?classe=${classeJour}&projeter=1`, l: "🌞 Notion du jour à projeter" }] : []),
        { href: `/video?classe=${encodeURIComponent(niveau)}`, l: "🎬 Vidéos de la classe" },
        { href: "/fiches-cours", l: "📚 Fiches de cours" },
      ],
    },
    {
      duree: "25 min",
      titre: "Coach et exercices",
      cls: "bg-emerald-50 ring-emerald-200",
      liens: [
        { href: `/coach-ia/maths?classe=${encodeURIComponent(niveau)}`, l: "🧠 Le coach de la classe" },
        { href: lienFichesExercices(niveau), l: niveau === "gs" ? "📝 Fiches d'exercices de CP" : "📝 Fiches d'exercices" },
        ...(code ? [{ href: `/prof/classes/direct?code=${encodeURIComponent(code)}`, l: "📡 Suivre en direct" }] : []),
      ],
    },
    {
      duree: "10 min",
      titre: "La synthèse",
      cls: "bg-amber-50 ring-amber-200",
      liens: [
        { href: "/cartes-mentales", l: "🗺️ Cartes mentales" },
        ...(code ? [{ href: `/prof/classes/bilan?code=${encodeURIComponent(code)}`, l: "📊 Bilan par micro" }] : []),
      ],
    },
  ];


  // ✉️ MESSAGE POUR PRONOTE (04/12/2026) — Frédéric : « envoyer sur Pronote un
  // message qu'il va copier puis coller ». Texte simple, liens complets vers
  // eleveai.fr : chaque message collé amène aussi les PARENTS sur le site.
  const nomClasse = classes.find((c) => c.code_etablissement === code)?.nom_classe ?? libelleNiveau(niveau);
  const inactifsCourants = classes.find((c) => c.code_etablissement === code)?.inactifs ?? [];
  const message = genere;
  // La micro du coach la plus proche des mots du prof (/api/prof/chercher-micro).
  const generer = async () => {
    setRecherche(true);
    let trouvees: MicroTrouvee[] = [];
    try {
      const r = await fetch(`/api/prof/chercher-micro?classe=${encodeURIComponent(niveau)}&q=${encodeURIComponent(brouillon)}`);
      const d = await r.json();
      if (d?.ok) trouvees = d.micros ?? [];
    } catch {
      /* hors-ligne : le message garde le lien général du coach */
    }
    setRecherche(false);
    setMicrosTrouvees(trouvees);
    setMicroChoisie(trouvees[0] ?? null);
    setGenere(genererMessagePronote(brouillon, niveau, trouvees[0] ?? null));
  };
  const choisirMicro = (m: MicroTrouvee) => {
    setMicroChoisie(m);
    setGenere(genererMessagePronote(brouillon, niveau, m));
  };
  const copier = async () => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const zone = document.getElementById("message-pronote-texte") as HTMLTextAreaElement | null;
      zone?.select();
      document.execCommand("copy");
    }
    setCopie(true);
    setTimeout(() => setCopie(false), 2500);
  };

  const selectClasse = (
    <label className="flex items-center gap-2 text-sm font-black">
      {aUneClasse ? "Classe" : "Niveau"}
      <select
        value={courant.v}
        onChange={(e) => setChoix(e.target.value)}
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-bold"
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>{o.l}</option>
        ))}
      </select>
    </label>
  );

  const ONGLETS: { id: Onglet; titre: string; sous: string }[] = [
    { id: "seance", titre: "⏱️ Préparer une séance", sous: "20 min cours · 25 min coach · 10 min synthèse" },
    { id: "menu", titre: "🍽️ Menu du jour", sous: "Le déroulé de la séance · 5 menus au choix" },
    { id: "pronote", titre: "✉️ Message Pronote", sous: "Tes mots + les liens, à copier-coller" },
    { id: "classe", titre: "👩‍🏫 Gérer ma classe", sous: aUneClasse ? "Qui travaille, ce qui coince" : "Créer ta classe en 2 minutes" },
  ];

  return (
    <>
      {/* PREMIERS PAS : tant que les trois étapes ne sont pas faites. */}
      {!premiersPasFinis && (
        <div className="rounded-[2rem] bg-white p-6 text-slate-950 shadow-xl ring-2 ring-violet-200">
          <h2 className="text-xl font-black">🚀 Premiers pas : ta classe en 3 étapes</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            {etapes.map((e, i) => (
              <li key={e.titre} className={`rounded-2xl p-4 ring-1 ${e.fait ? "bg-emerald-50 ring-emerald-200" : "bg-slate-50 ring-slate-200"}`}>
                <p className="font-black">
                  {e.fait ? "✅" : <span className="text-violet-700">{i + 1}.</span>} {e.titre}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-600">{e.texte}</p>
                {!e.fait && (
                  <Link
                    href={e.href}
                    onClick={() => {
                      e.auClic?.();
                      if (e.href === "#preparer-seance") setOnglet("seance");
                    }}
                    className="mt-3 inline-block rounded-xl bg-violet-600 px-4 py-2 text-sm font-black text-white hover:bg-violet-500"
                  >
                    {e.bouton} →
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* LES TROIS GESTES DU PROF, en onglets : préparer, prévenir, suivre. */}
      <div id="preparer-seance" className="scroll-mt-24 rounded-[2rem] bg-white p-4 text-slate-950 shadow-xl sm:p-6">
        <div role="tablist" className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {ONGLETS.map((o) => (
            <button
              key={o.id}
              role="tab"
              aria-selected={onglet === o.id}
              onClick={() => setOnglet(o.id)}
              className={`rounded-2xl px-4 py-3 text-left transition ${
                onglet === o.id ? "bg-slate-900 text-white shadow-lg" : "bg-slate-100 text-slate-800 hover:bg-slate-200"
              }`}
            >
              <span className="block text-lg font-black">{o.titre}</span>
              <span className={`block text-xs font-bold ${onglet === o.id ? "text-slate-300" : "text-slate-500"}`}>{o.sous}</span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {onglet !== "classe" && selectClasse}
          {onglet !== "classe" && onglet !== "menu" && (
            <label className="flex flex-1 items-center gap-2 text-sm font-black">
              Notion
              <input
                value={notion}
                onChange={(e) => setNotion(e.target.value)}
                placeholder="ex. : les fractions, le périmètre…"
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 font-semibold"
              />
            </label>
          )}
        </div>

        {/* — PRÉPARER UNE SÉANCE — */}
        {onglet === "seance" && (
          <>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {temps.map((t) => (
                <div key={t.duree} className={`rounded-2xl p-4 ring-1 ${t.cls}`}>
                  <p className="text-2xl font-black">{t.duree}</p>
                  <p className="font-black text-slate-700">{t.titre}</p>
                  <ul className="mt-2 space-y-1.5">
                    {t.liens.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-sm font-bold text-slate-800 underline decoration-slate-300 hover:decoration-slate-800">
                          {l.l}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-semibold">
              <button
                onClick={() => {
                  setBrouillon(`Aujourd'hui en classe : ${notion.trim() || "…"}. Pour revoir : la vidéo et le coach.`);
                  setGenere("");
                  setOnglet("pronote");
                }}
                className="rounded-xl bg-emerald-600 px-4 py-2 font-black text-white hover:bg-emerald-500"
              >
                ✉️ Après la séance : le message Pronote →
              </button>
              <Link href="/seances" className="text-violet-800 underline">Exemples de séances testées en classe</Link>
            </div>
          </>
        )}

        {/* — MENU DU JOUR : plusieurs propositions (04/12/2026) — */}
        {onglet === "menu" && <MenusDuJour niveau={niveau} code={code} />}

        {/* — MESSAGE PRONOTE (04/12/2026) — Frédéric : « rédige ton message avec
            mots-clés coach, etc. ; un bouton générer message Pronote ; un champ
            copier-coller ». Le prof garde SES mots, le site ajoute les liens. */}
        {onglet === "pronote" && (
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="pronote-brouillon" className="text-xs font-black uppercase text-slate-500">
                1. Rédige ton message
              </label>
              <textarea
                id="pronote-brouillon"
                value={brouillon}
                onChange={(e) => setBrouillon(e.target.value)}
                rows={3}
                placeholder="ex. : Pour jeudi, 15 min de coach : introduction à la statistique, puis la vidéo."
                className="mt-2 w-full rounded-2xl border border-slate-300 p-3 text-sm font-semibold text-slate-900"
              />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500">Mots-clés reconnus :</span>
                {MOTS_CLES.map((m) => (
                  <button
                    key={m.mot}
                    onClick={() => setBrouillon((b) => (b.trim() ? `${b.trimEnd()} ${m.mot}` : m.mot))}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700 ring-1 ring-slate-200 hover:bg-slate-200"
                  >
                    + {m.mot}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={generer}
              disabled={!brouillon.trim()}
              className="rounded-2xl bg-violet-600 px-5 py-3 text-sm font-black text-white shadow hover:bg-violet-500 disabled:opacity-40"
            >
              {recherche ? "Recherche de la micro…" : "✨ 2. Générer le message Pronote"}
            </button>
            {microsTrouvees.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500">Micro du coach :</span>
                {microsTrouvees.map((m) => (
                  <button
                    key={m.micro}
                    onClick={() => choisirMicro(m)}
                    title={m.notion}
                    className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${
                      microChoisie?.micro === m.micro ? "bg-violet-100 text-violet-900 ring-violet-300" : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {m.libelle}
                  </button>
                ))}
              </div>
            )}
            {inactifsCourants.length > 0 && (
              <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900 ring-1 ring-amber-200">
                Sans activité cette semaine ({inactifsCourants.length}) : {inactifsCourants.map((e) => e.nom).join(", ")}
              </p>
            )}
            <div>
              <label htmlFor="message-pronote-texte" className="text-xs font-black uppercase text-slate-500">
                3. Copier-coller dans Pronote
              </label>
              <textarea
                id="message-pronote-texte"
                value={message}
                onChange={(e) => setGenere(e.target.value)}
                rows={8}
                placeholder="Le message avec les liens apparaît ici."
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 p-4 font-mono text-sm leading-relaxed text-slate-900"
              />
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={copier}
                  disabled={!message}
                  className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow hover:bg-emerald-500 disabled:opacity-40"
                >
                  {copie ? "✅ Copié ! Colle-le dans Pronote" : "📋 Copier"}
                </button>
                <span className="text-xs font-semibold text-slate-500">
                  Dans Pronote : Communication → Discussions (ou Cahier de textes) → coller.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* — GÉRER MA CLASSE — */}
        {onglet === "classe" && (
          <div className="mt-4">
            {!aUneClasse ? (
              <div className="rounded-2xl bg-violet-50 p-5 ring-1 ring-violet-200">
                <p className="font-black">Tu n&apos;as pas encore de classe.</p>
                <p className="mt-1 text-sm font-semibold text-slate-600">
                  Le site fabrique un code par élève et un mot de passe simple. Tu suis ensuite chacun, notion par notion.
                </p>
                <Link href="/prof/classes" className="mt-3 inline-block rounded-xl bg-violet-600 px-4 py-2 text-sm font-black text-white hover:bg-violet-500">
                  Créer ma classe →
                </Link>
              </div>
            ) : (
              <>
                <p className="text-sm font-semibold text-slate-500">
                  Cette semaine : élèves sans activité depuis 7 jours, et micros que la classe rate le plus au coach (14 derniers jours).
                </p>
                <div className="mt-3 grid gap-4 lg:grid-cols-2">
                  {classes.map((c) => (
                    <div key={c.code_etablissement} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-lg font-black">
                          {c.nom_classe} <span className="text-sm font-bold text-slate-400">· code {c.code_etablissement}</span>
                        </p>
                        <p className="text-sm font-black text-slate-500">
                          {c.nb_actifs} / {c.nb_eleves} actifs cette semaine
                        </p>
                      </div>
                      {c.nb_eleves > 0 && (
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                          <div className="h-full bg-emerald-500" style={{ width: `${Math.round((c.nb_actifs / c.nb_eleves) * 100)}%` }} />
                        </div>
                      )}
                      <p className="mt-3 text-xs font-black uppercase text-slate-500">🔴 Sans activité depuis 7 jours</p>
                      {c.inactifs.length === 0 ? (
                        <p className="mt-1 text-sm font-semibold text-emerald-700">Tout le monde a travaillé. Bravo !</p>
                      ) : (
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {c.inactifs.slice(0, 12).map((e) => e.nom).join(", ")}
                          {c.inactifs.length > 12 && ` et ${c.inactifs.length - 12} autres`}
                        </p>
                      )}
                      <p className="mt-3 text-xs font-black uppercase text-slate-500">🟠 Micros à reprendre</p>
                      {c.microsFaibles.length === 0 ? (
                        <p className="mt-1 text-sm font-semibold text-slate-500">
                          {c.seancesCoach === 0 ? "Pas encore de séance coach ces 14 derniers jours." : "Aucune micro sous 60 % de réussite."}
                        </p>
                      ) : (
                        <ul className="mt-1 space-y-1">
                          {c.microsFaibles.map((m) => (
                            <li key={m.id} className="flex items-baseline justify-between gap-2 text-sm font-semibold">
                              <span>{m.libelle}</span>
                              <span className="shrink-0 rounded-full bg-red-100 px-2 py-0.5 text-xs font-black text-red-800">{m.taux} %</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {c.maison && <TravailMaison maison={c.maison} />}
                      <div className="mt-3 flex flex-wrap gap-2 text-sm font-black">
                        {[
                          { href: `/prof/classes/direct?code=${encodeURIComponent(c.code_etablissement)}`, l: "📡 En direct" },
                          { href: `/prof/classes/bilan?code=${encodeURIComponent(c.code_etablissement)}`, l: "📊 Bilan par micro" },
                          { href: `/prof/classes/bulletin?code=${encodeURIComponent(c.code_etablissement)}`, l: "📄 Voir le bulletin" },
                          { href: `/prof/cartes?code=${encodeURIComponent(c.code_etablissement)}`, l: "🪪 Cartes" },
                        ].map((l) => (
                          <Link key={l.href} href={l.href} className="rounded-xl bg-white px-3 py-1.5 ring-1 ring-slate-200 hover:bg-slate-100">
                            {l.l}
                          </Link>
                        ))}
                        {(
                          <button
                            onClick={() => {
                              setChoix(c.code_etablissement);
                              setBrouillon("Pour la prochaine séance : 15 min de coach et les exercices.");
                              setGenere("");
                              setOnglet("pronote");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="rounded-xl bg-emerald-100 px-3 py-1.5 text-emerald-900 ring-1 ring-emerald-300 hover:brightness-95"
                          >
                            📝 Donner un devoir (Pronote)
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-sm font-semibold">
                  <Link href="/prof/classes" className="text-violet-800 underline">
                    Ajouter un élève, un mot de passe oublié, une nouvelle classe →
                  </Link>
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// MESSAGE PRONOTE : les mots du prof + un lien par mot-clé reconnu.
// ⛔ 04/12/2026, Frédéric : pour les élèves seulement, pas de message
// personnel ; « les élèves adorent coach, exercices interactifs, simulateurs,
// vidéos ».

type Onglet = "seance" | "menu" | "pronote" | "classe";

const SITE = "https://eleveai.fr";
const SAUT = String.fromCharCode(10); // retour à la ligne entre les lignes du message

/** Les mots-clés : `cherche` sur le texte sans accents ni majuscules. */
const MOTS_CLES: { mot: string; cherche: RegExp; libelle: string; lien: (n: string, cj: string | null) => string }[] = [
  { mot: "coach", cherche: /\bcoach/, libelle: "Le coach", lien: (n) => `${SITE}/coach-ia/maths?classe=${n}` },
  { mot: "vidéo", cherche: /\bvideo/, libelle: "La vidéo", lien: (n) => `${SITE}/video?classe=${n}` },
  { mot: "exercices", cherche: /\bexercice/, libelle: "Les exercices interactifs", lien: (n) => `${SITE}${lienFichesExercices(n)}` },
  { mot: "simulateur", cherche: /\bsimulateur/, libelle: "Les simulateurs", lien: () => `${SITE}/simulateurs` },
  { mot: "carte mentale", cherche: /\bcartes? mentales?/, libelle: "La carte mentale", lien: () => `${SITE}/cartes-mentales` },
  { mot: "notion du jour", cherche: /\bnotion du jour/, libelle: "La notion du jour", lien: (_n, cj) => `${SITE}/notion-du-jour${cj ? `?classe=${cj}` : ""}` },
  { mot: "automatismes", cherche: /\b(automatisme|calcul mental)/, libelle: "Les automatismes", lien: () => `${SITE}/automatismes-maths` },
];

type MicroTrouvee = { micro: string; libelle: string; notion: string; chemin: string };

function genererMessagePronote(brouillon: string, niveau: string, micro: MicroTrouvee | null = null): string {
  const texte = brouillon.trim();
  if (!texte) return "";
  const simple = texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const n = encodeURIComponent(niveau);
  const cj = classeDuJourDepuis(niveau);
  // Une micro trouvée : le lien du coach mène DIRECTEMENT à elle, en premier.
  const liens = [
    ...(micro ? [`👉 Le coach, « ${micro.libelle} » : ${SITE}${micro.chemin}`] : []),
    ...MOTS_CLES.filter((m) => m.cherche.test(simple) && !(micro && m.mot === "coach")).map(
      (m) => `👉 ${m.libelle} : ${m.lien(n, cj)}`
    ),
  ];
  return [
    texte,
    "",
    ...(liens.length ? liens : [`👉 EleveAI : ${SITE}/coach-ia/maths?classe=${n}`]),
    "",
    "Connexion avec le code et le mot de passe de ta carte EleveAI.",
  ].join(SAUT);
}
