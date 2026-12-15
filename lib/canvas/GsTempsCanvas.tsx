// lib/canvas/GsTempsCanvas.tsx
"use client";

// ─── LE TEMPS : DATES ET DURÉES (grande section, 15/12/2026) ──────────────────
// Types et données : `lib/canvas/gs-reperes.ts`. Banque :
// `questionBank/gs/maths/temps.bank.ts`. BO de maternelle, « Se repérer dans
// le temps » : ordonner les étapes d'un évènement vécu (d'abord, ensuite,
// enfin), la semaine, la date composée au tableau (jour et mois), les mois, les
// saisons et « leurs principales caractéristiques (végétation, climat,
// températures) », comparer des durées, le sablier.
//
// ⭐ LA TEMPÉRATURE SANS THERMOMÈTRE (Frédéric : « et la température ? ») : en
// GS, il fait chaud ou il fait froid, et ça se VOIT aux habits (bonnet et
// écharpe, short et casquette), au ciel et à l'arbre. Aucun degré.
// ⭐ Les saisons sont celles de l'hémisphère nord (la neige à Noël).
// ⛔ Aucun nombre ni aucun mot dans les dessins, sauf le train de la semaine et
// le tableau de la date, qui SONT les outils écrits de la classe.

import type { CanvasFigure } from "@/lib/tutor-v4/types";
import { dessinAnimal } from "@/lib/canvas/animaux";
import { Chose } from "./GsEspaceCanvas";
import {
  ACTIVITES,
  COULEURS_JOURS,
  ETAPES,
  JOURS,
  MOIS,
  saisonDuMois,
  type GsActivite,
  type GsHistoire,
  type GsSaison,
  type GsTempsCanvasData,
} from "./gs-reperes";

type Props = { figure: CanvasFigure };

const ENCRE = "#1f2937";
const T = 2;
const PEAU = "#fcd9b6";
const ECOLE = '"Andika", ui-sans-serif, system-ui, sans-serif';
const trait = (fill: string) => ({ fill, stroke: ENCRE, strokeWidth: T, strokeLinejoin: "round" as const });

/** `min` : largeur minimale. ⭐ Une bande ou un tableau de la date en RÉPONSE
 *  serait illisible sur trois colonnes : cette largeur fait déborder le bouton,
 *  et le coach passe alors les réponses sur une seule colonne (TutorSimpleView). */
