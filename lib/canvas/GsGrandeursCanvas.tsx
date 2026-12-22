// lib/canvas/GsGrandeursCanvas.tsx
"use client";

// ─── LONGUEURS ET MASSES EN GRANDE SECTION (15/12/2026) ───────────────────────
// Voir `GsGrandeursCanvasData` (lib/canvas/gs-problemes-types.ts) et
// manim/PLAN-grande-section.md §1 et §3 G. Ce que dit le BO :
//   — longueur : comparer directement (MÊME DÉPART : un trait pointillé le
//     montre), puis avec une BANDE TÉMOIN (papier blanc hachuré) ; ranger 5
//     objets au plus (l'escalier) ;
//   — masse : la balance de Roberval penche du côté le plus LOURD, reste
//     droite pour deux masses égales ; plus gros ne veut pas dire plus lourd.
// ⛔ Aucune longueur ni masse écrite : c'est la réponse.

import type * as React from "react";
import type { CanvasFigure } from "@/lib/tutor-v4/types";
import type { GsBalance, GsBande, GsGrandeursCanvasData, GsPoids, GsPoidsId, GsSolideId, GsVerre } from "./gs-problemes-types";

const ENCRE = "#1f2937";
const U = 26; // une unité de longueur, en px
const POLICE = "Andika, system-ui, sans-serif";

// ─── Les bandes ───────────────────────────────────────────────────────────────

function Bande({ b, x0, y, objet }: { b: GsBande; x0: number; y: number; objet: GsGrandeursCanvasData["objet"] }) {
  const x = x0 + (b.depart ?? 0) * U;
  const l = b.longueur * U;
  const t = { stroke: ENCRE, strokeWidth: 2, strokeLinejoin: "round" as const };
  if (b.vide) {
    return (
      <g>
        <circle cx={x + 14} cy={y} r={12} fill="#fef3c7" stroke="#d97706" strokeWidth={2.5} strokeDasharray="4 3" />
        <text x={x + 14} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill="#b45309" fontFamily={POLICE}>?</text>
      </g>
    );
  }
  if (b.temoin) {
    return (
      <g>
        <rect x={x} y={y - 8} width={l} height={16} fill="url(#gs-hachure)" stroke="#64748b" strokeWidth={2} strokeDasharray="6 3" />
      </g>
    );
  }
  switch (objet) {
    case "crayon": {
      const pointe = Math.min(22, l * 0.3);
      return (
        <g>
          <rect x={x} y={y - 9} width={8} height={18} rx={2} fill="#f9a8d4" {...t} />
          <rect x={x + 8} y={y - 9} width={l - 8 - pointe} height={18} fill={b.couleur} {...t} />
          <polygon points={`${x + l - pointe},${y - 9} ${x + l},${y} ${x + l - pointe},${y + 9}`} fill="#fcd9a8" {...t} />
          <polygon points={`${x + l - pointe * 0.35},${y - 3.2} ${x + l},${y} ${x + l - pointe * 0.35},${y + 3.2}`} fill={b.couleur} stroke={ENCRE} strokeWidth={1} />
        </g>
      );
    }
    case "serpent":
      return (
        <g>
          <rect x={x} y={y - 8} width={l} height={16} rx={8} fill={b.couleur} {...t} />
          {Array.from({ length: Math.max(0, Math.floor((l - 30) / 18)) }, (_, k) => (
            <circle key={k} cx={x + 14 + k * 18} cy={y} r={3} fill="#ffffff" opacity={0.55} />
          ))}
          <circle cx={x + l - 8} cy={y - 2} r={2.2} fill={ENCRE} />
          <path d={`M${x + l} ${y + 2} l6 2 m-6 -2 l6 -2`} stroke="#dc2626" strokeWidth={1.6} fill="none" />
        </g>
      );
    case "banc":
      return (
        <g>
          <rect x={x + l * 0.1} y={y} width={6} height={13} fill="#78350f" />
          <rect x={x + l * 0.9 - 6} y={y} width={6} height={13} fill="#78350f" />
          <rect x={x} y={y - 7} width={l} height={11} rx={3} fill={b.couleur} {...t} />
        </g>
      );
    default:
      return <rect x={x} y={y - 8} width={l} height={16} rx={4} fill={b.couleur} {...t} />;
  }
}

