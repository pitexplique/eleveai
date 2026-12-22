// /video/classe/<classe> — UNE PAGE DE VIDÉOS PAR CLASSE (22/12/2026).
// Frédéric : « oui fais les 4 ». /video filtre par classe dans le navigateur (?classe=ps) :
// pour Google, c'est UNE seule page. Ici, chaque classe a son adresse, son titre et sa
// liste écrite dans la page (pas de JavaScript à attendre) : « vidéos maths CE1 »,
// « dessin animé maths petite section » ont enfin une page d'arrivée.
// La galerie /video reste l'outil pour chercher ; les vidéos sont les mêmes (lib/videos/galerie.ts).
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VENTE } from "@/lib/legal/editeur";
import { CLASSES_VIDEO, videosDeLaClasse, videosDeLaGalerie, type VideoCarte } from "@/lib/videos/galerie";
import GardeVideotheque from "../../GardeVideotheque";

type Props = { params: Promise<{ classe: string }> };

export const dynamicParams = false;
export function generateStaticParams(): { classe: string }[] {
  return CLASSES_VIDEO.map((c) => ({ classe: c.dossier }));
}

const MATERNELLE = new Set(["ps", "ms", "gs"]);
const PRIMAIRE = new Set(["cp", "ce1", "ce2", "cm1", "cm2", "6e"]);
// « de CP », « de 6e », mais « de petite section », « de seconde ».
const deLaClasse = (long: string) => `de ${long}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { classe } = await params;
  const c = CLASSES_VIDEO.find((x) => x.dossier === classe);
  if (!c) return { title: "Vidéos" };
  const liste = videosDeLaClasse(c.dossier);
  const quoi = MATERNELLE.has(c.dossier) || PRIMAIRE.has(c.dossier) ? "les dessins animés de Ti Margo" : "les leçons et les shorts";
  return {
    title: `Vidéos de maths ${deLaClasse(c.long)} : ${quoi}`,
    description: `${liste.length} vidéos de maths ${deLaClasse(c.long)} sur EleveAI : ${quoi}, sans publicité, chacune reliée à son entraînement dans le coach.`,
    alternates: { canonical: `/video/classe/${c.dossier}` },
  };
}

function Carte({ v }: { v: VideoCarte }) {
  return (
    <Link href={`/video/${v.id}`} className="group block min-w-0" title={v.titre}>
      <div
        className={[
          "relative overflow-hidden rounded-xl bg-slate-200 shadow-sm ring-1 ring-slate-200 transition group-hover:shadow-lg group-hover:ring-rose-300",
          v.short ? "aspect-[9/16]" : "aspect-video",
        ].join(" ")}
      >
        {v.vignette ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={v.vignette} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        ) : null}
      </div>
      <p className="mt-1.5 line-clamp-2 text-[13px] font-bold leading-[18px] text-slate-800 group-hover:text-rose-700">{v.titre}</p>
    </Link>
  );
}

export default async function VideosDeLaClasse({ params }: Props) {
  const { classe } = await params;
  const c = CLASSES_VIDEO.find((x) => x.dossier === classe);
  if (!c) notFound();
  const liste = videosDeLaClasse(c.dossier);
  const paysages = liste.filter((v) => !v.short);
  const shorts = liste.filter((v) => v.short);

  return (
    <main className="min-h-screen bg-[#f5f8ff] text-slate-800">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">Vidéos de maths {deLaClasse(c.long)}</h1>
        <p className="mt-2 max-w-3xl text-slate-700">
          {liste.length} vidéos, sans publicité. Après chaque vidéo, le coach pose des questions sur ce que tu viens de voir.
        </p>

        <nav aria-label="Les vidéos des autres classes" className="mt-4 flex flex-wrap gap-2">
          {CLASSES_VIDEO.map((x) => (
            <Link
              key={x.dossier}
              href={`/video/classe/${x.dossier}`}
              aria-current={x.dossier === c.dossier ? "page" : undefined}
              className={[
                "rounded-full border px-3 py-1.5 text-sm font-bold transition",
                x.dossier === c.dossier ? "border-rose-500 bg-rose-500 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:text-rose-700",
              ].join(" ")}
            >
              {x.court}
            </Link>
          ))}
        </nav>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold">
          <Link href={`/video?classe=${c.dossier}`} className="text-sky-700 underline-offset-2 hover:underline">Chercher une vidéo ›</Link>
          <Link href="/coach-ia/maths" className="text-sky-700 underline-offset-2 hover:underline">S&apos;entraîner avec le coach ›</Link>
        </p>

        <GardeVideotheque fermee={VENTE.ouverte} nbVideos={videosDeLaGalerie().length}>
          {paysages.length ? (
            <section className="mt-6" aria-labelledby="titre-paysages">
              <h2 id="titre-paysages" className="text-lg font-black text-slate-800">
                Vidéos <span className="text-sm font-bold text-slate-400">({paysages.length})</span>
              </h2>
              <div className="mt-2 grid grid-cols-1 gap-x-4 gap-y-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {paysages.map((v) => <Carte key={v.id} v={v} />)}
              </div>
            </section>
          ) : null}
          {shorts.length ? (
            <section className="mt-8" aria-labelledby="titre-shorts">
              <h2 id="titre-shorts" className="text-lg font-black text-slate-800">
                Shorts <span className="text-sm font-bold text-slate-400">({shorts.length})</span>
              </h2>
              <div className="mt-2 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 md:grid-cols-6">
                {shorts.map((v) => <Carte key={v.id} v={v} />)}
              </div>
            </section>
          ) : null}
        </GardeVideotheque>
      </div>
    </main>
  );
}
