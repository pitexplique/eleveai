// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « encadrements et
// opérations » (seconde) : on relit les deux intervalles de la droite (x en
// bleu, y en orange), on recalcule l'encadrement exact de x + y, x − y ou xy
// (le plus petit et le plus grand résultat possibles) et on le compare.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure } from "./vf-outils";

function corrVfEo(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "number_line") return ["il faut la droite graduée"];
  const X = (cv.intervalles ?? []).find((i: any) => i.label === "x");
  const Y = (cv.intervalles ?? []).find((i: any) => i.label === "y");
  if (!X || !Y || [X.de, X.a, Y.de, Y.a].some((v) => v === undefined) || ![X.deInclus, X.aInclus, Y.deInclus, Y.aInclus].every(Boolean)) return ["il faut les segments fermés de x et de y"];
  const m = q.text.match(/^Vrai ou faux : \$(-?\d+) \\leqslant (x \+ y|x - y|xy) \\leqslant (-?\d+)\$\.$/);
  if (!m) return conclure(q, null);
  const op = (u: number, v: number) => (m[2] === "x + y" ? u + v : m[2] === "x - y" ? u - v : u * v);
  const p: string[] = [];
  if (m[2] === "xy" && Math.min(X.de, Y.de) < 0) p.push("le produit se fait sur des nombres positifs");
  // Les extrêmes d'une somme, d'une différence ou d'un produit sont atteints aux bornes.
  const r = [X.de, X.a].flatMap((u: number) => [Y.de, Y.a].map((v: number) => op(u, v)));
  return conclure(q, Number(m[1]) === Math.min(...r) && Number(m[3]) === Math.max(...r), p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_encadrer_tpl_vf_somme": corrVfEo,
  "2de_encadrer_tpl_vf_diff": corrVfEo,
  "2de_encadrer_tpl_vf_produit": corrVfEo,
};
