// =====================================================================
// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN, PREMIÈRE SPÉ (même système que la
// Terminale spé, terminale-spe/maths/vrai-faux-dessin.bank.ts).
// Frédéric : « trop de phrases ; il manque des questions courtes, style vrai ou
// faux, avec dessin » ; « il y a des élèves faibles » ; puis « adapte le même
// système de la terminale jusqu'au CP ». Une phrase courte, ★1-★2, la réponse se
// LIT sur le dessin (parabole et tangente, tableau de variations, nuage de
// points, arbre, diagramme en bâtons, vecteurs sur la grille, cercle
// trigonométrique, courbe d'exponentielle). Le dessin n'écrit jamais la réponse.
// Moitié vrai, moitié faux ; les pièges sont les erreurs classiques.
// Rangés en tête de la banque (index.ts) : après le filtre par notion, ils sont
// en tête de chaque notion. Correcteurs : correcteurs/vrai-faux-dessin.ts.
// =====================================================================
import type { CanvasFigure, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { entre, un, melange, nL, fr } from "../../lycee-commun";
import { branche, figure, ORANGE, BLEU } from "../../terminale-spe/maths/courbes-commun";

type Q = TutorGeneratedQuestionV4;
const r6 = (x: number) => Math.round(x * 1e6) / 1e6;
const ROUGE = "#dc2626";

function vf(text: string, vrai: boolean, explanation: string, canvas: CanvasFigure | unknown): Q {
  return {
    text,
    format: "qcm",
    choices: melange(["vrai", "faux"]),
    expected: [vrai ? "vrai" : "faux"],
    comparator: "mcq_exact",
    explanation,
    canvas: canvas as CanvasFigure,
  };
}
/** La valeur dite : la juste si vrai, sinon un piège DIFFÉRENT de la juste. */
function dite(vrai: boolean, juste: number, pieges: number[]): number {
  if (vrai) return juste;
  const l = [...new Set(pieges.map(r6))].filter((x) => Math.abs(x - juste) > 1e-9 && Number.isFinite(x));
  return l.length ? un(l) : r6(juste + 1);
}
/** Parmi des candidats, un dont la vérité (recalculée) est celle voulue. */
function choisir<T>(vrai: boolean, candidats: T[], estVrai: (c: T) => boolean): T | null {
  const l = candidats.filter((c) => estVrai(c) === vrai);
  return l.length ? un(l) : null;
}
const gab =
  (notionId: string) =>
  (id: string, microId: string, difficulty: number, hint: string, generate: () => Q): TutorBankItemV4 =>
    ({ kind: "template", id, niveau: "premiere-spe", matiere: "maths", notionId, microId, difficulty, theme: "neutral", hint, tags: [notionId, "vrai_faux", "canvas", "template"], generate }) as TutorBankItemV4;
const inter = (a: number, b: number) => `$[${a}\\,;\\,${b}]$`;
const coord = (a: number, b: number) => `(${a}\\,;\\,${b})`;
/** « y = mx + p » écrit proprement. */
function eqDroite(m: number, p: number): string {
  const mx = m === 0 ? "" : m === 1 ? "x" : m === -1 ? "-x" : `${m}x`;
  if (!mx) return `y = ${p}`;
  return p === 0 ? `y = ${mx}` : `y = ${mx} ${p > 0 ? "+" : "-"} ${Math.abs(p)}`;
}

/* ───────────────────────── DÉRIVATION (tangente sur une parabole) ───────────────────────── */

/** Une parabole $y = px^2 + qx + c$ et un point A à coordonnées entières, pente entière (tangente tracée ou non). */
function parabolePoint(o: { tangente: boolean; penteNonNulle?: boolean; sommet?: boolean }) {
  for (;;) {
    const p = un([-1, -0.5, 0.5, 1]);
    const h = entre(-2, 2);
    const k = entre(-3, 3);
    const a = o.sommet ? h : entre(-3, 3);
    if (o.sommet === false && a === h) continue;
    const fa = p * (a - h) ** 2 + k;
    const m = 2 * p * (a - h);
    if (!Number.isInteger(fa) || !Number.isInteger(m) || Math.abs(m) > 3 || Math.abs(fa) > 4) continue;
    if (o.penteNonNulle && m === 0) continue;
    const q = -2 * p * h;
    const c = p * h * h + k;
    const canvas = {
      ...figure({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, points: [{ x: a, y: fa, label: "A" }] }),
      courbes: [
        { id: "f", type: "quadratique" as const, a: p, b: q, c },
        ...(o.tangente ? [{ id: "tangente", type: "affine" as const, a: m, b: fa - m * a, couleur: ORANGE }] : []),
      ],
    };
    return { p, h, a, fa, m, canvas };
  }
}
function genVfDerSigne(): Q {
  const { a, m, canvas } = parabolePoint({ tangente: true, penteNonNulle: true });
  const vrai = Math.random() < 0.5;
  const pos = m > 0;
  const ditPos = vrai ? pos : !pos;
  return vf(
    `Vrai ou faux : $f'(${a}) ${ditPos ? ">" : "<"} 0$.`,
    vrai,
    `$f'(${a})$ est la pente de la tangente (orange) en A. Elle ${pos ? "monte" : "descend"} de gauche à droite : $f'(${a}) ${pos ? ">" : "<"} 0$.`,
    canvas,
  );
}
function genVfDerLire(): Q {
  const { a, fa, m, canvas } = parabolePoint({ tangente: true });
  const vrai = Math.random() < 0.5;
  const d = dite(vrai, m, [-m, fa, m === 0 ? 1 : 0, 2 * m]);
  return vf(
    `Vrai ou faux : $f'(${a}) = ${nL(d)}$.`,
    vrai,
    `$f'(${a})$ est le coefficient directeur de la tangente (orange) en A. Sur la grille, quand $x$ avance de 1, la tangente ${m > 0 ? `monte de ${m}` : m < 0 ? `descend de ${-m}` : "reste à la même hauteur"} : $f'(${a}) = ${nL(m)}$. (L'ordonnée de A, ${nL(fa)}, est $f(${a})$, pas $f'(${a})$.)`,
    canvas,
  );
}
function genVfDerHorizontale(): Q {
  const vrai = Math.random() < 0.5;
  const { a, m, canvas } = parabolePoint({ tangente: false, sommet: vrai });
  return vf(
    `Vrai ou faux : la tangente en A est horizontale.`,
    vrai,
    vrai
      ? `A est le sommet de la parabole : la tangente y est horizontale, $f'(${a}) = 0$.`
      : `A n'est pas le sommet : la courbe ${m > 0 ? "monte" : "descend"} en A, la tangente n'est pas horizontale ($f'(${a}) = ${m} \\neq 0$).`,
    canvas,
  );
}
function genVfDerEquation(): Q {
  const { a, fa, m, canvas } = parabolePoint({ tangente: true });
  const p = fa - m * a;
  const vrai = Math.random() < 0.5;
  const pieges: [number, number][] = [[m, fa], [-m, fa + m * a], [fa, p], [m, p + m], [m, -p]];
  const [dm, dp] = vrai ? [m, p] : (choisir(false, pieges, ([x, y]) => x === m && y === p) ?? [m, p + 1]);
  return vf(
    `Vrai ou faux : la tangente en A a pour équation $${eqDroite(dm, dp)}$.`,
    vrai,
    `La tangente en A a pour équation $y = f'(${a})(x - ${a < 0 ? `(${a})` : a}) + f(${a})$. On lit $f(${a}) = ${fa}$ (ordonnée de A) et $f'(${a}) = ${m}$ (pente de la droite orange) : $${eqDroite(m, p)}$. Elle coupe l'axe des ordonnées en ${p}.`,
    canvas,
  );
}
const gDer = gab("derivation_tangente");
export const vfDerivation1s: TutorBankItemV4[] = [
  gDer("der_graphique_tpl_vf_signe", "der_graphique", 1, "La tangente monte : f'(a) > 0. Elle descend : f'(a) < 0.", genVfDerSigne),
  gDer("der_tangente_tpl_vf_horizontale", "der_tangente", 1, "Au sommet de la parabole, la tangente est horizontale.", genVfDerHorizontale),
  gDer("der_graphique_tpl_vf_lire", "der_graphique", 2, "f'(a) est la pente de la tangente en A : de combien elle monte quand x avance de 1.", genVfDerLire),
  gDer("der_tangente_tpl_vf_equation", "der_tangente", 2, "y = f'(a)(x − a) + f(a) : f(a) est l'ordonnée de A, f'(a) la pente.", genVfDerEquation),
];

/* ───────────────────────── VARIATIONS ───────────────────────── */

/** Un tableau de variations à 3 intervalles : bornes entières, flèches alternées. */
function tableauVar(avecDerivee: boolean) {
  const bornes = [entre(-6, -3)];
  for (let i = 0; i < 3; i++) bornes.push(bornes[i] + entre(2, 3));
  const s0: "+" | "-" = un(["+", "-"] as const);
  const signes = [s0, s0 === "+" ? "-" : "+", s0] as ("+" | "-")[];
  const v = [entre(-3, 3)];
  for (const s of signes) v.push(v.at(-1)! + (s === "+" ? 1 : -1) * entre(2, 5));
  const canvas = {
    kind: "tableau_variations",
    bornes: bornes.map(String),
    ...(avecDerivee ? { derivee: { label: "f'(x)", signes, marques: ["0", "0"] } } : {}),
    variations: { label: "f", valeurs: v.map(String) },
  };
  return { bornes, signes, v, canvas };
}
function genVfVarTableau(): Q {
  const { bornes, signes, canvas } = tableauVar(true);
  const i = entre(0, 2);
  const vrai = Math.random() < 0.5;
  const croit = signes[i] === "+";
  const ditCroit = vrai ? croit : !croit;
  return vf(
    `Vrai ou faux : $f$ est ${ditCroit ? "croissante" : "décroissante"} sur ${inter(bornes[i], bornes[i + 1])}.`,
    vrai,
    `Sur ${inter(bornes[i], bornes[i + 1])}, la ligne de $f'(x)$ porte « ${signes[i]} » : $f'(x) ${croit ? "\\geqslant" : "\\leqslant"} 0$, donc $f$ est ${croit ? "croissante" : "décroissante"} (la flèche ${croit ? "monte" : "descend"}).`,
    canvas,
  );
}
function genVfVarSigne(): Q {
  const { bornes, signes, canvas } = tableauVar(false);
  const i = entre(0, 2);
  const vrai = Math.random() < 0.5;
  const pos = signes[i] === "+";
  const ditPos = vrai ? pos : !pos;
  return vf(
    `Vrai ou faux : $f'(x) ${ditPos ? "\\geqslant" : "\\leqslant"} 0$ sur ${inter(bornes[i], bornes[i + 1])}.`,
    vrai,
    `Sur ${inter(bornes[i], bornes[i + 1])}, la flèche ${pos ? "monte" : "descend"} : $f$ est ${pos ? "croissante" : "décroissante"}, donc $f'(x) ${pos ? "\\geqslant" : "\\leqslant"} 0$.`,
    canvas,
  );
}
function genVfVarExtremum(): Q {
  const { bornes, signes, v, canvas } = tableauVar(false);
  const j = entre(1, 2);
  const max = signes[j - 1] === "+";
  const vrai = Math.random() < 0.5;
  const ditMax = vrai ? max : !max;
  return vf(
    `Vrai ou faux : $f$ admet un ${ditMax ? "maximum" : "minimum"} local en $x = ${bornes[j]}$.`,
    vrai,
    `En $x = ${bornes[j]}$, la flèche ${max ? "monte puis descend" : "descend puis remonte"} : $f$ y admet un ${max ? "maximum" : "minimum"} local, égal à ${v[j]}.`,
    canvas,
  );
}
/** Une cubique de dérivée $k(x - p)(x - q)$ : décroissante entre p et q si k > 0. */
function genVfVarCourbe(): Q {
  const p = entre(-3, 0);
  const q = p + un([2, 3]);
  const sens = un([1, -1]);
  const g = (x: number) => x ** 3 / 3 - ((p + q) * x * x) / 2 + p * q * x;
  const k = (sens * 3) / Math.abs(g(q) - g(p));
  const c = (-k * (g(p) + g(q))) / 2;
  const f = (x: number) => k * g(x) + c;
  const xmin = p - 1, xmax = q + 1;
  const canvas = figure({ xmin, xmax, ymin: -5, ymax: 5, branches: [branche(f, xmin, xmax, -5, 5, 120)] });
  const [u, w] = un([[p, q], [q, q + 1], [p - 1, p]] as const);
  const neg = (u === p && w === q) === k > 0;
  const vrai = Math.random() < 0.5;
  const ditNeg = vrai ? neg : !neg;
  return vf(
    `Vrai ou faux : $f'(x) ${ditNeg ? "\\leqslant" : "\\geqslant"} 0$ sur ${inter(u, w)}.`,
    vrai,
    `Sur ${inter(u, w)}, la courbe ${neg ? "descend" : "monte"} : $f$ est ${neg ? "décroissante" : "croissante"}, donc $f'(x) ${neg ? "\\leqslant" : "\\geqslant"} 0$.`,
    canvas,
  );
}
const gVar = gab("variations_fonctions");
export const vfVariations1s: TutorBankItemV4[] = [
  gVar("var_signe_derivee_tpl_vf_tableau", "var_signe_derivee", 1, "Le signe de f'(x) donne le sens de la flèche.", genVfVarTableau),
  gVar("var_tableau_tpl_vf_signe", "var_tableau", 1, "Flèche qui monte : f'(x) ≥ 0. Flèche qui descend : f'(x) ≤ 0.", genVfVarSigne),
  gVar("var_extremum_tpl_vf_tableau", "var_extremum", 2, "Maximum local : la flèche monte puis descend.", genVfVarExtremum),
  gVar("var_lecture_courbe_tpl_vf_courbe", "var_lecture_courbe", 2, "La courbe monte : f'(x) ≥ 0. Elle descend : f'(x) ≤ 0.", genVfVarCourbe),
];

/* ───────────────────────── SECOND DEGRÉ (la parabole) ───────────────────────── */

/** $f(x) = a(x - h)^2 + k$ tracée, sans rien écrire dessus. */
function parabole(a: number, h: number, k: number) {
  return {
    ...figure({ xmin: -5, xmax: 5, ymin: -5, ymax: 5 }),
    courbes: [{ id: "f", type: "quadratique" as const, a, b: -2 * a * h, c: a * h * h + k }],
  };
}
function genVfSdSigneA(): Q {
  const a = un([-2, -1, -0.5, 0.5, 1, 2]);
  const h = entre(-2, 2);
  const k = a > 0 ? entre(-4, 1) : entre(-1, 4);
  const vrai = Math.random() < 0.5;
  const ditPos = vrai ? a > 0 : a < 0;
  return vf(
    `Vrai ou faux : ici, $f(x) = ax^2 + bx + c$ avec $a ${ditPos ? ">" : "<"} 0$.`,
    vrai,
    `La parabole est tournée vers le ${a > 0 ? "haut (ses branches montent)" : "bas (ses branches descendent)"} : $a ${a > 0 ? ">" : "<"} 0$.`,
    parabole(a, h, k),
  );
}
function genVfSdRacine(): Q {
  for (;;) {
    const a = un([-1, -0.5, 0.5, 1]);
    const x1 = entre(-4, 3);
    const x2 = x1 + entre(1, 4);
    const h = (x1 + x2) / 2;
    const k = -a * ((x2 - x1) / 2) ** 2;
    if (Math.abs(k) > 4.5) continue;
    const c = a * x1 * x2;
    const vrai = Math.random() < 0.5;
    const r = vrai ? un([x1, x2]) : choisir(false, [-x1, -x2, c, h, x1 - 1, x2 + 1].filter(Number.isInteger), (t) => t === x1 || t === x2);
    if (r === null) continue;
    return vf(
      `Vrai ou faux : $${r}$ est une racine de $f$.`,
      vrai,
      `Les racines de $f$ sont les abscisses des points où la parabole coupe l'axe des abscisses : $${x1}$ et $${x2}$.${!vrai && r === c ? ` ($${c}$ est l'ordonnée où elle coupe l'axe des ordonnées : c'est $f(0)$.)` : ""}`,
      parabole(a, h, k),
    );
  }
}
function genVfSdSommet(): Q {
  const a = un([-1, -0.5, 0.5, 1]);
  const h = un([-3, -2, -1, 1, 2, 3]);
  let k = entre(-4, 4);
  while (k === 0 || Math.abs(k) === Math.abs(h)) k = entre(-4, 4);
  const vrai = Math.random() < 0.5;
  const pieges: [number, number][] = [[-h, k], [k, h], [h, -k], [-h, -k]];
  const [dh, dk] = vrai ? [h, k] : choisir(false, pieges, ([x, y]) => x === h && y === k)!;
  return vf(
    `Vrai ou faux : la parabole a pour sommet $S${coord(dh, dk)}$.`,
    vrai,
    `Le sommet est le point le plus ${a > 0 ? "bas" : "haut"} de la parabole : on lit $S${coord(h, k)}$ (abscisse d'abord, ordonnée ensuite). Forme canonique : $f(x) = ${nL(a)}(x ${h > 0 ? "-" : "+"} ${Math.abs(h)})^2 ${k > 0 ? "+" : "-"} ${Math.abs(k)}$.`,
    parabole(a, h, k),
  );
}
function genVfSdDiscriminant(): Q {
  const a = un([-1, -0.5, 0.5, 1]);
  const h = entre(-2, 2);
  const nb = un([0, 1, 2]);
  const k = nb === 1 ? 0 : (nb === 2 ? -1 : 1) * Math.sign(a) * un([1, 2, 3]);
  const signe = nb === 2 ? ">" : nb === 1 ? "=" : "<";
  const vrai = Math.random() < 0.5;
  const dit = vrai ? signe : un([">", "=", "<"].filter((s) => s !== signe));
  return vf(
    `Vrai ou faux : pour $f$, on a $\\Delta ${dit} 0$.`,
    vrai,
    `La parabole coupe l'axe des abscisses en ${nb === 0 ? "aucun point" : nb === 1 ? "un seul point (elle le touche)" : "deux points"} : $f$ a ${nb === 0 ? "zéro racine" : nb === 1 ? "une racine double" : "deux racines"}, donc $\\Delta ${signe} 0$.`,
    parabole(a, h, k),
  );
}
const gSd = gab("second_degre");
export const vfSecondDegre1s: TutorBankItemV4[] = [
  gSd("sd_signe_tpl_vf_a", "sd_signe", 1, "Branches vers le haut : a > 0. Vers le bas : a < 0.", genVfSdSigneA),
  gSd("sd_racines_tpl_vf_courbe", "sd_racines", 1, "Les racines : là où la parabole coupe l'axe des abscisses.", genVfSdRacine),
  gSd("sd_canonique_tpl_vf_sommet", "sd_canonique", 2, "Le sommet : le point le plus bas (ou le plus haut). Abscisse, puis ordonnée.", genVfSdSommet),
  gSd("sd_discriminant_tpl_vf_courbe", "sd_discriminant", 2, "Deux points sur l'axe : Δ > 0 ; un seul : Δ = 0 ; aucun : Δ < 0.", genVfSdDiscriminant),
];

/* ───────────────────────── SUITES (nuages de points) ───────────────────────── */

function nuage(u: number[]): CanvasFigure {
  return figure({
    xmin: 0, xmax: u.length - 1 + 0.5,
    ymin: Math.min(...u) - 1, ymax: Math.max(...u) + 1,
    points: u.map((y, n) => ({ x: n, y: r6(y) })),
  });
}
function genVfSuiteVariation(): Q {
  const croit = Math.random() < 0.5;
  const u0 = croit ? entre(-2, 1) : entre(3, 6);
  const u: number[] = [u0];
  for (let n = 1; n < 7; n++) u.push(r6(u[n - 1] + (croit ? 1 : -1) * un([0.5, 1, 1.5])));
  const vrai = Math.random() < 0.5;
  const ditCroit = vrai ? croit : !croit;
  return vf(
    `Vrai ou faux : la suite $(u_n)$ est ${ditCroit ? "croissante" : "décroissante"}.`,
    vrai,
    `Chaque point est ${croit ? "plus haut" : "plus bas"} que le précédent : $u_{n+1} ${croit ? ">" : "<"} u_n$, la suite est ${croit ? "croissante" : "décroissante"}.`,
    nuage(u),
  );
}
function genVfSuiteTerme(): Q {
  const u = [entre(0, 6)];
  for (let n = 1; n < 7; n++) {
    let v = u[n - 1];
    while (v === u[n - 1]) v = entre(0, 6);
    u.push(v);
  }
  const n = entre(1, 5);
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, u[n], [u[n - 1], u[n + 1], n]);
  return vf(
    `Vrai ou faux : $u_{${n}} = ${v}$.`,
    vrai,
    `$u_{${n}}$ est la hauteur du point d'abscisse ${n} (on compte à partir de $u_0$, abscisse 0) : $u_{${n}} = ${u[n]}$.`,
    nuage(u),
  );
}
function genVfSuiteArith(): Q {
  const vrai = Math.random() < 0.5;
  const u0 = entre(-1, 2);
  const r = un([0.5, 1, -0.5]);
  const a = un([0.2, -0.2, 0.25]);
  const u = Array.from({ length: 7 }, (_, n) => r6(vrai ? u0 + r * n : u0 + a * n * n));
  return vf(
    `Vrai ou faux : la suite $(u_n)$ est arithmétique.`,
    vrai,
    vrai
      ? `Les points sont alignés : on ajoute toujours ${fr(r)}, la suite est arithmétique de raison ${fr(r)}.`
      : `Les points ne sont pas alignés : l'écart entre deux termes change, la suite n'est pas arithmétique.`,
    nuage(u),
  );
}
function genVfSuiteGeo(): Q {
  const [u0, q, nb] = un([[1, 2, 5], [16, 0.5, 5], [2, 2, 4], [8, 0.5, 4], [1, 3, 3]] as const);
  const u = Array.from({ length: nb }, (_, n) => r6(u0 * q ** n));
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, q, [1 / q, u[1] - u[0], q + 1]);
  return vf(
    `Vrai ou faux : $(u_n)$ est géométrique de raison $${nL(v)}$.`,
    vrai,
    `On lit ${u.map((x, n) => `$u_{${n}} = ${nL(x)}$`).join(", ")} : on passe d'un terme au suivant en MULTIPLIANT par ${fr(q)}. La raison est $${nL(q)}$ (pas l'écart $u_1 - u_0$).`,
    nuage(u),
  );
}
const gSuite = gab("suites");
export const vfSuites1s: TutorBankItemV4[] = [
  gSuite("suite_variation_tpl_vf_nuage", "suite_variation", 1, "Les points montent ou descendent ?", genVfSuiteVariation),
  gSuite("suite_termes_tpl_vf_nuage", "suite_termes", 1, "u₀ est le point d'abscisse 0 ; u₃ celui d'abscisse 3.", genVfSuiteTerme),
  gSuite("suite_arithmetique_tpl_vf_nuage", "suite_arithmetique", 2, "Arithmétique : les points sont alignés.", genVfSuiteArith),
  gSuite("suite_geometrique_tpl_vf_nuage", "suite_geometrique", 2, "Géométrique : on multiplie toujours par le même nombre.", genVfSuiteGeo),
];

