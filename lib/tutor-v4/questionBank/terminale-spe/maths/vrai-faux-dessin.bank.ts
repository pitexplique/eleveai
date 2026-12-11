// =====================================================================
// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN, TERMINALE SPÉ (comme du CP à la 4e).
// Frédéric : « trop de phrases ; il manque des questions courtes, style vrai ou
// faux, avec dessin » ; « il y a des élèves faibles » ; puis « adapte le même
// système de la terminale jusqu'au CP ». Une phrase courte, ★1-★2, la réponse se
// LIT sur le dessin (tableau de variations, courbe, nuage de points, aire sous
// une droite, diagramme en barres, arbre, cube). Le dessin n'écrit jamais la
// réponse. Moitié vrai, moitié faux ; les pièges sont les erreurs classiques.
// Rangés en tête de la banque (index.ts) : après le filtre par notion, ils sont
// en tête de chaque notion. Correcteurs : correcteurs/vrai-faux-dessin.ts.
// =====================================================================
import type { CanvasFigure, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { entre, un, melange, nL, fr } from "../../lycee-commun";
import { branche, figure, VERT, ORANGE } from "./courbes-commun";
import { figureCube } from "./espace-figures";

type Q = TutorGeneratedQuestionV4;
const r6 = (x: number) => Math.round(x * 1e6) / 1e6;

export function vf(text: string, vrai: boolean, explanation: string, canvas: CanvasFigure | unknown): Q {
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
export function dite(vrai: boolean, juste: number, pieges: number[]): number {
  if (vrai) return juste;
  const l = [...new Set(pieges.map(r6))].filter((x) => Math.abs(x - juste) > 1e-9 && Number.isFinite(x));
  return l.length ? un(l) : r6(juste + 1);
}
const gab =
  (notionId: string) =>
  (id: string, microId: string, difficulty: number, hint: string, generate: () => Q): TutorBankItemV4 =>
    ({ kind: "template", id, niveau: "terminale-spe", matiere: "maths", notionId, microId, difficulty, theme: "neutral", hint, tags: [notionId, "vrai_faux", "canvas", "template"], generate }) as TutorBankItemV4;
const inter = (a: number, b: number) => `$[${a}\\,;\\,${b}]$`;

/* ───────────────────────── DÉRIVATION ───────────────────────── */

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
  return { bornes, signes, canvas };
}
export function genVfDerTableau(): Q {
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
export function genVfDerSigne(): Q {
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

/** Une parabole $y = px^2 + qx + c$ et sa tangente en un point A à coordonnées entières, pente entière. */
function parabolePlusTangente() {
  for (;;) {
    const p = un([-1, -0.5, 0.5, 1]);
    const h = entre(-2, 2);
    const k = entre(-3, 3);
    const a = entre(-3, 3);
    if (a === h) continue;
    const fa = p * (a - h) ** 2 + k;
    const m = 2 * p * (a - h);
    if (!Number.isInteger(fa) || !Number.isInteger(m) || Math.abs(m) > 3 || Math.abs(fa) > 4) continue;
    const q = -2 * p * h;
    const c = p * h * h + k;
    const canvas = {
      ...figure({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, points: [{ x: a, y: fa, label: "A" }] }),
      courbes: [
        { id: "f", type: "quadratique" as const, a: p, b: q, c },
        { id: "tangente", type: "affine" as const, a: m, b: fa - m * a, couleur: ORANGE },
      ],
    };
    return { p, a, fa, m, canvas };
  }
}
export function genVfDerTangente(): Q {
  const { a, fa, m, canvas } = parabolePlusTangente();
  const vrai = Math.random() < 0.5;
  const d = dite(vrai, m, [-m, fa, m === 0 ? 1 : 0]);
  return vf(
    `Vrai ou faux : $f'(${a}) = ${nL(d)}$.`,
    vrai,
    `$f'(${a})$ est le coefficient directeur de la tangente (orange) en A. Sur la grille, quand $x$ avance de 1, la tangente ${m > 0 ? `monte de ${m}` : m < 0 ? `descend de ${-m}` : "reste à la même hauteur"} : $f'(${a}) = ${nL(m)}$. (L'ordonnée de A, ${nL(fa)}, est $f(${a})$, pas $f'(${a})$.)`,
    canvas,
  );
}
/** Une cubique de dérivée $k(x - p)(x - q)$ : décroissante entre p et q si k > 0. */
export function genVfDerCourbe(): Q {
  const p = entre(-3, 0);
  const q = p + un([2, 3]);
  const sens = un([1, -1]);
  const g = (x: number) => x ** 3 / 3 - ((p + q) * x * x) / 2 + p * q * x;
  const k = (sens * 3) / Math.abs(g(q) - g(p));
  const c = -k * (g(p) + g(q)) / 2;
  const f = (x: number) => k * g(x) + c;
  const xmin = p - 1, xmax = q + 1;
  const canvas = figure({ xmin, xmax, ymin: -5, ymax: 5, branches: [branche(f, xmin, xmax, -5, 5, 120)] });
  const cas = un([[p, q], [q, q + 1], [p - 1, p]] as const);
  const [u, v] = cas;
  const neg = (u === p && v === q) === k > 0; // f' < 0 entre les racines si k > 0
  const vrai = Math.random() < 0.5;
  const ditNeg = vrai ? neg : !neg;
  return vf(
    `Vrai ou faux : $f'(x) ${ditNeg ? "\\leqslant" : "\\geqslant"} 0$ sur ${inter(u, v)}.`,
    vrai,
    `Sur ${inter(u, v)}, la courbe ${neg ? "descend" : "monte"} : $f$ est ${neg ? "décroissante" : "croissante"}, donc $f'(x) ${neg ? "\\leqslant" : "\\geqslant"} 0$.`,
    canvas,
  );
}
const gDer = gab("derivation_fonction");
export const vfDerivationTle: TutorBankItemV4[] = [
  gDer("derivation_variation_tpl_vf_tableau", "derivation_variation", 1, "Le signe de f'(x) donne le sens de la flèche.", genVfDerTableau),
  gDer("derivation_variation_tpl_vf_signe", "derivation_variation", 1, "Flèche qui monte : f'(x) ≥ 0. Flèche qui descend : f'(x) ≤ 0.", genVfDerSigne),
  gDer("derivation_tangente_tpl_vf_lire", "derivation_tangente", 2, "f'(a) est la pente de la tangente en A : de combien elle monte quand x avance de 1.", genVfDerTangente),
  gDer("derivation_variation_tpl_vf_courbe", "derivation_variation", 2, "La courbe monte : f'(x) ≥ 0. Elle descend : f'(x) ≤ 0.", genVfDerCourbe),
];

/* ───────────────────────── CONVEXITÉ ───────────────────────── */

function genVfConvSigne(): Q {
  const c = entre(-3, 3);
  const bornes = [c - entre(2, 4), c, c + entre(2, 4)];
  const s0: "+" | "-" = un(["+", "-"] as const);
  const signes = [s0, s0 === "+" ? "-" : "+"] as ("+" | "-")[];
  const i = entre(0, 1);
  const convexe = signes[i] === "+";
  const vrai = Math.random() < 0.5;
  const ditConv = vrai ? convexe : !convexe;
  return vf(
    `Vrai ou faux : $f$ est ${ditConv ? "convexe" : "concave"} sur ${inter(bornes[i], bornes[i + 1])}.`,
    vrai,
    `Sur ${inter(bornes[i], bornes[i + 1])}, $f''(x)$ est ${convexe ? "positive" : "négative"} : $f$ est ${convexe ? "convexe" : "concave"}. ($f''$ positive : convexe ; $f''$ négative : concave.)`,
    { kind: "tableau_signes", bornes: bornes.map(String), lignes: [{ label: "f''(x)", signes, marques: ["0"] }] },
  );
}
function genVfConvInflexion(): Q {
  const vrai = Math.random() < 0.5;
  for (;;) {
    const bornes = [entre(-6, -3)];
    for (let i = 0; i < 3; i++) bornes.push(bornes[i] + entre(2, 3));
    const signes = [un(["+", "-"] as const), un(["+", "-"] as const), un(["+", "-"] as const)];
    const changes = [1, 2].filter((j) => signes[j - 1] !== signes[j]);
    const fixes = [1, 2].filter((j) => signes[j - 1] === signes[j]);
    const l = vrai ? changes : fixes;
    if (!l.length) continue;
    const j = un(l);
    return vf(
      `Vrai ou faux : $\\mathcal{C}_f$ a un point d'inflexion d'abscisse $${bornes[j]}$.`,
      vrai,
      `En $${bornes[j]}$, $f''$ s'annule ${vrai ? "ET change de signe" : "mais NE change PAS de signe"} (${signes[j - 1]} puis ${signes[j]}) : ${vrai ? "c'est" : "ce n'est pas"} un point d'inflexion. S'annuler ne suffit pas : il faut changer de signe.`,
      { kind: "tableau_signes", bornes: bornes.map(String), lignes: [{ label: "f''(x)", signes, marques: ["0", "0"] }] },
    );
  }
}
/** Une cubique d'inflexion en c : convexe à droite de c si k > 0. */
function genVfConvCourbe(): Q {
  const c = entre(-1, 1);
  const k = un([0.25, 0.3, -0.25, -0.3]);
  const m = un([-0.5, 0, 0.5]);
  const d = entre(-1, 1);
  const f = (x: number) => k * (x - c) ** 3 + m * (x - c) + d;
  const xmin = c - 2.5, xmax = c + 2.5;
  const canvas = figure({ xmin, xmax, ymin: -5, ymax: 5, branches: [branche(f, xmin, xmax, -5, 5, 120)] });
  const droite = Math.random() < 0.5;
  const [u, v] = droite ? [c, c + 2] : [c - 2, c];
  const convexe = droite === k > 0;
  const vrai = Math.random() < 0.5;
  const ditConv = vrai ? convexe : !convexe;
  return vf(
    `Vrai ou faux : $f$ est ${ditConv ? "convexe" : "concave"} sur ${inter(u, v)}.`,
    vrai,
    `Sur ${inter(u, v)}, la courbe est tournée vers le ${convexe ? "haut (comme un bol)" : "bas (comme un toit)"} : $f$ est ${convexe ? "convexe" : "concave"}.`,
    canvas,
  );
}
function genVfConvTangente(): Q {
  const { p, canvas } = parabolePlusTangente();
  const convexe = p > 0;
  const vrai = Math.random() < 0.5;
  const ditDessus = vrai ? convexe : !convexe;
  return vf(
    `Vrai ou faux : $\\mathcal{C}_f$ est ${ditDessus ? "au-dessus" : "en dessous"} de sa tangente en A.`,
    vrai,
    `La courbe est ${convexe ? "convexe (tournée vers le haut)" : "concave (tournée vers le bas)"} : elle est ${convexe ? "au-dessus" : "en dessous"} de toutes ses tangentes, celle en A comprise.`,
    canvas,
  );
}
const gConv = gab("convexite_fonction");
export const vfConvexiteTle: TutorBankItemV4[] = [
  gConv("convexite_derivee_seconde_tpl_vf_signe", "convexite_derivee_seconde", 1, "f'' positive : convexe. f'' négative : concave.", genVfConvSigne),
  gConv("convexite_reconnaitre_tpl_vf_courbe", "convexite_reconnaitre", 1, "Convexe : la courbe est tournée vers le haut, comme un bol.", genVfConvCourbe),
  gConv("convexite_point_inflexion_tpl_vf_signe", "convexite_point_inflexion", 2, "Un point d'inflexion : f'' CHANGE de signe.", genVfConvInflexion),
  gConv("convexite_tangente_tpl_vf_position", "convexite_tangente", 2, "Convexe : la courbe est au-dessus de ses tangentes.", genVfConvTangente),
];

/* ───────────────────────── LIMITES DE FONCTIONS ───────────────────────── */

/** $f(x) = L + k/(x - d)$, ses deux asymptotes tracées. */
function hyperbole() {
  let d = 0, L = 0;
  while (d === 0 && L === 0) {
    d = entre(-2, 2);
    L = entre(-2, 2);
  }
  const k = un([-2, -1, 1, 2]);
  const f = (x: number) => L + k / (x - d);
  const xmin = d - 5, xmax = d + 5, ymin = L - 5, ymax = L + 5;
  const base = figure({
    xmin, xmax, ymin, ymax,
    branches: [branche(f, xmin, d - 0.05, ymin, ymax, 120), branche(f, d + 0.05, xmax, ymin, ymax, 120)],
    droites: [{ a: 0, b: L, couleur: VERT, id: "asymptote_h" }],
  }) as any;
  return { d, L, k, canvas: { ...base, misesEnEvidence: [{ verticale: { x: d, couleur: VERT } }] } };
}
const lim = (a: string) => `\\lim\\limits_{x \\to ${a}}`;
function genVfLimInfini(): Q {
  const { d, L, canvas } = hyperbole();
  const cote = un(["+\\infty", "-\\infty"]);
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, L, [d, L + 1, L - 1]);
  return vf(
    `Vrai ou faux : $${lim(cote)} f(x) = ${v}$.`,
    vrai,
    `Quand $x$ part vers $${cote}$, la courbe se colle à la droite horizontale verte $y = ${L}$ : $${lim(cote)} f(x) = ${L}$. (La droite verticale $x = ${d}$ parle de ce qui se passe près de ${d}.)`,
    canvas,
  );
}
function genVfLimAsymptote(): Q {
  const { d, L, canvas } = hyperbole();
  const vrai = Math.random() < 0.5;
  const verticale = Math.random() < 0.5;
  // Piège : confondre les deux asymptotes (x = L au lieu de y = L).
  const juste = verticale ? d : L;
  const v = dite(vrai, juste, [verticale ? L : d, juste + 1]);
  return vf(
    `Vrai ou faux : la droite d'équation $${verticale ? "x" : "y"} = ${v}$ est asymptote à $\\mathcal{C}_f$.`,
    vrai,
    `Les asymptotes vertes sont la verticale $x = ${d}$ et l'horizontale $y = ${L}$.`,
    canvas,
  );
}
function genVfLimPoint(): Q {
  const { d, k, canvas } = hyperbole();
  const droite = Math.random() < 0.5;
  const haut = droite === k > 0;
  const vrai = Math.random() < 0.5;
  const ditHaut = vrai ? haut : !haut;
  return vf(
    `Vrai ou faux : $\\lim\\limits_{x \\to ${d}^{${droite ? "+" : "-"}}} f(x) = ${ditHaut ? "+" : "-"}\\infty$.`,
    vrai,
    `Juste à ${droite ? "droite" : "gauche"} de ${d}, la courbe file vers le ${haut ? "haut" : "bas"} le long de la verticale $x = ${d}$ : la limite est $${haut ? "+" : "-"}\\infty$.`,
    canvas,
  );
}
const gLim = gab("limite_fonction");
export const vfLimitesFonctionsTle: TutorBankItemV4[] = [
  gLim("limite_fonction_infini_tpl_vf_graphe", "limite_fonction_infini", 1, "Vers l'infini, regarde la droite horizontale dont la courbe s'approche.", genVfLimInfini),
  gLim("limite_fonction_asymptote_tpl_vf_graphe", "limite_fonction_asymptote", 1, "Verticale : x = … ; horizontale : y = …", genVfLimAsymptote),
  gLim("limite_fonction_point_tpl_vf_graphe", "limite_fonction_point", 2, "Près de la verticale, la courbe file vers le haut ou vers le bas ?", genVfLimPoint),
];

/* ───────────────────────── SUITES (nuages de points) ───────────────────────── */

function nuage(u: number[], ligne?: number): CanvasFigure {
  const ys = u.concat(ligne ?? []);
  return figure({
    xmin: 0, xmax: u.length - 1 + 0.5,
    ymin: Math.min(...ys) - 1, ymax: Math.max(...ys) + 1,
    points: u.map((y, n) => ({ x: n, y: r6(y) })),
    ...(ligne !== undefined ? { droites: [{ a: 0, b: ligne, couleur: VERT, id: "limite" }] } : {}),
  });
}
export function genVfSuiteVariation(): Q {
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
export function genVfSuiteTerme(): Q {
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
export function genVfSuiteArith(): Q {
  const vrai = Math.random() < 0.5;
  const arith = vrai;
  const u0 = entre(-1, 2);
  const r = un([0.5, 1, -0.5]);
  const a = un([0.2, -0.2, 0.25]);
  const u = Array.from({ length: 7 }, (_, n) => r6(arith ? u0 + r * n : u0 + a * n * n));
  return vf(
    `Vrai ou faux : la suite $(u_n)$ est arithmétique.`,
    vrai,
    arith
      ? `Les points sont alignés : on ajoute toujours ${fr(r)}, la suite est arithmétique de raison ${fr(r)}.`
      : `Les points ne sont pas alignés : l'écart entre deux termes change, la suite n'est pas arithmétique.`,
    nuage(u),
  );
}
function genVfSuiteLimite(): Q {
  const converge = Math.random() < 0.5;
  let u: number[], L: number | undefined;
  if (converge) {
    L = entre(-1, 3);
    const c = un([-3, -2, 2, 3]);
    const q = un([0.5, 0.6, 0.7]);
    u = Array.from({ length: 9 }, (_, n) => r6(L! + c * q ** n));
  } else {
    const r = un([0.5, 1, -0.5, -1]);
    const u0 = r > 0 ? entre(-2, 0) : entre(1, 3);
    u = Array.from({ length: 9 }, (_, n) => r6(u0 + r * n));
  }
  const vrai = Math.random() < 0.5;
  const fin = u.at(-1)! > u[0] ? "+\\infty" : "-\\infty";
  let phrase: string;
  if (converge) {
    phrase = `converge vers $${dite(vrai, L!, [u[0], L! + 1])}$`;
  } else {
    phrase = vrai ? `tend vers $${fin}$` : un([`converge vers $${u[0]}$`, `tend vers $${fin === "+\\infty" ? "-\\infty" : "+\\infty"}$`]);
  }
  return vf(
    `Vrai ou faux : la suite $(u_n)$ ${phrase}.`,
    vrai,
    converge
      ? `Les points se rapprochent de la droite verte $y = ${L}$ : la suite converge vers ${L}.`
      : `Les points ${fin === "+\\infty" ? "montent" : "descendent"} toujours du même pas, sans limite : la suite tend vers $${fin}$.`,
    nuage(u, L),
  );
}
const gSuite = gab("suite_numerique");
export const vfSuitesTle: TutorBankItemV4[] = [
  gSuite("suite_variation_tpl_vf_nuage", "suite_variation", 1, "Les points montent ou descendent ?", genVfSuiteVariation),
  gSuite("suite_calculer_termes_tpl_vf_nuage", "suite_calculer_termes", 1, "u₀ est le point d'abscisse 0 ; u₃ celui d'abscisse 3.", genVfSuiteTerme),
  gSuite("suite_reconnaitre_tpl_vf_nuage", "suite_reconnaitre", 2, "Arithmétique : les points sont alignés.", genVfSuiteArith),
];
export const vfLimitesSuitesTle: TutorBankItemV4[] = [
  gab("limite_suite")("limite_suite_interpreter_tpl_vf_nuage", "limite_suite_interpreter", 2, "Les points s'approchent d'une droite horizontale, ou s'en vont ?", genVfSuiteLimite),
];

/* ───────────────────────── INTÉGRALE = AIRE ───────────────────────── */

/** Une droite $y = mx + p$ sur $[a ; b]$, valeurs entières aux bornes, d'un seul signe. */
function droiteBornee(signe: 1 | -1) {
  {
    const a = entre(-1, 2);
    const b = a + entre(2, 4);
    const fa = signe * entre(1, 4);
    const fb = signe * entre(1, 4);
    const m = (fb - fa) / (b - a);
    const p = fa - m * a;
    const base = figure({ xmin: a - 1, xmax: b + 1, ymin: Math.min(0, fa, fb) - 1, ymax: Math.max(0, fa, fb) + 1, droites: [{ a: r6(m), b: r6(p), couleur: "#2563eb", id: "f" }] }) as any;
    return { a, b, fa, fb, canvas: { ...base, misesEnEvidence: [{ verticale: { x: a, couleur: ORANGE } }, { verticale: { x: b, couleur: ORANGE } }] } };
  }
}
const integ = (a: number, b: number) => `\\displaystyle\\int_{${a}}^{${b}} f(x)\\,\\mathrm{d}x`;
function genVfIntAire(): Q {
  const { a, b, fa, fb, canvas } = droiteBornee(1);
  const A = ((b - a) * (fa + fb)) / 2;
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, A, [(b - a) * fb, (b - a) * fa, (b - a) * (fa + fb)]);
  return vf(
    `Vrai ou faux : $${integ(a, b)} = ${nL(v)}$.`,
    vrai,
    `$f$ est positive : l'intégrale est l'aire sous la droite, entre les verticales $x = ${a}$ et $x = ${b}$. C'est un trapèze : $\\dfrac{(${fa} + ${fb}) \\times ${b - a}}{2} = ${nL(A)}$ unités d'aire.`,
    canvas,
  );
}
function genVfIntSigne(): Q {
  const s = un([1, -1] as const);
  const { a, b, canvas } = droiteBornee(s);
  const vrai = Math.random() < 0.5;
  const ditPos = vrai ? s > 0 : s < 0;
  return vf(
    `Vrai ou faux : $${integ(a, b)} ${ditPos ? ">" : "<"} 0$.`,
    vrai,
    `Entre $x = ${a}$ et $x = ${b}$, la droite est ${s > 0 ? "au-dessus" : "en dessous"} de l'axe des abscisses : $f$ est ${s > 0 ? "positive" : "négative"}, son intégrale est ${s > 0 ? "positive" : "négative"}.`,
    canvas,
  );
}
function genVfIntMoyenne(): Q {
  const { a, b, fa, fb, canvas } = droiteBornee(1);
  const mu = (fa + fb) / 2;
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, mu, [((b - a) * (fa + fb)) / 2, fa, fb, fa + fb]);
  return vf(
    `Vrai ou faux : la valeur moyenne de $f$ sur ${inter(a, b)} est $${nL(v)}$.`,
    vrai,
    `Valeur moyenne $= \\dfrac{1}{${b - a}}${integ(a, b)}$. L'aire du trapèze vaut $${nL(((b - a) * (fa + fb)) / 2)}$, divisée par ${b - a} : $${nL(mu)}$ (pour une droite, c'est la moyenne de ${fa} et ${fb}).`,
    canvas,
  );
}
const gInt = gab("primitive_integrale");
export const vfIntegralesTle: TutorBankItemV4[] = [
  gInt("integrale_aire_tpl_vf_grille", "integrale_aire", 1, "f positive : l'intégrale est l'aire sous la courbe, comptée sur la grille.", genVfIntAire),
  gInt("integrale_aire_tpl_vf_signe", "integrale_aire", 1, "Courbe sous l'axe : intégrale négative.", genVfIntSigne),
  gInt("integrale_valeur_moyenne_tpl_vf_grille", "integrale_valeur_moyenne", 2, "Valeur moyenne : l'aire divisée par la largeur.", genVfIntMoyenne),
];

/* ───────────────────────── LOI BINOMIALE ───────────────────────── */

const comb = (n: number, k: number): number => (k === 0 || k === n ? 1 : comb(n - 1, k - 1) + comb(n - 1, k));
const binom = (n: number, p: number) => Array.from({ length: n + 1 }, (_, k) => comb(n, k) * p ** k * (1 - p) ** (n - k));
function diagramme(probas: number[], valeurs: boolean): CanvasFigure {
  return {
    kind: "stat_graph",
    graphType: "batons",
    data: probas.map((v, k) => ({ label: String(k), value: v })),
    display: { showValues: valeurs, showLabels: true, showAxis: !valeurs, axeY: "P(X = k)" },
  } as CanvasFigure;
}
function genVfBinMode(): Q {
  for (;;) {
    const n = entre(4, 6);
    const p = un([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]);
    const l = binom(n, p).map((x) => Math.round(x * 1000) / 1000);
    const tri = [...l].sort((x, y) => y - x);
    if (tri[0] - tri[1] < 0.03) continue;
    const mode = l.indexOf(tri[0]);
    const vrai = Math.random() < 0.5;
    const v = dite(vrai, mode, [mode - 1, mode + 1, n - mode].filter((x) => x >= 0 && x <= n));
    return vf(
      `Vrai ou faux : la valeur de $X$ la plus probable est $${v}$.`,
      vrai,
      `Sur le diagramme de la loi de $X$, le bâton le plus haut est en $k = ${mode}$ : $X = ${mode}$ est la valeur la plus probable.`,
      diagramme(l, false),
    );
  }
}
function genVfBinCumul(): Q {
  const n = entre(3, 5);
  const p = un([0.2, 0.3, 0.4, 0.5, 0.6]);
  const l = binom(n, p).map((x) => Math.round(x * 100) / 100);
  const k = entre(1, 2);
  const s = r6(l.slice(0, k + 1).reduce((x, y) => x + y, 0));
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, s, [l[k], r6(s - l[k]), r6(1 - s)]);
  return vf(
    `Vrai ou faux : $P(X \\leqslant ${k}) = ${nL(v)}$.`,
    vrai,
    `$P(X \\leqslant ${k})$ additionne les bâtons de 0 à ${k} : $${l.slice(0, k + 1).map(nL).join(" + ")} = ${nL(s)}$.`,
    diagramme(l, true),
  );
}
export function genVfBinArbre(): Q {
  const p = un([0.1, 0.2, 0.3, 0.4, 0.6, 0.7]);
  const q = r6(1 - p);
  const k = entre(0, 2);
  const juste = r6(k === 2 ? p * p : k === 0 ? q * q : 2 * p * q);
  const vrai = Math.random() < 0.5;
  const pieges = k === 2 ? [2 * p, p] : k === 0 ? [2 * q, q, p * p] : [p * q, p + q];
  const v = dite(vrai, juste, pieges);
  const S = { label: "S", proba: nL(p).replace("{,}", ",") };
  const E = { label: "S̄", proba: nL(q).replace("{,}", ",") };
  return vf(
    `Vrai ou faux : $P(X = ${k}) = ${nL(v)}$.`,
    vrai,
    `$X$ compte les succès S sur deux épreuves. ${k === 2 ? `Un seul chemin S-S : $${nL(p)}^2 = ${nL(juste)}$.` : k === 0 ? `Un seul chemin S̄-S̄ : $${nL(q)}^2 = ${nL(juste)}$.` : `Deux chemins (S-S̄ et S̄-S) : $2 \\times ${nL(p)} \\times ${nL(q)} = ${nL(juste)}$.`}`,
    { kind: "arbre_proba", titre: "X = nombre de S", racineEnfants: [{ ...S, enfants: [{ ...S }, { ...E }] }, { ...E, enfants: [{ ...S }, { ...E }] }] },
  );
}
const gBin = gab("loi_binomiale");
export const vfBinomialeTle: TutorBankItemV4[] = [
  gBin("binomiale_reconnaitre_tpl_vf_diagramme", "binomiale_reconnaitre", 1, "La valeur la plus probable : le bâton le plus haut.", genVfBinMode),
  gBin("binomiale_schema_tpl_vf_arbre", "binomiale_schema", 1, "Multiplie le long d'un chemin, additionne les chemins.", genVfBinArbre),
  gBin("binomiale_calculer_tpl_vf_diagramme", "binomiale_calculer", 2, "P(X ≤ k) : on additionne les bâtons de 0 à k.", genVfBinCumul),
];

/* ───────────────────────── PROBABILITÉS CONDITIONNELLES ───────────────────────── */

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
export function genVfPcLire(): Q {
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
export function genVfPcInter(): Q {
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
export function genVfPcTotales(): Q {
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
const gPc = gab("probabilite_conditionnelle");
export const vfProbaCondTle: TutorBankItemV4[] = [
  gPc("proba_conditionnelle_arbre_tpl_vf_lire", "proba_conditionnelle_arbre", 1, "P_A(B) est sur la branche de A vers B.", genVfPcLire),
  gPc("proba_conditionnelle_formule_tpl_vf_inter", "proba_conditionnelle_formule", 1, "Le long d'un chemin, on multiplie.", genVfPcInter),
  gPc("proba_totales_tpl_vf_somme", "proba_totales", 2, "Additionne les chemins qui mènent à B.", genVfPcTotales),
];

/* ───────────────────────── GÉOMÉTRIE DANS L'ESPACE (cube) ───────────────────────── */

const CUBE: Record<string, [number, number, number]> = {
  A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0],
  E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1],
};
const NOMS = Object.keys(CUBE);
const REPERE = "Repère (A ; AB, AD, AE)";
const sub = (P: string, Q: string) => CUBE[Q].map((c, i) => c - CUBE[P][i]);
const memeV = (u: number[], v: number[]) => u.every((c, i) => c === v[i]);
function genVfEspCoord(): Q {
  const P = un(NOMS.slice(1));
  const juste = CUBE[P];
  const vrai = Math.random() < 0.5;
  const autres = NOMS.filter((n) => n !== P && !memeV(CUBE[n], juste));
  const c = vrai ? juste : CUBE[un(autres)];
  const t = `(${c.join(" \\,;\\, ")})`;
  return vf(
    `Vrai ou faux : $${P}$ a pour coordonnées $${t}$.`,
    vrai,
    `Dans le repère $(A\\,;\\overrightarrow{AB},\\overrightarrow{AD},\\overrightarrow{AE})$, on va de A à ${P} en avançant de ${juste[0]} selon AB, ${juste[1]} selon AD, ${juste[2]} selon AE : $${P}(${juste.join(" \\,;\\, ")})$.`,
    figureCube({ rouges: [P], titre: REPERE }),
  );
}
function genVfEspVecteurs(): Q {
  for (;;) {
    const [P, Q2] = melange(NOMS).slice(0, 2);
    const u = sub(P, Q2);
    if (u.filter((c) => c !== 0).length > 2) continue; // arêtes et diagonales de faces
    const egaux = NOMS.flatMap((x) => NOMS.map((y) => [x, y])).filter(([x, y]) => x !== P && memeV(sub(x, y), u));
    const opposes = NOMS.flatMap((x) => NOMS.map((y) => [x, y])).filter(([x, y]) => memeV(sub(x, y), u.map((c) => -c)));
    if (!egaux.length) continue;
    const vrai = Math.random() < 0.5;
    const [X, Y] = vrai ? un(egaux) : un(opposes);
    return vf(
      `Vrai ou faux : $\\overrightarrow{${P}${Q2}} = \\overrightarrow{${X}${Y}}$.`,
      vrai,
      vrai
        ? `$\\overrightarrow{${P}${Q2}}$ et $\\overrightarrow{${X}${Y}}$ ont même direction, même sens et même longueur : ils sont égaux.`
        : `$\\overrightarrow{${X}${Y}}$ a la même direction et la même longueur que $\\overrightarrow{${P}${Q2}}$, mais le sens CONTRAIRE : $\\overrightarrow{${X}${Y}} = -\\overrightarrow{${P}${Q2}}$.`,
      figureCube({ rouges: [P, Q2, X, Y], traits: [[P, Q2], [X, Y]] }),
    );
  }
}
const ARETES: [string, string][] = [
  ["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["E", "F"], ["F", "G"], ["G", "H"], ["H", "E"], ["A", "E"], ["B", "F"], ["C", "G"], ["D", "H"],
];
const colineaires = (u: number[], v: number[]) => u[1] * v[2] - u[2] * v[1] === 0 && u[2] * v[0] - u[0] * v[2] === 0 && u[0] * v[1] - u[1] * v[0] === 0;
function genVfEspParalleles(): Q {
  const [P, Q2] = un(ARETES);
  const u = sub(P, Q2);
  const vrai = Math.random() < 0.5;
  const [X, Y] = un(ARETES.filter(([x, y]) => !(x === P && y === Q2) && colineaires(sub(x, y), u) === vrai));
  return vf(
    `Vrai ou faux : les droites $(${P}${Q2})$ et $(${X}${Y})$ sont parallèles.`,
    vrai,
    vrai
      ? `$(${P}${Q2})$ et $(${X}${Y})$ sont deux arêtes de même direction dans le cube : elles sont parallèles.`
      : `$(${P}${Q2})$ et $(${X}${Y})$ n'ont pas la même direction : elles ne sont pas parallèles.`,
    figureCube({ rouges: [P, Q2, X, Y], traits: [[P, Q2], [X, Y]] }),
  );
}
const gEsp = gab("geometrie_espace");
export const vfEspaceTle: TutorBankItemV4[] = [
  gEsp("espace_repere_coordonnees_tpl_vf_cube", "espace_repere_coordonnees", 1, "A est l'origine ; avance selon AB, puis AD, puis AE.", genVfEspCoord),
  gEsp("espace_vecteurs_tpl_vf_cube", "espace_vecteurs", 2, "Deux vecteurs égaux : même direction, même sens, même longueur.", genVfEspVecteurs),
  gEsp("espace_position_relative_tpl_vf_cube", "espace_position_relative", 2, "Parallèles : même direction.", genVfEspParalleles),
];

export const vraiFauxDessinTleBank: TutorBankItemV4[] = [
  ...vfDerivationTle,
  ...vfConvexiteTle,
  ...vfLimitesFonctionsTle,
  ...vfSuitesTle,
  ...vfLimitesSuitesTle,
  ...vfIntegralesTle,
  ...vfBinomialeTle,
  ...vfProbaCondTle,
  ...vfEspaceTle,
];
