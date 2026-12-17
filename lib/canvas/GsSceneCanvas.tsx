// lib/canvas/GsSceneCanvas.tsx
"use client";

// ─── LA SCÈNE D'UN PROBLÈME DE GRANDE SECTION (15/12/2026) ────────────────────
// Voir `GsSceneCanvasData` (lib/canvas/gs-problemes-types.ts) et
// manim/PLAN-grande-section.md §3 E. Des tas d'objets ou d'animaux, côte à
// côte : dans une boîte (OUVERTE, ou FERMÉE : on ne voit plus dedans, il faut
// se souvenir du nombre dit par la voix), une assiette, un nid, un panier.
// Une flèche montre ceux qui ARRIVENT (vers la zone d'avant) ou qui PARTENT
// (pâlis, vers la droite). La bande numérique de 1 à 12 et son pion.
// ⛔ Aucun nombre écrit, sauf sur les cases de la bande numérique.

import type * as React from "react";
import type { CanvasFigure } from "@/lib/tutor-v4/types";
import { dessinAnimal, FICHES, hasard, type AnimalId } from "@/lib/canvas/animaux";
import type { GsChose, GsObjetId, GsSceneCanvasData, GsZone } from "./gs-problemes-types";

const ENCRE = "#1f2937";
const PEAU = "#fcd9b6";

const estAnimal = (c: GsChose): c is AnimalId => c in FICHES;

