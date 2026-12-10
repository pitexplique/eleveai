// components/accueil/BlocsNuit.tsx
//
// 10/12/2026 — trois blocs repris de la maquette « nouvelle page d'accueil » de
// Frédéric, en panneaux BLEU NUIT (« j'adore », sur 4 captures : ChatGPT, bilan
// du dimanche, offres, espace prof). Ils remplacent sur /accueil les encarts
// Famille / Prof (EncartsFamilleProf, toujours montés par /accueil-2 et
// /accueil/nouvelle).
// Même jour, devant les panneaux : « rien ne doit être froid », « tout en dessin
// animé si possible » → le bleu nuit reste, mais chaque panneau a Ti Margo qui
// bouge (TiMargoGeste) ou une vraie vignette d'épisode, une lueur orangée, des
// coins plus ronds, et plus de tableau sec.
// ⛔ Rien que du vrai :
//   — le bilan reprend l'exemple déjà validé de l'accueil (ApercuBilan, 29/11) ;
//   — AUCUN prix : Frédéric les a retirés de l'accueil le 23/11 (PRIX_SUR_ACCUEIL)
//     et a redit le 10/12 « ne change pas les tarifs » → lien vers /tarifs ;
//   — le prof : code de classe, suivi par notion, bulletin à copier dans Pronote
//     (app/prof/classes/bulletin) ; pas de « note sur 20 » ni de promesse de pseudo.
//   — les images sont du décor : jamais de nombre à lire dedans.

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Play } from "lucide-react";
import { PHRASE_ESSAI } from "@/lib/tarifs";
import { trouverVideo, urlR2 } from "@/lib/videos/r2";
import TiMargoGeste from "@/components/accueil/TiMargoGeste";

/** Le bleu nuit, réchauffé : lueur orangée en haut à droite, dorée en bas à gauche. */
const FOND_NUIT: CSSProperties = {
  backgroundColor: "#13243F",
  backgroundImage:
    "radial-gradient(circle at 100% 0%, rgba(251,146,60,0.26), transparent 42%), radial-gradient(circle at 0% 100%, rgba(250,204,21,0.14), transparent 40%)",
};

/** Le panneau commun : bleu nuit chaud, coins très ronds, liseré doré. */
export function PanneauNuit({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      style={FOND_NUIT}
      className={`relative overflow-hidden rounded-[2rem] px-5 py-8 text-slate-100 ring-1 ring-amber-200/25 sm:px-8 sm:py-12 ${className}`}
    >
      {children}
    </div>
  );
}

