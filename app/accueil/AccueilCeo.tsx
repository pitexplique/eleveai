// L'ACCUEIL « COMME UN CEO » (22/11/2026) — monté par /accueil depuis le 29/11 (« j'aimais bien l'ancien accueil »), aussi sur /accueil/nouvelle.
//
// Frédéric : « refais la page d'accueil comme un CEO » (sa formule du 21/11 pour
// les encarts Famille et Prof). Le bénéfice d'abord, la preuve ensuite, un appel
// à l'action clair, peu de texte, aucun mot de prof.
// Ordre validé le 22/11 : 1. le titre + un bouton + la ligne des 10 questions ;
// 2. la preuve (« En chiffres ») ; 3. Famille à gauche, Prof à droite ;
// 4. Choisis ta classe ; 5. une ligne sur Frédéric.
// Retirés (AccueilSuivi.tsx, encore sur le disque) : le projet en quatre phrases,
// « Une IA te fait une fiche », « Comment ça marche », le tableau prof, les
// 8 pays, et le Menu du jour (parti au tableau de bord du prof, /dashboard-prof :
// « le menu du jour peut aller autre part, dashboard prof »).
// ⛔ Prix : seulement OFFRE / PHRASE_* de lib/tarifs.ts. Vente fermée.
// ⛔ Page serveur, statique : les compteurs viennent du programme et de R2.

import Image from "next/image";
import Link from "next/link";
import { Roboto_Slab } from "next/font/google";
import BandeauNoel from "@/components/accueil/BandeauNoel";
import CoachChoisisTaClasse from "@/components/accueil/CoachChoisisTaClasse";
import TuilesAcces, { accesCahiers } from "@/components/accueil/TuilesAcces";
import PastilleCahiers from "@/components/accueil/PastilleCahiers";
import PastilleCyclone from "@/components/accueil/PastilleCyclone";
import Temoignages from "@/components/accueil/Temoignages";
import AvisCertifies from "@/components/enquetes/AvisCertifies";
import DifferenceChatGPT from "@/components/accueil/DifferenceChatGPT";
import TiMargoPays from "@/components/accueil/TiMargoPays";
import HotteTiMargo from "@/components/accueil/HotteTiMargo";
import { BilanDimanche, EspaceProfNuit, OffresNuit, TroisEtapes } from "@/components/accueil/BlocsNuit";
import { CollinesAccueil } from "@/components/accueil/dessins/PaysageAccueil";
import { PROGRAMME_CLASSES, listerToutesLesNotions } from "@/lib/programme";
import { toutesLesVideos } from "@/lib/videos/r2";
import RechercheEntete from "@/components/accueil/RechercheEntete";
import { PHRASE_ESSAI } from "@/lib/tarifs";
import { BandeChiffres, EncartsFamilleProf } from "@/components/accueil/CompteurFamille";
import { listerProblemes } from "@/lib/problemes/registre";
import { buildKnowledgeGsMaths } from "@/lib/tutor-v4/knowledge/maths/gs/buildKnowledgeGs";
import { buildKnowledgeMsMaths } from "@/lib/tutor-v4/knowledge/maths/ms/buildKnowledgeMs";
import { buildKnowledgePsMaths } from "@/lib/tutor-v4/knowledge/maths/ps/buildKnowledgePs";
import { FICHES_EXERCICES_REGISTRE } from "@/lib/fiches-exercices/registre";

/* ⭐ 22/11/2026, Frédéric : « compléter Choisis ta classe avec le nombre
   d'exercices interactifs et énigmes ». Exercices : le nombre écrit dans le
   titre de chaque feuille (« … : 20 exercices corrigés », « 20 problèmes
   corrigés ») ; énigmes : les problèmes à projeter de /enigmes-maths. */
function compterParClasse() {
  const exercices: Record<string, number> = {};
  for (const [cle, v] of Object.entries(FICHES_EXERCICES_REGISTRE)) {
    const [matiere, classe] = cle.split("/");
    const n = matiere === "maths" ? v.titre.match(/(\d+)\s+(?:exercices|problèmes)/) : null;
    if (n) exercices[classe] = (exercices[classe] ?? 0) + Number(n[1]);
  }
  const enigmes: Record<string, number> = {};
  for (const p of listerProblemes()) enigmes[p.classe] = (enigmes[p.classe] ?? 0) + p.problemes.length;
  return { exercices, enigmes };
}

