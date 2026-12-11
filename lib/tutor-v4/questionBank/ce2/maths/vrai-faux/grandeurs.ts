// ⭐ 11/12/2026 — Vrai ou faux sur le dessin, fractions et grandeurs du CE2
// (fraction, monnaie, durées, masses, contenances, longueurs, périmètre).
// Voir outils-vf-ce2.ts. La valeur n'est jamais écrite sur le dessin.
import { gabVf, pick, piege, pile, rint, vf, type Q } from "./outils-vf-ce2";

// ─── FRACTIONS ─────────────────────────────────────────────────────────────
const NOMS_PART: Record<number, string> = { 2: "une moitié", 3: "un tiers", 4: "un quart", 5: "un cinquième", 6: "un sixième", 8: "un huitième" };
const frac = (n: number, d: number, model: "circle" | "bar") =>
  ({ kind: "fraction", model, fraction: { numerator: n, denominator: d }, display: { showLabel: false, showFraction: false, showParts: true } }) as const;
/** ★1 La fraction coloriée. Pièges : la partie blanche, coloriées sur blanches. */
function genFracLire(): Q {
  for (;;) {
    const d = pick([3, 4, 5, 6, 8]), n = rint(2, d - 1);
    const vrai = pile();
    const [a, b] = vrai ? [n, d] : pick([[d - n, d], [n, d - n], [n, d + 1]] as const);
    if (!vrai && a === n && b === d) continue;
    return vf(`Vrai ou faux : on a colorié ${a}/${b}.`, vrai,
      `${d} parts égales, ${n} coloriées : ${n}/${d}.`, frac(n, d, pick(["circle", "bar"])));
  }
}
/** ★1 Le nom de l'unité de fraction. Piège : le nombre de parts ± 1. */
function genFracUnite(): Q {
  const d = pick([2, 3, 4, 5, 6, 8]);
  const vrai = pile();
  const dit = vrai ? d : pick([2, 3, 4, 5, 6, 8].filter((x) => x !== d && Math.abs(x - d) <= 2));
  return vf(`Vrai ou faux : la part coloriée est ${NOMS_PART[dit]}.`, vrai,
    `${d} parts égales : une part, c'est ${NOMS_PART[d]}.`, frac(1, d, pick(["circle", "bar"])));
}
/** ★2 Comparer 1/a et 1/b sur deux bandes. Piège : « 5 > 3 donc 1/5 > 1/3 ». */
function genFracComparer(): Q {
  const a = pick([2, 3, 4]), b = pick([5, 6, 8]);
  const [x, y] = pile() ? [a, b] : [b, a];
  return vf(`Vrai ou faux : 1/${x} est plus grand que 1/${y}.`, x < y,
    `Plus on coupe en parts, plus chaque part est petite : 1/${Math.min(x, y)} > 1/${Math.max(x, y)}.`,
    { kind: "fraction", model: "compare", fractions: [{ numerator: 1, denominator: x }, { numerator: 1, denominator: y }], display: { showLabel: false, showFraction: false, showParts: true } });
}

