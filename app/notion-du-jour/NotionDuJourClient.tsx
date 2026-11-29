"use client";

// La page « Une notion par jour avec Ti Margo » — voir page.tsx et lib/notion-du-jour.ts.
// ⭐ La date est lue SUR L'APPAREIL, après le montage (comme le calendrier /noel) :
//    sinon le serveur et le navigateur ne seraient pas d'accord sur la notion du jour.
// ⭐ Les trois pas se cochent quand l'élève les ouvre ; rien n'est verrouillé :
//    l'ordre est conseillé, pas imposé.
// ⛔ Pas de série de jours qui se « casse », pas de classement, pas de minuteur :
//    on reprend le rythme court de Yangcong, pas la pression.

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import LienVideoModal from "@/components/LienVideoModal";
import type { NotionDuJour } from "@/lib/notion-du-jour";
import { cleDuJour, indexDuJour, joursDeLaSemaine } from "@/lib/notion-du-jour-regle";

type Pas = "video" | "coach" | "defi";
type Journee = Record<string, Partial<Record<Pas, true>>>; // microId → pas faits
type Carnet = { classe?: string; jours: Record<string, Journee> }; // "2026-11-28" → …

// ⚠️ Le tableau de bord de l'élève lit aussi ce carnet (CarteNotionDuJour).
const CLE = "notion-du-jour:v1";
// La rotation (une micro par jour depuis la rentrée 2026) : lib/notion-du-jour-regle.ts,
// la même que le tableau de bord de l'élève et le bilan des parents.

function lireCarnet(): Carnet {
  try {
    const c = JSON.parse(localStorage.getItem(CLE) ?? "null");
    if (c && typeof c === "object" && c.jours && typeof c.jours === "object") return c as Carnet;
  } catch {}
  return { jours: {} };
}

function ecrireCarnet(c: Carnet) {
  // On ne garde que les 35 derniers jours : la semaine affichée et un peu de marge.
  const limite = cleDuJour(new Date(Date.now() - 35 * 86_400_000));
  const jours = Object.fromEntries(Object.entries(c.jours).filter(([j]) => j >= limite));
  try {
    localStorage.setItem(CLE, JSON.stringify({ ...c, jours }));
  } catch {}
}

// « samedi 28 novembre » → « Samedi 28 novembre » (pas « Novembre »).
const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const journeeComplete = (j: Journee | undefined) =>
  Boolean(j && Object.values(j).some((p) => p.video && p.coach && p.defi));

