"use client";

// « BULLETIN DE LA CLASSE » (17/11/2026) — SANS IA. Une ligne par élève :
// moyenne du coach, séances, jours actifs, QUAND il travaille (matin,
// après-midi, soir, week-end), micros acquises / à revoir, et une appréciation
// à la 3e personne que le prof modifie, puis COPIE dans Pronote (une par une ou
// toute la colonne) ou IMPRIME (PDF). Données : /api/prof/classes/bulletin.
// Les modifications restent dans CE navigateur seulement (rien n'est envoyé) :
// 06/12/2026, elles sont GARDÉES (localStorage, par classe et par élève).
// Copie : une appréciation = une ligne (retours à la ligne retirés), sinon le
// collage dans Pronote décale tout ; « ✅ Copié » ou un message si ça échoue.
// Matin / soir : à l'heure du navigateur du prof (avant : La Réunion pour tous).

import Link from "next/link";
import { useEffect, useState } from "react";
import { useEleve } from "@/context/EleveContext";
import { OngletsClasse, ChoisirUneClasse, ConnecteToiProf, ErreurProf, useCodeClasse } from "@/components/prof/OutilsClasse";

type Creneaux = { matin: number; apresMidi: number; soir: number; weekend: number };
type Ligne = {
  code_utilisateur: string;
  nom: string | null;
  pseudo: string | null;
  moyenne: number | null;
  seances: number;
  questions: number;
  videos: number;
  jours: number;
  creneaux: Creneaux;
  compris: string[];
  aRevoir: string[];
  appreciation: string;
};
type Donnees = {
  classe: { nom_classe: string; niveau: string; code_etablissement: string };
  periode: string;
  joursActivite: number;
  eleves: Ligne[];
};

const PERIODES = [
  { id: "30j", label: "30 derniers jours" },
  { id: "trim", label: "Trimestre (90 jours)" },
  { id: "debut", label: "Depuis le début" },
];

const virgule = (n: number) => n.toString().replace(".", ",");

// Une appréciation tient sur une ligne : un retour à la ligne décalerait le collage.
const uneLigne = (t: string) => t.replace(/\s+/g, " ").trim();

