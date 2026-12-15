// lib/canvas/GsEspaceCanvas.tsx
"use client";

// ─── SE REPÉRER DANS L'ESPACE (grande section, 15/12/2026) ────────────────────
// Types et données : `lib/canvas/gs-reperes.ts`. Banque :
// `questionBank/gs/maths/reperes.bank.ts`. BO de maternelle : « situer des
// objets entre eux » (sur, sous, devant, derrière, à côté, entre, au milieu),
// « distinguer la gauche de la droite dans ses déplacements », « réaliser le
// trajet demandé à partir de sa représentation » (le tableau à cases).
//
// ⭐ DEVANT, DERRIÈRE SUR UN DESSIN PLAT : celui qui est DERRIÈRE la boîte est
// en partie caché par elle ; celui qui est DEVANT cache le bas de la boîte et
// pose ses pattes plus bas, plus près de nous.
// ⭐ GAUCHE, DROITE : l'enfant est vu DE DOS, un cartable sur le dos et pas de
// visage. Sa gauche est donc la gauche de l'élève qui regarde l'écran.
// ⛔ Aucun mot, aucun nombre dans les dessins.

import type { CanvasFigure } from "@/lib/tutor-v4/types";
import { dessinAnimal, FICHES } from "@/lib/canvas/animaux";
import type { AnimalId } from "@/lib/canvas/animaux/dessins";
import type { GsChose, GsDirection, GsEspaceCanvasData, GsObjetId } from "./gs-reperes";

type Props = { figure: CanvasFigure };

const ENCRE = "#1f2937";
const T = 2;
const PEAU = "#fcd9b6";

const trait = (fill: string) => ({ fill, stroke: ENCRE, strokeWidth: T, strokeLinejoin: "round" as const });

