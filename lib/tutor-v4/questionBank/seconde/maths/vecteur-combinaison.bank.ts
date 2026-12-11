// COMBINAISON LINÉAIRE DE DEUX VECTEURS, PROGRAMME 2026 DE SECONDE (05/11/2026) :
// calculer les coordonnées de au + bv, retrouver a et b, décomposer dans un parallélogramme.

import type { CanvasFigure, TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { court, entre, expl, fabrique, nL, qcm, un } from "../../lycee-commun";
import { BLEU, ORANGE, VERT, ent as entVf, gabaritVf, nbL, repere, vf } from "./vf-dessin";
import { fleche } from "./vecteurs-plan.bank";

const tpl = fabrique("seconde", "vecteurs_plan", "2de_");

const nz = (a: number, b: number) => {
  for (;;) {
    const v = entre(a, b);
    if (v) return v;
  }
};
const co = (x: number, y: number) => `(${x}\\,;${y})`;
const V = (n: string, v: number[]) => `$\\vec{${n}}\\,${co(v[0], v[1])}$`;
/** « 2\vec{u} - \vec{v} » : on garde l'ordre u, v. */
export const comb = (l: number, m: number, a = "\\vec{u}", b = "\\vec{v}") => `${l === 1 ? "" : l === -1 ? "-" : l}${a} ${m < 0 ? "-" : "+"} ${Math.abs(m) === 1 ? "" : Math.abs(m)}${b}`;
const DEF = "si $\\vec{u}\\,(a\\,;b)$ et $\\vec{v}\\,(c\\,;d)$, alors $\\lambda\\vec{u} + \\mu\\vec{v}$ a pour coordonnées $(\\lambda a + \\mu c\\,;\\lambda b + \\mu d)$.";
const DONNE = () => un(["Dans un repère, on donne", "On considère", "Soient", "Dans un repère du plan, on a"]);

/** Deux vecteurs non colinéaires à coordonnées simples. */
function base() {
  for (;;) {
    const u = [nz(-5, 5), nz(-5, 5)];
    const v = [nz(-5, 5), nz(-5, 5)];
    if (u[0] * v[1] - u[1] * v[0]) return { u, v };
  }
}
const pm = (x: number) => (x < 0 ? `(${x})` : String(x));

type Cas = { t: (n: string[]) => string; l: number[]; p: string };
const NOMS = [["A", "B", "C", "D"], ["E", "F", "G", "H"], ["M", "N", "P", "Q"], ["R", "S", "T", "U"]];
const figPara = (n: string[]): CanvasFigure =>
  ({
    kind: "quadrilatere",
    size: { width: 320, height: 200 },
    points: { A: { x: 90, y: 50 }, B: { x: 270, y: 50 }, C: { x: 210, y: 150 }, D: { x: 30, y: 150 } },
    labels: { A: n[0], B: n[1], C: n[2], D: n[3] },
    display: { showPoints: true, showLabels: true, showSides: true },
  }) as CanvasFigure;
const vv = (a: string, b: string) => `\\overrightarrow{${a}${b}}`;
/** Décompositions sur (côté 1, côté 2) dans un parallélogramme : coefficients en demis. */
const CAS: Cas[] = [
  { t: (n) => vv(n[0], n[2]), l: [2, 2], p: "la diagonale partant du même sommet est la somme des deux côtés" },
  { t: (n) => vv(n[1], n[3]), l: [-2, 2], p: "on passe par le premier sommet : relation de Chasles" },
  { t: (n) => vv(n[3], n[1]), l: [2, -2], p: "on passe par le premier sommet : relation de Chasles" },
  { t: (n) => vv(n[2], n[0]), l: [-2, -2], p: "c'est l'opposé de la grande diagonale" },
  { t: (n) => vv(n[1], n[2]), l: [0, 2], p: "deux côtés opposés d'un parallélogramme donnent le même vecteur" },
  { t: (n) => vv(n[2], n[3]), l: [-2, 0], p: "deux côtés opposés, parcourus en sens contraires, donnent des vecteurs opposés" },
];
const moitie = (d: number) => (d === 1 ? "\\dfrac{1}{2}" : d === -1 ? "-\\dfrac{1}{2}" : String(d / 2));
const ecrit = (a: number, b: number, x: string, y: string) => {
  const t = (d: number, s: string) => (d === 2 ? s : d === -2 ? `-${s}` : `${moitie(d)}${s}`);
  if (!a) return `$${t(b, y)}$`;
  if (!b) return `$${t(a, x)}$`;
  const sb = b < 0 ? "-" : "+";
  return `$${t(a, x)} ${sb} ${t(Math.abs(b), y)}$`;
};

// =====================================================================
// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN (comme du CP à la 4e).
// Frédéric : « trop de phrases ; il manque des questions courtes, style vrai
// ou faux, avec dessin » ; « il y a des élèves faibles » ; « adapte le même
// système de la terminale jusqu'au CP ». Les vecteurs u, v, w sont des flèches
// de couleur sur un repère gradué : on LIT leurs déplacements sur le quadrillage.
// Aides : ./vf-dessin.ts, fleche() de ./vecteurs-plan.bank ; correcteur :
// correcteurs/vf-vecteur-combinaison.ts.
// =====================================================================
const gabVfComb = gabaritVf("seconde", "vecteurs_plan");
const MC = "vecteur_combinaison_lineaire";
type VcVf = { x: number; y: number };
const TITRE_UVW = "u en bleu, v en orange, w en vert";
const petitVf = (): VcVf => {
  for (;;) {
    const v = { x: entVf(-2, 2), y: entVf(-2, 2) };
    if (v.x || v.y) return v;
  }
};
const coVcVf = (v: VcVf) => `(${nbL(v.x)}\\,;${nbL(v.y)})`;
/** Les flèches posées dans le cadre [−6 ; 6], à des départs bien séparés. */
function flechesVf(vs: [string, VcVf, string][]) {
  for (;;) {
    const departs = vs.map(() => ({ x: entVf(-5, 5), y: entVf(-5, 5) }));
    const ok = vs.every(([, v], i) => Math.abs(departs[i].x + v.x) <= 6 && Math.abs(departs[i].y + v.y) <= 6);
    const loin = departs.every((a, i) => departs.every((b, j) => i >= j || Math.hypot(a.x - b.x, a.y - b.y) >= 3));
    if (ok && loin) return { ...repere(-6, 6, -6, 6, vs.map(([id, v, c], i) => fleche(id, departs[i], { x: departs[i].x + v.x, y: departs[i].y + v.y }, c))), titre: TITRE_UVW } as CanvasFigure;
  }
}
const kU = (k: number) => `${k === 1 ? "" : k === -1 ? "-" : k}\\vec{u}`;
/** ★1 : w = k u ? Pièges : le sens (−k), un coefficient voisin. */
function genVfCombMultiple() {
  for (;;) {
    const u = petitVf();
    const k = un([2, 3, -1, -2]);
    const w = { x: k * u.x, y: k * u.y };
    if (Math.abs(w.x) > 6 || Math.abs(w.y) > 6) continue;
    const vrai = Math.random() < 0.5;
    const c = vrai ? k : un([-k, k + 1, k - 1].filter((x) => x && x !== k));
    return vf(
      `Vrai ou faux : $\\vec{w} = ${kU(c)}$.`,
      vrai,
      `$\\vec{u}\\,${coVcVf(u)}$ et $\\vec{w}\\,${coVcVf(w)}$ : chaque coordonnée de $\\vec{w}$ est celle de $\\vec{u}$ multipliée par $${k}$, donc $\\vec{w} = ${kU(k)}$.`,
      flechesVf([["u", u, BLEU], ["w", w, VERT]]),
    );
  }
}
/** ★1 : w = u + v ? Pièges : la différence u − v, ou v − u. */
function genVfCombSomme() {
  for (;;) {
    const u = petitVf(), v = petitVf();
    const s = { x: u.x + v.x, y: u.y + v.y };
    const vrai = Math.random() < 0.5;
    const w = vrai ? s : un([{ x: u.x - v.x, y: u.y - v.y }, { x: v.x - u.x, y: v.y - u.y }]);
    if ((!w.x && !w.y) || (!vrai && w.x === s.x && w.y === s.y)) continue;
    return vf(
      `Vrai ou faux : $\\vec{w} = \\vec{u} + \\vec{v}$.`,
      vrai,
      `$\\vec{u}\\,${coVcVf(u)}$ et $\\vec{v}\\,${coVcVf(v)}$ donnent $\\vec{u} + \\vec{v}\\,${coVcVf(s)}$ ; on lit $\\vec{w}\\,${coVcVf(w)}$.`,
      flechesVf([["u", u, BLEU], ["v", v, ORANGE], ["w", w, VERT]]),
    );
  }
}
/** ★2 : w = a u + b v ? Pièges : les coefficients échangés, le signe de b. */
function genVfCombCombinaison() {
  for (;;) {
    const u = petitVf(), v = petitVf();
    if (u.x * v.y === u.y * v.x) continue;
    const a = un([1, 2, -1, -2]), b = un([1, 2, -1, -2]);
    const w = { x: a * u.x + b * v.x, y: a * u.y + b * v.y };
    if (Math.abs(w.x) > 6 || Math.abs(w.y) > 6 || (!w.x && !w.y)) continue;
    const vrai = Math.random() < 0.5;
    const faux: [number, number][] = [[a, -b]];
    if (a !== b) faux.push([b, a]);
    const [ca, cb] = vrai ? [a, b] : un(faux);
    return vf(
      `Vrai ou faux : $\\vec{w} = ${comb(ca, cb)}$.`,
      vrai,
      `$${comb(a, b)}$ a pour coordonnées $${coVcVf(w)}$ : ce sont celles de $\\vec{w}$ lues sur le dessin, donc $\\vec{w} = ${comb(a, b)}$.`,
      flechesVf([["u", u, BLEU], ["v", v, ORANGE], ["w", w, VERT]]),
    );
  }
}
/** ★2 : les coordonnées de a u + b v. Pièges : le signe de b, abscisse et ordonnée échangées. */
function genVfCombCoordonnees() {
  for (;;) {
    const u = petitVf(), v = petitVf();
    const a = un([2, -1, -2, 3]), b = un([1, -1, 2]);
    const w = { x: a * u.x + b * v.x, y: a * u.y + b * v.y };
    const faux = [{ x: a * u.x - b * v.x, y: a * u.y - b * v.y }, { x: w.y, y: w.x }, { x: u.x + v.x, y: u.y + v.y }].filter((z) => z.x !== w.x || z.y !== w.y);
    if (!faux.length) continue;
    const vrai = Math.random() < 0.5;
    const z = vrai ? w : un(faux);
    return vf(
      `Vrai ou faux : $${comb(a, b)}$ a pour coordonnées $${coVcVf(z)}$.`,
      vrai,
      `On lit $\\vec{u}\\,${coVcVf(u)}$ et $\\vec{v}\\,${coVcVf(v)}$, puis on multiplie et on ajoute coordonnée par coordonnée : $${comb(a, b)}\\,${coVcVf(w)}$.`,
      flechesVf([["u", u, BLEU], ["v", v, ORANGE]]),
    );
  }
}

export const vecteurCombinaisonBank: TutorBankItemV4[] = [
  gabVfComb("2de_vecteur_combinaison_lineaire_tpl_vf_multiple", MC, 1, "Compare les déplacements de w et de u : combien de fois u, et dans quel sens ?", genVfCombMultiple),
  gabVfComb("2de_vecteur_combinaison_lineaire_tpl_vf_somme", MC, 1, "Lis les coordonnées de u et de v, ajoute-les, compare avec w.", genVfCombSomme),
  gabVfComb("2de_vecteur_combinaison_lineaire_tpl_vf_combinaison", MC, 2, "Calcule les coordonnées de la combinaison et compare avec celles de w.", genVfCombCombinaison),
  gabVfComb("2de_vecteur_combinaison_lineaire_tpl_vf_coordonnees", MC, 2, "Lis u et v sur le quadrillage, puis multiplie et ajoute coordonnée par coordonnée.", genVfCombCoordonnees),
  tpl("vecteur_combinaison_lineaire", 1, 1, "Multiplie chaque coordonnée, puis additionne.", () => {
    const { u, v } = base();
    const l = nz(-4, 4);
    const m = nz(-4, 4);
    const i = entre(0, 1);
    const r = l * u[i] + m * v[i];
    return court(`${DONNE()} ${V("u", u)} et ${V("v", v)}. On pose $\\vec{w} = ${comb(l, m)}$. ${un([`Quelle est ${i ? "l'ordonnée" : "l'abscisse"} de $\\vec{w}$ ?`, `Calcule ${i ? "l'ordonnée" : "l'abscisse"} de $\\vec{w}$.`, `Que vaut ${i ? "l'ordonnée" : "l'abscisse"} de $\\vec{w}$ ?`])}`, r, expl(DEF, `on applique la formule ${i ? "à l'ordonnée" : "à l'abscisse"}.`, `$${l} \\times ${pm(u[i])} + ${pm(m)} \\times ${pm(v[i])} = ${r}$.`, `${i ? "l'ordonnée" : "l'abscisse"} vaut $${r}$.`));
  }),
  tpl("vecteur_combinaison_lineaire", 2, 1, "Calcule séparément l'abscisse et l'ordonnée.", () => {
    const { u, v } = base();
    const l = nz(-4, 4);
    const m = nz(-4, 4);
    const x = l * u[0] + m * v[0];
    const y = l * u[1] + m * v[1];
    return qcm(`${DONNE()} ${V("u", u)} et ${V("v", v)}. ${un([`Quelles sont les coordonnées de $${comb(l, m)}$ ?`, `Que valent les coordonnées de $\\vec{w} = ${comb(l, m)}$ ?`, `Calcule les coordonnées de $\\vec{w} = ${comb(l, m)}$.`])}`, `$${co(x, y)}$`, [`$${co(y, x)}$`, `$${co(l * u[0] - m * v[0], l * u[1] - m * v[1])}$`, `$${co(u[0] + v[0], u[1] + v[1])}$`, `$${co(-x, -y)}$`, `$${co(x + 1, y)}$`, `$${co(x, y - 1)}$`], expl(DEF, "on calcule séparément les deux coordonnées.", `$${l} \\times ${pm(u[0])} + ${pm(m)} \\times ${pm(v[0])} = ${x}$ et $${l} \\times ${pm(u[1])} + ${pm(m)} \\times ${pm(v[1])} = ${y}$.`, `$\\vec{w}\\,${co(x, y)}$.`));
  }),
  tpl("vecteur_combinaison_lineaire", 3, 2, "Écris l'égalité sur une coordonnée : il ne reste qu'une inconnue.", () => {
    const { u, v } = base();
    const l = nz(-4, 4);
    const m = nz(-4, 4);
    const w = [l * u[0] + m * v[0], l * u[1] + m * v[1]];
    const inconnue = un(["a", "b"] as const);
    const ecr = inconnue === "a" ? `a\\vec{u} ${m < 0 ? "-" : "+"} ${Math.abs(m) === 1 ? "" : Math.abs(m)}\\vec{v}` : `${l === 1 ? "" : l === -1 ? "-" : l}\\vec{u} + b\\vec{v}`;
    const q = un([`Quelle est la valeur de $${inconnue}$ ?`, `Trouve le nombre $${inconnue}$.`, `Détermine $${inconnue}$.`]);
    return court(`${DONNE()} ${V("u", u)}, ${V("v", v)} et ${V("w", w)}. On sait que $\\vec{w} = ${ecr}$. ${q}`, inconnue === "a" ? l : m, expl(DEF, "on écrit l'égalité des abscisses, puis on résout.", inconnue === "a" ? `$a \\times ${pm(u[0])} + ${pm(m)} \\times ${pm(v[0])} = ${w[0]}$, donc $a = ${l}$.` : `$${l} \\times ${pm(u[0])} + b \\times ${pm(v[0])} = ${w[0]}$, donc $b = ${m}$.`, `$${inconnue} = ${inconnue === "a" ? l : m}$.`));
  }),
  tpl("vecteur_combinaison_lineaire", 4, 2, "Fais le chemin sur les côtés du parallélogramme, avec la relation de Chasles.", () => {
    const n = un(NOMS);
    const c = un(CAS);
    const x = vv(n[0], n[1]);
    const y = vv(n[0], n[3]);
    const j = ecrit(c.l[0], c.l[1], x, y);
    const faux = [ecrit(2, 2, x, y), ecrit(-2, 2, x, y), ecrit(2, -2, x, y), ecrit(-2, -2, x, y), ecrit(0, 2, x, y), ecrit(2, 0, x, y), ecrit(-2, 0, x, y), ecrit(0, -2, x, y)];
    return qcm(`$${n.join("")}$ est un parallélogramme. ${un(["Exprime", "Écris", "Décompose"])} $${c.t(n)}$ ${un(["en fonction de", "à l'aide de"])} $${x}$ et $${y}$.`, j, faux, expl("relation de Chasles : on peut décomposer un vecteur en passant par un point intermédiaire. Dans un parallélogramme, deux côtés opposés et de même sens donnent le même vecteur.", `${c.p}.`, `$${c.t(n)} = $ ${j}.`, `on obtient ${j}.`), figPara(n));
  }),
  tpl("vecteur_combinaison_lineaire", 5, 3, "Le milieu donne un coefficient un demi ; passe par le sommet qui permet de suivre les côtés.", () => {
    const n = un(NOMS);
    const x = vv(n[0], n[1]);
    const y = vv(n[0], n[3]);
    const c = un([
      { d: `$I$ est le milieu de $[${n[1]}${n[2]}]$`, v: vv(n[0], "I"), l: [2, 1], p: `$${vv(n[0], n[1])} + ${vv(n[1], "I")}$, avec $${vv(n[1], "I")} = \\dfrac{1}{2}${y}$` },
      { d: `$I$ est le milieu de $[${n[2]}${n[3]}]$`, v: vv(n[0], "I"), l: [1, 2], p: `$${vv(n[0], n[3])} + ${vv(n[3], "I")}$, avec $${vv(n[3], "I")} = \\dfrac{1}{2}${x}$` },
      { d: `$O$ est le centre du parallélogramme`, v: vv(n[0], "O"), l: [1, 1], p: `$\\dfrac{1}{2}${vv(n[0], n[2])}$` },
      { d: `$I$ est le milieu de $[${n[0]}${n[1]}]$`, v: vv("I", n[2]), l: [1, 2], p: `$${vv("I", n[1])} + ${vv(n[1], n[2])}$, avec $${vv("I", n[1])} = \\dfrac{1}{2}${x}$` },
      { d: `$I$ est le milieu de $[${n[0]}${n[3]}]$`, v: vv("I", n[2]), l: [2, 1], p: `$${vv("I", n[3])} + ${vv(n[3], n[2])}$, avec $${vv("I", n[3])} = \\dfrac{1}{2}${y}$` },
      { d: `$I$ est le milieu de $[${n[1]}${n[2]}]$`, v: vv(n[3], "I"), l: [2, -1], p: `$${vv(n[3], n[2])} + ${vv(n[2], "I")}$, avec $${vv(n[2], "I")} = -\\dfrac{1}{2}${y}$` },
      { d: `$I$ est le milieu de $[${n[2]}${n[3]}]$`, v: vv(n[1], "I"), l: [-1, 2], p: `$${vv(n[1], n[2])} + ${vv(n[2], "I")}$, avec $${vv(n[2], "I")} = -\\dfrac{1}{2}${x}$` },
    ]);
    const j = ecrit(c.l[0], c.l[1], x, y);
    const faux = [ecrit(2, 1, x, y), ecrit(1, 2, x, y), ecrit(1, 1, x, y), ecrit(2, -1, x, y), ecrit(-1, 2, x, y), ecrit(2, 2, x, y)];
    return qcm(`$${n.join("")}$ est un parallélogramme et ${c.d}. ${un(["Exprime", "Écris", "Décompose"])} $${c.v}$ ${un(["en fonction de", "à l'aide de"])} $${x}$ et $${y}$.`, j, faux, expl("relation de Chasles ; le milieu d'un segment partage son vecteur en deux moitiés.", "on suit un chemin le long des côtés.", `$${c.v} = $ ${c.p}.`, `on obtient ${j}.`), figPara(n));
  }),
  tpl("vecteur_combinaison_lineaire", 6, 3, "Deux équations, deux inconnues : élimine a ou b.", () => {
    for (;;) {
      const { u, v } = base();
      const a = nz(-4, 4);
      const b = nz(-4, 4);
      const w = [a * u[0] + b * v[0], a * u[1] + b * v[1]];
      const det = u[0] * v[1] - u[1] * v[0];
      if (Math.abs(det) > 12) continue;
      const q = un(["a", "b"] as const);
      return court(`${DONNE()} ${V("u", u)}, ${V("v", v)} et ${V("w", w)}. ${un(["On cherche les nombres $a$ et $b$ tels que", "Deux nombres $a$ et $b$ vérifient", "On veut écrire"])} $\\vec{w} = a\\vec{u} + b\\vec{v}$. ${un([`Quelle est la valeur de $${q}$ ?`, `Détermine $${q}$.`, `Que vaut $${q}$ ?`])}`, q === "a" ? a : b, expl(DEF, "on écrit le système donné par les abscisses et les ordonnées, puis on le résout.", `$${pm(u[0])}a + ${pm(v[0])}b = ${w[0]}$ et $${pm(u[1])}a + ${pm(v[1])}b = ${w[1]}$ donnent $a = ${nL(a)}$ et $b = ${nL(b)}$.`, `$${q} = ${q === "a" ? a : b}$.`));
    }
  }),
];
