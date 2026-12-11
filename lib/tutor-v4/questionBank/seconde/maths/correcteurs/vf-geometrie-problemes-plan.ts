// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « géométrie : problèmes
// dans le plan » (seconde) : on relit le repère ou le triangle tracé et la phrase,
// et on décide nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb, pointNomme } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
type P = { x: number; y: number };
const dist = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);

/** Le triangle d'une construction : ses sommets, son angle droit (codé ET mesuré), les longueurs écrites. */
function triangleLu(cv: any, p: string[]) {
  const S: Record<string, P> = {};
  for (const k of cv.points ?? []) S[k.id] = { x: k.x, y: k.y };
  if (!S.A || !S.B || !S.C) return null;
  const droit = (cv.angles ?? []).find((a: any) => a.droit);
  if (!droit) p.push("l'angle droit n'est pas codé");
  const R = droit?.sommet ?? "A";
  const [U, V] = ["A", "B", "C"].filter((x) => x !== R);
  const ps = (S[U].x - S[R].x) * (S[V].x - S[R].x) + (S[U].y - S[R].y) * (S[V].y - S[R].y);
  if (Math.abs(ps) > 1e-4) p.push(`l'angle codé droit en ${R} ne l'est pas`);
  const textes: Record<string, number> = {};
  for (const s of cv.segments ?? []) if (s.texte) textes[[s.a, s.b].sort().join("")] = Number(s.texte);
  return { S, R, textes };
}

function corrVfGeo(q: Q): string[] {
  const cv = q.canvas as any;
  const t = q.text;
  const p: string[] = [];
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`l'aire du triangle \\$ABC\\$ est \\$${N}\\$`)))) {
    if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
    const A = pointNomme(cv, "A"), B = pointNomme(cv, "B"), C = pointNomme(cv, "C");
    if (!A || !B || !C) return ["il faut A, B et C"];
    const aire = Math.abs((B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x)) / 2;
    vrai = eg(aire, nb(m[1]));
  } else if ((m = t.match(/\$\[([ABC])([ABC])\]\$ est (l'hypoténuse|le côté adjacent à l'angle \$\\widehat\{([ABC])\}\$|le côté opposé à l'angle \$\\widehat\{([ABC])\}\$)/))) {
    if (cv?.kind !== "construction") return ["il faut le triangle"];
    const tr = triangleLu(cv, p);
    if (!tr) return ["il faut A, B et C"];
    const cote = m[1] + m[2];
    const angle = m[4] ?? m[5];
    if (angle && angle === tr.R) return conclure(q, null, ["l'angle choisi est l'angle droit"]);
    if (m[3] === "l'hypoténuse") vrai = !cote.includes(tr.R);
    else if (m[4]) vrai = cote.includes(angle) && cote.includes(tr.R);
    else vrai = !cote.includes(angle);
  } else if ((m = t.match(/\$\\(cos|sin|tan)\\widehat\{([ABC])\} = \\dfrac\{(\d+)\}\{(\d+)\}\$/))) {
    if (cv?.kind !== "construction") return ["il faut le triangle"];
    const tr = triangleLu(cv, p);
    if (!tr) return ["il faut A, B et C"];
    const X = m[2];
    if (X === tr.R) return conclure(q, null, ["l'angle choisi est l'angle droit"]);
    const Y = ["A", "B", "C"].find((k) => k !== X && k !== tr.R)!;
    const { S, R, textes } = tr;
    // Les longueurs écrites sont celles du dessin, à l'échelle près.
    const cles = ["AB", "AC", "BC"];
    if (cles.some((c) => !textes[c])) return ["il manque une longueur écrite"];
    const k = dist(S.A, S.B) / textes.AB;
    for (const c of cles) if (Math.abs(dist(S[c[0]], S[c[1]]) / textes[c] - k) > 1e-4) p.push(`longueur ${c} écrite fausse`);
    const adj = textes[[X, R].sort().join("")], opp = textes[[Y, R].sort().join("")], hyp = textes[[X, Y].sort().join("")];
    const v = m[1] === "cos" ? adj / hyp : m[1] === "sin" ? opp / hyp : opp / adj;
    vrai = eg(v, Number(m[3]) / Number(m[4]));
  } else if (/\$H\$ est le projeté orthogonal de \$M\$ sur \$d\$/.test(t)) {
    if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
    const M = pointNomme(cv, "M"), H = pointNomme(cv, "H");
    const d = (cv.courbes ?? []).find((c: any) => c.id === "d");
    if (!M || !H || !d) return ["il faut M, H et d"];
    const [D0, D1] = [d.points[0], d.points[d.points.length - 1]];
    const u = { x: D1.x - D0.x, y: D1.y - D0.y };
    const surD = Math.abs(u.x * (H.y - D0.y) - u.y * (H.x - D0.x)) < 1e-6;
    if (!surD) p.push("H n'est pas sur d");
    vrai = surD && Math.abs(u.x * (M.x - H.x) + u.y * (M.y - H.y)) < 1e-6;
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_geo_tpl_vf_aire: corrVfGeo,
  seconde_geo_tpl_vf_cote: corrVfGeo,
  seconde_geo_tpl_vf_rapport: corrVfGeo,
  seconde_geo_tpl_vf_projete: corrVfGeo,
};
