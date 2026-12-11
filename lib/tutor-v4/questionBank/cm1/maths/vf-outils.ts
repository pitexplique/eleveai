// ⭐ 11/12/2026 — VRAI OU FAUX COURTS SUR LE DESSIN, CM1 (comme en 6e, 5e, 4e).
// Frédéric : « trop de phrases ; il manque des questions courtes, style vrai ou
// faux, avec dessin » ; « il y a des élèves faibles » ; « on peut faire pareil
// pour toutes les classes de primaire ». Une phrase de 9 mots au plus, la réponse
// se lit sur la figure, la valeur demandée n'y est jamais écrite. Surtout du ★1.
// Les correcteurs (correcteurs/vf-*.ts) relisent le dessin et la phrase.
import type { TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

export type QVf = TutorGeneratedQuestionV4;
export const hasard = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;
export const un = <T,>(t: readonly T[]): T => t[Math.floor(Math.random() * t.length)];
export const pile = () => Math.random() < 0.5;
/** Un faux parmi les pièges, différent du juste (et positif si demandé). */
export function piege<T>(juste: T, faux: T[], ok: (x: T) => boolean = () => true): T {
  const f = faux.filter((x) => x !== juste && ok(x));
  if (!f.length) throw new Error(`aucun piège pour ${String(juste)}`);
  return un(f);
}
/** « 1 234 » : espace fine entre les milliers, virgule décimale. */
export const nb = (x: number) => {
  const [e, d] = String(Math.round(x * 1000) / 1000).split(".");
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? `,${d}` : "");
};
export function vf(text: string, vrai: boolean, explication: string, canvas: unknown): QVf {
  return {
    text: `Vrai ou faux : ${text}`,
    format: "qcm",
    choices: melangeEnPlace(["vrai", "faux"]),
    expected: [vrai ? "vrai" : "faux"],
    comparator: "mcq_exact",
    explanation: `${explication}\n\nConclusion : ${vrai ? "vrai" : "faux"}.`,
    canvas,
  } as QVf;
}
export function gabVf(notionId: string, id: string, microId: string, difficulty: 1 | 2, hint: string, generate: () => QVf): TutorBankItemV4 {
  return { kind: "template", id: `cm1_vf_${id}`, niveau: "cm1", matiere: "maths", notionId, microId, difficulty, theme: "neutral", hint, tags: [notionId, "vrai_faux", "canvas", "template"], generate } as TutorBankItemV4;
}

/** Un rectangle de r rangées de c carreaux, tous coloriés (tables, multiplication, division). */
export const rectangle = (r: number, c: number, shaded = r * c) => ({
  kind: "fraction", model: "grid", grid: { rows: r, cols: c, shaded }, display: { showLabel: false, showFraction: false }, size: { width: 300, height: 260 },
});
/** Une opération posée AVEC un résultat proposé, juste ou tombé dans l'erreur classique. */
export function pose(op: "addition" | "soustraction" | "multiplication" | "division", a: number, b: number, result: string, division?: { quotient: string; reste: string }) {
  return {
    kind: "calcul_pose", operation: op, numbers: [nb(a), nb(b)],
    ...(op === "division" ? { division: { dividende: nb(a), diviseur: nb(b), ...division } } : { result }),
    display: { showResult: true, showRetenues: false },
  };
}
const chiffres = (n: number) => String(n).split("").reverse().map(Number);
/** a + b sans reporter les retenues. */
export const addOubli = (a: number, b: number) => { const x = chiffres(a), y = chiffres(b); return Number(Array.from({ length: Math.max(x.length, y.length) }, (_, i) => ((x[i] ?? 0) + (y[i] ?? 0)) % 10).reverse().join("")); };
/** a − b en ôtant toujours le petit chiffre du grand. */
export const petitDuGrand = (a: number, b: number) => { const x = chiffres(a), y = chiffres(b); return Number(x.map((c, i) => Math.abs(c - (y[i] ?? 0))).reverse().join("")); };
/** a × k (k à un chiffre) sans reporter les retenues. */
export const mulOubli = (a: number, k: number) => { const x = chiffres(a); return Number(x.map((c, i) => (i === x.length - 1 ? c * k : (c * k) % 10)).reverse().join("")); };
export const PHRASES_POSE = ["ce calcul posé est juste.", "ce résultat est juste.", "l’opération posée est juste."];
/** Une barre : des morceaux connus (valeur écrite) ou inconnus (« ? »), le total écrit ou « ? ». */
export const barre = (total: string, parts: (number | null)[]) => ({
  kind: "schema_barre", total,
  parts: parts.map((v) => (v === null ? { label: "", unknown: true } : { label: "", value: nb(v) })),
  display: { showTotal: true, showPartLabels: false, showValues: true, showQuestion: false },
});
export const melange = <T,>(t: T[]): T[] => melangeEnPlace([...t]);
/** k carreaux d'un seul tenant dans une grille 6 × 6. */
export function polyomino(k: number): [number, number][] {
  const cells: [number, number][] = [[hasard(1, 4), hasard(1, 4)]];
  const pris = new Set([cells[0].join(",")]);
  while (cells.length < k) {
    const [r, c] = un(cells);
    const [dr, dc] = un([[0, 1], [1, 0], [0, -1], [-1, 0]]);
    const [nr, nc] = [r + dr, c + dc];
    if (nr < 0 || nr > 5 || nc < 0 || nc > 5 || pris.has(`${nr},${nc}`)) continue;
    pris.add(`${nr},${nc}`);
    cells.push([nr, nc]);
  }
  return cells;
}
/** Un rectangle r × c de carreaux posé dans une grille. */
export const rectCarreaux = (r: number, c: number, r0 = 0, c0 = 0) => Array.from({ length: r * c }, (_, i) => [r0 + Math.floor(i / c), c0 + (i % c)] as [number, number]);
export const quadrillage = (cells: [number, number][], rows = 6, cols = 6) => ({ kind: "figure_libre", grid: { rows, cols, filledCells: cells }, display: { showGrid: true, showFilled: true, showPerimeter: true } });