// ─── MONNAIE ───────────────────────────────────────────────────────────────
const VAL: Record<string, number> = { "10c": 10, "20c": 20, "50c": 50, "1e": 100, "2e": 200, "5e": 500, "10e": 1000, "20e": 2000 };
const prix = (cts: number) => (cts % 100 ? `${Math.floor(cts / 100)},${String(cts % 100).padStart(2, "0")} €` : `${cts / 100} €`);
/** ★1 La somme en euros. Pièges : le nombre de pièces et billets, ± 1, ± 5. */
function genMonnaieEuros(): Q {
  for (;;) {
    const sortes = [...new Set([pick(["10e", "5e"]), pick(["5e", "2e"]), pick(["2e", "1e"])])];
    const el = sortes.map((v) => ({ valeur: v, nombre: rint(1, 3) }));
    const cts = el.reduce((s, e) => s + VAL[e.valeur] * e.nombre, 0), nb = el.reduce((s, e) => s + e.nombre, 0);
    if (cts > 4000) continue;
    const juste = cts / 100, vrai = pile();
    const dit = vrai ? juste : piege(juste, [nb, juste + 1, juste - 1, juste + 5, juste - 5]);
    return vf(`Vrai ou faux : il y a ${dit} € en tout.`, vrai,
      `On ajoute les valeurs, pas le nombre de pièces : ${el.map((e) => `${e.nombre} × ${VAL[e.valeur] / 100} €`).join(" + ")} = ${juste} €.`, { kind: "monnaie", elements: el });
  }
}
/** ★2 Euros et centimes, écrits avec la virgule. Pièges : 3,07 pour 3,70, les centimes oubliés. */
function genMonnaieVirgule(): Q {
  for (;;) {
    const el = [{ valeur: pick(["2e", "1e"]), nombre: rint(1, 2) }, { valeur: "50c", nombre: rint(0, 1) }, { valeur: pick(["20c", "10c"]), nombre: rint(1, 2) }].filter((e) => e.nombre > 0);
    const cts = el.reduce((s, e) => s + VAL[e.valeur] * e.nombre, 0), c = cts % 100;
    if (c === 0) continue;
    const vrai = pile();
    const fauxCts = pick([Math.floor(cts / 100) * 100 + c / 10, Math.floor(cts / 100) * 100, cts + 10, cts - 10].filter((x) => x !== cts && x > 0));
    return vf(`Vrai ou faux : il y a ${prix(vrai ? cts : fauxCts)}.`, vrai,
      `Les euros : ${Math.floor(cts / 100)} €. Les centimes : ${c} c. En tout : ${prix(cts)}.`, { kind: "monnaie", elements: el });
  }
}

// ─── DURÉES ────────────────────────────────────────────────────────────────
const heure = (h: number, m: number) => (m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`);
const horloge = (h: number, m: number) => ({ kind: "duree", variant: "horloge", time: { hour: h, minute: m }, display: { showNumbers: true, showMinuteTicks: true, showDigital: false } }) as const;
/** ★1 Heures pile, et quart, et demie, moins le quart. Pièges : l'heure d'après, les aiguilles échangées. */
function genHeure(): Q {
  for (;;) {
    const h = rint(1, 11), m = pick([0, 15, 30, 45]);
    const vrai = pile();
    const [fh, fm] = pick([[h + 1, m], [m ? m / 5 : h, h * 5], [h, m === 0 ? 30 : 0]] as const);
    if (!vrai && ((fh === h && fm === m) || fh > 12 || fh < 1 || fm >= 60)) continue;
    return vf(`Vrai ou faux : il est ${vrai ? heure(h, m) : heure(fh, fm)}.`, vrai,
      `La petite aiguille donne l'heure : ${h} h${m >= 30 ? " passées" : ""}. La grande donne les minutes : ${m}. Il est ${heure(h, m)}.`, horloge(h, m));
  }
}
/** ★2 Minutes de 5 en 5. Piège : lire le nombre montré (« 4 » au lieu de 20 min). */
function genMinutes(): Q {
  for (;;) {
    const h = rint(1, 11), m = 5 * rint(1, 11);
    if (m % 15 === 0) continue;
    const vrai = pile();
    const fm = pick([m / 5, m + 5, m - 5]);
    return vf(`Vrai ou faux : il est ${heure(h, vrai ? m : fm)}.`, vrai,
      `La grande aiguille montre le ${m / 5} : ${m / 5} × 5 = ${m} minutes. Il est ${heure(h, m)}.`, horloge(h, m));
  }
}
/** ★2 Durée entre deux horloges (heures entières). Pièges : l'heure de fin, ± 1. */
function genDuree(): Q {
  const h = rint(1, 8), d = rint(2, 4), m = pick([0, 30]);
  const vrai = pile();
  const dit = vrai ? d : piege(d, [h + d, d + 1, d - 1]);
  return vf(`Vrai ou faux : il s'est passé ${dit} heures.`, vrai, `De ${heure(h, m)} à ${heure(h + d, m)} : ${d} heures.`,
    { kind: "duree", variant: "double_horloge", start: { hour: h, minute: m, label: "début" }, end: { hour: h + d, minute: m, label: "fin" }, display: { showNumbers: true, showMinuteTicks: true, showDigital: false } });
}

