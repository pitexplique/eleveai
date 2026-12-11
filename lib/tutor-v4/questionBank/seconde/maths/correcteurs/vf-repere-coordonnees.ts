// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « repère et coordonnées »
// (seconde) : on relit les points nommés du repère et la phrase, et on décide
// nous-mêmes si la phrase est vraie.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb, pointNomme } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
type P = { x: number; y: number };
const d2 = (a: P, b: P) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

function corrVfRep(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère"];
  // Le dessin nomme les points, il n'écrit jamais leurs coordonnées.
  const p: string[] = (cv.points ?? []).filter((x: any) => !/^[A-Z]$/.test(x.label ?? "")).map((x: any) => `étiquette suspecte : ${x.label}`);
  const A = pointNomme(cv, "A"), B = pointNomme(cv, "B"), C = pointNomme(cv, "C"), M = pointNomme(cv, "M");
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`le point \\$A\\$ a pour coordonnées \\$\\(${N}\\\\,;${N}\\)\\$`)))) {
    if (!A) return ["pas de point A"];
    vrai = eg(A.x, nb(m[1])) && eg(A.y, nb(m[2]));
  } else if (/\$M\$ est le milieu de \$\[AB\]\$/.test(t)) {
    if (!A || !B || !M) return ["il faut A, B et M"];
    vrai = eg(M.x, (A.x + B.x) / 2) && eg(M.y, (A.y + B.y) / 2);
  } else if ((m = t.match(/\$AB = (?:(\d+)|\\sqrt\{(\d+)\})\$/))) {
    if (!A || !B) return ["il faut A et B"];
    const c = m[1] ? Number(m[1]) ** 2 : Number(m[2]);
    if (m[2] && Number.isInteger(Math.sqrt(c))) p.push(`racine non simplifiée : √${c}`);
    vrai = eg(d2(A, B), c);
  } else if (/le triangle \$ABC\$ est rectangle en \$A\$/.test(t)) {
    if (!A || !B || !C) return ["il faut A, B et C"];
    vrai = eg(d2(A, B) + d2(A, C), d2(B, C));
  }
  return conclure(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_repere_tpl_vf_lire: corrVfRep,
  seconde_repere_tpl_vf_milieu: corrVfRep,
  seconde_repere_tpl_vf_distance: corrVfRep,
  seconde_repere_tpl_vf_rectangle: corrVfRep,
};
