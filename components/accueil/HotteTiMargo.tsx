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

/** Les pays sur la carte (repère de public/carte-pays.svg, comme CarteMondePays) ; la France d'abord. */
const POINTS = [
  { slug: "france", x: 484, y: 103, fleche: false },
  { slug: "quebec", x: 313.5, y: 85.2, fleche: true },
  { slug: "belgique", x: 490.8, y: 90.9, fleche: false },
  { slug: "suisse", x: 499.7, y: 102.5, fleche: false },
  { slug: "maroc", x: 459, y: 152, fleche: true },
  { slug: "senegal", x: 441, y: 205, fleche: true },
  { slug: "cote-divoire", x: 463, y: 224, fleche: true },
  { slug: "benin", x: 486, y: 220, fleche: true },
  { slug: "cameroun", x: 513, y: 226, fleche: true },
  { slug: "rd-congo", x: 540, y: 260, fleche: true },
  { slug: "djibouti", x: 594, y: 212, fleche: true },
];

/** France + les pays de /pays + Monaco et Andorre, qui suivent le programme français. */
const AUJOURDHUI = PAYS.length + 3;

export default function HotteTiMargo({ className = "" }: { className?: string }) {
  const drapeaux = ["france", ...PAYS.map((p) => p.slug)];
  return (
    <Link
      prefetch={false}
      href="#pays"
      aria-label={`La hotte de Ti Margo : Ti Margo connaît le programme de ${AUJOURDHUI} pays. Voir les pays.`}
      className={`group relative flex min-h-[112px] items-center gap-3 overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-red-600 to-amber-500 px-3 py-3 text-white shadow-lg ring-2 ring-amber-300/70 transition hover:shadow-xl sm:min-h-[140px] sm:gap-6 sm:px-8 ${className}`}
    >
      <style>{`.hotte-drapeau{animation:hotte-saut 2.8s ease-in-out infinite}.hotte-carte{filter:brightness(0) invert(1);opacity:.5}.hotte-fleche{animation:hotte-fleche 1.2s linear infinite}@keyframes hotte-fleche{to{stroke-dashoffset:-22}}@keyframes hotte-saut{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@media (prefers-reduced-motion:reduce){.hotte-drapeau,.hotte-carte{filter:brightness(0) invert(1);opacity:.5}.hotte-fleche{animation:none}}`}</style>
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
        {/* 25/12, Frédéric : « hotte de Ti Margo qui amène la connaissance à 9 pays », puis « enlève
            et bientôt dans 40 ». 26/12 : « n'est-ce pas un peu too much ? » → il choisit « Ti Margo a appris le
            programme de maths de 13 pays » (c'est lui qui apprend, pas lui qui apporte).
            Puis, le même jour : « Où que tu sois, Ti Margo connaît ton programme. » (parle à l'élève,
            plus de chiffre dans la phrase : les drapeaux et la carte le disent).
            Enfin, sa propre phrase : « Ti Margo connaît le programme de 13 pays. »
            Le nombre = France + les pays de /pays + Monaco et Andorre (programme français). */}
        <p className="mt-0.5 text-lg font-black leading-tight sm:text-xl lg:text-[1.65rem]">
          Ti Margo connaît le programme de <span className="whitespace-nowrap text-amber-200">{AUJOURDHUI} pays.</span>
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
      {/* 25/12, Frédéric : « mets-y un schéma des pays avec des flèches », puis « et mets une map monde » :
          la carte du monde (public/carte-pays.svg, blanchie), un point doré sur chaque pays et des flèches
          qui partent de la France. Belgique et Suisse touchent la France : un point, pas de flèche.
          Cadrée de l'Amérique à l'Afrique pour que les points se voient. Cachée sur téléphone. */}
      <svg aria-hidden viewBox="225 30 400 250" className="relative hidden h-[124px] w-auto shrink-0 md:block lg:h-[134px]">
        <defs>
          <marker id="hotte-pointe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#fde68a" />
          </marker>
        </defs>
        <image href="/carte-pays.svg" width="960" height="426" className="hotte-carte" />
        {POINTS.filter((e) => e.fleche).map((e) => {
          const [o] = POINTS;
          const mx = (o.x + e.x) / 2;
          const my = (o.y + e.y) / 2 - Math.abs(o.x - e.x) * 0.22 - 6;
          return (
            <path
              key={e.slug}
              d={`M${o.x} ${o.y} Q${mx} ${my} ${e.x} ${e.y}`}
              fill="none"
              stroke="#fde68a"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="5 6"
              markerEnd="url(#hotte-pointe)"
              className="hotte-fleche"
            />
          );
        })}
        {POINTS.map((e) => (
          <circle key={e.slug} cx={e.x} cy={e.y} r="7.5" fill="#fde68a" stroke="#7f1d1d" strokeWidth="2" />
        ))}
      </svg>
    </Link>
  );
}