/* ───────────────────────── PROBABILITÉS CONDITIONNELLES (arbres) ───────────────────────── */

const v1 = (x: number) => nL(x).replace("{,}", ",");
function arbreAB() {
  const a = entre(1, 9) / 10, q = entre(1, 9) / 10, r = entre(1, 9) / 10;
  return {
    a, q, r,
    canvas: {
      kind: "arbre_proba",
      racineEnfants: [
        { label: "A", proba: v1(a), enfants: [{ label: "B", proba: v1(q) }, { label: "B̄", proba: v1(r6(1 - q)) }] },
        { label: "Ā", proba: v1(r6(1 - a)), enfants: [{ label: "B", proba: v1(r) }, { label: "B̄", proba: v1(r6(1 - r)) }] },
      ],
    },
  };
}
function genVfPcLire(): Q {
  const { a, q, r, canvas } = arbreAB();
  const surA = Math.random() < 0.5;
  const juste = surA ? q : r;
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, juste, [surA ? r : q, a, r6(1 - juste)]);
  const nom = surA ? "P_A(B)" : "P_{\\bar{A}}(B)";
  return vf(
    `Vrai ou faux : $${nom} = ${nL(v)}$.`,
    vrai,
    `$${nom}$ se lit sur la branche qui va de ${surA ? "A" : "Ā"} à B (deuxième niveau) : $${nom} = ${nL(juste)}$.`,
    canvas,
  );
}
function genVfPcInter(): Q {
  const { a, q, r, canvas } = arbreAB();
  const juste = r6(a * q);
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, juste, [q, r6(a + q), r6(a * (1 - q)), r6((1 - a) * r)]);
  return vf(
    `Vrai ou faux : $P(A \\cap B) = ${nL(v)}$.`,
    vrai,
    `On suit le chemin A puis B et on MULTIPLIE : $${nL(a)} \\times ${nL(q)} = ${nL(juste)}$.`,
    canvas,
  );
}
function genVfPcTotales(): Q {
  const { a, q, r, canvas } = arbreAB();
  const juste = r6(a * q + (1 - a) * r);
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, juste, [r6(q + r), r6(a * q), r6((q + r) / 2)]);
  return vf(
    `Vrai ou faux : $P(B) = ${nL(v)}$.`,
    vrai,
    `Deux chemins mènent à B : $${nL(a)} \\times ${nL(q)} + ${nL(r6(1 - a))} \\times ${nL(r)} = ${nL(juste)}$ (probabilités totales).`,
    canvas,
  );
}
function genVfPcBernoulli(): Q {
  const p = un([0.1, 0.2, 0.3, 0.4, 0.6, 0.7]);
  const q = r6(1 - p);
  const k = entre(0, 2);
  const juste = r6(k === 2 ? p * p : k === 0 ? q * q : 2 * p * q);
  const vrai = Math.random() < 0.5;
  const pieges = k === 2 ? [2 * p, p] : k === 0 ? [2 * q, q, p * p] : [p * q, p + q];
  const v = dite(vrai, juste, pieges);
  const S = { label: "S", proba: v1(p) };
  const E = { label: "S̄", proba: v1(q) };
  return vf(
    `Vrai ou faux : $P(X = ${k}) = ${nL(v)}$.`,
    vrai,
    `$X$ compte les succès S sur deux épreuves. ${k === 2 ? `Un seul chemin S-S : $${nL(p)}^2 = ${nL(juste)}$.` : k === 0 ? `Un seul chemin S̄-S̄ : $${nL(q)}^2 = ${nL(juste)}$.` : `Deux chemins (S-S̄ et S̄-S) : $2 \\times ${nL(p)} \\times ${nL(q)} = ${nL(juste)}$.`}`,
    { kind: "arbre_proba", titre: "X = nombre de S", racineEnfants: [{ ...S, enfants: [{ ...S }, { ...E }] }, { ...E, enfants: [{ ...S }, { ...E }] }] },
  );
}
const gPc = gab("probabilites_conditionnelles");
export const vfProbaCond1s: TutorBankItemV4[] = [
  gPc("pc_arbre_tpl_vf_lire", "pc_arbre", 1, "P_A(B) est sur la branche de A vers B.", genVfPcLire),
  gPc("pc_succession_tpl_vf_inter", "pc_succession", 1, "Le long d'un chemin, on multiplie.", genVfPcInter),
  gPc("pc_totales_tpl_vf_somme", "pc_totales", 2, "Additionne les chemins qui mènent à B.", genVfPcTotales),
  gPc("pc_bernoulli_repetition_tpl_vf_arbre", "pc_bernoulli_repetition", 2, "Multiplie le long d'un chemin, additionne les chemins.", genVfPcBernoulli),
];