const slab = Roboto_Slab({ subsets: ["latin"], weight: ["300", "700"], display: "swap" });

/** La classe du coach → son dossier de vidéos sur R2 (et la clé de /video). */
export const DOSSIER_VIDEO: Record<string, string> = {
  "terminale-spe": "terminale",
  "premiere-spe": "premiere",
  premiere: "premiere-commun",
};

const CYCLE: Record<string, { pastille: string; bord: string; titre: string }> = {
  lycee: { pastille: "bg-blue-700 text-white", bord: "border-blue-300", titre: "text-blue-800" },
  college: { pastille: "bg-red-600 text-white", bord: "border-red-300", titre: "text-red-700" },
  primaire: { pastille: "bg-amber-400 text-slate-900", bord: "border-amber-300", titre: "text-amber-800" },
};
const cycleDe = (slug: string) =>
  ["cp", "ce1", "ce2", "cm1", "cm2"].includes(slug) ? "primaire" : ["6e", "5e", "4e", "3e"].includes(slug) ? "college" : "lycee";

const PASTILLE: Record<string, string> = {
  cp: "CP", ce1: "CE1", ce2: "CE2", cm1: "CM1", cm2: "CM2",
  "6e": "6e", "5e": "5e", "4e": "4e", "3e": "3e",
  seconde: "2de", premiere: "1re", "premiere-spe": "1re", "terminale-spe": "Tle", stmg: "STMG",
};



