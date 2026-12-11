// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « identités
// remarquables » (seconde) : on relit le carré découpé (les côtés écrits, la
// couleur de chaque morceau), on recalcule l'aire de la couleur nommée et on la
// compare, comme fonction de x, à l'expression de la phrase.
// Les lecteurs (valeurExpr, memeExpr, lireGrille) servent aussi aux correcteurs
// de developpement-factorisation et d'expressions-litterales.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure } from "./vf-outils";

/** La valeur en x d'une expression écrite en LaTeX ou en texte : « x^2 - 6x + 9 », « (x - 3)(x + 3) », « x − 3 », « 3(x + 4) ». */
export function valeurExpr(s: string, x: number): number {
  let t = s
    .replace(/−/g, "-")
    .replace(/\{,\}/g, ".")
    .replace(/\\times/g, "*")
    .replace(/\^\{(\d+)\}/g, "^$1")
    .replace(/\s+/g, "");
  t = t.replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))");
  t = t.replace(/\(([^()]*)\)\^(\d)/g, "Math.pow(($1),$2)").replace(/(\d+|x)\^(\d)/g, "Math.pow($1,$2)");
  t = t.replace(/(\d|x|\))(?=[x(M])/g, "$1*");
  if (!/^[\dx+\-*/().,]+$/.test(t.replace(/Math\.pow/g, ""))) return NaN;
  try {
    return Number(Function("x", `return ${t};`)(x));
  } catch {
    return NaN;
  }
}
/** Deux expressions de x égales (testées en plusieurs valeurs). */
export function memeExpr(f: (x: number) => number, g: (x: number) => number): boolean {
  return [1.3, 2.7, 4.1, 5.9, 7.3].every((x) => {
    const a = f(x), b = g(x);
    return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) < 1e-6 * (1 + Math.abs(a));
  });
}

const COULEUR: Record<string, string> = { "#bfdbfe": "bleue", "#fed7aa": "orange", "#bbf7d0": "verte", "#ffffff": "blanche" };

/** Les morceaux d'un rectangle découpé : leur couleur et leur aire en fonction de x (côtés écrits dessous et à gauche). */
export function lireGrille(cv: any): { cases: { couleur: string; aire: (x: number) => number }[]; problemes: string[] } | null {
  if (cv?.kind !== "construction" || !cv.polygones?.length) return null;
  const P = new Map<string, { x: number; y: number }>(cv.points.map((p: any) => [p.id, p]));
  const problemes: string[] = [];
  const legendes = (cv.segments ?? []).filter((s: any) => s.texte).map((s: any) => ({ a: P.get(s.a)!, b: P.get(s.b)!, t: String(s.texte) }));
  for (const l of legendes) if (/[²^]/.test(l.t) || !Number.isFinite(valeurExpr(l.t, 2.5))) problemes.push(`côté illisible ou aire écrite : ${l.t}`);
  const H = legendes.filter((l: any) => l.a.y === l.b.y);
  const Vt = legendes.filter((l: any) => l.a.x === l.b.x);
  const cases = [];
  for (const g of cv.polygones) {
    const pts = g.sommets.map((id: string) => P.get(id)!);
    const xs = pts.map((p: any) => p.x), ys = pts.map((p: any) => p.y);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const lh = H.find((l: any) => Math.min(l.a.x, l.b.x) === x0 && Math.max(l.a.x, l.b.x) === x1);
    const lv = Vt.find((l: any) => Math.min(l.a.y, l.b.y) === y0 && Math.max(l.a.y, l.b.y) === y1);
    if (!lh || !lv) return null;
    cases.push({ couleur: COULEUR[g.fond] ?? "?", aire: (x: number) => valeurExpr(lh.t, x) * valeurExpr(lv.t, x) });
  }
  return { cases, problemes };
}

/** L'aire d'une couleur (ou « totale ») relue sur la grille. */
export function aireCouleur(g: NonNullable<ReturnType<typeof lireGrille>>, couleur: string): ((x: number) => number) | null {
  const c = couleur === "totale" ? g.cases : g.cases.filter((k) => k.couleur === couleur);
  if (!c.length) return null;
  return (x) => c.reduce((s, k) => s + k.aire(x), 0);
}

/** « Vrai ou faux : l'aire <couleur> vaut $E$. » sur un rectangle découpé. */
export function corrVfAireGrille(q: Q): string[] {
  const g = lireGrille(q.canvas);
  if (!g) return ["il faut le rectangle découpé, côtés écrits"];
  const m = q.text.match(/^Vrai ou faux : l'aire (orange|bleue|verte|totale) vaut \$(.+)\$\.$/);
  if (!m) return conclure(q, null, g.problemes);
  const f = aireCouleur(g, m[1]);
  if (!f) return conclure(q, null, [...g.problemes, `pas de morceau ${m[1]}`]);
  if (!Number.isFinite(valeurExpr(m[2], 2.5))) return conclure(q, null, [...g.problemes, `expression non lue : ${m[2]}`]);
  return conclure(q, memeExpr(f, (x) => valeurExpr(m[2], x)), g.problemes);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_ir_tpl_vf_rect: corrVfAireGrille,
  seconde_ir_tpl_vf_somme: corrVfAireGrille,
  seconde_ir_tpl_vf_diff: corrVfAireGrille,
  seconde_ir_tpl_vf_diffcarres: corrVfAireGrille,
};
