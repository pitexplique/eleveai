// components/accueil/BlocsNuit.tsx
//
// 10/12/2026 — trois blocs repris de la maquette « nouvelle page d'accueil » de
// Frédéric, en panneaux BLEU NUIT (« j'adore », sur 4 captures : ChatGPT, bilan
// du dimanche, offres, espace prof). Ils remplacent sur /accueil les encarts
// Famille / Prof (EncartsFamilleProf, toujours montés par /accueil-2 et
// /accueil/nouvelle).
// ⛔ Rien que du vrai :
//   — le bilan reprend l'exemple déjà validé de l'accueil (ApercuBilan, 29/11) ;
//   — AUCUN prix : Frédéric les a retirés de l'accueil le 23/11 (PRIX_SUR_ACCUEIL)
//     et a redit le 10/12 « ne change pas les tarifs » → lien vers /tarifs ;
//   — le prof : code de classe, suivi par notion, bulletin à copier dans Pronote
//     (app/prof/classes/bulletin) ; pas de « note sur 20 » ni de promesse de pseudo.

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { PHRASE_ESSAI } from "@/lib/tarifs";
import { trouverVideo, urlR2 } from "@/lib/videos/r2";

/** Le panneau commun : fond bleu nuit, bord fin. */
export const PANNEAU_NUIT =
  "rounded-3xl bg-[#13243F] px-5 py-8 text-slate-100 ring-1 ring-[#2A4A75] sm:px-8 sm:py-12";

type Etat = "acquis" | "cours" | "revoir";
const PASTILLE: Record<Etat, { texte: string; classe: string }> = {
  acquis: { texte: "Acquis", classe: "bg-emerald-900/70 text-emerald-200" },
  cours: { texte: "En cours", classe: "bg-amber-900/60 text-amber-200" },
  revoir: { texte: "À revoir", classe: "bg-rose-900/60 text-rose-200" },
};

function Pastille({ etat }: { etat: Etat }) {
  const p = PASTILLE[etat];
  return <span className={`whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-black ${p.classe}`}>{p.texte}</span>;
}