/** `blocChatGPT` : la comparaison « ChatGPT / EleveAI » (maquette du 10/12), validée le 10/12 et montée par app/accueil/page.tsx (pas par /accueil/nouvelle ni /accueil-2). */
export default function AccueilCeo({ blocChatGPT = false }: { blocChatGPT?: boolean } = {}) {
  // PHRASE_ESSAI = « 10 questions offertes chaque jour, sans compte. Les fiches… »
  const [essai, ...libres] = PHRASE_ESSAI.split(". ");

  return (
    // ⛔ Fond blanc forcé (23/10, « on voit rien ») : la page garde ses couleurs en mode sombre.
    <div className="min-h-screen bg-white text-slate-900 [color-scheme:light]">
      {/* ⛔ La recherche des téléphones (23/10) : l'en-tête masque la sienne sous 640 px. */}
      <div className="border-b border-slate-200 bg-white px-3 py-2 sm:hidden">
        <RechercheEntete variante="page" />
      </div>

      {/* 1. LE BÉNÉFICE, ET UN SEUL APPEL */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-100 via-emerald-50 to-emerald-50">
        <CollinesAccueil sousLaBande className="absolute inset-x-0 bottom-0 h-[150px] w-full sm:h-[200px]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-4 sm:pb-14 sm:pt-6">
          {/* 25/12, Frédéric : « une section qui prend 1/5 de l'écran, qui dit que Ti Margo amène EleveAI
              dans tous les pays, comme une hotte du Père Noël ou un cadeau de Nouvel An ». Tout en haut ;
              elle mène au bloc des pays (#pays). RETOUR ARRIÈRE : retirer cette ligne et remettre pt-8 sm:pt-12. */}
          <HotteTiMargo className="mx-auto mb-6 max-w-5xl sm:mb-8" />
          <div className="mx-auto flex max-w-4xl items-center justify-center gap-3 sm:gap-6">
            <Image
              src="/cahier-vacances/ti-margo-cahier-sac-a-dos.png"
              alt="Ti Margo, le caméléon des dessins animés d'EleveAI"
              width={1122}
              height={1402}
              priority
              sizes="160px"
              className="h-24 w-auto shrink-0 sm:h-36 lg:h-44"
            />
            <div className="min-w-0 text-left">
              <h1 className={`${slab.className} text-[1.7rem] font-bold leading-tight text-teal-800 sm:text-5xl lg:text-6xl`}>
                {/* 24/11, Frédéric : « On va progresser ensemble en mathématiques chaque jour ? »
                    → « Progressons ensemble » (il a choisi). */}
                Progressons ensemble en maths, <span className="whitespace-nowrap text-sky-700">chaque jour.</span>
              </h1>
              <p className="mt-3 text-base font-bold text-slate-700 sm:text-xl">
                {/* 29/11 : tutoiement (« lui », on ne savait pas qui c'était). */}
                Le coach trouve ce qui te manque et t&apos;entraîne là-dessus, avec les{" "}
                <span className="text-orange-600">dessins animés de Ti Margo</span>. De la PS à la Terminale.
              </p>
            </div>
          </div>

          {/* 29/11 soir, Frédéric : « avant on avait ça et ça envoyait direct au coach » →
              le bandeau vert « Le coach : choisis ta classe » remplace « Accéder au coach »
              et « Choisir ma classe » (ses deux liens du bas font le même travail). */}
          <CoachChoisisTaClasse className="mx-auto mt-6 max-w-5xl sm:mt-7" />
          {/* ⭐ 30/11, Frédéric : « les élèves et moi ne voyons pas la ligne notion, exercices,
              vidéos » (petites pastilles grises, SOUS les vignettes, sous la ligne de flottaison)
              → de vraies TUILES, juste sous le bandeau du coach : 2 par ligne sur téléphone,
              4 par ligne sur PC. La notion du jour reste, dessous. */}
          <TuilesAcces className="mx-auto mt-4 max-w-5xl" />
          <p className="mt-3 text-center text-sm font-bold text-slate-600">
            <span className="font-black text-emerald-800">{essai}.</span> {libres.join(". ")}
          </p>

          {/* ⛔ 30/11, Frédéric : « il faut enlever les vidéos notion du jour sur la page d'accueil »
              (avis CEO : elles concurrençaient le coach et doublaient la tuile « La notion du jour »).
              Les 3 vignettes par cycle (29/11) sont retirées ; CYCLES_DU_JOUR aussi. */}

          {/* 2. LA PREUVE, TOUT DE SUITE */}
          <div className="mt-5 sm:mt-8">
            <BandeChiffres />
          </div>

          {/* 🎄 Noël : seulement le petit bandeau du calendrier de l'Avent (s'efface seul après le 6 janvier).
              29/11, Frédéric doute du fond de nuit étoilée : il n'est plus monté sur l'accueil.
              29/11 soir (« correctif 4 et 5 ») : SOUS les chiffres, pour que la preuve remonte sur téléphone. */}
          {/* 09/12, Frédéric : le bandeau des fêtes (BandeauNoel) est enlevé de l'accueil ;
              à sa place, la pilule de l'enquête de satisfaction. RETOUR ARRIÈRE : <BandeauNoel />. */}
          {/* 15/12, Frédéric : « enlever donne ton avis au début de la page d'accueil » et le remplacer
              par « Ti Margo aime toutes les fêtes » (« on l'avait mis avant, on l'a enlevé ») : le
              bandeau des fêtes revient ; l'avis reste plus bas, dans « Avis certifiés » (BoutonEnquete). */}
          <BandeauNoel />
          {/* 12/12 (« 1 2 et 3 ») : les cahiers de vacances, seulement pendant les vacances. */}
          <PastilleCahiers />
          {/* 13/12 (Bertrand) : un cyclone en cours → pastille vers le simulateur ; sinon rien. */}
          <PastilleCyclone />
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 pb-16">
        {/* 3. FAMILLE À GAUCHE, PROF À DROITE — 10/12 : sur /accueil, remplacés par les
            panneaux BLEU NUIT de la maquette de Frédéric (« j'adore ») ; les encarts
            restent sur /accueil-2 et /accueil/nouvelle. */}
        {blocChatGPT ? (
          <div className="mt-10 space-y-8">
            <section aria-label="Trois étapes"><TroisEtapes /></section>
            <section aria-label="Le bilan du dimanche"><BilanDimanche /></section>
            <section aria-label="Pour les professeurs"><EspaceProfNuit /></section>
            <section aria-label="La différence avec ChatGPT"><DifferenceChatGPT /></section>
            <section aria-label="Commencer gratuitement"><OffresNuit /></section>
          </div>
        ) : (
          <section className="mt-10" aria-label="Pour les familles et les professeurs">
            <EncartsFamilleProf />
          </section>
        )}
        {/* 3 bis. TI MARGO DANS TON PAYS (25/12, Frédéric : « faire paraître sur la page d'accueil que
            Ti Margo s'est adapté à plusieurs pays ») : un drapeau par pays, vers /pays/<pays>. */}
        <section id="pays" className="mt-14 scroll-mt-24" aria-label="Ti Margo dans ton pays">
          <TiMargoPays />
        </section>
        {/* 4. CHOISIS TA CLASSE */}
        <section id="classes" className="mt-14 scroll-mt-24">
          <ChoisisTaClasse />
        </section>

        {/* 4 quater. LES CAHIERS DE VACANCES (12/12, Frédéric : « 1 2 et 3 ») — toute l'année :
            c'est la porte d'entrée n°1 des visites (stats). */}
        <section className="mt-14" aria-label="Cahiers de vacances">
          <h2 className="text-center text-3xl font-black sm:text-4xl">Les cahiers de vacances</h2>
          <p className="mt-2 text-center font-bold text-slate-600">Une page par jour, à imprimer, gratuits.</p>
          <TuilesAcces className="mx-auto mt-6 max-w-5xl" acces={accesCahiers()} titre="Cahiers de vacances" />
        </section>

        {/* 4 bis. ILS EN PARLENT (03/12) : seulement de vrais témoignages, anonymisés (lib/temoignages.ts). */}
        <section className="mt-14" aria-label="Témoignages">
          <Temoignages />
        </section>

        {/* 4 ter. ENQUÊTE DE SATISFACTION (09/12, Frédéric) : « Tu penses quoi d'EleveAI ? »
            dit Ti Margo → fenêtre avec l'histogramme des votes 0 à 5 (supabase/enquetes.sql).
            Même jour : « une section avis certifiés » → les vrais votes affichés au-dessus du bouton. */}
        <section className="mt-14" aria-label="Avis certifiés">
          <AvisCertifies />
        </section>

        {/* 5. QUI EST DERRIÈRE — une ligne, sans promesse qu'on ne tient pas. */}
        <section className="mx-auto mt-14 flex max-w-3xl items-center gap-4 rounded-2xl bg-slate-50 p-4 sm:p-5">
          <Image
            src="/images/avatar-frederic-visage.webp"
            alt="Frédéric"
            width={96}
            height={96}
            className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-teal-200"
          />
          <p className="font-bold text-slate-700">
            Fait par Frédéric, professeur de maths à La Réunion, testé chaque semaine avec ses élèves.
            <span className="mt-1 block font-normal italic text-slate-500">Epsilon engendre l’infini : un détail peut tout changer.</span>
          </p>
        </section>
      </main>
    </div>
  );
}

/* ⭐ 22/12/2026, Frédéric : « maintenant on a PS et GS » → la maternelle a ses trois cartes,
   AVANT le CP. Mêmes phrases et mêmes comptes que /maternelle (les packs du coach). Pas de
   lien « vidéos » seulement si la classe a des films au registre (dossiers ps/, ms/, gs/). */
const MATERNELLE = [
  { slug: "ps", pastille: "PS", label: "Petite section", quoi: "Deux dessins, on touche le bon. Les nombres jusqu'à trois, parfois quatre.", pack: buildKnowledgePsMaths },
  { slug: "ms", pastille: "MS", label: "Moyenne section", quoi: "Trois dessins au choix. Les nombres jusqu'à six, les formes, les colliers à continuer.", pack: buildKnowledgeMsMaths },
  { slug: "gs", pastille: "GS", label: "Grande section", quoi: "Les nombres jusqu'à dix, les petits problèmes, les jours et les mois. En route vers le CP.", pack: buildKnowledgeGsMaths },
] as const;

/** « Choisis ta classe » : le titre et les cartes (aussi montés par /accueil-2). */
export function ChoisisTaClasse() {
  const notions = listerToutesLesNotions().filter((n) => n.matiere === "maths");
  const videos = toutesLesVideos().filter((v) => v.vignette);
  const nbVideos = (dossier: string) => videos.filter((v) => v.fichier.split("/")[0] === dossier).length;

  const comptes = compterParClasse();
  const cartes = PROGRAMME_CLASSES.map((c) => {
    const siennes = notions.filter((n) => n.classeSlug === c.slug);
    return {
      slug: c.slug,
      label: c.label,
      micros: siennes.reduce((s, n) => s + n.micros.length, 0),
      videos: nbVideos(DOSSIER_VIDEO[c.slug] ?? c.slug),
      apercu: [...new Set(siennes.map((n) => n.label.toLowerCase()))].slice(0, 4),
      exercices: comptes.exercices[c.slug] ?? 0,
      enigmes: comptes.enigmes[c.slug] ?? 0,
      cahier: c.cahierSlug,
    };
  }).filter((c) => c.micros > 0);

  return (
    <>
    {/* 29/11 soir (« oui, les 3 ») : le bandeau vert du haut fait déjà choisir la classe ;
        son lien « Tout ce qu'il y a dans ma classe ↓ » arrive ici → même mots, plus de doublon. */}
    <h2 className="text-center text-3xl font-black sm:text-4xl">Tout ce qu&apos;il y a dans ta classe</h2>
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {MATERNELLE.map((m) => {
        const pack = m.pack();
        return (
          <div key={m.slug} className="relative rounded-lg border border-emerald-300 bg-white px-5 pb-4 pt-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 min-w-11 items-center justify-center rounded-full bg-emerald-600 px-2 text-sm font-black text-white">
                {m.pastille}
              </span>
              <Link href={`/coach-ia/maths?classe=${m.slug}&from=accueil`} className="text-2xl font-black text-emerald-800 hover:underline">
                {m.label}
              </Link>
            </div>
            <p className="mt-3 min-h-[3rem] text-slate-700">{m.quoi}</p>
            <div className="mt-3 grid grid-cols-[auto_auto] justify-between gap-x-3 gap-y-1 whitespace-nowrap border-t border-slate-200 pt-3 text-sm font-bold">
              <Link href={`/coach-ia/maths?classe=${m.slug}&from=accueil`} className="text-sky-700 hover:underline">
                S&apos;entraîner ›
              </Link>
              <Link href="/maternelle" className="text-sky-700 hover:underline">
                {pack.microSkills.length} petits jeux ›
              </Link>
              {nbVideos(m.slug) > 0 && (
                <Link href={`/video/classe/${m.slug}`} className="text-sky-700 hover:underline">
                  {nbVideos(m.slug)} vidéos ›
                </Link>
              )}
              <Link href={`/cartes-mentales#${m.slug}`} className="text-sky-700 hover:underline">
                Cartes en dessins ›
              </Link>
              <Link href={`/cahier-vacances#${m.slug}-pdf`} className="text-sky-700 hover:underline">
                Cahier de vacances ›
              </Link>
            </div>
          </div>
        );
      })}
      {cartes.map((c) => {
        const t = CYCLE[cycleDe(c.slug)];
        return (
          <div key={c.slug} className={`relative rounded-lg border ${t.bord} bg-white px-5 pb-4 pt-5`}>
            <div className="flex items-center gap-3">
              <span className={`flex h-11 min-w-11 items-center justify-center rounded-full px-2 text-sm font-black ${t.pastille}`}>
                {PASTILLE[c.slug] ?? c.label}
              </span>
              <Link href={`/coach-ia/maths?classe=${c.slug}&from=accueil`} className={`text-2xl font-black hover:underline ${t.titre}`}>
                {c.label}
              </Link>
            </div>
            <p className="mt-3 min-h-[3rem] text-slate-700">{c.apercu.join(", ")}, et plus.</p>
            <div className="mt-3 grid grid-cols-[auto_auto] justify-between gap-x-3 gap-y-1 whitespace-nowrap border-t border-slate-200 pt-3 text-sm font-bold">
              <Link href={`/coach-ia/maths?classe=${c.slug}&from=accueil`} className="text-sky-700 hover:underline">
                S&apos;entraîner ›
              </Link>
              {c.videos > 0 && (
                <>
                  <Link href={`/video/classe/${DOSSIER_VIDEO[c.slug] ?? c.slug}`} className="text-sky-700 hover:underline">
                    {c.videos} vidéos ›
                  </Link>
                </>
              )}
              {c.exercices > 0 && (
                <>
                  <Link href={`/fiches-exercices?classe=maths-${c.slug}`} className="text-sky-700 hover:underline">
                    {c.exercices.toLocaleString("fr-FR")} exercices interactifs ›
                  </Link>
                </>
              )}
              {c.enigmes > 0 && (
                <>
                  <Link href={`/enigmes-maths/${c.slug}`} className="text-sky-700 hover:underline">
                    {c.enigmes} énigmes ›
                  </Link>
                </>
              )}
              {/* 12/12 (« 1 2 et 3 ») : le cahier de vacances de la classe. */}
              {c.cahier && (
                <Link href={`/cahier-vacances/${c.cahier}`} className="text-sky-700 hover:underline">
                  Cahier de vacances ›
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </div>
    </>
  );
}
