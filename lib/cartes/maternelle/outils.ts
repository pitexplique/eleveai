// ─── Les cartes mentales DESSINÉES de maternelle : les outils (17/12/2026) ────
// Frédéric : « crée une session carte mentale dessinée pour PS, MS et GS ».
// L'enfant ne lit pas : chaque bulle est un GRAND dessin et une phrase courte
// que l'adulte lit. Ici, les raccourcis pour écrire les dessins ; le rendu est
// dans components/cartes/DessinMaternelle.tsx, le contenu dans ps.ts, ms.ts, gs.ts.
import type { CanvasFigure } from "@/lib/tutor-v4/types";
import type { GsChose, GsScene, GsTas, GsZone } from "./types-canvas";
import type { GsFormeElement, GsFormeId } from "@/lib/canvas/gs-formes";
import type { GsActivite, GsHistoire, GsSaison } from "@/lib/canvas/gs-reperes";
import type { AnimalId } from "@/lib/canvas/animaux/dessins";

/** Un objet ou un animal (boîte 60 × 60), posé par son CENTRE, de côté `t`. */
export type Pose = { d: GsChose; x: number; y: number; t: number; c?: string; o?: number; miroir?: boolean };
/** Du SVG écrit à la main (décor, chiffre, flèche…). */
export type Brut = { svg: string };
export type Libre = { kind: "libre"; l: number; h: number; items: (Pose | Brut)[] };
export type Dessin = Libre | CanvasFigure;
/** Une bulle : le titre est celui de la micro du coach (il sert de contrôle). */
export type BulleMaternelle = { titre: string; phrase: string; rangs: Dessin[][] };

export const ROUGE = "#ef4444", BLEU = "#3b82f6", JAUNE = "#facc15", VERT = "#22c55e", ORANGE = "#f97316", VIOLET = "#a855f7", ROSE = "#f472b6";
const ENCRE = "#1f2937";
const POLICE = "Andika, system-ui, sans-serif";

export const b = (titre: string, phrase: string, ...rangs: Dessin[][]): BulleMaternelle => ({ titre, phrase, rangs });
export const libre = (l: number, h: number, ...items: (Pose | Brut | (Pose | Brut)[])[]): Libre => ({ kind: "libre", l, h, items: items.flat() });
export const p = (d: GsChose, x: number, y: number, t: number, c?: string, o?: number): Pose => ({ d, x, y, t, ...(c ? { c } : {}), ...(o ? { o } : {}) });
export const svg = (s: string): Brut => ({ svg: s });

/** `n` objets en rangées de `cols`, le premier centré en (x, y). */
export function rang(d: GsChose, n: number, x: number, y: number, pas: number, t: number, o: { c?: string; cols?: number; pasY?: number; o?: number } = {}): Pose[] {
  const cols = o.cols ?? n;
  return Array.from({ length: n }, (_, i) => p(d, x + (i % cols) * pas, y + Math.floor(i / cols) * (o.pasY ?? pas), t, o.c, o.o));
}
export const texte = (s: string | number, x: number, y: number, t: number, c = ENCRE) =>
  svg(`<text x="${x}" y="${y}" text-anchor="middle" font-family="${POLICE}" font-size="${t}" font-weight="700" fill="${c}">${s}</text>`);