function Hachure() {
  return (
    <defs>
      <pattern id="gs-hachure" width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width={8} height={8} fill="#ffffff" />
        <line x1={0} y1={0} x2={0} y2={8} stroke="#cbd5e1" strokeWidth={3} />
      </pattern>
    </defs>
  );
}

const LIGNE = 34;

function Panneaux({ f }: { f: GsGrandeursCanvasData }) {
  const panneaux = f.panneaux ?? [];
  const fin = Math.max(4, ...panneaux.flatMap((p) => p.bandes.map((b) => (b.depart ?? 0) + (b.vide ? 1 : b.longueur))));
  const x0 = 24;
  const largeur = x0 + fin * U + 30;
  const avecNoms = panneaux.some((p) => p.nom);
  let y = 10;
  const blocs = panneaux.map((p) => {
    const haut = y;
    const h = (avecNoms && p.nom ? 22 : 0) + p.bandes.length * LIGNE + 8;
    y += h + 12;
    return { p, haut, h };
  });
  const hauteur = y;
  return (
    <svg viewBox={`0 0 ${largeur} ${hauteur}`} width="100%" style={{ maxWidth: largeur * 1.25, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label={f.description ?? "des bandes à comparer"}>
      <Hachure />
      <rect x={0} y={0} width={largeur} height={hauteur} fill="#ffffff" />
      {blocs.map(({ p, haut, h }, i) => {
        const d0 = p.bandes[0]?.depart ?? 0;
        const memeDepart = p.bandes.length > 1 && p.bandes.every((b) => (b.depart ?? 0) === d0);
        const y0 = haut + (avecNoms && p.nom ? 22 : 0);
        return (
          <g key={i}>
            {panneaux.length > 1 ? <rect x={4} y={haut - 4} width={largeur - 8} height={h} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={2} /> : null}
            {p.nom ? (
              <text x={14} y={haut + 14} fontSize={15} fontWeight={700} fill="#475569" fontFamily={POLICE}>{p.nom}</text>
            ) : null}
            {memeDepart ? <line x1={x0 + d0 * U} y1={y0 - 2} x2={x0 + d0 * U} y2={y0 + p.bandes.length * LIGNE + 2} stroke="#475569" strokeWidth={2.5} strokeDasharray="5 4" /> : null}
            {p.bandes.map((b, k) => (
              <Bande key={k} b={b} x0={x0} y={y0 + k * LIGNE + LIGNE / 2} objet={f.objet} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function Pastille({ couleur, objet }: { couleur: string; objet: GsGrandeursCanvasData["objet"] }) {
  return (
    <svg viewBox="0 0 120 40" width="100%" style={{ maxWidth: 150, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="un objet de couleur">
      <Bande b={{ couleur, longueur: 3.6 }} x0={13} y={18} objet={objet} />
    </svg>
  );
}

// ─── Les objets à peser (carré 60 × 60, posés sur le bas) ─────────────────────

function dessinPoids(o: GsPoidsId | GsSolideId, c?: string): React.ReactNode {
  const t = { stroke: ENCRE, strokeWidth: 2, strokeLinejoin: "round" as const };
  switch (o) {
    case "plume":
      return (
        <>
          <path d="M8 56 C18 40 34 20 54 8 C52 26 38 44 14 54 Z" fill="#e0f2fe" {...t} />
          <path d="M6 58 L50 12" stroke={ENCRE} strokeWidth={1.6} />
        </>
      );
    case "ballon":
      return (
        <>
          <ellipse cx={30} cy={27} rx={21} ry={24} fill={c ?? "#f43f5e"} {...t} />
          <polygon points="26,52 34,52 30,49" fill={c ?? "#f43f5e"} stroke={ENCRE} strokeWidth={1.5} />
          <ellipse cx={22} cy={18} rx={4} ry={8} fill="#ffffff" opacity={0.5} />
          <path d="M30 52 L30 58" stroke={ENCRE} strokeWidth={1.5} />
        </>
      );
    case "cerise":
      return (
        <>
          <path d="M20 44 C24 28 30 16 40 8 M40 44 C40 30 40 18 40 8" stroke="#166534" strokeWidth={2} fill="none" />
          <circle cx={19} cy={47} r={10} fill="#b91c1c" {...t} />
          <circle cx={40} cy={47} r={10} fill="#b91c1c" {...t} />
        </>
      );
    case "fraise":
      return (
        <>
          <path d="M30 58 C14 44 10 28 17 22 C23 17 37 17 43 22 C50 28 46 44 30 58 Z" fill="#ef4444" {...t} />
          <path d="M18 21 L24 14 L30 20 L36 14 L42 21 Z" fill="#22c55e" stroke={ENCRE} strokeWidth={1.5} />
        </>
      );
    case "nounours":
      return (
        <>
          <circle cx={30} cy={42} r={16} fill="#b45309" {...t} />
          <circle cx={30} cy={45} r={8} fill="#fcd9a8" />
          <circle cx={17} cy={8} r={6} fill="#b45309" {...t} />
          <circle cx={43} cy={8} r={6} fill="#b45309" {...t} />
          <circle cx={30} cy={18} r={13} fill="#b45309" {...t} />
          <ellipse cx={30} cy={22} rx={6} ry={4.5} fill="#fcd9a8" />
          <circle cx={25} cy={15} r={1.8} fill={ENCRE} />
          <circle cx={35} cy={15} r={1.8} fill={ENCRE} />
          <circle cx={30} cy={20.5} r={2} fill={ENCRE} />
        </>
      );
    case "pomme":
      return (
        <>
          <path d="M30 24 C18 16 6 26 10 42 C13 54 24 60 30 56 C36 60 47 54 50 42 C54 26 42 16 30 24 Z" fill="#ef4444" {...t} />
          <path d="M30 24 L32 13" stroke="#78350f" strokeWidth={3} strokeLinecap="round" />
          <ellipse cx={39} cy={15} rx={7} ry={3.5} transform="rotate(-25 39 15)" fill="#22c55e" />
        </>
      );
    case "orange":
      return (
        <>
          <circle cx={30} cy={38} r={20} fill="#fb923c" {...t} />
          <circle cx={24} cy={32} r={1.3} fill="#c2410c" />
          <circle cx={36} cy={42} r={1.3} fill="#c2410c" />
          <ellipse cx={34} cy={17} rx={6} ry={3} fill="#22c55e" />
        </>
      );
    case "livre":
      return (
        <>
          <rect x={6} y={36} width={48} height={22} rx={2} fill="#f8fafc" {...t} />
          <rect x={6} y={30} width={48} height={8} rx={2} fill={c ?? "#2563eb"} {...t} />
          <rect x={6} y={52} width={48} height={6} rx={2} fill={c ?? "#2563eb"} {...t} />
          <path d="M10 42 L50 42 M10 47 L50 47" stroke="#cbd5e1" strokeWidth={1.4} />
        </>
      );
    case "caillou":
      return (
        <>
          <path d="M8 58 C4 44 14 32 28 32 C44 30 56 40 54 52 C54 58 50 58 50 58 Z" fill="#6b7280" {...t} />
          <path d="M20 42 C26 38 32 38 36 40" stroke="#d1d5db" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </>
      );
    case "brique":
      return (
        <>
          <rect x={4} y={34} width={52} height={24} rx={2} fill="#b91c1c" {...t} />
          <path d="M4 46 L56 46 M22 34 L22 46 M40 46 L40 58" stroke="#7f1d1d" strokeWidth={1.8} />
        </>
      );
    case "ananas":
      return (
        <>
          <path d="M30 22 L20 4 L28 14 L30 2 L32 14 L40 4 Z" fill="#16a34a" stroke={ENCRE} strokeWidth={1.5} strokeLinejoin="round" />
          <ellipse cx={30} cy={40} rx={15} ry={19} fill="#facc15" {...t} />
          <path d="M18 30 L42 54 M16 42 L32 58 M24 22 L44 42 M42 30 L18 54 M44 42 L28 58 M36 22 L16 42" stroke="#a16207" strokeWidth={1.3} />
        </>
      );
    case "citrouille":
      return (
        <>
          <ellipse cx={30} cy={40} rx={27} ry={18} fill="#f97316" {...t} />
          <path d="M30 22 C22 30 22 50 30 58 C38 50 38 30 30 22 M16 25 C10 36 12 50 20 56 M44 25 C50 36 48 50 40 56" stroke="#c2410c" strokeWidth={2} fill="none" />
          <path d="M30 23 L32 12" stroke="#166534" strokeWidth={4} strokeLinecap="round" />
        </>
      );
    case "pasteque":
      return (
        <>
          <ellipse cx={30} cy={40} rx={28} ry={18} fill="#16a34a" {...t} />
          <path d="M8 36 C18 30 42 30 52 36 M6 44 C18 38 42 38 54 44 M10 51 C20 46 40 46 50 51" stroke="#14532d" strokeWidth={2.5} fill="none" />
        </>
      );
    case "sac_coton":
      return (
        <>
          <path d="M14 58 C4 46 8 26 20 20 L40 20 C52 26 56 46 46 58 Z" fill="#ffffff" {...t} />
          <path d="M20 20 L24 12 L36 12 L40 20" fill="#ffffff" {...t} />
          <path d="M22 14 L38 14" stroke="#64748b" strokeWidth={3} />
          {[[22, 36], [34, 32], [40, 44], [26, 48], [30, 40]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4.5} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.2} />
          ))}
        </>
      );
    case "sac_sable":
      return (
        <>
          <path d="M14 58 C4 46 8 26 20 20 L40 20 C52 26 56 46 46 58 Z" fill="#e9c46a" {...t} />
          <path d="M20 20 L24 12 L36 12 L40 20" fill="#e9c46a" {...t} />
          <path d="M22 14 L38 14" stroke="#78350f" strokeWidth={3} />
          {[[20, 40], [28, 34], [36, 44], [42, 36], [26, 50], [34, 52], [30, 42]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.6} fill="#a16207" />
          ))}
        </>
      );
    case "paquet":
      return (
        <>
          <rect x={8} y={18} width={44} height={40} rx={3} fill={c ?? "#3b82f6"} {...t} />
          <rect x={26} y={18} width={8} height={40} fill="#ffffff" opacity={0.75} />
          <path d="M30 18 C22 6 14 12 30 18 C46 12 38 6 30 18 Z" fill="#ffffff" stroke={ENCRE} strokeWidth={1.5} />
        </>
      );
    // ─── Les solides en vrais objets (22/12/2026) ───
    case "balle":
      return (
        <>
          <circle cx={30} cy={36} r={22} fill={c ?? "#ef4444"} {...t} />
          <path d="M10 30 C22 38 38 38 50 30" stroke="#ffffff" strokeWidth={4} fill="none" />
          <ellipse cx={22} cy={25} rx={5} ry={7} fill="#ffffff" opacity={0.45} />
        </>
      );
    case "bille":
      return (
        <>
          <circle cx={30} cy={42} r={16} fill={c ?? "#38bdf8"} {...t} />
          <path d="M22 46 C26 36 34 36 38 44 C34 40 28 42 22 46 Z" fill="#fde047" stroke={ENCRE} strokeWidth={1} />
          <circle cx={24} cy={35} r={4} fill="#ffffff" opacity={0.7} />
        </>
      );
    case "de":
      return (
        <>
          <polygon points="8,24 18,12 54,12 44,24" fill="#f1f5f9" {...t} />
          <polygon points="44,24 54,12 54,46 44,58" fill="#cbd5e1" {...t} />
          <rect x={8} y={24} width={36} height={34} fill="#ffffff" {...t} />
          {[[17, 33], [35, 33], [26, 41], [17, 49], [35, 49]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={3.2} fill="#dc2626" />
          ))}
          <circle cx={31} cy={18} r={2.4} fill="#dc2626" />
          <circle cx={49} cy={29} r={2.2} fill="#dc2626" />
          <circle cx={49} cy={43} r={2.2} fill="#dc2626" />
        </>
      );
    case "cube_bois":
      return (
        <>
          <polygon points="8,24 18,12 54,12 44,24" fill={c ?? "#22c55e"} {...t} />
          <polygon points="8,24 18,12 54,12 44,24" fill="#ffffff" opacity={0.35} />
          <polygon points="44,24 54,12 54,46 44,58" fill={c ?? "#22c55e"} {...t} />
          <polygon points="44,24 54,12 54,46 44,58" fill="#000000" opacity={0.2} />
          <rect x={8} y={24} width={36} height={34} fill={c ?? "#22c55e"} {...t} />
        </>
      );
    case "glacon":
      return (
        <>
          <polygon points="10,28 20,16 52,16 42,28" fill="#e0f2fe" {...t} />
          <polygon points="42,28 52,16 52,46 42,58" fill="#7dd3fc" {...t} />
          <rect x={10} y={28} width={32} height={30} fill="#bae6fd" {...t} />
          <path d="M15 34 L15 50 M20 33 L28 33" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" />
        </>
      );
    case "conserve":
      return (
        <>
          <path d="M12 18 L12 50 A18 7 0 0 0 48 50 L48 18 Z" fill="#cbd5e1" {...t} />
          <path d="M12 26 L12 44 A18 7 0 0 0 48 44 L48 26 A18 7 0 0 1 12 26 Z" fill={c ?? "#ef4444"} stroke={ENCRE} strokeWidth={1.5} />
          <ellipse cx={30} cy={18} rx={18} ry={7} fill="#e2e8f0" {...t} />
          <ellipse cx={30} cy={18} rx={12} ry={4} fill="none" stroke="#94a3b8" strokeWidth={1.4} />
        </>
      );
    case "rouleau":
      return (
        <>
          <path d="M14 14 L14 52 A16 6 0 0 0 46 52 L46 14 Z" fill="#ffffff" {...t} />
          <path d="M14 27 A16 6 0 0 0 46 27 M14 40 A16 6 0 0 0 46 40" stroke="#cbd5e1" strokeWidth={1.6} fill="none" />
          <ellipse cx={30} cy={14} rx={16} ry={6} fill="#ffffff" {...t} />
          <ellipse cx={30} cy={14} rx={6} ry={2.4} fill="#d6b48a" stroke={ENCRE} strokeWidth={1.4} />
        </>
      );
    case "bougie":
      return (
        <>
          <path d="M19 26 L19 52 A11 4.5 0 0 0 41 52 L41 26 Z" fill={c ?? "#fde047"} {...t} />
          <ellipse cx={30} cy={26} rx={11} ry={4.5} fill={c ?? "#fde047"} {...t} />
          <ellipse cx={30} cy={26} rx={11} ry={4.5} fill="#ffffff" opacity={0.4} />
          <path d="M30 26 L30 19" stroke={ENCRE} strokeWidth={2} strokeLinecap="round" />
          <path d="M30 18 C25 12 29 8 30 4 C31 8 35 12 30 18 Z" fill="#fb923c" stroke={ENCRE} strokeWidth={1.3} />
        </>
      );
    case "boite_chaussures":
      return (
        <>
          <polygon points="3,34 13,24 57,24 47,34" fill={c ?? "#d6a36c"} {...t} />
          <polygon points="3,34 13,24 57,24 47,34" fill="#ffffff" opacity={0.3} />
          <polygon points="47,34 57,24 57,48 47,58" fill={c ?? "#d6a36c"} {...t} />
          <polygon points="47,34 57,24 57,48 47,58" fill="#000000" opacity={0.2} />
          <rect x={3} y={34} width={44} height={24} fill={c ?? "#d6a36c"} {...t} />
          <path d="M3 40 L47 40 L57 30" stroke={ENCRE} strokeWidth={1.5} fill="none" />
          <rect x={17} y={45} width={16} height={8} rx={1.5} fill="#ffffff" stroke={ENCRE} strokeWidth={1.2} />
        </>
      );
  }
}

/** Un objet posé : (cx, bas) = milieu du bas. */
function Poids({ p, cx, bas, base = 56 }: { p: GsPoids; cx: number; bas: number; base?: number }) {
  const cote = base * (p.taille ?? 1);
  const s = cote / 60;
  return <g transform={`translate(${cx - cote / 2} ${bas - cote}) scale(${s})`}>{dessinPoids(p.objet, p.couleur)}</g>;
}

const LB = 300;
const HB = 200;

function Balance({ b, x }: { b: GsBalance; x: number }) {
  const angle = b.penche === "gauche" ? -9 : b.penche === "droite" ? 9 : 0;
  const rad = (angle * Math.PI) / 180;
  const pivot = { x: x + LB / 2, y: 128 };
  const bras = 105;
  const bout = (sens: -1 | 1) => ({ x: pivot.x + sens * bras * Math.cos(rad), y: pivot.y + sens * bras * Math.sin(rad) });
  const g = bout(-1);
  const d = bout(1);
  const plateau = (e: { x: number; y: number }, objets: GsPoids[], cle: string) => {
    const haut = e.y - 14;
    const largeurs = objets.map((o) => 56 * (o.taille ?? 1));
    const total = largeurs.reduce((s, l) => s + l, 0) + Math.max(0, objets.length - 1) * 2;
    let cur = e.x - total / 2;
    return (
      <g key={cle}>
        <line x1={e.x} y1={e.y} x2={e.x} y2={haut} stroke={ENCRE} strokeWidth={4} />
        <rect x={e.x - 46} y={haut - 6} width={92} height={8} rx={4} fill="#94a3b8" stroke={ENCRE} strokeWidth={2} />
        {objets.map((o, i) => {
          const cx = cur + largeurs[i] / 2;
          cur += largeurs[i] + 2;
          return <Poids key={i} p={o} cx={cx} bas={haut - 5} />;
        })}
      </g>
    );
  };
  return (
    <g>
      <path d={`M${pivot.x - 46} ${HB - 12} L${pivot.x + 46} ${HB - 12} L${pivot.x + 30} ${HB - 30} L${pivot.x - 30} ${HB - 30} Z`} fill="#cbd5e1" stroke={ENCRE} strokeWidth={2.5} strokeLinejoin="round" />
      <rect x={pivot.x - 6} y={pivot.y} width={12} height={HB - 30 - pivot.y} fill="#64748b" stroke={ENCRE} strokeWidth={2} />
      <line x1={g.x} y1={g.y} x2={d.x} y2={d.y} stroke={ENCRE} strokeWidth={7} strokeLinecap="round" />
      <circle cx={pivot.x} cy={pivot.y} r={7} fill="#f8fafc" stroke={ENCRE} strokeWidth={2.5} />
      {/* L'aiguille : verticale quand la balance est droite. */}
      <line x1={pivot.x} y1={pivot.y} x2={pivot.x + 22 * Math.sin(rad)} y2={pivot.y - 22 * Math.cos(rad)} stroke="#dc2626" strokeWidth={3} strokeLinecap="round" />
      {plateau(g, b.gauche, "g")}
      {plateau(d, b.droite, "d")}
    </g>
  );
}

function Balances({ f }: { f: GsGrandeursCanvasData }) {
  const balances = f.balances ?? [];
  const largeur = balances.length * LB + (balances.length - 1) * 20;
  return (
    <svg viewBox={`0 0 ${largeur} ${HB}`} width="100%" style={{ maxWidth: largeur * 1.2, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label={f.description ?? "une balance"}>
      <rect x={0} y={0} width={largeur} height={HB} fill="#ffffff" />
      {balances.map((b, i) => (
        <g key={i}>
          {balances.length > 1 ? <rect x={i * (LB + 20) + 2} y={2} width={LB - 4} height={HB - 4} rx={12} fill="none" stroke="#e2e8f0" strokeWidth={2} /> : null}
          <Balance b={b} x={i * (LB + 20)} />
        </g>
      ))}
    </svg>
  );
}

function ObjetsSeuls({ f }: { f: GsGrandeursCanvasData }) {
  const poids = f.poids ?? [];
  const largeurs = poids.map((p) => 70 * (p.taille ?? 1));
  const largeur = Math.max(120, largeurs.reduce((s, l) => s + l + 10, 10));
  const haut = Math.max(70, ...largeurs) + 16;
  let cur = (largeur - largeurs.reduce((s, l) => s + l + 10, -10)) / 2;
  return (
    <svg viewBox={`0 0 ${largeur} ${haut}`} width="100%" style={{ maxWidth: Math.max(largeur, 150), height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label={f.description ?? "un objet"}>
      <line x1={6} y1={haut - 8} x2={largeur - 6} y2={haut - 8} stroke="#cbd5e1" strokeWidth={3} strokeLinecap="round" />
      {poids.map((p, i) => {
        const cx = cur + largeurs[i] / 2;
        cur += largeurs[i] + 10;
        return <Poids key={i} p={p} cx={cx} bas={haut - 9} base={70} />;
      })}
    </svg>
  );
}

// ─── Les récipients : plein, vide, le plus rempli (22/12/2026) ────────────────
// Vus de FACE, posés sur la table, à la même échelle. Le niveau n'est jamais écrit.

const HV = 96; // hauteur d'un récipient
const LV = 52; // largeur d'un verre « normal »

function Verre({ v, cx, bas }: { v: GsVerre; cx: number; bas: number }) {
  const r = v.recipient ?? "verre";
  const l = LV * (v.largeur ?? 1) * (r === "seau" ? 1.25 : r === "bouteille" ? 0.8 : 1);
  const haut = bas - HV;
  const n = Math.max(0, Math.min(1, v.niveau));
  const liquide = v.liquide ?? "#fb923c";
  const id = `gs-verre-${r}-${Math.round(cx)}-${Math.round(l)}`;
  const trait = { stroke: ENCRE, strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  // Le contour du récipient, et la hauteur utile que le liquide peut remplir.
  let contour: string;
  let utile = HV - 6;
  if (r === "seau") {
    contour = `M${cx - l / 2} ${haut + 14} L${cx - l * 0.36} ${bas} L${cx + l * 0.36} ${bas} L${cx + l / 2} ${haut + 14} Z`;
    utile = HV - 14;
  } else if (r === "bouteille") {
    const g = l * 0.2;
    contour = `M${cx - g} ${haut} L${cx - g} ${haut + 22} C${cx - l / 2} ${haut + 32} ${cx - l / 2} ${haut + 36} ${cx - l / 2} ${haut + 42} L${cx - l / 2} ${bas - 6} Q${cx - l / 2} ${bas} ${cx - l / 2 + 6} ${bas} L${cx + l / 2 - 6} ${bas} Q${cx + l / 2} ${bas} ${cx + l / 2} ${bas - 6} L${cx + l / 2} ${haut + 42} C${cx + l / 2} ${haut + 36} ${cx + l / 2} ${haut + 32} ${cx + g} ${haut + 22} L${cx + g} ${haut} Z`;
    utile = HV - 40;
  } else if (r === "bocal") {
    contour = `M${cx - l * 0.4} ${haut + 6} L${cx - l * 0.4} ${haut + 14} Q${cx - l / 2} ${haut + 18} ${cx - l / 2} ${haut + 26} L${cx - l / 2} ${bas - 8} Q${cx - l / 2} ${bas} ${cx - l / 2 + 8} ${bas} L${cx + l / 2 - 8} ${bas} Q${cx + l / 2} ${bas} ${cx + l / 2} ${bas - 8} L${cx + l / 2} ${haut + 26} Q${cx + l / 2} ${haut + 18} ${cx + l * 0.4} ${haut + 14} L${cx + l * 0.4} ${haut + 6} Z`;
    utile = HV - 22;
  } else {
    contour = `M${cx - l / 2} ${haut} L${cx - l / 2} ${bas - 6} Q${cx - l / 2} ${bas} ${cx - l / 2 + 6} ${bas} L${cx + l / 2 - 6} ${bas} Q${cx + l / 2} ${bas} ${cx + l / 2} ${bas - 6} L${cx + l / 2} ${haut}`;
  }
  const hLiquide = n * utile;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={r === "verre" ? `${contour} Z` : contour} />
        </clipPath>
      </defs>
      <path d={r === "verre" ? `${contour} Z` : contour} fill="#f8fafc" />
      {hLiquide > 0 ? (
        <g clipPath={`url(#${id})`}>
          <rect x={cx - l} y={bas - hLiquide} width={2 * l} height={hLiquide + 2} fill={liquide} />
          <rect x={cx - l} y={bas - hLiquide} width={2 * l} height={4} fill="#ffffff" opacity={0.45} />
        </g>
      ) : null}
      <path d={contour} fill="none" {...trait} />
      {r === "seau" ? <path d={`M${cx - l / 2 + 2} ${haut + 14} C${cx - l / 2} ${haut - 12} ${cx + l / 2} ${haut - 12} ${cx + l / 2 - 2} ${haut + 14}`} fill="none" stroke={ENCRE} strokeWidth={2.5} /> : null}
      {r === "bocal" ? <rect x={cx - l * 0.44} y={haut} width={l * 0.88} height={8} rx={3} fill="#94a3b8" stroke={ENCRE} strokeWidth={2} /> : null}
      {r === "bouteille" ? <rect x={cx - l * 0.24} y={haut - 6} width={l * 0.48} height={8} rx={2} fill="#3b82f6" stroke={ENCRE} strokeWidth={2} /> : null}
      <path d={`M${cx - l / 2 + 7} ${haut + (r === "verre" ? 10 : 48)} L${cx - l / 2 + 7} ${bas - 16}`} stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
    </g>
  );
}

function Verres({ f }: { f: GsGrandeursCanvasData }) {
  const verres = f.verres ?? [];
  const largeurs = verres.map((v) => LV * (v.largeur ?? 1) * (v.recipient === "seau" ? 1.25 : 1));
  const ECART_V = 22;
  const total = largeurs.reduce((s, l) => s + l, 0) + (verres.length - 1) * ECART_V;
  const largeur = Math.max(110, total + 44);
  const hauteur = HV + 36;
  let cur = (largeur - total) / 2;
  return (
    <svg viewBox={`0 0 ${largeur} ${hauteur}`} width="100%" style={{ maxWidth: Math.max(largeur * 1.25, 150), height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label={f.description ?? "des verres"}>
      {f.cadre ? <rect x={2} y={2} width={largeur - 4} height={hauteur - 4} rx={10} fill="#ffffff" stroke={f.cadre} strokeWidth={4} /> : null}
      <line x1={10} y1={hauteur - 12} x2={largeur - 10} y2={hauteur - 12} stroke="#cbd5e1" strokeWidth={3} strokeLinecap="round" />
      {verres.map((v, i) => {
        const cx = cur + largeurs[i] / 2;
        cur += largeurs[i] + ECART_V;
        return <Verre key={i} v={v} cx={cx} bas={hauteur - 14} />;
      })}
    </svg>
  );
}

export default function GsGrandeursCanvas({ figure }: { figure: CanvasFigure }) {
  if (figure.kind !== "gs_grandeurs") return null;
  const f = figure as GsGrandeursCanvasData;
  if (f.pastille) return <Pastille couleur={f.pastille.couleur} objet={f.objet} />;
  if (f.balances?.length) return <Balances f={f} />;
  if (f.poids?.length) return <ObjetsSeuls f={f} />;
  if (f.verres?.length) return <Verres f={f} />;
  return <Panneaux f={f} />;
}