/** Les objets, chacun dans une boîte de 60 × 60. */
const OBJETS: Record<GsObjetId, React.ReactNode> = {
  ballon: (
    <>
      <circle cx={30} cy={31} r={21} {...trait("#ef4444")} />
      <path d="M 11 24 Q 30 36 49 24" fill="none" stroke="#ffffff" strokeWidth={5} />
      <path d="M 14 42 Q 30 50 46 42" fill="none" stroke="#facc15" strokeWidth={4} />
    </>
  ),
  pomme: (
    <>
      <path d="M 30 17 C 18 9 5 21 11 38 C 15 50 25 55 30 50 C 35 55 45 50 49 38 C 55 21 42 9 30 17 Z" {...trait("#dc2626")} />
      <path d="M 30 18 L 32 7" fill="none" stroke={ENCRE} strokeWidth={2.5} strokeLinecap="round" />
      <ellipse cx={39} cy={10} rx={7} ry={3.5} transform="rotate(-20 39 10)" {...trait("#22c55e")} />
    </>
  ),
  fleur: (
    <>
      <path d="M 30 34 L 30 57" fill="none" stroke="#15803d" strokeWidth={3.5} />
      <ellipse cx={22} cy={48} rx={7} ry={3.5} transform="rotate(30 22 48)" {...trait("#22c55e")} />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={30 + 10 * Math.cos(((a - 90) * Math.PI) / 180)} cy={23 + 10 * Math.sin(((a - 90) * Math.PI) / 180)} r={8} {...trait("#f472b6")} />
      ))}
      <circle cx={30} cy={23} r={6.5} {...trait("#facc15")} />
    </>
  ),
  livre: (
    <>
      <path d="M 8 14 L 30 19 L 30 50 L 8 45 Z" {...trait("#60a5fa")} />
      <path d="M 52 14 L 30 19 L 30 50 L 52 45 Z" {...trait("#3b82f6")} />
      <path d="M 13 24 L 25 27 M 13 31 L 25 34 M 35 27 L 47 24 M 35 34 L 47 31" fill="none" stroke={ENCRE} strokeWidth={1.4} />
    </>
  ),
  carotte: (
    <>
      <path d="M 30 18 L 22 4 M 30 18 L 30 2 M 30 18 L 38 4" fill="none" stroke="#16a34a" strokeWidth={4} strokeLinecap="round" />
      <path d="M 20 18 L 40 18 L 31 57 Z" {...trait("#f97316")} />
      <path d="M 24 28 L 29 28 M 31 38 L 35 38" fill="none" stroke={ENCRE} strokeWidth={1.4} />
    </>
  ),
  etoile: (
    <polygon
      points={Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 === 0 ? 24 : 10;
        const a = ((i * 36 - 90) * Math.PI) / 180;
        return `${(30 + r * Math.cos(a)).toFixed(1)},${(32 + r * Math.sin(a)).toFixed(1)}`;
      }).join(" ")}
      {...trait("#facc15")}
    />
  ),
  glace: (
    <>
      <path d="M 19 30 L 41 30 L 30 58 Z" {...trait("#d97706")} />
      <path d="M 23 36 L 37 36 M 26 44 L 34 44" fill="none" stroke={ENCRE} strokeWidth={1.3} />
      <circle cx={30} cy={22} r={13} {...trait("#f9a8d4")} />
      <circle cx={31} cy={7} r={4.5} {...trait("#dc2626")} />
    </>
  ),
  maison: (
    <>
      <rect x={12} y={28} width={36} height={28} {...trait("#fde68a")} />
      <polygon points="6,30 30,7 54,30" {...trait("#ef4444")} />
      <rect x={25} y={39} width={11} height={17} {...trait("#92400e")} />
      <rect x={15} y={34} width={8} height={8} {...trait("#bae6fd")} />
    </>
  ),
  arbre: (
    <>
      <rect x={25} y={34} width={10} height={23} {...trait("#92400e")} />
      <circle cx={30} cy={24} r={19} {...trait("#22c55e")} />
    </>
  ),
  gateau: (
    <>
      <rect x={9} y={30} width={42} height={24} rx={3} {...trait("#f9a8d4")} />
      <path d="M 9 36 Q 15 42 20 36 Q 25 42 30 36 Q 35 42 40 36 Q 45 42 51 36" fill="none" stroke="#ffffff" strokeWidth={3} />
      {[18, 30, 42].map((x) => (
        <g key={x}>
          <rect x={x - 2} y={18} width={4} height={12} {...trait("#60a5fa")} />
          <ellipse cx={x} cy={13} rx={3} ry={5} fill="#f59e0b" />
        </g>
      ))}
    </>
  ),
  parapluie: (
    <>
      <path d="M 30 30 L 30 50 Q 30 56 24 54" fill="none" stroke={ENCRE} strokeWidth={3} strokeLinecap="round" />
      <path d="M 5 31 Q 30 0 55 31 Q 49 26 43 31 Q 36 26 30 31 Q 24 26 17 31 Q 11 26 5 31 Z" {...trait("#3b82f6")} />
    </>
  ),
  bonnet: (
    <>
      <path d="M 12 42 Q 12 15 30 15 Q 48 15 48 42 Z" {...trait("#2563eb")} />
      <rect x={9} y={38} width={42} height={10} rx={4} {...trait("#facc15")} />
      <circle cx={30} cy={12} r={6} {...trait("#ffffff")} />
    </>
  ),
};

const estAnimal = (c: GsChose): c is AnimalId => c in FICHES;

/** Un animal ou un objet ; (x, y) = coin haut-gauche, `taille` = côté. */
export function Chose({ chose, x, y, taille }: { chose: GsChose; x: number; y: number; taille: number }) {
  const echelle = taille / 60;
  if (estAnimal(chose)) {
    return <g transform={`translate(${x} ${y}) scale(${echelle})`} dangerouslySetInnerHTML={{ __html: dessinAnimal(chose) }} />;
  }
  return <g transform={`translate(${x} ${y}) scale(${echelle})`}>{OBJETS[chose]}</g>;
}

function nomDe(c: GsChose) {
  return estAnimal(c) ? FICHES[c].un : c;
}