/* ───────────────────────── VARIABLES ALÉATOIRES (diagramme en bâtons) ───────────────────────── */

/** Une loi sur 0…n en dixièmes, tous non nuls, un seul maximum. */
function loi(): number[] {
  for (;;) {
    const n = entre(3, 4);
    const d = Array.from({ length: n + 1 }, () => 1);
    for (let i = 0; i < 10 - (n + 1); i++) d[entre(0, n)]++;
    const max = Math.max(...d);
    if (d.filter((x) => x === max).length === 1) return d.map((x) => x / 10);
  }
}
function batons(probas: number[], valeurs: boolean): CanvasFigure {
  return {
    kind: "stat_graph",
    graphType: "batons",
    data: probas.map((v, k) => ({ label: String(k), value: v })),
    display: { showValues: valeurs, showLabels: true, showAxis: !valeurs, axeY: "P(X = k)" },
  } as CanvasFigure;
}
const somme = (l: number[]) => r6(l.reduce((x, y) => x + y, 0));
function genVfVaMode(): Q {
  const l = loi();
  const mode = l.indexOf(Math.max(...l));
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, mode, [mode - 1, mode + 1, l.length - 1 - mode].filter((x) => x >= 0 && x < l.length));
  return vf(
    `Vrai ou faux : la valeur de $X$ la plus probable est $${v}$.`,
    vrai,
    `Sur le diagramme de la loi de $X$, le bâton le plus haut est en $k = ${mode}$ : $X = ${mode}$ est la valeur la plus probable.`,
    batons(l, false),
  );
}
function genVfVaCumul(): Q {
  const l = loi();
  const k = entre(1, l.length - 2);
  const s = somme(l.slice(0, k + 1));
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, s, [l[k], somme(l.slice(0, k)), r6(1 - s)]);
  return vf(
    `Vrai ou faux : $P(X \\leqslant ${k}) = ${nL(v)}$.`,
    vrai,
    `$P(X \\leqslant ${k})$ additionne les bâtons de 0 à ${k}, ${k} compris : $${l.slice(0, k + 1).map(nL).join(" + ")} = ${nL(s)}$.`,
    batons(l, true),
  );
}
function genVfVaSuperieur(): Q {
  const l = loi();
  const k = entre(1, l.length - 2);
  const large = Math.random() < 0.5;
  const s = somme(l.slice(large ? k : k + 1));
  const autre = somme(l.slice(large ? k + 1 : k));
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, s, [autre, l[k], r6(1 - s)]);
  return vf(
    `Vrai ou faux : $P(X ${large ? "\\geqslant" : ">"} ${k}) = ${nL(v)}$.`,
    vrai,
    `$P(X ${large ? "\\geqslant" : ">"} ${k})$ additionne les bâtons ${large ? `de ${k}` : `après ${k} (${k} NON compris)`} jusqu'à ${l.length - 1} : $${nL(s)}$.`,
    batons(l, true),
  );
}
function genVfVaEsperance(): Q {
  const l = loi();
  const E = somme(l.map((p, k) => p * k));
  const mode = l.indexOf(Math.max(...l));
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, E, [(l.length - 1) / 2, mode, somme(l), r6(E + 0.5)]);
  return vf(
    `Vrai ou faux : $E(X) = ${nL(v)}$.`,
    vrai,
    `$E(X) = ${l.map((p, k) => `${k} \\times ${nL(p)}`).join(" + ")} = ${nL(E)}$ : chaque valeur est pondérée par sa probabilité.`,
    batons(l, true),
  );
}
const gVa = gab("variables_aleatoires");
export const vfVariablesAleatoires1s: TutorBankItemV4[] = [
  gVa("va_loi_tpl_vf_mode", "va_loi", 1, "La valeur la plus probable : le bâton le plus haut.", genVfVaMode),
  gVa("va_notation_tpl_vf_cumul", "va_notation", 1, "P(X ≤ k) : on additionne les bâtons de 0 à k.", genVfVaCumul),
  gVa("va_notation_tpl_vf_superieur", "va_notation", 2, "« ≥ k » compte k ; « > k » ne le compte pas.", genVfVaSuperieur),
  gVa("va_esperance_tpl_vf_diagramme", "va_esperance", 2, "E(X) : la somme des valeurs × probabilités.", genVfVaEsperance),
];

