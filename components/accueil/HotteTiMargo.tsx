// LA HOTTE DE TI MARGO (25/12/2026). Frédéric : « une section qui prend 1/5 de l'écran, qui
// dit que Ti Margo amène EleveAI dans tous les pays, comme une hotte du Père Noël ou un cadeau
// de Nouvel An » ; hauteur « à décider » → environ 1/5 d'un écran de PC (150 px), 2 lignes
// sur téléphone.
// Toute la bande est un lien vers le bloc des pays (#pays, plus bas sur l'accueil).
// Les drapeaux sortent du sac de Ti Margo l'un après l'autre, en boucle douce (arrêtée si le
// visiteur a demandé moins d'animations). Le nombre de pays est compté dans lib/programmes-pays.
// ⏰ Bande de fêtes (hotte, rouge et or) : à revoir fin janvier 2027.

import Link from "next/link";
import { PAYS } from "@/lib/programmes-pays/pays";

/** France + les pays de /pays + Monaco et Andorre, qui suivent le programme français. */
const AUJOURDHUI = PAYS.length + 3;
/** L'objectif : les lignes de pays-candidats.ts moins les pays écartés. */
const BIENTOT = 40;

export default function HotteTiMargo({ className = "" }: { className?: string }) {
  const drapeaux = ["france", ...PAYS.map((p) => p.slug)];
  return (
    <Link
      prefetch={false}
      href="#pays"
      aria-label={`La hotte de Ti Margo apporte la connaissance dans ${AUJOURDHUI} pays, et bientôt dans ${BIENTOT}. Voir les pays.`}
      className={`group relative flex min-h-[112px] items-center gap-3 overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-red-600 to-amber-500 px-3 py-3 text-white shadow-lg ring-2 ring-amber-300/70 transition hover:shadow-xl sm:min-h-[140px] sm:gap-6 sm:px-8 ${className}`}
    >
      <style>{`.hotte-drapeau{animation:hotte-saut 2.8s ease-in-out infinite}@keyframes hotte-saut{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@media (prefers-reduced-motion:reduce){.hotte-drapeau{animation:none}}`}</style>
      {/* Quelques flocons dorés, fixes. */}
      <svg aria-hidden viewBox="0 0 800 150" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-40">
        {[[60, 22, 3], [150, 118, 2], [245, 40, 2.5], [330, 128, 3], [420, 18, 2], [505, 112, 2.5], [590, 30, 3], [680, 124, 2], [760, 52, 2.5]].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fde68a" />
        ))}
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cahier-vacances/ti-margo-sac-a-dos-200.webp"
        alt=""
        width={123}
        height={200}
        className="relative h-[88px] w-auto shrink-0 drop-shadow-md sm:h-[112px]"
      />
      <div className="relative min-w-0 flex-1">
        <p className="text-[11px] font-black uppercase tracking-widest text-amber-200 sm:text-sm">🎁 La hotte de Ti Margo</p>
        {/* 25/12, Frédéric : « hotte de Ti Margo qui amène la connaissance à 9 pays, puis bientôt à 45 pays ».
            9 = France + les 6 pays de /pays + Monaco et Andorre (programme français). « 40 » et non 45 :
            sur les 45 lignes de pays-candidats.ts, 5 sont des pays écartés (maths dans une autre langue). */}
        <p className="mt-0.5 text-lg font-black leading-tight sm:text-xl lg:text-[1.65rem]">
          Ti Margo apporte la connaissance dans <span className="whitespace-nowrap text-amber-200">{AUJOURDHUI} pays</span>, et bientôt
          dans <span className="whitespace-nowrap text-amber-200">{BIENTOT}.</span>
        </p>
        <ul aria-hidden className="mt-2 flex flex-wrap items-center gap-1.5 sm:gap-2.5">
          {drapeaux.map((slug, i) => (
            <li key={slug} className="hotte-drapeau" style={{ animationDelay: `${i * 0.25}s` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/drapeaux/${slug}.svg`}
                alt=""
                width={36}
                height={27}
                className="h-[18px] w-6 rounded-[3px] object-cover shadow ring-1 ring-white/80 sm:h-[27px] sm:w-9"
              />
            </li>
          ))}
        </ul>
      </div>
      <span className="relative hidden shrink-0 rounded-full bg-white px-5 py-2.5 text-base font-black text-red-700 shadow transition group-hover:bg-amber-100 md:inline-block">
        Voir les pays ↓
      </span>
    </Link>
  );
}
