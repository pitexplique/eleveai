"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { useEleve } from "@/context/EleveContext";
import CarteMesNotions, { type Notion as NotionCompris } from "./CarteMesNotions";
import CartePassions from "./CartePassions";
import CarteEcrireJournal from "./CarteEcrireJournal";
import CarteAvatar from "./CarteAvatar";
import CartePseudo from "./CartePseudo";
import BulletinDashboard from "@/components/bulletin/BulletinDashboard";
import CarteCodeParent from "./CarteCodeParent";
import CarteSuiviGratuit from "./CarteSuiviGratuit";
import type { ResumeGratuit } from "@/lib/suivi/resumeGratuit";
import CarteMaLigneBulletin from "./CarteMaLigneBulletin";
import CarteCockpit from "./CarteCockpit";
import TuilesAcces from "@/components/accueil/TuilesAcces";
import CarteMonJardin from "./CarteMonJardin";
import CarteSimulateurs from "./CarteSimulateurs";
import CarteMesRecompenses from "./CarteMesRecompenses";
import CarteMessageClasse from "@/components/messages-classe/CarteMessageClasse";
import type { Bulletin } from "@/lib/bulletin/types";
import { prenomAffichable } from "@/lib/prenom";
import { displayParamForClasse } from "@/lib/tutor-v4/displayMode";

type EleveSession = {
  acces_id?: string | null;
  code_etablissement?: string | null;
  code_eleve?: string | null;
  code_utilisateur?: string | null;
  nom?: string | null;
  type_utilisateur?: string | null;
  token?: string | null;
};

type ResultatParcours = {
  id: string;
  code_etablissement: string;
  code_utilisateur: string;
  nom: string | null;
  classe: string | null;
  niveau: string | null;
  matiere: string;
  score: number;
  total: number;
  pourcentage: number | null;
  details: unknown;
  created_at: string;
};

type ResultatCalculRapide = {
  id: string;
  code_etablissement: string;
  code_utilisateur: string;
  nom: string | null;
  classe: string | null;
  niveau: string | null;
  matiere: string;
  session_id: string | null;
  titre_session: string | null;
  theme: string | null;
  score: number;
  total: number;
  pourcentage: number | null;
  temps_total_sec: number | null;
  details: unknown;
  created_at: string;
};

type ResultatTutor = {
  id: string;
  code_etablissement: string;
  code_utilisateur: string;
  nom: string | null;
  classe: string;
  matiere: string;
  notion_id: string;
  mode: string | null;
  score_sur_20: number | null;
  earned_points: number;
  possible_points: number;
  bonnes_reponses: number;
  nb_tentatives: number;
  temps_sec: number | null;
  details: unknown;
  created_at: string;
};

type RevisionFocusRow = {
  microId: string;
  label: string;
  notionId: string;
  notionLabel?: string;
  cause?: string;
  classe: string;
  matiere: string;
};

type ResultatDefiJour = {
  id: string;
  code_etablissement: string;
  code_utilisateur: string;
  nom: string | null;

  classe: string | null;
  niveau: string | null;
  matiere: string;

  defi_id: string;
  titre_defi: string;
  theme: string | null;
  direction_id: string | null;
  direction_label: string | null;
  direction_type: string | null;

  score: number;
  total: number;
  pourcentage: number | null;

  reponse_eleve: string | null;
  reponse_attendue: string | null;
  details: unknown;

  created_at: string;
};

type MessageProf = {
  id: string;
  message: string;
  created_at: string;
  reponse: string | null;
  reponse_at: string | null;
  status: string;
};

type AvisRepondu = {
  id: string;
  type: string | null;
  note: number | null;
  message: string | null;
  reponse: string | null;
  reponse_at: string | null;
  created_at: string;
};

const TYPE_AVIS_LABEL: Record<string, string> = {
  avis: "⭐ Avis",
  bug: "🐞 Bug",
  idee: "💡 Idée",
};

// Date sans heure : retour élève du 11/06/2026, afficher l'heure des activités
// était vécu comme intrusif (« je n'aime pas être stalké »).
function formatDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

function getPct(score: number, total: number) {
  if (!total || total <= 0) return 0;
  return Math.round((Number(score) / Number(total)) * 100);
}

function getBest<T extends { score: number; total: number }>(items: T[]) {
  if (items.length === 0) return null;

  return [...items].sort((a, b) => {
    const pa = a.total > 0 ? Number(a.score) / Number(a.total) : 0;
    const pb = b.total > 0 ? Number(b.score) / Number(b.total) : 0;
    return pb - pa;
  })[0];
}

