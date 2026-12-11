// Correcteurs des vrai/faux SUR LE DESSIN de 3e (11/12/2026), banque correspondante
// dans ../ : chaque correcteur relit le canvas et la phrase, refait le calcul. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;
const cm = (s: unknown) => (/^\d+(?:,\d+)? cm$/.test(String(s ?? "")) ? Number(String(s).replace(" cm", "").replace(",", ".")) : NaN);

/** Carreaux, rectangle, cercle : on relit la figure et on recalcule le tour. */
function corrVfPerimetre3e(q: Q): string[] {
  const cv = q.canvas as any;
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const t = q.text;
  const mots = t.replace(/^Vrai ou faux : /, "").split(/\s+/).length;
  if (!/^Vrai ou faux : /.test(t) || mots < 3 || mots > 9) p.push(`phrase de ${mots} mots (après « Vrai ou faux : »)`);
  let m: RegExpMatchArray | null;
  let juste: number;
  let dit: number;
  if ((m = t.match(/^Vrai ou faux : le tour vaut (\d+) côtés de carreau\.$/))) {
    if (cv?.kind !== "figure_libre" || !cv.grid?.filledCells) return [...p, "il faut le quadrillage"];
    if (cv.display?.showCellLabels || cv.display?.showPerimeter) p.push("le dessin numérote les carreaux ou trace le tour");
    const pris = new Set<string>(cv.grid.filledCells.map((c: number[]) => c.join(",")));
    // Chaque côté d'un carreau colorié qui touche un carreau blanc (ou le bord) compte dans le tour.
    juste = 0;
    for (const k of pris) {
      const [r, c] = k.split(",").map(Number);
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!pris.has(`${r + dr},${c + dc}`)) juste++;
    }
    dit = Number(m[1]);
  } else if ((m = t.match(/^Vrai ou faux : le périmètre de ([A-Z]{4}) vaut (\d+) cm\.$/))) {
    if (cv?.kind !== "quadrilatere" || cv.marks?.rightAnglesAt?.length !== 4) return [...p, "il faut un rectangle codé"];
    if (Object.values(cv.labels ?? {}).join("") !== m[1]) p.push("nom du rectangle différent");
    const L = cm(cv.sideLabels?.AB), l = cm(cv.sideLabels?.BC);
    if (Number.isNaN(L) || Number.isNaN(l)) return [...p, "côtés non lus"];
    const P = cv.points;
    const r = Math.hypot(P.B.x - P.A.x, P.B.y - P.A.y) / Math.hypot(P.C.x - P.B.x, P.C.y - P.B.y);
    if (Math.abs(r - L / l) > 0.02 && Math.min(L / l, l / L) > 1 / 3) p.push("le dessin ne respecte pas les longueurs");
    juste = 2 * (L + l);
    dit = Number(m[2]);
  } else if ((m = t.match(/^Vrai ou faux : le cercle mesure environ (\d+) cm\.$/))) {
    if (cv?.kind !== "cercle") return [...p, "il faut le cercle"];
    const s = (cv.segments ?? [])[0];
    const L = cm(s?.label);
    if (Number.isNaN(L) || !["rayon", "diametre"].includes(s?.kind)) return [...p, "rayon ou diamètre non lu"];
    juste = Math.round(2 * Math.PI * (s.kind === "diametre" ? L / 2 : L));
    dit = Number(m[1]);
  } else return [...p, `phrase non lue : ${t}`];
  const vrai = dit === juste;
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"} (${juste})`);
  return p;
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_aire_perimetre_comprendre_tpl_vf_carreaux": corrVfPerimetre3e,
  "3e_aire_perimetre_polygone_tpl_vf_rectangle": corrVfPerimetre3e,
  "3e_aire_perimetre_cercle_tpl_vf_rayon": corrVfPerimetre3e,
};