/* ───────────────────────── PRODUIT SCALAIRE (vecteurs sur la grille) ───────────────────────── */

/** Des vecteurs issus de l'origine, représentés par leurs extrémités. */
function vecteurs(l: { nom: string; x: number; y: number; couleur: string }[]): CanvasFigure {
  return {
    kind: "fonctionGraphique",
    size: { width: 300, height: 300 },
    xmin: -6, xmax: 6, ymin: -6, ymax: 6,
    grille: true,
    courbes: l.map((v) => ({ id: v.nom, type: "points", couleur: v.couleur, points: [{ x: 0, y: 0 }, { x: v.x, y: v.y }] })),
    points: l.map((v) => ({ x: v.x, y: v.y, label: v.nom, couleur: v.couleur })),
  } as CanvasFigure;
}
const nonNul = () => {
  for (;;) {
    const x = entre(-4, 4), y = entre(-4, 4);
    if (x !== 0 || y !== 0) return [x, y];
  }
};
const vu = "\\vec{u}", vv = "\\vec{v}";
const par = (x: number) => (x < 0 ? `(${x})` : `${x}`);
function genVfPsCoord(): Q {
  const [a, b] = nonNul(), [c, d] = nonNul();
  const s = a * c + b * d;
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, s, [a * c - b * d, a * d + b * c, a * b + c * d, a + b + c + d]);
  return vf(
    `Vrai ou faux : $${vu} \\cdot ${vv} = ${v}$.`,
    vrai,
    `On lit $${vu}${coord(a, b)}$ et $${vv}${coord(c, d)}$ sur la grille. $${vu} \\cdot ${vv} = xx' + yy' = ${par(a)} \\times ${par(c)} + ${par(b)} \\times ${par(d)} = ${s}$.`,
    vecteurs([{ nom: "u", x: a, y: b, couleur: BLEU }, { nom: "v", x: c, y: d, couleur: ROUGE }]),
  );
}
function genVfPsOrtho(): Q {
  for (;;) {
    const [a, b] = nonNul();
    const k = un([1, -1, 2, -2]);
    const vrai = Math.random() < 0.5;
    const candidats: [number, number][] = [[-k * b, k * a], [k * b, k * a], [-k * b + 1, k * a], [k * a, k * b], [-k * b, k * a + 1]];
    const w = choisir(vrai, candidats, ([c, d]) => a * c + b * d === 0);
    if (!w) continue;
    const [c, d] = w;
    if ((c === 0 && d === 0) || Math.abs(c) > 5 || Math.abs(d) > 5) continue;
    return vf(
      `Vrai ou faux : $${vu}$ et $${vv}$ sont orthogonaux.`,
      vrai,
      `$${vu}${coord(a, b)}$, $${vv}${coord(c, d)}$ : $${vu} \\cdot ${vv} = ${par(a * c)} + ${par(b * d)} =${a * c + b * d}$. ${vrai ? "Le produit scalaire est nul : ils sont orthogonaux." : "Il n'est pas nul : ils ne sont pas orthogonaux."}`,
      vecteurs([{ nom: "u", x: a, y: b, couleur: BLEU }, { nom: "v", x: c, y: d, couleur: ROUGE }]),
    );
  }
}
function genVfPsNorme(): Q {
  const [x0, y0] = un([[3, 4], [4, 3], [0, 5], [5, 0], [0, 3], [4, 0]] as const);
  const x = x0 * un([1, -1]), y = y0 * un([1, -1]);
  const n = Math.hypot(x, y);
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, n, [Math.abs(x) + Math.abs(y), x * x + y * y, Math.max(Math.abs(x), Math.abs(y)) + 1]);
  return vf(
    `Vrai ou faux : $\\|${vu}\\| = ${v}$.`,
    vrai,
    `On lit $${vu}${coord(x, y)}$. $\\|${vu}\\| = \\sqrt{x^2 + y^2} = \\sqrt{${x * x} + ${y * y}} = ${n}$ (on n'oublie pas la racine).`,
    vecteurs([{ nom: "u", x, y, couleur: BLEU }]),
  );
}
const gPs = gab("produit_scalaire");
export const vfProduitScalaire1s: TutorBankItemV4[] = [
  gPs("ps_norme_tpl_vf_grille", "ps_norme", 1, "‖u‖ = √(x² + y²) : lis les coordonnées sur la grille.", genVfPsNorme),
  gPs("ps_orthogonalite_tpl_vf_grille", "ps_orthogonalite", 1, "Orthogonaux : xx' + yy' = 0.", genVfPsOrtho),
  gPs("ps_coordonnees_tpl_vf_grille", "ps_coordonnees", 2, "u · v = xx' + yy'.", genVfPsCoord),
];