function Svg({ l, h, max, min, label, children }: { l: number; h: number; max: number; min?: number; label: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${l} ${h}`}
      width="100%"
      style={{ maxWidth: max, minWidth: min, height: "auto", display: "block", margin: "0 auto" }}
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

// ─── Les petites histoires (une image = 120 × 100) ────────────────────────────

const Terre = () => <rect x={4} y={74} width={112} height={22} rx={4} {...trait("#a16207")} />;
const Neige = () => <path d="M 4 96 L 4 80 Q 30 70 60 78 Q 90 70 116 80 L 116 96 Z" {...trait("#f8fafc")} />;

function Cube({ x, y, c }: { x: number; y: number; c: string }) {
  return <rect x={x} y={y} width={24} height={15} rx={2} {...trait(c)} />;
}
const TEINTES_CUBES = ["#ef4444", "#3b82f6", "#facc15", "#22c55e", "#a855f7"];

function Etape({ h, e }: { h: GsHistoire; e: number }) {
  switch (h) {
    case "fleur":
      return (
        <>
          <Terre />
          {e === 0 ? <ellipse cx={60} cy={85} rx={7} ry={4.5} {...trait("#78350f")} /> : null}
          {e === 1 ? (
            <>
              <path d="M 60 74 L 60 52" stroke="#15803d" strokeWidth={4} />
              <ellipse cx={51} cy={54} rx={9} ry={4.5} transform="rotate(25 51 54)" {...trait("#4ade80")} />
              <ellipse cx={69} cy={54} rx={9} ry={4.5} transform="rotate(-25 69 54)" {...trait("#4ade80")} />
            </>
          ) : null}
          {e === 2 ? <Chose chose="fleur" x={26} y={4} taille={70} /> : null}
        </>
      );
    case "bonhomme":
      return (
        <>
          <Neige />
          {e === 0 ? <circle cx={60} cy={64} r={15} {...trait("#ffffff")} /> : null}
          {e === 1 ? (
            <>
              <circle cx={60} cy={60} r={20} {...trait("#ffffff")} />
              <circle cx={60} cy={30} r={14} {...trait("#ffffff")} />
              <rect x={49} y={4} width={22} height={13} {...trait("#111827")} />
              <rect x={44} y={15} width={32} height={4} {...trait("#111827")} />
              <circle cx={55} cy={27} r={2} fill={ENCRE} />
              <circle cx={65} cy={27} r={2} fill={ENCRE} />
              <polygon points="60,31 74,34 60,36" {...trait("#f97316")} />
              <path d="M 47 42 Q 60 48 73 42" fill="none" stroke="#dc2626" strokeWidth={5} />
            </>
          ) : null}
          {e === 2 ? (
            <>
              <circle cx={100} cy={20} r={11} fill="#facc15" stroke="#f59e0b" strokeWidth={2} />
              <ellipse cx={58} cy={78} rx={38} ry={8} fill="#bae6fd" stroke="#38bdf8" strokeWidth={2} />
              <rect x={30} y={62} width={20} height={11} transform="rotate(-15 40 67)" {...trait("#111827")} />
              <polygon points="66,72 82,69 67,76" {...trait("#f97316")} />
            </>
          ) : null}
        </>
      );
    case "poussin":
      return (
        <>
          <ellipse cx={60} cy={84} rx={46} ry={11} {...trait("#d97706")} />
          {e === 0 ? <ellipse cx={60} cy={56} rx={18} ry={24} {...trait("#fffbeb")} /> : null}
          {e === 1 ? (
            <>
              <ellipse cx={60} cy={56} rx={18} ry={24} {...trait("#fffbeb")} />
              <path d="M 42 52 L 49 46 L 54 54 L 60 45 L 66 54 L 71 46 L 78 52" fill="none" stroke={ENCRE} strokeWidth={2.2} />
              <polygon points="57,47 63,47 60,40" {...trait("#f97316")} />
            </>
          ) : null}
          {e === 2 ? (
            <>
              <path d="M 14 80 Q 14 62 30 62 L 26 68 L 32 72 L 28 78 Z" {...trait("#fffbeb")} />
              <path d="M 106 80 Q 106 62 90 62 L 94 68 L 88 72 L 92 78 Z" {...trait("#fffbeb")} />
              <g transform="translate(32 26) scale(0.92)" dangerouslySetInnerHTML={{ __html: dessinAnimal("poussin") }} />
            </>
          ) : null}
        </>
      );
    case "gateau":
      if (e === 0) {
        return (
          <>
            <path d="M 72 40 L 98 10" stroke="#92400e" strokeWidth={5} strokeLinecap="round" />
            <path d="M 20 50 L 100 50 Q 96 90 60 90 Q 24 90 20 50 Z" {...trait("#93c5fd")} />
            <ellipse cx={60} cy={50} rx={40} ry={8} {...trait("#fde68a")} />
          </>
        );
      }
      if (e === 1) {
        return (
          <>
            <rect x={18} y={10} width={84} height={82} rx={6} {...trait("#cbd5e1")} />
            <circle cx={36} cy={21} r={4} {...trait("#475569")} />
            <circle cx={52} cy={21} r={4} {...trait("#475569")} />
            <rect x={28} y={34} width={64} height={46} rx={4} {...trait("#fed7aa")} />
            <rect x={40} y={56} width={40} height={18} rx={3} {...trait("#d97706")} />
            <path d="M 46 52 Q 50 46 46 40 M 60 52 Q 64 46 60 40 M 74 52 Q 78 46 74 40" fill="none" stroke="#f97316" strokeWidth={2} />
          </>
        );
      }
      return <Chose chose="gateau" x={20} y={8} taille={80} />;
    case "tour": {
      const n = e === 0 ? 1 : e === 1 ? 3 : 5;
      return (
        <>
          <rect x={4} y={88} width={112} height={8} fill="#d6d3d1" />
          {Array.from({ length: n }, (_, i) => (
            <Cube key={i} x={48} y={73 - i * 15} c={TEINTES_CUBES[i]} />
          ))}
          {e === 2 ? (
            <>
              <path d="M 60 13 L 60 2" stroke={ENCRE} strokeWidth={2} />
              <polygon points="60,2 74,6 60,10" {...trait("#ef4444")} />
            </>
          ) : null}
        </>
      );
    }
    case "pomme":
      if (e === 0) return <Chose chose="pomme" x={25} y={14} taille={72} />;
      if (e === 1) {
        return (
          <>
            <Chose chose="pomme" x={25} y={14} taille={72} />
            <circle cx={88} cy={50} r={15} {...trait("#fef9c3")} />
            <circle cx={96} cy={50} r={16} fill="#ffffff" />
          </>
        );
      }
      return (
        <>
          <path d="M 60 30 L 62 18" stroke={ENCRE} strokeWidth={3} strokeLinecap="round" />
          <path d="M 48 30 Q 62 26 72 30 Q 62 40 62 56 Q 62 72 72 82 Q 60 88 48 82 Q 58 72 58 56 Q 58 40 48 30 Z" {...trait("#fef9c3")} />
          <path d="M 48 30 Q 60 27 72 30 L 70 33 Q 60 30 50 33 Z" fill="#dc2626" />
          <path d="M 48 82 Q 60 86 72 82 L 70 79 Q 60 83 50 79 Z" fill="#dc2626" />
          <ellipse cx={60} cy={52} rx={1.6} ry={3} fill="#78350f" />
          <ellipse cx={60} cy={60} rx={1.6} ry={3} fill="#78350f" />
        </>
      );
  }
}

function Image({ h, e, x, y }: { h: GsHistoire; e: number; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={0} width={120} height={100} rx={10} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      <Etape h={h} e={e} />
    </g>
  );
}

// ─── L'arbre et l'enfant selon la saison ──────────────────────────────────────

function Arbre({ s }: { s: GsSaison }) {
  // Repère local 100 × 110, le pied du tronc en (50, 108).
  const branches = "M 50 60 L 30 36 M 50 54 L 70 30 M 40 48 L 36 26 M 62 44 L 78 44";
  return (
    <>
      <path d="M 44 108 L 47 60 L 53 60 L 56 108 Z" {...trait("#92400e")} />
      {s === "hiver" ? (
        <>
          <path d={branches} stroke={ENCRE} strokeWidth={6} strokeLinecap="round" />
          <path d={branches} stroke="#92400e" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M 27 33 Q 31 29 35 34 M 66 28 Q 71 25 74 31 M 33 25 Q 37 21 40 26 M 74 42 Q 78 38 82 43" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" fill="none" />
        </>
      ) : null}
      {s === "printemps" ? (
        <>
          <circle cx={50} cy={40} r={30} {...trait("#bbf7d0")} />
          {[[36, 28], [58, 22], [68, 42], [44, 50], [30, 44], [54, 36], [62, 56]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4.5} fill="#f472b6" stroke="#be185d" strokeWidth={1} />
          ))}
        </>
      ) : null}
      {s === "ete" ? (
        <>
          <circle cx={50} cy={40} r={32} {...trait("#16a34a")} />
          {[[38, 32], [60, 26], [66, 48], [42, 54]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4.5} {...trait("#dc2626")} />
          ))}
        </>
      ) : null}
      {s === "automne" ? (
        <>
          <circle cx={50} cy={40} r={28} {...trait("#fb923c")} />
          <circle cx={40} cy={34} r={10} fill="#dc2626" opacity={0.7} />
          <circle cx={62} cy={46} r={9} fill="#facc15" opacity={0.8} />
          {[[14, 80], [86, 74], [24, 100], [78, 96]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={6} ry={3.5} transform={`rotate(${i * 40} ${x} ${y})`} {...trait(i % 2 ? "#dc2626" : "#f97316")} />
          ))}
        </>
      ) : null}
    </>
  );
}

type Tenue = "froid" | "chaud" | "pluie" | "doux";

/** Un enfant de face ; repère local 100 × 140, les pieds en bas. */
function EnfantFace({ tenue }: { tenue: Tenue }) {
  const haut = { froid: "#2563eb", chaud: "#facc15", pluie: "#fde047", doux: "#4ade80" }[tenue];
  const bas = { froid: "#1e3a8a", chaud: "#ef4444", pluie: "#1e3a8a", doux: "#3b82f6" }[tenue];
  const manchesCourtes = tenue === "chaud";
  return (
    <>
      {tenue === "pluie" ? (
        <>
          <path d="M 80 34 L 80 92" stroke={ENCRE} strokeWidth={3} />
          <path d="M 44 36 Q 80 -4 116 36 Q 107 30 98 36 Q 89 30 80 36 Q 71 30 62 36 Q 53 30 44 36 Z" {...trait("#3b82f6")} />
        </>
      ) : null}
      {/* les jambes */}
      {tenue === "chaud" ? (
        <>
          <rect x={38} y={96} width={10} height={34} rx={4} {...trait(PEAU)} />
          <rect x={52} y={96} width={10} height={34} rx={4} {...trait(PEAU)} />
          <rect x={34} y={88} width={32} height={16} rx={3} {...trait(bas)} />
        </>
      ) : (
        <>
          <rect x={37} y={90} width={12} height={40} rx={4} {...trait(bas)} />
          <rect x={51} y={90} width={12} height={40} rx={4} {...trait(bas)} />
        </>
      )}
      {tenue === "froid" || tenue === "pluie" ? (
        <>
          <rect x={34} y={116} width={16} height={18} rx={3} {...trait(tenue === "pluie" ? "#16a34a" : "#78350f")} />
          <rect x={50} y={116} width={16} height={18} rx={3} {...trait(tenue === "pluie" ? "#16a34a" : "#78350f")} />
        </>
      ) : (
        <>
          <ellipse cx={42} cy={132} rx={9} ry={4} {...trait(tenue === "chaud" ? "#f59e0b" : "#ffffff")} />
          <ellipse cx={58} cy={132} rx={9} ry={4} {...trait(tenue === "chaud" ? "#f59e0b" : "#ffffff")} />
        </>
      )}
      {/* les bras */}
      <path d="M 34 52 L 20 84" stroke={ENCRE} strokeWidth={12} strokeLinecap="round" />
      <path d="M 34 52 L 20 84" stroke={manchesCourtes ? PEAU : haut} strokeWidth={8} strokeLinecap="round" />
      <path d="M 66 52 L 80 84" stroke={ENCRE} strokeWidth={12} strokeLinecap="round" />
      <path d="M 66 52 L 80 84" stroke={manchesCourtes ? PEAU : haut} strokeWidth={8} strokeLinecap="round" />
      {manchesCourtes ? (
        <>
          <path d="M 34 52 L 29 63" stroke={ENCRE} strokeWidth={13} strokeLinecap="round" />
          <path d="M 34 52 L 29 63" stroke={haut} strokeWidth={9} strokeLinecap="round" />
          <path d="M 66 52 L 71 63" stroke={ENCRE} strokeWidth={13} strokeLinecap="round" />
          <path d="M 66 52 L 71 63" stroke={haut} strokeWidth={9} strokeLinecap="round" />
        </>
      ) : null}
      <circle cx={19} cy={88} r={6.5} {...trait(tenue === "froid" ? "#dc2626" : PEAU)} />
      <circle cx={81} cy={88} r={6.5} {...trait(tenue === "froid" ? "#dc2626" : PEAU)} />
      {/* le corps : manteau long en hiver */}
      <rect x={32} y={44} width={36} height={tenue === "froid" || tenue === "pluie" ? 56 : 48} rx={9} {...trait(haut)} />
      {tenue === "froid" || tenue === "pluie" ? <path d="M 50 48 L 50 98" stroke={ENCRE} strokeWidth={1.5} /> : null}
      {/* la tête */}
      <circle cx={50} cy={26} r={17} {...trait(PEAU)} />
      <circle cx={44} cy={26} r={2.2} fill={ENCRE} />
      <circle cx={56} cy={26} r={2.2} fill={ENCRE} />
      <path d="M 44 33 Q 50 38 56 33" fill="none" stroke={ENCRE} strokeWidth={1.8} strokeLinecap="round" />
      {tenue === "froid" ? (
        <>
          <path d="M 33 22 Q 33 2 50 2 Q 67 2 67 22 Z" {...trait("#2563eb")} />
          <rect x={31} y={17} width={38} height={8} rx={3} {...trait("#facc15")} />
          <circle cx={50} cy={2} r={5} {...trait("#ffffff")} />
          <rect x={34} y={40} width={32} height={9} rx={4} {...trait("#dc2626")} />
          <rect x={54} y={44} width={8} height={22} rx={3} {...trait("#dc2626")} />
        </>
      ) : null}
      {tenue === "chaud" ? (
        <>
          <path d="M 33 18 Q 33 6 50 6 Q 67 6 67 18 Z" {...trait("#ef4444")} />
          <path d="M 60 18 L 80 18 Q 80 22 66 22 Z" {...trait("#ef4444")} />
          <rect x={39} y={22} width={9} height={6} rx={2} fill="#111827" />
          <rect x={52} y={22} width={9} height={6} rx={2} fill="#111827" />
          <path d="M 48 25 L 52 25" stroke="#111827" strokeWidth={1.5} />
        </>
      ) : null}
      {tenue === "pluie" ? <path d="M 32 26 Q 32 6 50 6 Q 68 6 68 26 L 64 26 Q 64 12 50 12 Q 36 12 36 26 Z" {...trait("#fde047")} /> : null}
      {tenue === "doux" ? <path d="M 33 22 Q 34 8 50 8 Q 66 8 67 22 Q 58 14 50 16 Q 42 14 33 22 Z" {...trait("#92400e")} /> : null}
    </>
  );
}

const TENUE_DE: Record<GsSaison, Tenue> = { hiver: "froid", printemps: "doux", ete: "chaud", automne: "pluie" };
const CIEL: Record<GsSaison, string> = { hiver: "#cbd5e1", printemps: "#bae6fd", ete: "#7dd3fc", automne: "#d1d5db" };
const SOL: Record<GsSaison, string> = { hiver: "#f8fafc", printemps: "#86efac", ete: "#4ade80", automne: "#d6a065" };

function Nuage({ x, y, c = "#f1f5f9" }: { x: number; y: number; c?: string }) {
  return <path d={`M ${x} ${y} q -14 0 -14 -10 q 0 -12 14 -10 q 4 -12 18 -8 q 12 -6 18 6 q 12 0 12 12 q 0 10 -12 10 Z`} {...trait(c)} />;
}

function Saison({ s }: { s: GsSaison }) {
  return (
    <>
      <rect x={0} y={0} width={240} height={160} fill={CIEL[s]} />
      {s === "ete" ? (
        <g>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return <line key={i} x1={212 + 19 * Math.cos(a)} y1={26 + 19 * Math.sin(a)} x2={212 + 27 * Math.cos(a)} y2={26 + 27 * Math.sin(a)} stroke="#f59e0b" strokeWidth={3.5} strokeLinecap="round" />;
          })}
          <circle cx={212} cy={26} r={14} fill="#facc15" stroke="#f59e0b" strokeWidth={2} />
        </g>
      ) : null}
      {s === "printemps" ? (
        <>
          <circle cx={218} cy={24} r={12} fill="#fde047" stroke="#f59e0b" strokeWidth={2} />
          <Nuage x={128} y={30} c="#ffffff" />
        </>
      ) : null}
      {s === "automne" ? (
        <>
          <Nuage x={184} y={30} c="#94a3b8" />
          {[[192, 42], [206, 50], [220, 40], [230, 56], [198, 62], [224, 72]].map(([x, y], i) => (
            <path key={i} d={`M ${x} ${y} l -3 8`} stroke="#2563eb" strokeWidth={2.5} strokeLinecap="round" />
          ))}
        </>
      ) : null}
      {s === "hiver" ? (
        <>
          <Nuage x={184} y={30} c="#e2e8f0" />
          {[[140, 50], [170, 60], [200, 48], [222, 70], [120, 22], [96, 40], [150, 86], [230, 100], [110, 70]].map(([x, y], i) => (
            <g key={i} stroke="#ffffff" strokeWidth={2} strokeLinecap="round">
              <line x1={x - 4} y1={y} x2={x + 4} y2={y} />
              <line x1={x} y1={y - 4} x2={x} y2={y + 4} />
              <line x1={x - 3} y1={y - 3} x2={x + 3} y2={y + 3} />
              <line x1={x - 3} y1={y + 3} x2={x + 3} y2={y - 3} />
            </g>
          ))}
        </>
      ) : null}
      <path d="M 0 160 L 0 128 Q 60 118 120 126 Q 180 118 240 128 L 240 160 Z" {...trait(SOL[s])} />
      {s === "printemps" ? (
        [[150, 140], [210, 146], [120, 150], [228, 136]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={4} fill={i % 2 ? "#f472b6" : "#facc15"} stroke={ENCRE} strokeWidth={1} />
          </g>
        ))
      ) : null}
      <g transform="translate(6 24)">
        <Arbre s={s} />
      </g>
      <g transform="translate(118 40) scale(0.85)">
        <EnfantFace tenue={TENUE_DE[s]} />
      </g>
    </>
  );
}

// ─── Les moments vécus (100 × 90) ─────────────────────────────────────────────

function Activite({ a }: { a: GsActivite }) {
  switch (a) {
    case "nuit":
      return (
        <>
          <rect x={0} y={0} width={100} height={90} rx={8} fill="#1e3a8a" />
          <path d="M 80 10 A 11 11 0 1 0 90 26 A 8 8 0 1 1 80 10 Z" fill="#fde047" />
          <circle cx={20} cy={14} r={2} fill="#fde047" />
          <circle cx={56} cy={10} r={1.8} fill="#fde047" />
          <rect x={8} y={44} width={10} height={38} {...trait("#b45309")} />
          <rect x={10} y={60} width={84} height={16} rx={3} {...trait("#b45309")} />
          <rect x={16} y={50} width={22} height={12} rx={5} {...trait("#ffffff")} />
          <circle cx={28} cy={50} r={9} {...trait(PEAU)} />
          <path d="M 23 50 Q 25 52 27 50 M 30 50 Q 32 52 34 50" fill="none" stroke={ENCRE} strokeWidth={1.4} />
          <path d="M 36 52 Q 66 42 92 54 L 92 64 L 36 64 Z" {...trait("#f472b6")} />
          <text x={44} y={34} fontFamily={ECOLE} fontSize={13} fill="#ffffff" fontWeight={700}>z z</text>
        </>
      );
    case "vacances":
      return (
        <>
          <circle cx={78} cy={18} r={11} fill="#facc15" stroke="#f59e0b" strokeWidth={2} />
          <path d="M 0 90 L 0 74 Q 50 66 100 74 L 100 90 Z" fill="#fde68a" />
          <path d="M 30 36 L 30 28 Q 30 24 34 24 L 50 24 Q 54 24 54 28 L 54 36" fill="none" stroke={ENCRE} strokeWidth={3} />
          <rect x={16} y={36} width={52} height={40} rx={5} {...trait("#b45309")} />
          <path d="M 16 50 L 68 50" stroke={ENCRE} strokeWidth={1.5} />
          <rect x={26} y={40} width={8} height={32} fill="#fbbf24" />
          <rect x={50} y={40} width={8} height={32} fill="#fbbf24" />
        </>
      );
    case "repas":
      return (
        <>
          <path d="M 12 16 L 12 74 M 6 16 L 6 32 Q 6 38 12 38 Q 18 38 18 32 L 18 16" fill="none" stroke="#64748b" strokeWidth={3} strokeLinecap="round" />
          <circle cx={50} cy={46} r={28} {...trait("#ffffff")} />
          <circle cx={50} cy={46} r={19} fill="none" stroke="#cbd5e1" strokeWidth={1.5} />
          <ellipse cx={45} cy={44} rx={9} ry={6} {...trait("#b45309")} />
          {[[56, 50], [60, 44], [54, 40], [58, 55]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={3} fill="#22c55e" stroke="#15803d" strokeWidth={1} />
          ))}
          <path d="M 90 16 L 90 74 M 90 16 Q 97 30 90 44" fill="#cbd5e1" stroke="#64748b" strokeWidth={3} strokeLinecap="round" />
        </>
      );
    case "mains":
      return (
        <>
          <path d="M 30 6 L 64 6 Q 72 6 72 14 L 72 22" fill="none" stroke="#64748b" strokeWidth={8} strokeLinecap="round" />
          <rect x={44} y={0} width={8} height={10} rx={2} fill="#94a3b8" />
          {[[72, 32], [70, 42], [74, 48]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={2.5} ry={4} fill="#38bdf8" />
          ))}
          <ellipse cx={60} cy={66} rx={20} ry={11} transform="rotate(-15 60 66)" {...trait(PEAU)} />
          <ellipse cx={80} cy={68} rx={20} ry={11} transform="rotate(15 80 68)" {...trait(PEAU)} />
          {[[40, 56, 6], [30, 70, 4.5], [46, 80, 5]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={1.5} />
          ))}
        </>
      );
    case "dents":
      return (
        <>
          <path d="M 30 22 Q 30 8 42 10 Q 50 14 58 10 Q 70 8 70 22 Q 70 36 64 48 Q 60 60 56 50 Q 52 40 50 40 Q 48 40 44 50 Q 40 60 36 48 Q 30 36 30 22 Z" {...trait("#ffffff")} />
          <rect x={10} y={66} width={66} height={8} rx={4} transform="rotate(-12 43 70)" {...trait("#22c55e")} />
          <rect x={64} y={52} width={22} height={10} rx={2} transform="rotate(-12 75 57)" {...trait("#e0f2fe")} />
        </>
      );
    case "bougies":
      return (
        <>
          <Chose chose="gateau" x={34} y={18} taille={64} />
          <circle cx={14} cy={36} r={12} {...trait(PEAU)} />
          <circle cx={20} cy={34} r={3} fill="#ef4444" />
          <path d="M 28 30 L 40 26 M 28 36 L 42 36 M 28 42 L 40 46" stroke="#38bdf8" strokeWidth={2.5} strokeLinecap="round" />
        </>
      );
    case "clin":
      return (
        <>
          <circle cx={50} cy={45} r={36} {...trait(PEAU)} />
          <path d="M 26 38 Q 34 30 42 38 Q 34 44 26 38 Z" {...trait("#ffffff")} />
          <circle cx={34} cy={38} r={3.5} fill={ENCRE} />
          <path d="M 58 40 Q 66 46 74 40" fill="none" stroke={ENCRE} strokeWidth={2.5} strokeLinecap="round" />
          <path d="M 60 44 L 58 48 M 66 46 L 66 50 M 72 44 L 74 48" stroke={ENCRE} strokeWidth={1.5} />
          <path d="M 36 60 Q 50 70 64 60" fill="none" stroke={ENCRE} strokeWidth={2.5} strokeLinecap="round" />
        </>
      );
    case "dessin_anime":
      return (
        <>
          <path d="M 40 14 L 30 2 M 60 14 L 70 2" stroke={ENCRE} strokeWidth={2.5} strokeLinecap="round" />
          <rect x={8} y={14} width={84} height={62} rx={8} {...trait("#475569")} />
          <rect x={16} y={21} width={68} height={48} rx={4} fill="#bae6fd" />
          <g transform="translate(34 26) scale(0.62)" dangerouslySetInnerHTML={{ __html: dessinAnimal("lapin") }} />
          <rect x={36} y={78} width={28} height={6} rx={2} {...trait("#475569")} />
        </>
      );
    case "recreation":
      return (
        <>
          <rect x={0} y={80} width={100} height={10} fill="#d6d3d1" />
          <path d="M 14 80 L 14 22 M 30 80 L 30 22 M 14 34 L 30 34 M 14 48 L 30 48 M 14 62 L 30 62" stroke="#2563eb" strokeWidth={3} />
          <path d="M 30 22 Q 50 26 60 50 Q 68 74 88 78 L 90 72 Q 72 68 66 48 Q 56 20 30 16 Z" {...trait("#ef4444")} />
          <Chose chose="ballon" x={60} y={18} taille={28} />
        </>
      );
  }
}

// ─── Le sablier (80 × 120) ────────────────────────────────────────────────────

function Sablier({ reste, couleur }: { reste: number; couleur: string }) {
  const r = Math.min(1, Math.max(0, reste));
  const haut = 16 + (1 - r) * 40; // le haut du sable d'en haut
  const tas = (1 - r) * 40; // la hauteur du tas d'en bas
  return (
    <>
      <defs>
        <clipPath id="gs-sablier-haut">
          <path d="M 17 16 Q 17 44 38 60 L 42 60 Q 63 44 63 16 Z" />
        </clipPath>
        <clipPath id="gs-sablier-bas">
          <path d="M 38 60 Q 17 76 17 104 L 63 104 Q 63 76 42 60 Z" />
        </clipPath>
      </defs>
      <rect x={6} y={4} width={68} height={12} rx={3} {...trait(couleur)} />
      <rect x={6} y={104} width={68} height={12} rx={3} {...trait(couleur)} />
      <rect x={9} y={16} width={5} height={88} {...trait(couleur)} />
      <rect x={66} y={16} width={5} height={88} {...trait(couleur)} />
      <path d="M 17 16 Q 17 44 38 60 Q 17 76 17 104 L 63 104 Q 63 76 42 60 Q 63 44 63 16 Z" fill="#f0f9ff" />
      {r > 0 ? <rect x={10} y={haut} width={60} height={60 - haut} fill="#f59e0b" clipPath="url(#gs-sablier-haut)" /> : null}
      {r < 1 ? <path d={`M 14 104 L 14 ${104 - tas * 0.6} Q 40 ${104 - tas * 1.4} 66 ${104 - tas * 0.6} L 66 104 Z`} fill="#f59e0b" clipPath="url(#gs-sablier-bas)" /> : null}
      {r > 0 && r < 1 ? <line x1={40} y1={60} x2={40} y2={104 - tas} stroke="#f59e0b" strokeWidth={2} /> : null}
      <path d="M 17 16 Q 17 44 38 60 Q 17 76 17 104 L 63 104 Q 63 76 42 60 Q 63 44 63 16 Z" fill="none" stroke={ENCRE} strokeWidth={T} />
    </>
  );
}

// ─── Le train de la semaine et le tableau de la date ──────────────────────────

function Semaine({ aujourdhui, cache }: { aujourdhui?: number; cache?: number }) {
  return (
    <>
      {JOURS.map((j, i) => {
        const x = 8 + i * 78;
        const cachee = cache === i;
        return (
          <g key={j}>
            {i > 0 ? <line x1={x - 8} y1={74} x2={x} y2={74} stroke={ENCRE} strokeWidth={3} /> : null}
            <rect x={x} y={44} width={70} height={46} rx={6} {...trait(cachee ? "#e5e7eb" : COULEURS_JOURS[i])} strokeWidth={aujourdhui === i ? 4 : T} />
            <rect x={x + 5} y={52} width={60} height={24} rx={4} fill="#ffffff" stroke={ENCRE} strokeWidth={1} />
            <text x={x + 35} y={69} textAnchor="middle" fontFamily={ECOLE} fontSize={cachee ? 18 : 13} fontWeight={700} fill={ENCRE}>
              {cachee ? "?" : j}
            </text>
            <circle cx={x + 16} cy={94} r={7} {...trait("#475569")} />
            <circle cx={x + 54} cy={94} r={7} {...trait("#475569")} />
            {aujourdhui === i ? (
              <polygon
                points={Array.from({ length: 10 }, (_, k) => {
                  const rr = k % 2 === 0 ? 17 : 7;
                  const a = ((k * 36 - 90) * Math.PI) / 180;
                  return `${(x + 35 + rr * Math.cos(a)).toFixed(1)},${(22 + rr * Math.sin(a)).toFixed(1)}`;
                }).join(" ")}
                {...trait("#facc15")}
              />
            ) : null}
          </g>
        );
      })}
    </>
  );
}

function PetitDessinMois({ m, x, y }: { m: number; x: number; y: number }) {
  const s = saisonDuMois(m);
  if (s === "hiver") {
    return (
      <g stroke="#38bdf8" strokeWidth={2.5} strokeLinecap="round">
        <line x1={x - 9} y1={y} x2={x + 9} y2={y} />
        <line x1={x} y1={y - 9} x2={x} y2={y + 9} />
        <line x1={x - 6} y1={y - 6} x2={x + 6} y2={y + 6} />
        <line x1={x - 6} y1={y + 6} x2={x + 6} y2={y - 6} />
      </g>
    );
  }
  if (s === "ete") return <circle cx={x} cy={y} r={8} fill="#facc15" stroke="#f59e0b" strokeWidth={2} />;
  if (s === "printemps") return <Chose chose="fleur" x={x - 10} y={y - 10} taille={20} />;
  return <ellipse cx={x} cy={y} rx={9} ry={5} transform={`rotate(-30 ${x} ${y})`} {...trait("#f97316")} />;
}

function TableauDate({ jour, numero, mois, couleur }: { jour: number; numero: number; mois: number; couleur: string }) {
  return (
    <>
      <rect x={3} y={3} width={314} height={124} rx={8} fill="#166534" stroke={couleur} strokeWidth={7} />
      <text x={160} y={30} textAnchor="middle" fontFamily={ECOLE} fontSize={14} fill="#ffffff">Aujourd'hui, nous sommes</text>
      <rect x={16} y={48} width={112} height={56} rx={6} {...trait(COULEURS_JOURS[jour])} />
      <text x={72} y={83} textAnchor="middle" fontFamily={ECOLE} fontSize={19} fontWeight={700} fill="#ffffff" stroke={ENCRE} strokeWidth={0.6}>
        {JOURS[jour]}
      </text>
      <rect x={136} y={48} width={52} height={56} rx={6} {...trait("#ffffff")} />
      <text x={162} y={87} textAnchor="middle" fontFamily={ECOLE} fontSize={30} fontWeight={700} fill={ENCRE}>
        {numero}
      </text>
      <rect x={196} y={48} width={110} height={56} rx={6} {...trait("#ffffff")} />
      <text x={238} y={83} textAnchor="middle" fontFamily={ECOLE} fontSize={MOIS[mois].length > 7 ? 14 : 17} fontWeight={700} fill={ENCRE}>
        {MOIS[mois]}
      </text>
      <PetitDessinMois m={mois} x={290} y={62} />
    </>
  );
}

export default function GsTempsCanvas({ figure }: Props) {
  if (figure.kind !== "gs_temps") return null;
  const f = figure as GsTempsCanvasData;
  switch (f.variante) {
    case "etape":
      return (
        <Svg l={124} h={104} max={170} label={f.description ?? ETAPES[f.histoire][f.etape]}>
          <Image h={f.histoire} e={f.etape} x={2} y={2} />
        </Svg>
      );
    case "frise": {
      const l = 3 * 120 + 2 * 28 + 20;
      return (
        <Svg l={l} h={124} max={460} min={f.couleur ? 280 : undefined} label={f.description ?? "trois images à remettre dans l'ordre"}>
          <rect x={3} y={3} width={l - 6} height={118} rx={12} fill="#ffffff" stroke={f.couleur ?? "#94a3b8"} strokeWidth={f.couleur ? 6 : 2} />
          {f.ordre.map((e, i) => {
            const x = 10 + i * 148;
            return (
              <g key={i}>
                {f.cache === i ? (
                  <g transform={`translate(${x} 12)`}>
                    <rect x={0} y={0} width={120} height={100} rx={10} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={2} strokeDasharray="6 5" />
                    <text x={60} y={66} textAnchor="middle" fontFamily={ECOLE} fontSize={44} fontWeight={700} fill="#64748b">?</text>
                  </g>
                ) : (
                  <Image h={f.histoire} e={e} x={x} y={12} />
                )}
                {i < 2 ? <polygon points={`${x + 126},56 ${x + 142},62 ${x + 126},68`} fill="#94a3b8" /> : null}
              </g>
            );
          })}
        </Svg>
      );
    }
    case "semaine":
      return (
        <Svg l={554} h={106} max={560} label={f.description ?? "le train des jours de la semaine"}>
          <Semaine aujourdhui={f.aujourdhui} cache={f.cache} />
        </Svg>
      );
    case "date":
      return (
        <Svg l={320} h={130} max={360} min={f.couleur ? 250 : undefined} label={f.description ?? "le tableau de la date"}>
          <TableauDate jour={f.jour} numero={f.numero} mois={f.mois} couleur={f.couleur ?? "#92400e"} />
        </Svg>
      );
    case "saison":
      return (
        <Svg l={240} h={160} max={340} label={f.description ?? "un paysage"}>
          <Saison s={f.saison} />
        </Svg>
      );
    case "arbre":
      return (
        <Svg l={100} h={112} max={140} label={f.description ?? "un arbre"}>
          <Arbre s={f.saison} />
        </Svg>
      );
    case "habits":
      return (
        <Svg l={120} h={140} max={150} label={f.description ?? "un enfant habillé"}>
          <g transform="translate(4 2)">
            <EnfantFace tenue={f.tenue} />
          </g>
        </Svg>
      );
    case "activite":
      return (
        <Svg l={100} h={90} max={140} label={f.description ?? ACTIVITES[f.activite].nom}>
          <Activite a={f.activite} />
        </Svg>
      );
    case "sablier":
      return (
        <Svg l={80} h={120} max={110} label={f.description ?? "un sablier"}>
          <Sablier reste={f.reste} couleur={f.couleur ?? "#b45309"} />
        </Svg>
      );
    default:
      return null;
  }
}
