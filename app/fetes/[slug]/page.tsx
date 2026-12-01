// /fetes/[slug] — une fête de l'île avec Ti Margo (gabarit commun, 28/11/2026).
// Données : lib/fetes/fetes.ts. ⛔ Culturel et festif, jamais religieux ; gratuit.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { FETES, FETE_PAR_SLUG } from "@/lib/fetes/fetes";
import DefisFete from "./DefisFete";

export function generateStaticParams() {
  return FETES.filter((f) => !f.lien).map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = FETE_PAR_SLUG.get(slug);
  if (!f) return {};
  return {
    title: `${f.nom} avec Ti Margo : défis de maths`,
    description: `${f.dateTexte}. ${f.intro} Trois défis de maths, du CP à la Terminale, gratuits et à projeter en classe.`,
    alternates: { canonical: `/fetes/${f.slug}` },
    // Une fête sans défis (squelette) n'est pas encore proposée aux moteurs.
    ...(f.defis.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function FetePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = FETE_PAR_SLUG.get(slug);
  if (!f) notFound();
  if (f.lien) redirect(f.lien);

  return (
    <div className={`min-h-screen bg-gradient-to-b ${f.degrade} text-white [color-scheme:dark]`}>
      <section className="mx-auto max-w-4xl px-4 pb-6 pt-8 text-center sm:pt-12">
        <Link href="/fetes" className="text-sm font-black text-white/80 underline-offset-4 hover:underline">
          ← Les fêtes de l&rsquo;île
        </Link>
        <p className="mt-4 text-5xl" aria-hidden="true">{f.emoji}</p>
        <h1 className="mt-2 text-3xl font-black leading-tight sm:text-5xl">{f.nom}</h1>
        <p className="mt-2 font-black text-amber-200">{f.dateTexte}</p>
        <div className="mx-auto mt-5 flex max-w-2xl items-center gap-3 rounded-2xl bg-black/25 p-4 text-left ring-1 ring-white/15">
          <Image src="/ti-margo/animations/salut.png" alt="Ti Margo" width={240} height={240} className="h-16 w-auto shrink-0" />
          <p className="text-white/95">{f.intro}</p>
        </div>
      </section>
      <main className="mx-auto max-w-4xl px-4 pb-16">
        {f.simulateur && (
          <Link
            href={f.simulateur.href}
            className="group mx-auto mb-6 flex max-w-3xl items-center gap-4 rounded-3xl bg-amber-300 p-4 text-[#0f1d3a] shadow-lg transition hover:-translate-y-0.5 sm:p-5"
          >
            <span className="text-4xl" aria-hidden="true">🎮</span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-black sm:text-xl">Le simulateur : {f.simulateur.nom}</span>
              <span className="block text-sm font-semibold sm:text-base">{f.simulateur.texte}</span>
            </span>
            <span className="text-2xl font-black transition group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        )}
        <DefisFete defis={f.defis} />
      </main>
    </div>
  );
}