/* ───────────────────────── GÉOMÉTRIE REPÉRÉE (droite sur la grille) ───────────────────────── */

function droiteGrille() {
  const m = un([-2, -1, -0.5, 0.5, 1, 2]);
  const p = entre(-2, 2);
  const [dx, dy] = Number.isInteger(m) ? [1, m] : [2, 2 * m];
  return { m, p, dx, dy, canvas: figure({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, droites: [{ a: m, b: p, couleur: BLEU, id: "d" }] }) };
}
const vec = (x: number, y: number) => `\\vec{u}\\,${coord(x, y)}`;
function genVfGrDirecteur(): Q {
  const { m, p, dx, dy, canvas } = droiteGrille();
  const k = un([1, -1, 2]);
  const vrai = Math.random() < 0.5;
  const cand: [number, number][] = [[k * dx, k * dy], [dy, dx], [-dy, dx], [dx, -dy], [1, p]];
  const [x, y] = choisir(vrai, cand, ([a, b]) => (a !== 0 || b !== 0) && a * dy === b * dx) ?? [dx, dy];
  return vf(
    `Vrai ou faux : $${vec(x, y)}$ dirige la droite $d$.`,
    vrai,
    `Sur la grille, quand $x$ avance de ${dx}, la droite ${dy > 0 ? `monte de ${dy}` : `descend de ${-dy}`} : $(${dx}\\,;\\,${dy})$ dirige $d$ (pente ${fr(m)}). $${vec(x, y)}$ ${vrai ? "lui est colinéaire : il dirige $d$." : "ne lui est pas colinéaire."}`,
    canvas,
  );
}
function genVfGrNormal(): Q {
  const { m, dx, dy, canvas } = droiteGrille();
  const k = un([1, -1, 2]);
  const vrai = Math.random() < 0.5;
  const cand: [number, number][] = [[-k * dy, k * dx], [dx, dy], [dy, dx], [k * dy, k * dx]];
  const [x, y] = choisir(vrai, cand, ([a, b]) => (a !== 0 || b !== 0) && a * dx + b * dy === 0) ?? [-dy, dx];
  return vf(
    `Vrai ou faux : $${vec(x, y)}$ est normal à la droite $d$.`,
    vrai,
    `Un vecteur directeur de $d$, lu sur la grille : $(${dx}\\,;\\,${dy})$ (pente ${fr(m)}). Produit scalaire avec $\\vec{u}$ : $${x * dx + y * dy}$${vrai ? ", nul : $\\vec{u}$ est normal à $d$." : ", non nul : $\\vec{u}$ n'est pas normal à $d$."}`,
    canvas,
  );
}
const gGr = gab("geometrie_reperee");
export const vfGeometrieReperee1s: TutorBankItemV4[] = [
  gGr("gr_vecteur_directeur_tpl_vf_grille", "gr_vecteur_directeur", 1, "Directeur : de combien la droite monte quand x avance.", genVfGrDirecteur),
  gGr("gr_vecteur_normal_tpl_vf_grille", "gr_vecteur_normal", 2, "Normal : produit scalaire nul avec un vecteur directeur.", genVfGrNormal),
];