/** Les objets de la GS, dessinés dans un carré 60 × 60, traits calmes. */
export function dessinObjet(o: GsObjetId, c?: string): React.ReactNode {
  const t = { stroke: ENCRE, strokeWidth: 2, strokeLinejoin: "round" as const };
  switch (o) {
    case "bille":
      return (
        <>
          <circle cx={30} cy={30} r={19} fill={c ?? "#3b82f6"} {...t} />
          <circle cx={23} cy={23} r={6} fill="#ffffff" opacity={0.6} />
        </>
      );
    case "cube":
      return (
        <>
          <rect x={10} y={16} width={34} height={34} fill={c ?? "#ef4444"} {...t} />
          <polygon points="10,16 18,8 52,8 44,16" fill={c ?? "#ef4444"} {...t} />
          <polygon points="10,16 18,8 52,8 44,16" fill="#ffffff" opacity={0.35} />
          <polygon points="44,16 52,8 52,42 44,50" fill={c ?? "#ef4444"} {...t} />
          <polygon points="44,16 52,8 52,42 44,50" fill="#000000" opacity={0.2} />
        </>
      );
    case "jeton":
      return (
        <>
          <circle cx={30} cy={30} r={20} fill={c ?? "#facc15"} {...t} />
          <circle cx={30} cy={30} r={13} fill="none" stroke="#ffffff" strokeWidth={2.5} strokeDasharray="4 3" />
        </>
      );
    case "gateau":
      return (
        <>
          <polygon points="15,34 45,34 40,55 20,55" fill="#d97706" {...t} />
          <line x1={25} y1={35} x2={26} y2={54} stroke={ENCRE} strokeWidth={1.2} />
          <line x1={35} y1={35} x2={34} y2={54} stroke={ENCRE} strokeWidth={1.2} />
          <circle cx={21} cy={31} r={9} fill={c ?? "#f9a8d4"} {...t} />
          <circle cx={39} cy={31} r={9} fill={c ?? "#f9a8d4"} {...t} />
          <circle cx={30} cy={24} r={11} fill={c ?? "#f9a8d4"} {...t} />
          <circle cx={30} cy={11} r={5} fill="#dc2626" {...t} />
        </>
      );
    case "pomme":
      return (
        <>
          <path d="M30 20 C18 12 6 22 10 38 C13 50 24 56 30 52 C36 56 47 50 50 38 C54 22 42 12 30 20 Z" fill={c ?? "#ef4444"} {...t} />
          <path d="M30 20 L32 9" stroke="#78350f" strokeWidth={3} strokeLinecap="round" />
          <ellipse cx={39} cy={12} rx={7} ry={3.5} transform="rotate(-25 39 12)" fill="#22c55e" stroke={ENCRE} strokeWidth={1.2} />
        </>
      );
    case "fraise":
      return (
        <>
          <path d="M30 56 C14 42 10 26 17 20 C23 15 37 15 43 20 C50 26 46 42 30 56 Z" fill="#ef4444" {...t} />
          {[[24, 28], [36, 28], [30, 36], [22, 38], [38, 38], [30, 46]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={1.4} ry={2.2} fill="#fde047" />
          ))}
          <path d="M18 19 L24 12 L30 18 L36 12 L42 19 Z" fill="#22c55e" stroke={ENCRE} strokeWidth={1.5} strokeLinejoin="round" />
        </>
      );
    case "carotte":
      return (
        <>
          <path d="M20 20 L40 20 L31 57 Z" fill="#f97316" {...t} />
          <line x1={24} y1={30} x2={29} y2={30} stroke={ENCRE} strokeWidth={1.3} />
          <line x1={31} y1={39} x2={36} y2={39} stroke={ENCRE} strokeWidth={1.3} />
          <path d="M30 20 C26 12 22 8 18 6 M30 20 C30 12 30 6 30 3 M30 20 C34 12 38 8 42 6" stroke="#16a34a" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </>
      );
    case "oeuf":
      return <ellipse cx={30} cy={32} rx={15} ry={20} fill={c ?? "#fef3c7"} {...t} />;
    case "bonbon":
      return (
        <>
          <polygon points="20,30 6,20 6,40" fill={c ?? "#a855f7"} {...t} />
          <polygon points="40,30 54,20 54,40" fill={c ?? "#a855f7"} {...t} />
          <circle cx={30} cy={30} r={12} fill={c ?? "#a855f7"} {...t} />
          <path d="M24 24 L36 36" stroke="#ffffff" strokeWidth={3} opacity={0.6} />
        </>
      );
    case "ballon":
      return (
        <>
          <path d="M30 42 C33 46 31 52 30 58" stroke={ENCRE} strokeWidth={1.5} fill="none" />
          <ellipse cx={30} cy={23} rx={15} ry={18} fill={c ?? "#ef4444"} {...t} />
          <polygon points="27,42 33,42 30,39" fill={c ?? "#ef4444"} stroke={ENCRE} strokeWidth={1.2} />
          <ellipse cx={24} cy={16} rx={3.5} ry={6} fill="#ffffff" opacity={0.5} />
        </>
      );
    case "fleur":
      return (
        <>
          <path d="M30 30 L30 57" stroke="#16a34a" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={38} cy={46} rx={6} ry={3} transform="rotate(-30 38 46)" fill="#22c55e" />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle
              key={a}
              cx={30 + 10 * Math.cos((a * Math.PI) / 180 - Math.PI / 2)}
              cy={22 + 10 * Math.sin((a * Math.PI) / 180 - Math.PI / 2)}
              r={7.5}
              fill={c ?? "#f472b6"}
              stroke={ENCRE}
              strokeWidth={1.5}
            />
          ))}
          <circle cx={30} cy={22} r={5.5} fill="#facc15" stroke={ENCRE} strokeWidth={1.5} />
        </>
      );
    case "velo":
      return (
        <>
          <circle cx={15} cy={41} r={11} fill="none" stroke={ENCRE} strokeWidth={3} />
          <circle cx={45} cy={41} r={11} fill="none" stroke={ENCRE} strokeWidth={3} />
          <path d="M15 41 L25 25 L41 25 L45 41 M25 25 L30 41 L15 41 M30 41 L41 25" stroke={c ?? "#2563eb"} strokeWidth={3.5} fill="none" strokeLinejoin="round" />
          <path d="M22 21 L30 21 M41 25 L39 16 L45 15" stroke={ENCRE} strokeWidth={3} fill="none" strokeLinecap="round" />
        </>
      );
    case "poupee":
      return (
        <>
          <path d="M30 25 L15 52 L45 52 Z" fill={c ?? "#ec4899"} {...t} />
          <line x1={25} y1={52} x2={25} y2={58} stroke={ENCRE} strokeWidth={3} />
          <line x1={35} y1={52} x2={35} y2={58} stroke={ENCRE} strokeWidth={3} />
          <path d="M20 16 C20 3 40 3 40 16 L42 26 L18 26 Z" fill="#a16207" />
          <circle cx={30} cy={16} r={9} fill={PEAU} {...t} />
          <circle cx={27} cy={15} r={1.3} fill={ENCRE} />
          <circle cx={33} cy={15} r={1.3} fill={ENCRE} />
        </>
      );
    case "enfant":
      return (
        <>
          <rect x={19} y={26} width={22} height={18} rx={6} fill={c ?? "#22c55e"} {...t} />
          <rect x={21} y={43} width={7} height={14} rx={3} fill="#1e3a8a" stroke={ENCRE} strokeWidth={1.5} />
          <rect x={32} y={43} width={7} height={14} rx={3} fill="#1e3a8a" stroke={ENCRE} strokeWidth={1.5} />
          <circle cx={30} cy={15} r={10} fill={PEAU} {...t} />
          <path d="M20 13 C22 3 38 3 40 13 C35 9 25 9 20 13 Z" fill="#78350f" />
          <circle cx={26.5} cy={15} r={1.3} fill={ENCRE} />
          <circle cx={33.5} cy={15} r={1.3} fill={ENCRE} />
          <path d="M27 19 Q30 21.5 33 19" stroke={ENCRE} strokeWidth={1.3} fill="none" />
        </>
      );
    case "biscuit":
      return (
        <>
          <circle cx={30} cy={30} r={20} fill="#d4a373" {...t} />
          {[[23, 23], [36, 25], [28, 36], [39, 37], [20, 33]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.6} fill="#5b3a1e" />
          ))}
        </>
      );
    case "os":
      return (
        <>
          <rect x={16} y={25} width={28} height={10} fill="#f5f5f4" stroke={ENCRE} strokeWidth={2} />
          {[[14, 24], [14, 36], [46, 24], [46, 36]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={6.5} fill="#f5f5f4" stroke={ENCRE} strokeWidth={2} />
          ))}
          <rect x={14} y={26.5} width={32} height={7} fill="#f5f5f4" />
        </>
      );
    case "chapeau":
      return (
        <>
          <path d="M30 9 L15 52 L45 52 Z" fill={c ?? "#3b82f6"} {...t} />
          <path d="M22 32 L38 32 M19 42 L41 42" stroke="#ffffff" strokeWidth={3} />
          <circle cx={30} cy={8} r={5} fill="#facc15" stroke={ENCRE} strokeWidth={1.5} />
        </>
      );
  }
}

