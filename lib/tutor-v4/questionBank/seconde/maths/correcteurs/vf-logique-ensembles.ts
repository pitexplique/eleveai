// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « logique et
// ensembles » (seconde) : on relit le diagramme (A, B et leurs nombres) ou les
// deux intervalles de la droite graduée, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { planEnsembles } from "@/lib/canvas/ensembles";
import { type Q, conclure } from "./vf-outils";

const lireEns = (s: string) => s.replace(/^\\\{|\\\}$/g, "").split("\\,;").map(Number);
const memeEns = (a: number[], b: number[]) => a.length === b.length && [...a].sort((x, y) => x - y).every((v, i) => v === [...b].sort((x, y) => x - y)[i]);

function corrVfEnsembles(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "ensembles" || cv.ensembles?.join() !== "A,B") return ["il faut les ensembles A et B"];
  const p: string[] = [];
  if (!planEnsembles(cv).elements.every((e) => e.place)) p.push("un nombre ne tient pas sur la figure");
  const dans = (nom: string) => (cv.elements as any[]).filter((e) => e.dans.includes(nom === "A" ? 0 : 1)).map((e) => Number(e.nom));
  const tous = (cv.elements as any[]).map((e) => Number(e.nom));
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^Vrai ou faux : \$(\d+) \\(in|notin) ([AB])\$\.$/))) {
    if (!tous.includes(Number(m[1]))) return conclure(q, null, [...p, "nombre absent du dessin"]);
    const d = dans(m[3]).includes(Number(m[1]));
    return conclure(q, m[2] === "in" ? d : !d, p);
  }
  if ((m = t.match(/^Vrai ou faux : \$A \\cap B = (\\\{[\d\\,;]+\\\})\$\.$/))) {
    const inter = dans("A").filter((n) => dans("B").includes(n));
    return conclure(q, memeEns(lireEns(m[1]), inter), p);
  }
  if ((m = t.match(/^Vrai ou faux : \$(\\\{[\d\\,;]+\\\}) \\subset ([AB])\$\.$/))) {
    const X = dans(m[2]);
    return conclure(q, lireEns(m[1]).every((n) => X.includes(n)), p);
  }
  return conclure(q, null, p);
}

type Iv = { de: number; a: number; deInclus: boolean; aInclus: boolean };
function lireIv(s: string): Iv | null {
  const m = s.match(/^([[\]])(-?\d+)\\,;(-?\d+)([[\]])$/);
  return m ? { de: Number(m[2]), a: Number(m[3]), deInclus: m[1] === "[", aInclus: m[4] === "]" } : null;
}
/** Un réel x dans l'intervalle ? */
const dansIv = (iv: Iv, x: number) => (x > iv.de || (x === iv.de && iv.deInclus)) && (x < iv.a || (x === iv.a && iv.aInclus));

/** I ∩ J ou I ∪ J : on compare, point par point (au quart d'unité), l'intervalle dit et l'ensemble calculé. */
function corrVfIntervalles(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "number_line") return ["il faut la droite graduée"];
  const I = (cv.intervalles ?? []).find((x: any) => x.label === "I");
  const J = (cv.intervalles ?? []).find((x: any) => x.label === "J");
  if (!I || !J || I.de === undefined || I.a === undefined || J.de === undefined || J.a === undefined) return ["il faut les intervalles I et J"];
  const m = q.text.match(/^Vrai ou faux : \$I \\(cap|cup) J = (.+)\$\.$/);
  if (!m) return conclure(q, null);
  const dit = lireIv(m[2]);
  if (!dit) return conclure(q, null, [`intervalle non lu : ${m[2]}`]);
  const p: string[] = [];
  if (m[1] === "cup" && Math.max(I.de, J.de) > Math.min(I.a, J.a)) p.push("I et J doivent se chevaucher");
  let meme = true;
  for (let x = cv.min * 4; x <= cv.max * 4; x++) {
    const v = x / 4;
    const calc = m[1] === "cap" ? dansIv(I, v) && dansIv(J, v) : dansIv(I, v) || dansIv(J, v);
    if (calc !== dansIv(dit, v)) meme = false;
  }
  return conclure(q, meme, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_log_tpl_vf_appartient: corrVfEnsembles,
  seconde_log_tpl_vf_inter: corrVfEnsembles,
  seconde_log_tpl_vf_inclus: corrVfEnsembles,
  seconde_log_tpl_vf_intervalles: corrVfIntervalles,
};
