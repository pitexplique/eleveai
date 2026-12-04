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
};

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

  return (
    <>
      {/* 1. PREMIERS PAS */}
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
                  <Link href={e.href} onClick={e.auClic} className="mt-3 inline-block rounded-xl bg-violet-600 px-4 py-2 text-sm font-black text-white hover:bg-violet-500">
                    {e.bouton} →
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* 2. À SURVEILLER CETTE SEMAINE */}
      {aUneClasse && (
        <div className="rounded-[2rem] bg-white p-6 text-slate-950 shadow-xl">
          <h2 className="text-xl font-black">👀 À surveiller cette semaine</h2>
          <p className="mt-1 text-sm font-semibold text-slate-500">
            Élèves sans activité depuis 7 jours, et les micros que la classe rate le plus au coach (14 derniers jours).
          </p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {classes.map((c) => (
              <div key={c.code_etablissement} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-lg font-black">{c.nom_classe}</p>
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
                <div className="mt-3 flex flex-wrap gap-3 text-sm font-black">
                  <Link href={`/prof/classes/bilan?code=${encodeURIComponent(c.code_etablissement)}`} className="text-amber-800 underline">Bilan par micro</Link>
                  <Link href={`/prof/classes/bulletin?code=${encodeURIComponent(c.code_etablissement)}`} className="text-violet-800 underline">Bulletin</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. PRÉPARER MA SÉANCE */}
      <div id="preparer-seance" className="scroll-mt-24 rounded-[2rem] bg-white p-6 text-slate-950 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-black">⏱️ Préparer ma séance</h2>
            <p className="mt-1 text-sm font-semibold text-slate-500">20 min de cours, 25 min de coach et d&apos;exercices, 10 min de synthèse.</p>
          </div>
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
        </div>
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
        <p className="mt-3 text-sm font-semibold">
          <Link href="/seances" className="text-violet-800 underline">Voir des exemples de séances testées en classe</Link>
        </p>
      </div>
    </>
  );
}
