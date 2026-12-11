// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « statistiques en
// classes » (seconde) : on relit l'histogramme, le polygone des fréquences
// cumulées ou le tableau par classes, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const CL = "\\$\\[(\\d+)\\\\,;(\\d+)\\[\\$";

function corrVfScHisto(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "stat_graph" || cv.graphType !== "histogramme") return ["il faut l'histogramme"];
  const p: string[] = [];
  if (cv.display?.showValues !== false || !cv.display?.showAxis) p.push("l'histogramme doit se lire sur l'axe");
  const step = cv.display?.step;
  if (cv.data.some((d: any) => d.value % step)) p.push("un effectif tombe entre deux graduations");
  const b: number[] = cv.bornes;
  const eff: number[] = cv.data.map((d: any) => d.value);
  let m = q.text.match(new RegExp(`^Vrai ou faux : la classe ${CL} a pour effectif \\$(\\d+)\\$\\.$`));
  if (m) {
    const i = b.indexOf(Number(m[1]));
    if (i < 0 || b[i + 1] !== Number(m[2])) return conclure(q, null, [...p, "classe introuvable"]);
    return conclure(q, eff[i] === Number(m[3]), p);
  }
  m = q.text.match(new RegExp(`^Vrai ou faux : la classe ${CL} a le plus grand effectif\\.$`));
  if (m) {
    const i = b.indexOf(Number(m[1]));
    if (i < 0 || b[i + 1] !== Number(m[2])) return conclure(q, null, [...p, "classe introuvable"]);
    const max = Math.max(...eff);
    if (eff.filter((e) => e === max).length !== 1) p.push("deux barres à la même hauteur maximale");
    return conclure(q, eff[i] === max, p);
  }
  return conclure(q, null, p);
}

function corrVfScPoly(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "stat_graph" || cv.graphType !== "courbe") return ["il faut le polygone"];
  const p: string[] = [];
  if (cv.display?.showValues !== false) p.push("le polygone ne doit pas écrire ses ordonnées");
  const pts: { x: number; y: number }[] = cv.data.map((d: any) => ({ x: Number(d.label), y: d.value }));
  if (pts[0].y !== 0 || pts[pts.length - 1].y !== 100 || pts.some((u, i) => i && u.y <= pts[i - 1].y)) p.push("polygone non croissant de 0 à 100 %");
  let m = q.text.match(/^Vrai ou faux : \$(\d+)\$ % des valeurs sont inférieures à \$(\d+)\$\.$/);
  if (m) {
    const pt = pts.find((u) => u.x === Number(m![2]));
    if (!pt) return conclure(q, null, [...p, "abscisse hors des sommets"]);
    return conclure(q, pt.y === Number(m[1]), p);
  }
  m = q.text.match(/^Vrai ou faux : la médiane estimée vaut \$(\d+)\$\.$/);
  if (m) {
    // Abscisse du point d'ordonnée 50 %, par interpolation sur le segment qui la franchit.
    let med = NaN;
    for (let i = 0; i + 1 < pts.length; i++) if (pts[i].y <= 50 && pts[i + 1].y >= 50) { med = pts[i].x + ((50 - pts[i].y) / (pts[i + 1].y - pts[i].y)) * (pts[i + 1].x - pts[i].x); break; }
    return conclure(q, eg(med, nb(m[1])), p);
  }
  return conclure(q, null, p);
}

function corrVfScClasseMed(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_donnees") return ["il faut le tableau par classes"];
  const lignes = cv.rows.map((r: any) => {
    const m = String(r.values[0]).match(/^\[(\d+) ; (\d+)\[$/);
    return { a: Number(m?.[1]), b: Number(m?.[2]), e: Number(r.values[1]) };
  });
  const N = lignes.reduce((s: number, l: any) => s + l.e, 0);
  let cumul = 0;
  let k = 0;
  while (cumul + lignes[k].e <= N / 2) cumul += lignes[k++].e;
  const p: string[] = cumul === N / 2 ? ["la moitié tombe pile sur une borne"] : [];
  const m = q.text.match(new RegExp(`^Vrai ou faux : la classe médiane est ${CL}\\.$`));
  if (!m) return conclure(q, null, p);
  return conclure(q, lignes[k].a === Number(m[1]) && lignes[k].b === Number(m[2]), p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_stat_classes_tpl_vf_histo": corrVfScHisto,
  "2de_stat_classes_tpl_vf_max": corrVfScHisto,
  "2de_stat_classes_tpl_vf_poly": corrVfScPoly,
  "2de_stat_classes_tpl_vf_polymed": corrVfScPoly,
  "2de_stat_classes_tpl_vf_classemed": corrVfScClasseMed,
};