export const ligne = (x1: number, y1: number, x2: number, y2: number, c = "#94a3b8", e = 3) =>
  svg(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${e}" stroke-linecap="round"/>`);
export const cadre = (x: number, y: number, l: number, h: number, fond = "#f0f9ff", bord = "#7dd3fc") =>
  svg(`<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="18" fill="${fond}" stroke="${bord}" stroke-width="3"/>`);
/** Une flèche droite, de (x1, y1) à (x2, y2). */
export function fleche(x1: number, y1: number, x2: number, y2: number, c = "#0ea5e9", e = 7): Brut {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const q = (s: number) => `${(x2 - 18 * Math.cos(a + s)).toFixed(1)} ${(y2 - 18 * Math.sin(a + s)).toFixed(1)}`;
  return svg(`<path d="M${x1} ${y1} L${x2} ${y2} M${q(0.6)} L${x2} ${y2} L${q(-0.6)}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`);
}
/** Un décor dessiné dans une boîte 60 × 60, posé par son centre. */
const boite = (contenu: string) => (x: number, y: number, t: number, o = 1) =>
  svg(`<g transform="translate(${x - t / 2} ${y - t / 2}) scale(${t / 60})" opacity="${o}" stroke="${ENCRE}" stroke-width="2" stroke-linejoin="round">${contenu}</g>`);

export const assiette = boite('<circle cx="30" cy="30" r="27" fill="#ffffff"/><circle cx="30" cy="30" r="18" fill="#e0f2fe" stroke="#94a3b8" stroke-width="1.5"/>');
export const verre = boite('<path d="M15 6 L45 6 L40 55 L20 55 Z" fill="#ffffff"/><path d="M17 24 L43 24 L40 55 L20 55 Z" fill="#fdba74"/><path d="M15 6 L45 6 L40 55 L20 55 Z" fill="none"/>');
export const voiture = boite('<path d="M4 42 L4 32 Q5 28 12 27 L19 15 Q20 13 24 13 L40 13 Q43 13 45 16 L50 27 Q56 29 56 34 L56 42 Z" fill="#ef4444"/><path d="M19 27 L24 18 L31 18 L31 27 Z M35 27 L35 18 L40 18 L44 27 Z" fill="#e0f2fe" stroke-width="1.5"/><circle cx="17" cy="43" r="7.5" fill="#374151"/><circle cx="44" cy="43" r="7.5" fill="#374151"/><circle cx="17" cy="43" r="3" fill="#e5e7eb"/><circle cx="44" cy="43" r="3" fill="#e5e7eb"/>');
export const kiwi = boite('<ellipse cx="30" cy="30" rx="25" ry="21" fill="#92400e"/><ellipse cx="30" cy="30" rx="20.5" ry="16.5" fill="#84cc16" stroke="none"/><ellipse cx="30" cy="30" rx="7" ry="5" fill="#f7fee7" stroke="none"/><g fill="#1f2937" stroke="none"><ellipse cx="18" cy="30" rx="2.2" ry="1.3"/><ellipse cx="42" cy="30" rx="2.2" ry="1.3"/><ellipse cx="30" cy="21" rx="1.3" ry="2"/><ellipse cx="30" cy="39" rx="1.3" ry="2"/><ellipse cx="22" cy="24" rx="1.6" ry="1.6"/><ellipse cx="38" cy="24" rx="1.6" ry="1.6"/><ellipse cx="22" cy="36" rx="1.6" ry="1.6"/><ellipse cx="38" cy="36" rx="1.6" ry="1.6"/></g>');
export const maison = boite('<rect x="11" y="28" width="38" height="28" fill="#fde68a"/><path d="M5 30 L30 7 L55 30 Z" fill="#ef4444"/><rect x="25" y="38" width="11" height="18" fill="#92400e"/><rect x="14" y="35" width="8" height="8" fill="#bae6fd"/>');
export const arbre = boite('<rect x="25" y="34" width="10" height="23" fill="#92400e"/><circle cx="30" cy="22" r="18" fill="#22c55e"/>');
export const oeufVide = boite('<ellipse cx="30" cy="32" rx="17" ry="21" fill="#f8fafc" stroke="#64748b" stroke-width="2.2" stroke-dasharray="5 4"/>');
export const coche = boite('<path d="M14 32 L26 44 L48 16" fill="none" stroke="#16a34a" stroke-width="8" stroke-linecap="round"/>');
export const etoile = boite('<path d="M30 5 L37 22 L55 23 L41 35 L46 53 L30 43 L14 53 L19 35 L5 23 L23 22 Z" fill="#facc15"/>');
/** Le chapeau haut, large : on voit (en transparence) ce qui est dessous. */
export const grandChapeau = (x: number, y: number, l: number, h: number) =>
  svg(`<g stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"><path d="M${x - l * 0.36} ${y} L${x - l * 0.3} ${y - h} L${x + l * 0.3} ${y - h} L${x + l * 0.36} ${y} Z" fill="#6d28d9" fill-opacity="0.28"/><rect x="${x - l / 2}" y="${y - 5}" width="${l}" height="14" rx="7" fill="#6d28d9"/><path d="M${x - l * 0.345} ${y - h * 0.2} L${x + l * 0.345} ${y - h * 0.2}" stroke="#facc15" stroke-width="9"/></g>`);
/** Une boîte ouverte (ou une valise, avec sa poignée), coin haut gauche en (x, y). */
export const bac = (x: number, y: number, l: number, h: number, valise = false) =>
  svg(`<g stroke="#92400e" stroke-width="3" stroke-linejoin="round">${valise ? `<path d="M${x + l / 2 - 26} ${y + h} v12 q0 10 10 10 h32 q10 0 10 -10 v-12" fill="none" stroke-width="7"/><path d="M${x + 8} ${y} L${x + 22} ${y - 26} H${x + l - 22} L${x + l - 8} ${y} Z" fill="#b45309"/>` : `<path d="M${x} ${y} L${x - 16} ${y - 20} M${x + l} ${y} L${x + l + 16} ${y - 20}" fill="none" stroke-width="5"/>`}<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="8" fill="${valise ? "#fed7aa" : "#fdf0d5"}"/></g>`);
/** La boîte fermée, avec le nombre qu'on garde dans sa tête. */
export const boiteFermee = (x: number, y: number, l: number, h: number, n: number) => [
  svg(`<g stroke="#92400e" stroke-width="3"><rect x="${x}" y="${y + 18}" width="${l}" height="${h - 18}" rx="5" fill="#d9a05b"/><rect x="${x - 7}" y="${y}" width="${l + 14}" height="22" rx="4" fill="#c98a45"/></g><circle cx="${x + l / 2}" cy="${y + h / 2 + 10}" r="${h * 0.29}" fill="#ffffff"/>`),
  texte(n, x + l / 2, y + h / 2 + 10 + h * 0.15, h * 0.42),
];
/** Des cases de la bande numérique, de `a` à `z`. */
export const cases = (a: number, z: number, x: number, y: number, c: number, marques: number[] = []) =>
  Array.from({ length: z - a + 1 }, (_, i) => a + i).flatMap((n, i) => [
    svg(`<rect x="${x + i * c}" y="${y}" width="${c}" height="${c}" fill="${marques.includes(n) ? "#fed7aa" : "#ffffff"}" stroke="${ENCRE}" stroke-width="2.5"/>`),
    texte(n, x + i * c + c / 2, y + c * 0.69, c * 0.54),
  ]);
/** Un polygone (pièce de puzzle). */
export const poly = (points: string, fond: string, pointille = false) =>
  svg(`<polygon points="${points}" fill="${pointille ? "#f8fafc" : fond}" stroke="${pointille ? "#64748b" : ENCRE}" stroke-width="3" stroke-linejoin="round"${pointille ? ' stroke-dasharray="8 6"' : ""}/>`);
export const disque = (x: number, y: number, r: number, fond: string, pointille = false) =>
  svg(`<circle cx="${x}" cy="${y}" r="${r}" fill="${pointille ? "#f8fafc" : fond}" stroke="${pointille ? "#64748b" : ENCRE}" stroke-width="3"${pointille ? ' stroke-dasharray="8 6"' : ""}/>`);
/** Une étiquette de jour, à la couleur de la classe. */
export const jour = (nom: string, c: string, x: number, y: number, l: number, h: number, t: number) => [
  svg(`<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="12" fill="${c}" stroke="${ENCRE}" stroke-width="3"/><rect x="${x + 8}" y="${y + h * 0.25}" width="${l - 16}" height="${h * 0.5}" rx="8" fill="#ffffff"/>`),
  texte(nom, x + l / 2, y + h / 2 + t * 0.35, t),
];

// ─── Les dessins du coach, repris tels quels ──────────────────────────────────
export const doigts = (nombre: number): CanvasFigure => ({ kind: "constellation", variante: "doigts", nombre });
export const de = (nombre: number, couleur?: string): CanvasFigure => ({ kind: "constellation", variante: "de", nombre, couleur });
export const tas = (chose: GsChose, nombre: number, o: Partial<GsTas> & Omit<Partial<GsZone>, "tas"> = {}): GsZone => {
  const { couleur, ...zone } = o;
  return { ...zone, tas: [{ chose, nombre, couleur }] };
};
export const scene = (taille: number, ...zones: GsZone[]): CanvasFigure => ({ kind: "gs_scene", taille, zones }) as GsScene;
export const bande = (a: number, z: number, marques: number[] = []): CanvasFigure => ({
  kind: "gs_file", style: "bande", cases: Array.from({ length: z - a + 1 }, (_, i) => ({ nombre: a + i, marque: marques.includes(a + i) })),
});
export const piste = (a: number, z: number, pion: number, face: number, marque: number): CanvasFigure => ({
  kind: "gs_file", style: "piste", pion: pion - a, de: face, cases: Array.from({ length: z - a + 1 }, (_, i) => ({ nombre: a + i, marque: marque === a + i })),
});
export const file = (animaux: AnimalId[], marque = -1, depart: "gauche" | "droite" = "gauche"): CanvasFigure => ({
  kind: "gs_file", style: "file", depart, cases: animaux.map((animal, i) => ({ animal, marque: i === marque })),
});
export const e = (forme: GsFormeId, couleur?: string, o: Partial<GsFormeElement> = {}): GsFormeElement => ({ forme, couleur, ...o });
export const rangee = (elements: GsFormeElement[], cadreCouleur?: string): CanvasFigure => ({ kind: "gs_formes", disposition: "rangee", elements, case: 70, cadre: cadreCouleur });
export const vrac = (colonnes: number, elements: GsFormeElement[], cadreCouleur?: string): CanvasFigure => ({ kind: "gs_formes", disposition: "vrac", colonnes, elements, case: 60, cadre: cadreCouleur });
/** Un collier : couleurs, « ? » = sous le gobelet, « … » = la perle qui vient. */
export const collier = (...perles: string[]): CanvasFigure => ({
  kind: "gs_formes", disposition: "collier", case: 64,
  elements: perles.map((c) => (c === "?" ? { forme: "perle", cache: true } : c === "…" ? { forme: "perle", vide: true } : { forme: "perle", couleur: c, taille: 0.92 })),
});
export const histoire = (h: GsHistoire): CanvasFigure => ({ kind: "gs_temps", variante: "frise", histoire: h, ordre: [0, 1, 2] });
export const etape = (h: GsHistoire, n: 0 | 1 | 2): CanvasFigure => ({ kind: "gs_temps", variante: "etape", histoire: h, etape: n });
export const saison = (s: GsSaison): CanvasFigure => ({ kind: "gs_temps", variante: "saison", saison: s });
export const activite = (a: GsActivite): CanvasFigure => ({ kind: "gs_temps", variante: "activite", activite: a });