function Chose({ chose, couleur, x, y, cote, angle = 0 }: { chose: GsChose; couleur?: string; x: number; y: number; cote: number; angle?: number }) {
  const s = cote / 60;
  const transform = `translate(${x} ${y}) scale(${s})${angle ? ` rotate(${angle} 30 30)` : ""}`;
  if (estAnimal(chose)) {
    return <g transform={transform} dangerouslySetInnerHTML={{ __html: dessinAnimal(chose, couleur ? { couleur } : {}) }} />;
  }
  return <g transform={transform}>{dessinObjet(chose, couleur)}</g>;
}

// ─── La mise en page ──────────────────────────────────────────────────────────

const PAD = 10;
const NOM = 20;
const FLECHE = 48;
const ECART = 22;
const LARGEUR_MAX = 600;

type Placee = { zone: GsZone; x: number; y: number; l: number; h: number; cols: number; rows: number; n: number };

function mesurer(z: GsZone, cote: number) {
  const n = z.tas.reduce((s, t) => s + t.nombre, 0);
  if (z.contenant === "boite_fermee") return { l: cote * 2.8 + 2 * PAD, h: cote * 2 + 2 * PAD, cols: 0, rows: 0, n };
  const defaut = z.contenant === "assiette" || z.contenant === "nid" ? 3 : 5;
  const cols = Math.max(1, Math.min(z.colonnes ?? defaut, n));
  const rows = Math.max(1, Math.ceil(n / cols));
  // Le nom écrit sous la zone ne doit pas déborder sur la voisine (un seul animal, « dans le clapier »).
  const lNom = z.nom ? z.nom.length * 8.4 + 2 * PAD : 0;
  return { l: Math.max(cols * cote + 2 * PAD, lNom), h: rows * cote + 2 * PAD, cols, rows, n };
}