function Svg({ l, h, max, label, children }: { l: number; h: number; max: number; label: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${l} ${h}`}
      width="100%"
      style={{ maxWidth: max, height: "auto", display: "block", margin: "0 auto" }}
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

// ─── La scène : une table ou une boîte ────────────────────────────────────────

const PLACES: Record<"table" | "caisse", Partial<Record<string, { x: number; y: number; t: number }>>> = {
  table: {
    sur: { x: 124, y: 56, t: 52 },
    sous: { x: 125, y: 135, t: 50 },
    cote_gauche: { x: 10, y: 132, t: 54 },
    cote_droite: { x: 236, y: 132, t: 54 },
  },
  caisse: {
    sur: { x: 123, y: 42, t: 54 },
    derriere: { x: 121, y: 56, t: 58 },
    devant: { x: 122, y: 142, t: 56 },
    cote_gauche: { x: 12, y: 132, t: 54 },
    cote_droite: { x: 234, y: 132, t: 54 },
  },
};

function Table() {
  return (
    <>
      <rect x={95} y={114} width={11} height={68} {...trait("#92400e")} />
      <rect x={194} y={114} width={11} height={68} {...trait("#92400e")} />
      <rect x={84} y={104} width={132} height={12} rx={3} {...trait("#b45309")} />
    </>
  );
}

function Caisse() {
  return (
    <>
      <rect x={100} y={92} width={100} height={90} {...trait("#d6a065")} />
      <path d="M 100 92 L 88 80 M 200 92 L 212 80" fill="none" stroke={ENCRE} strokeWidth={T} />
      <rect x={140} y={92} width={20} height={90} fill="#c08a4f" />
      <rect x={100} y={92} width={100} height={90} fill="none" stroke={ENCRE} strokeWidth={T} />
    </>
  );
}

function Scene({ f }: { f: Extract<GsEspaceCanvasData, { variante: "scene" }> }) {
  const places = PLACES[f.support];
  const poser = (filtre: (p: string) => boolean) =>
    f.places
      .filter((p) => filtre(p.position) && places[p.position])
      .map((p, i) => {
        const pl = places[p.position]!;
        return <Chose key={`${p.position}-${i}`} chose={p.chose} x={pl.x} y={pl.y} taille={pl.t} />;
      });
  return (
    <Svg l={300} h={200} max={360} label={f.description ?? `une ${f.support === "table" ? "table" : "boîte"} et des animaux`}>
      <rect x={0} y={182} width={300} height={18} fill="#e7e5e4" />
      <line x1={0} y1={182} x2={300} y2={182} stroke={ENCRE} strokeWidth={1.5} />
      {poser((p) => p === "derriere")}
      {f.support === "table" ? <Table /> : <Caisse />}
      {poser((p) => p !== "derriere" && p !== "devant")}
      {poser((p) => p === "devant")}
    </Svg>
  );
}

// ─── L'enfant vu de dos ───────────────────────────────────────────────────────
// Repère local : 240 de large, l'enfant centré en x = 120, les pieds à y = 200.

function EnfantDos({ enfant }: { enfant: "fille" | "garcon" }) {
  const cheveux = enfant === "fille" ? "#7c2d12" : "#422006";
  const maillot = enfant === "fille" ? "#a855f7" : "#10b981";
  return (
    <>
      {/* les jambes et les chaussures */}
      <rect x={104} y={148} width={13} height={46} rx={5} {...trait("#1e3a8a")} />
      <rect x={123} y={148} width={13} height={46} rx={5} {...trait("#1e3a8a")} />
      <ellipse cx={110} cy={196} rx={11} ry={6} {...trait("#111827")} />
      <ellipse cx={130} cy={196} rx={11} ry={6} {...trait("#111827")} />
      {/* les bras, ouverts */}
      <path d="M 98 98 L 66 144" stroke={ENCRE} strokeWidth={15} strokeLinecap="round" />
      <path d="M 98 98 L 66 144" stroke={maillot} strokeWidth={11} strokeLinecap="round" />
      <path d="M 142 98 L 174 144" stroke={ENCRE} strokeWidth={15} strokeLinecap="round" />
      <path d="M 142 98 L 174 144" stroke={maillot} strokeWidth={11} strokeLinecap="round" />
      <circle cx={64} cy={148} r={8} {...trait(PEAU)} />
      <circle cx={176} cy={148} r={8} {...trait(PEAU)} />
      {/* le dos et le cartable */}
      <rect x={93} y={86} width={54} height={68} rx={14} {...trait(maillot)} />
      <path d="M 104 88 L 104 100 M 136 88 L 136 100" stroke={ENCRE} strokeWidth={4} />
      <rect x={100} y={98} width={40} height={44} rx={8} {...trait("#f59e0b")} />
      <rect x={107} y={118} width={26} height={16} rx={4} {...trait("#fbbf24")} />
      {/* la nuque, les oreilles, les cheveux : pas de visage, on la voit de dos */}
      <rect x={113} y={78} width={14} height={12} {...trait(PEAU)} />
      <circle cx={95} cy={62} r={6} {...trait(PEAU)} />
      <circle cx={145} cy={62} r={6} {...trait(PEAU)} />
      {enfant === "fille" ? (
        <>
          <circle cx={88} cy={76} r={10} {...trait(cheveux)} />
          <circle cx={152} cy={76} r={10} {...trait(cheveux)} />
          <path d="M 94 62 Q 94 34 120 34 Q 146 34 146 62 Q 146 84 120 86 Q 94 84 94 62 Z" {...trait(cheveux)} />
          <circle cx={95} cy={68} r={4} {...trait("#f43f5e")} />
          <circle cx={145} cy={68} r={4} {...trait("#f43f5e")} />
        </>
      ) : (
        <path d="M 95 60 Q 95 34 120 34 Q 145 34 145 60 Q 145 80 120 81 Q 95 80 95 60 Z" {...trait(cheveux)} />
      )}
    </>
  );
}

function Dos({ f }: { f: Extract<GsEspaceCanvasData, { variante: "dos" }> }) {
  // ⭐ Ce qui est DEVANT l'enfant est plus loin, donc plus haut et plus petit, au
  // bout d'un chemin : sans le chemin, l'animal semblait posé sur sa tête.
  const dy = f.devant ? 46 : 0;
  return (
    <Svg l={240} h={212 + dy} max={300} label={f.description ?? `un enfant vu de dos`}>
      {f.devant ? (
        <>
          <polygon points={`60,${212 + dy} 180,${212 + dy} 132,40 108,40`} fill="#f5f5f4" />
          <ellipse cx={120} cy={42} rx={24} ry={5} fill="#d6d3d1" />
          <Chose chose={f.devant} x={101} y={4} taille={38} />
        </>
      ) : null}
      <g transform={`translate(0 ${dy})`}>
        <rect x={0} y={200} width={240} height={12} fill="#e7e5e4" />
        <EnfantDos enfant={f.enfant} />
        {f.mainGauche ? <Chose chose={f.mainGauche} x={40} y={116} taille={46} /> : null}
        {f.mainDroite ? <Chose chose={f.mainDroite} x={154} y={116} taille={46} /> : null}
        {f.aGauche ? <Chose chose={f.aGauche} x={2} y={150} taille={52} /> : null}
        {f.aDroite ? <Chose chose={f.aDroite} x={186} y={150} taille={52} /> : null}
      </g>
    </Svg>
  );
}

function Carrefour({ f }: { f: Extract<GsEspaceCanvasData, { variante: "carrefour" }> }) {
  return (
    <Svg l={300} h={250} max={360} label={f.description ?? "un carrefour, un enfant vu de dos"}>
      <rect x={0} y={0} width={300} height={250} fill="#dcfce7" />
      <rect x={128} y={0} width={44} height={250} fill="#d1d5db" />
      <rect x={0} y={66} width={300} height={44} fill="#d1d5db" />
      <path d="M 150 250 L 150 112 M 150 64 L 150 0 M 0 88 L 126 88 M 174 88 L 300 88" stroke="#ffffff" strokeWidth={3} strokeDasharray="10 8" />
      <Chose chose={f.gauche} x={2} y={62} taille={52} />
      <Chose chose={f.droite} x={246} y={62} taille={52} />
      <Chose chose={f.toutDroit} x={124} y={2} taille={52} />
      <g transform="translate(103 140) scale(0.4)">
        <EnfantDos enfant={f.enfant} />
      </g>
    </Svg>
  );
}

// ─── Les flèches et le tableau à cases ────────────────────────────────────────

const ANGLE: Record<GsDirection, number> = { droite: 0, bas: 90, gauche: 180, haut: -90 };

function Fleche({ d, x, y, couleur }: { d: GsDirection; x: number; y: number; couleur: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${ANGLE[d]} 22 22)`}>
      <path d="M 6 22 L 28 22" stroke={couleur} strokeWidth={8} strokeLinecap="round" />
      <polygon points="25,8 42,22 25,36" fill={couleur} stroke={couleur} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
}