// ─── MASSES, CONTENANCES, LONGUEURS : l'unité qui va ─────────────────────
export const MASSES = [
  { label: "la pomme", icon: "🍎", g: 150 }, { label: "la fraise", icon: "🍓", g: 20 }, { label: "la pastèque", icon: "🍉", g: 3000 },
  { label: "le chat", icon: "🐱", g: 4000 }, { label: "le cartable", icon: "🎒", g: 2000 }, { label: "la plume", icon: "🪶", g: 1 },
  { label: "le ballon", icon: "🎈", g: 5 }, { label: "l'ananas", icon: "🍍", g: 1000 }, { label: "la banane", icon: "🍌", g: 120 },
] as const;
const nomSeul = (l: string) => l.replace(/^(la |le |l')/, "");
const masseTexte = (g: number) => (g >= 1000 ? { v: g / 1000, u: "kg" } : { v: g, u: "g" });
/** ★1 Sur la balance, qui est le plus lourd ? Piège : le plus gros n'est pas le plus lourd. */
function genBalance(): Q {
  const a = pick(MASSES); const b = pick(MASSES.filter((x) => x.g !== a.g));
  const [g, d] = pile() ? [a, b] : [b, a];
  return vf(`Vrai ou faux : ${a.label} est plus lourd${/^la /.test(a.label) ? "e" : ""} que ${b.label}.`, a.g > b.g,
    `Le plateau le plus bas porte le plus lourd : ${a.g > b.g ? a.label : b.label}.`,
    { kind: "masse", variant: "balance", gauche: { label: nomSeul(g.label), icon: g.icon, grammes: g.g }, droite: { label: nomSeul(d.label), icon: d.icon, grammes: d.g }, display: { showMasses: false, showLabels: true, showComparison: false } });
}
/** ★1 g ou kg ? Piège : la bonne valeur dans l'autre unité. */
function genMasseUnite(): Q {
  const o = pick(MASSES.filter((x) => x.g >= 20));
  const { v, u } = masseTexte(o.g), vrai = pile();
  return vf(`Vrai ou faux : ${o.label} pèse ${v} ${vrai ? u : u === "kg" ? "g" : "kg"}.`, vrai,
    `${o.label.charAt(0).toUpperCase() + o.label.slice(1)} pèse environ ${v} ${u}.`, { kind: "masse", variant: "objets", objets: [{ label: nomSeul(o.label), icon: o.icon }], display: { showMasses: false, showLabels: true } });
}
export const CONTENANCES = [
  { label: "le seau", icon: "🪣", v: 10, u: "L" }, { label: "la baignoire", icon: "🛁", v: 150, u: "L" }, { label: "le verre", icon: "🥛", v: 20, u: "cL" },
  { label: "la tasse", icon: "☕", v: 25, u: "cL" }, { label: "le biberon", icon: "🍼", v: 25, u: "cL" }, { label: "la théière", icon: "🫖", v: 1, u: "L" },
] as const;
/** ★1 L ou cL ? Piège : la bonne valeur dans l'autre unité. */
function genContenanceUnite(): Q {
  const o = pick(CONTENANCES), vrai = pile();
  return vf(`Vrai ou faux : ${o.label} contient ${o.v} ${vrai ? o.u : o.u === "L" ? "cL" : "L"}.`, vrai,
    `${o.label.charAt(0).toUpperCase() + o.label.slice(1)} contient environ ${o.v} ${o.u}.`, { kind: "contenance", variant: "objets", objets: [{ label: nomSeul(o.label), icon: o.icon }], display: { showContenances: false, showLabels: true } });
}
export const LONGUEURS = [
  { quoi: "livre", label: "le livre", v: 25, u: "cm" }, { quoi: "voiture", label: "la voiture", v: 4, u: "m" }, { quoi: "maison", label: "la maison", v: 10, u: "m" },
  { quoi: "cle", label: "la clé", v: 6, u: "cm" }, { quoi: "bateau", label: "le bateau", v: 8, u: "m" }, { quoi: "cartable", label: "le cartable", v: 40, u: "cm" },
  { quoi: "tasse", label: "la tasse", v: 10, u: "cm" }, { quoi: "arbre", label: "l'arbre", v: 12, u: "m" },
] as const;
/** ★1 cm ou m ? Piège : la bonne valeur dans l'autre unité (ou en km). */
function genLongueurUnite(): Q {
  const o = pick(LONGUEURS), vrai = pile();
  return vf(`Vrai ou faux : ${o.label} mesure ${o.v} ${vrai ? o.u : o.u === "m" ? pick(["cm", "km"]) : "m"}.`, vrai,
    `${o.label.charAt(0).toUpperCase() + o.label.slice(1)} mesure environ ${o.v} ${o.u}.`, { kind: "objets", mode: "couleur", elements: [{ quoi: o.quoi, label: nomSeul(o.label) }] });
}
/** ★1 Deux bandes décalées : laquelle est la plus longue ? Piège : celle qui va le plus loin. */
function genBandes(): Q {
  for (;;) {
    const a = rint(3, 8), b = rint(3, 8);
    if (a === b) continue;
    const da = rint(0, 4), db = rint(0, 4);
    const cells: [number, number][] = [];
    for (let k = 0; k < a; k++) cells.push([1, 1 + da + k]);
    for (let k = 0; k < b; k++) cells.push([3, 1 + db + k]);
    const cols = Math.max(da + a, db + b) + 2;
    const haut = pile();
    return vf(`Vrai ou faux : la bande du ${haut ? "haut" : "bas"} est plus longue.`, haut ? a > b : b > a,
      `On compte les carreaux : en haut ${a}, en bas ${b}. Peu importe où la bande commence.`,
      { kind: "figure_libre", size: { cellSize: Math.min(30, Math.floor(320 / cols)), padding: 8 }, grid: { rows: 5, cols, filledCells: cells }, display: { showGrid: true, showFilled: true, showPerimeter: false } });
  }
}

// ─── PÉRIMÈTRE sur quadrillage ─────────────────────────────────────────────
type C = [number, number];
const rect = (w: number, h: number, dc = 0): C[] => { const t: C[] = []; for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) t.push([r + 1, c + 1 + dc]); return t; };
export const perim = (s: readonly C[]) => { const k = new Set(s.map(([r, c]) => `${r},${c}`)); return s.reduce((p, [r, c]) => p + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([x, y]) => !k.has(`${r + x},${c + y}`)).length, 0); };
const grille = (cells: C[]) => {
  const rows = Math.max(...cells.map((k) => k[0])) + 2, cols = Math.max(...cells.map((k) => k[1])) + 2;
  return { kind: "figure_libre", size: { cellSize: Math.min(30, Math.floor(320 / cols)), padding: 8 }, grid: { rows, cols, filledCells: cells }, display: { showGrid: true, showFilled: true, showPerimeter: true } } as const;
};
const sansCoin = (w: number, h: number, dc = 0) => rect(w, h, dc).filter(([r, c]) => !(r === 1 && c === w + dc));
/** ★1 Le périmètre d'un rectangle en côtés de carreau. Pièges : l'aire, la moitié du tour. */
function genPerimRect(): Q {
  for (;;) {
    const w = rint(2, 6), h = rint(1, 4);
    if (w * h === 2 * (w + h)) continue;
    const juste = 2 * (w + h), vrai = pile();
    const dit = vrai ? juste : piege(juste, [w * h, w + h, 2 * w + h]);
    return vf(`Vrai ou faux : le périmètre fait ${dit} côtés de carreau.`, vrai,
      `On fait le tour : ${w} + ${h} + ${w} + ${h} = ${juste} côtés de carreau. ${w * h} carreaux, c'est l'aire.`, grille(rect(w, h)));
  }
}
/** ★2 Un coin enlevé ne change pas le périmètre. Pièges : − 2, l'aire. */
function genPerimCoin(): Q {
  const w = rint(3, 6), h = rint(2, 4), cells = sansCoin(w, h), juste = perim(cells), vrai = pile();
  const dit = vrai ? juste : piege(juste, [juste - 2, juste - 1, cells.length]);
  return vf(`Vrai ou faux : le périmètre fait ${dit} côtés de carreau.`, vrai,
    `Le coin enlevé : 2 côtés en moins, 2 côtés en plus. Le tour fait ${juste} côtés de carreau.`, grille(cells));
}
/** ★2 Deux figures, même périmètre ? Piège : même aire ⇒ même périmètre. */
function genPerimComparer(): Q {
  const coin = pile();
  for (;;) {
    const w = rint(2, 6), h = rint(2, 4);
    const a = rect(w, h), aire = w * h;
    const autres = [1, 2, 3, 4].filter((k) => aire % k === 0 && aire / k <= 7 && k !== h && !(k === w && aire / k === h));
    if (!coin && !autres.length) continue;
    const k = coin ? h : pick(autres);
    const b = coin ? sansCoin(w, h, w + 1) : rect(aire / k, k, w + 1);
    if (b.some(([, c]) => c > 14)) continue;
    const vrai = perim(a) === perim(b);
    return vf(`Vrai ou faux : les deux figures ont le même périmètre.`, vrai,
      `On fait le tour de chaque figure : ${perim(a)} et ${perim(b)} côtés de carreau.`, grille([...a, ...b]));
  }
}

