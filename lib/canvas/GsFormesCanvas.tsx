// lib/canvas/GsFormesCanvas.tsx
"use client";

import type { ReactNode } from "react";
import type { CanvasFigure } from "@/lib/tutor-v4/types";
import { dessinAnimal } from "./animaux/svg";
import type { GsFormeElement, GsFormeId, GsFormesCanvasData } from "./gs-formes";

// ─── LES FORMES, LES COLLIERS ET LES SONS (grande section, 15/12/2026) ───────
// Voir `gs-formes.ts` pour ce qu'il montre. Ici : comment il se dessine.
// ⭐ Formes PLATES, couleurs franches, trait foncé : lisible sur une tablette
// tenue par un enfant de cinq ans et au vidéoprojecteur.
// ⭐ RESPONSIVE : `width: 100%` plafonné à la largeur native.

type Props = { figure: CanvasFigure };

const ENCRE = "#1f2937";
const TRAIT = 2.4;
const TEINTE: Record<GsFormeId, string> = {
  carre: "#3b82f6",
  rectangle: "#22c55e",
  triangle: "#ef4444",
  disque: "#eab308",
  perle: "#a855f7",
  etoile: "#f59e0b",
  coeur: "#ec4899",
  mains: "#fcd9b6",
  tambour: "#ef4444",
  pied: "#fcd9b6",
};