const CASE = 54;

function Quadrillage({ f }: { f: Extract<GsEspaceCanvasData, { variante: "quadrillage" }> }) {
  const lg = f.colonnes * CASE;
  const ht = f.lignes * CASE;
  const fl = f.fleches ?? [];
  const largeurFleches = fl.length * 48;
  const l = Math.max(lg, largeurFleches) + 16;
  const x0 = (l - lg) / 2;
  const h = ht + 16 + (fl.length ? 62 : 0);
  return (
    <Svg l={l} h={h} max={Math.min(420, l * 1.3)} label={f.description ?? `un tableau à cases et ${nomDe(f.pion.chose)}`}>
      <rect x={x0} y={8} width={lg} height={ht} fill="#fef9c3" stroke="#a16207" strokeWidth={2.5} />
      {Array.from({ length: f.colonnes - 1 }, (_, i) => (
        <line key={`c${i}`} x1={x0 + (i + 1) * CASE} y1={8} x2={x0 + (i + 1) * CASE} y2={8 + ht} stroke="#ca8a04" strokeWidth={1.5} />
      ))}
      {Array.from({ length: f.lignes - 1 }, (_, i) => (
        <line key={`l${i}`} x1={x0} y1={8 + (i + 1) * CASE} x2={x0 + lg} y2={8 + (i + 1) * CASE} stroke="#ca8a04" strokeWidth={1.5} />
      ))}
      {f.choses.map((c, i) => (
        <Chose key={i} chose={c.chose} x={x0 + c.x * CASE + 6} y={8 + c.y * CASE + 6} taille={CASE - 12} />
      ))}
      <circle cx={x0 + f.pion.x * CASE + CASE / 2} cy={8 + f.pion.y * CASE + CASE / 2} r={CASE / 2 - 3} fill="#fde047" stroke="#ca8a04" strokeWidth={2} />
      <Chose chose={f.pion.chose} x={x0 + f.pion.x * CASE + 5} y={8 + f.pion.y * CASE + 5} taille={CASE - 10} />
      {fl.length ? (
        <g transform={`translate(${(l - largeurFleches) / 2} ${ht + 24})`}>
          <rect x={-4} y={-4} width={largeurFleches + 8} height={52} rx={10} fill="#ffffff" stroke="#94a3b8" strokeWidth={1.5} />
          {fl.map((d, i) => (
            <Fleche key={i} d={d} x={i * 48 + 2} y={0} couleur="#dc2626" />
          ))}
        </g>
      ) : null}
    </Svg>
  );
}

