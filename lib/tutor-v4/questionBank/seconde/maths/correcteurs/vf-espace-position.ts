// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de géométrie dans l'espace
// (seconde) : on relit la figure en perspective cavalière (un cube ou un pavé, ses
// huit sommets dans l'ordre ABCDEFGH), on retrouve les sommets dans l'espace en
// vérifiant que la figure est bien celle d'une boîte, puis on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure } from "./vf-outils";

type V = [number, number, number];
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nul = (a: V) => a.every((x) => Math.abs(x) < 1e-6);
/** La perspective cavalière du dessin : x + 0,5 y ; z + 0,38 y. */
const proj = (p: V) => ({ x: p[0] + 0.5 * p[1], y: p[2] + 0.38 * p[1] });

/** Les huit sommets dans l'espace, retrouvés depuis le dessin (null si ce n'est pas une boîte). */
function boite(cv: any): Record<string, V> | null {
  const pts: { id: string; x: number; y: number }[] = (cv?.points ?? []).filter((p: any) => !p.cache);
  if (pts.length !== 8) return null;
  const [A, B, , D, E] = pts;
  const L = B.x - A.x, h = E.y - A.y, l = (D.y - A.y) / 0.38;
  const cubes: V[] = [[0, 0, 0], [L, 0, 0], [L, l, 0], [0, l, 0], [0, 0, h], [L, 0, h], [L, l, h], [0, l, h]];
  const P: Record<string, V> = {};
  for (let i = 0; i < 8; i++) {
    const q = proj(cubes[i]);
    if (Math.abs(q.x + A.x - pts[i].x) > 0.02 || Math.abs(q.y + A.y - pts[i].y) > 0.02) return null;
    P[pts[i].id] = cubes[i];
  }
  return P;
}

function corrVfEsp(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "construction") return ["il faut la figure"];
  const P = boite(cv);
  if (!P) return ["la figure n'est pas un pavé (ou un cube) lisible"];
  const t = q.text;
  const ls = [...t.matchAll(/\(([A-Z]{2,3})\)/g)].map((m) => m[1]);
  if (ls.some((l) => l.split("").some((c) => !P[c]))) return conclure(q, null, [`sommet inconnu : ${ls.join(", ")}`]);
  const dir = (l: string) => sub(P[l[1]], P[l[0]]);
  // Les droites citées sont en couleur sur la figure.
  const p: string[] = [];
  const colores = (cv.segments ?? []).filter((s: any) => s.couleur).map((s: any) => [s.a, s.b].sort().join(""));
  for (const l of ls.filter((x) => x.length === 2)) if (!colores.includes(l.split("").sort().join(""))) p.push(`(${l}) n'est pas en couleur`);
  let vrai: boolean | null = null;
  if (/sont parallèles|sont sécantes/.test(t) && ls.length === 2) {
    const [a, b] = ls;
    const n = cross(dir(a), dir(b));
    const w = sub(P[b[0]], P[a[0]]);
    const confondues = nul(n) && nul(cross(w, dir(a)));
    if (confondues) return conclure(q, null, ["droites confondues"]);
    if (/parallèles/.test(t)) vrai = nul(n);
    else vrai = !nul(n) && Math.abs(dot(n, w)) < 1e-6;
  } else if (/est parallèle au plan/.test(t) && ls.length === 2 && ls[1].length === 3) {
    const [l, pl] = ls;
    const nrm = cross(sub(P[pl[1]], P[pl[0]]), sub(P[pl[2]], P[pl[0]]));
    if (nul(nrm)) return conclure(q, null, ["plan mal nommé (points alignés)"]);
    const dedans = Math.abs(dot(sub(P[l[0]], P[pl[0]]), nrm)) < 1e-6;
    if (dedans && Math.abs(dot(dir(l), nrm)) < 1e-6) return conclure(q, null, ["droite contenue dans le plan"]);
    vrai = Math.abs(dot(dir(l), nrm)) < 1e-6;
  } else if (/est orthogonale à/.test(t) && ls.length === 2) vrai = Math.abs(dot(dir(ls[0]), dir(ls[1]))) < 1e-6;
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_espace_positions_relatives_tpl_vf_paralleles": corrVfEsp,
  "2de_espace_positions_relatives_tpl_vf_secantes": corrVfEsp,
  "2de_espace_positions_relatives_tpl_vf_droite_plan": corrVfEsp,
  "2de_espace_orthogonalite_droite_plan_tpl_vf_orthogonales": corrVfEsp,
};
