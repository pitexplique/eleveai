// Outils des correcteurs des vrai ou faux sur le dessin (CM1, 11/12/2026) :
// ceux de la 6e (deux choix « vrai | faux », phrase de 9 mots au plus, verdict).
import { choixVraiFaux, verdictVraiFaux } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/entiers";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
export { choixVraiFaux, verdictVraiFaux };
export const NBRE = String.raw`(\d{1,3}(?:[   ]\d{3})*(?:,\d+)?)`;
export const lire = (s: string) => Number(s.replace(/[   ]/g, "").replace(",", "."));
export const proche = (a: number, b: number) => Math.abs(a - b) < 1e-6;

/** L'opération posée avec son résultat : est-il juste ? (ce calcul posé / ce résultat / l'opération posée est juste) */
export function corrVfPose(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "calcul_pose") return ["il faut une opération posée"];
  const p = choixVraiFaux(q);
  if (!/^Vrai ou faux : (ce calcul posé|ce résultat|l’opération posée|cette division posée) est juste\.$/.test(q.text)) return verdictVraiFaux(q, null, p);
  const [a, b] = c.numbers.map(lire);
  let vrai: boolean;
  if (c.operation === "division") {
    const qu = lire(c.division.quotient), r = lire(c.division.reste);
    if (lire(c.division.dividende) !== a || lire(c.division.diviseur) !== b) p.push("potence illisible");
    vrai = b * qu + r === a && r < b;
  } else {
    const juste = c.operation === "addition" ? a + b : c.operation === "soustraction" ? a - b : a * b;
    vrai = proche(lire(c.result), juste);
  }
  return verdictVraiFaux(q, vrai, p);
}
/** La barre : le total (« ? » ou écrit) et ses morceaux (écrits ou « ? »). */
export function corrVfBarre(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "schema_barre") return ["il faut une barre"];
  const p = choixVraiFaux(q);
  const t = q.text;
  const parts: any[] = c.parts;
  const connus = parts.filter((x) => !x.unknown).map((x) => lire(x.value));
  const inconnus = parts.filter((x) => x.unknown).length;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(`(?:la barre entière vaut|en tout, cela fait) ${NBRE}`)))) {
    if (c.total !== "?" || inconnus) p.push("le total est écrit ou un morceau manque");
    vrai = proche(connus.reduce((s, x) => s + x, 0), lire(m[1]));
  } else if ((m = t.match(new RegExp(`chaque (?:part|morceau) vaut ${NBRE}`)))) {
    if (connus.length || c.total === "?") p.push("les parts doivent être inconnues, le total écrit");
    vrai = proche(lire(m[1]) * inconnus, lire(c.total));
  } else if ((m = t.match(new RegExp(`chaque « [?] » vaut ${NBRE}`)))) {
    if (inconnus < 2 || !connus.length || c.total === "?") p.push("plusieurs « ? », un morceau connu et le total écrit");
    vrai = proche((lire(c.total) - connus.reduce((s, x) => s + x, 0)) / inconnus, lire(m[1]));
  } else if ((m = t.match(new RegExp(`(?:le morceau « [?] »|le nombre caché) vaut ${NBRE}`)))) {
    if (inconnus !== 1 || c.total === "?") p.push("un seul morceau inconnu et le total écrit");
    vrai = proche(lire(c.total) - connus.reduce((s, x) => s + x, 0), lire(m[1]));
  }
  return verdictVraiFaux(q, vrai, p);
}
/** Les carreaux d'une figure_libre : leur nombre (l'aire) et les côtés de carreau du contour. */
export function carreaux(c: any): { aire: number; tour: number; connexe: boolean } {
  const cells: [number, number][] = c?.grid?.filledCells ?? [];
  const s = new Set(cells.map(([r, k]) => `${r},${k}`));
  let tour = 0;
  for (const [r, k] of cells) for (const [dr, dk] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) if (!s.has(`${r + dr},${k + dk}`)) tour++;
  const vus = new Set<string>();
  const pile = cells.length ? [cells[0].join(",")] : [];
  while (pile.length) { const x = pile.pop()!; if (vus.has(x) || !s.has(x)) continue; vus.add(x); const [r, k] = x.split(",").map(Number); pile.push(`${r + 1},${k}`, `${r - 1},${k}`, `${r},${k + 1}`, `${r},${k - 1}`); }
  return { aire: s.size, tour, connexe: vus.size === s.size && s.size === cells.length };
}