function Contenant({ p }: { p: Placee }) {
  const { x, y, l, h } = p;
  switch (p.zone.contenant) {
    case "boite":
      return (
        <g>
          <polygon points={`${x},${y + 6} ${x - 10},${y - 8} ${x + l * 0.35},${y - 8} ${x + l * 0.4},${y + 6}`} fill="#e7b874" stroke="#92400e" strokeWidth={2} strokeLinejoin="round" />
          <polygon points={`${x + l},${y + 6} ${x + l + 10},${y - 8} ${x + l * 0.65},${y - 8} ${x + l * 0.6},${y + 6}`} fill="#e7b874" stroke="#92400e" strokeWidth={2} strokeLinejoin="round" />
          <rect x={x} y={y + 6} width={l} height={h - 6} rx={4} fill="#fdf0d5" stroke="#92400e" strokeWidth={3} />
        </g>
      );
    case "boite_fermee":
      return (
        <g>
          <rect x={x} y={y + 14} width={l} height={h - 14} rx={4} fill="#d9a05b" stroke="#92400e" strokeWidth={3} />
          <rect x={x - 5} y={y + 2} width={l + 10} height={16} rx={3} fill="#c98a45" stroke="#92400e" strokeWidth={3} />
          <rect x={x + l / 2 - 9} y={y + 2} width={18} height={h - 2} fill="#f5deb3" stroke="#92400e" strokeWidth={1.5} />
        </g>
      );
    case "assiette":
      return (
        <g>
          <ellipse cx={x + l / 2} cy={y + h / 2 + 4} rx={l / 2 + 8} ry={h / 2 + 6} fill="#ffffff" stroke="#94a3b8" strokeWidth={3} />
          <ellipse cx={x + l / 2} cy={y + h / 2 + 4} rx={l / 2 - 4} ry={h / 2 - 4} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={2} />
        </g>
      );
    case "nid":
      return (
        <g>
          <ellipse cx={x + l / 2} cy={y + h * 0.62} rx={l / 2 + 8} ry={h * 0.42} fill="#a16207" stroke="#713f12" strokeWidth={3} />
          <path d={`M${x - 4} ${y + h * 0.55} Q${x + l / 2} ${y + h * 0.8} ${x + l + 4} ${y + h * 0.55} M${x} ${y + h * 0.75} Q${x + l / 2} ${y + h * 0.95} ${x + l} ${y + h * 0.75}`} stroke="#713f12" strokeWidth={2} fill="none" />
        </g>
      );
    case "panier":
      return (
        <g>
          <path d={`M${x + 8} ${y + h * 0.35} Q${x + l / 2} ${y - h * 0.35} ${x + l - 8} ${y + h * 0.35}`} stroke="#92400e" strokeWidth={4} fill="none" />
          <path d={`M${x - 6} ${y + h * 0.45} L${x + l + 6} ${y + h * 0.45} L${x + l - 6} ${y + h + 6} L${x + 6} ${y + h + 6} Z`} fill="#f59e0b" stroke="#92400e" strokeWidth={3} strokeLinejoin="round" opacity={0.95} />
        </g>
      );
    default:
      return null;
  }
}

function Fleche({ x1, x2, y, vers }: { x1: number; x2: number; y: number; vers: "gauche" | "droite" }) {
  const [a, b] = vers === "droite" ? [x1 + 6, x2 - 6] : [x2 - 6, x1 + 6];
  const d = vers === "droite" ? -1 : 1;
  return (
    <g stroke="#0ea5e9" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <line x1={a} y1={y} x2={b} y2={y} />
      <polyline points={`${b + d * 11},${y - 10} ${b},${y} ${b + d * 11},${y + 10}`} />
    </g>
  );
}

const CASE = 36;

