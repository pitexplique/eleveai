import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, Heart, Printer, Sparkles } from "lucide-react";
import LienPrefetchSurvol from "@/components/LienPrefetchSurvol";

export const metadata: Metadata = {
  title: "Cahiers de vacances à imprimer (PDF gratuit) — de la maternelle au Bac",
  description:
    "Les cahiers de vacances gratuits d'EleveAI, à imprimer : une page par jour pendant 6 semaines (maths, français, vocabulaire, gestes numériques et défis), avec les corrigés. De la maternelle au Bac, avec Ti Margo le margouillat, et des cahiers PDF prêts à imprimer, 100 % maths, de la Petite section à la 3e et pour Noël.",
  keywords: [
    "cahier de vacances à imprimer",
    "cahier de vacances PDF gratuit",
    "cahier de vacances CM2",
    "cahier de vacances 6e",
    "cahier de vacances 5e",
    "réviser l'été",
    "cahier de vacances CP",
    "cahier de vacances Noël",
    "EleveAI",
  ],
  alternates: { canonical: "/cahier-vacances" },
  openGraph: {
    title: "Cahiers de vacances à imprimer (PDF gratuit) — EleveAI",
    description:
      "Une page par jour : maths, français, vocabulaire et défis, à imprimer avec les corrigés. De la maternelle au Bac, avec Ti Margo.",
    url: "/cahier-vacances",
    type: "website",
    siteName: "EleveAI",
    locale: "fr_FR",
  },
};

/* Catalogue des cahiers de vacances. Un niveau = une carte colorée.
   Les classes de dégradé sont en clair (literals) pour que Tailwind les génère. */
const cahiers = [
  { slug: "maths",             niveau: "Maths · CM2 → 3ᵉ",  titre: "Cahier de maths",   theme: "Picto Maths 974 : un dessin, une question, à chercher sur l'ardoise", emoji: "🃏", grad: "from-cyan-400 to-blue-600", duree: "25 défis" },
  { slug: "vers-le-cp",        niveau: "GS → CP",         titre: "Vers le CP",        theme: "Le tour de chez Ti Margo (sans savoir lire)", emoji: "🧸", grad: "from-pink-400 to-rose-500", duree: "15 jours · 3 semaines" },
  { slug: "vers-le-ce1",       niveau: "CP → CE1",        titre: "Vers le CE1",       theme: "Le tour de l'île avec Ti Margo",        emoji: "🐠", grad: "from-rose-400 to-orange-500", duree: "15 jours · 3 semaines" },
  { slug: "vers-le-ce2",       niveau: "CE1 → CE2",       titre: "Vers le CE2",       theme: "On apprend en jouant",                  emoji: "🎲", grad: "from-orange-400 to-amber-500" },
  { slug: "vers-le-cm1",       niveau: "CE2 → CM1",       titre: "Vers le CM1",       theme: "Ti Margo explore son jardin créole",    emoji: "🌳", grad: "from-lime-400 to-green-600"  },
  { slug: "vers-le-cm2",       niveau: "CM1 → CM2",       titre: "Vers le CM2",       theme: "Ti Margo découvre son île",             emoji: "🏖️", grad: "from-teal-400 to-emerald-600" },
  { slug: "vers-la-6e",        niveau: "CM2 → 6ᵉ",        titre: "Vers la 6ᵉ",        theme: "Le grand voyage vers la 6ᵉ",            emoji: "🎓", grad: "from-yellow-400 to-amber-600" },
  { slug: "vers-la-5e",        niveau: "6ᵉ → 5ᵉ",         titre: "Vers la 5ᵉ",        theme: "Le tour de l'océan Indien",             emoji: "🐋", grad: "from-sky-400 to-blue-600"    },
  { slug: "vers-la-4e",        niveau: "5ᵉ → 4ᵉ",         titre: "Vers la 4ᵉ",        theme: "Le tour du monde en 80 jours",          emoji: "🌍", grad: "from-indigo-400 to-blue-700" },
  { slug: "vers-la-3e",        niveau: "4ᵉ → 3ᵉ",         titre: "Vers la 3ᵉ",        theme: "Le grand voyage spatial",               emoji: "🚀", grad: "from-fuchsia-500 to-purple-700" },
  { slug: "vers-la-2nde",      niveau: "3ᵉ → 2ⁿᵈᵉ",       titre: "Vers la 2ⁿᵈᵉ",      theme: "Le grand zoom, de l'atome à l'univers", emoji: "🔭", grad: "from-rose-400 to-pink-600"  },
  { slug: "vers-la-premiere",  niveau: "2ⁿᵈᵉ → 1ʳᵉ",      titre: "Vers la 1ʳᵉ",       theme: "La créativité pour changer le monde",   emoji: "💡", grad: "from-violet-500 to-fuchsia-600" },
  { slug: "vers-la-terminale", niveau: "1ʳᵉ → Terminale", titre: "Vers la Terminale", theme: "Les maths et l'IA pour changer le monde", emoji: "🤖", grad: "from-emerald-400 to-teal-700" },
  { slug: "vers-le-bac-plus-1", niveau: "Terminale → Bac +1", titre: "Vers le Bac +1", theme: "Inventer les solutions de demain", emoji: "🛠️", grad: "from-cyan-400 to-indigo-600" },
  { slug: "aider-mon-enfant",  niveau: "Pour les parents",   titre: "Aider mon enfant",  theme: "(Re)découvrir l'école d'aujourd'hui pour mieux l'accompagner", emoji: "👨‍👩‍👧", grad: "from-teal-500 to-slate-700", duree: "15 jours · 3 semaines" },
];