/* ───────────────────────── TRIGONOMÉTRIE (cercle trigonométrique) ───────────────────────── */

/** Les angles remarquables de ]−π ; π], en fraction n/d de π. */
const ANGLES: [number, number][] = (() => {
  const l: [number, number][] = [];
  for (let k = -11; k <= 12; k++) {
    if (k === 0 || (k % 2 !== 0 && k % 3 !== 0)) continue;
    const g = (function pg(a: number, b: number): number { return b ? pg(b, a % b) : Math.abs(a); })(k, 12);
    l.push([k / g, 12 / g]);
  }
  return l;
})();
function angL(n: number, d: number): string {
  if (n === 0) return "0";
  const s = n < 0 ? "-" : "";
  const a = Math.abs(n);
  if (d === 1) return `${s}${a === 1 ? "" : a}\\pi`;
  return `${s}\\dfrac{${a === 1 ? "" : a}\\pi}{${d}}`;
}
/** Une valeur remarquable (0, ±1/2, ±√2/2, ±√3/2, ±1) en LaTeX. */
function exactL(x: number): string {
  const s = x < -1e-9 ? "-" : "";
  const a = Math.abs(x);
  const t = [[0, "0"], [0.5, "\\dfrac{1}{2}"], [Math.SQRT2 / 2, "\\dfrac{\\sqrt{2}}{2}"], [Math.sqrt(3) / 2, "\\dfrac{\\sqrt{3}}{2}"], [1, "1"]] as const;
  const e = t.find(([v]) => Math.abs(v - a) < 1e-6);
  if (!e) throw new Error(`valeur non remarquable ${x}`);
  return a < 1e-9 ? "0" : `${s}${e[1]}`;
}
const autreRacine = (x: number) => {
  // 1/2 ↔ √3/2, garde le signe : l'erreur classique d'échange.
  const a = Math.abs(x), s = x < 0 ? -1 : 1;
  if (Math.abs(a - 0.5) < 1e-6) return (s * Math.sqrt(3)) / 2;
  if (Math.abs(a - Math.sqrt(3) / 2) < 1e-6) return s * 0.5;
  return -x;
};
function cercle(n: number, d: number, reperes: "tous" | "quarts", valeursAxes: boolean) {
  return { kind: "cercle_trigo", reperes, valeursAxes, axesCouleur: true, points: [{ angle: { n, d }, label: "M" }] } as CanvasFigure;
}
function genVfTrigCosSin(fn: "cos" | "sin"): Q {
  const [n, d] = un(ANGLES.filter(([, dd]) => dd !== 1 && dd !== 2));
  const t = (n * Math.PI) / d;
  const c = Math.cos(t), s = Math.sin(t);
  const juste = fn === "cos" ? c : s;
  const vrai = Math.random() < 0.5;
  // r6 des deux côtés : √2/2 arrondi doit rester égal à lui-même.
  const v = dite(vrai, r6(juste), [fn === "cos" ? s : c, -juste, autreRacine(juste)]);
  const nom = fn === "cos" ? "\\cos" : "\\sin";
  return vf(
    `Vrai ou faux : $${nom}\\left(${angL(n, d)}\\right) = ${exactL(v)}$.`,
    vrai,
    `M est le point image de $${angL(n, d)}$. Son ${fn === "cos" ? "abscisse (sur l'axe rouge)" : "ordonnée (sur l'axe vert)"} est $${nom}\\left(${angL(n, d)}\\right) = ${exactL(juste)}$ : ${fn === "cos" ? (c > 0 ? "M est à droite" : "M est à gauche") : s > 0 ? "M est en haut" : "M est en bas"}, et on lit la graduation.`,
    cercle(n, d, "tous", true),
  );
}
const reduit = (n: number, d: number): [number, number] => {
  // ramène nπ/d dans ]−π ; π]
  let k = n;
  while (k > d) k -= 2 * d;
  while (k <= -d) k += 2 * d;
  return [k, d];
};
function genVfTrigPoint(): Q {
  const [n, d] = un(ANGLES.filter(([, dd]) => dd >= 3));
  const vrai = Math.random() < 0.5;
  const cand = ([[-n, d], [d - n, d], [n + d, d], [n - d, d]] as [number, number][]).map(([a, b]) => reduit(a, b)).filter(([a]) => a !== n);
  const [dn, dd] = vrai ? [n, d] : un(cand);
  return vf(
    `Vrai ou faux : M est le point image de $${angL(dn, dd)}$.`,
    vrai,
    `On part de I et on parcourt un arc de $${angL(Math.abs(n), d)}$ dans le sens ${n > 0 ? "direct (contraire des aiguilles d'une montre)" : "indirect (celui des aiguilles d'une montre)"} : M est le point image de $${angL(n, d)}$.${vrai ? "" : " (Attention au signe, et à ne pas confondre avec le symétrique.)"}`,
    cercle(n, d, "quarts", false),
  );
}
function genVfTrigSigne(): Q {
  const [n, d] = un(ANGLES.filter(([nn, dd]) => nn % dd !== 0 && (2 * nn) % dd !== 0));
  const fn = un(["cos", "sin"] as const);
  const t = (n * Math.PI) / d;
  const pos = (fn === "cos" ? Math.cos(t) : Math.sin(t)) > 0;
  const vrai = Math.random() < 0.5;
  const ditPos = vrai ? pos : !pos;
  const nom = fn === "cos" ? "\\cos" : "\\sin";
  return vf(
    `Vrai ou faux : $${nom}\\left(${angL(n, d)}\\right) ${ditPos ? ">" : "<"} 0$.`,
    vrai,
    `M, point image de $${angL(n, d)}$, est ${fn === "cos" ? (pos ? "à droite" : "à gauche") : pos ? "en haut" : "en bas"} : son ${fn === "cos" ? "abscisse" : "ordonnée"} est ${pos ? "positive" : "négative"}.`,
    cercle(n, d, "tous", false),
  );
}
const gTrig = gab("trigonometrie");
export const vfTrigonometrie1s: TutorBankItemV4[] = [
  gTrig("trig_cercle_tpl_vf_signe", "trig_cercle", 1, "cos : à droite ou à gauche ? sin : en haut ou en bas ?", genVfTrigSigne),
  gTrig("trig_cos_sin_tpl_vf_cos", "trig_cos_sin", 1, "cos : l'abscisse de M, sur l'axe rouge.", () => genVfTrigCosSin("cos")),
  gTrig("trig_cos_sin_tpl_vf_sin", "trig_cos_sin", 2, "sin : l'ordonnée de M, sur l'axe vert.", () => genVfTrigCosSin("sin")),
  gTrig("trig_enroulement_tpl_vf_point", "trig_enroulement", 2, "Au-dessus de l'axe : réel positif ; en dessous : négatif.", genVfTrigPoint),
];

