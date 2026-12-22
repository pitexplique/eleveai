// app/plan-du-site/page.tsx — LE PLAN DU SITE POUR LES VISITEURS (22/12/2026).
// Frédéric : « 1 2 et 3 ». Une AED disait le site introuvable sur Google (16/12) : cette
// page donne, depuis le pied de TOUTES les pages, un lien vers chaque classe et chaque
// notion. Le plan pour les robots reste app/sitemap.ts ; celui-ci se lit.
// ⚠️ Tout est CALCULÉ depuis les mêmes listes que l'accueil et le coach : une classe ou
// une notion ajoutée apparaît ici sans retoucher la page.

import type { Metadata } from "next";
import Link from "next/link";
import { DOSSIER_VIDEO } from "@/app/accueil/AccueilCeo";
import { CLASSES_COACH } from "@/components/accueil/CoachChoisisTaClasse";
import { ACCES_DIRECTS } from "@/components/accueil/TuilesAcces";
import { hrefClassePays } from "@/app/pays/[pays]/vue-pays";
import { PROGRAMME_CLASSES, listerNotionsAvecPage } from "@/lib/programme";
import { CLASSES_PAYS, PAYS, programmesDuPays } from "@/lib/programmes-pays/pays";

export const metadata: Metadata = {
  title: "Plan du site",
  description:
    "Toutes les pages d'EleveAI, classe par classe, de la petite section à la Terminale : le coach de maths, les vidéos, les exercices, les cahiers de vacances et chaque notion du programme.",
  alternates: { canonical: "/plan-du-site" },
};

const MATERNELLE = [
  { slug: "ps", label: "Petite section" },
  { slug: "ms", label: "Moyenne section" },
  { slug: "gs", label: "Grande section" },
];

const AUTRES: { titre: string; liens: [string, string][] }[] = [
  {
    titre: "S'entraîner",
    liens: [
      ["/coach-ia/maths", "Le coach de maths"],
      ["/coach-brevet", "Le coach du brevet"],
      ["/coach-bac-spe", "Le coach du bac (spé maths)"],
      ["/coach-ia/francais", "Le coach de français"],
      ["/coach-ia/english-maths", "Les maths en anglais"],
      ["/coach-ia/espagnol", "Le coach d'espagnol"],
      ["/video", "Toutes les vidéos"],
      ...ACCES_DIRECTS.filter((a) => a.href !== "/video").map((a): [string, string] => [a.href, a.label]),
      ["/cartes-mentales", "Cartes mentales"],
      ["/defis-du-jour", "Défis du jour"],
      ["/tables-de-multiplication", "Tables de multiplication"],
      ["/calcul-rapide", "Calcul rapide"],
    ],
  },
  {
    titre: "À imprimer",
    liens: [
      ["/cahier-vacances", "Cahiers de vacances (PDF gratuits)"],
      ["/fiches-exercices", "Feuilles d'exercices corrigés"],
      ["/fiches-cours", "Fiches de cours"],
      ["/fiches-ecriture", "La belle écriture en cursive"],
    ],
  },
  {
    titre: "Parents et professeurs",
    liens: [
      ["/maternelle", "Maternelle : 3, 4 et 5 ans"],
      ["/espace-parents", "Espace parents"],
      ["/espace-profs", "Espace professeurs"],
      ["/seances", "En classe avec EleveAI"],
      ["/tarifs", "Tarifs"],
      ["/avis", "Avis"],
    ],
  },
  {
    titre: "EleveAI",
    liens: [
      ["/accueil", "Accueil"],
      ["/pourquoi-eleveai", "Pourquoi EleveAI"],
      ["/qui-sommes-nous", "Qui sommes-nous"],
      ["/blog", "Blog"],
      ["/faq", "Questions fréquentes"],
      ["/contact", "Contact"],
      ["/mentions-legales", "Mentions légales"],
    ],
  },
];

const lien = "text-sky-700 underline-offset-2 hover:underline";