export default function GsEspaceCanvas({ figure }: Props) {
  if (figure.kind !== "gs_espace") return null;
  const f = figure as GsEspaceCanvasData;
  switch (f.variante) {
    case "scene":
      return <Scene f={f} />;
    case "file": {
      const l = f.choses.length * 70 + 20;
      return (
        <Svg l={l} h={92} max={Math.min(420, l * 1.2)} label={f.description ?? "une file d'animaux"}>
          <line x1={4} y1={82} x2={l - 4} y2={82} stroke={ENCRE} strokeWidth={1.5} />
          {f.choses.map((c, i) => (
            <Chose key={i} chose={c} x={17 + i * 70} y={22} taille={58} />
          ))}
        </Svg>
      );
    }
    case "dos":
      return <Dos f={f} />;
    case "carrefour":
      return <Carrefour f={f} />;
    case "quadrillage":
      return <Quadrillage f={f} />;
    case "fleches": {
      const l = f.fleches.length * 48 + 16;
      return (
        <Svg l={l} h={64} max={Math.min(300, l * 1.1)} label={f.description ?? "des flèches"}>
          <rect x={3} y={3} width={l - 6} height={58} rx={10} fill="#ffffff" stroke={f.couleur} strokeWidth={5} />
          {f.fleches.map((d, i) => (
            <Fleche key={i} d={d} x={10 + i * 48} y={10} couleur={f.couleur} />
          ))}
        </Svg>
      );
    }
    case "chose":
      return (
        <Svg l={64} h={64} max={110} label={f.description ?? nomDe(f.chose)}>
          <Chose chose={f.chose} x={2} y={2} taille={60} />
        </Svg>
      );
    default:
      return null;
  }
}
