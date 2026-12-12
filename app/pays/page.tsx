// /pays — tous les pays d'un coup (12/12/2026, Frédéric : « faire comme tu
// dis, eleveai.fr/pays, et là il y a tous les pays »). Jusque-là /pays donnait
// une 404. Une carte par pays, ses classes prêtes en liens (les mêmes adresses
// que le sitemap, /pays/<pays>/<classe>), la France en tête vers son coach.
// La liste suit PAYS de lib/programmes-pays : un pays ajouté entre seul ici.

import type { Metadata } from "next";
import Link from "next/link";
import { CLASSES_PAYS, PAYS, programmesDuPays } from "@/lib/programmes-pays/pays";
import { EN_PAYS, NOM_COURT, hrefClassePays } from "./[pays]/vue-pays";

export const metadata: Metadata = {
  title: "Maths en français dans le monde : programmes du Sénégal, du Maroc, de Suisse, de Belgique, du Québec et de Côte d'Ivoire",
  description:
    "Le programme officiel de mathématiques de chaque pays francophone, classe par classe : Sénégal, Côte d'Ivoire, Maroc, Suisse romande, Belgique, Québec et France. Pour chaque notion, des exercices corrigés, une fiche de cours et des vidéos, vérifiées par un professeur.",
  alternates: { canonical: "/pays" },
};

export default function PaysIndex() {
  return (
    <main className="min-h-screen bg-[#f5f8ef] px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold tracking-tight text-orange-500 sm:text-5xl">Les maths en français, pays par pays</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
          Choisis ton pays, puis ta classe : le programme officiel, point par point, avec pour chaque notion des
          exercices corrigés, une fiche de cours et des vidéos.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="flex items-center gap-2 text-xl font-bold text-teal-700">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/drapeaux/france.svg" alt="" width={28} height={21} className="h-[21px] w-7 rounded-[3px] object-cover ring-1 ring-black/10" />
              <Link prefetch={false} href="/coach-ia/maths" className="hover:underline">
                Maths en France
              </Link>
            </h2>
            <p className="mt-3 text-sm text-slate-600">Du CP à la Terminale : le coach, ses vidéos et ses fiches.</p>
          </section>

          {PAYS.map((info) => {
            const pretes = new Set(programmesDuPays(info.slug).map((p) => p.cle));
            const groupes = CLASSES_PAYS[info.slug]
              .map((g) => ({ ...g, classes: g.classes.filter((c) => pretes.has(c.cle)) }))
              .filter((g) => g.classes.length > 0);
            return (
              <section key={info.slug} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <h2 className="flex items-center gap-2 text-xl font-bold text-teal-700">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/drapeaux/${info.slug}.svg`} alt="" width={28} height={21} className="h-[21px] w-7 rounded-[3px] object-cover ring-1 ring-black/10" />
                  <Link prefetch={false} href={`/pays/${info.slug}`} className="hover:underline">
                    Maths {EN_PAYS[info.slug] ?? NOM_COURT[info.slug] ?? info.nom}
                  </Link>
                </h2>
                {groupes.map((g) => (
                  <div key={g.titre} className="mt-3">
                    <span className="text-[11px] font-black uppercase tracking-wide text-slate-400">{g.titre}</span>
                    <ul className="mt-1 flex flex-wrap gap-1.5">
                      {g.classes.map((c) => (
                        <li key={c.cle}>
                          <Link
                            prefetch={false}
                            href={hrefClassePays(info.slug, c.cle)}
                            className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-bold text-orange-500 transition hover:bg-orange-50"
                          >
                            {c.court}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
