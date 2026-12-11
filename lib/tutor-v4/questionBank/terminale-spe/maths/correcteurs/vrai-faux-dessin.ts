// ⭐ 11/12/2026 — CORRECTEURS DES VRAI OU FAUX SUR LE DESSIN (Terminale spé).
// Ils RELISENT le dessin (tableau, courbe, points, droites, arbre, cube) et la
// phrase, recalculent eux-mêmes si la phrase est vraie, vérifient les choix
// « faux|vrai » et que le dessin n'écrit pas la réponse. Rien ne vient du gabarit.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;
type Verdict = { p: string[]; vrai: boolean | null };

export const lu = (s: string) => Number(String(s).trim().replace("{,}", ".").replace(",", "."));
export const eg = (a: number, b: number) => Math.abs(a - b) < 1e-4;

/** Le cadre commun : un dessin, deux choix, l'attendu conforme à la vérité recalculée. */
export function corr(lire: (q: Q, cv: any) => Verdict) {
  return (q: Q): string[] => {
    const cv = q.canvas as any;
    if (!cv) return ["il faut un dessin"];
    const p: string[] = [];
    const ch = (q.choices ?? []).map((c) => String(c).trim()).sort().join("|");
    if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
    if (!/^Vrai ou faux : /.test(q.text)) p.push("l'énoncé ne commence pas par « Vrai ou faux : »");
    const mots = q.text.replace(/\$[^$]*\$/g, " X ").split(/\s+/).filter(Boolean).length;
    if (mots > 16) p.push(`phrase trop longue (${mots} mots)`);
    let v: Verdict;
    try {
      v = lire(q, cv);
    } catch (e) {
      return [...p, `lecture impossible : ${(e as Error).message}`];
    }
    p.push(...v.p);
    if (v.vrai === null) return [...p, `phrase non lue : ${q.text}`];
    if (q.expected[0] !== (v.vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${v.vrai ? "vraie" : "fausse"}`);
    return p;
  };
}

/** L'intervalle « [a ; b] » de la phrase. */
function intervalle(t: string): [number, number] {
  const m = t.match(/\[(-?\d+)\\,;\\,(-?\d+)\]/);
  if (!m) throw new Error("pas d'intervalle");
  return [Number(m[1]), Number(m[2])];
}
/** Le sens dit par la phrase : true = croissant / positif. */
function sensDit(t: string): boolean | null {
  if (/décroissante|\\leqslant 0/.test(t)) return false;
  if (/croissante|\\geqslant 0/.test(t)) return true;
  return null;
}

/* ───────── tableaux ───────── */

function lireTabVar(q: Q, cv: any, avecDerivee: boolean): Verdict {
  const p: string[] = [];
  if (cv.kind !== "tableau_variations") return { p: ["pas de tableau de variations"], vrai: null };
  const b = cv.bornes.map(Number), v = cv.variations.valeurs.map(Number);
  if (v.length !== b.length) p.push("une valeur par borne attendue");
  if (avecDerivee !== !!cv.derivee) p.push(avecDerivee ? "la ligne de f'(x) manque" : "la ligne de f'(x) écrit la réponse");
  if (cv.derivee) cv.derivee.signes.forEach((s: string, i: number) => (s === "+") !== v[i + 1] > v[i] && p.push(`signe ${i} contraire à la flèche`));
  const [x, y] = intervalle(q.text);
  const i = b.indexOf(x);
  if (i < 0 || b[i + 1] !== y) return { p: [...p, "l'intervalle n'est pas entre deux bornes voisines"], vrai: null };
  const dit = sensDit(q.text);
  return { p, vrai: dit === null ? null : dit === v[i + 1] > v[i] };
}
function lireTabSignes(q: Q, cv: any): Verdict {
  if (cv.kind !== "tableau_signes" || cv.lignes?.[0]?.label !== "f''(x)") return { p: ["pas de tableau de signes de f''"], vrai: null };
  const b = cv.bornes.map(Number), s = cv.lignes[0].signes;
  const m = q.text.match(/d'abscisse \$(-?\d+)\$/);
  if (m) {
    const j = b.indexOf(Number(m[1]));
    if (j <= 0 || j >= b.length - 1) return { p: ["l'abscisse n'est pas une borne intérieure"], vrai: null };
    const p = cv.lignes[0].marques?.[j - 1] === "0" ? [] : ["f'' doit s'annuler en cette borne"];
    return { p, vrai: s[j - 1] !== s[j] };
  }
  const [x, y] = intervalle(q.text);
  const i = b.indexOf(x);
  if (i < 0 || b[i + 1] !== y) return { p: ["intervalle hors du tableau"], vrai: null };
  const dit = /concave/.test(q.text) ? false : /convexe/.test(q.text) ? true : null;
  return { p: [], vrai: dit === null ? null : dit === (s[i] === "+") };
}

/* ───────── courbes ───────── */

const branches = (cv: any): { x: number; y: number }[][] => (cv.courbes ?? []).filter((c: any) => c.type === "points").map((c: any) => c.points);
const affines = (cv: any) => (cv.courbes ?? []).filter((c: any) => c.type === "affine");
/** Une parabole tracée, sa tangente en A : vérifie que c'en est bien une. */
function paraboleTangente(cv: any) {
  const P = (cv.courbes ?? []).find((c: any) => c.type === "quadratique");
  const T = affines(cv)[0];
  const A = (cv.points ?? []).find((x: any) => x.label === "A");
  if (!P || !T || !A) throw new Error("parabole, tangente ou A manquant");
  const p: string[] = [];
  const f = (x: number) => P.a * x * x + P.b * x + P.c;
  if (!eg(f(A.x), A.y)) p.push("A n'est pas sur la courbe");
  if (!eg(T.a, 2 * P.a * A.x + P.b) || !eg(T.a * A.x + T.b, A.y)) p.push("la droite n'est pas la tangente en A");
  if (!Number.isInteger(T.a) || !Number.isInteger(A.x) || !Number.isInteger(A.y)) p.push("pente ou A illisible sur la grille");
  return { P, T, A, p };
}
/** Sur [u ; v], les points de la courbe montent (1), descendent (-1) ou rien de net (0). */
function sensCourbe(pts: { x: number; y: number }[], u: number, v: number): number {
  const l = pts.filter((t) => t.x >= u - 1e-9 && t.x <= v + 1e-9);
  if (l.length < 10 || l[0].x > u + 0.1 || l.at(-1)!.x < v - 0.1) return 0;
  const monte = l.every((t, i) => i === 0 || t.y >= l[i - 1].y - 2e-3);
  const descend = l.every((t, i) => i === 0 || t.y <= l[i - 1].y + 2e-3);
  return monte && !descend ? 1 : descend && !monte ? -1 : 0;
}
/** Sur [u ; v] (bords écartés de 0,3), la courbe est convexe (1), concave (-1) ou rien de net (0). */
function courbure(pts: { x: number; y: number }[], u: number, v: number): number {
  const l = pts.filter((t) => t.x >= u - 1e-9 && t.x <= v + 1e-9);
  if (l.length < 20 || l[0].x > u + 0.1 || l.at(-1)!.x < v - 0.1) return 0;
  const s = 6;
  const d2: number[] = [];
  for (let i = s; i < l.length - s; i++) if (l[i].x > u + 0.3 && l[i].x < v - 0.3) d2.push(l[i + s].y - 2 * l[i].y + l[i - s].y);
  if (d2.every((d) => d > 1e-3)) return 1;
  if (d2.every((d) => d < -1e-3)) return -1;
  return 0;
}

export const cDerTableau = corr((q, cv) => lireTabVar(q, cv, true));
export const cDerSigne = corr((q, cv) => lireTabVar(q, cv, false));
export const cDerTangente = corr((q, cv) => {
  const { T, A, p } = paraboleTangente(cv);
  const m = q.text.match(/\$f'\((-?\d+)\) = (-?[\d{},]+)\$/);
  if (!m) return { p, vrai: null };
  if (Number(m[1]) !== A.x) p.push("la phrase ne parle pas de l'abscisse de A");
  return { p, vrai: eg(lu(m[2]), T.a) };
});
export const cDerCourbe = corr((q, cv) => {
  const [u, v] = intervalle(q.text);
  const s = sensCourbe(branches(cv)[0] ?? [], u, v);
  if (!s) return { p: ["la courbe n'a pas de sens net sur l'intervalle (ou sort du cadre)"], vrai: null };
  const dit = sensDit(q.text);
  return { p: [], vrai: dit === null ? null : dit === s > 0 };
});
const cConvSigne = corr((q, cv) => lireTabSignes(q, cv));
const cConvCourbe = corr((q, cv) => {
  const [u, v] = intervalle(q.text);
  const c = courbure(branches(cv)[0] ?? [], u, v);
  if (!c) return { p: ["courbure pas nette sur l'intervalle (ou hors cadre)"], vrai: null };
  const dit = /concave/.test(q.text) ? false : /convexe/.test(q.text) ? true : null;
  return { p: [], vrai: dit === null ? null : dit === c > 0 };
});
const cConvTangente = corr((q, cv) => {
  const { P, p } = paraboleTangente(cv);
  const dit = /au-dessus/.test(q.text) ? true : /en dessous/.test(q.text) ? false : null;
  return { p, vrai: dit === null ? null : dit === P.a > 0 };
});

/* ───────── limites de fonctions ───────── */

function asymptotes(cv: any) {
  const H = affines(cv).find((d: any) => d.a === 0);
  const V = (cv.misesEnEvidence ?? []).find((m: any) => m.verticale)?.verticale;
  const br = branches(cv);
  if (!H || !V || br.length !== 2) throw new Error("asymptotes ou branches manquantes");
  const p: string[] = [];
  const tous = br.flat();
  const gauche = tous.reduce((a, b) => (b.x < a.x ? b : a)), droite = tous.reduce((a, b) => (b.x > a.x ? b : a));
  if (Math.abs(gauche.y - H.b) > 1.2 || Math.abs(droite.y - H.b) > 1.2) p.push("la courbe ne s'approche pas de l'asymptote horizontale");
  return { L: H.b as number, d: V.x as number, tous, p };
}
const cLimInfini = corr((q, cv) => {
  const { L, p } = asymptotes(cv);
  const m = q.text.match(/x \\to [+-]\\infty\} f\(x\) = (-?\d+)\$/);
  return { p, vrai: m ? eg(Number(m[1]), L) : null };
});
const cLimAsymptote = corr((q, cv) => {
  const { L, d, p } = asymptotes(cv);
  const m = q.text.match(/\$(x|y) = (-?\d+)\$/);
  return { p, vrai: m ? eg(Number(m[2]), m[1] === "x" ? d : L) : null };
});
const cLimPoint = corr((q, cv) => {
  const { L, d, tous, p } = asymptotes(cv);
  const m = q.text.match(/x \\to (-?\d+)\^\{([+-])\}\} f\(x\) = ([+-])\\infty/);
  if (!m) return { p, vrai: null };
  if (Number(m[1]) !== d) p.push("la phrase ne parle pas de l'asymptote verticale");
  const cote = tous.filter((t) => (m[2] === "+" ? t.x > d : t.x < d));
  const pres = cote.reduce((a, b) => (Math.abs(b.x - d) < Math.abs(a.x - d) ? b : a));
  if (Math.abs(pres.y - L) < 3) p.push("la courbe ne file pas le long de la verticale");
  return { p, vrai: (m[3] === "+") === pres.y > L };
});

/* ───────── suites ───────── */

const termes = (cv: any): number[] => [...(cv.points ?? [])].sort((a: any, b: any) => a.x - b.x).map((t: any, i: number) => {
  if (t.x !== i) throw new Error("les rangs ne sont pas 0, 1, 2…");
  if (t.label) throw new Error("un point est étiqueté");
  return t.y;
});
export const cSuiteVar = corr((q, cv) => {
  const u = termes(cv);
  const croit = u.every((x, i) => i === 0 || x > u[i - 1]);
  const decroit = u.every((x, i) => i === 0 || x < u[i - 1]);
  if (!croit && !decroit) return { p: ["suite non monotone sur le dessin"], vrai: null };
  const dit = sensDit(q.text);
  return { p: [], vrai: dit === null ? null : dit === croit };
});
export const cSuiteTerme = corr((q, cv) => {
  const u = termes(cv);
  const m = q.text.match(/\$u_\{(\d+)\} = (-?\d+)\$/);
  if (!m) return { p: [], vrai: null };
  const n = Number(m[1]);
  return { p: u.every(Number.isInteger) ? [] : ["termes non entiers"], vrai: eg(u[n], Number(m[2])) };
});
export const cSuiteArith = corr((q, cv) => {
  const u = termes(cv);
  const arith = u.every((x, i) => i < 2 || eg(x - u[i - 1], u[1] - u[0]));
  return { p: [], vrai: /est arithmétique/.test(q.text) ? arith : null };
});
const cSuiteLim = corr((q, cv) => {
  const u = termes(cv);
  const H = affines(cv).find((d: any) => d.a === 0);
  const p: string[] = [];
  let L: number | null = null;
  if (H) {
    L = H.b;
    if (!(Math.abs(u.at(-1)! - H.b) < 0.2 && Math.abs(u.at(-1)! - H.b) < Math.abs(u[0] - H.b))) p.push("les points ne s'approchent pas de la droite");
  } else if (!u.every((x, i) => i < 2 || eg(x - u[i - 1], u[1] - u[0]))) p.push("suite divergente non arithmétique");
  const m = q.text.match(/converge vers \$(-?\d+)\$|tend vers \$([+-])\\infty\$/);
  if (!m) return { p, vrai: null };
  if (m[1] !== undefined) return { p, vrai: L !== null && eg(Number(m[1]), L) };
  return { p, vrai: L === null && (m[2] === "+") === u.at(-1)! > u[0] };
});

/* ───────── intégrale ───────── */

function aireDroite(cv: any) {
  const f = affines(cv)[0];
  const xs = (cv.misesEnEvidence ?? []).map((m: any) => m.verticale?.x).filter((x: any) => x !== undefined).sort((a: number, b: number) => a - b);
  if (!f || xs.length !== 2) throw new Error("droite ou verticales manquantes");
  const [a, b] = xs;
  const fa = f.a * a + f.b, fb = f.a * b + f.b;
  const p: string[] = [];
  if (!eg(fa, Math.round(fa)) || !eg(fb, Math.round(fb))) p.push("valeurs aux bornes illisibles sur la grille");
  if (fa * fb <= 0) p.push("f change de signe sur l'intervalle");
  return { a, b, fa, fb, I: ((b - a) * (fa + fb)) / 2, p };
}
const bornesInt = (t: string) => t.match(/\\int_\{(-?\d+)\}\^\{(-?\d+)\}/);
const cIntAire = corr((q, cv) => {
  const { a, b, I, p } = aireDroite(cv);
  const m = bornesInt(q.text), v = q.text.match(/\\mathrm\{d\}x = (-?[\d{},]+)\$/);
  if (!m || !v) return { p, vrai: null };
  if (Number(m[1]) !== a || Number(m[2]) !== b) p.push("bornes de la phrase ≠ verticales du dessin");
  return { p, vrai: eg(lu(v[1]), I) };
});
const cIntSigne = corr((q, cv) => {
  const { a, b, I, p } = aireDroite(cv);
  const m = bornesInt(q.text), v = q.text.match(/\\mathrm\{d\}x ([<>]) 0\$/);
  if (!m || !v) return { p, vrai: null };
  if (Number(m[1]) !== a || Number(m[2]) !== b) p.push("bornes de la phrase ≠ verticales du dessin");
  return { p, vrai: (v[1] === ">") === I > 0 };
});
const cIntMoyenne = corr((q, cv) => {
  const { a, b, I, p } = aireDroite(cv);
  const [u, w] = intervalle(q.text);
  const v = q.text.match(/est \$(-?[\d{},]+)\$/);
  if (!v) return { p, vrai: null };
  if (u !== a || w !== b) p.push("intervalle ≠ verticales du dessin");
  return { p, vrai: eg(lu(v[1]), I / (b - a)) };
});

/* ───────── loi binomiale ───────── */

const cBinMode = corr((q, cv) => {
  if (cv.kind !== "stat_graph") return { p: ["pas de diagramme"], vrai: null };
  const p = cv.display?.showValues ? ["le diagramme écrit les valeurs"] : [];
  const l: number[] = cv.data.map((d: any) => d.value);
  const tri = [...l].sort((x, y) => y - x);
  if (tri[0] - tri[1] < 0.03) p.push("deux bâtons presque aussi hauts");
  const m = q.text.match(/la plus probable est \$(\d+)\$/);
  return { p, vrai: m ? Number(m[1]) === l.indexOf(tri[0]) : null };
});
const cBinCumul = corr((q, cv) => {
  if (cv.kind !== "stat_graph") return { p: ["pas de diagramme"], vrai: null };
  const l: number[] = cv.data.map((d: any) => d.value);
  cv.data.forEach((d: any, k: number) => d.label !== String(k) && (() => { throw new Error("étiquettes ≠ 0, 1, 2…"); })());
  const m = q.text.match(/P\(X \\leqslant (\d+)\) = ([\d{},]+)\$/);
  if (!m) return { p: [], vrai: null };
  const s = l.slice(0, Number(m[1]) + 1).reduce((x, y) => x + y, 0);
  return { p: [], vrai: eg(lu(m[2]), s) };
});
export const cBinArbre = corr((q, cv) => {
  if (cv.kind !== "arbre_proba") return { p: ["pas d'arbre"], vrai: null };
  const [S, E] = cv.racineEnfants;
  const p: string[] = [];
  const pS = lu(S.proba), pE = lu(E.proba);
  if (S.label !== "S" || !eg(pS + pE, 1)) p.push("premier niveau mal formé");
  for (const n of [S, E]) {
    const [a, b] = n.enfants ?? [];
    if (!a || !b || a.label !== "S" || !eg(lu(a.proba), pS) || !eg(lu(b.proba), pE)) p.push("épreuves non identiques");
  }
  const m = q.text.match(/P\(X = (\d)\) = ([\d{},]+)\$/);
  if (!m) return { p, vrai: null };
  const k = Number(m[1]);
  const juste = k === 2 ? pS * pS : k === 0 ? pE * pE : 2 * pS * pE;
  return { p, vrai: eg(lu(m[2]), juste) };
});

/* ───────── probabilités conditionnelles ───────── */

function arbreAB(cv: any) {
  if (cv.kind !== "arbre_proba") throw new Error("pas d'arbre");
  const [A, nA] = cv.racineEnfants;
  const a = lu(A.proba);
  const q = lu(A.enfants.find((e: any) => e.label === "B").proba);
  const r = lu(nA.enfants.find((e: any) => e.label === "B").proba);
  const p: string[] = [];
  if (A.label !== "A" || !eg(a + lu(nA.proba), 1)) p.push("premier niveau mal formé");
  for (const n of [A, nA]) if (!eg(lu(n.enfants[0].proba) + lu(n.enfants[1].proba), 1)) p.push("branches de somme ≠ 1");
  return { a, q, r, p };
}
export const cPcLire = corr((qq, cv) => {
  const { q, r, p } = arbreAB(cv);
  const m = qq.text.match(/\$P_(A|\{\\bar\{A\}\})\(B\) = ([\d{},]+)\$/);
  return { p, vrai: m ? eg(lu(m[2]), m[1] === "A" ? q : r) : null };
});
export const cPcInter = corr((qq, cv) => {
  const { a, q, p } = arbreAB(cv);
  const m = qq.text.match(/\$P\(A \\cap B\) = ([\d{},]+)\$/);
  return { p, vrai: m ? eg(lu(m[1]), a * q) : null };
});
export const cPcTotales = corr((qq, cv) => {
  const { a, q, r, p } = arbreAB(cv);
  const m = qq.text.match(/\$P\(B\) = ([\d{},]+)\$/);
  return { p, vrai: m ? eg(lu(m[1]), a * q + (1 - a) * r) : null };
});

/* ───────── cube ───────── */

function sommets(cv: any): Record<string, number[]> {
  if (cv.kind !== "repere3d") throw new Error("pas de repère 3d");
  const o: Record<string, number[]> = {};
  for (const t of cv.points ?? []) if (t.label) o[t.label] = [t.x, t.y, t.z];
  if (Object.keys(o).length !== 8 || !o.A || o.A.some((c) => c !== 0)) throw new Error("cube ABCDEFGH incomplet ou A pas à l'origine");
  return o;
}
const vec = (o: Record<string, number[]>, P: string, Q2: string) => o[Q2].map((c, i) => c - o[P][i]);
const cEspCoord = corr((q, cv) => {
  const o = sommets(cv);
  const p = /AB, AD, AE/.test(cv.titre ?? "") ? [] : ["le repère n'est pas dit"];
  const m = q.text.match(/\$([A-H])\$ a pour coordonnées \$\((-?\d+) \\,;\\, (-?\d+) \\,;\\, (-?\d+)\)\$/);
  if (!m) return { p, vrai: null };
  return { p, vrai: o[m[1]].every((c, i) => c === Number(m[i + 2])) };
});
const cEspVect = corr((q, cv) => {
  const o = sommets(cv);
  const m = q.text.match(/\\overrightarrow\{([A-H])([A-H])\} = \\overrightarrow\{([A-H])([A-H])\}/);
  if (!m) return { p: [], vrai: null };
  const u = vec(o, m[1], m[2]), v = vec(o, m[3], m[4]);
  return { p: [], vrai: u.every((c, i) => c === v[i]) };
});
const cEspPar = corr((q, cv) => {
  const o = sommets(cv);
  const m = q.text.match(/\$\(([A-H])([A-H])\)\$ et \$\(([A-H])([A-H])\)\$ sont parallèles/);
  if (!m) return { p: [], vrai: null };
  const u = vec(o, m[1], m[2]), v = vec(o, m[3], m[4]);
  const col = u[1] * v[2] - u[2] * v[1] === 0 && u[2] * v[0] - u[0] * v[2] === 0 && u[0] * v[1] - u[1] * v[0] === 0;
  return { p: [], vrai: col };
});

export const CORRECTEURS: CorrecteursMaths = {
  derivation_variation_tpl_vf_tableau: cDerTableau,
  derivation_variation_tpl_vf_signe: cDerSigne,
  derivation_tangente_tpl_vf_lire: cDerTangente,
  derivation_variation_tpl_vf_courbe: cDerCourbe,
  convexite_derivee_seconde_tpl_vf_signe: cConvSigne,
  convexite_reconnaitre_tpl_vf_courbe: cConvCourbe,
  convexite_point_inflexion_tpl_vf_signe: cConvSigne,
  convexite_tangente_tpl_vf_position: cConvTangente,
  limite_fonction_infini_tpl_vf_graphe: cLimInfini,
  limite_fonction_asymptote_tpl_vf_graphe: cLimAsymptote,
  limite_fonction_point_tpl_vf_graphe: cLimPoint,
  suite_variation_tpl_vf_nuage: cSuiteVar,
  suite_calculer_termes_tpl_vf_nuage: cSuiteTerme,
  suite_reconnaitre_tpl_vf_nuage: cSuiteArith,
  limite_suite_interpreter_tpl_vf_nuage: cSuiteLim,
  integrale_aire_tpl_vf_grille: cIntAire,
  integrale_aire_tpl_vf_signe: cIntSigne,
  integrale_valeur_moyenne_tpl_vf_grille: cIntMoyenne,
  binomiale_reconnaitre_tpl_vf_diagramme: cBinMode,
  binomiale_schema_tpl_vf_arbre: cBinArbre,
  binomiale_calculer_tpl_vf_diagramme: cBinCumul,
  proba_conditionnelle_arbre_tpl_vf_lire: cPcLire,
  proba_conditionnelle_formule_tpl_vf_inter: cPcInter,
  proba_totales_tpl_vf_somme: cPcTotales,
  espace_repere_coordonnees_tpl_vf_cube: cEspCoord,
  espace_vecteurs_tpl_vf_cube: cEspVect,
  espace_position_relative_tpl_vf_cube: cEspPar,
};
