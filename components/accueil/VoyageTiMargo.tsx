// LE VOYAGE DE TI MARGO (25/12/2026). Frédéric : « un dessin animé, une animation ou un SVG,
// comme tu veux, qui montre que Ti Margo voyage dans tous les pays, avec des connexions
// entre tous les pays ».
// Un SVG animé, sans script : les pays en pastilles (drapeau + nom, chacune est un lien),
// reliés deux à deux par des pointillés qui défilent, et Ti Margo qui fait le tour.
// ⛔ Schéma, pas une carte : les pays sont PLACÉS pour être lisibles (Belgique, France et
// Suisse se toucheraient sur une vraie carte), seulement à peu près comme sur le globe
// (Québec à l'ouest, l'Europe en haut, l'Afrique en bas).
// Les pointillés s'arrêtent si le visiteur a demandé moins d'animations (motion-reduce).

type Etape = { slug: string; nom: string; href: string; x: number; y: number };

/** Dans l'ordre du voyage de Ti Margo (une boucle). */
const ETAPES: Etape[] = [
  { slug: "france", nom: "France", href: "#classes", x: 400, y: 170 },
  { slug: "belgique", nom: "Belgique", href: "/pays/belgique", x: 500, y: 62 },
  { slug: "suisse", nom: "Suisse romande", href: "/pays/suisse", x: 668, y: 118 },
  // 25/12 : Bénin, Cameroun, RD Congo et Djibouti entrent dans le voyage (le dessin gagne 110 px de haut).
  { slug: "djibouti", nom: "Djibouti", href: "/pays/djibouti", x: 720, y: 250 },
  { slug: "rd-congo", nom: "RD Congo", href: "/pays/rd-congo", x: 640, y: 388 },
  { slug: "cameroun", nom: "Cameroun", href: "/pays/cameroun", x: 500, y: 300 },
  { slug: "benin", nom: "Bénin", href: "/pays/benin", x: 400, y: 410 },
  { slug: "cote-divoire", nom: "Côte d'Ivoire", href: "/pays/cote-divoire", x: 255, y: 325 },
  { slug: "senegal", nom: "Sénégal", href: "/pays/senegal", x: 105, y: 395 },
  { slug: "maroc", nom: "Maroc", href: "/pays/maroc", x: 150, y: 222 },
  { slug: "quebec", nom: "Québec", href: "/pays/quebec", x: 118, y: 78 },
];

const R = 30;

/** Un arc léger entre deux pays (bombé vers le haut). */
function arc(a: Etape, b: Etape) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 - Math.abs(a.x - b.x) * 0.12 - 8;
  return `M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`;
}

export default function VoyageTiMargo({ className = "" }: { className?: string }) {
  const liaisons: { cle: string; d: string }[] = [];
  ETAPES.forEach((a, i) =>
    ETAPES.slice(i + 1).forEach((b) => liaisons.push({ cle: `${a.slug}-${b.slug}`, d: arc(a, b) })),
  );
  // Le tour : France → Belgique → … → Québec → France, par les mêmes arcs.
  const tour = ETAPES.map((a, i) => {
    const b = ETAPES[(i + 1) % ETAPES.length];
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2 - Math.abs(a.x - b.x) * 0.12 - 8;
    return `${i === 0 ? `M${a.x} ${a.y} ` : ""}Q${mx} ${my} ${b.x} ${b.y}`;
  }).join(" ");

  return (
    <svg
      viewBox="0 0 800 490"
      role="img"
      aria-label={`Ti Margo voyage entre ${ETAPES.map((e) => e.nom).join(", ")}`}
      className={`block h-auto w-full ${className}`}
    >
      <defs>
        <linearGradient id="voyage-ciel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0f2fe" />
          <stop offset="1" stopColor="#d1fae5" />
        </linearGradient>
        <clipPath id="voyage-rond">
          <circle r={R - 3} />
        </clipPath>
        <style>{`.voyage-pointilles{animation:voyage-pointilles 1.6s linear infinite}@keyframes voyage-pointilles{to{stroke-dashoffset:-22}}@media (prefers-reduced-motion:reduce){.voyage-pointilles{animation:none}}`}</style>
      </defs>
      <rect width="800" height="490" rx="28" fill="url(#voyage-ciel)" />
      {/* Les parallèles d'un globe, très légers. */}
      <g fill="none" stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="1.5">
        <path d="M0 110 Q400 60 800 110" />
        <path d="M0 200 Q400 160 800 200" />
        <path d="M0 290 Q400 260 800 290" />
        <path d="M0 390 Q400 365 800 390" />
      </g>

      {/* Les connexions : chaque pays relié à tous les autres. */}
      <g fill="none" stroke="#0f766e" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 9">
        {liaisons.map((l) => (
          <path key={l.cle} d={l.d} className="voyage-pointilles" />
        ))}
      </g>
      {/* Le chemin de Ti Margo, plus marqué. */}
      <path d={tour} fill="none" stroke="#ea580c" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 10" />

      {ETAPES.map((e) => (
        <a key={e.slug} href={e.href} aria-label={e.nom}>
          <g transform={`translate(${e.x} ${e.y})`}>
            <circle r={R} fill="#fff" stroke="#0f766e" strokeWidth="3" />
            <image
              href={`/drapeaux/${e.slug}.svg`}
              x={-(R - 3) * 1.34}
              y={-(R - 3)}
              width={(R - 3) * 2.68}
              height={(R - 3) * 2}
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#voyage-rond)"
            />
            <text
              y={R + 22}
              textAnchor="middle"
              fontSize="19"
              fontWeight="900"
              fill="#0f172a"
              stroke="#f0fdfa"
              strokeWidth="5"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              {e.nom}
            </text>
          </g>
        </a>
      ))}

      {/* Ti Margo fait le tour (SMIL : animé sans script). */}
      <g>
        <animateMotion dur="44s" repeatCount="indefinite" path={tour} />
        <ellipse cx="0" cy="-3" rx="20" ry="5" fill="#0f172a" opacity="0.15" />
        {/* 25/12 : « rajoute un Ti Margo avec un sac à dos » : le voyageur porte son sac. */}
        <image href="/cahier-vacances/ti-margo-sac-a-dos-200.webp" x="-27" y="-90" width="54" height="88" />
      </g>
    </svg>
  );
}
