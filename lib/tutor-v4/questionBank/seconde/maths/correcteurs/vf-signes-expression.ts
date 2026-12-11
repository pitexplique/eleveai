// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « signe d'une
// expression » (seconde) : on relit la courbe ou le tableau de signes (bornes,
// lignes, signes, zéros) et la phrase, on recalcule nous-mêmes les signes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
/** Une borne écrite : « $-\infty$ », « $3$ ». */
const borne = (s: string) => {
  const t = s.replace(/\$/g, "");
  return t === "-\\infty" ? -Infinity : t === "+\\infty" ? Infinity : nb(t);
};
/** ax + b lu : « 2x - 6 », « -x + 3 », « x + 2 ». */
function lireAff(e: string): [number, number] | null {
  const m = e.replace(/\$/g, "").match(/^(-?)(\d+)?x(?: ([+-]) (\d+))?$/);
  if (!m) return null;
  return [(m[1] ? -1 : 1) * (m[2] ? Number(m[2]) : 1), m[3] ? (m[3] === "-" ? -1 : 1) * Number(m[4]) : 0];
}
/** Un point à l'intérieur de chaque intervalle du tableau. */
function milieux(b: number[]): number[] {
  return b.slice(0, -1).map((x, i) => (x === -Infinity ? b[i + 1] - 1 : b[i + 1] === Infinity ? x + 1 : (x + b[i + 1]) / 2));
}
/** Le tableau est-il juste pour chaque ligne-facteur (signes et zéros) ? */
function lignesJustes(cv: any, b: number[]): string[] {
  const p: string[] = [];
  for (const l of cv.lignes) {
    const e = lireAff(l.label);
    if (!e) {
      p.push(`ligne non lue : ${l.label}`);
      continue;
    }
    const f = (x: number) => e[0] * x + e[1];
    const s = milieux(b).map((x) => (f(x) > 0 ? "+" : "-"));
    if (s.join("") !== l.signes.join("")) p.push(`signes faux pour ${l.label}`);
    const z = b.slice(1, -1).map((x) => (f(x) === 0 ? "0" : ""));
    if (z.join("|") !== (l.marques ?? []).join("|")) p.push(`zéros mal placés pour ${l.label}`);
  }
  return p;
}
/** Un intervalle ouvert écrit : « ]-\infty ; 2[ » → le point du milieu. */
function pointDe(I: string): number | null {
  const m = I.match(/^\](.+) ; (.+)\[$/);
  if (!m) return null;
  const a = borne(m[1]), c = borne(m[2]);
  return a === -Infinity ? c - 1 : c === Infinity ? a + 1 : (a + c) / 2;
}

function corrCourbe(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère avec la courbe"];
  const c = (cv.courbes ?? []).find((k: any) => k.id === "f");
  if (c?.type !== "points") return ["pas de courbe f"];
  const m = q.text.match(new RegExp(`\\$f\\(x\\) ([<>]) 0\\$ pour tout \\$x\\$ de \\$\\[${N} ; ${N}\\]\\$`));
  if (!m) return conclure(q, null);
  const a = nb(m[2]), b = nb(m[3]);
  // Ligne brisée : son signe sur [a ; b] est celui de ses sommets (a et b en sont).
  const v = c.points.filter((p: any) => p.x >= a && p.x <= b).map((p: any) => p.y);
  if (!c.points.some((p: any) => p.x === a) || !c.points.some((p: any) => p.x === b)) return ["a et b doivent être des sommets"];
  return conclure(q, v.every((y: number) => (m[1] === ">" ? y > 0 : y < 0)));
}

function corrPremierDegre(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_signes" || cv.lignes?.length !== 1) return ["il faut un tableau de signes à une ligne"];
  const m = q.text.match(/ce tableau donne le signe de \$(.+)\$\./);
  const e = m && lireAff(m[1]);
  if (!e) return conclure(q, null);
  if (cv.lignes[0].label !== `$${m![1]}$`) return ["la ligne doit porter l'expression"];
  const b = cv.bornes.map(borne);
  // Le tableau est juste si sa racine annule ax + b et si ses signes sont ceux de ax + b.
  return conclure(q, lignesJustes({ lignes: cv.lignes }, b).length === 0);
}

function corrProduitQuotient(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_signes" || cv.lignes?.length !== 2) return ["il faut un tableau de signes à deux lignes-facteurs"];
  const b: number[] = cv.bornes.map(borne);
  const p = lignesJustes(cv, b);
  if (p.length) return p;
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  const F = "(x [+-] \\d+)";
  if ((m = t.match(new RegExp(`\\$\\(${F}\\)\\(${F}\\) ([<>]) 0\\$ sur \\$(.+)\\$\\.`)))) {
    const f1 = lireAff(m[1])!, f2 = lireAff(m[2])!;
    const x = pointDe(m[4]);
    if (x === null) return conclure(q, null);
    const v = (f1[0] * x + f1[1]) * (f2[0] * x + f2[1]);
    vrai = m[3] === ">" ? v > 0 : v < 0;
  } else if ((m = t.match(new RegExp(`\\$\\\\dfrac\\{${F}\\}\\{${F}\\} ([<>]) 0\\$ sur \\$(.+)\\$\\.`)))) {
    const f1 = lireAff(m[1])!, f2 = lireAff(m[2])!;
    const x = pointDe(m[4]);
    if (x === null) return conclure(q, null);
    const v = (f1[0] * x + f1[1]) / (f2[0] * x + f2[1]);
    vrai = m[3] === ">" ? v > 0 : v < 0;
  } else if ((m = t.match(new RegExp(`\\$\\\\dfrac\\{${F}\\}\\{${F}\\} = 0\\$ pour \\$x = ${N}\\$`)))) {
    const f1 = lireAff(m[1])!, f2 = lireAff(m[2])!;
    const x = nb(m[3]);
    vrai = f1[0] * x + f1[1] === 0 && f2[0] * x + f2[1] !== 0;
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_fct_sig_tpl_vf_courbe: corrCourbe,
  seconde_fct_sig_tpl_vf_premier_degre: corrPremierDegre,
  seconde_fct_sig_tpl_vf_produit: corrProduitQuotient,
  seconde_fct_sig_tpl_vf_quotient: corrProduitQuotient,
};