const g = gabVf;
export const vfFraction = [
  g("ce2_fraction_lire_tpl_vf_coloriee", "fraction", "ce2_fraction_lire", 1, "En bas : les parts en tout. En haut : les parts coloriées.", genFracLire),
  g("ce2_fraction_unite_tpl_vf_nom", "fraction", "ce2_fraction_unite", 1, "Compte les parts égales.", genFracUnite),
  g("ce2_fraction_comparer_tpl_vf_bandes", "fraction", "ce2_fraction_comparer", 2, "Regarde la taille des parts sur les bandes.", genFracComparer),
];
export const vfMonnaie = [
  g("ce2_monnaie_additionner_tpl_vf_euros", "monnaie", "ce2_monnaie_additionner", 1, "Ajoute les valeurs, pas le nombre de pièces.", genMonnaieEuros),
  g("ce2_monnaie_ecriture_virgule_tpl_vf_centimes", "monnaie", "ce2_monnaie_ecriture_virgule", 2, "Les euros avant la virgule, les centimes après.", genMonnaieVirgule),
];
export const vfDuree = [
  g("ce2_duree_lire_heure_tpl_vf_horloge", "duree", "ce2_duree_lire_heure", 1, "Petite aiguille : l'heure. Grande : les minutes.", genHeure),
  g("ce2_duree_positionner_aiguilles_tpl_vf_minutes", "duree", "ce2_duree_positionner_aiguilles", 2, "Chaque nombre de la grande aiguille vaut 5 minutes.", genMinutes),
  g("ce2_duree_calculer_tpl_vf_deux_horloges", "duree", "ce2_duree_calculer", 2, "Compte les heures du début à la fin.", genDuree),
];
export const vfMasse = [
  g("ce2_masse_comparer_tpl_vf_balance", "masse", "ce2_masse_comparer", 1, "Le plateau qui descend porte le plus lourd.", genBalance),
  g("ce2_masse_choisir_unite_tpl_vf_unite", "masse", "ce2_masse_choisir_unite", 1, "Léger : en g. Lourd : en kg.", genMasseUnite),
];
export const vfContenance = [
  g("ce2_contenance_unites_tpl_vf_unite", "contenance", "ce2_contenance_unites", 1, "Petit récipient : cL. Grand : L.", genContenanceUnite),
];
export const vfLongueur = [
  g("ce2_longueur_choisir_unite_tpl_vf_unite", "longueur", "ce2_longueur_choisir_unite", 1, "Petit objet : cm. Grand : m.", genLongueurUnite),
  g("ce2_longueur_comparer_tpl_vf_bandes", "longueur", "ce2_longueur_comparer", 1, "Compte les carreaux de chaque bande.", genBandes),
];
export const vfPerimetre = [
  g("ce2_perimetre_rectangle_tpl_vf_tour", "perimetre", "ce2_perimetre_rectangle", 1, "Fais le tour : compte les côtés de carreau.", genPerimRect),
  g("ce2_perimetre_polygone_tpl_vf_coin", "perimetre", "ce2_perimetre_polygone", 2, "Compte les côtés de carreau tout autour.", genPerimCoin),
  g("ce2_perimetre_comparer_tpl_vf_deux", "perimetre", "ce2_perimetre_comparer", 2, "Fais le tour de chaque figure.", genPerimComparer),
];
