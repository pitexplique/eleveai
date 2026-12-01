"use client";

// ☀️ « TA NOTION DU JOUR, 10 MIN » — EN HAUT DU TABLEAU DE BORD (29/11/2026).
//
// Frédéric : « modifie le tableau de bord pour mettre le point 1 ». La notion
// du jour de SA classe (classe du compte, sinon la dernière choisie sur la page
// /notion-du-jour), le pas du jour et le tampon de la semaine, lus dans le
// carnet du navigateur (`notion-du-jour:v1`, le même que la page).
//
// ⛔ Jamais à la place du coach : une carte de plus, au-dessus des autres.
// ⛔ Pas de série à casser : un jour sans n'enlève rien.
// La notion vient de /api/notion-du-jour : le registre R2 reste au serveur.

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useEleve } from "@/context/EleveContext";
import { classeDuJourDepuis, cleDuJour, joursDeLaSemaine, libelleClasseDuJour } from "@/lib/notion-du-jour-regle";

type Pas = "video" | "coach" | "defi";
type Carnet = { classe?: string; jours: Record<string, Record<string, Partial<Record<Pas, true>>>> };
type Notion = { microId: string; accroche: string; theme: string; vignette: string | null; dessinAnime: boolean };

function lireCarnet(): Carnet {
  try {
    const c = JSON.parse(localStorage.getItem("notion-du-jour:v1") ?? "null");
    if (c && typeof c === "object" && c.jours && typeof c.jours === "object") return c as Carnet;
  } catch {}
  return { jours: {} };
}

export default function CarteNotionDuJour({ variante }: { variante: "cockpit" | "jardin" }) {
  const { eleve } = useEleve();
  const [carnet, setCarnet] = useState<Carnet | null>(null);
  const [aujourdhui, setAujourdhui] = useState<Date | null>(null);
  const [notion, setNotion] = useState<Notion | null | undefined>(undefined);

  // Date et carnet lus sur l'appareil, après le montage (comme la page).
  useEffect(() => {
    setCarnet(lireCarnet());
    setAujourdhui(new Date());
  }, []);

  // La classe du compte d'abord ; sinon celle choisie sur la page.
  const classe = classeDuJourDepuis(eleve?.classe) ?? classeDuJourDepuis(carnet?.classe);
  const jour = aujourdhui ? cleDuJour(aujourdhui) : null;

  useEffect(() => {
    if (!classe || !jour) return;
    let fini = false;
    fetch(`/api/notion-du-jour?classe=${encodeURIComponent(classe)}&jour=${jour}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => !fini && setNotion(d?.ok ? (d.notion as Notion | null) : null))
      .catch(() => !fini && setNotion(null));
    return () => {
      fini = true;
    };
  }, [classe, jour]);

  const semaine = useMemo(() => (aujourdhui ? joursDeLaSemaine(aujourdhui) : []), [aujourdhui]);

  if (!aujourdhui || !carnet) return null;

  const cockpit = variante === "cockpit";
  const cadre = cockpit
    ? "border border-amber-300/40 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-900/50 text-white"
    : "bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 text-emerald-950 ring-1 ring-amber-900/10";
  const doux = cockpit ? "text-slate-300" : "text-emerald-800";
  const tuile = cockpit ? "bg-white/5 ring-1 ring-white/10" : "bg-white/80 ring-1 ring-amber-900/10";
  const bouton = cockpit ? "bg-amber-300 text-slate-950 hover:bg-amber-200" : "bg-emerald-700 text-white hover:bg-emerald-600";

  const faits = (notion && jour && carnet.jours[jour]?.[notion.microId]) || {};
  const nbFaits = (["video", "coach", "defi"] as Pas[]).filter((p) => faits[p]).length;
  const tampons = semaine.filter((d) =>
    Object.values(carnet.jours[cleDuJour(d)] ?? {}).some((p) => p.video && p.coach && p.defi)
  ).length;
  const lien = classe ? `/notion-du-jour?classe=${classe}` : "/notion-du-jour";

  return (
    <section aria-labelledby="titre-notion-du-jour" className={`mt-6 rounded-3xl p-5 shadow-lg sm:p-6 ${cadre}`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {notion?.vignette && (
          // eslint-disable-next-line @next/next/no-img-element -- vignette R2, déjà petite (~11 Ko)
          <img
            src={notion.vignette}
            alt=""
            className="aspect-video w-full shrink-0 rounded-2xl bg-slate-200 object-cover sm:w-56"
          />
        )}
        <div className="min-w-0 flex-1">
          <h2 id="titre-notion-du-jour" className="text-xl font-black sm:text-2xl">
            ☀️ Ta notion du jour, 10 min
            {classe && <span className={`ml-2 text-base font-bold ${doux}`}>· {libelleClasseDuJour(classe)}</span>}
          </h2>
          {!classe ? (
            <p className={`mt-1 text-sm font-semibold ${doux}`}>
              Choisis ta classe : Ti Margo te prépare une notion chaque jour.
            </p>
          ) : notion === undefined ? (
            <div className={`mt-2 h-6 w-3/4 animate-pulse rounded-full ${tuile}`} aria-hidden="true" />
          ) : notion === null ? (
            <p className={`mt-1 text-sm font-semibold ${doux}`}>
              Pas encore de notion du jour dans ta classe : les vidéos arrivent bientôt.
            </p>
          ) : (
            <>
              <p className="mt-1 text-lg font-black leading-snug">{notion.accroche}</p>
              <p className={`mt-1 text-sm font-semibold ${doux}`}>
                Une vidéo, quelques questions, un défi.{" "}
                {nbFaits === 3 ? "Fait aujourd'hui ! 🦎" : nbFaits > 0 ? `${nbFaits} pas sur 3.` : ""}
              </p>
            </>
          )}
        </div>
        <Link
          href={lien}
          className={`inline-flex h-12 shrink-0 items-center justify-center rounded-full px-6 text-base font-black shadow-sm transition ${bouton}`}
        >
          {nbFaits === 3 ? "Revoir" : nbFaits > 0 ? "Continuer →" : classe ? "C'est parti →" : "Choisir ma classe →"}
        </Link>
      </div>

      {/* Le tampon de la semaine, du lundi au dimanche. Un jour sans n'est pas grave. */}
      <ul className="mt-4 grid grid-cols-7 gap-1.5 sm:max-w-md sm:gap-2" aria-label="Ma semaine">
        {semaine.map((d) => {
          const cle = cleDuJour(d);
          const tampon = Object.values(carnet.jours[cle] ?? {}).some((p) => p.video && p.coach && p.defi);
          return (
            <li
              key={cle}
              className={`flex flex-col items-center rounded-xl py-1.5 ${tuile} ${cle === jour ? (cockpit ? "ring-2 ring-amber-300" : "ring-2 ring-emerald-600") : ""}`}
            >
              <span className={`text-[11px] font-bold capitalize ${doux}`}>
                {d.toLocaleDateString("fr-FR", { weekday: "short" }).replace(".", "")}
              </span>
              <span className="text-lg leading-tight" aria-hidden="true">
                {tampon ? "🦎" : "·"}
              </span>
              <span className="sr-only">{tampon ? "notion faite" : "pas de notion"}</span>
            </li>
          );
        })}
      </ul>
      <p className={`mt-2 text-xs font-semibold ${doux}`}>
        {tampons === 0
          ? "Un tampon de Ti Margo pour chaque notion finie : vidéo, coach et défi."
          : `${tampons} tampon${tampons > 1 ? "s" : ""} de Ti Margo cette semaine.`}
      </p>
    </section>
  );
}
