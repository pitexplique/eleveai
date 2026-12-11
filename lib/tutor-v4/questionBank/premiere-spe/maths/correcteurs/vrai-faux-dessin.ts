// ⭐ 11/12/2026 — CORRECTEURS DES VRAI OU FAUX SUR LE DESSIN (Première spé),
// même cadre que terminale-spe/maths/correcteurs/vrai-faux-dessin.ts.
// Ils RELISENT le dessin (parabole, tangente, tableau, courbe, points, arbre,
// bâtons, vecteurs, droite, cercle trigonométrique) et la phrase, recalculent
// eux-mêmes si la phrase est vraie, vérifient les choix « faux|vrai » et que le
// dessin n'écrit pas la réponse. Rien ne vient du gabarit.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;
type Verdict = { p: string[]; vrai: boolean | null };

const lu = (s: string) => Number(String(s).trim().replace("{,}", ".").replace(",", "."));
const eg = (a: number, b: number) => Math.abs(a - b) < 1e-4;

/** Le cadre commun : un dessin, deux choix, l'attendu conforme à la vérité recalculée. */
function corr(lire: (q: Q, cv: any) => Verdict) {
  return (q: Q): string[] => {
    const cv = q.canvas as any;
    if (!cv) return ["il faut un dessin"];
    const p: string[] = [];
    const ch = (q.choices ?? []).map((c) => String(c).trim()).sort().join("|");
    if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
    if (!/^Vrai ou faux : /.test(q.text)) p.push("l'énoncé ne commence pas par « Vrai ou faux : »");
    const mots = q.text.replace(/\$[^$]*\$/g, " X ").split(/\s+/).filter(Boolean).length;
    if (mots > 16) p.push(`phrase trop longue (${mots} mots)`);
    if (/\d\.\d/.test(q.text.replace(/\$[^$]*\$/g, "")) || /\$[^$]*\d\.\d[^$]*\$/.test(q.text)) p.push("point décimal dans l'énoncé");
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

/* ───────── parabole et tangente ───────── */

const courbesDe = (cv: any, type: string) => (cv.courbes ?? []).filter((c: any) => c.type === type);
function parabolePoint(cv: any, avecTangente: boolean) {
  if (cv.kind !== "fonctionGraphique") throw new Error("pas de repère");
  const P = courbesDe(cv, "quadratique")[0];
  const T = courbesDe(cv, "affine")[0];
  const A = (cv.points ?? []).find((x: any) => x.label === "A");
  if (!P || !A) throw new Error("parabole ou A manquant");
  const p: string[] = [];
  const f = (x: number) => P.a * x * x + P.b * x + P.c;
  const fp = (x: number) => 2 * P.a * x + P.b;
  if (!eg(f(A.x), A.y)) p.push("A n'est pas sur la courbe");
  if (!Number.isInteger(A.x) || !Number.isInteger(A.y)) p.push("A illisible sur la grille");
  if (avecTangente) {
    if (!T) throw new Error("tangente manquante");
    if (!eg(T.a, fp(A.x)) || !eg(T.a * A.x + T.b, A.y)) p.push("la droite n'est pas la tangente en A");
    if (!Number.isInteger(T.a)) p.push("pente illisible sur la grille");
  } else if (T) p.push("la tangente est tracée : elle écrit la réponse");
  return { P, T, A, f, fp, p };
}
const cDerSigne = corr((q, cv) => {
  const { T, A, p } = parabolePoint(cv, true);
  const m = q.text.match(/\$f'\((-?\d+)\) ([<>]) 0\$/);
  if (!m) return { p, vrai: null };
  if (Number(m[1]) !== A.x) p.push("la phrase ne parle pas de l'abscisse de A");
  if (T.a === 0) p.push("tangente horizontale : ni > 0 ni < 0");
  return { p, vrai: (m[2] === ">") === T.a > 0 };
});
const cDerLire = corr((q, cv) => {
  const { T, A, p } = parabolePoint(cv, true);
  const m = q.text.match(/\$f'\((-?\d+)\) = (-?[\d{},]+)\$/);
  if (!m) return { p, vrai: null };
  if (Number(m[1]) !== A.x) p.push("la phrase ne parle pas de l'abscisse de A");
  return { p, vrai: eg(lu(m[2]), T.a) };
});
const cDerHoriz = corr((q, cv) => {
  const { A, fp, p } = parabolePoint(cv, false);
  if (!/la tangente en A est horizontale/.test(q.text)) return { p, vrai: null };
  return { p, vrai: eg(fp(A.x), 0) };
});
/** « y = mx + p » relu. */
function droiteLue(s: string): [number, number] | null {
  const t = s.trim();
  if (!t.includes("x")) return /^-?\d+$/.test(t) ? [0, Number(t)] : null;
  const m = t.match(/^(-?\d*)x(?: ([+-]) (\d+))?$/);
  if (!m) return null;
  const a = m[1] === "" ? 1 : m[1] === "-" ? -1 : Number(m[1]);
  return [a, m[2] ? (m[2] === "+" ? 1 : -1) * Number(m[3]) : 0];
}
const cDerEq = corr((q, cv) => {
  const { T, p } = parabolePoint(cv, true);
  const m = q.text.match(/pour équation \$y = (.+)\$\.$/);
  const d = m ? droiteLue(m[1]) : null;
  if (!d) return { p, vrai: null };
  return { p, vrai: eg(d[0], T.a) && eg(d[1], T.b) };
});

/* ───────── tableaux de variations, courbe ───────── */

function tabVar(cv: any, avecDerivee: boolean) {
  const p: string[] = [];
  if (cv.kind !== "tableau_variations") throw new Error("pas de tableau de variations");
  const b = cv.bornes.map(Number), v = cv.variations.valeurs.map(Number);
  if (v.length !== b.length) p.push("une valeur par borne attendue");
  if (avecDerivee !== !!cv.derivee) p.push(avecDerivee ? "la ligne de f'(x) manque" : "la ligne de f'(x) écrit la réponse");
  if (cv.derivee) cv.derivee.signes.forEach((s: string, i: number) => (s === "+") !== v[i + 1] > v[i] && p.push(`signe ${i} contraire à la flèche`));
  return { b, v, p };
}
function lireTabVar(q: Q, cv: any, avecDerivee: boolean): Verdict {
  const { b, v, p } = tabVar(cv, avecDerivee);
  const [x, y] = intervalle(q.text);
  const i = b.indexOf(x);
  if (i < 0 || b[i + 1] !== y) return { p: [...p, "l'intervalle n'est pas entre deux bornes voisines"], vrai: null };
  const dit = sensDit(q.text);
  return { p, vrai: dit === null ? null : dit === v[i + 1] > v[i] };
}
const cVarTableau = corr((q, cv) => lireTabVar(q, cv, true));
const cVarSigne = corr((q, cv) => lireTabVar(q, cv, false));
const cVarExtremum = corr((q, cv) => {
  const { b, v, p } = tabVar(cv, false);
  const m = q.text.match(/un (maximum|minimum) local en \$x = (-?\d+)\$/);
  if (!m) return { p, vrai: null };
  const j = b.indexOf(Number(m[2]));
  if (j <= 0 || j >= b.length - 1) return { p: [...p, "l'abscisse n'est pas une borne intérieure"], vrai: null };
  const max = v[j] > v[j - 1] && v[j] > v[j + 1];
  const min = v[j] < v[j - 1] && v[j] < v[j + 1];
  return { p, vrai: m[1] === "maximum" ? max : min };
});
const branches = (cv: any): { x: number; y: number }[][] => courbesDe(cv, "points").map((c: any) => c.points);
/** Sur [u ; v], les points de la courbe montent (1), descendent (-1) ou rien de net (0). */
function sensCourbe(pts: { x: number; y: number }[], u: number, v: number): number {
  const l = pts.filter((t) => t.x >= u - 1e-9 && t.x <= v + 1e-9);
  if (l.length < 10 || l[0].x > u + 0.1 || l.at(-1)!.x < v - 0.1) return 0;
  const monte = l.every((t, i) => i === 0 || t.y >= l[i - 1].y - 2e-3);
  const descend = l.every((t, i) => i === 0 || t.y <= l[i - 1].y + 2e-3);
  return monte && !descend ? 1 : descend && !monte ? -1 : 0;
}
const cVarCourbe = corr((q, cv) => {
  const [u, v] = intervalle(q.text);
  const s = sensCourbe(branches(cv)[0] ?? [], u, v);
  if (!s) return { p: ["la courbe n'a pas de sens net sur l'intervalle (ou sort du cadre)"], vrai: null };
  const dit = sensDit(q.text);
  return { p: [], vrai: dit === null ? null : dit === s > 0 };
});

/* ───────── second degré ───────── */

function paraboleSeule(cv: any) {
  if (cv.kind !== "fonctionGraphique") throw new Error("pas de repère");
  const P = courbesDe(cv, "quadratique")[0];
  if (!P || P.a === 0) throw new Error("pas de parabole");
  const p: string[] = [];
  if ((cv.points ?? []).length || courbesDe(cv, "affine").length) p.push("le dessin porte des points ou des droites en plus");
  const h = -P.b / (2 * P.a);
  const f = (x: number) => P.a * x * x + P.b * x + P.c;
  if (f(h) < cv.ymin || f(h) > cv.ymax || h < cv.xmin || h > cv.xmax) p.push("sommet hors du cadre");
  return { P, h, k: f(h), f, delta: P.b * P.b - 4 * P.a * P.c, p };
}
const cSdSigneA = corr((q, cv) => {
  const { P, p } = paraboleSeule(cv);
  const m = q.text.match(/avec \$a ([<>]) 0\$/);
  return { p, vrai: m ? (m[1] === ">") === P.a > 0 : null };
});
const cSdRacine = corr((q, cv) => {
  const { f, delta, P, p } = paraboleSeule(cv);
  if (delta <= 0) p.push("pas deux racines");
  const r1 = (-P.b - Math.sqrt(Math.max(delta, 0))) / (2 * P.a), r2 = (-P.b + Math.sqrt(Math.max(delta, 0))) / (2 * P.a);
  if (!eg(r1, Math.round(r1)) || !eg(r2, Math.round(r2))) p.push("racines illisibles sur la grille");
  const m = q.text.match(/\$(-?\d+)\$ est une racine de \$f\$/);
  return { p, vrai: m ? eg(f(Number(m[1])), 0) : null };
});
const cSdSommet = corr((q, cv) => {
  const { h, k, p } = paraboleSeule(cv);
  if (!eg(h, Math.round(h)) || !eg(k, Math.round(k))) p.push("sommet illisible sur la grille");
  const m = q.text.match(/sommet \$S\((-?\d+)\\,;\\,(-?\d+)\)\$/);
  return { p, vrai: m ? eg(Number(m[1]), h) && eg(Number(m[2]), k) : null };
});
const cSdDelta = corr((q, cv) => {
  const { delta, p } = paraboleSeule(cv);
  const m = q.text.match(/\\Delta ([<>=]) 0\$/);
  if (!m) return { p, vrai: null };
  const s = Math.abs(delta) < 1e-9 ? "=" : delta > 0 ? ">" : "<";
  if (s !== "=" && Math.abs(delta) < 0.5) p.push("Δ trop proche de 0 pour se lire");
  return { p, vrai: m[1] === s };
});

/* ───────── suites ───────── */

const termes = (cv: any): number[] => [...(cv.points ?? [])].sort((a: any, b: any) => a.x - b.x).map((t: any, i: number) => {
  if (t.x !== i) throw new Error("les rangs ne sont pas 0, 1, 2…");
  if (t.label) throw new Error("un point est étiqueté");
  return t.y;
});
const cSuiteVar = corr((q, cv) => {
  const u = termes(cv);
  const croit = u.every((x, i) => i === 0 || x > u[i - 1]);
  const decroit = u.every((x, i) => i === 0 || x < u[i - 1]);
  if (!croit && !decroit) return { p: ["suite non monotone sur le dessin"], vrai: null };
  const dit = sensDit(q.text);
  return { p: [], vrai: dit === null ? null : dit === croit };
});
const cSuiteTerme = corr((q, cv) => {
  const u = termes(cv);
  const m = q.text.match(/\$u_\{(\d+)\} = (-?\d+)\$/);
  if (!m) return { p: [], vrai: null };
  return { p: u.every(Number.isInteger) ? [] : ["termes non entiers"], vrai: eg(u[Number(m[1])], Number(m[2])) };
});
const cSuiteArith = corr((q, cv) => {
  const u = termes(cv);
  const arith = u.every((x, i) => i < 2 || eg(x - u[i - 1], u[1] - u[0]));
  return { p: [], vrai: /est arithmétique/.test(q.text) ? arith : null };
});
const cSuiteGeo = corr((q, cv) => {
  const u = termes(cv);
  const p: string[] = [];
  if (!u.every((x) => Number.isInteger(x) && x > 0)) p.push("termes illisibles");
  const r = u[1] / u[0];
  if (!u.every((x, i) => i === 0 || eg(x / u[i - 1], r))) p.push("suite non géométrique sur le dessin");
  const m = q.text.match(/géométrique de raison \$(-?[\d{},]+)\$/);
  return { p, vrai: m ? eg(lu(m[1]), r) : null };
});

/* ───────── arbres ───────── */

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
const cPcLire = corr((qq, cv) => {
  const { q, r, p } = arbreAB(cv);
  const m = qq.text.match(/\$P_(A|\{\\bar\{A\}\})\(B\) = ([\d{},]+)\$/);
  return { p, vrai: m ? eg(lu(m[2]), m[1] === "A" ? q : r) : null };
});
const cPcInter = corr((qq, cv) => {
  const { a, q, p } = arbreAB(cv);
  const m = qq.text.match(/\$P\(A \\cap B\) = ([\d{},]+)\$/);
  return { p, vrai: m ? eg(lu(m[1]), a * q) : null };
});
const cPcTotales = corr((qq, cv) => {
  const { a, q, r, p } = arbreAB(cv);
  const m = qq.text.match(/\$P\(B\) = ([\d{},]+)\$/);
  return { p, vrai: m ? eg(lu(m[1]), a * q + (1 - a) * r) : null };
});
const cPcBernoulli = corr((q, cv) => {
  if (cv.kind !== "arbre_proba") return { p: ["pas d'arbre"], vrai: null };
  const [S, E] = cv.racineEnfants;
  const p: string[] = [];
  const pS = lu(S.proba), pE = lu(E.proba);
  if (S.label !== "S" || !eg(pS + pE, 1)) p.push("premier niveau mal formé");
  for (const n of [S, E]) {
    const [a, b] = n.enfants ?? [];
    if (!a || !b || a.label !== "S" || !eg(lu(a.proba), pS) || !eg(lu(b.proba), pE)) p.push("épreuves non identiques");
  }
  if (!/X = nombre de S/.test(cv.titre ?? "")) p.push("X n'est pas défini sur le dessin");
  const m = q.text.match(/P\(X = (\d)\) = ([\d{},]+)\$/);
  if (!m) return { p, vrai: null };
  const k = Number(m[1]);
  const juste = k === 2 ? pS * pS : k === 0 ? pE * pE : 2 * pS * pE;
  return { p, vrai: eg(lu(m[2]), juste) };
});

/* ───────── diagrammes en bâtons ───────── */

function loiLue(cv: any) {
  if (cv.kind !== "stat_graph") throw new Error("pas de diagramme");
  const l: number[] = cv.data.map((d: any, k: number) => {
    if (d.label !== String(k)) throw new Error("étiquettes ≠ 0, 1, 2…");
    return d.value;
  });
  const p = eg(l.reduce((x, y) => x + y, 0), 1) ? [] : ["la somme des probabilités n'est pas 1"];
  return { l, p };
}
const cVaMode = corr((q, cv) => {
  const { l, p } = loiLue(cv);
  if (cv.display?.showValues) p.push("le diagramme écrit les valeurs");
  const tri = [...l].sort((x, y) => y - x);
  if (tri[0] - tri[1] < 0.05) p.push("deux bâtons presque aussi hauts");
  const m = q.text.match(/la plus probable est \$(\d+)\$/);
  return { p, vrai: m ? Number(m[1]) === l.indexOf(tri[0]) : null };
});
const cVaCumul = corr((q, cv) => {
  const { l, p } = loiLue(cv);
  const m = q.text.match(/P\(X \\leqslant (\d+)\) = ([\d{},]+)\$/);
  if (!m) return { p, vrai: null };
  return { p, vrai: eg(lu(m[2]), l.slice(0, Number(m[1]) + 1).reduce((x, y) => x + y, 0)) };
});
const cVaSup = corr((q, cv) => {
  const { l, p } = loiLue(cv);
  const m = q.text.match(/P\(X (\\geqslant|>) (\d+)\) = ([\d{},]+)\$/);
  if (!m) return { p, vrai: null };
  const k = Number(m[2]);
  const s = l.filter((_, i) => (m[1] === ">" ? i > k : i >= k)).reduce((x, y) => x + y, 0);
  return { p, vrai: eg(lu(m[3]), s) };
});
const cVaEsp = corr((q, cv) => {
  const { l, p } = loiLue(cv);
  const m = q.text.match(/\$E\(X\) = ([\d{},]+)\$/);
  if (!m) return { p, vrai: null };
  return { p, vrai: eg(lu(m[1]), l.reduce((s, x, k) => s + k * x, 0)) };
});

/* ───────── vecteurs, droite ───────── */

function vecteurLu(cv: any, nom: string): [number, number] {
  const c = courbesDe(cv, "points").find((x: any) => x.id === nom);
  if (!c || c.points.length !== 2 || c.points[0].x !== 0 || c.points[0].y !== 0) throw new Error(`vecteur ${nom} manquant`);
  const { x, y } = c.points[1];
  if (!Number.isInteger(x) || !Number.isInteger(y) || (x === 0 && y === 0)) throw new Error(`vecteur ${nom} illisible`);
  if (Math.abs(x) > cv.xmax || Math.abs(y) > cv.ymax) throw new Error(`vecteur ${nom} hors du cadre`);
  return [x, y];
}
const cPsNorme = corr((q, cv) => {
  const [x, y] = vecteurLu(cv, "u");
  const m = q.text.match(/\\\|\\vec\{u\}\\\| = (\d+)\$/);
  return { p: [], vrai: m ? eg(Number(m[1]), Math.hypot(x, y)) : null };
});
const cPsOrtho = corr((q, cv) => {
  const [a, b] = vecteurLu(cv, "u"), [c, d] = vecteurLu(cv, "v");
  return { p: [], vrai: /sont orthogonaux/.test(q.text) ? a * c + b * d === 0 : null };
});
const cPsCoord = corr((q, cv) => {
  const [a, b] = vecteurLu(cv, "u"), [c, d] = vecteurLu(cv, "v");
  const m = q.text.match(/\\cdot \\vec\{v\} = (-?\d+)\$/);
  return { p: [], vrai: m ? Number(m[1]) === a * c + b * d : null };
});
function droiteD(cv: any) {
  const d = courbesDe(cv, "affine").find((x: any) => x.id === "d");
  if (!d) throw new Error("droite d manquante");
  const p = Number.isInteger(d.b) && Number.isInteger(2 * d.a) ? [] : ["droite illisible sur la grille"];
  return { m: d.a as number, p };
}
const vecPhrase = (t: string) => t.match(/\\vec\{u\}\\,\((-?\d+)\\,;\\,(-?\d+)\)\$ (dirige|est normal)/);
const cGrDir = corr((q, cv) => {
  const { m, p } = droiteD(cv);
  const v = vecPhrase(q.text);
  if (!v || v[3] !== "dirige") return { p, vrai: null };
  const x = Number(v[1]), y = Number(v[2]);
  return { p, vrai: (x !== 0 || y !== 0) && eg(y, m * x) };
});
const cGrNorm = corr((q, cv) => {
  const { m, p } = droiteD(cv);
  const v = vecPhrase(q.text);
  if (!v || v[3] !== "est normal") return { p, vrai: null };
  const x = Number(v[1]), y = Number(v[2]);
  return { p, vrai: (x !== 0 || y !== 0) && eg(x + m * y, 0) };
});

/* ───────── cercle trigonométrique ───────── */

function angleLu(s: string): number | null {
  const t = s.trim();
  if (t === "0") return 0;
  let m = t.match(/^(-)?\\dfrac\{(\d*)\\pi\}\{(\d+)\}$/);
  if (m) return ((m[1] ? -1 : 1) * Number(m[2] || 1) * Math.PI) / Number(m[3]);
  m = t.match(/^(-)?(\d*)\\pi$/);
  if (m) return (m[1] ? -1 : 1) * Number(m[2] || 1) * Math.PI;
  return null;
}
function valeurLue(s: string): number | null {
  const t = s.trim();
  let m = t.match(/^(-)?\\dfrac\{(1|\\sqrt\{2\}|\\sqrt\{3\})\}\{2\}$/);
  if (m) return (m[1] ? -1 : 1) * (m[2] === "1" ? 0.5 : m[2] === "\\sqrt{2}" ? Math.SQRT2 / 2 : Math.sqrt(3) / 2);
  m = t.match(/^(-)?(0|1)$/);
  if (m) return (m[1] ? -1 : 1) * Number(m[2]);
  return null;
}
const memeAngle = (a: number, b: number) => {
  const d = (((a - b) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  return d < 1e-6 || 2 * Math.PI - d < 1e-6;
};
function pointM(cv: any) {
  if (cv.kind !== "cercle_trigo") throw new Error("pas de cercle trigonométrique");
  const M = (cv.points ?? []).find((x: any) => x.label === "M");
  if (!M || (cv.points ?? []).length !== 1) throw new Error("un seul point M attendu");
  const p = M.projections ? ["les projections écrivent cos et sin"] : [];
  return { t: (M.angle.n * Math.PI) / M.angle.d, p };
}
const cTrigVal = corr((q, cv) => {
  const { t, p } = pointM(cv);
  if (!cv.valeursAxes) p.push("axes non gradués : valeur illisible");
  const m = q.text.match(/^Vrai ou faux : \$\\(cos|sin)\\left\((.+?)\\right\) = (.+)\$\.$/);
  if (!m) return { p, vrai: null };
  const a = angleLu(m[2]), v = valeurLue(m[3]);
  if (a === null || v === null) return { p, vrai: null };
  if (!memeAngle(a, t)) p.push("l'angle de la phrase n'est pas celui de M");
  return { p, vrai: eg(v, m[1] === "cos" ? Math.cos(t) : Math.sin(t)) };
});
const cTrigSigne = corr((q, cv) => {
  const { t, p } = pointM(cv);
  const m = q.text.match(/\$\\(cos|sin)\\left\((.+?)\\right\) ([<>]) 0\$/);
  if (!m) return { p, vrai: null };
  const a = angleLu(m[2]);
  if (a === null) return { p, vrai: null };
  if (!memeAngle(a, t)) p.push("l'angle de la phrase n'est pas celui de M");
  const v = m[1] === "cos" ? Math.cos(t) : Math.sin(t);
  if (Math.abs(v) < 1e-6) p.push("valeur nulle : ni > 0 ni < 0");
  return { p, vrai: (m[3] === ">") === v > 0 };
});
const cTrigPoint = corr((q, cv) => {
  const { t, p } = pointM(cv);
  if (cv.reperes !== "quarts" && cv.reperes !== "aucun") p.push("les repères du cercle écrivent la réponse");
  const m = q.text.match(/point image de \$(.+)\$\.$/);
  const a = m ? angleLu(m[1]) : null;
  return { p, vrai: a === null ? null : memeAngle(a, t) };
});

/* ───────── exponentielle ───────── */

function brancheExp(cv: any) {
  const b = branches(cv);
  if (b.length !== 1 || b[0].length < 20) throw new Error("une courbe attendue");
  return b[0];
}
const cExpSigne = corr((q, cv) => {
  const l = brancheExp(cv);
  const pos = l.every((t) => t.y > 0), neg = l.every((t) => t.y < 0);
  if (!pos && !neg) return { p: ["la courbe coupe l'axe"], vrai: null };
  const m = q.text.match(/\$g\(x\) ([<>]) 0\$ pour tout réel/);
  return { p: [], vrai: m ? (m[1] === ">") === pos : null };
});
const cExpSens = corr((q, cv) => {
  const l = brancheExp(cv);
  const p: string[] = [];
  const z = l.find((t) => Math.abs(t.x) < 1e-6);
  if (!z || !eg(Math.round(z.y * 1000) / 1000, 1)) p.push("la courbe ne passe pas par (0 ; 1)");
  const s = sensCourbe(l, l[0].x, l.at(-1)!.x);
  if (!s) return { p: [...p, "sens pas net"], vrai: null };
  const m = q.text.match(/avec \$k ([<>]) 0\$/);
  return { p, vrai: m ? (m[1] === ">") === s > 0 : null };
});
const cExpFormule = corr((q, cv) => {
  const l = brancheExp(cv);
  const m = q.text.match(/\\mapsto \\mathrm\{e\}\^\{(-?)x\}(?: ([+-]) (\d+))?\$\.$/);
  if (!m) return { p: [], vrai: null };
  const s = m[1] ? -1 : 1, c = m[2] ? (m[2] === "+" ? 1 : -1) * Number(m[3]) : 0;
  return { p: [], vrai: l.every((t) => Math.abs(Math.exp(s * t.x) + c - t.y) < 0.01) };
});

export const CORRECTEURS: CorrecteursMaths = {
  der_graphique_tpl_vf_signe: cDerSigne,
  der_tangente_tpl_vf_horizontale: cDerHoriz,
  der_graphique_tpl_vf_lire: cDerLire,
  der_tangente_tpl_vf_equation: cDerEq,
  var_signe_derivee_tpl_vf_tableau: cVarTableau,
  var_tableau_tpl_vf_signe: cVarSigne,
  var_extremum_tpl_vf_tableau: cVarExtremum,
  var_lecture_courbe_tpl_vf_courbe: cVarCourbe,
  sd_signe_tpl_vf_a: cSdSigneA,
  sd_racines_tpl_vf_courbe: cSdRacine,
  sd_canonique_tpl_vf_sommet: cSdSommet,
  sd_discriminant_tpl_vf_courbe: cSdDelta,
  suite_variation_tpl_vf_nuage: cSuiteVar,
  suite_termes_tpl_vf_nuage: cSuiteTerme,
  suite_arithmetique_tpl_vf_nuage: cSuiteArith,
  suite_geometrique_tpl_vf_nuage: cSuiteGeo,
  pc_arbre_tpl_vf_lire: cPcLire,
  pc_succession_tpl_vf_inter: cPcInter,
  pc_totales_tpl_vf_somme: cPcTotales,
  pc_bernoulli_repetition_tpl_vf_arbre: cPcBernoulli,
  va_loi_tpl_vf_mode: cVaMode,
  va_notation_tpl_vf_cumul: cVaCumul,
  va_notation_tpl_vf_superieur: cVaSup,
  va_esperance_tpl_vf_diagramme: cVaEsp,
  ps_norme_tpl_vf_grille: cPsNorme,
  ps_orthogonalite_tpl_vf_grille: cPsOrtho,
  ps_coordonnees_tpl_vf_grille: cPsCoord,
  gr_vecteur_directeur_tpl_vf_grille: cGrDir,
  gr_vecteur_normal_tpl_vf_grille: cGrNorm,
  trig_cercle_tpl_vf_signe: cTrigSigne,
  trig_cos_sin_tpl_vf_cos: cTrigVal,
  trig_cos_sin_tpl_vf_sin: cTrigVal,
  trig_enroulement_tpl_vf_point: cTrigPoint,
  exp_signe_tpl_vf_courbe: cExpSigne,
  exp_courbe_tpl_vf_sens: cExpSens,
  exp_courbe_tpl_vf_formule: cExpFormule,
};
