// lib/canvas/GsFileCanvas.tsx
"use client";

// ─── LA FILE, LA BANDE ET LA PISTE (grande section, 15/12/2026) ──────────────
// Voir `gs-file.ts` (le type) et manim/PLAN-grande-section.md (§3 D, le rang).
// ⭐ Une rangée de grosses cases, lisible par un enfant de cinq ans sur une
// tablette : la file d'animaux devant sa porte, la bande numérique, la piste
// du jeu de l'oie avec son pion et son dé.
// ⛔ Aucun nombre n'est écrit dans une case `vide` : c'est la réponse.

import type { CanvasFigure } from "@/lib/tutor-v4/types";
import { dessinAnimal } from "./animaux/svg";
import type { GsFileCanvasData } from "./gs-file";

const ENCRE = "#1f2937";
const ECOLE = '"Andika", ui-sans-serif, system-ui, sans-serif';
const C = 64; // côté d'une case
const ORANGE = "#f97316";

const FACES: Record<number, [number, number][]> = {
  1: [[1, 1]],
  2: [[0, 0], [2, 2]],
  3: [[0, 0], [1, 1], [2, 2]],
  4: [[0, 0], [2, 0], [0, 2], [2, 2]],
  5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]],
  6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]],
};

function Porte({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 6)`}>
      <rect x={0} y={0} width={44} height={70} rx={6} fill="#b45309" stroke={ENCRE} strokeWidth={2.5} />
      <rect x={6} y={8} width={32} height={22} rx={3} fill="#fcd34d" stroke={ENCRE} strokeWidth={1.5} />
      <circle cx={34} cy={42} r={3.5} fill="#fde68a" stroke={ENCRE} strokeWidth={1.2} />
    </g>
  );
}

function De({ x, y, face }: { x: number; y: number; face: number }) {
  const cote = 56;
  const pas = cote / 4;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={0} width={cote} height={cote} rx={10} fill="#ffffff" stroke={ENCRE} strokeWidth={2.5} />
      {(FACES[face] ?? []).map(([c, l], i) => (
        <circle key={i} cx={pas * (c + 1)} cy={pas * (l + 1)} r={5.5} fill="#dc2626" />
      ))}
    </g>
  );
}

function Pion({ cx, y }: { cx: number; y: number }) {
  return (
    <g>
      <path d={`M${cx - 13} ${y + 34} L${cx - 6} ${y + 12} L${cx + 6} ${y + 12} L${cx + 13} ${y + 34} Z`} fill="#2563eb" stroke={ENCRE} strokeWidth={2} />
      <circle cx={cx} cy={y + 9} r={9} fill="#3b82f6" stroke={ENCRE} strokeWidth={2} />
    </g>
  );
}

export default function GsFileCanvas({ figure }: { figure: CanvasFigure }) {
  if (figure.kind !== "gs_file") return null;
  const f = figure as GsFileCanvasData;
  const n = f.cases.length;
  if (!n) return null;

  if (f.style === "file") {
    const droite = f.depart === "droite";
    const porte = 56;
    const largeur = n * C + porte + 8;
    const x0 = droite ? 4 : porte + 4;
    return (
      <svg
        viewBox={`0 0 ${largeur} 84`}
        width="100%"
        style={{ maxWidth: Math.min(largeur * 1.15, 720), height: "auto", display: "block", margin: "0 auto" }}
        role="img"
        aria-label={f.description ?? "des animaux qui font la queue devant une porte"}
      >
        <line x1={0} y1={77} x2={largeur} y2={77} stroke="#a3a3a3" strokeWidth={3} strokeLinecap="round" />
        <Porte x={droite ? largeur - porte + 4 : 4} />
        {f.cases.map((c, i) =>
          c.animal ? (
            <g
              key={i}
              transform={`translate(${x0 + i * C + 4} 18) scale(${(C - 8) / 60})`}
              // Les animaux regardent la porte : dessinés vers la gauche, miroir si la porte est à droite.
              dangerouslySetInnerHTML={{ __html: dessinAnimal(c.animal, { miroir: droite }) }}
            />
          ) : null,
        )}
        {f.cases.map((c, i) =>
          c.marque ? <rect key={`m${i}`} x={x0 + i * C + 1} y={13} width={C - 2} height={62} rx={10} fill="none" stroke={ORANGE} strokeWidth={4} /> : null,
        )}
      </svg>
    );
  }

  const piste = f.style === "piste";
  const haut = piste ? 44 : 6; // place du pion au-dessus de la piste
  const deLarg = piste && f.de ? 80 : 0;
  const largeur = n * C + 8 + deLarg;
  const hauteur = haut + C + 8;
  return (
    <svg
      viewBox={`0 0 ${largeur} ${hauteur}`}
      width="100%"
      style={{ maxWidth: Math.min(largeur * 1.1, 760), height: "auto", display: "block", margin: "0 auto" }}
      role="img"
      aria-label={f.description ?? (piste ? "une piste de jeu, un pion et un dé" : "la bande des nombres")}
    >
      {f.cadre ? <rect x={1.5} y={haut - 2.5} width={n * C + 5} height={C + 5} rx={6} fill="none" stroke={f.cadre} strokeWidth={5} /> : null}
      {f.cases.map((c, i) => {
        const x = 4 + i * C;
        const fond = c.vide ? "#fef9c3" : piste ? (i % 2 ? "#dcfce7" : "#e0f2fe") : "#ffffff";
        return (
          <g key={i}>
            <rect x={x} y={haut} width={C} height={C} rx={piste ? 10 : 0} fill={fond} stroke={ENCRE} strokeWidth={2.5} />
            {!c.vide && c.nombre !== undefined ? (
              <text x={x + C / 2} y={haut + C / 2 + 12} textAnchor="middle" fontFamily={ECOLE} fontSize={34} fontWeight={700} fill={ENCRE}>
                {c.nombre}
              </text>
            ) : null}
          </g>
        );
      })}
      {f.cases.map((c, i) =>
        c.marque ? <rect key={`m${i}`} x={4 + i * C + 4} y={haut + 4} width={C - 8} height={C - 8} rx={8} fill="none" stroke={ORANGE} strokeWidth={5} /> : null,
      )}
      {piste && f.pion !== undefined && f.pion >= 0 && f.pion < n ? <Pion cx={4 + f.pion * C + C / 2} y={2} /> : null}
      {piste && f.de ? <De x={n * C + 24} y={haut + (C - 56) / 2} face={f.de} /> : null}
    </svg>
  );
}