/* Les cahiers en PDF (voir la section « Nouveau » plus bas). */
const PDFS = [
  {
    id: "noel", img: "/cahier-vacances/noel-ulis/apercu.webp", href: "/cahier-vacances/noel-ulis/mon-cahier-de-noel.pdf", emoji: "🎄",
    grad: "from-emerald-500 to-green-700", niveau: "Noël · CP-CE1 · ULIS", titre: "Mon cahier de Noël",
    texte: "Compter, ajouter, les formes, les euros, l'heure, la cursive et les premiers mots.",
    duree: "24 jours · corrigé en ligne · 35 pages",
  },
  {
    id: "ps-pdf", img: "/cahier-vacances/ps/apercu.webp", href: "/cahier-vacances/ps/mon-cahier-de-vacances-ps.pdf", emoji: "🐰",
    grad: "from-pink-400 to-rose-600", niveau: "Petite section · 3 ans", titre: "Mon cahier de Petite section",
    texte: "Un, deux, trois, les formes, les colliers, le jour et la nuit : deux petits jeux par page, de très grands dessins, l'adulte lit la consigne.",
    duree: "15 jours · corrigé en ligne · 23 pages",
  },
  {
    id: "ms-pdf", img: "/cahier-vacances/ms/apercu.webp", href: "/cahier-vacances/ms/mon-cahier-de-vacances-ms.pdf", emoji: "🦆",
    grad: "from-cyan-500 to-blue-700", niveau: "Moyenne section · 4 ans", titre: "Mon cahier de Moyenne section",
    texte: "Compter jusqu'à 6, repasser les chiffres, les triangles, la balance, les petits problèmes : deux jeux par page, l'adulte lit la consigne.",
    duree: "15 jours · corrigé en ligne · 23 pages",
  },
  {
    id: "gs-pdf", img: "/cahier-vacances/gs/apercu.webp", href: "/cahier-vacances/gs/mon-cahier-de-vacances-gs.pdf", emoji: "🐞",
    grad: "from-lime-500 to-emerald-700", niveau: "Grande section · vers le CP", titre: "Mon cahier de Grande section",
    texte: "Compter jusqu'à 10, les dés, les formes, les colliers, la balance : des pictos, l'adulte lit la consigne.",
    duree: "15 jours · corrigé en ligne · 23 pages",
  },
  {
    id: "cp-pdf", img: "/cahier-vacances/cp/apercu.webp", href: "/cahier-vacances/cp/mon-cahier-de-vacances-cp.pdf", emoji: "🌻",
    grad: "from-sky-500 to-blue-700", niveau: "Élèves de CP · vers le CE1", titre: "Mon cahier du CP",
    texte: "Un badge par jour : calculs, doubles, l'heure, les euros, les sons, de petites histoires et la cursive.",
    duree: "15 jours · corrigé en ligne · 23 pages",
  },
  {
    id: "ce1-pdf", img: "/cahier-vacances/ce1/apercu.webp", href: "/cahier-vacances/ce1/mon-cahier-de-vacances-ce1.pdf", emoji: "🎲",
    grad: "from-orange-400 to-rose-600", niveau: "Élèves de CE1 · vers le CE2", titre: "Mon cahier du CE1",
    texte: "Nombres jusqu'à 1 000, calcul posé, doubles et moitiés, l'heure, les euros, les longueurs et les figures.",
    duree: "15 jours · corrigé en ligne · 23 pages",
  },
  {
    id: "ce2-pdf", img: "/cahier-vacances/ce2/apercu.webp", href: "/cahier-vacances/ce2/mon-cahier-de-vacances-ce2.pdf", emoji: "🧩",
    grad: "from-lime-500 to-green-700", niveau: "Élèves de CE2 · vers le CM1", titre: "Mon cahier du CE2",
    texte: "Animaux, sport, énigmes : nombres jusqu'à 10 000, opérations posées, tables, fractions, mesures, symétrie.",
    duree: "15 jours · corrigé en ligne · 23 pages",
  },
  {
    id: "cm1-pdf", img: "/cahier-vacances/cm1/apercu.webp", href: "/cahier-vacances/cm1/mon-cahier-de-vacances-cm1.pdf", emoji: "🧭",
    grad: "from-teal-500 to-cyan-700", niveau: "Élèves de CM1 · vers le CM2", titre: "Mon cahier du CM1",
    texte: "3 expéditions : grands nombres, décimaux, fractions, mesures, géométrie et données.",
    duree: "15 jours · corrigé en ligne · 23 pages",
  },
  {
    id: "cm2-pdf", img: "/cahier-vacances/cm2/apercu.webp", href: "/cahier-vacances/cm2/mon-cahier-de-vacances-cm2.pdf", emoji: "🕵️",
    grad: "from-slate-600 to-indigo-800", niveau: "Élèves de CM2 · vers la 6e", titre: "Mon cahier du CM2",
    texte: "3 missions d'agent secret : nombres, fractions, calcul, proportionnalité, mesures, géométrie et codes à décoder.",
    duree: "15 jours · corrigé en ligne · 23 pages",
  },
  {
    id: "6e-pdf", img: "/cahier-vacances/6e-maths/apercu.webp", href: "/cahier-vacances/6e-maths/mon-cahier-de-vacances-6e.pdf", emoji: "🎮",
    grad: "from-violet-500 to-purple-700", niveau: "6e · reprendre confiance", titre: "Mon cahier de 6e",
    texte: "Comme un jeu vidéo : fractions, chances, symétrie en pixel art, tables, divisions, Scratch, cubes en 3D.",
    duree: "21 niveaux · corrigé en ligne · 29 pages",
  },
  {
    id: "5e-pdf", img: "/cahier-vacances/5e/apercu.webp", href: "/cahier-vacances/5e/mon-cahier-de-vacances-5e.pdf", emoji: "🧱",
    grad: "from-amber-500 to-orange-700", niveau: "Élèves de 5e · vers la 4e", titre: "Mon cahier de 5e",
    texte: "4 mondes, 4 boss : jeu vidéo, surf à La Réunion, basket et musique. Relatifs, fractions, pourcentages, calcul littéral, angles, symétrie centrale, volumes et Scratch.",
    duree: "16 niveaux · corrigé en ligne · 25 pages",
  },
  {
    id: "4e-pdf", img: "/cahier-vacances/4e/apercu.webp", href: "/cahier-vacances/4e/mon-cahier-de-vacances-4e.pdf", emoji: "🎧",
    grad: "from-pink-500 to-rose-700", niveau: "Élèves de 4e · vers la 3e", titre: "Mon cahier de 4e",
    texte: "4 mondes, 4 boss : musique, jeux vidéo, basket et surf à La Réunion. Puissances, équations, Pythagore, Thalès, cosinus, pourcentages, stats et probas.",
    duree: "16 niveaux · corrigé en ligne · 25 pages",
  },
  {
    id: "3e-pdf", img: "/cahier-vacances/3e/apercu.webp", href: "/cahier-vacances/3e/mon-cahier-de-vacances-3e.pdf", emoji: "🏄",
    grad: "from-sky-700 to-slate-900", niveau: "Élèves de 3e · vers la seconde", titre: "Mon cahier de 3e",
    texte: "Mission brevet en 4 missions : surf à La Réunion, basket, musique et jeux vidéo. Pythagore, Thalès, trigo, équations, fonctions, volumes, stats et probas.",
    duree: "16 jours · corrigé en ligne · 25 pages",
  },
];