/** Une vignette d'épisode Ti Margo, cliquable, avec son bouton lecture. */
function VignetteEpisode({ id, alt, petite = false }: { id: string; alt: string; petite?: boolean }) {
  const v = trouverVideo(id);
  if (!v?.vignette) return null;
  return (
    <Link
      href={`/video/${v.id}`}
      className={`group relative block overflow-hidden ring-2 ring-amber-200/40 ${petite ? "rounded-xl" : "rounded-2xl"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={urlR2(v.vignette)}
        alt={alt}
        loading="lazy"
        className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className={`absolute inset-0 m-auto flex items-center justify-center rounded-full bg-orange-400/90 text-white shadow-lg transition group-hover:scale-110 ${petite ? "h-8 w-8" : "h-12 w-12"}`}
      >
        <Play className={petite ? "h-4 w-4 fill-white" : "h-6 w-6 fill-white"} />
      </span>
    </Link>
  );
}

/** « Chaque dimanche, le bilan arrive par e-mail » (famille). */
export function BilanDimanche() {
  const revoir = trouverVideo("margo-cal-ce1-sous-posee");
  return (
    <PanneauNuit className="grid items-center gap-8 lg:grid-cols-2">
      <div>
        <p className="text-sm font-black uppercase tracking-wide text-amber-300">La famille</p>
        <h2 className="mt-2 text-2xl font-black leading-tight text-white sm:text-4xl">
          Chaque dimanche, le bilan arrive dans votre boîte mail.
        </h2>
        <p className="mt-3 text-lg font-semibold text-slate-300">
          Ce qui a été travaillé, ce qui est acquis, ce qui reste à revoir. Deux minutes de lecture, et vous savez où en
          est votre enfant.
        </p>
        <div className="mt-5 flex items-end gap-3">
          <Link
            href="/auth/signin?inscription=1"
            className="mb-3 inline-flex items-center gap-1.5 rounded-2xl bg-orange-400 px-5 py-3 font-black text-[#0B1A30] shadow-lg shadow-orange-900/30 hover:bg-orange-300"
          >
            S&apos;inscrire <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <TiMargoGeste geste="encouragement" taille={110} />
        </div>
      </div>
      <div className="rounded-3xl lg:rotate-[-1deg] bg-[#FFF8EC] p-5 text-slate-800 shadow-xl shadow-black/30" aria-label="Exemple de bilan de la semaine">
        <p className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
          <span className="flex items-center gap-1.5">
            <Mail className="h-4 w-4 text-orange-500" aria-hidden="true" /> De : EleveAI · Objet : la semaine de Léa
          </span>
          <span className="rounded-full bg-white px-2 py-0.5 text-orange-700 ring-1 ring-orange-200">exemple</span>
        </p>
        <p className="mt-2 text-lg font-black text-slate-900">Cette semaine : 4 jours, 62 questions, 81 % de justes.</p>
        <ul className="mt-3 space-y-2 text-sm font-bold">
          <li className="flex items-center justify-between gap-3 rounded-2xl bg-emerald-100/70 px-3 py-2">
            <span>Les doubles et les moitiés</span>
            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-xs text-white">Acquis</span>
          </li>
          <li className="flex items-center justify-between gap-3 rounded-2xl bg-emerald-100/70 px-3 py-2">
            <span>Lire l&apos;heure</span>
            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-xs text-white">Acquis</span>
          </li>
          <li className="rounded-2xl bg-amber-100 px-3 py-2">
            <p className="flex items-center justify-between gap-3">
              <span>La soustraction posée avec retenue</span>
              <span className="whitespace-nowrap rounded-full bg-orange-500 px-2 py-0.5 text-xs text-white">À revoir</span>
            </p>
            {revoir?.vignette && (
              <div className="mt-2 grid grid-cols-[7.5rem_1fr] items-center gap-3">
                <VignetteEpisode id={revoir.id} alt="Ti Margo pose une soustraction, dessin animé de CE1" petite />
                <p className="text-xs font-bold text-amber-900">
                  Le dessin animé de Ti Margo pour revoir, puis les questions du coach.
                </p>
              </div>
            )}
          </li>
        </ul>
        <Link href="/dashboard-eleve" className="mt-3 inline-flex items-center gap-1 text-sm font-black text-slate-900 underline">
          Voir le tableau de bord de Léa <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </PanneauNuit>
  );
}

type Etat = "acquis" | "cours" | "revoir";
const COULEUR_ETAT: Record<Etat, string> = {
  acquis: "bg-emerald-400 text-[#0B1A30]",
  cours: "bg-amber-300 text-[#0B1A30]",
  revoir: "bg-rose-400 text-[#0B1A30]",
};
const MOT_ETAT: Record<Etat, string> = { acquis: "acquis", cours: "en cours", revoir: "à revoir" };
const NOTIONS = ["Fractions", "Équations", "Pythagore"] as const;

const ELEVES: { nom: string; couleur: string; notions: [Etat, Etat, Etat] }[] = [
  { nom: "Kaz_Tortue", couleur: "bg-orange-300", notions: ["acquis", "acquis", "cours"] },
  { nom: "Lagon974", couleur: "bg-sky-300", notions: ["cours", "revoir", "cours"] },
  { nom: "Piton_Bleu", couleur: "bg-violet-300", notions: ["acquis", "cours", "acquis"] },
  { nom: "Zoizo_Vert", couleur: "bg-lime-300", notions: ["acquis", "acquis", "acquis"] },
];

/** « Vous êtes prof ? Toute votre classe, élève par élève. » */
export function EspaceProfNuit() {
  const etapes = [
    ["Créez vos classes", "en deux minutes. Chaque classe reçoit son code."],
    ["Les élèves entrent le code", "et s'entraînent, chacun à son niveau. Les exercices se corrigent tout seuls."],
    ["Vous suivez chaque élève", "notion par notion, en direct en salle info. Le bulletin se copie dans Pronote."],
  ];
  return (
    <PanneauNuit className="grid items-center gap-8 lg:grid-cols-2">
      <div>
        <div className="flex items-center gap-3">
          <TiMargoGeste geste="salut" taille={108} />
          <span className="inline-block rounded-full bg-violet-300/15 px-3 py-1 text-sm font-black text-violet-200 ring-1 ring-violet-300/40">
            Espace prof
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-black leading-tight text-white sm:text-4xl">
          Vous êtes prof ? Toute votre classe, élève par élève.
        </h2>
        <ol className="mt-5 space-y-3">
          {etapes.map(([fort, suite], i) => (
            <li key={fort} className="flex gap-3">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-300 font-black text-[#0B1A30]">
                {i + 1}
              </span>
              <p className="font-semibold text-slate-300">
                <strong className="text-white">{fort}</strong> {suite}
              </p>
            </li>
          ))}
        </ol>
        <Link
          href="/prof/classes"
          className="mt-6 inline-flex items-center gap-1.5 rounded-2xl bg-violet-300 px-5 py-3 font-black text-[#0B1A30] hover:bg-violet-200"
        >
          Voir une classe exemple <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="rounded-3xl bg-[#1A2F52]/90 p-4 ring-1 ring-amber-200/20 sm:p-5" aria-label="Exemple de tableau de bord prof">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-slate-400">Tableau de bord prof · exemple</p>
            <p className="text-lg font-black text-white">4e B · 24 élèves</p>
          </div>
          <span className="rounded-xl border border-dashed border-amber-300 px-3 py-1 font-mono text-sm font-black text-amber-200">
            Code : 4B-7K2Q
          </span>
        </div>
        {/* Des cartes d'élèves, plus un tableau : une pastille par notion. */}
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {ELEVES.map((e, n) => (
            // En 375 px, trois élèves suffisent (moins long à faire défiler).
            <li key={e.nom} className={`rounded-2xl bg-[#0F1D33] p-3 ${n === 3 ? "hidden sm:block" : ""}`}>
              <p className="flex items-center gap-2 font-black text-white">
                <span aria-hidden="true" className={`flex h-7 w-7 items-center justify-center rounded-full text-xs text-[#0B1A30] ${e.couleur}`}>
                  {e.nom[0]}
                </span>
                {e.nom}
              </p>
              <p className="mt-2 flex flex-wrap gap-1.5">
                {e.notions.map((etat, i) => (
                  <span
                    key={NOTIONS[i]}
                    title={`${NOTIONS[i]} : ${MOT_ETAT[etat]}`}
                    className={`rounded-full px-2 py-0.5 text-xs font-black ${COULEUR_ETAT[etat]}`}
                  >
                    {NOTIONS[i]}
                    <span className="sr-only"> : {MOT_ETAT[etat]}</span>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold text-slate-300">
          <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> acquis</span>
          <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-amber-300" /> en cours</span>
          <span className="flex items-center gap-1.5"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-rose-400" /> à revoir</span>
        </p>
      </div>
    </PanneauNuit>
  );
}

/** « Commencez gratuitement » : découverte / suivi, SANS prix (voir l'en-tête). */
export function OffresNuit() {
  return (
    <PanneauNuit>
      <div className="flex items-end justify-between gap-4">
        <h2 className="max-w-3xl text-2xl font-black leading-tight text-white sm:text-4xl">
          Commencez gratuitement. Passez au suivi quand vous voyez la différence.
        </h2>
        <TiMargoGeste geste="saut-de-joie" taille={136} className="hidden sm:block" />
      </div>
      <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
        <div className="relative flex flex-col overflow-hidden rounded-3xl bg-white/5 p-5 ring-1 ring-amber-200/25 sm:p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cahier-vacances/ti-margo-cahier-sac-a-dos.png"
            alt=""
            aria-hidden="true"
            width={90}
            height={112}
            loading="lazy"
            className="absolute right-3 top-3 w-14 sm:-bottom-2 sm:right-2 sm:top-auto sm:w-24"
          />
          <p className="font-black text-amber-200">Découverte</p>
          <p className="mt-1 text-3xl font-black text-white">Gratuit</p>
          <p className="mt-2 font-semibold text-slate-300 sm:pr-24">{PHRASE_ESSAI}</p>
          <Link
            href="/coach/serie"
            className="mt-5 inline-flex items-center gap-1.5 self-start rounded-2xl px-5 py-2.5 font-black text-amber-200 ring-1 ring-amber-300 hover:bg-amber-300/10"
          >
            Essayer maintenant
          </Link>
        </div>
        <div className="flex flex-col rounded-3xl bg-[#1A2F52] p-5 ring-2 ring-orange-400 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-black text-orange-300">Le suivi</p>
              <p className="mt-1 text-3xl font-black text-white">Élève ou Famille</p>
            </div>
            <TiMargoGeste geste="saut-de-joie" taille={72} className="-mt-2 sm:hidden" />
          </div>
          <p className="mt-2 font-semibold text-slate-300">
            Le coach sans limite · le tableau de bord de chaque enfant · le bilan chaque dimanche par e‑mail · sans
            engagement.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              href="/auth/signin?inscription=1"
              className="inline-flex items-center gap-1.5 rounded-2xl bg-orange-400 px-5 py-2.5 font-black text-[#0B1A30] shadow-lg shadow-orange-900/30 hover:bg-orange-300"
            >
              S&apos;inscrire <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/tarifs" className="font-black text-orange-300 underline">
              Voir les tarifs
            </Link>
          </div>
        </div>
      </div>
    </PanneauNuit>
  );
}

/** « Trois étapes, et chaque point rouge passe au vert » (10/12, « j'aime aussi ça »).
 *  ⛔ La maquette disait « Le diagnostic » : il n'existe pas → étape 1 = s'entraîner
 *  avec le coach, qui repère ce qui coince. */
export function TroisEtapes() {
  // 10/12, Frédéric : « on s'entraîne avec Ti Margo, avec un exemple de dessin animé ».
  // Un vrai épisode (CE1, poser une addition) et SA série du coach.
  const exemple = trouverVideo("margo-cal-ce1-add-posee");
  const etapes: { couleur: string; titre: string; texte: string; decor: ReactNode }[] = [
    {
      couleur: "bg-emerald-300",
      titre: "On s'entraîne",
      texte: "Ti Margo explique en dessin animé, puis le coach pose les questions. Chaque réponse est corrigée tout de suite.",
      decor: exemple?.vignette ? (
        <div>
          <VignetteEpisode id={exemple.id} alt="Ti Margo pose une addition, dessin animé de CE1" />
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm font-black">
            <Link href={`/video/${exemple.id}`} className="text-amber-200 underline">Voir le dessin animé</Link>
            {exemple.coach && (
              <Link href={exemple.coach} className="text-amber-200 underline">Faire les questions</Link>
            )}
          </p>
        </div>
      ) : null,
    },
    {
      couleur: "bg-sky-300",
      titre: "Le tableau de bord",
      texte: "Notion par notion : acquis, en cours, à revoir. On sait toujours quoi faire ensuite.",
      decor: (
        <div className="flex items-center gap-3 rounded-2xl bg-[#0F1D33]/70 p-3">
          <TiMargoGeste geste="reflechit" taille={120} />
          <ul className="space-y-1.5 text-xs font-black">
            <li className="flex items-center gap-2 text-emerald-300"><span aria-hidden="true" className="h-3 w-3 rounded-full bg-emerald-400" /> acquis</li>
            <li className="flex items-center gap-2 text-amber-200"><span aria-hidden="true" className="h-3 w-3 rounded-full bg-amber-300" /> en cours</li>
            <li className="flex items-center gap-2 text-rose-300"><span aria-hidden="true" className="h-3 w-3 rounded-full bg-rose-400" /> à revoir</li>
          </ul>
        </div>
      ),
    },
    {
      couleur: "bg-orange-300",
      titre: "On retravaille le bon point",
      texte: "Un clic : le dessin animé de Ti Margo pour comprendre, la fiche d'exercices et le coach pour s'entraîner.",
      decor: <VignetteEpisode id="margo-fra-ce1-partage" alt="Ti Margo partage une pizza en parts égales, dessin animé de CE1" />,
    },
  ];
  return (
    <PanneauNuit>
      <h2 className="max-w-3xl text-2xl font-black leading-tight text-white sm:text-4xl">
        Trois étapes, et chaque point rouge passe au vert.
      </h2>
      <p className="mt-3 max-w-3xl text-lg font-semibold text-slate-300">
        Pas besoin de savoir quoi demander ni de vérifier les corrigés : le parcours se construit tout seul.
      </p>
      <ol className="mt-6 grid gap-4 sm:mt-8 md:grid-cols-3 md:gap-5">
        {etapes.map((e, i) => (
          <li key={e.titre} className="flex flex-col rounded-3xl bg-[#1A2F52]/90 p-5 ring-1 ring-amber-200/15 sm:p-6">
            <span aria-hidden="true" className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-black text-[#0B1A30] ${e.couleur}`}>
              {i + 1}
            </span>
            <p className="mt-3 text-xl font-black text-white">{e.titre}</p>
            <p className="mt-2 font-semibold text-slate-300">{e.texte}</p>
            {e.decor && <div className="mt-auto pt-4">{e.decor}</div>}
          </li>
        ))}
      </ol>
    </PanneauNuit>
  );
}
