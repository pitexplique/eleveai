"use client";

// « COMPTE RENDU » (16/12/2026) — UNE page A4 par élève, à imprimer, à garder en
// PDF ou à copier dans un message. Demandé par une AED : c'est ce compte rendu
// qui lui fait gagner du temps. Mêmes chiffres que le bulletin (même route,
// sans IA) et mêmes appréciations (lib/prof/appreciations.ts).
// ⛔ Rien n'est envoyé d'ici : la personne copie ou imprime elle-même.

import { useEffect, useState } from "react";
import { useEleve } from "@/context/EleveContext";
import { OngletsClasse, ChoisirUneClasse, ConnecteToiProf, ErreurProf, useCodeClasse } from "@/components/prof/OutilsClasse";
import { libelleNiveau } from "@/lib/niveaux-classe";
import { PERIODES, copier, garderAppreciation, lireGardees, uneLigne, virgule } from "@/lib/prof/appreciations";
import type { LigneBulletin } from "@/lib/server/bulletinClasse";

type Donnees = {
  classe: { nom_classe: string; niveau: string; code_etablissement: string };
  periode: string;
  eleves: LigneBulletin[];
};

const TOUS = "";
// Au-delà, la page ne tient plus sur une feuille.
const MAX_MICROS = 10;

const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const nomDe = (e: LigneBulletin) => (e.nom && !/^Élève \d+$/.test(e.nom) ? e.nom : e.pseudo || e.nom || e.code_utilisateur);
const classeDe = (e: LigneBulletin) => (e.classeEleve && e.classeEleve !== "multi" ? libelleNiveau(e.classeEleve) : "");