function Bande({ x, y, jusqua, pion, couleur }: { x: number; y: number; jusqua: number; pion?: number; couleur?: string }) {
  return (
    <g>
      {Array.from({ length: jusqua }, (_, k) => (
        <g key={k}>
          <rect x={x + k * CASE} y={y + 34} width={CASE} height={CASE} fill={k % 2 ? "#f8fafc" : "#ffffff"} stroke={ENCRE} strokeWidth={2} />
          <text x={x + k * CASE + CASE / 2} y={y + 34 + CASE / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={800} fill={ENCRE} fontFamily="Andika, system-ui, sans-serif">
            {k + 1}
          </text>
        </g>
      ))}
      {pion && pion >= 1 && pion <= jusqua ? (
        <g transform={`translate(${x + (pion - 1) * CASE + CASE / 2} ${y})`}>
          <path d="M-11 32 L11 32 L6 14 L-6 14 Z" fill={couleur ?? "#ef4444"} stroke={ENCRE} strokeWidth={2} strokeLinejoin="round" />
          <circle cx={0} cy={9} r={8} fill={couleur ?? "#ef4444"} stroke={ENCRE} strokeWidth={2} />
        </g>
      ) : null}
    </g>
  );
}

export default function GsSceneCanvas({ figure }: { figure: CanvasFigure }) {
  if (figure.kind !== "gs_scene") return null;
  const f = figure as GsSceneCanvasData;
  const cote = f.taille ?? 40;
  const rand = hasard(f.graine ?? 7);
  const zones = f.zones ?? [];

  // Les zones en lignes, de gauche à droite ; une flèche entre deux zones liées.
  const placees: Placee[] = [];
  const lignes: { y: number; h: number; l: number; debut: number }[] = [];
  let x = 0;
  let y = 14;
  let hLigne = 0;
  let debut = 0;
  zones.forEach((zone, i) => {
    const m = mesurer(zone, cote);
    const avant = i === 0 ? 0 : zone.mouvement ? FLECHE : ECART;
    if (i > 0 && (f.empiler || x + avant + m.l > LARGEUR_MAX)) {
      lignes.push({ y, h: hLigne, l: x, debut });
      y += hLigne + (f.empiler ? 8 : zones.some((z) => z.nom) ? NOM + 22 : 22);
      x = 0;
      hLigne = 0;
      debut = placees.length;
    } else {
      x += avant;
    }
    placees.push({ zone, x, y, ...m });
    x += m.l;
    hLigne = Math.max(hLigne, m.h);
  });
  if (zones.length) lignes.push({ y, h: hLigne, l: x, debut });

  const avecNoms = zones.some((z) => z.nom);
  // Rangées empilées : le nom va à GAUCHE de sa rangée, pas dessous.
  const nomsAGauche = Boolean(f.empiler && avecNoms);
  const MARGE_NOM = nomsAGauche ? 80 : 0;
  const hZones = zones.length ? y + hLigne + (avecNoms && !nomsAGauche ? NOM : 0) + 14 : 0;
  const lBande = f.bande ? f.bande.jusqua * CASE : 0;
  const largeur = Math.max(260, ...lignes.map((l) => l.l + MARGE_NOM), lBande) + 40;
  const hauteur = hZones + (f.bande ? 34 + CASE + 16 : 0);

  // Centrer chaque ligne.
  lignes.forEach((ligne, k) => {
    const fin = k + 1 < lignes.length ? lignes[k + 1].debut : placees.length;
    const dx = (largeur - (f.empiler ? Math.max(...lignes.map((l) => l.l)) + MARGE_NOM : ligne.l)) / 2 + MARGE_NOM;
    for (let i = ligne.debut; i < fin; i++) {
      placees[i].x += dx;
      // Centrer verticalement dans la ligne.
      if (!f.empiler) placees[i].y += (ligne.h - placees[i].h) / 2;
    }
  });

  return (
    <svg
      viewBox={`0 0 ${largeur} ${hauteur}`}
      width="100%"
      style={{ maxWidth: Math.max(largeur, 320) * 1.1, height: "auto", display: "block", margin: "0 auto" }}
      role="img"
      aria-label={f.description ?? "une petite histoire en dessin"}
    >
      <rect x={0} y={0} width={largeur} height={hauteur} fill="#ffffff" />
      {placees.map((p, i) => {
        const items = p.zone.tas.flatMap((t) => Array.from({ length: t.nombre }, () => t));
        const part = p.zone.mouvement === "part";
        const precedente = i > 0 ? placees[i - 1] : null;
        const memeLigne = precedente && Math.abs(precedente.y + precedente.h / 2 - (p.y + p.h / 2)) < 1 && precedente.x < p.x;
        return (
          <g key={i}>
            {p.zone.mouvement && memeLigne && precedente ? (
              <Fleche x1={precedente.x + precedente.l} x2={p.x} y={p.y + p.h / 2} vers={part ? "droite" : "gauche"} />
            ) : null}
            <Contenant p={p} />
            {p.zone.contenant === "boite_fermee"
              ? null
              : items.map((t, k) => {
                  // Les objets au milieu de leur zone (élargie pour son nom), sauf en rangées alignées.
                  const centre = f.empiler ? 0 : (p.l - 2 * PAD - p.cols * cote) / 2;
                  const c = k % p.cols;
                  const r = Math.floor(k / p.cols);
                  const jx = p.zone.vrac ? (rand() - 0.5) * cote * 0.35 : 0;
                  const jy = p.zone.vrac ? (rand() - 0.5) * cote * 0.3 : 0;
                  const angle = p.zone.vrac ? (rand() - 0.5) * 30 : 0;
                  return (
                    <g key={k} opacity={part ? 0.45 : 1}>
                      <Chose chose={t.chose} couleur={t.couleur} x={p.x + PAD + centre + c * cote + jx} y={p.y + PAD + r * cote + jy} cote={cote * 0.92} angle={angle} />
                    </g>
                  );
                })}
            {p.zone.nom && nomsAGauche ? (
              <text x={p.x - 6} y={p.y + p.h / 2 + 5} textAnchor="end" fontSize={15} fontWeight={700} fill="#475569" fontFamily="Andika, system-ui, sans-serif">
                {p.zone.nom}
              </text>
            ) : null}
            {p.zone.nom && !nomsAGauche ? (
              <text x={p.x + p.l / 2} y={p.y + p.h + 18} textAnchor="middle" fontSize={15} fontWeight={700} fill="#475569" fontFamily="Andika, system-ui, sans-serif">
                {p.zone.nom}
              </text>
            ) : null}
          </g>
        );
      })}
      {f.bande ? <Bande x={(largeur - lBande) / 2} y={hZones} jusqua={f.bande.jusqua} pion={f.bande.pion} couleur={f.bande.couleurPion} /> : null}
    </svg>
  );
}
