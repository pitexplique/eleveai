// LA CARTE DU MONDE AUX POINTS ROUGES (25/12/2026). Frédéric : « j'aurais bien aimé une
// carte du monde aussi, avec des points rouges sur des pays ».
// Le fond est public/carte-pays.svg (24/10 : nos pays en rouge, le Canada en rose pour le
// Québec) ; par-dessus, un point rouge qui bat sur chaque pays. Les points sont posés
// au milieu du pays, mesuré dans le tracé de la carte (même repère 960 × 426).
// Sans script ; les points ne battent plus si le visiteur a demandé moins d'animations.

const POINTS: { nom: string; x: number; y: number }[] = [
  { nom: "Québec", x: 313.5, y: 85.2 },
  { nom: "Belgique", x: 490.8, y: 90.9 },
  { nom: "France", x: 484, y: 103 },
  { nom: "Suisse romande", x: 499.7, y: 102.5 },
  { nom: "Maroc", x: 459, y: 152 },
  { nom: "Sénégal", x: 441, y: 205 },
  { nom: "Côte d'Ivoire", x: 463, y: 224 },
  // 25/12 : les 4 pays entrés ce jour-là (gris sur le fond, le point rouge les signale).
  { nom: "Bénin", x: 486, y: 220 },
  { nom: "Cameroun", x: 513, y: 226 },
  { nom: "RD Congo", x: 540, y: 260 },
  { nom: "Djibouti", x: 594, y: 212 },
];

export default function CarteMondePays({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/carte-pays.svg" alt="" width={960} height={426} loading="lazy" className="block h-auto w-full" />
        <svg
          viewBox="0 0 960 426"
          role="img"
          aria-label={`Carte du monde : un point rouge sur ${POINTS.map((p) => p.nom).join(", ")}`}
          className="absolute inset-0 h-full w-full"
        >
          <style>{`.carte-onde{transform-box:fill-box;transform-origin:center;animation:carte-onde 2.4s ease-out infinite}@keyframes carte-onde{from{transform:scale(.35);opacity:.5}to{transform:scale(1);opacity:0}}@media (prefers-reduced-motion:reduce){.carte-onde{animation:none;opacity:.25}}`}</style>
          {POINTS.map((p, i) => (
            <g key={p.nom}>
              <circle cx={p.x} cy={p.y} r="13" fill="#dc2626" className="carte-onde" style={{ animationDelay: `${i * 0.3}s` }} />
              <circle cx={p.x} cy={p.y} r="5.5" fill="#dc2626" stroke="#fff" strokeWidth="1.8" />
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-2 text-center text-sm font-bold text-slate-600">
        <span aria-hidden className="mr-2 inline-block h-3 w-3 rounded-full bg-red-600 align-baseline ring-2 ring-white" />
        Un point rouge = un pays dont le programme officiel est sur EleveAI.
      </figcaption>
    </figure>
  );
}
