// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des systèmes 2 × 2
// (seconde) : on relit le système écrit et les deux droites tracées (elles doivent
// être ses équations), on résout nous-mêmes, et on décide si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg } from "./vf-outils";

/** « 2x - y = 3 » : [a, b, c] pour a x + b y = c. */
function equation(s: string): [number, number, number] | null {
  const [g, d] = s.split("=").map((x) => x.replace(/\s/g, ""));
  if (!g || d === undefined || !/^-?\d+$/.test(d)) return null;
  const r: [number, number, number] = [0, 0, Number(d)];
  const termes = g.match(/[+-]?[^+-]+/g) ?? [];
  if (termes.join("") !== g) return null;
  for (const k of termes) {
    const m = k.match(/^([+-]?)(\d*)([xy])$/);
    if (!m) return null;
    r[m[3] === "x" ? 0 : 1] += (m[1] === "-" ? -1 : 1) * (m[2] ? Number(m[2]) : 1);
  }
  return r;
}

function corrVfSd(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  const t = q.text;
  const s = t.match(/\\begin\{cases\} (.+?) \\\\ (.+?) \\end\{cases\}/);
  if (!s) return conclure(q, null, ["système illisible"]);
  const e = equation(s[1]), f = equation(s[2]);
  if (!e || !f) return conclure(q, null, [`équation illisible : ${s[1]} / ${s[2]}`]);
  const p: string[] = [];
  if (cv.titre !== "1re équation en bleu, 2e en orange") p.push("le dessin doit dire quelle droite est quelle équation");
  // Chaque droite tracée est bien celle de son équation.
  for (const [id, [a, b, c]] of [["d1", e], ["d2", f]] as const) {
    const d = (cv.courbes ?? []).find((k: any) => k.id === id);
    if (!d || d.type !== "affine" || !b || !eg(d.a, -a / b) || !eg(d.b, c / b)) p.push(`la droite ${id} n'est pas tracée d'après son équation`);
  }
  const det = e[0] * f[1] - e[1] * f[0];
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(/a pour solution \$\((-?\d+)\\,;(-?\d+)\)\$/))) {
    const [x, y] = [Number(m[1]), Number(m[2])];
    vrai = det !== 0 && eg(e[0] * x + e[1] * y, e[2]) && eg(f[0] * x + f[1] * y, f[2]);
  } else if (/a une seule solution/.test(t)) vrai = det !== 0;
  else if (/a aucune solution/.test(t)) {
    const confondues = det === 0 && eg(e[0] * f[2], f[0] * e[2]) && eg(e[1] * f[2], f[1] * e[2]);
    if (confondues) return conclure(q, null, ["droites confondues : infinité de solutions"]);
    vrai = det === 0;
  } else if (/le déterminant de .* est nul/.test(t)) vrai = det === 0;
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_systeme_cramer_tpl_vf_solution": corrVfSd,
  "2de_systeme_determinant_tpl_vf_nombre": corrVfSd,
  "2de_systeme_determinant_tpl_vf_determinant": corrVfSd,
};
