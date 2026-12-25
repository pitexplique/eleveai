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

/** Le schéma de la bande : la France au centre, les 6 pays autour, placés comme dans VoyageTiMargo. */
const SCHEMA = [
  { slug: "france", x: 165, y: 62 },
  { slug: "quebec", x: 28, y: 24 },
  { slug: "belgique", x: 212, y: 18 },
  { slug: "suisse", x: 298, y: 44 },
  { slug: "maroc", x: 70, y: 84 },
  { slug: "senegal", x: 120, y: 110 },
  { slug: "cote-divoire", x: 256, y: 106 },
];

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
      <style>{`.hotte-drapeau{animation:hotte-saut 2.8s ease-in-out infinite}.hotte-fleche{animation:hotte-fleche 1.2s linear infinite}@keyframes hotte-fleche{to{stroke-dashoffset:-16}}@keyframes hotte-saut{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@media (prefers-reduced-motion:reduce){.hotte-drapeau,.hotte-fleche{animation:none}}`}</style>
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
        <p className="mt-1 hidden text-sm font-black text-amber-100 underline decoration-amber-300/70 underline-offset-4 md:block">Voir les pays ↓</p>
        <ul aria-hidden className="mt-2 flex flex-wrap items-center gap-1.5 sm:gap-2.5 md:hidden">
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
      {/* 25/12, Frédéric : « mets-y un schéma des pays avec des flèches, comme dans la page d'accueil » :
          le même schéma que VoyageTiMargo, en petit ; les flèches partent de la France vers chaque pays.
          Sur téléphone, la rangée de drapeaux le remplace (il serait illisible). */}
      <svg aria-hidden viewBox="0 0 330 128" className="relative hidden h-[112px] w-auto shrink-0 md:block lg:h-[124px]">
        <defs>
          <marker id="hotte-pointe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#fde68a" />
          </marker>
          <clipPath id="hotte-rond">
            <circle r="12" />
          </clipPath>
        </defs>
        {SCHEMA.slice(1).map((e) => {
          const [o] = SCHEMA;
          const d = Math.hypot(e.x - o.x, e.y - o.y);
          const ux = (e.x - o.x) / d;
          const uy = (e.y - o.y) / d;
          return (
            <line
              key={e.slug}
              x1={o.x + ux * 17}
              y1={o.y + uy * 17}
              x2={e.x - ux * 18}
              y2={e.y - uy * 18}
              stroke="#fde68a"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 5"
              markerEnd="url(#hotte-pointe)"
              className="hotte-fleche"
            />
          );
        })}
        {SCHEMA.map((e) => (
          <g key={e.slug} transform={`translate(${e.x} ${e.y})`}>
            <circle r="14" fill="#fff" />
            <image href={`/drapeaux/${e.slug}.svg`} x="-16" y="-12" width="32" height="24" preserveAspectRatio="xMidYMid slice" clipPath="url(#hotte-rond)" />
          </g>
        ))}
      </svg>
    </Link>
  );
}