/** « Chaque dimanche, le bilan arrive par e-mail » (famille). */
export function BilanDimanche() {
  return (
    <div className={`${PANNEAU_NUIT} grid items-center gap-8 lg:grid-cols-2`}>
      <div>
        <p className="text-sm font-black uppercase tracking-wide text-sky-300">La famille</p>
        <h2 className="mt-2 text-2xl font-black leading-tight text-white sm:text-4xl">
          Chaque dimanche, le bilan arrive dans votre boîte mail.
        </h2>
        <p className="mt-3 text-lg font-semibold text-slate-300">
          Ce qui a été travaillé, ce qui est acquis, ce qui reste à revoir. Deux minutes de lecture, et vous savez où en
          est votre enfant.
        </p>
        <Link
          href="/auth/signin?inscription=1"
          className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-5 py-3 font-black text-[#0B1A30] hover:bg-emerald-300"
        >
          S&apos;inscrire <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="rounded-2xl bg-slate-50 p-5 text-slate-800 shadow-lg" aria-label="Exemple de bilan de la semaine">
        <p className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
          <span className="flex items-center gap-1.5">
            <Mail className="h-4 w-4" aria-hidden="true" /> De : EleveAI · Objet : la semaine de Léa
          </span>
          <span className="rounded-full bg-white px-2 py-0.5 text-sky-800 ring-1 ring-sky-200">exemple</span>
        </p>
        <p className="mt-2 text-lg font-black text-slate-900">Cette semaine : 4 jours, 62 questions, 81 % de justes.</p>
        <ul className="mt-3 space-y-2 text-sm font-bold">
          <li className="flex justify-between gap-3 rounded-lg bg-emerald-50 px-3 py-2">
            <span>Les doubles et les moitiés</span>
            <span className="text-emerald-700">Acquis</span>
          </li>
          <li className="flex justify-between gap-3 rounded-lg bg-emerald-50 px-3 py-2">
            <span>Lire l&apos;heure</span>
            <span className="text-emerald-700">Acquis</span>
          </li>
          <li className="flex justify-between gap-3 rounded-lg bg-amber-50 px-3 py-2">
            <span>La soustraction posée avec retenue</span>
            <span className="whitespace-nowrap text-amber-800">À revoir</span>
          </li>
        </ul>
        <Link href="/dashboard-eleve" className="mt-3 inline-flex items-center gap-1 text-sm font-black text-slate-900 underline">
          Voir le tableau de bord de Léa <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

const ELEVES: { nom: string; notions: [Etat, Etat, Etat] }[] = [
  { nom: "Kaz_Tortue", notions: ["acquis", "acquis", "cours"] },
  { nom: "Lagon974", notions: ["cours", "revoir", "cours"] },
  { nom: "Piton_Bleu", notions: ["acquis", "cours", "acquis"] },
  { nom: "Zoizo_Vert", notions: ["acquis", "acquis", "acquis"] },
];

/** « Vous êtes prof ? Toute votre classe, élève par élève. » */
export function EspaceProfNuit() {
  const etapes = [
    ["Créez vos classes", "en deux minutes. Chaque classe reçoit son code."],
    ["Les élèves entrent le code", "et s'entraînent, chacun à son niveau. Les exercices se corrigent tout seuls."],
    ["Vous suivez chaque élève", "notion par notion, en direct en salle info. Le bulletin se copie dans Pronote."],
  ];
  return (
    <div className={`${PANNEAU_NUIT} grid items-center gap-8 lg:grid-cols-2`}>
      <div>
        <span className="inline-block rounded-full bg-violet-950 px-3 py-1 text-sm font-black text-violet-300">Espace prof</span>
        <h2 className="mt-3 text-2xl font-black leading-tight text-white sm:text-4xl">
          Vous êtes prof ? Toute votre classe, élève par élève.
        </h2>
        <ol className="mt-5 space-y-3">
          {etapes.map(([fort, suite], i) => (
            <li key={fort} className="flex gap-3">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-300 font-black text-[#0B1A30]">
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
          className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-violet-300 px-5 py-3 font-black text-[#0B1A30] hover:bg-violet-200"
        >
          Voir une classe exemple <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="rounded-2xl bg-[#1A2F52] p-4 ring-1 ring-[#2A4A75] sm:p-5" aria-label="Exemple de tableau de bord prof">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-slate-400">Tableau de bord prof · exemple</p>
            <p className="text-lg font-black text-white">4e B · 24 élèves</p>
          </div>
          <span className="rounded-lg border border-dashed border-violet-300 px-3 py-1 font-mono text-sm font-black text-violet-300">
            Code : 4B-7K2Q
          </span>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[320px] border-separate border-spacing-y-1.5 text-left text-sm">
            <thead>
              <tr className="text-xs text-slate-400">
                <th className="px-2 font-bold">Élève</th>
                <th className="px-2 font-bold">Fractions</th>
                <th className="px-2 font-bold">Équations</th>
                <th className="px-2 font-bold">Pythagore</th>
              </tr>
            </thead>
            <tbody>
              {ELEVES.map((e) => (
                <tr key={e.nom} className="bg-[#0F1D33]">
                  <td className="rounded-l-lg px-2 py-2 font-black text-white">{e.nom}</td>
                  {e.notions.map((etat, i) => (
                    <td key={i} className={`px-2 py-2 ${i === 2 ? "rounded-r-lg" : ""}`}>
                      <Pastille etat={etat} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/** « Commencez gratuitement » : découverte / suivi, SANS prix (voir l'en-tête). */
export function OffresNuit() {
  return (
    <div className={PANNEAU_NUIT}>
      <h2 className="max-w-3xl text-2xl font-black leading-tight text-white sm:text-4xl">
        Commencez gratuitement. Passez au suivi quand vous voyez la différence.
      </h2>
      <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
        <div className="flex flex-col rounded-2xl p-5 ring-1 ring-[#2A4A75] sm:p-6">
          <p className="font-black text-slate-200">Découverte</p>
          <p className="mt-1 text-3xl font-black text-white">Gratuit</p>
          <p className="mt-2 font-semibold text-slate-300">{PHRASE_ESSAI}</p>
          <Link
            href="/coach/serie"
            className="mt-5 inline-flex items-center gap-1.5 self-start rounded-xl px-5 py-2.5 font-black text-emerald-300 ring-1 ring-emerald-400 hover:bg-emerald-400/10"
          >
            Essayer maintenant
          </Link>
        </div>
        <div className="flex flex-col rounded-2xl bg-[#1A2F52] p-5 ring-2 ring-emerald-400 sm:p-6">
          <p className="font-black text-emerald-300">Le suivi</p>
          <p className="mt-1 text-3xl font-black text-white">Élève ou Famille</p>
          <p className="mt-2 font-semibold text-slate-300">
            Le coach sans limite · le tableau de bord de chaque enfant · le bilan chaque dimanche par e‑mail · sans
            engagement.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              href="/auth/signin?inscription=1"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-5 py-2.5 font-black text-[#0B1A30] hover:bg-emerald-300"
            >
              S&apos;inscrire <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/tarifs" className="font-black text-emerald-300 underline">
              Voir les tarifs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/** « Trois étapes, et chaque point rouge passe au vert » (10/12, « j'aime aussi ça »).
 *  ⛔ La maquette disait « Le diagnostic » : il n'existe pas → étape 1 = s'entraîner
 *  avec le coach, qui repère ce qui coince. */
export function TroisEtapes() {
  // 10/12, Frédéric : « on s'entraîne avec Ti Margo, avec un exemple de dessin animé ».
  // Un vrai épisode (CE1, poser une addition) et SA série du coach.
  const exemple = trouverVideo("margo-cal-ce1-add-posee");
  const etapes: { couleur: string; titre: string; texte: string; exemple?: boolean }[] = [
    {
      couleur: "bg-emerald-300",
      titre: "On s'entraîne",
      texte: "Ti Margo explique en dessin animé, puis le coach pose les questions. Chaque réponse est corrigée tout de suite.",
      exemple: true,
    },
    {
      couleur: "bg-sky-300",
      titre: "Le tableau de bord",
      texte: "Notion par notion : acquis, en cours, à revoir. On sait toujours quoi faire ensuite.",
    },
    {
      couleur: "bg-amber-300",
      titre: "On retravaille le bon point",
      texte: "Un clic : le dessin animé de Ti Margo pour comprendre, la fiche d'exercices et le coach pour s'entraîner.",
    },
  ];
  return (
    <div className={PANNEAU_NUIT}>
      <h2 className="max-w-3xl text-2xl font-black leading-tight text-white sm:text-4xl">
        Trois étapes, et chaque point rouge passe au vert.
      </h2>
      <p className="mt-3 max-w-3xl text-lg font-semibold text-slate-300">
        Pas besoin de savoir quoi demander ni de vérifier les corrigés : le parcours se construit tout seul.
      </p>
      <ol className="mt-6 grid gap-4 sm:mt-8 md:grid-cols-3 md:gap-5">
        {etapes.map((e, i) => (
          <li key={e.titre} className="rounded-2xl bg-[#1A2F52] p-5 sm:p-6">
            <span aria-hidden="true" className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-black text-[#0B1A30] ${e.couleur}`}>
              {i + 1}
            </span>
            <p className="mt-3 text-xl font-black text-white">{e.titre}</p>
            <p className="mt-2 font-semibold text-slate-300">{e.texte}</p>
            {e.exemple && exemple?.vignette && (
              <div className="mt-4">
                <Link href={`/video/${exemple.id}`} className="group block overflow-hidden rounded-xl ring-1 ring-[#2A4A75]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={urlR2(exemple.vignette)}
                    alt="Ti Margo pose une addition, dessin animé de CE1"
                    loading="lazy"
                    className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </Link>
                <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm font-black">
                  <Link href={`/video/${exemple.id}`} className="text-emerald-300 underline">Voir le dessin animé</Link>
                  {exemple.coach && (
                    <Link href={exemple.coach} className="text-emerald-300 underline">Faire les questions</Link>
                  )}
                </p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