/** Petit hasard reproductible (le vrac ne bouge plus à l'affichage suivant). */
function hasard(graine: number) {
  let s = (graine >>> 0) || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Pt = [number, number];
const TRIANGLE_DEFAUT: Pt[] = [[0, -0.46], [0.5, 0.4], [-0.5, 0.4]];

function chemin(points: Pt[], ferme = true) {
  return points.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + (ferme ? " Z" : "");
}

/** La forme ouverte : le dernier côté s'arrête aux deux tiers. */
function cheminOuvert(points: Pt[]) {
  const a = points[points.length - 1];
  const b = points[0];
  const fin: Pt = [a[0] + (b[0] - a[0]) * 0.62, a[1] + (b[1] - a[1]) * 0.62];
  return chemin([...points, fin], false);
}

function etoile(r: number): Pt[] {
  const p: Pt[] = [];
  for (let k = 0; k < 10; k++) {
    const ang = -Math.PI / 2 + (k * Math.PI) / 5;
    const rr = k % 2 ? r * 0.45 : r;
    p.push([rr * Math.cos(ang), rr * Math.sin(ang)]);
  }
  return p;
}

/** Une forme dessinée autour de (0, 0) dans une boite de côté `u`. */
function Forme({ el, u }: { el: GsFormeElement; u: number }) {
  const couleur = el.couleur ?? TEINTE[el.forme];
  const commun = { fill: couleur, stroke: ENCRE, strokeWidth: TRAIT, strokeLinejoin: "round" as const };
  const ouvert = { fill: "none", stroke: couleur, strokeWidth: TRAIT * 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (el.forme) {
    case "carre": {
      const c = u * 0.84;
      const pts: Pt[] = [[-c / 2, -c / 2], [c / 2, -c / 2], [c / 2, c / 2], [-c / 2, c / 2]];
      return el.ouvert ? <path d={cheminOuvert(pts)} {...ouvert} /> : <path d={chemin(pts)} {...commun} />;
    }
    case "rectangle": {
      const k = el.allonge ?? 1.8;
      const w = u;
      const h = u / k;
      const pts: Pt[] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
      return el.ouvert ? <path d={cheminOuvert(pts)} {...ouvert} /> : <path d={chemin(pts)} {...commun} />;
    }
    case "triangle": {
      const pts = (el.sommets ?? TRIANGLE_DEFAUT).map(([x, y]) => [x * u, y * u] as Pt);
      return el.ouvert ? <path d={cheminOuvert(pts)} {...ouvert} /> : <path d={chemin(pts)} {...commun} />;
    }
    case "disque":
      return <circle r={u * 0.46} {...commun} />;
    case "perle":
      return (
        <g>
          <circle r={u * 0.4} {...commun} />
          <circle cx={-u * 0.13} cy={-u * 0.14} r={u * 0.09} fill="#ffffff" opacity={0.7} />
        </g>
      );
    case "etoile":
      return <path d={chemin(etoile(u * 0.5))} {...commun} />;
    case "coeur": {
      const s = u / 60;
      return (
        <path
          transform={`scale(${s})`}
          d="M0 24 C-30 4 -28 -22 -12 -24 C-4 -25 0 -18 0 -14 C0 -18 4 -25 12 -24 C28 -22 30 4 0 24 Z"
          {...commun}
          strokeWidth={TRAIT / s}
        />
      );
    }
    case "mains": {
      // Deux mains qui se rencontrent, et trois petits traits : « clap ».
      const s = u / 60;
      return (
        <g transform={`scale(${s})`} stroke={ENCRE} strokeWidth={TRAIT / s} strokeLinejoin="round">
          <path d="M-4 22 C-20 20 -24 4 -18 -10 L-12 -24 C-10 -28 -5 -27 -5 -22 L-6 -8 L-2 -24 C0 -28 5 -27 4 -22 L0 2 Z" fill={couleur} transform="rotate(-8)" />
          <path d="M4 22 C20 20 24 4 18 -10 L12 -24 C10 -28 5 -27 5 -22 L6 -8 L2 -24 C0 -28 -5 -27 -4 -22 L0 2 Z" fill="#f2b98a" transform="rotate(8)" />
          <path d="M-22 -26 L-28 -32 M0 -30 L0 -38 M22 -26 L28 -32" fill="none" strokeLinecap="round" />
        </g>
      );
    }
    case "tambour": {
      // Le tambour vu DE FACE (un objet, pas un solide de géométrie) et ses baguettes.
      const s = u / 60;
      return (
        <g transform={`scale(${s})`} stroke={ENCRE} strokeWidth={TRAIT / s} strokeLinejoin="round">
          <path d="M-22 -26 L-6 -12 M22 -26 L6 -12" strokeLinecap="round" />
          <circle cx={-23} cy={-27} r={3.5} fill="#b45309" />
          <circle cx={23} cy={-27} r={3.5} fill="#b45309" />
          <rect x={-22} y={-10} width={44} height={32} rx={4} fill={couleur} />
          <rect x={-24} y={-14} width={48} height={7} rx={3} fill="#f8fafc" />
          <rect x={-24} y={19} width={48} height={6} rx={3} fill="#f8fafc" />
          <path d="M-22 -7 L-11 19 L0 -7 L11 19 L22 -7" fill="none" stroke="#fde68a" strokeWidth={2.4 / s} />
        </g>
      );
    }
    case "pied": {
      // L'empreinte d'un pied : « tap », on tape du pied.
      const s = u / 60;
      return (
        <g transform={`scale(${s})`} stroke={ENCRE} strokeWidth={TRAIT / s}>
          <path d="M-4 26 C-16 26 -16 10 -14 0 C-12 -10 -12 -16 -4 -16 C6 -16 10 -8 8 2 C6 12 8 26 -4 26 Z" fill={couleur} />
          <circle cx={-12} cy={-21} r={5} fill={couleur} />
          <circle cx={-3} cy={-25} r={4} fill={couleur} />
          <circle cx={5} cy={-23} r={3.6} fill={couleur} />
          <circle cx={11} cy={-18} r={3.2} fill={couleur} />
          <circle cx={15} cy={-12} r={2.8} fill={couleur} />
        </g>
      );
    }
  }
}

/** Le gobelet gris qui cache une perle, et son « ? ». */
function Cache({ u }: { u: number }) {
  return (
    <g>
      <path d={`M${-u * 0.36} ${-u * 0.44} L${u * 0.36} ${-u * 0.44} L${u * 0.46} ${u * 0.44} L${-u * 0.46} ${u * 0.44} Z`} fill="#9ca3af" stroke={ENCRE} strokeWidth={TRAIT} strokeLinejoin="round" />
      <text y={u * 0.18} textAnchor="middle" fontSize={u * 0.55} fontWeight={800} fill="#ffffff" fontFamily="ui-sans-serif, system-ui, sans-serif">?</text>
    </g>
  );
}

/** La case vide en pointillés : ce qui vient après. */
function Vide({ u }: { u: number }) {
  return (
    <g>
      <rect x={-u * 0.44} y={-u * 0.44} width={u * 0.88} height={u * 0.88} rx={u * 0.14} fill="#f8fafc" stroke="#64748b" strokeWidth={TRAIT} strokeDasharray="6 5" />
      <text y={u * 0.18} textAnchor="middle" fontSize={u * 0.5} fontWeight={800} fill="#64748b" fontFamily="ui-sans-serif, system-ui, sans-serif">?</text>
    </g>
  );
}

function Element({ el, cx, cy, u }: { el: GsFormeElement; cx: number; cy: number; u: number }) {
  return (
    <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
      {el.cache ? (
        <Cache u={u} />
      ) : el.vide ? (
        <Vide u={u} />
      ) : (
        <g transform={el.rotation ? `rotate(${el.rotation})` : undefined}>
          <Forme el={el} u={u * (el.taille ?? 0.78)} />
        </g>
      )}
    </g>
  );
}

/** Une pièce posée à sa place (disposition `libre`), en px. */
function Piece({ el, k }: { el: GsFormeElement; k: number }) {
  const couleur = el.couleur ?? TEINTE[el.forme];
  const style = el.trou
    ? { fill: "#f8fafc", stroke: "#64748b", strokeWidth: TRAIT, strokeDasharray: "6 5", strokeLinejoin: "round" as const }
    : { fill: couleur, stroke: ENCRE, strokeWidth: TRAIT, strokeLinejoin: "round" as const };
  const x = (el.x ?? 0) * k;
  const y = (el.y ?? 0) * k;
  const w = (el.largeur ?? 1) * k;
  const h = (el.hauteur ?? el.largeur ?? 1) * k;
  const rot = el.rotation ? `rotate(${el.rotation} ${x.toFixed(1)} ${y.toFixed(1)})` : undefined;
  if (el.forme === "triangle" && el.sommets) {
    return <path d={chemin(el.sommets.map(([a, b]) => [a * k, b * k] as Pt))} {...style} transform={rot} />;
  }
  if (el.forme === "disque" || el.forme === "perle") {
    return <circle cx={x} cy={y} r={w / 2} {...style} />;
  }
  if (el.forme === "carre" || el.forme === "rectangle") {
    return <rect x={x - w / 2} y={y - h / 2} width={w} height={h} {...style} transform={rot} />;
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <Forme el={{ ...el, couleur }} u={Math.min(w, h)} />
    </g>
  );
}

export default function GsFormesCanvas({ figure }: Props) {
  if (figure.kind !== "gs_formes") return null;
  const f = figure as GsFormesCanvasData;
  const els = f.elements ?? [];
  const C = f.case ?? 56;
  const PAD = f.cadre ? 12 : 6;
  const disposition = f.disposition ?? "rangee";
  const description = f.description ?? "des formes";
  let largeur = 0;
  let hauteur = 0;
  let contenu: ReactNode = null;

  if (disposition === "libre") {
    const g = f.grille ?? { largeur: 6, hauteur: 4 };
    largeur = g.largeur * C + 2 * PAD;
    hauteur = g.hauteur * C + 2 * PAD;
    // Les trous d'abord : une pièce posée passe devant les pointillés.
    const ordre = [...els].sort((a, b) => Number(Boolean(b.trou)) - Number(Boolean(a.trou)));
    contenu = (
      <g transform={`translate(${PAD} ${PAD})`}>
        {ordre.map((el, i) => (
          <Piece key={i} el={el} k={C} />
        ))}
      </g>
    );
  } else if (disposition === "vrac") {
    const col = Math.max(1, Math.min(f.colonnes ?? 4, els.length));
    const lignes = Math.ceil(els.length / col);
    const r = hasard(f.graine ?? 7);
    const pas = C * 1.25;
    largeur = col * pas + 2 * PAD;
    hauteur = lignes * pas + 2 * PAD;
    contenu = els.map((el, i) => {
      const cx = PAD + (i % col) * pas + pas / 2 + (r() - 0.5) * C * 0.22;
      const cy = PAD + Math.floor(i / col) * pas + pas / 2 + (r() - 0.5) * C * 0.22;
      return <Element key={i} el={el} cx={cx} cy={cy} u={C} />;
    });
  } else {
    const avecRepere = els.some((e) => e.repere);
    const R = avecRepere ? C * 0.88 : 0;
    largeur = els.length * C + 2 * PAD;
    hauteur = C + R + 2 * PAD;
    const cy = PAD + C / 2;
    contenu = (
      <g>
        {disposition === "collier" ? (
          <g>
            <line x1={PAD / 2} y1={cy} x2={largeur - PAD / 2} y2={cy} stroke="#92400e" strokeWidth={3} strokeLinecap="round" />
            <circle cx={PAD / 2} cy={cy} r={3.5} fill="#92400e" />
            <circle cx={largeur - PAD / 2} cy={cy} r={3.5} fill="#92400e" />
          </g>
        ) : null}
        {els.map((el, i) => (
          <Element key={i} el={el} cx={PAD + i * C + C / 2} cy={cy} u={C} />
        ))}
        {els.map((el, i) =>
          el.repere ? (
            <g
              key={`r${i}`}
              transform={`translate(${(PAD + i * C + C / 2 - R / 2).toFixed(1)} ${(PAD + C + 2).toFixed(1)}) scale(${(R / 60).toFixed(3)})`}
              dangerouslySetInnerHTML={{ __html: dessinAnimal(el.repere) }}
            />
          ) : null,
        )}
      </g>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${largeur.toFixed(0)} ${hauteur.toFixed(0)}`}
      width="100%"
      style={{ maxWidth: largeur, height: "auto", display: "block", margin: "0 auto" }}
      role="img"
      aria-label={description}
    >
      {f.cadre ? (
        <rect x={2} y={2} width={largeur - 4} height={hauteur - 4} rx={10} fill="#ffffff" stroke={f.cadre} strokeWidth={4} />
      ) : null}
      {contenu}
    </svg>
  );
}
