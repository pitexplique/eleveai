// /fetes — « LES FÊTES DE L'ÎLE AVEC TI MARGO » (28/11/2026).
// Frédéric, 28/11 : « Ti Margo fête TOUTES les fêtes de l'île ». Le hub liste les
// fêtes dans l'ordre du calendrier ; chacune a sa page au même gabarit
// (app/fetes/[slug]), sauf Noël et le 20 décembre qui renvoient vers /noel.
// ⛔ Culturel et festif, jamais religieux. Gratuit.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fetesDansLOrdre } from "@/lib/fetes/fetes";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Les fêtes de l'île avec Ti Margo : des défis de maths pour chaque fête",
  description:
    "Noël, le 20 décembre, le Nouvel An chinois, l'Aïd el-Fitr, Dipavali : Ti Margo fête toutes les fêtes de La Réunion avec des défis de maths, du CP à la Terminale.",
  alternates: { canonical: "/fetes" },
};

export default function FetesPage() {
  const fetes = fetesDansLOrdre(new Date());
  return (
    <div className="min-h-screen bg-[#0f1d3a] text-white [color-scheme:dark]">
      <section className="mx-auto max-w-4xl px-4 pb-6 pt-8 text-center sm:pt-12">
        <Image src="/ti-margo/animations/salut.png" alt="Ti Margo fait coucou" width={240} height={240} className="mx-auto h-24 w-auto" priority />
        <h1 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
          Les fêtes de l&rsquo;île <span className="text-amber-300">avec Ti Margo</span>
        </h1>
        {/* 02/12, Frédéric : « le mélange des couleurs et le mélange des pensées. Ça crée la lumière blanche. »
            Message implicite : une accroche courte, puis l'expérience du disque (chaque fête à égalité). */}
        <Link
          href="/simulateur-lumiere-blanche"
          className="group mx-auto mt-4 flex max-w-xl items-start gap-3 rounded-2xl bg-white/5 px-4 py-3 text-left ring-1 ring-amber-300/40 transition hover:bg-white/10 hover:ring-amber-300"
        >
          <span aria-hidden="true" className="mt-0.5 h-7 w-7 flex-none rounded-full ring-2 ring-white/40" style={{ background: "conic-gradient(#ff3b3b, #ffd93b, #3bd46a, #2fd6d6, #4b74ff, #ff4fd8, #ff3b3b)" }} />
          <span>
            <span className="block font-serif text-base italic text-white sm:text-lg">
              À La Réunion, toutes les couleurs se mélangent : ensemble, elles font la lumière blanche.
            </span>
            <span className="mt-1 block text-sm font-bold text-amber-300">
              Chaque fête a sa couleur : colorie le disque et fais-le tourner <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">→</span>
            </span>
          </span>
        </Link>
        <p className="mx-auto mt-3 max-w-xl text-sky-100 sm:text-lg">
          Sur l&rsquo;île, on fête tout ensemble. Pour chaque fête, Ti Margo prépare des défis de maths, en trois niveaux, du CP à la Terminale.
        </p>
      </section>
      <main className="mx-auto max-w-4xl px-4 pb-16">
        <ul className="grid gap-4 sm:grid-cols-2">
          {fetes.map((f) => {
            const prete = Boolean(f.lien) || f.defis.length > 0;
            return (
              <li key={f.slug}>
                <Link
                  href={f.lien ?? `/fetes/${f.slug}`}
                  className={`flex h-full flex-col rounded-3xl bg-gradient-to-br ${f.degrade} p-5 ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:ring-amber-300`}
                >
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className="text-4xl">{f.emoji}</span>
                    <span>
                      <span className="block text-xl font-black">{f.nom}</span>
                      <span className="block text-sm font-bold text-amber-200">{f.dateTexte}</span>
                    </span>
                  </span>
                  <span className="mt-3 flex-1 text-white/90">{f.intro}</span>
                  <span className="mt-4 self-start rounded-xl bg-white/15 px-3 py-1.5 text-sm font-black">
                    {prete ? "Les défis →" : "Défis en préparation"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-sky-200">
          Ti Margo fête la culture de chaque fête, ses musiques, ses lumières et ses repas partagés, et en tire des maths. Gratuit, à faire en famille ou à projeter en classe.
        </p>
      </main>
    </div>
  );
}