/* ───────────────────────── EXPONENTIELLE (allure des courbes) ───────────────────────── */

const E = "\\mathrm{e}";
function courbeExp(f: (x: number) => number, nom = "f") {
  return { ...figure({ xmin: -4, xmax: 4, ymin: -5, ymax: 5, branches: [branche(f, -4, 4, -5, 5, 120)] }), titre: `Courbe de ${nom}` } as CanvasFigure;
}
function genVfExpSens(): Q {
  const k = un([-1, -0.5, 0.5, 1]);
  const vrai = Math.random() < 0.5;
  const ditPos = vrai ? k > 0 : k < 0;
  return vf(
    `Vrai ou faux : ici, $f(x) = ${E}^{kx}$ avec $k ${ditPos ? ">" : "<"} 0$.`,
    vrai,
    `La courbe ${k > 0 ? "monte" : "descend"} : $f$ est ${k > 0 ? "croissante" : "décroissante"}. Or $f'(x) = k${E}^{kx}$ a le signe de $k$ : $k ${k > 0 ? ">" : "<"} 0$.`,
    courbeExp((x) => Math.exp(k * x)),
  );
}
function genVfExpSigne(): Q {
  const k = un([-2, -1, -0.5, 0.5, 1, 2]);
  const vrai = Math.random() < 0.5;
  const ditPos = vrai ? k > 0 : k < 0;
  return vf(
    `Vrai ou faux : $g(x) ${ditPos ? ">" : "<"} 0$ pour tout réel $x$.`,
    vrai,
    `La courbe de $g$ est tout entière ${k > 0 ? "au-dessus" : "en dessous"} de l'axe des abscisses : $g(x) ${k > 0 ? ">" : "<"} 0$. (C'est $g(x) = ${nL(k)}${E}^{x}$ : $${E}^{x} > 0$, $g$ a le signe de ${fr(k)}.)`,
    courbeExp((x) => k * Math.exp(x), "g"),
  );
}
function formuleExp(s: number, c: number) {
  return `${E}^{${s > 0 ? "" : "-"}x}${c === 0 ? "" : ` ${c > 0 ? "+" : "-"} ${Math.abs(c)}`}`;
}
function genVfExpFormule(): Q {
  const s = un([1, -1]);
  const c = un([-2, -1, 0, 1, 2]);
  const vrai = Math.random() < 0.5;
  const cand: [number, number][] = [[-s, c], [s, c + 1], [s, c - 1], [-s, c + 1]];
  const [ds, dc] = vrai ? [s, c] : un(cand);
  return vf(
    `Vrai ou faux : la courbe représente $x \\mapsto ${formuleExp(ds, dc)}$.`,
    vrai,
    `La courbe ${s > 0 ? "monte" : "descend"} (exposant ${s > 0 ? "$x$" : "$-x$"}) et coupe l'axe des ordonnées en ${1 + c} ($${E}^{0} = 1$, plus ${c}) : c'est $x \\mapsto ${formuleExp(s, c)}$.`,
    courbeExp((x) => Math.exp(s * x) + c),
  );
}
const gExp = gab("exponentielle");
export const vfExponentielle1s: TutorBankItemV4[] = [
  gExp("exp_signe_tpl_vf_courbe", "exp_signe", 1, "Courbe au-dessus de l'axe : g(x) > 0.", genVfExpSigne),
  gExp("exp_courbe_tpl_vf_sens", "exp_courbe", 1, "e^(kx) monte si k > 0, descend si k < 0.", genVfExpSens),
  gExp("exp_courbe_tpl_vf_formule", "exp_courbe", 2, "Monte ou descend ? Où coupe-t-elle l'axe des ordonnées (e⁰ = 1) ?", genVfExpFormule),
];

export const vraiFauxDessinPremiereSpeBank: TutorBankItemV4[] = [
  ...vfDerivation1s,
  ...vfVariations1s,
  ...vfSecondDegre1s,
  ...vfSuites1s,
  ...vfProbaCond1s,
  ...vfVariablesAleatoires1s,
  ...vfProduitScalaire1s,
  ...vfGeometrieReperee1s,
  ...vfTrigonometrie1s,
  ...vfExponentielle1s,
];
