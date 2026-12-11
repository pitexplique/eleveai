// Correcteurs des vrai/faux SUR LE DESSIN de 3e (11/12/2026), banque correspondante
// dans ../ : chaque correcteur relit le canvas et la phrase, refait le calcul. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;
const cm = (s: unknown) => (/^\d+(?:,\d+)? cm$/.test(String(s ?? "")) ? Number(String(s).replace(" cm", "").replace(",", ".")) : NaN);

/** Les carreaux coloriés, regroupés en morceaux séparés par une colonne vide. */
function morceaux(cells: number[][]): number[] {
  const cols = [...new Set(cells.map((c) => c[1]))].sort((a, b) => a - b);
  const groupes: number[] = [];
  let prec = -2;
  for (const c of cols) {
    const n = cells.filter((x) => x[1] === c).length;
    if (c === prec + 1) groupes[groupes.length - 1] += n;
    else groupes.push(n);
    prec = c;
  }
  return groupes;
}

/** Carreaux, triangle, disque, agrandissement : on relit la figure et on recalcule l'aire. */
function corrVfAire3e(q: Q): string[] {
  const cv = q.canvas as any;
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const t = q.text;
  const mots = t.replace(/^Vrai ou faux : /, "").split(/\s+/).length;
  if (!/^Vrai ou faux : /.test(t) || mots < 3 || mots > 9) p.push(`phrase de ${mots} mots (après « Vrai ou faux : »)`);
  let m: RegExpMatchArray | null;
  let vrai: boolean;
  if ((m = t.match(/^Vrai ou faux : l'aire vaut (\d+) carreaux\.$/)) || (m = t.match(/^Vrai ou faux : la grande aire = (\d+) × la petite\.$/))) {
    if (cv?.kind !== "figure_libre" || !cv.grid?.filledCells) return [...p, "il faut le quadrillage"];
    if (cv.display?.showCellLabels || cv.display?.showPerimeter) p.push("le dessin numérote les carreaux ou trace le tour");
    const cells: number[][] = cv.grid.filledCells;
    if (new Set(cells.map((c) => c.join(","))).size !== cells.length) p.push("carreau en double");
    if (cells.some(([r, c]) => r < 0 || c < 0 || r >= cv.grid.rows || c >= cv.grid.cols)) p.push("carreau hors du quadrillage");
    const g = morceaux(cells);
    if (/carreaux/.test(t)) {
      if (g.length !== 1) p.push("plusieurs morceaux");
      vrai = Number(m[1]) === cells.length;
    } else {
      if (g.length !== 2) return [...p, "deux figures attendues"];
      vrai = Number(m[1]) * g[0] === g[1];
    }
  } else if ((m = t.match(/^Vrai ou faux : l'aire de ([A-Z]{3}) vaut (\d+) cm²\.$/))) {
    if (cv?.kind !== "triangle") return [...p, "il faut le triangle"];
    if (Object.values(cv.labels ?? {}).join("") !== m[1]) p.push("nom du triangle différent");
    const b = cm(cv.sideLabels?.AB), h = cm(cv.height?.label);
    if (Number.isNaN(b) || Number.isNaN(h) || cv.height?.fromVertex !== "C") return [...p, "base ou hauteur non lue"];
    // La hauteur tracée doit tomber sur la base [AB] (sinon « base × hauteur » change de sens).
    const P = cv.points;
    if (P.C.x < P.A.x || P.C.x > P.B.x) p.push("pied de la hauteur hors de la base");
    vrai = Number(m[2]) === (b * h) / 2;
  } else if ((m = t.match(/^Vrai ou faux : l'aire du disque vaut environ (\d+) cm²\.$/))) {
    if (cv?.kind !== "cercle") return [...p, "il faut le disque"];
    const s = (cv.segments ?? [])[0];
    const L = cm(s?.label);
    if (Number.isNaN(L) || !["rayon", "diametre"].includes(s?.kind)) return [...p, "rayon ou diamètre non lu"];
    const r = s.kind === "diametre" ? L / 2 : L;
    vrai = Number(m[1]) === Math.round(Math.PI * r * r);
  } else return [...p, `phrase non lue : ${t}`];
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_aire_comprendre_tpl_vf_carreaux": corrVfAire3e,
  "3e_aire_triangle_tpl_vf_hauteur": corrVfAire3e,
  "3e_aire_disque_tpl_vf_rayon": corrVfAire3e,
  "3e_aire_agrandissement_reduction_tpl_vf_k2": corrVfAire3e,
};
