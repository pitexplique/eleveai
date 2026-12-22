// ─── /maternelle : les trois portes du coach de maternelle ────────────────────
// ⭐ 16/12/2026. Frédéric : « lance la classe MS et PS dans le coach », puis « on
// pourrait faire un lien maternelle ». La page n'a pas d'exercices à elle : chaque
// porte ouvre le VRAI coach (PS, MS ou GS), un seul moteur à entretenir.
// Elle s'adresse au PARENT (l'enfant ne lit pas) : quel âge, combien de temps,
// et quoi faire après sans écran. Plan : manim/PLAN-petite-moyenne-section.md.
// ⛔ Ne pas écrire « le seul site » ; ne rien vendre ici avant fin janvier 2027.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildKnowledgeGsMaths } from "@/lib/tutor-v4/knowledge/maths/gs/buildKnowledgeGs";
import { buildKnowledgeMsMaths } from "@/lib/tutor-v4/knowledge/maths/ms/buildKnowledgeMs";
import { buildKnowledgePsMaths } from "@/lib/tutor-v4/knowledge/maths/ps/buildKnowledgePs";
import { toutesLesVideos } from "@/lib/videos/r2";

export const metadata: Metadata = {
  title: "Maternelle : petite, moyenne et grande section",
  description:
    "Les premières maths en maternelle, de 3 à 5 ans : des questions lues à voix haute, des dessins à toucher, rien à lire. Petite, moyenne et grande section.",
  alternates: { canonical: "/maternelle" },
};

const PORTES = [
  {
    classe: "ps", age: "3 ans", nom: "Petite section", fond: "bg-amber-100", bord: "border-amber-300", bouton: "bg-amber-400 text-amber-950 group-hover:bg-amber-300",
    points: 3, quoi: "Deux dessins, on touche le bon. Les nombres jusqu'à trois, parfois quatre.", duree: "5 minutes", pack: buildKnowledgePsMaths,
  },
  {
    classe: "ms", age: "4 ans", nom: "Moyenne section", fond: "bg-sky-100", bord: "border-sky-300", bouton: "bg-sky-600 text-white group-hover:bg-sky-500",
    points: 4, quoi: "Trois dessins au choix. Les nombres jusqu'à six, les formes, les colliers à continuer.", duree: "5 à 10 minutes", pack: buildKnowledgeMsMaths,
  },
  {
    classe: "gs", age: "5 ans", nom: "Grande section", fond: "bg-emerald-100", bord: "border-emerald-300", bouton: "bg-emerald-600 text-white group-hover:bg-emerald-500",
    points: 5, quoi: "Les nombres jusqu'à dix, les petits problèmes, les jours et les mois. En route vers le CP.", duree: "10 minutes", pack: buildKnowledgeGsMaths,
  },
] as const;

const SANS_ECRAN = [
  { titre: "À table", texte: "« Mets une cuillère pour chacun. » Il en manque une ? Il va la chercher." },
  { titre: "Dans l'escalier", texte: "On compte les marches à voix haute, en montant. Et demain, on recommence." },
  { titre: "Au marché", texte: "« Donne-moi trois pommes. » Il les pose une par une dans le sac." },
];

export default function MaternellePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 via-sky-50 to-lime-100 text-slate-900">
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:pt-12">
        <header className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-8 sm:text-left">
          <Image src="/ti-margo/animations/salut.png" alt="Ti Margo dit bonjour" width={190} height={190} priority className="h-36 w-auto sm:h-48" />
          <div>
            <h1 className="text-balance text-3xl font-black leading-tight sm:text-5xl">Les maths de la maternelle</h1>
            <p className="mt-3 max-w-xl text-lg text-slate-700">Le coach parle, votre enfant écoute et touche un dessin. Rien à lire, rien à écrire.</p>
          </div>
        </header>

        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {PORTES.map((p) => {
            const pack = p.pack();
            return (
              <li key={p.classe}>
                <Link
                  href={`/coach-ia/maths?classe=${p.classe}`}
                  className={`group flex h-full flex-col rounded-3xl border-4 ${p.bord} ${p.fond} p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-sky-700`}
                >
                  <span className="text-5xl font-black leading-none">{p.age}</span>
                  <span className="mt-2 text-xl font-bold">{p.nom}</span>
                  <span className="mt-4 flex justify-center gap-2" aria-hidden="true">
                    {Array.from({ length: p.points }, (_, i) => (
                      <span key={i} className="h-5 w-5 rounded-full bg-slate-800" />
                    ))}
                  </span>
                  <span className="mt-4 flex-1 text-base text-slate-700">{p.quoi}</span>
                  <span className="mt-3 text-sm font-semibold text-slate-600">
                    {pack.notions.length} thèmes, {pack.microSkills.length} petits jeux
                  </span>
                  <span className={`mt-4 rounded-2xl px-4 py-3 text-lg font-black transition ${p.bouton}`}>On joue</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <section className="mt-12 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-black">Pour les parents</h2>
          <p className="mt-3 max-w-3xl text-lg text-slate-700">
            Restez à côté de votre enfant, de temps en temps et pas longtemps : une série suffit. S&apos;il se trompe, le coach lui montre, et on recommence. S&apos;il n&apos;a plus envie, on
            arrête.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-slate-700">
            {PORTES.map((p) => (
              <li key={p.classe}>
                <strong>{p.age}</strong> : {p.duree}
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-xl font-black">Et après, sans écran</h3>
          <ul className="mt-3 grid gap-5 sm:grid-cols-3">
            {SANS_ECRAN.map((s) => (
              <li key={s.titre}>
                <p className="font-bold">{s.titre}</p>
                <p className="mt-1 text-slate-700">{s.texte}</p>
              </li>
            ))}
          </ul>

          {/* 22/12/2026 : la page ne menait pas aux films (« on a PS et GS »). */}
          <h3 className="mt-8 text-xl font-black">Les dessins animés de Ti Margo</h3>
          <p className="mt-2 max-w-3xl text-slate-700">Un petit film par jeu du coach : une histoire, une question, et votre enfant répond à voix haute.</p>
          <p className="mt-3 flex flex-wrap gap-3">
            {PORTES.map((p) => {
              const films = toutesLesVideos().filter((v) => v.fichier.startsWith(`${p.classe}/`) && !v.short).length;
              return films > 0 ? (
                <Link key={p.classe} href={`/video/classe/${p.classe}`} className={`rounded-2xl border-2 ${p.bord} ${p.fond} px-4 py-2 font-bold hover:shadow`}>
                  {p.nom} : {films} films
                </Link>
              ) : null;
            })}
          </p>

          <h3 className="mt-8 text-xl font-black">Des cartes en dessins, à imprimer</h3>
          <p className="mt-2 max-w-3xl text-slate-700">Un thème par carte, de grands dessins, une phrase courte que vous lisez. À coller au mur ou à regarder ensemble.</p>
          <p className="mt-3 flex flex-wrap gap-3">
            {PORTES.map((p) => (
              <Link key={p.classe} href={`/cartes-mentales#${p.classe}`} className={`rounded-2xl border-2 ${p.bord} ${p.fond} px-4 py-2 font-bold hover:shadow`}>
                {p.nom}
              </Link>
            ))}
          </p>
          <p className="mt-8 text-sm text-slate-600">
            Les questions suivent le programme officiel de l&apos;école maternelle (Bulletin officiel du 31 octobre 2024). C&apos;est l&apos;âge qui guide, pas la classe : un enfant de 4 ans
            peut très bien commencer par la porte « 3 ans ».
          </p>
        </section>
      </div>
    </main>
  );
}