/* ⭐ 17/12/2026, Frédéric : « non pas maths mais maths et français ». De la Petite section à
   la 3e, chaque classe a DEUX cahiers : maths seul, et maths + français (une feuille par
   jour, maths au recto, français au verso ; `python manim/cahier_mf_<classe>.py`). */
const MATHS_FRANCAIS = ["ps", "ms", "gs", "cp", "ce1", "ce2", "cm1", "cm2", "6e", "5e", "4e", "3e"];

/* Les adresses d'un cahier : le dossier vient de `href`, la classe de `id` (« gs-pdf »). */
function liens(c: (typeof PDFS)[number]) {
  const dossier = c.href.slice(0, c.href.lastIndexOf("/"));
  const classe = c.id.replace("-pdf", "");
  const mf = MATHS_FRANCAIS.includes(classe);
  return {
    // Le premier cahier du CP mêle déjà des sons et de la lecture aux maths : pas « Maths ».
    nom: classe === "cp" ? "Une page par jour" : classe === "noel" ? "Le corrigé" : "Maths",
    mathsFrancais: mf ? `${dossier}/mon-cahier-maths-francais-${classe}.pdf` : null,
    corrige: `${dossier}/corrige-${classe}.pdf`,
    corrigeMathsFrancais: mf ? `${dossier}/corrige-maths-francais-${classe}.pdf` : null,
  };
}