const cleStockage = (code: string) => `eleveai_bulletin_appreciations_${code}`;
function lireGardees(code: string): Record<string, string> {
  try {
    const v = JSON.parse(localStorage.getItem(cleStockage(code)) ?? "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}
function garder(code: string, gardees: Record<string, string>) {
  try {
    localStorage.setItem(cleStockage(code), JSON.stringify(gardees));
  } catch {
    /* stockage plein ou interdit : la page marche quand même */
  }
}

function couleurNote(m: number | null) {
  if (m === null) return "text-slate-400";
  if (m >= 14) return "text-emerald-700";
  if (m >= 10) return "text-amber-700";
  return "text-red-700";
}

async function copier(texte: string) {
  try {
    await navigator.clipboard.writeText(texte);
    return true;
  } catch {
    return false;
  }
}

export default function BulletinClient() {
  const { eleve: user, pret } = useEleve();
  const codeUrl = useCodeClasse();
  const token = user?.token ?? null;
  const [periode, setPeriode] = useState("trim");
  const [donnees, setDonnees] = useState<Donnees | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [textes, setTextes] = useState<Record<string, string>>({});
  const [copie, setCopie] = useState<string | null>(null);
  const [echecCopie, setEchecCopie] = useState(false);
  const [proposes, setProposes] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!token) return;
    const code = new URLSearchParams(window.location.search).get("code") ?? "";
    setDonnees(null);
    const decalage = -new Date().getTimezoneOffset();
    fetch(`/api/prof/classes/bulletin?code=${encodeURIComponent(code)}&periode=${periode}&decalage=${decalage}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (!d?.ok) return setErreur(d?.error ?? "Impossible de charger le bulletin.");
        setDonnees(d);
        const gardees = lireGardees(d.classe.code_etablissement);
        setProposes(Object.fromEntries(d.eleves.map((e: Ligne) => [e.code_utilisateur, e.appreciation])));
        setTextes(
          Object.fromEntries(d.eleves.map((e: Ligne) => [e.code_utilisateur, gardees[e.code_utilisateur] ?? e.appreciation]))
        );
      })
      .catch(() => setErreur("Impossible de charger le bulletin."));
  }, [token, periode]);

  const signaler = (cle: string) => {
    setEchecCopie(false);
    setCopie(cle);
    setTimeout(() => setCopie((c) => (c === cle ? null : c)), 1500);
  };

  if (!pret) return <p className="p-8 text-slate-500">Chargement…</p>;

  if (!user) return <ConnecteToiProf texte="Connecte-toi pour voir le bulletin de ta classe." />;
  if (codeUrl === "") return <ChoisirUneClasse page="bulletin" token={token} />;
  if (erreur) return <ErreurProf message={erreur} />;

  const nomDe = (e: Ligne) => e.nom || e.pseudo || e.code_utilisateur;
  const eleves = donnees?.eleves ?? [];

  const copierOuPrevenir = async (texte: string, cle: string) => {
    if (await copier(texte)) signaler(cle);
    else setEchecCopie(true);
  };
  const copierColonne = () =>
    copierOuPrevenir(eleves.map((e) => uneLigne(textes[e.code_utilisateur] ?? "")).join("\n"), "colonne");

  // Le prof modifie une appréciation : gardée dans ce navigateur, sauf si
  // elle redevient le texte proposé.
  const modifier = (codeEleve: string, texte: string) => {
    setTextes((t) => ({ ...t, [codeEleve]: texte }));
    if (!donnees) return;
    const code = donnees.classe.code_etablissement;
    const gardees = lireGardees(code);
    if (texte === proposes[codeEleve]) delete gardees[codeEleve];
    else gardees[codeEleve] = texte;
    garder(code, gardees);
  };
  const copierTableau = async () => {
    const entete = ["Élève", "Code", "Moyenne coach /20", "Séances", "Jours actifs", "Matin", "Après-midi", "Soir", "Week-end", "Acquis", "À revoir", "Appréciation"];
    const lignes = eleves.map((e) =>
      [
        nomDe(e),
        e.code_utilisateur,
        e.moyenne === null ? "" : virgule(e.moyenne),
        e.seances,
        e.jours,
        e.creneaux.matin,
        e.creneaux.apresMidi,
        e.creneaux.soir,
        e.creneaux.weekend,
        e.compris.join(", "),
        e.aRevoir.join(", "),
        uneLigne(textes[e.code_utilisateur] ?? ""),
      ].join("\t")
    );
    await copierOuPrevenir([entete.join("\t"), ...lignes].join("\n"), "tableau");
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 print:bg-white">
      <style>{`@media print { @page { size: A4 landscape; margin: 10mm; } header, footer, nav { display: none !important; } }`}</style>
      <div className="mx-auto max-w-7xl px-4 py-8 print:max-w-none print:p-0">
        <OngletsClasse code={codeUrl ?? ""} actif="bulletin" />
        <h1 className="text-3xl font-black print:text-xl">
          {donnees ? `${donnees.classe.nom_classe} — bulletin de la classe` : "Bulletin de la classe"}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Notes et appréciations calculées sans IA, à partir du travail sur le coach
          {donnees ? ` · ${PERIODES.find((p) => p.id === donnees.periode)?.label.toLowerCase()}` : ""} ·
          imprimé le {new Date().toLocaleDateString("fr-FR")}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 print:hidden">
          <select
            value={periode}
            onChange={(e) => setPeriode(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
          >
            {PERIODES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <button onClick={copierColonne} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700">
            {copie === "colonne" ? "✅ Copié" : "📋 Copier toutes les appréciations"}
          </button>
          <button onClick={copierTableau} className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100">
            {copie === "tableau" ? "✅ Copié" : "📊 Copier le tableau (Excel)"}
          </button>
          <button onClick={() => window.print()} className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100">
            🖨️ Imprimer / PDF
          </button>
          <Link
            href={`/prof/classes/podium?code=${encodeURIComponent(donnees?.classe.code_etablissement ?? "")}`}
            className="rounded-lg bg-amber-300 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-amber-200"
          >
            🏆 Podium à projeter
          </Link>
        </div>
        {echecCopie && (
          <p role="alert" className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900 ring-1 ring-amber-200 print:hidden">
            ⚠️ La copie n&apos;a pas marché dans ce navigateur. Sélectionnez le texte à la souris, puis Ctrl + C.
          </p>
        )}

        {!donnees ? (
          <p className="mt-8 text-slate-500">Chargement…</p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200 print:overflow-visible print:ring-0">
            <table className="w-full border-collapse text-sm print:text-[9pt]">
              <thead>
                <tr className="bg-slate-100 text-left text-xs uppercase tracking-wide text-slate-600">
                  <th className="p-2">Élève</th>
                  <th className="p-2 text-center">Moyenne coach</th>
                  <th className="p-2 text-center">Séances</th>
                  <th className="p-2 text-center" title="Jours où l'élève a travaillé">Jours</th>
                  <th className="p-2 text-center" title="Séances du coach selon l'heure de cet ordinateur">Matin · Après-midi · Soir · Week-end</th>
                  <th className="p-2">Acquis / à revoir</th>
                  <th className="p-2">Appréciation</th>
                </tr>
              </thead>
              <tbody>
                {eleves.map((e) => {
                  const c = e.creneaux;
                  return (
                    <tr key={e.code_utilisateur} className="border-t border-slate-100 align-top print:break-inside-avoid">
                      <td className="p-2 font-semibold">
                        {nomDe(e)}
                        <div className="font-mono text-xs font-normal text-slate-500">{e.code_utilisateur}</div>
                      </td>
                      <td className={`p-2 text-center text-base font-black ${couleurNote(e.moyenne)}`}>
                        {e.moyenne === null ? "—" : `${virgule(e.moyenne)}/20`}
                      </td>
                      <td className="p-2 text-center">{e.seances}</td>
                      <td className="p-2 text-center">{e.jours}</td>
                      <td className="p-2 text-center whitespace-nowrap">
                        {e.seances ? (
                          <>
                            ☀️ {c.matin} · 🌤️ {c.apresMidi} · 🌙 {c.soir} · 🏠 {c.weekend}
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="p-2 text-xs">
                        {e.compris.length > 0 && <div className="text-emerald-800">✓ {e.compris.join(", ")}</div>}
                        {e.aRevoir.length > 0 && <div className="text-red-800">↻ {e.aRevoir.join(", ")}</div>}
                        {!e.compris.length && !e.aRevoir.length && <span className="text-slate-400">—</span>}
                      </td>
                      <td className="p-2 min-w-[18rem]">
                        <textarea
                          value={textes[e.code_utilisateur] ?? ""}
                          onChange={(ev) => modifier(e.code_utilisateur, ev.target.value)}
                          rows={4}
                          className="w-full rounded-md border border-slate-200 p-2 text-sm print:hidden"
                        />
                        <div className="hidden print:block">{textes[e.code_utilisateur]}</div>
                        <div className="mt-1 flex items-center justify-between text-xs text-slate-500 print:hidden">
                          <span>
                            {(textes[e.code_utilisateur] ?? "").length} caractères
                            {textes[e.code_utilisateur] !== proposes[e.code_utilisateur] && (
                              <>
                                {" · "}
                                <span className="font-semibold text-emerald-700">modifiée, gardée</span>
                                {" · "}
                                <button
                                  onClick={() => modifier(e.code_utilisateur, proposes[e.code_utilisateur] ?? "")}
                                  className="underline hover:text-slate-800"
                                >
                                  ↺ texte proposé
                                </button>
                              </>
                            )}
                          </span>
                          <button
                            onClick={() => copierOuPrevenir(uneLigne(textes[e.code_utilisateur] ?? ""), e.code_utilisateur)}
                            className="rounded-md bg-indigo-50 px-2 py-1 font-bold text-indigo-800 hover:bg-indigo-100"
                          >
                            {copie === e.code_utilisateur ? "✅ Copié" : "📋 Copier"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-4 text-xs text-slate-500">
          Moyenne = bonnes réponses ÷ questions × 20, sur les séances du coach et des fiches d’exercices (une séance pèse son nombre de questions ; ne comptent pas : les séances « entraînement » choisies par l’élève, ni celles faites dans une autre classe que la sienne, comme un 6e qui essaie la 4e). Acquis : 80 % de justes ou plus, sur 3 réponses au
          moins ; à revoir : moins de 50 %. Matin 6 h-12 h, après-midi 12 h-18 h, soir après 18 h, à l&apos;heure de cet ordinateur.
          Seuls les élèves connectés avec leur code laissent une trace. Les appréciations modifiées sont gardées
          sur cet ordinateur (dans ce navigateur) ; copiez-les dans Pronote pour les avoir ailleurs.
        </p>
      </div>
    </main>
  );
}