export default function PlanDuSitePage() {
  const notions = listerNotionsAvecPage();
  const parClasse = PROGRAMME_CLASSES.map((c) => ({
    ...c,
    notions: notions.filter((n) => n.classeSlug === c.slug),
  }));

  // Les pays (22/12/2026, Frédéric : « 2 3 4 5 6 ») : les classes dans l'ordre de l'école
  // (CLASSES_PAYS), seulement celles qui ont une matrice ; une classe grisée n'a pas de page.
  const pays = PAYS.map((p) => {
    const pretes = new Set(programmesDuPays(p.slug).map((m) => m.cle));
    return {
      ...p,
      groupes: CLASSES_PAYS[p.slug]
        .map((g) => ({ titre: g.titre, classes: g.classes.filter((c) => pretes.has(c.cle)) }))
        .filter((g) => g.classes.length > 0),
    };
  });

  return (
    <main className="min-h-screen bg-white text-slate-900 [color-scheme:light]">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:pt-12">
        <h1 className="text-3xl font-black sm:text-5xl">Plan du site</h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-700">
          Tout EleveAI sur une page, de la petite section à la Terminale. Choisis ta classe, puis ta notion.
        </p>

        <section className="mt-8" aria-labelledby="plan-coach">
          <h2 id="plan-coach" className="text-2xl font-black">Le coach de maths, par classe</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {CLASSES_COACH.map((c) => (
              <li key={c.slug}>
                <Link href={`/coach-ia/maths?classe=${c.slug}`} className="block rounded-xl bg-emerald-600 px-3 py-2 font-black text-white hover:bg-emerald-500">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="plan-maternelle">
          <h2 id="plan-maternelle" className="text-2xl font-black">Maternelle</h2>
          <ul className="mt-3 grid gap-4 sm:grid-cols-3">
            {MATERNELLE.map((m) => (
              <li key={m.slug} className="rounded-lg border border-emerald-300 p-4">
                <h3 className="text-xl font-black text-emerald-800">{m.label}</h3>
                <ul className="mt-2 space-y-1">
                  <li><Link href={`/coach-ia/maths?classe=${m.slug}`} className={lien}>Le coach, sans rien lire</Link></li>
                  <li><Link href={`/video/classe/${m.slug}`} className={lien}>Dessins animés de Ti Margo</Link></li>
                  <li><Link href={`/cartes-mentales#${m.slug}`} className={lien}>Cartes en dessins</Link></li>
                  <li><Link href={`/cahier-vacances#${m.slug}-pdf`} className={lien}>Cahier de vacances</Link></li>
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="plan-classes">
          <h2 id="plan-classes" className="text-2xl font-black">Du CP à la Terminale : chaque notion</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {parClasse.map((c) => (
              <div key={c.slug} className="rounded-lg border border-slate-300 p-4">
                <h3 className="text-xl font-black">
                  <Link href={`/programme/${c.slug}`} className="hover:underline">{c.label}</Link>
                </h3>
                <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm font-bold">
                  <Link href={`/coach-ia/maths?classe=${c.slug}`} className={lien}>Coach</Link>
                  <Link href={`/video/classe/${DOSSIER_VIDEO[c.slug] ?? c.slug}`} className={lien}>Vidéos</Link>
                  <Link href={`/fiches-exercices?classe=maths-${c.slug}`} className={lien}>Exercices</Link>
                  {c.cahierSlug && <Link href={`/cahier-vacances/${c.cahierSlug}`} className={lien}>Cahier de vacances</Link>}
                </p>
                {c.notions.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm">
                    {c.notions.map((n) => (
                      <li key={`${n.matiere}/${n.notionSlug}`}>
                        <Link href={`/programme/${n.classeSlug}/${n.matiere}/${n.notionSlug}`} className={lien}>
                          {n.label}
                        </Link>
                        {n.matiere === "francais" && <span className="text-slate-500"> (français)</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10" aria-labelledby="plan-pays">
          <h2 id="plan-pays" className="text-2xl font-black">Les maths en français dans le monde</h2>
          <p className="mt-1 max-w-3xl text-slate-700">
            Le programme officiel de chaque pays, classe par classe, avec le coach qui le travaille.
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pays.map((p) => (
              <div key={p.slug} className="rounded-lg border border-slate-300 p-4">
                <h3 className="text-xl font-black">
                  <Link href={`/pays/${p.slug}`} className="hover:underline">{p.nom}</Link>
                </h3>
                <dl className="mt-2 space-y-1 text-sm">
                  {p.groupes.map((g) => (
                    <div key={g.titre} className="flex flex-wrap gap-x-3 gap-y-1">
                      <dt className="font-bold text-slate-600">{g.titre} :</dt>
                      {g.classes.map((c) => (
                        <dd key={c.cle} className="font-bold">
                          <Link href={hrefClassePays(p.slug, c.cle)} className={lien}>{c.court}</Link>
                        </dd>
                      ))}
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUTRES.map((g) => (
            <section key={g.titre} aria-label={g.titre}>
              <h2 className="text-xl font-black">{g.titre}</h2>
              <ul className="mt-2 space-y-1">
                {g.liens.map(([href, label]) => (
                  <li key={href}><Link href={href} className={lien}>{label}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