/* Les ancres des tuiles de l'accueil (12/12/2026, `ACCES_CAHIERS`) : la première
   carte de chaque groupe porte l'ancre du groupe. */
const ANCRES: Record<string, string> = {
  "vers-le-cp": "ecole",
  "vers-la-5e": "college",
  "vers-la-premiere": "lycee",
};

export default function CahiersVacancesIndexPage() {
  return (
    <main className="min-h-screen bg-[#f8f6ff] text-slate-800">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <Link
          href="/fiches-cours"
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour
        </Link>

        {/* En-tête */}
        <header className="mt-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-amber-700">
            <Sparkles className="h-4 w-4" />
            À imprimer · gratuit · de la Petite section au Bac
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Les cahiers de vacances EleveAI
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base font-semibold leading-7 text-slate-600">
            Pour les vacances de Noël comme pour l&apos;été : une page par jour,
            des défis pour les champions et les corrigés, avec Ti Margo le
            margouillat. 🦎
          </p>
        </header>

        {/* ⭐ Les cahiers en PDF (15/12/2026), au graphisme du cahier de Noël que les
            élèves ont ADORÉ : `python manim/cahier_noel_ulis.py`, `cahier_cp_vacances.py`,
            `cahier_6e_vacances.py`. Côte à côte pour ne pas repousser les classes trop bas.
            ⭐ 17/12 : deux boutons par classe, maths et maths + français.
            ⚠️ Des <a> et non des Link : ce sont des fichiers statiques. `id="noel"` sert
            aux tuiles de l'accueil (`ACCES_CAHIERS`). */}
        <section className="mt-10" aria-labelledby="titre-pdf">
          <h2 id="titre-pdf" className="flex items-center gap-2 text-xl font-black text-slate-900">
            <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
              Nouveau
            </span>
            Les cahiers PDF, testés en classe
          </h2>
          <p className="mt-1 text-sm font-semibold text-slate-600">
            Une page par jour, de gros caractères, des étoiles à colorier, une médaille par semaine et
            un diplôme à la fin. De la Petite section à la 3e, tu choisis : maths seules, ou maths et
            français (une feuille par jour, recto verso).
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PDFS.map((c) => {
              const l = liens(c);
              return (
                <article
                  key={c.id}
                  id={c.id}
                  className={`group relative flex scroll-mt-24 flex-col overflow-hidden rounded-3xl bg-gradient-to-br ${c.grad} p-5 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
                >
                  <div className="pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/25 blur-2xl" />
                  {/* ⭐ 15/12 « fais des belles images sur le hub » : couverture + une page
                      + la médaille en éventail (`python manim/cahier_apercus.py`, fond transparent). */}
                  <a href={c.href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.img}
                      alt=""
                      width={900}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="relative z-10 -mx-3 -mt-2 aspect-[900/640] w-[calc(100%+1.5rem)] max-w-none drop-shadow-xl transition-transform duration-300 group-hover:-rotate-1 group-hover:scale-105"
                    />
                  </a>
                  <span className="relative z-10 mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/25 px-3 py-1 text-[11px] font-black uppercase tracking-wider">
                    <span className="text-base leading-none" aria-hidden="true">{c.emoji}</span>
                    {c.niveau}
                  </span>
                  <h3 className="relative z-10 mt-2 text-xl font-black leading-tight drop-shadow-sm">{c.titre}</h3>
                  <p className="relative z-10 mt-1 flex-1 text-sm font-semibold leading-snug text-white/90">{c.texte}</p>
                  <p className="relative z-10 mt-3 text-[11px] font-black uppercase tracking-wider text-white/80">{c.duree}</p>
                  <div className="relative z-10 mt-3 flex flex-col gap-2">
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener"
                      aria-label={`${c.titre}${c.id === "noel" ? "" : `, ${l.nom.toLowerCase()}`} : ouvrir le PDF`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-slate-900 shadow-md transition hover:bg-slate-100"
                    >
                      <Download className="h-4 w-4" />
                      {l.mathsFrancais ? l.nom : "Ouvrir le PDF"}
                    </a>
                    {l.mathsFrancais && (
                      <a
                        href={l.mathsFrancais}
                        target="_blank"
                        rel="noopener"
                        aria-label={`${c.titre}, maths et français : ouvrir le PDF`}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-violet-700 px-4 py-2 text-sm font-black text-white shadow-md ring-2 ring-white transition hover:bg-violet-800"
                      >
                        <Download className="h-4 w-4" />
                        Maths + français
                      </a>
                    )}
                  </div>
                  {/* ⭐ 15/12 : les corrigés EN LIGNE seulement (le cahier imprimé n'a pas les réponses ;
                      sa dernière feuille a un QR vers son corrigé). Chaque corrigé finit par « Et
                      maintenant ? » → QR du Coach (utm_source=cahier) : cahier → corrigé → Coach. */}
                  <p className="relative z-10 mt-3 text-xs font-bold text-white">
                    {c.id !== "noel" && "Corrigés : "}
                    <a href={l.corrige} target="_blank" rel="noopener" className="underline underline-offset-2">
                      {c.id === "noel" ? l.nom : l.nom.toLowerCase()}
                    </a>
                    {l.corrigeMathsFrancais && (
                      <>
                        {" · "}
                        <a href={l.corrigeMathsFrancais} target="_blank" rel="noopener" className="underline underline-offset-2">
                          maths + français
                        </a>
                      </>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <h2 className="mt-12 text-xl font-black text-slate-900">Les cahiers en ligne, classe par classe</h2>
        <p className="mt-1 text-sm font-semibold text-slate-600">
          Une page par jour : maths, français, un mot, un geste numérique et un défi, avec les corrigés.
        </p>

        {/* Cartes des cahiers.
            ⚠️ `LienPrefetchSurvol` ET NON `Link` : 15 cartes préchargées d'office,
            c'était ~1,1 Mo par visite et 15 lectures ISR facturées pour un seul
            cahier ouvert — en plus de rendre les chiffres par cahier illisibles
            dans Vercel. Le composant précharge au survol. Voir son en-tête. */}
        <section className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cahiers.map((c) => (
            <div key={c.slug} id={ANCRES[c.slug]} className="flex scroll-mt-24">
            <LienPrefetchSurvol
              href={`/cahier-vacances/${c.slug}`}
              className={`group relative flex w-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br ${c.grad} p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:rotate-[-1.5deg] hover:scale-[1.03] hover:shadow-2xl`}
            >
              <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/25 blur-2xl" />
              <div className="relative z-10 flex items-start justify-between gap-3">
                <span className="inline-block rounded-full bg-white/25 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white backdrop-blur-sm">
                  {c.niveau}
                </span>
                <span
                  className="text-5xl drop-shadow-md transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125"
                  aria-hidden="true"
                >
                  {c.emoji}
                </span>
              </div>
              <h2 className="relative z-10 mt-4 text-2xl font-black drop-shadow-sm">{c.titre}</h2>
              <p className="relative z-10 mt-1 flex-1 text-sm font-semibold leading-snug text-white/90">{c.theme}</p>
              <p className="relative z-10 mt-3 text-[11px] font-black uppercase tracking-wider text-white/80">
                {c.duree ?? "30 jours · 6 semaines"} · corrigés inclus
              </p>
              <span className="relative z-10 mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-black text-slate-900 shadow-md transition-all group-hover:gap-3">
                <Download className="h-4 w-4" />
                Ouvrir &amp; imprimer
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </LienPrefetchSurvol>
            </div>
          ))}
        </section>

        {/* Bandeau infos */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5">
            <Printer className="mt-0.5 h-6 w-6 shrink-0 text-teal-500" />
            <div>
              <h3 className="text-base font-black text-slate-900">À imprimer en 1 clic</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Ouvre le cahier, clique sur « Télécharger en PDF » : chaque jour
                tient sur une page A4, et les corrigés sont à la fin.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-5">
            <Heart className="mt-0.5 h-6 w-6 shrink-0 text-orange-500" />
            <div>
              <h3 className="text-base font-black text-slate-900">Un cahier solidaire</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Gratuit pour les élèves : en l&apos;utilisant, tu participes à
                offrir l&apos;accès à EleveAI à un élève qui n&apos;en a pas les
                moyens. Merci&nbsp;!
              </p>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-lg font-black italic text-teal-600">
          Chaque jour, un pas de plus vers la réussite !
        </p>
      </div>
    </main>
  );
}