export default function DashboardEleveClient() {
  const eleveContext = useEleve() as unknown as {
    eleve?: EleveSession | null;
    currentUser?: EleveSession | null;
    user?: EleveSession | null;
    pret?: boolean;
  };
  // ⭐ 24/11/2026 — session pas encore lue : on attend, sans « Tu dois être connecté ».
  const sessionLue = eleveContext.pret !== false;

  const eleve =
    eleveContext.eleve ?? eleveContext.currentUser ?? eleveContext.user ?? null;

  const [loading, setLoading] = useState(true);

  const [resultatsParcours, setResultatsParcours] = useState<ResultatParcours[]>(
    []
  );

  const [resultatsCalculRapide, setResultatsCalculRapide] = useState<
    ResultatCalculRapide[]
  >([]);

  const [resultatsDefisJour, setResultatsDefisJour] = useState<
    ResultatDefiJour[]
  >([]);

  const [resultatsTutor, setResultatsTutor] = useState<ResultatTutor[]>([]);
  const [pointsAvis, setPointsAvis] = useState(0);
  const [messagesProf, setMessagesProf] = useState<MessageProf[]>([]);
  const [avisRepondus, setAvisRepondus] = useState<AvisRepondu[]>([]);
  const [bulletin, setBulletin] = useState<Bulletin | null>(null);
  const [mesNotions, setMesNotions] = useState<NotionCompris[] | null>(null);
  const [titresNotions, setTitresNotions] = useState<Record<string, string>>({});
  // 19/11/2026 : compte gratuit (tableau de bord minimum, progression floutée).
  const [resumeGratuit, setResumeGratuit] = useState<ResumeGratuit | null>(null);
  const [compteGratuit, setCompteGratuit] = useState(false);
  const [nbNotionsFloutees, setNbNotionsFloutees] = useState<number | null>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // ✈️ / 🌿 LES DEUX VUES (23/11/2026, Frédéric : « des chips en haut » — un
  // tableau de bord de commandant de bord, et un autre « plus poétique, plus
  // nature »). Le choix reste dans ce navigateur, rien de plus.
  const [vue, setVue] = useState<"cockpit" | "jardin">("cockpit");

  // ⭐ 24/11/2026 — « Bonjour élève » quand le nom en base est un code ou
  // « Élève 01 ». Le pseudo choisi (carte « Ton prénom ou ton pseudo ») passe
  // d'abord ; sans prénom connu, la page dit simplement « Bonjour ! ».
  const [pseudo, setPseudo] = useState<string | null>(null);
  useEffect(() => {
    if (!eleve?.token) return;
    fetch("/api/passions", { headers: { Authorization: `Bearer ${eleve.token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setPseudo(typeof d?.pseudo === "string" ? d.pseudo : null))
      .catch(() => null);
  }, [eleve?.token]);
  const prenomAffiche = prenomAffichable(eleve?.nom, pseudo);
  useEffect(() => {
    try {
      if (localStorage.getItem("eleveai:dashboard-vue") === "jardin") setVue("jardin");
    } catch {
      /* stockage refusé : on reste sur le cockpit. */
    }
  }, []);
  const choisirVue = (v: "cockpit" | "jardin") => {
    setVue(v);
    try {
      localStorage.setItem("eleveai:dashboard-vue", v);
    } catch {
      /* stockage refusé : le choix vaut pour cette visite. */
    }
  };

  const codeEtablissement = eleve?.code_etablissement?.trim() ?? "";
  const codeUtilisateur =
    eleve?.code_eleve?.trim() ?? eleve?.code_utilisateur?.trim() ?? "";
  const isIndependentAccount = codeEtablissement === "INDEPENDANT";

  useEffect(() => {
    async function loadResultats() {
      setLoading(true);
      setErrorMessage(null);

      if (!codeEtablissement || !codeUtilisateur) {
        setLoading(false);
        return;
      }

      // Lecture via /api/dashboard (RLS actif : plus de select direct).
      // Le serveur ne renvoie que les résultats de l'élève du jeton.
      if (!eleve?.token) {
        setErrorMessage(
          "Ta session doit être renouvelée : déconnecte-toi puis reconnecte-toi pour voir tes résultats."
        );
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("/api/dashboard", {
          headers: { Authorization: `Bearer ${eleve.token}` },
        });
        const data = await res.json().catch(() => ({}));

        if (!res.ok || !data?.ok) {
          setErrorMessage(
            data?.error ?? "Impossible de charger tous tes résultats."
          );
          setLoading(false);
          return;
        }

        const r = data.resultats ?? {};
        setCompteGratuit(data.formule === "gratuit");
        setResumeGratuit((data.resumeGratuit ?? null) as ResumeGratuit | null);

        // Toutes matières confondues, triées par date : resultatsParcours[0]
        // est bien le dernier parcours, quelle que soit la matière.
        setResultatsParcours(
          ([...(r.parcours_maths ?? [])] as ResultatParcours[]).sort(
            (a, b) =>
              new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          )
        );

        setResultatsCalculRapide(
          (r.calcul_rapide ?? []) as ResultatCalculRapide[]
        );

        // Tableau de bord élève : MATHS SEULEMENT (09/11/2026, Frédéric :
        // « on se concentre que sur les maths ») — plus de français, d'anglais,
        // d'espagnol, de dictée ni de rituels de langue.
        setResultatsDefisJour(
          ((r.defis_jour ?? []) as ResultatDefiJour[]).filter(
            (d) => !d.matiere || d.matiere === "maths"
          )
        );

        setResultatsTutor(
          ((r.tutor ?? []) as ResultatTutor[]).filter(
            (t) => !t.matiere || t.matiere === "maths"
          )
        );

        setPointsAvis(typeof data.pointsAvis === "number" ? data.pointsAvis : 0);
      } catch (err) {
        console.error(err);
        setErrorMessage("Impossible de charger tous tes résultats.");
      }

      setLoading(false);
    }

    loadResultats();
  }, [codeEtablissement, codeUtilisateur, eleve?.token]);

  // Messages « Écris-moi » de l'élève + réponses du prof.
  useEffect(() => {
    if (!eleve?.token) return;
    fetch("/api/mes-messages", {
      headers: { Authorization: `Bearer ${eleve.token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok) {
          setMessagesProf(d.messages as MessageProf[]);
          setAvisRepondus((d.avis ?? []) as AvisRepondu[]);
        }
      })
      .catch(() => {});
  }, [eleve?.token]);

  // Notions et micros compris (version élève du bilan prof) + titres lisibles
  // des notions pour le tableau du Coach.
  useEffect(() => {
    if (!eleve?.token) return;
    fetch("/api/mes-notions", {
      headers: { Authorization: `Bearer ${eleve.token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        setMesNotions(d?.ok ? (d.notions as NotionCompris[]) : []);
        if (d?.floute) {
          setCompteGratuit(true);
          setNbNotionsFloutees(typeof d.nbNotions === "number" ? d.nbNotions : null);
        }
        if (d?.ok && d.titres) setTitresNotions(d.titres as Record<string, string>);
      })
      .catch(() => setMesNotions([]));
  }, [eleve?.token]);

  const titreNotion = (classe: string, notionId: string) =>
    titresNotions[`${classe}|${notionId}`] ?? notionId;

  // Bulletin de l'élève (notes /20, progression, assiduité, appréciation).
  useEffect(() => {
    if (!eleve?.token) return;
    fetch("/api/bulletin", {
      headers: { Authorization: `Bearer ${eleve.token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d.bulletin) setBulletin(d.bulletin as Bulletin);
      })
      .catch(() => {});
  }, [eleve?.token]);

  const dernierParcours = resultatsParcours[0] ?? null;
  const meilleurParcours = useMemo(
    () => getBest(resultatsParcours),
    [resultatsParcours]
  );

  const dernierCalculRapide = resultatsCalculRapide[0] ?? null;
  const meilleurCalculRapide = useMemo(
    () => getBest(resultatsCalculRapide),
    [resultatsCalculRapide]
  );

  const dernierDefiJour = resultatsDefisJour[0] ?? null;


  const dernierTutor = resultatsTutor[0] ?? null;
  const meilleurTutor = useMemo(
    () => resultatsTutor.length === 0 ? null : [...resultatsTutor].sort((a, b) => (b.score_sur_20 ?? 0) - (a.score_sur_20 ?? 0))[0],
    [resultatsTutor]
  );

  // « À réviser » : prérequis signalés par la remédiation du Coach, dérivés des
  // résultats tutor (details.aReviser), dédupliqués par micro (le plus récent).
  const aReviser = useMemo<RevisionFocusRow[]>(() => {
    const seen = new Set<string>();
    const out: RevisionFocusRow[] = [];
    for (const r of resultatsTutor) {
      const details = r.details as { aReviser?: unknown } | null;
      const items = Array.isArray(details?.aReviser) ? details!.aReviser : [];
      for (const it of items as RevisionFocusRow[]) {
        if (!it?.microId || seen.has(it.microId)) continue;
        seen.add(it.microId);
        out.push({ ...it, classe: r.classe, matiere: r.matiere });
      }
      if (out.length >= 6) break;
    }
    return out;
  }, [resultatsTutor]);

  const totalActivites =
    resultatsParcours.length +
    resultatsCalculRapide.length +
    resultatsDefisJour.length +
    resultatsTutor.length;

  if (!eleve && !sessionLue) {
    return <main className="min-h-screen bg-slate-950" aria-busy="true" />;
  }

  if (!eleve) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
        <section className="mx-auto max-w-3xl rounded-3xl bg-white p-6 text-slate-950 shadow-xl">
          <h1 className="text-2xl font-black">Dashboard élève</h1>

          <p className="mt-3 font-semibold text-slate-700">
            Tu dois être connecté pour voir ton tableau de bord.
          </p>

          <Link
            href="/auth/signin?mode=eleve"
            className="mt-5 inline-flex rounded-2xl bg-emerald-600 px-5 py-3 font-black text-white"
          >
            Se connecter
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-sky-50 to-yellow-50 px-4 py-8 text-slate-950">
      <section className="mx-auto max-w-7xl">
        {/* 24/11/2026 — sur téléphone, ce bloc prenait tout le premier écran :
            le Cockpit (ce que l'élève vient voir) commençait sous la ligne de
            flottaison. Plus serré sur petit écran ; rien ne change sur PC. */}
        <div className="rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-2xl backdrop-blur-xl sm:p-6">
          <div className="hidden rounded-full bg-emerald-100 px-4 py-2 text-xs font-black uppercase tracking-wide text-emerald-800 sm:inline-flex">
            Tableau de bord élève
          </div>

          <h1 className="text-3xl font-black sm:mt-4 md:text-5xl">
            {prenomAffiche ? `Bonjour ${prenomAffiche} !` : "Bonjour !"} 👋
          </h1>

          <p className="mt-3 hidden font-semibold text-slate-700 sm:block">
            Ici, tu retrouves tes résultats enregistrés dans EleveAI.
          </p>

          <div className="mt-3 rounded-2xl bg-slate-50 px-3 py-2 text-xs font-black text-slate-700 ring-1 ring-slate-200 sm:mt-5 sm:rounded-3xl sm:p-4 sm:text-sm">
            {isIndependentAccount
              ? "Compte indépendant"
              : `Code établissement : ${codeEtablissement} · Code élève : ${codeUtilisateur}`}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 sm:mt-5">
            <Link
              href="/coach-ia/maths"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-black text-white shadow-lg transition hover:bg-indigo-500"
            >
              🎯 Aller au coach
            </Link>
            {/* 01/12/2026 — Frédéric : « Aller au coach ou page d'accueil ». */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-5 py-3 text-sm font-black text-indigo-700 shadow-sm transition hover:bg-indigo-50"
            >
              🏠 Page d&apos;accueil
            </Link>
            <p className="hidden text-sm font-semibold text-slate-600 sm:block">
              Le Coach, ce sont des milliers d&apos;exercices corrigés, notion par notion.
            </p>
          </div>

          {/* ⛔ « DONNER MON AVIS » N'EST PLUS ICI (29/08/2026). Frédéric :
              « donner mon avis est important mais peut-être pas en haut ».
              Il occupait la ligne juste sous « Faire des exercices », dans le
              bloc d'accueil : deux boutons pleins, côte à côte, dont un seul
              mène à ce que l'élève est venu faire. L'appel n'est pas supprimé
              — il descend en bas de page, après les outils. Voir la bande en
              fin de composant. */}
        </div>

        {/* ✈️ / 🌿 Les chips des deux vues (23/11/2026). */}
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
                onClick={() => choisirVue(c.id)}
                className={`rounded-full px-5 py-2.5 text-base font-black transition ${
                  vue === c.id ? `${c.actif} shadow` : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {vue === "jardin" ? (
          <>
            {/* 30/11, Frédéric : « mets ces mêmes pastels au-dessus de la moyenne » puis « enlève
                notion du jour, remplace par le composant » → les 8 tuiles de l'accueil, tout en
                haut ; la tuile « La notion du jour » y mène. (CarteNotionDuJour reste dans le dossier.) */}
            <TuilesAcces className="mt-6" />
            <CarteMessageClasse variante="jardin" />
            <CarteMesRecompenses variante="jardin" />
            {compteGratuit ? null : <CarteMonJardin notions={mesNotions} />}
            <CarteSimulateurs variante="jardin" />
          </>
        ) : (
          <>
            {/* 30/11, Frédéric : « mets ces mêmes pastels au-dessus de la moyenne » puis « enlève
                notion du jour, remplace par le composant » → les 8 tuiles de l'accueil, tout en
                haut ; la tuile « La notion du jour » y mène. (CarteNotionDuJour reste dans le dossier.) */}
            <TuilesAcces className="mt-6" />
            <CarteMessageClasse variante="cockpit" />
            <CarteMesRecompenses variante="cockpit" />
            <CarteCockpit
              seances={resultatsTutor}
              notions={compteGratuit ? null : mesNotions}
              titreNotion={titreNotion}
              septJoursSeulement={compteGratuit}
            />
            <CarteSimulateurs variante="cockpit" />

        {/* ⭐ EN HAUT (09/11/2026, Frédéric : « il faut mettre la moyenne
            générale et en dessous les notions » ; « les parents doivent voir
            du premier coup ce qui va et ce qui va pas »). */}
        {bulletin && (
          <div className="mt-6">
            <h2 className="mb-3 text-xl font-black text-slate-900">
              🏁 Mon tableau de bord
            </h2>
            <BulletinDashboard bulletin={bulletin} />
          </div>
        )}

        {/* Sa ligne du bulletin de la classe, comme la voit son prof (17/11). */}
        <CarteMaLigneBulletin />
          </>
        )}

        {compteGratuit ? (
          <CarteSuiviGratuit resume={resumeGratuit} nbNotions={nbNotionsFloutees} />
        ) : (
          <CarteMesNotions notions={mesNotions} />
        )}

        <CartePseudo />
        <CarteAvatar />
        <CartePassions />
        <CarteCodeParent />
        <CarteEcrireJournal />


        {messagesProf.length > 0 && (
          <div className="mt-6 rounded-[2rem] border border-amber-200 bg-white p-6 shadow-xl">
            <h2 className="text-xl font-black text-slate-900">
              ✉️ Mes messages à l&apos;équipe EleveAI
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              Ce que tu as écrit avec « Écris-moi », et la réponse de l&apos;équipe EleveAI.
            </p>
            <ul className="mt-4 space-y-3">
              {messagesProf.map((m) => (
                <li
                  key={m.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="text-xs font-bold text-slate-400">
                    Toi · {formatDate(m.created_at)}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-sm font-medium text-slate-800">
                    {m.message}
                  </p>
                  {m.reponse ? (
                    <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                      <p className="text-xs font-black uppercase tracking-wide text-emerald-700">
                        👩‍🏫 Réponse de l&apos;équipe EleveAI
                        {m.reponse_at ? ` · ${formatDate(m.reponse_at)}` : ""}
                      </p>
                      <p className="mt-1 whitespace-pre-wrap text-sm font-semibold text-emerald-900">
                        {m.reponse}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-3 text-xs font-bold text-amber-600">
                      ⏳ En attente de la réponse de l&apos;équipe EleveAI…
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ⛔ LE BLOC « L'ÉQUIPE A RÉPONDU À MES AVIS » EST DESCENDU EN BAS
            (29/08/2026). Il s'ouvrait ici, avant même les résultats de
            l'élève. Il est maintenant dans la zone d'avis en fin de page, avec
            le bouton et les points — voir la fin de ce composant. */}

        {loading ? (
          <div className="mt-6 rounded-3xl bg-white p-6 font-black text-slate-700 shadow-xl">
            Chargement de tes résultats...
          </div>
        ) : errorMessage ? (
          <div className="mt-6 rounded-3xl bg-red-50 p-6 font-black text-red-700 shadow-xl">
            {errorMessage}
          </div>
        ) : (
          <>
            {totalActivites === 0 && (
              <div className="mt-6 rounded-[2rem] border border-indigo-200 bg-white p-6 shadow-xl">
                <h2 className="text-2xl font-black text-slate-900">
                  🎯 Tu veux des exercices pour travailler ? C&apos;est ici !
                </h2>
                <p className="mt-2 max-w-3xl text-sm font-semibold leading-relaxed text-slate-600">
                  Le Coach de maths te propose des milliers d&apos;exercices corrigés,
                  du CP à la Terminale. Choisis ta classe, une notion, et
                  entraîne-toi à ton rythme — chaque exercice est corrigé pas à
                  pas. Tes scores s&apos;afficheront ensuite sur cette page.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href="/coach-ia/maths"
                    className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-black text-white shadow-lg transition hover:bg-indigo-500"
                  >
                    🔢 Exercices de maths
                  </Link>
                  <Link
                    href="/parcours"
                    className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-800 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
                  >
                    🛤️ Faire mon bilan
                  </Link>
                </div>
              </div>
            )}

            {aReviser.length > 0 && (
              <div className="mt-6 rounded-[2rem] border border-amber-200 bg-white p-6 shadow-xl">
                <h2 className="text-2xl font-black text-slate-900">
                  📌 À réviser
                </h2>
                <p className="mt-1 text-sm font-semibold text-slate-600">
                  Le Coach a repéré les bases à consolider pour débloquer la suite.
                  Clique pour t&apos;entraîner dessus.
                </p>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {aReviser.map((r) => (
                    <li
                      key={r.microId}
                      className="flex flex-col gap-2 rounded-2xl border border-amber-100 bg-amber-50/60 p-4"
                    >
                      <div>
                        <p className="font-black text-slate-900">{r.label}</p>
                        {r.cause ? (
                          <p className="mt-1 text-sm font-semibold text-amber-800">
                            {r.cause}
                          </p>
                        ) : null}
                        {r.notionLabel ? (
                          <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-400">
                            {r.notionLabel}
                          </p>
                        ) : null}
                      </div>
                      <Link
                        href={`/coach/serie?classe=${encodeURIComponent(
                          r.classe
                        )}&matiere=${encodeURIComponent(
                          r.matiere
                        )}&notion=${encodeURIComponent(
                          r.notionId
                        )}&microId=${encodeURIComponent(
                          r.microId
                        )}&${displayParamForClasse(r.classe)}`}
                        className="inline-flex w-fit items-center gap-2 rounded-2xl bg-amber-500 px-4 py-2 text-sm font-black text-white shadow-lg transition hover:bg-amber-400"
                      >
                        🎯 Réviser maintenant
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}


            {/* ⛔ LA TUILE « MES POINTS AVIS » N'EST PLUS ICI (29/08/2026).
                Frédéric : « enlève avis et mets-le que en bas ». Elle ouvrait
                la rangée de statistiques — première tuile, la seule en dégradé
                plein — devant « Dernier parcours » et les scores. Le compteur
                n'est pas perdu : il est repris dans la bande d'avis en bas de
                page, avec le bouton.
                ⚠️ La grille passe de six colonnes à CINQ : sans ça, les cinq
                tuiles restantes laissaient un trou en bout de rangée. */}
            <div className="mt-6 grid gap-4 md:grid-cols-3 xl:grid-cols-7">
              <div className="rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-emerald-100">
                <p className="text-sm font-black uppercase text-emerald-700">
                  Dernière évaluation
                </p>

                <p className="mt-3 text-3xl font-black">
                  {dernierParcours
                    ? `${dernierParcours.score} / ${dernierParcours.total}`
                    : "—"}
                </p>

                {dernierParcours ? (
                  <p className="mt-2 text-sm font-bold text-slate-500">
                    {formatDate(dernierParcours.created_at)}
                  </p>
                ) : null}
              </div>

              <div className="rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-sky-100">
                <p className="text-sm font-black uppercase text-sky-700">
                  Meilleure évaluation
                </p>

                <p className="mt-3 text-3xl font-black">
                  {meilleurParcours
                    ? `${meilleurParcours.score} / ${meilleurParcours.total}`
                    : "—"}
                </p>

                {meilleurParcours ? (
                  <p className="mt-2 text-sm font-bold text-slate-500">
                    {getPct(meilleurParcours.score, meilleurParcours.total)} %
                    de réussite
                  </p>
                ) : null}
              </div>

              <div className="rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-amber-100">
                <p className="text-sm font-black uppercase text-amber-700">
                  Dernier calcul
                </p>

                <p className="mt-3 text-3xl font-black">
                  {dernierCalculRapide
                    ? `${dernierCalculRapide.score} / ${dernierCalculRapide.total}`
                    : "—"}
                </p>

                {dernierCalculRapide ? (
                  <p className="mt-2 text-sm font-bold text-slate-500">
                    {formatDate(dernierCalculRapide.created_at)}
                  </p>
                ) : null}
              </div>

              <div className="rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-yellow-100">
                <p className="text-sm font-black uppercase text-yellow-700">
                  Meilleur calcul
                </p>

                <p className="mt-3 text-3xl font-black">
                  {meilleurCalculRapide
                    ? `${meilleurCalculRapide.score} / ${meilleurCalculRapide.total}`
                    : "—"}
                </p>

                {meilleurCalculRapide ? (
                  <p className="mt-2 text-sm font-bold text-slate-500">
                    {getPct(
                      meilleurCalculRapide.score,
                      meilleurCalculRapide.total
                    )}{" "}
                    % de réussite
                  </p>
                ) : null}
              </div>

              <div className="rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-orange-100">
                <p className="text-sm font-black uppercase text-orange-700">
                  Dernier défi
                </p>

                <p className="mt-3 text-3xl font-black">
                  {dernierDefiJour
                    ? `${dernierDefiJour.score} / ${dernierDefiJour.total}`
                    : "—"}
                </p>

                {dernierDefiJour ? (
                  <p className="mt-2 text-sm font-bold text-slate-500">
                    {formatDate(dernierDefiJour.created_at)}
                  </p>
                ) : null}
              </div>

              <div className="rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-indigo-100">
                <p className="text-sm font-black uppercase text-indigo-700">
                  Dernier Coach
                </p>
                <p className="mt-3 text-3xl font-black">
                  {dernierTutor ? `${dernierTutor.score_sur_20 ?? "—"}/20` : "—"}
                </p>
                {dernierTutor ? (
                  <p className="mt-2 text-sm font-bold text-slate-500">
                    {titreNotion(dernierTutor.classe, dernierTutor.notion_id)} · {dernierTutor.classe}
                  </p>
                ) : null}
              </div>


              <div className="rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-purple-100">
                <p className="text-sm font-black uppercase text-purple-700">
                  Activités
                </p>

                <p className="mt-3 text-3xl font-black">{totalActivites}</p>

                <p className="mt-2 text-sm font-bold text-slate-500">
                  Évaluations + calcul + défis + Coach
                </p>
              </div>
            </div>



            <div className="mt-6 grid gap-6">
              <div className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-slate-100">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-black">Évaluation annuelle</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Historique de tes évaluations de maths.
                    </p>
                  </div>

                  <Link
                    href="/parcours"
                    className="rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-black text-white shadow-lg hover:bg-emerald-500"
                  >
                    🔢 Faire mon évaluation
                  </Link>
                </div>

                {resultatsParcours.length === 0 ? (
                  <div className="rounded-2xl bg-amber-50 p-4 font-bold text-amber-800">
                    Aucune évaluation enregistrée pour le moment.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                          <th className="px-4 py-3 font-black">Date</th>
                                                    <th className="px-4 py-3 font-black">Classe</th>
                          <th className="px-4 py-3 font-black">Score</th>
                          <th className="px-4 py-3 font-black">Réussite</th>
                        </tr>
                      </thead>

                      <tbody>
                        {resultatsParcours.map((r) => {
                          const pct = getPct(r.score, r.total);

                          return (
                            <tr
                              key={r.id}
                              className="border-b border-slate-100 hover:bg-emerald-50/60"
                            >
                              <td className="px-4 py-3 font-bold text-slate-700">
                                {formatDate(r.created_at)}
                              </td>


                              <td className="px-4 py-3 font-bold">
                                {(r.classe ?? r.niveau ?? "—").toString().toUpperCase()}
                              </td>

                              <td className="px-4 py-3 font-black">
                                {r.score} / {r.total}
                              </td>

                              <td className="px-4 py-3">
                                <span className="rounded-full bg-emerald-100 px-3 py-1 font-black text-emerald-800">
                                  {pct} %
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-slate-100">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-black">Calcul rapide</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Historique des défis de calcul rapide enregistrés.
                    </p>
                  </div>

                  <Link
                    href="/calcul-rapide"
                    className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-lg hover:bg-slate-800"
                  >
                    Refaire un calcul rapide
                  </Link>
                </div>

                {resultatsCalculRapide.length === 0 ? (
                  <div className="rounded-2xl bg-amber-50 p-4 font-bold text-amber-800">
                    Aucun calcul rapide enregistré pour le moment.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                          <th className="px-4 py-3 font-black">Date</th>
                          <th className="px-4 py-3 font-black">Niveau</th>
                          <th className="px-4 py-3 font-black">Session</th>
                          <th className="px-4 py-3 font-black">Score</th>
                          <th className="px-4 py-3 font-black">Réussite</th>
                        </tr>
                      </thead>

                      <tbody>
                        {resultatsCalculRapide.map((r) => {
                          const pct = getPct(r.score, r.total);

                          return (
                            <tr
                              key={r.id}
                              className="border-b border-slate-100 hover:bg-sky-50/70"
                            >
                              <td className="px-4 py-3 font-bold text-slate-700">
                                {formatDate(r.created_at)}
                              </td>

                              <td className="px-4 py-3 font-bold">
                                {r.niveau ?? r.classe ?? "—"}
                              </td>

                              <td className="px-4 py-3 font-bold">
                                {r.titre_session ?? r.theme ?? "Défi"}
                              </td>

                              <td className="px-4 py-3 font-black">
                                {r.score} / {r.total}
                              </td>

                              <td className="px-4 py-3">
                                <span className="rounded-full bg-sky-100 px-3 py-1 font-black text-sky-800">
                                  {pct} %
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-slate-100">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-black">Défis du jour</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Historique des défis enregistrés.
                    </p>
                  </div>

                  <Link
                    href="/defis-du-jour"
                    className="rounded-2xl bg-orange-500 px-5 py-3 text-sm font-black text-white shadow-lg hover:bg-orange-400"
                  >
                    Refaire un défi
                  </Link>
                </div>

                {resultatsDefisJour.length === 0 ? (
                  <div className="rounded-2xl bg-amber-50 p-4 font-bold text-amber-800">
                    Aucun défi du jour enregistré pour le moment.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                          <th className="px-4 py-3 font-black">Date</th>
                          <th className="px-4 py-3 font-black">Défi</th>
                          <th className="px-4 py-3 font-black">Thème</th>
                          <th className="px-4 py-3 font-black">Chemin</th>
                          <th className="px-4 py-3 font-black">Score</th>
                          <th className="px-4 py-3 font-black">Réussite</th>
                        </tr>
                      </thead>

                      <tbody>
                        {resultatsDefisJour.map((r) => {
                          const pct = getPct(r.score, r.total);

                          return (
                            <tr
                              key={r.id}
                              className="border-b border-slate-100 hover:bg-orange-50/70"
                            >
                              <td className="px-4 py-3 font-bold text-slate-700">
                                {formatDate(r.created_at)}
                              </td>

                              <td className="px-4 py-3 font-bold">
                                {r.titre_defi ?? "Défi"}
                              </td>

                              <td className="px-4 py-3 font-bold">
                                {r.theme ?? "—"}
                              </td>

                              <td className="px-4 py-3 font-bold">
                                {r.direction_label ?? r.direction_type ?? "—"}
                              </td>

                              <td className="px-4 py-3 font-black">
                                {r.score} / {r.total}
                              </td>

                              <td className="px-4 py-3">
                                <span className="rounded-full bg-orange-100 px-3 py-1 font-black text-orange-800">
                                  {pct} %
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

              <div className="mt-6 rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-slate-100">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-black">Coach de maths — séries d&apos;exercices</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Historique de tes séries d&apos;exercices.
                    </p>
                  </div>
                  <Link
                    href="/coach-ia/maths"
                    className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-black text-white shadow-lg hover:bg-indigo-500"
                  >
                    Reprendre l&apos;entraînement
                  </Link>
                </div>

                {resultatsTutor.length === 0 ? (
                  <div className="rounded-2xl bg-amber-50 p-4 font-bold text-amber-800">
                    Aucune séance Coach enregistrée pour le moment.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                          <th className="px-4 py-3 font-black">Date</th>
                          <th className="px-4 py-3 font-black">Classe</th>
                          <th className="px-4 py-3 font-black">Notion</th>
                          <th className="px-4 py-3 font-black">Mode</th>
                          <th className="px-4 py-3 font-black">Score</th>
                          <th className="px-4 py-3 font-black">Réussites</th>
                        </tr>
                      </thead>
                      <tbody>
                        {resultatsTutor.map((r) => (
                          <tr key={r.id} className="border-b border-slate-100 hover:bg-indigo-50/60">
                            <td className="px-4 py-3 font-bold text-slate-700">
                              {formatDate(r.created_at)}
                            </td>
                            <td className="px-4 py-3 font-bold">{r.classe}</td>
                            <td className="px-4 py-3 font-bold">{titreNotion(r.classe, r.notion_id)}</td>
                            <td className="px-4 py-3 font-bold capitalize">{r.mode ?? "—"}</td>
                            <td className="px-4 py-3 font-black">
                              {r.score_sur_20 ?? "—"}/20
                            </td>
                            <td className="px-4 py-3">
                              <span className={[
                                "rounded-full px-3 py-1 font-black",
                                (r.score_sur_20 ?? 0) >= 14
                                  ? "bg-emerald-100 text-emerald-800"
                                  : (r.score_sur_20 ?? 0) >= 10
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-red-100 text-red-800",
                              ].join(" ")}>
                                {r.bonnes_reponses}/{r.nb_tentatives}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>


            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/accueil"
                className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-800 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50"
              >
                Retour accueil
              </Link>

              <Link
                href="/parcours"
                className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow-lg hover:bg-emerald-500"
              >
                Évaluation annuelle
              </Link>

              <Link
                href="/calcul-rapide"
                className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-lg hover:bg-slate-800"
              >
                Calcul rapide
              </Link>

              <Link
                href="/defis-du-jour"
                className="rounded-2xl bg-orange-500 px-5 py-3 text-sm font-black text-white shadow-lg hover:bg-orange-400"
              >
                Défi du jour
              </Link>

              <Link
                href="/coach-ia/maths"
                className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-black text-white shadow-lg hover:bg-indigo-500"
              >
                Coach de maths
              </Link>

            </div>

          </>
        )}

        {/* ═══ TOUT L'AVIS, ET RIEN QU'EN BAS (29/08/2026) ══════════════════
            Frédéric : « donner mon avis est important mais peut-être pas en
            haut », puis « enlève avis et mets-le que en bas ».

            Trois morceaux vivaient en haut de page et se disputaient
            l'attention avec ce que l'élève vient faire :
              — le bouton plein « Donner mon avis », posé juste sous « Faire
                des exercices », dans le bloc d'accueil ;
              — la tuile « Mes points avis », première de la rangée de
                statistiques, la seule en dégradé, devant « Dernier parcours » ;
              — le bloc des réponses de l'équipe, ouvert avant les résultats.

            ⭐ RIEN N'EST SUPPRIMÉ, tout est réuni ici, après les outils — le
            coach, le parcours, le calcul rapide. C'est-à-dire au
            moment où l'élève a effectivement quelque chose à dire.

            ⚠️ ET C'EST HORS DU TERNAIRE `loading`, volontairement : une
            réponse de l'équipe doit s'afficher même pendant le chargement des
            résultats, ou si leur chargement échoue. */}
        {avisRepondus.length > 0 && (
          <div className="mt-8 rounded-[2rem] border border-emerald-200 bg-white p-6 shadow-xl">
            <h2 className="text-xl font-black text-slate-900">
              💬 L&apos;équipe EleveAI a répondu à mes avis
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              Tes avis, bugs et idées envoyés depuis « Donner mon avis », et la
              réponse de l&apos;équipe EleveAI.
            </p>
            <ul className="mt-4 space-y-3">
              {avisRepondus.map((a) => (
                <li
                  key={a.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="text-xs font-bold text-slate-400">
                    {TYPE_AVIS_LABEL[a.type ?? ""] ?? "Retour"}
                    {a.note ? ` · ${"★".repeat(Math.round(a.note))}` : ""} ·{" "}
                    {formatDate(a.created_at)}
                  </p>
                  {a.message ? (
                    <p className="mt-1 whitespace-pre-wrap text-sm font-medium text-slate-800">
                      {a.message}
                    </p>
                  ) : null}
                  <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                    <p className="text-xs font-black uppercase tracking-wide text-emerald-700">
                      👩‍🏫 Réponse de l&apos;équipe EleveAI
                      {a.reponse_at ? ` · ${formatDate(a.reponse_at)}` : ""}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-sm font-semibold text-emerald-900">
                      {a.reponse}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 rounded-[2rem] border border-emerald-200 bg-emerald-50/60 p-5 shadow-sm">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/votre-avis"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow-lg transition hover:bg-emerald-500"
            >
              🛠️ Donner mon avis sur EleveAI
            </Link>
            <p className="text-sm font-semibold text-slate-600">
              Un bug, une idée, une note : chaque retour améliore la plateforme.
            </p>
            {/* Le compteur reprend ce que portait la tuile retirée de la
                rangée de statistiques — l'incitation aux points reste visible,
                elle change juste de place. */}
            <p className="ml-auto rounded-2xl bg-white px-4 py-2 text-sm font-black text-fuchsia-700 shadow-sm ring-1 ring-fuchsia-100">
              🏅 {pointsAvis} point{pointsAvis > 1 ? "s" : ""} avis
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