function enTexte(e: LigneBulletin, periode: string, appreciation: string) {
  const classe = classeDe(e);
  return [
    `Compte rendu de maths : ${nomDe(e)}${classe ? ` (${classe})` : ""}`,
    `Période : ${periode}`,
    e.seances
      ? `Travail : ${pluriel(e.seances, "séance")} sur ${pluriel(e.jours, "jour")}${e.moyenne === null ? "" : `, moyenne ${virgule(e.moyenne)}/20`}`
      : "Travail : pas encore de séance",
    e.compris.length ? `Acquis : ${e.compris.join(", ")}` : "",
    e.aRevoir.length ? `À revoir : ${e.aRevoir.join(", ")}` : "",
    uneLigne(appreciation) ? `Appréciation : ${uneLigne(appreciation)}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function ListeMicros({ titre, micros, vide, couleur }: { titre: string; micros: string[]; vide: string; couleur: string }) {
  const reste = micros.length - MAX_MICROS;
  return (
    <section className={`rounded-xl p-4 ring-1 ${couleur}`}>
      <h3 className="font-black">{titre}</h3>
      {micros.length === 0 ? (
        <p className="mt-1 text-sm text-slate-600">{vide}</p>
      ) : (
        <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-800">
          {micros.slice(0, MAX_MICROS).map((m, i) => (
            <li key={i}>{m}</li>
          ))}
          {reste > 0 && <li className="list-none font-semibold text-slate-600">et {pluriel(reste, "autre")}</li>}
        </ul>
      )}
    </section>
  );
}

export default function CompteRenduClient() {
  const { eleve: user, pret } = useEleve();
  const codeUrl = useCodeClasse();
  const token = user?.token ?? null;
  const [periode, setPeriode] = useState("30j");
  const [choisi, setChoisi] = useState(TOUS);
  const [donnees, setDonnees] = useState<Donnees | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [textes, setTextes] = useState<Record<string, string>>({});
  const [copie, setCopie] = useState<string | null>(null);
  const [echecCopie, setEchecCopie] = useState(false);

  useEffect(() => {
    setChoisi((new URLSearchParams(window.location.search).get("eleve") ?? "").trim().toUpperCase());
  }, []);

  useEffect(() => {
    if (!token || !codeUrl) return;
    let annule = false;
    setDonnees(null);
    const decalage = -new Date().getTimezoneOffset();
    fetch(`/api/prof/classes/bulletin?code=${encodeURIComponent(codeUrl)}&periode=${periode}&decalage=${decalage}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (annule) return;
        if (!d?.ok) return setErreur(d?.error ?? "Impossible de charger le compte rendu.");
        const gardees = lireGardees(d.classe.code_etablissement);
        setTextes(
          Object.fromEntries(
            d.eleves.map((e: LigneBulletin) => [e.code_utilisateur, gardees[e.code_utilisateur] ?? e.appreciation])
          )
        );
        setDonnees(d);
      })
      .catch(() => {
        if (!annule) setErreur("Impossible de charger le compte rendu.");
      });
    return () => {
      annule = true;
    };
  }, [token, codeUrl, periode]);

  if (!pret) return <p className="p-8 text-slate-500">Chargement…</p>;
  if (!user) return <ConnecteToiProf texte="Connecte-toi pour voir le compte rendu de tes élèves." />;
  if (codeUrl === "") return <ChoisirUneClasse page="compte-rendu" token={token} />;
  if (erreur) return <ErreurProf message={erreur} />;

  const tous = donnees?.eleves ?? [];
  // Un code d'élève inconnu dans l'adresse : on montre tout le monde.
  const choix = tous.some((e) => e.code_utilisateur === choisi) ? choisi : TOUS;
  const montres = choix ? tous.filter((e) => e.code_utilisateur === choix) : tous;
  const libellePeriode = PERIODES.find((p) => p.id === periode)?.label ?? "";
  const aujourdhui = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  const modifier = (e: LigneBulletin, texte: string) => {
    setTextes((t) => ({ ...t, [e.code_utilisateur]: texte }));
    if (donnees) garderAppreciation(donnees.classe.code_etablissement, e.code_utilisateur, texte, e.appreciation);
  };
  const copierEleve = async (e: LigneBulletin) => {
    const ok = await copier(enTexte(e, libellePeriode, textes[e.code_utilisateur] ?? ""));
    setEchecCopie(!ok);
    if (!ok) return;
    setCopie(e.code_utilisateur);
    setTimeout(() => setCopie((c) => (c === e.code_utilisateur ? null : c)), 1500);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 print:min-h-0 print:bg-white">
      <style>{`@media print { @page { size: A4 portrait; margin: 14mm; } header, footer, nav { display: none !important; } }`}</style>
      <div className="mx-auto max-w-3xl px-4 py-8 print:max-w-none print:p-0">
        <div className="print:hidden">
          <OngletsClasse code={codeUrl ?? ""} actif="compte-rendu" />
          <h1 className="text-3xl font-black">Compte rendu par élève</h1>
          <p className="mt-1 text-sm text-slate-600">
            Une page par élève, calculée sans IA à partir de son travail sur le coach. Relis l&apos;appréciation, puis imprime ou copie.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <select
              aria-label="Élève"
              value={choix}
              onChange={(ev) => setChoisi(ev.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
            >
              <option value={TOUS}>Tous les élèves</option>
              {tous.map((e) => (
                <option key={e.code_utilisateur} value={e.code_utilisateur}>
                  {nomDe(e)}
                  {classeDe(e) ? ` · ${classeDe(e)}` : ""}
                </option>
              ))}
            </select>
            <select
              aria-label="Période"
              value={periode}
              onChange={(ev) => setPeriode(ev.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
            >
              {PERIODES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <button
              onClick={() => window.print()}
              disabled={!montres.length}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-700 disabled:opacity-50"
            >
              🖨️ Imprimer / PDF
            </button>
          </div>
          {echecCopie && (
            <p role="alert" className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900 ring-1 ring-amber-200">
              ⚠️ La copie n&apos;a pas marché dans ce navigateur. Sélectionne le texte à la souris, puis Ctrl + C.
            </p>
          )}
        </div>

        {!donnees && <p className="mt-8 text-slate-500 print:hidden">Chargement…</p>}

        {montres.map((e) => (
          <article
            key={e.code_utilisateur}
            className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 print:mt-0 print:break-after-page print:rounded-none print:p-0 print:shadow-none print:ring-0 print:last:break-after-auto"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">Compte rendu de maths</p>
                <h2 className="text-2xl font-black">{nomDe(e)}</h2>
                <p className="text-sm text-slate-600">
                  {[classeDe(e), donnees?.classe.nom_classe, libellePeriode, aujourdhui].filter(Boolean).join(" · ")}
                </p>
              </div>
              <button
                onClick={() => copierEleve(e)}
                className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-800 hover:bg-indigo-100 print:hidden"
              >
                {copie === e.code_utilisateur ? "✅ Copié" : "📋 Copier le texte"}
              </button>
            </div>

            <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[
                { t: "Moyenne au coach", v: e.moyenne === null ? "—" : `${virgule(e.moyenne)}/20` },
                { t: "Séances", v: String(e.seances) },
                { t: "Jours de travail", v: String(e.jours) },
              ].map((x) => (
                <div key={x.t} className="flex flex-col-reverse rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                  <dt className="text-xs font-semibold text-slate-600">{x.t}</dt>
                  <dd className="text-2xl font-black">{x.v}</dd>
                </div>
              ))}
            </dl>
            {e.seances > 0 && (
              <p className="mt-2 text-sm text-slate-600">
                Quand : {e.creneaux.matin} le matin, {e.creneaux.apresMidi} l&apos;après-midi, {e.creneaux.soir} le soir,{" "}
                {e.creneaux.weekend} le week-end.
              </p>
            )}

            <div className="mt-4 grid gap-3 sm:grid-cols-2 print:grid-cols-2">
              <ListeMicros titre="✓ Acquis" micros={e.compris} vide="Rien de sûr pour l'instant." couleur="bg-emerald-50 text-emerald-900 ring-emerald-200" />
              <ListeMicros titre="↻ À revoir" micros={e.aRevoir} vide="Rien à signaler." couleur="bg-amber-50 text-amber-900 ring-amber-200" />
            </div>

            <h3 className="mt-4 font-black">Appréciation</h3>
            <textarea
              aria-label={`Appréciation de ${nomDe(e)}`}
              value={textes[e.code_utilisateur] ?? ""}
              onChange={(ev) => modifier(e, ev.target.value)}
              rows={4}
              className="mt-1 w-full rounded-md border border-slate-200 p-2 text-sm print:hidden"
            />
            <p className="mt-1 hidden text-sm print:block">{textes[e.code_utilisateur]}</p>

            <p className="mt-4 border-t border-slate-200 pt-2 text-xs text-slate-500">
              Acquis : 80 % de bonnes réponses ou plus, sur 3 réponses au moins. À revoir : moins de 50 %. Seul le travail fait
              avec le code de l&apos;élève compte. EleveAI, www.eleveai.fr
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
