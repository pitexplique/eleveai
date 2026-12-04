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
const libelleNiveau = (v: string) => NIVEAUX.find((n) => n.v === v)?.l ?? v;

const CLE_CARTES = "eleveai-prof-cartes-vues";

export default function BlocsSuiviProf({ token }: { token: string }) {
  const [classes, setClasses] = useState<ClasseSuivie[] | null>(null);
  const [cartesVues, setCartesVues] = useState(false);
  const [choix, setChoix] = useState<string>("");
  const [onglet, setOnglet] = useState<Onglet>("seance");
  const [notion, setNotion] = useState("");
  const [typeMessage, setTypeMessage] = useState<TypeMessage>("devoir");
  const [destinataire, setDestinataire] = useState<Destinataire>("eleves");
  const [pour, setPour] = useState("");
  const [quoi, setQuoi] = useState<Quoi>("coach");
  const [copie, setCopie] = useState(false);

  useEffect(() => {
    try {
      setCartesVues(localStorage.getItem(CLE_CARTES) === "1");
    } catch {
      /* stockage bloqué : l'étape reste à cocher */
    }
    let annule = false;
    fetch("/api/prof/a-surveiller", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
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
      classes && classes.length
        ? classes.map((c) => ({ v: c.code_etablissement, l: `${c.nom_classe} (${libelleNiveau(c.niveau)})`, niveau: c.niveau, code: c.code_etablissement }))
        : NIVEAUX.map((n) => ({ v: n.v, l: n.l, niveau: n.v, code: null as string | null })),
    [classes]
  );
  const courant = options.find((o) => o.v === choix) ?? (classes && classes.length ? options[0] : options.find((o) => o.v === "6e")!);

  if (classes === null) return null;

  const aUneClasse = classes.length > 0;
  const aDesEleves = classes.some((c) => c.nb_actifs > 0 || c.seancesCoach > 0);
  const etapes = [
    { fait: aUneClasse, titre: "Crée ta classe", texte: "Le site fabrique un code et un mot de passe simple par élève.", href: "/prof/classes", bouton: "Créer ma classe" },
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
        { href: `/fiches-exercices/maths/${encodeURIComponent(niveau)}`, l: "📝 Fiches d'exercices" },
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
  const message = redigerMessage(typeMessage, destinataire, {
    niveau,
    notion: notion.trim(),
    pour: pour.trim(),
    nomClasse,
    quoi,
  });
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
    { id: "pronote", titre: "✉️ Message pour Pronote", sous: "Rédigé pour toi : copier, coller" },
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
        <div role="tablist" className="grid gap-2 sm:grid-cols-3">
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
          {onglet !== "classe" && (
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
                  setTypeMessage("classe");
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

        {/* — MESSAGE POUR PRONOTE — */}
        {onglet === "pronote" && (
          <div className="mt-4 grid gap-4 lg:grid-cols-[18rem_1fr]">
            <div className="space-y-4">
              <fieldset>
                <legend className="text-xs font-black uppercase text-slate-500">Le message</legend>
                <div className="mt-2 grid gap-2">
                  {TYPES_MESSAGE.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTypeMessage(t.id)}
                      className={`rounded-xl px-3 py-2 text-left text-sm font-black ring-1 ${
                        typeMessage === t.id ? "bg-emerald-100 text-emerald-900 ring-emerald-300" : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {t.l}
                    </button>
                  ))}
                </div>
              </fieldset>
              {typeMessage === "bienvenue" && (
              <fieldset>
                <legend className="text-xs font-black uppercase text-slate-500">Pour</legend>
                <div className="mt-2 flex gap-2">
                  {(["eleves", "parents"] as const).map((d) => (
                    <button
                      key={d}
                      onClick={() => setDestinataire(d)}
                      className={`flex-1 rounded-xl px-3 py-2 text-sm font-black ring-1 ${
                        destinataire === d ? "bg-slate-900 text-white ring-slate-900" : "bg-white text-slate-700 ring-slate-200"
                      }`}
                    >
                      {d === "eleves" ? "Les élèves" : "Les parents"}
                    </button>
                  ))}
                </div>
              </fieldset>
              )}
              {typeMessage === "devoir" && (
                <fieldset>
                  <legend className="text-xs font-black uppercase text-slate-500">À faire</legend>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {QUOI.map((q) => (
                      <button
                        key={q.id}
                        onClick={() => setQuoi(q.id)}
                        className={`rounded-xl px-3 py-2 text-sm font-black ring-1 ${
                          quoi === q.id ? "bg-emerald-100 text-emerald-900 ring-emerald-300" : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {q.l}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}
              {typeMessage === "devoir" && (
                <label className="block text-xs font-black uppercase text-slate-500">
                  À faire pour
                  <input
                    value={pour}
                    onChange={(e) => setPour(e.target.value)}
                    placeholder="ex. : jeudi 10 décembre"
                    className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold normal-case text-slate-900"
                  />
                </label>
              )}
            </div>
            <div>
              {typeMessage === "devoir" && inactifsCourants.length > 0 && (
                <p className="mb-2 rounded-xl bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900 ring-1 ring-amber-200">
                  Sans activité cette semaine ({inactifsCourants.length}) : {inactifsCourants.map((e) => e.nom).join(", ")}
                </p>
              )}
              <textarea
                id="message-pronote-texte"
                readOnly
                value={message}
                rows={4}
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-4 font-mono text-sm leading-relaxed text-slate-900"
              />
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={copier}
                  className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow hover:bg-emerald-500"
                >
                  {copie ? "✅ Copié ! Colle-le dans Pronote" : "📋 Copier pour Pronote"}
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
                          { href: `/prof/classes/bulletin?code=${encodeURIComponent(c.code_etablissement)}`, l: "📝 Notes pour Pronote" },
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
                              setTypeMessage("devoir");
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
// Les messages Pronote. Texte simple (Pronote n'a pas de mise en forme fiable),
// liens complets. ⛔ 04/12/2026, Frédéric : « pas de message personnel mais un
// message style : le prof donne un devoir à faire » → pas de « je », pas de
// reproche ; un devoir clair avec ce que les élèves ADORENT : coach,
// exercices interactifs, simulateurs, vidéos.

type Onglet = "seance" | "pronote" | "classe";
type TypeMessage = "devoir" | "classe" | "bienvenue";
type Destinataire = "eleves" | "parents";
type Quoi = "coach" | "video" | "exercices" | "simulateurs";

const TYPES_MESSAGE: { id: TypeMessage; l: string }[] = [
  { id: "devoir", l: "📝 Devoir à faire" },
  { id: "classe", l: "📘 Ce qu'on a fait en classe" },
  { id: "bienvenue", l: "👋 Première connexion" },
];

// ⛔ 04/12/2026, Frédéric : « un prof n'écrirait pas » quatre liens et un mode
// d'emploi. Comme dans un cahier de textes : UNE consigne, UN lien.
const QUOI: { id: Quoi; l: string }[] = [
  { id: "coach", l: "🧠 Coach" },
  { id: "video", l: "🎬 Vidéo" },
  { id: "exercices", l: "📝 Exercices" },
  { id: "simulateurs", l: "🌀 Simulateur" },
];

const SITE = "https://eleveai.fr";
const SAUT = String.fromCharCode(10); // retour à la ligne entre les lignes du message

function redigerMessage(
  type: TypeMessage,
  pour: Destinataire,
  d: { niveau: string; notion: string; pour: string; nomClasse: string; quoi: Quoi }
): string {
  const n = encodeURIComponent(d.niveau);
  const liens: Record<Quoi, string> = {
    coach: `${SITE}/coach-ia/maths?classe=${n}`,
    video: `${SITE}/video?classe=${n}`,
    exercices: `${SITE}/fiches-exercices/maths/${n}`,
    simulateurs: `${SITE}/simulateurs`,
  };
  const sur = d.notion ? ` sur ${d.notion}` : "";
  const consigne: Record<Quoi, string> = {
    coach: `15 min de coach EleveAI${sur}`,
    video: `regarder la vidéo EleveAI${sur}`,
    exercices: `les exercices interactifs EleveAI${sur}`,
    simulateurs: `le simulateur EleveAI${sur}`,
  };
  const P = pour === "parents";

  switch (type) {
    case "devoir":
      return [`Pour ${d.pour || "la prochaine séance"} : ${consigne[d.quoi]}.`, liens[d.quoi]].join(SAUT);
    case "classe":
      return [
        `Aujourd'hui en classe : ${d.notion || "voir le cahier"}.`,
        `Pour revoir : ${liens.video}`,
      ].join(SAUT);
    case "bienvenue":
      return [
        P
          ? "Cette année, la classe travaille les maths sur EleveAI : coach, exercices interactifs, simulateurs et vidéos."
          : "On travaille les maths sur EleveAI : coach, exercices interactifs, simulateurs et vidéos.",
        P
          ? "Votre enfant se connecte avec le code et le mot de passe de sa carte :"
          : "Connecte-toi avec le code et le mot de passe de ta carte :",
        `${SITE}/auth/signin?mode=eleve`,
      ].join(SAUT);
  }
}
