import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, Heart, Printer, Sparkles } from "lucide-react";
import LienPrefetchSurvol from "@/components/LienPrefetchSurvol";

export const metadata: Metadata = {
  title: "Cahiers de vacances à imprimer (PDF gratuit) — CM2, 6e, 5e",
  description:
    "Les cahiers de vacances gratuits d'EleveAI, à imprimer : une page par jour pendant 6 semaines (maths, français, vocabulaire, gestes numériques et défis), avec les corrigés. Du CM1 à la 5e, un voyage à La Réunion avec Ti Margo le margouillat.",
  keywords: [
    "cahier de vacances à imprimer",
    "cahier de vacances PDF gratuit",
    "cahier de vacances CM2",
    "cahier de vacances 6e",
    "cahier de vacances 5e",
    "réviser l'été",
    "cahier de vacances La Réunion",
    "EleveAI",
  ],
  alternates: { canonical: "/cahier-vacances" },
  openGraph: {
    title: "Cahiers de vacances à imprimer (PDF gratuit) — EleveAI",
    description:
      "Une page par jour pendant 6 semaines : maths, français, vocabulaire et défis, à imprimer avec les corrigés. Du CM1 à la 5e, avec Ti Margo.",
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
            Spécial été · à imprimer · gratuit
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Les cahiers de vacances EleveAI
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base font-semibold leading-7 text-slate-600">
            Une page par jour pendant 6 semaines : maths, français, un mot, un
            geste numérique et un défi — avec, chaque jour, un défi ★★★★★ pour
            les champions. Le tout à imprimer, corrigés inclus, et un voyage à
            La Réunion avec Ti Margo le margouillat. 🦎
          </p>
        </header>

        {/* Le cahier de Noël (12/12/2026) : 6e ULIS / niveau CP-CE1, un PDF direct
            (`python manim/cahier_noel_ulis.py`). ⚠️ Un <a> et non un Link : c'est un
            fichier statique, le routeur ne doit pas tenter d'y naviguer. */}
        <a
          id="noel"
          href="/cahier-vacances/noel-ulis/mon-cahier-de-noel.pdf"
          target="_blank"
          rel="noopener"
          className="group relative mt-10 flex scroll-mt-24 flex-col gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 to-green-700 p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:flex-row sm:items-center"
        >
          <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/25 blur-2xl" />
          <span className="relative z-10 text-6xl drop-shadow-md" aria-hidden="true">🎄</span>
          <div className="relative z-10 flex-1">
            <span className="inline-block rounded-full bg-white/25 px-3 py-1 text-[11px] font-black uppercase tracking-wider">
              Spécial Noël · niveau CP-CE1 · ULIS
            </span>
            <h2 className="mt-2 text-2xl font-black drop-shadow-sm">Mon cahier de vacances de Noël</h2>
            <p className="mt-1 text-sm font-semibold leading-snug text-white/90">
              Pour réussir et prendre confiance : compter, ajouter, les formes, les euros, l&apos;heure,
              tracer les lettres en cursive et lire ses premiers mots, avec Ti Margo. Une médaille
              chaque semaine et un diplôme à la fin.
            </p>
            <p className="mt-2 text-[11px] font-black uppercase tracking-wider text-white/80">
              24 jours · 6 semaines · 33 pages
            </p>
          </div>
          <span className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-black text-slate-900 shadow-md">
            <Download className="h-4 w-4" />
            Ouvrir le PDF
          </span>
        </a>

        {/* Le cahier du CP en PDF (15/12/2026), même gabarit que celui de Noël :
            `python manim/cahier_cp_vacances.py`. */}
        <a
          id="cp-pdf"
          href="/cahier-vacances/cp/mon-cahier-de-vacances-cp.pdf"
          target="_blank"
          rel="noopener"
          className="group relative mt-6 flex scroll-mt-24 flex-col gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 to-blue-700 p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:flex-row sm:items-center"
        >
          <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/25 blur-2xl" />
          <span className="relative z-10 text-6xl drop-shadow-md" aria-hidden="true">🌻</span>
          <div className="relative z-10 flex-1">
            <span className="inline-block rounded-full bg-white/25 px-3 py-1 text-[11px] font-black uppercase tracking-wider">
              À imprimer · élèves de CP · vers le CE1
            </span>
            <h2 className="mt-2 text-2xl font-black drop-shadow-sm">Mon cahier de vacances du CP</h2>
            <p className="mt-1 text-sm font-semibold leading-snug text-white/90">
              Le jardin, la forêt, la mer : un badge par jour. Calculs, doubles, l&apos;heure, les euros,
              les sons (ou, on, ch, oi…), de petites histoires à lire et la cursive, avec Ti Margo.
            </p>
            <p className="mt-2 text-[11px] font-black uppercase tracking-wider text-white/80">
              15 jours · 3 semaines · 21 pages
            </p>
          </div>
          <span className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-black text-slate-900 shadow-md">
            <Download className="h-4 w-4" />
            Ouvrir le PDF
          </span>
        </a>

        {/* Le cahier de 6e en PDF (15/12/2026) pour les 6e en difficulté : thème jeu vidéo
            et vélo, nombres, fractions, probabilités, symétrie centrale.
            `python manim/cahier_6e_vacances.py`. */}
        <a
          id="6e-pdf"
          href="/cahier-vacances/6e-maths/mon-cahier-de-vacances-6e.pdf"
          target="_blank"
          rel="noopener"
          className="group relative mt-6 flex scroll-mt-24 flex-col gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-violet-500 to-purple-700 p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:flex-row sm:items-center"
        >
          <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/25 blur-2xl" />
          <span className="relative z-10 text-6xl drop-shadow-md" aria-hidden="true">🎮</span>
          <div className="relative z-10 flex-1">
            <span className="inline-block rounded-full bg-white/25 px-3 py-1 text-[11px] font-black uppercase tracking-wider">
              À imprimer · élèves de 6e · reprendre confiance
            </span>
            <h2 className="mt-2 text-2xl font-black drop-shadow-sm">Mon cahier de vacances de 6e</h2>
            <p className="mt-1 text-sm font-semibold leading-snug text-white/90">
              Comme un jeu vidéo : 3 mondes, 15 niveaux et 6 niveaux secrets. La droite graduée, les
              fractions (roues de vélo, pizzas, batteries), les chances avec les billes et les dés, la
              symétrie centrale en pixel art, les tables, les divisions, Scratch et les cubes en 3D.
            </p>
            <p className="mt-2 text-[11px] font-black uppercase tracking-wider text-white/80">
              21 niveaux · 3 mondes · corrigés à la fin · 33 pages
            </p>
          </div>
          <span className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-black text-slate-900 shadow-md">
            <Download className="h-4 w-4" />
            Ouvrir le PDF
          </span>
        </a>
        <p className="mt-2 text-right text-sm font-semibold text-slate-600">
          <a
            href="/cahier-vacances/6e-maths/corrige-6e.pdf"
            target="_blank"
            rel="noopener"
            className="underline decoration-violet-400 underline-offset-4 hover:text-violet-700"
          >
            Le corrigé seul (6 pages, pour l&apos;enseignant ou les parents)
          </a>
        </p>

        {/* Cartes des cahiers.
            ⚠️ `LienPrefetchSurvol` ET NON `Link` : 15 cartes préchargées d'office,
            c'était ~1,1 Mo par visite et 15 lectures ISR facturées pour un seul
            cahier ouvert — en plus de rendre les chiffres par cahier illisibles
            dans Vercel. Le composant précharge au survol. Voir son en-tête. */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
