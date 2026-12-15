// lib/canvas/ConstellationCanvas.tsx
"use client";

import type { CanvasFigure, ConstellationCanvasData } from "@/lib/tutor-v4/types";

// ─── LES PETITS NOMBRES À VOIR (grande section, 15/12/2026) ───────────────────
// Voir `ConstellationCanvasData` (types_canvas.ts) et manim/PLAN-grande-section.md.
// Le BO de maternelle : associer une quantité à « une représentation analogique
// (doigts de la main, constellations de points) ». On la reconnait d'un coup
// d'œil, sans compter un par un.
//
// ⭐ LES DOIGTS : deux mains vues de face, paumes vers nous. La main de GAUCHE
// se remplit d'abord : 5, c'est une main pleine ; 7, une main pleine et deux
// doigts. Un doigt levé est long et coloré, un doigt replié est court et gris.
// ⭐ LE DÉ : les faces classiques de 1 à 6 ; au-delà, deux dés côte à côte.
// ⛔ Le dessin n'écrit JAMAIS le nombre.

type Props = { figure: CanvasFigure };

const ENCRE = "#1f2937";
const PEAU = "#fcd9b6";
const PEAU_OMBRE = "#f2b98a";
const REPLIE = "#e5e7eb";

function borne(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Math.round(n)));
}

/** Une main de 0 à 5 doigts levés. `miroir` : la main droite (pouce à gauche). */
function Main({ x, leves, miroir }: { x: number; leves: number; miroir: boolean }) {
  // Les doigts de l'auriculaire au pouce, vus paume face à nous, main gauche :
  // pouce à droite. On lève d'abord le pouce, puis l'index, le majeur…
  const doigts = [
    { cx: 18, haut: 44, larg: 13 }, // auriculaire
    { cx: 34, haut: 30, larg: 14 }, // annulaire
    { cx: 51, haut: 24, larg: 15 }, // majeur
    { cx: 68, haut: 30, larg: 14 }, // index
  ];
  const ordreLever = [3, 2, 1, 0]; // index, majeur, annulaire, auriculaire
  const pouceLeve = leves >= 1;
  const autres = Math.max(0, leves - 1);
  const leveSet = new Set(ordreLever.slice(0, autres));
  const transform = miroir ? `translate(${x + 100} 0) scale(-1 1)` : `translate(${x} 0)`;

  return (
    <g transform={transform}>
      {doigts.map((d, i) => {
        const leve = leveSet.has(i);
        const y = leve ? d.haut : 74;
        const h = leve ? 92 - d.haut : 20;
        return (
          <rect
            key={i}
            x={d.cx - d.larg / 2}
            y={y}
            width={d.larg}
            height={h}
            rx={d.larg / 2}
            fill={leve ? PEAU : REPLIE}
            stroke={ENCRE}
            strokeWidth={2}
          />
        );
      })}
      {/* le pouce, sur le côté */}
      {pouceLeve ? (
        <rect x={80} y={66} width={14} height={40} rx={7} fill={PEAU} stroke={ENCRE} strokeWidth={2} transform="rotate(-28 87 100)" />
      ) : (
        <rect x={74} y={96} width={14} height={20} rx={7} fill={REPLIE} stroke={ENCRE} strokeWidth={2} transform="rotate(-50 81 106)" />
      )}
      {/* la paume */}
      <rect x={8} y={84} width={76} height={62} rx={20} fill={PEAU} stroke={ENCRE} strokeWidth={2.5} />
      <path d="M22 132 Q46 142 70 132" fill="none" stroke={PEAU_OMBRE} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

/** Les positions des points d'une face de dé, sur une grille 3 × 3 (0, 1, 2). */
const FACES: Record<number, [number, number][]> = {
  1: [[1, 1]],
  2: [[0, 0], [2, 2]],
  3: [[0, 0], [1, 1], [2, 2]],
  4: [[0, 0], [2, 0], [0, 2], [2, 2]],
  5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]],
  6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]],
};

function De({ x, face, couleur }: { x: number; face: number; couleur: string }) {
  const cote = 110;
  const pas = cote / 4;
  return (
    <g transform={`translate(${x} 10)`}>
      <rect x={0} y={0} width={cote} height={cote} rx={18} fill="#ffffff" stroke={ENCRE} strokeWidth={3} />
      {(FACES[face] ?? []).map(([c, l], i) => (
        <circle key={i} cx={pas * (c + 1)} cy={pas * (l + 1)} r={10} fill={couleur} />
      ))}
    </g>
  );
}

export default function ConstellationCanvas({ figure }: Props) {
  if (figure.kind !== "constellation") return null;
  const f = figure as ConstellationCanvasData;
  const description = f.description ?? (f.variante === "doigts" ? "des doigts levés" : "un dé");

  if (f.variante === "doigts") {
    const n = borne(f.nombre, 0, 10);
    const gauche = Math.min(5, n);
    const droite = n - gauche;
    const deux = droite > 0 || Boolean(f.deuxMains);
    const largeur = deux ? 230 : 110;
    return (
      <svg
        viewBox={`0 0 ${largeur} 156`}
        width="100%"
        style={{ maxWidth: deux ? 360 : 180, height: "auto", display: "block", margin: "0 auto" }}
        role="img"
        aria-label={description}
      >
        <Main x={5} leves={gauche} miroir={false} />
        {deux ? <Main x={125} leves={droite} miroir /> : null}
      </svg>
    );
  }

  const n = borne(f.nombre, 1, 12);
  const couleur = f.couleur ?? "#dc2626";
  const premier = n > 6 ? borne(f.premier ?? 6, n - 6, 6) : n;
  const second = n - premier;
  const largeur = second > 0 ? 260 : 130;
  return (
    <svg
      viewBox={`0 0 ${largeur} 130`}
      width="100%"
      style={{ maxWidth: second > 0 ? 340 : 170, height: "auto", display: "block", margin: "0 auto" }}
      role="img"
      aria-label={description}
    >
      <De x={10} face={premier} couleur={couleur} />
      {second > 0 ? <De x={140} face={second} couleur={couleur} /> : null}
    </svg>
  );
}