export default function NotionDuJourClient({
  classe,
  classes,
  notions,
  projeter = false,
}: {
  classe: string | null;
  classes: { id: string; label: string }[];
  notions: NotionDuJour[];
  /** Le mode du prof au tableau (29/11) : en grand, sans carnet ni tampon. */
  projeter?: boolean;
}) {
  const router = useRouter();
  const [aujourdhui, setAujourdhui] = useState<Date | null>(null);
  const [carnet, setCarnet] = useState<Carnet>({ jours: {} });
  const [decalage, setDecalage] = useState(0);

  useEffect(() => {
    const c = lireCarnet();
    setCarnet(c);
    setAujourdhui(new Date());
    // Sans classe dans l'adresse : on reprend la dernière choisie sur cet appareil.
    if (!classe && c.classe && classes.some((x) => x.id === c.classe)) {
      router.replace(`/notion-du-jour?classe=${c.classe}`);
    }
  }, [classe, classes, router]);

  useEffect(() => {
    if (!classe) return;
    setDecalage(0);
    // Au tableau, la classe projetée n'est pas celle de l'appareil du prof.
    if (projeter) return;
    setCarnet((c) => {
      if (c.classe === classe) return c;
      const n = { ...c, classe };
      ecrireCarnet(n);
      return n;
    });
  }, [classe, projeter]);

  const jour = aujourdhui ? cleDuJour(aujourdhui) : null;
  const notion = useMemo(() => {
    if (!aujourdhui || notions.length === 0) return null;
    return notions[indexDuJour(aujourdhui, notions.length, decalage)];
  }, [aujourdhui, notions, decalage]);

  const faits = (jour && notion && carnet.jours[jour]?.[notion.microId]) || {};
  const nbFaits = (["video", "coach", "defi"] as Pas[]).filter((p) => faits[p]).length;

  function cocher(pas: Pas) {
    if (!jour || !notion || projeter) return;
    setCarnet((c) => {
      const journee = { ...(c.jours[jour] ?? {}) };
      journee[notion.microId] = { ...(journee[notion.microId] ?? {}), [pas]: true };
      const n = { ...c, jours: { ...c.jours, [jour]: journee } };
      ecrireCarnet(n);
      return n;
    });
  }

  // La semaine en cours, du lundi au dimanche.
  const semaine = useMemo(() => (aujourdhui ? joursDeLaSemaine(aujourdhui) : []), [aujourdhui]);

  const dessinAnime = Boolean(notion?.dessinAnime);
  const libelleClasse = classes.find((c) => c.id === classe)?.label;

  if (projeter && classe) {
    return (
      <VueProjetee
        libelleClasse={libelleClasse ?? classe}
        notion={notion}
        aujourdhui={aujourdhui}
        sansNotion={notions.length === 0}
        decalage={decalage}
        setDecalage={setDecalage}
      />
    );
  }

  return (
    <main className="min-h-screen bg-amber-50 text-slate-900">
      <div className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
        <header className="flex items-center gap-4">
          <Image
            src="/cahier-vacances/ti-margo.png"
            alt="Ti Margo, le margouillat"
            width={72}
            height={90}
            className="h-auto w-14 shrink-0 sm:w-[72px]"
            priority
          />
          <div className="min-w-0">
            <h1 className="text-2xl font-black leading-tight sm:text-4xl">Une notion par jour</h1>
            <p className="mt-1 text-base text-slate-700 sm:text-lg">
              Une vidéo, quelques questions, un défi. Environ 10 minutes.
            </p>
          </div>
        </header>

        <nav aria-label="Ma classe" className="mt-6">
          <p className="text-sm font-bold text-slate-600">Ma classe</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {classes.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/notion-du-jour?classe=${c.id}`}
                  aria-current={c.id === classe ? "page" : undefined}
                  className={`inline-flex h-10 min-w-[3.25rem] items-center justify-center rounded-full border-2 px-3 text-sm font-black transition ${
                    c.id === classe
                      ? "border-emerald-700 bg-emerald-700 text-white"
                      : "border-slate-300 bg-white text-slate-800 hover:border-emerald-600"
                  }`}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {!classe && (
          <p className="mt-8 rounded-2xl bg-white p-5 text-lg shadow-sm">
            Choisis ta classe : Ti Margo te prépare ta notion du jour.
          </p>
        )}

        {classe && notions.length === 0 && (
          <p className="mt-8 rounded-2xl bg-white p-5 text-lg shadow-sm">
            Pas encore de notion du jour en {libelleClasse} : les vidéos arrivent bientôt.
          </p>
        )}

        {classe && notions.length > 0 && !notion && (
          <div className="mt-8 h-72 animate-pulse rounded-3xl bg-white/70" aria-hidden="true" />
        )}

        {notion && aujourdhui && (
          <section aria-labelledby="titre-notion" className="mt-8 overflow-hidden rounded-3xl bg-white shadow-md">
            {notion.vignette && (
              // eslint-disable-next-line @next/next/no-img-element -- vignette R2, déjà petite (~11 Ko)
              <img
                src={notion.vignette}
                alt=""
                className="mx-auto mt-0 aspect-video w-full bg-slate-100 object-cover sm:mt-7 sm:max-w-md sm:rounded-2xl"
              />
            )}
            <div className="p-5 sm:p-7">
              <p className="text-sm font-bold text-slate-500">
                {majuscule(aujourdhui.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }))}
                {decalage !== 0 && " · une autre notion"}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {notion.theme && (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-900">
                    {notion.theme}
                  </span>
                )}
                {dessinAnime && (
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-bold text-orange-900">
                    Dessin animé
                  </span>
                )}
              </div>
              <h2 id="titre-notion" className="mt-3 text-2xl font-black leading-snug sm:text-3xl">
                {notion.accroche}
              </h2>

              <ol className="mt-6 space-y-3">
                <EtapePas
                  numero={1}
                  emoji="🎬"
                  titre="Je regarde"
                  texte={dessinAnime ? "Le dessin animé, quelques minutes." : "La vidéo, quelques minutes."}
                  fait={Boolean(faits.video)}
                >
                  <span onClickCapture={() => cocher("video")}>
                    <LienVideoModal
                      url={`/video/${notion.paysage}`}
                      titre={notion.accroche}
                      libelleRetour="Retour à ma notion du jour"
                      className={BOUTON}
                    >
                      Regarder
                    </LienVideoModal>
                  </span>
                </EtapePas>
                <EtapePas
                  numero={2}
                  emoji="✏️"
                  titre="Je m'entraîne"
                  texte="Quelques questions avec le coach, sur cette notion seulement."
                  fait={Boolean(faits.coach)}
                >
                  <Link href={notion.coach} onClick={() => cocher("coach")} className={BOUTON}>
                    Ouvrir le coach
                  </Link>
                </EtapePas>
                <EtapePas
                  numero={3}
                  emoji="🎯"
                  titre="Le défi"
                  texte="Un short qui finit par une question. Sauras-tu répondre ?"
                  fait={Boolean(faits.defi)}
                >
                  <span onClickCapture={() => cocher("defi")}>
                    <LienVideoModal
                      url={`/video/${notion.short}`}
                      titre={`Le défi : ${notion.accroche}`}
                      libelleRetour="Retour à ma notion du jour"
                      className={BOUTON}
                    >
                      Relever le défi
                    </LienVideoModal>
                  </span>
                </EtapePas>
              </ol>

              <p className="mt-5 text-base font-bold" aria-live="polite">
                {nbFaits === 3
                  ? "Bravo ! Ti Margo tamponne ta journée. 🦎"
                  : nbFaits === 0
                    ? "Commence par la vidéo : c'est dans l'ordre que ça marche le mieux."
                    : `${nbFaits} pas sur 3. Continue !`}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setDecalage((d) => d + 1)}
                  className="h-10 rounded-full border-2 border-slate-300 px-4 text-sm font-bold text-slate-700 hover:border-emerald-600"
                >
                  Une autre notion
                </button>
                {decalage !== 0 && (
                  <button
                    type="button"
                    onClick={() => setDecalage(0)}
                    className="h-10 rounded-full border-2 border-slate-300 px-4 text-sm font-bold text-slate-700 hover:border-emerald-600"
                  >
                    Revenir à celle du jour
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {classe && semaine.length > 0 && (
          <section aria-labelledby="titre-semaine" className="mt-6 rounded-3xl bg-white p-5 shadow-sm sm:p-7">
            <h2 id="titre-semaine" className="text-lg font-black">
              Ma semaine
            </h2>
            <ul className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-3">
              {semaine.map((d) => {
                const cle = cleDuJour(d);
                const tampon = journeeComplete(carnet.jours[cle]);
                const estAujourdhui = cle === jour;
                return (
                  <li
                    key={cle}
                    className={`flex flex-col items-center rounded-2xl py-2 ${
                      estAujourdhui ? "bg-emerald-50 ring-2 ring-emerald-600" : "bg-slate-50"
                    }`}
                  >
                    <span className="text-xs font-bold capitalize text-slate-500">
                      {d.toLocaleDateString("fr-FR", { weekday: "short" }).replace(".", "")}
                    </span>
                    <span className="mt-1 text-xl" aria-hidden="true">
                      {tampon ? "🦎" : "·"}
                    </span>
                    <span className="sr-only">{tampon ? "notion faite" : "pas de notion"}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-sm text-slate-600">
              Un tampon de Ti Margo pour chaque notion finie. Un jour sans, ce n'est pas grave : chaque jour compte
              tout seul.
            </p>
          </section>
        )}

        <p className="mt-6 text-sm text-slate-600">
          Pour les parents et les profs : une seule notion à la fois, dans l&apos;ordre du programme. Ce carnet reste
          sur cet appareil ; les questions du coach comptent dans le suivi de l&apos;élève connecté.
        </p>
      </div>
    </main>
  );
}

const BOUTON =
  "inline-flex h-11 items-center justify-center rounded-full bg-emerald-700 px-5 text-base font-black text-white shadow-sm hover:bg-emerald-600";

function EtapePas({
  numero,
  emoji,
  titre,
  texte,
  fait,
  children,
}: {
  numero: number;
  emoji: string;
  titre: string;
  texte: string;
  fait: boolean;
  children: ReactNode;
}) {
  return (
    <li
      className={`flex flex-col gap-3 rounded-2xl border-2 p-4 sm:flex-row sm:items-center ${
        fait ? "border-emerald-600 bg-emerald-50" : "border-slate-200"
      }`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <span
          aria-hidden="true"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-black ${
            fait ? "bg-emerald-600 text-white" : "bg-amber-100"
          }`}
        >
          {fait ? "✓" : emoji}
        </span>
        <div className="min-w-0">
          <p className="text-lg font-black">
            {numero}. {titre}
            {fait && <span className="sr-only"> (fait)</span>}
          </p>
          <p className="text-base text-slate-700">{texte}</p>
        </div>
      </div>
      <div className="shrink-0">{children}</div>
    </li>
  );
}

