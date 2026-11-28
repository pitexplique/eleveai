// /accueil/une-notion-par-jour — MAQUETTE d'accueil (28/11/2026), pas l'accueil en ligne.
//
// Frédéric : « adapte un modèle chinois et coréen », y compris sur l'accueil.
// Ce qu'on reprend de la page de Yangcong (lue le 28/11) : une promesse en une
// phrase, une démo à essayer tout de suite, des chiffres de preuve, le pont
// maison + école, l'engagement solidaire. Voir docs/adapter-modeles-chine-coree.md,
// partie 6.
//
// ⛔ noindex, aucun lien depuis le site. Aucun prix : ils restent sur /tarifs,
//    derrière l'interrupteur de la vente (lib/tarifs.ts).
// ⭐ Chaque chiffre est CALCULÉ (registre des vidéos, banque du coach), jamais écrit.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PROGRAMME_CLASSES, listerToutesLesNotions } from "@/lib/programme";
import { etatCompteurVideos } from "@/lib/videos/compteur";
import { OUVERTURE_SUIVI } from "@/lib/tarifs";

export const metadata: Metadata = {
  title: "Maquette d'accueil : une notion par jour",
  robots: { index: false, follow: false },
};

export const revalidate = 3600;

const PAS = [
  { emoji: "🎬", titre: "Je regarde", texte: "Une vidéo de quelques minutes. Pour les petits, souvent Ti Margo en dessin animé." },
  { emoji: "✏️", titre: "Je m'entraîne", texte: "Quelques questions avec le coach, sur cette notion seulement." },
  { emoji: "🎯", titre: "Je relève le défi", texte: "Un short qui finit par une question. Un tampon de Ti Margo quand c'est fini." },
];

export default function MaquetteAccueilNotionDuJour() {
  const compteur = etatCompteurVideos();
  const notions = listerToutesLesNotions().filter((n) => n.matiere === "maths");
  const micros = notions.reduce((s, n) => s + n.micros.length, 0);
  const classes = PROGRAMME_CLASSES.filter((c) => notions.some((n) => n.classeSlug === c.slug));
  const nombre = (n: number) => n.toLocaleString("fr-FR");

  return (
    <main className="bg-amber-50 text-slate-900 [color-scheme:light]">
      <p className="bg-slate-900 px-4 py-2 text-center text-sm font-bold text-amber-200">
        Maquette du 28/11 : pas encore la page d&apos;accueil du site.
      </p>

      {/* 1. La promesse, en une phrase, et la démo tout de suite */}
      <section className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:py-16">
        <Image
          src="/cahier-vacances/ti-margo.png"
          alt="Ti Margo, le margouillat"
          width={160}
          height={200}
          className="h-auto w-28 shrink-0 sm:w-40"
          priority
        />
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-black leading-tight sm:text-5xl">Chaque jour, une notion de maths avec Ti Margo.</h1>
          <p className="mt-4 text-lg text-slate-700 sm:text-xl">
            10 minutes : une vidéo, quelques questions, un défi. Du CP à la Terminale, dans l&apos;ordre du programme.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/notion-du-jour"
              className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-700 px-6 text-lg font-black text-white shadow hover:bg-emerald-600"
            >
              Essayer la notion du jour
            </Link>
            <Link
              href="/espace-profs"
              className="inline-flex h-12 items-center justify-center rounded-full border-2 border-slate-900 px-6 text-lg font-black hover:bg-white"
            >
              Je suis prof
            </Link>
          </div>
          <p className="mt-3 text-sm text-slate-600">Sans compte, sans carte bancaire.</p>
        </div>
      </section>

      {/* 2. Les trois pas */}
      <section aria-labelledby="titre-pas" className="mx-auto max-w-5xl px-4 pb-10">
        <h2 id="titre-pas" className="text-2xl font-black sm:text-3xl">
          Comment ça marche
        </h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {PAS.map((p, i) => (
            <li key={p.titre} className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-3xl" aria-hidden="true">
                {p.emoji}
              </p>
              <p className="mt-2 text-lg font-black">
                {i + 1}. {p.titre}
              </p>
              <p className="mt-1 text-slate-700">{p.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Les preuves, calculées */}
      <section aria-label="EleveAI en chiffres" className="bg-emerald-800 text-white">
        <dl className="mx-auto grid max-w-5xl gap-6 px-4 py-10 text-center sm:grid-cols-3">
          <div>
            <dt className="text-sm font-bold uppercase tracking-wide text-emerald-200">Vidéos de maths</dt>
            <dd className="mt-1 text-4xl font-black">{compteur.nombreTexte}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold uppercase tracking-wide text-emerald-200">Micro-compétences au coach</dt>
            <dd className="mt-1 text-4xl font-black">{nombre(micros)}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold uppercase tracking-wide text-emerald-200">Niveaux, du CP à la Terminale</dt>
            <dd className="mt-1 text-4xl font-black">{classes.length}</dd>
          </div>
        </dl>
      </section>

      {/* 4. Le pont maison + école */}
      <section aria-labelledby="titre-pont" className="mx-auto max-w-5xl px-4 py-10">
        <h2 id="titre-pont" className="text-2xl font-black sm:text-3xl">
          À la maison et en classe
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-lg font-black">🏡 Pour la famille</p>
            <p className="mt-2 text-slate-700">
              Vous voyez ce que votre enfant a fait, ce qu&apos;il réussit et ce qu&apos;il doit revoir. Un compte rendu
              chaque dimanche, en français simple. Le suivi ouvre {OUVERTURE_SUIVI}.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-lg font-black">🧑‍🏫 Pour le prof</p>
            <p className="mt-2 text-slate-700">
              Le coach à projeter, le bulletin de la classe à copier dans Pronote, le podium qui ne montre que le
              positif. Gratuit.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Ce qui nous distingue */}
      <section aria-labelledby="titre-nous" className="mx-auto max-w-5xl px-4 pb-14">
        <h2 id="titre-nous" className="text-2xl font-black sm:text-3xl">
          Fait à La Réunion, testé en classe
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          <li className="rounded-2xl bg-white p-5 shadow-sm">
            <span className="font-black">Un professeur de maths</span> fait les vidéos et le coach, et les teste
            avec ses élèves en classe.
          </li>
          <li className="rounded-2xl bg-white p-5 shadow-sm">
            <span className="font-black">Les programmes français</span>, micro-compétence par micro-compétence.
          </li>
          <li className="rounded-2xl bg-white p-5 shadow-sm">
            <span className="font-black">Ti Margo fête toutes les fêtes de l&apos;île</span> : Noël, le 20 décembre,
            le Nouvel An chinois…{" "}
            <Link href="/fetes" className="font-bold text-emerald-800 underline">
              Les fêtes
            </Link>
          </li>
          <li className="rounded-2xl bg-white p-5 shadow-sm">
            <span className="font-black">Pas de pression</span> : pas de classement entre enfants, pas de série à
            casser. Un jour sans, ce n&apos;est pas grave.
          </li>
        </ul>
      </section>
    </main>
  );
}
