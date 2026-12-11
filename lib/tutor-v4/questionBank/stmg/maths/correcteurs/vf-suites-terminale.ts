// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « suites » de Tle
// STMG : on relit les points bleus (u) et orange (v), ou la frise à partir de u₀,
// et la phrase ; comparaisons, formules, sommes et moyennes sont recalculées ici.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
const BLEU = "#2563eb";
const ORANGE = "#b45309";

const serie = (cv: any, couleur: string): number[] =>
  (cv.points ?? [])
    .filter((p: any) => p.couleur === couleur)
    .sort((a: any, b: any) => a.x - b.x)
    .map((p: any) => p.y);
const alignee = (u: number[]) => u.slice(2).every((x, i) => eg(x - u[i + 1], u[1] - u[0]));

function corrVfSuiteT(q: Q): string[] {
  const cv = q.canvas as any;
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if (cv?.kind === "fonctionGraphique") {
    const u = serie(cv, BLEU), v = serie(cv, ORANGE);
    if ((m = t.match(/\$([uv])_\{(\d+)\} > ([uv])_\{(\d+)\}\$/))) {
      if (cv.titre !== "u en bleu, v en orange") return ["le dessin doit dire quelle suite est u"];
      const s = (n: string) => (n === "u" ? u : v);
      const a = s(m[1])[Number(m[2])], b = s(m[3])[Number(m[4])];
      if (a === undefined || b === undefined || eg(a, b)) return conclure(q, null, ["termes absents ou égaux"]);
      vrai = a > b;
    } else if ((m = t.match(/à partir du rang \$(\d+)\$, \$v_\{n\} > u_\{n\}\$/))) {
      let k = u.length;
      while (k > 0 && v[k - 1] > u[k - 1]) k--;
      if (k === u.length || k === 0) return conclure(q, null, ["pas de dépassement visible"]);
      vrai = k === Number(m[1]);
    } else if ((m = t.match(/les points bleus montrent des intérêts (simples|composés)/))) {
      if (alignee(u) === alignee(v)) return ["une série doit être alignée, l'autre non"];
      vrai = (m[1] === "simples") === alignee(u);
    } else if ((m = t.match(/\$u_\{n\} = (-?\d+) ([+-]) (\d*)n\$/))) {
      if (v.length || !alignee(u)) return ["il faut une seule suite arithmétique dessinée"];
      const r = (m[2] === "-" ? -1 : 1) * (m[3] === "" ? 1 : Number(m[3]));
      vrai = eg(u[0], Number(m[1])) && eg(u[1] - u[0], r);
    }
    return conclure(q, vrai);
  }
  if (cv?.kind !== "suite" || (cv.premierRang ?? 1) !== 0) return ["il faut la frise à partir de u₀"];
  const brut: string[] = cv.terms.map(String);
  if ((m = t.match(new RegExp(`la suite est (arithmétique|géométrique) ; le terme « \\? » vaut \\$${N}\\$`)))) {
    if (brut.length !== 3 || brut[1] !== "?") return ["il faut trois termes, celui du milieu caché"];
    const a = nb(brut[0]), c = nb(brut[2]);
    vrai = eg(m[1] === "arithmétique" ? (a + c) / 2 : Math.sqrt(a * c), nb(m[2]));
    return conclure(q, vrai);
  }
  const u = brut.map(nb);
  if ((m = t.match(/\$u_\{n\} = (\d+) \\times (\d+)\^\{n\}\$/))) {
    const geo = u.every((x) => x !== 0) && u.slice(1).every((x, i) => eg(x / u[i], u[1] / u[0]));
    if (!geo) return ["la frise n'est pas géométrique"];
    vrai = eg(u[0], Number(m[1])) && eg(u[1] / u[0], Number(m[2]));
  } else if ((m = t.match(new RegExp(`\\$u_\\{0\\} \\+ u_\\{1\\} \\+ \\\\dots \\+ u_\\{(\\d+)\\} = ${N}\\$`)))) {
    const k = Number(m[1]);
    if (k >= u.length) return ["la frise est trop courte"];
    vrai = eg(u.slice(0, k + 1).reduce((s, x) => s + x, 0), nb(m[2]));
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_suiteT_comparer_arith_geo_tpl_vf_rang: corrVfSuiteT,
  stmg_suiteT_comparer_arith_geo_tpl_vf_depasse: corrVfSuiteT,
  stmg_suiteT_interets_tpl_vf_simples: corrVfSuiteT,
  stmg_suiteT_arith_explicite_tpl_vf_formule: corrVfSuiteT,
  stmg_suiteT_geo_explicite_tpl_vf_formule: corrVfSuiteT,
  stmg_suiteT_somme_arith_tpl_vf_frise: corrVfSuiteT,
  stmg_suiteT_somme_geo_tpl_vf_frise: corrVfSuiteT,
  stmg_suiteT_intercaler_tpl_vf_milieu: corrVfSuiteT,
};