// ── LE MODE « PROJETER » (29/11/2026) ──────────────────────────────────────
// Pour le prof, au tableau : la notion en très grand, les trois pas en gros
// boutons, la date. Pas de carnet, pas de tampon, pas de choix de classe : on
// projette la notion de LA classe donnée dans l'adresse.
function VueProjetee({
  libelleClasse,
  notion,
  aujourdhui,
  sansNotion,
  decalage,
  setDecalage,
}: {
  libelleClasse: string;
  notion: NotionDuJour | null;
  aujourdhui: Date | null;
  sansNotion: boolean;
  decalage: number;
  setDecalage: (f: (d: number) => number) => void;
}) {
  const pleinEcran = () => {
    if (document.fullscreenElement) void document.exitFullscreen?.();
    else void document.documentElement.requestFullscreen?.().catch(() => {});
  };
  return (
    <main className="min-h-screen bg-amber-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <header className="flex flex-wrap items-center gap-5">
          <Image
            src="/cahier-vacances/ti-margo.png"
            alt="Ti Margo, le margouillat"
            width={96}
            height={120}
            className="h-auto w-20 shrink-0 lg:w-24"
            priority
          />
          <div className="min-w-0 flex-1">
            <p className="text-xl font-black text-emerald-800 lg:text-2xl">☀️ La notion du jour · {libelleClasse}</p>
            {aujourdhui && (
              <p className="text-lg font-bold text-slate-600 lg:text-xl">
                {majuscule(aujourdhui.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }))}
                {decalage !== 0 && " · une autre notion"}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={pleinEcran}
            className="h-12 rounded-full border-2 border-slate-300 bg-white px-5 text-base font-bold text-slate-700 hover:border-emerald-600"
          >
            ⛶ Plein écran
          </button>
        </header>

        {sansNotion && (
          <p className="mt-10 rounded-3xl bg-white p-8 text-3xl font-bold shadow-sm">
            Pas encore de notion du jour en {libelleClasse} : les vidéos arrivent bientôt.
          </p>
        )}
        {!sansNotion && !notion && <div className="mt-10 h-96 animate-pulse rounded-3xl bg-white/70" aria-hidden="true" />}

        {notion && (
          <>
            <section className="mt-8 grid items-center gap-8 rounded-3xl bg-white p-8 shadow-md lg:grid-cols-[1fr_1.1fr]">
              {notion.vignette && (
                // eslint-disable-next-line @next/next/no-img-element -- vignette R2, déjà petite
                <img src={notion.vignette} alt="" className="aspect-video w-full rounded-2xl bg-slate-100 object-cover" />
              )}
              <div className="min-w-0">
                {notion.theme && (
                  <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-lg font-bold text-emerald-900">
                    {notion.theme}
                  </span>
                )}
                <h1 className="mt-4 text-4xl font-black leading-tight lg:text-6xl">{notion.accroche}</h1>
              </div>
            </section>

            <ol className="mt-8 grid gap-5 lg:grid-cols-3">
              <li className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm">
                <p className="text-3xl font-black">🎬 1. On regarde</p>
                <LienVideoModal
                  url={`/video/${notion.paysage}`}
                  titre={notion.accroche}
                  libelleRetour="Retour à la notion du jour"
                  className={BOUTON_GRAND}
                >
                  Regarder
                </LienVideoModal>
              </li>
              <li className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm">
                <p className="text-3xl font-black">✏️ 2. On s&apos;entraîne</p>
                <Link href={notion.coach} className={BOUTON_GRAND}>
                  Ouvrir le coach
                </Link>
              </li>
              <li className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm">
                <p className="text-3xl font-black">🎯 3. Le défi</p>
                <LienVideoModal
                  url={`/video/${notion.short}`}
                  titre={`Le défi : ${notion.accroche}`}
                  libelleRetour="Retour à la notion du jour"
                  className={BOUTON_GRAND}
                >
                  Relever le défi
                </LienVideoModal>
              </li>
            </ol>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setDecalage((d) => d + 1)}
                className="h-12 rounded-full border-2 border-slate-300 bg-white px-5 text-base font-bold text-slate-700 hover:border-emerald-600"
              >
                Une autre notion
              </button>
              {decalage !== 0 && (
                <button
                  type="button"
                  onClick={() => setDecalage(() => 0)}
                  className="h-12 rounded-full border-2 border-slate-300 bg-white px-5 text-base font-bold text-slate-700 hover:border-emerald-600"
                >
                  Revenir à celle du jour
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

const BOUTON_GRAND =
  "inline-flex min-h-16 items-center justify-center rounded-full bg-emerald-700 px-8 py-3 text-center text-2xl font-black text-white shadow-sm hover:bg-emerald-600";
