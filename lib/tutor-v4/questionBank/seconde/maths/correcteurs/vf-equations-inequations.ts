// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin d'« équations et
// inéquations du premier degré » (seconde) : on relit les deux droites ou la
// droite graduée (intervalle, points) et la phrase, on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function droites(cv: any) {
  const f = (cv?.courbes ?? []).find((k: any) => k.id === "f");
  const g = (cv?.courbes ?? []).find((k: any) => k.id === "g");
  if (cv?.kind !== "fonctionGraphique" || f?.type !== "affine" || g?.type !== "affine") return null;
  if (cv.titre !== "f en bleu, g en orange" || f.couleur === g.couleur) return null;
  return { f: (x: number) => f.a * x + f.b, g: (x: number) => g.a * x + g.b, af: f.a, ag: g.a, bf: f.b, bg: g.b };
}

function corrDroites(q: Q): string[] {
  const d = droites(q.canvas);
  if (!d) return ["il faut deux droites f (bleue) et g (orange)"];
  if (eg(d.af, d.ag)) return ["droites parallèles"];
  const s = (d.bg - d.bf) / (d.af - d.ag);
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`\\$f\\(x\\) = g\\(x\\)\\$ a pour solution \\$x = ${N}\\$`)))) vrai = eg(s, nb(m[1]));
  else if ((m = t.match(new RegExp(`\\$f\\(x\\) ([<>]) g\\(x\\)\\$ pour tout \\$x ([<>]) ${N}\\$`)))) {
    // On teste la phrase de 0,01 en 0,01 sur 20 unités du côté annoncé.
    const e = m[1] === ">" ? 1 : -1, c = m[2] === ">" ? 1 : -1, r = nb(m[3]);
    let ok = true;
    for (let k = 1; k <= 2000 && ok; k++) {
      const x = r + (c * k) / 100;
      if ((d.f(x) - d.g(x)) * e <= 1e-9) ok = false;
    }
    vrai = ok;
  }
  return conclure(q, vrai);
}

/** Un intervalle écrit « ]-\infty ; 2] », « [1 ; +\infty[ » → ses bornes et crochets. */
function lireIntervalle(s: string) {
  const m = s.match(/^([\[\]])(-\\infty|-?\d+) ; (\+\\infty|-?\d+)([\[\]])$/);
  if (!m) return null;
  return {
    de: m[2] === "-\\infty" ? undefined : Number(m[2]),
    a: m[3] === "+\\infty" ? undefined : Number(m[3]),
    deInclus: m[2] !== "-\\infty" && m[1] === "[",
    aInclus: m[3] !== "+\\infty" && m[4] === "]",
    bienOuvert: (m[2] !== "-\\infty" || m[1] === "]") && (m[3] !== "+\\infty" || m[4] === "["),
  };
}

function corrDroiteGraduee(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "number_line") return ["il faut une droite graduée"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(/la partie en bleu est \$(.+)\$\./))) {
    const e = lireIntervalle(m[1]);
    const iv = cv.intervalles?.[0];
    if (!e || !e.bienOuvert || !iv) return conclure(q, null, ["intervalle non lu"]);
    vrai = e.de === iv.de && e.a === iv.a && e.deInclus === !!(iv.de !== undefined && iv.deInclus) && e.aInclus === !!(iv.a !== undefined && iv.aInclus);
  } else if ((m = t.match(/\$a - b ([<>]) 0\$/))) {
    const a = (cv.points ?? []).find((p: any) => p.label === "a"), b = (cv.points ?? []).find((p: any) => p.label === "b");
    if (!a || !b) return ["il faut les points a et b"];
    vrai = m[1] === ">" ? a.value - b.value > 0 : a.value - b.value < 0;
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_eq_tpl_vf_inter: corrDroites,
  seconde_eq_tpl_vf_ineq: corrDroites,
  seconde_eq_tpl_vf_intervalle: corrDroiteGraduee,
  seconde_eq_tpl_vf_difference: corrDroiteGraduee,
};
