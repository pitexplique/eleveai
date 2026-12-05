// PANNEAU DE RÉGLAGES ANIMÉ — l'avant-goût des « machines dans ta main » : des
// dessin sur lequel on agit (gauche : un doigt trace une route), des barres qui
// répondent (droite). SVG + SMIL,
// zéro JS, muet, décoratif (aria-hidden — le sens est porté par le texte à côté).
// Sert d'encart sur l'accueil et de vignette sur le hub /simulateurs.

const INK = "#1d1c16";
const CYAN = "#155e75";
const KEYTIMES = "0;0.28;0.55;0.8;1";
const SPLINES = "0.45 0 0.25 1;0.45 0 0.25 1;0.45 0 0.25 1;0.45 0 0.25 1";
const DURS = ["4s", "5.2s", "4.6s"];

// La route tracée au doigt (4 points posés) et les hauteurs des 3 barres.
const POINTS: [number, number][] = [[28, 92], [68, 56], [112, 74], [154, 30]];
const ROUTE = "M28,92 L68,56 L112,74 L154,30";
const HAUTEURS = ["24;74;44;64;24", "60;28;70;36;60", "40;64;22;72;40"];
// y = baseline(108) − hauteur, pour que la barre pousse vers le haut.
const YS = ["84;34;64;44;84", "48;80;38;72;48", "68;44;86;36;68"];

export default function MachinesPanel({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 120"
      className={className}
      role="img"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      {/* 05/12 — UN DOIGT QUI TRACE SUR LE DESSIN (avant : trois curseurs). La
          règle des machines est « l'élève agit sur le dessin » : l'image le
          montre. Une route en pointillés, quatre points posés, le doigt qui
          passe de l'un à l'autre. */}
      <rect x="10" y="10" width="164" height="100" rx="4" fill={CYAN} fillOpacity="0.05" stroke={INK} strokeOpacity="0.18" strokeWidth="1.5" />
      <path d={ROUTE} fill="none" stroke={INK} strokeOpacity="0.2" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" />
      <path d={ROUTE} fill="none" stroke={CYAN} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="230" strokeDashoffset="230">
        <animate attributeName="stroke-dashoffset" values="230;0;0;230" keyTimes="0;0.7;0.92;1" dur="6s" repeatCount="indefinite" />
      </path>
      {POINTS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#fcfcf7" stroke={CYAN} strokeWidth="2.5" />
      ))}
      {/* Le doigt : un rond plein entouré d'un halo, qui suit la route. */}
      <g>
        <circle r="13" fill={CYAN} fillOpacity="0.18" />
        <circle r="7" fill={CYAN} />
        <animateMotion path={ROUTE} keyPoints="0;1;1;0" keyTimes="0;0.7;0.92;1" calcMode="linear" dur="6s" repeatCount="indefinite" />
      </g>

      {/* La sortie : 3 barres qui répondent aux réglages. */}
      {[192, 216, 240].map((x, i) => (
        <rect key={x} x={x} width="15" rx="2.5" fill={CYAN} fillOpacity="0.85">
          <animate attributeName="height" values={HAUTEURS[i]} keyTimes={KEYTIMES} dur={DURS[i]} calcMode="spline" keySplines={SPLINES} repeatCount="indefinite" />
          <animate attributeName="y" values={YS[i]} keyTimes={KEYTIMES} dur={DURS[i]} calcMode="spline" keySplines={SPLINES} repeatCount="indefinite" />
        </rect>
      ))}
      <line x1="186" y1="108" x2="255" y2="108" stroke={INK} strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
