// ⭐ 11/12/2026 — Vrai ou faux sur le dessin, géométrie, repérage, données,
// algorithmique et problèmes du CE2. Voir outils-vf-ce2.ts.
import { aCompter, chose, gabVf, pick, piege, pile, rint, vf, type Q } from "./outils-vf-ce2";

// ─── FIGURES PLANES : carré, rectangle, losange (les codages sont dessinés) ──
type Fig = "carré" | "rectangle" | "losange";
function figure(f: Fig) {
  const cx = 150, cy = 115;
  if (f === "losange") {
    const a = rint(55, 75), b = rint(85, 120);
    return { kind: "quadrilatere", points: { A: { x: cx, y: cy - a }, B: { x: cx + b, y: cy }, C: { x: cx, y: cy + a }, D: { x: cx - b, y: cy } },
      display: { showPoints: true, showLabels: false, showSides: false }, marks: { equalSides: [["AB", "BC"], ["BC", "CD"], ["CD", "DA"]] } } as const;
  }
  const w = f === "carré" ? rint(110, 140) : rint(170, 220), h = f === "carré" ? w : rint(80, 120);
  return { kind: "quadrilatere", points: { A: { x: cx - w / 2, y: cy - h / 2 }, B: { x: cx + w / 2, y: cy - h / 2 }, C: { x: cx + w / 2, y: cy + h / 2 }, D: { x: cx - w / 2, y: cy + h / 2 } },
    display: { showPoints: true, showLabels: false, showSides: false },
    marks: { rightAnglesAt: ["A", "B", "C", "D"], ...(f === "carré" ? { equalSides: [["AB", "BC"], ["BC", "CD"], ["CD", "DA"]] } : {}) } } as const;
}
/** ★1 carré ou rectangle ? Piège : un carré EST un rectangle… mais un rectangle n'est pas un carré. */
function genCarreRect(): Q {
  const f = pick(["carré", "rectangle"] as const), dit = f === "carré" ? "carré" : pick(["carré", "rectangle"] as const);
  // Sur un carré on ne demande pas « rectangle » : vrai, mais trop subtil au CE2.
  if (f === "carré" && pile()) return genCarreRectFaux();
  return vf(`Vrai ou faux : cette figure est un ${dit}.`, f === dit,
    f === "carré" ? "4 angles droits et 4 côtés égaux : un carré (c'est aussi un rectangle)." : "4 angles droits, mais les côtés ne sont pas tous égaux : un rectangle, pas un carré.", figure(f));
}
function genCarreRectFaux(): Q {
  return vf(`Vrai ou faux : cette figure est un losange.`, false, "4 angles droits : c'est un carré.", figure("rectangle"));
}
/** ★2 Le losange : 4 côtés égaux, pas d'angle droit. Piège : « un carré penché ». */
function genLosange(): Q {
  const f = pick(["losange", "losange", "carré", "rectangle"] as const);
  const dit = f === "carré" ? "carré" : pick(["losange", "carré"] as const);
  const vrai = f === dit;
  return vf(`Vrai ou faux : cette figure est un ${dit}.`, vrai,
    f === "losange" ? "4 côtés égaux, aucun angle droit : un losange, pas un carré." : f === "carré" ? "4 côtés égaux et 4 angles droits : un carré (c'est aussi un losange)." : "Les côtés ne sont pas tous égaux : ni carré, ni losange.", figure(f));
}

// ─── ANGLES ────────────────────────────────────────────────────────────────
const angle = (d: number) => ({ kind: "angle", angle: { angleDeg: d, display: { showLabels: false, showMeasure: false, showArc: true, showRightAngle: false } } }) as const;
/** ★1 Droit ou pas ? Angles nets (45°, 60°, 120°, 135°), jamais presque droits. */
function genAngleDroit(): Q {
  const d = pile() ? 90 : pick([45, 60, 120, 135]);
  return vf(`Vrai ou faux : cet angle est droit.`, d === 90, d === 90 ? "Le coin de l'équerre s'y pose juste : angle droit." : `Le coin de l'équerre ne s'y pose pas : l'angle est ${d < 90 ? "plus petit" : "plus grand"} qu'un angle droit.`, angle(d));
}
/** ★2 Plus grand ou plus petit qu'un angle droit ? */
function genAngleCompare(): Q {
  const d = pick([30, 45, 60, 120, 135, 150]), dit = pick(["plus grand", "plus petit"] as const);
  return vf(`Vrai ou faux : cet angle est ${dit} qu'un droit.`, dit === "plus grand" ? d > 90 : d < 90,
    `On pose l'équerre : l'angle est ${d > 90 ? "plus ouvert" : "moins ouvert"} qu'un angle droit.`, angle(d));
}

// ─── SOLIDES ───────────────────────────────────────────────────────────────
const solide = (s: string) => ({ kind: "solide_3d", solide: s, ...(s === "pave_droit" ? { dimensions: { longueur: 5, largeur: 3, hauteur: 2 } } : {}) }) as const;
const NOM_SOLIDE: Record<string, string> = { cube: "un cube", pave_droit: "un pavé", pyramide: "une pyramide", cylindre: "un cylindre", cone: "un cône", boule: "une boule" };
/** ★1 Quel solide ? Pièges : cube ↔ pavé, pyramide ↔ cône, cylindre ↔ cône. */
function genSolideNom(): Q {
  const s = pick(Object.keys(NOM_SOLIDE));
  const voisin: Record<string, string[]> = { cube: ["pave_droit"], pave_droit: ["cube"], pyramide: ["cone"], cone: ["pyramide", "cylindre"], cylindre: ["cone"], boule: ["cylindre"] };
  const dit = pile() ? s : pick(voisin[s]);
  return vf(`Vrai ou faux : ce solide est ${NOM_SOLIDE[dit]}.`, dit === s, `C'est ${NOM_SOLIDE[s]}.`, solide(s));
}
/** ★1 Nombre de faces. Piège : seulement les faces qu'on voit (3), les sommets (8). */
function genFaces(): Q {
  const s = pick(["cube", "pave_droit", "pyramide"] as const), juste = s === "pyramide" ? 5 : 6;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, s === "pyramide" ? [4, 3, 6] : [3, 8, 4]);
  return vf(`Vrai ou faux : ce solide a ${dit} faces.`, vrai,
    s === "pyramide" ? "La base carrée et 4 triangles : 5 faces. Une face est cachée derrière." : "Haut, bas, devant, derrière, gauche, droite : 6 faces. On n'en voit que 3.", solide(s));
}

// ─── SYMÉTRIE ──────────────────────────────────────────────────────────────
type P = { x: number; y: number };
const FORMES: P[][] = [
  [{ x: 0, y: 0 }, { x: 0, y: 4 }, { x: 2, y: 4 }, { x: 2, y: 3 }, { x: 1, y: 3 }, { x: 1, y: 0 }],
  [{ x: 0, y: 0 }, { x: 0, y: 3 }, { x: 3, y: 0 }],
  [{ x: 0, y: 1 }, { x: 0, y: 3 }, { x: 3, y: 4 }, { x: 2, y: 1 }],
  [{ x: 0, y: 0 }, { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 1, y: 4 }, { x: 3, y: 4 }, { x: 3, y: 3 }, { x: 2, y: 3 }, { x: 2, y: 0 }],
];
const miroir = (p: P, ax: number): P => ({ x: 2 * ax - p.x, y: p.y });
const trans = (pts: P[], dx: number, dy = 0) => pts.map((p) => ({ x: p.x + dx, y: p.y + dy }));
/** ★1 Image symétrique ou simple glissement ? Pièges : la figure glissée (pas retournée), décalée d'un carreau. */
function genSymetrique(): Q {
  const ax = 5, f = pick(FORMES), larg = Math.max(...f.map((p) => p.x));
  const src = trans(f, ax - 1 - larg - rint(0, 1), rint(1, 2));
  const m = src.map((p) => miroir(p, ax));
  const cas = pick(["juste", "juste", "glisse", "decale"] as const);
  const minX = Math.min(...src.map((p) => p.x)), maxX = Math.max(...src.map((p) => p.x));
  const img = cas === "juste" ? m : cas === "glisse" ? trans(src, 2 * ax - maxX - minX) : trans(m, 1);
  return vf(`Vrai ou faux : les deux figures sont symétriques.`, cas === "juste",
    cas === "juste" ? "Pliée sur l'axe, la figure tombe pile sur l'autre." : cas === "glisse" ? "La figure a glissé sans se retourner : ce n'est pas son symétrique." : "Chaque point doit être à la même distance de l'axe : ici, un carreau de trop.",
    { kind: "transformation", transformation: "symetrie_axiale", grid: { rows: 8, cols: 10 }, source: { points: src, color: "#2563eb" }, image: { points: img, color: "#16a34a" }, axis: { type: "vertical", x: ax }, display: { showGrid: true, showLabels: false, showPoints: false, showDashedLinks: false } });
}
/** ★1 La droite est-elle un axe de symétrie de la figure ? Piège : une droite au milieu d'une figure pas symétrique. */
function genAxe(): Q {
  const SYM: P[][] = [
    [{ x: -2, y: 0 }, { x: -2, y: 3 }, { x: 0, y: 5 }, { x: 2, y: 3 }, { x: 2, y: 0 }], // maison
    [{ x: -1, y: 0 }, { x: -1, y: 3 }, { x: -3, y: 3 }, { x: 0, y: 6 }, { x: 3, y: 3 }, { x: 1, y: 3 }, { x: 1, y: 0 }], // flèche
    [{ x: -3, y: 4 }, { x: 3, y: 4 }, { x: 3, y: 2 }, { x: 1, y: 2 }, { x: 1, y: 0 }, { x: -1, y: 0 }, { x: -1, y: 2 }, { x: -3, y: 2 }], // T
  ];
  const ax = 5;
  const cas = pick(["juste", "juste", "decale", "tordu"] as const);
  let pts = pick(SYM);
  if (cas === "tordu") pts = pts.map((p, i) => (i === 1 ? { x: p.x, y: p.y + 1 } : p));
  const src = trans(pts, ax + (cas === "decale" ? pick([-1, 1]) : 0), 1);
  return vf(`Vrai ou faux : la droite est un axe de symétrie.`, cas === "juste",
    cas === "juste" ? "Pliée sur la droite, les deux moitiés se superposent." : "Pliée sur la droite, les deux moitiés ne se superposent pas.",
    { kind: "transformation", transformation: "symetrie_axiale", grid: { rows: 8, cols: 10 }, source: { points: src, color: "#2563eb", fill: "rgba(37, 99, 235, 0.10)" }, axis: { type: "vertical", x: ax }, display: { showGrid: true, showLabels: false, showPoints: false, showDashedLinks: false } });
}

// ─── REPÉRAGE ──────────────────────────────────────────────────────────────
/** ★1 Les coordonnées d'un point (colonne, puis ligne). Piège : (ligne ; colonne). */
function genCoord(): Q {
  for (;;) {
    const x = rint(1, 6), y = rint(1, 6);
    if (x === y) continue;
    const vrai = pile();
    const [a, b] = vrai ? [x, y] : pick([[y, x], [x + 1, y], [x, y - 1]] as const);
    if (b < 0 || a > 7) continue;
    return vf(`Vrai ou faux : A est au point (${a} ; ${b}).`, vrai, `D'abord la colonne : ${x}. Puis la ligne : ${y}. A est en (${x} ; ${y}).`,
      { kind: "reperage", grid: { rows: 7, cols: 7 }, display: { showGrid: true, showAxes: true, showCoordinates: false, showPointLabels: true }, points: [{ x, y, label: "A", color: "#2563eb" }] });
  }
}

// ─── DONNÉES ───────────────────────────────────────────────────────────────
const CAT = ["pommes", "fraises", "bananes", "oranges"];
function barres() {
  for (;;) {
    const v = CAT.map(() => rint(1, 9));
    const max = Math.max(...v);
    if (v.filter((x) => x === max).length > 1) continue;
    return { v, canvas: { kind: "stat_graph", graphType: "barres", data: CAT.map((l, i) => ({ label: l, value: v[i] })), display: { showValues: false, showAxis: true, step: 1, axeY: "enfants" } } as const };
  }
}
/** ★1 Lire une barre. Pièges : la barre voisine, ± 1. */
function genBarre(): Q {
  const { v, canvas } = barres(), i = rint(0, 3), vrai = pile();
  const dit = vrai ? v[i] : piege(v[i], [v[(i + 1) % 4], v[i] + 1, v[i] - 1]);
  return vf(`Vrai ou faux : ${dit} enfants préfèrent les ${CAT[i]}.`, vrai, `La barre des ${CAT[i]} s'arrête au ${v[i]}.`, canvas);
}
/** ★1 Le plus choisi. Piège : la deuxième barre. */
function genPlusChoisi(): Q {
  const { v, canvas } = barres(), max = Math.max(...v), iMax = v.indexOf(max);
  const deux = v.indexOf(Math.max(...v.filter((x, j) => j !== iMax)));
  const i = pile() ? iMax : pile() ? deux : rint(0, 3);
  return vf(`Vrai ou faux : les ${CAT[i]} sont les plus choisies.`, i === iMax, `La plus haute barre : les ${CAT[iMax]}.`, canvas);
}
/** ★2 Combien de plus ? Pièges : la somme, ± 1. */
function genDePlus(): Q {
  for (;;) {
    const i = rint(0, 3), j = (i + rint(1, 3)) % 4, a = rint(3, 9), b = rint(1, 8);
    if (a <= b) continue;
    const juste = a - b, vrai = pile();
    const dit = vrai ? juste : piege(juste, [a + b, juste + 1, juste - 1]);
    const canvas = { kind: "stat_graph", graphType: "barres", data: [{ label: CAT[i], value: a }, { label: CAT[j], value: b }], display: { showValues: false, showAxis: true, step: 1, axeY: "enfants" } } as const;
    return vf(`Vrai ou faux : les ${CAT[i]} ont ${dit} voix de plus.`, vrai, `${a} − ${b} = ${juste} voix de plus.`, canvas);
  }
}

// ─── ALGORITHMIQUE ─────────────────────────────────────────────────────────
const DRAPEAU = { type: "event", text: "quand le drapeau vert est cliqué" } as const;
const avance = (n: number) => ({ type: "move", text: `avancer de ${n} case${n > 1 ? "s" : ""}`, value: n }) as const;
const prog = (blocks: unknown[]) => ({ kind: "scratch", title: "Le programme", blocks: [DRAPEAU, ...blocks], display: { showSprite: true, compact: true } }) as const;
/** ★1 Une suite de blocs « avancer ». Piège : un bloc oublié. */
function genSequence(): Q {
  const ns = Array.from({ length: rint(2, 3) }, () => rint(1, 4)), tot = ns.reduce((a, b) => a + b, 0), vrai = pile();
  const dit = vrai ? tot : piege(tot, [tot - ns[ns.length - 1], tot + 1, tot - 1]);
  return vf(`Vrai ou faux : le robot avance de ${dit} cases.`, vrai, `On ajoute les blocs : ${ns.join(" + ")} = ${tot} cases.`, prog(ns.map(avance)));
}
/** ★1 Répéter k fois. Piège : le corps compté une seule fois, k + n. */
function genRepeter(): Q {
  const k = rint(2, 4), n = rint(2, 3), tot = k * n, vrai = pile();
  const dit = vrai ? tot : piege(tot, [n, k + n, tot + n]);
  return vf(`Vrai ou faux : le robot avance de ${dit} cases.`, vrai, `Le bloc est répété ${k} fois : ${k} × ${n} = ${tot} cases.`,
    prog([{ type: "repeat", text: `répéter ${k} fois`, times: k, children: [avance(n)] }]));
}

// ─── PROBLÈMES : choisir l'opération sur le dessin ─────────────────────────
/** ★1 Paquets égaux → ×, deux sortes → +. Piège : l'autre opération. */
function genOperation(): Q {
  const egaux = pile(), f = chose();
  if (egaux) {
    const k = rint(2, 4), n = rint(2, 5), op = pick(["×", "+"]);
    return vf(`Vrai ou faux : en tout, c'est ${k} ${op} ${n} ${f.mots}.`, op === "×",
      `${k} paquets de ${n} : ${k} × ${n} = ${k * n}. (${k} + ${n} = ${k + n}, c'est faux.)`, aCompter(Array.from({ length: k }, () => ({ quoi: f.quoi, nombre: n })), k > 3 ? 2 : k));
  }
  const g = chose([f.quoi]);
  const a = rint(2, 9), b = rint(2, 9), op = pick(["×", "+"]);
  return vf(`Vrai ou faux : en tout, c'est ${a} ${op} ${b} objets.`, op === "+",
    `Deux tas différents : on ajoute, ${a} + ${b} = ${a + b}.`, aCompter([{ quoi: f.quoi, nombre: a, label: f.mots }, { quoi: g.quoi, nombre: b, label: g.mots }], 2));
}

const g = gabVf;
export const vfFigures = [
  g("ce2_figure_reconnaitre_tpl_vf_carre_rectangle", "figures_planes", "ce2_figure_reconnaitre", 1, "Regarde les codages : angles droits, côtés égaux.", genCarreRect),
  g("ce2_figure_losange_tpl_vf_losange", "figures_planes", "ce2_figure_losange", 2, "Un losange : 4 côtés égaux.", genLosange),
];
export const vfDroitesAngles = [
  g("ce2_angle_droit_tpl_vf_equerre", "droites_angles", "ce2_angle_droit", 1, "Pose le coin de ton équerre.", genAngleDroit),
  g("ce2_angle_droit_codage_tpl_vf_compare", "droites_angles", "ce2_angle_droit_codage", 2, "Compare avec le coin de l'équerre.", genAngleCompare),
];
export const vfSolides = [
  g("ce2_solide_reconnaitre_tpl_vf_nom", "solides", "ce2_solide_reconnaitre", 1, "Regarde les faces : plates ou rondes ?", genSolideNom),
  g("ce2_solide_decrire_tpl_vf_faces", "solides", "ce2_solide_decrire", 1, "Compte aussi les faces cachées.", genFaces),
];
export const vfSymetrie = [
  g("ce2_symetrie_completer_tpl_vf_image", "symetrie", "ce2_symetrie_completer", 1, "Plie sur l'axe dans ta tête.", genSymetrique),
  g("ce2_symetrie_axe_tpl_vf_axe", "symetrie", "ce2_symetrie_axe", 1, "Les deux moitiés se superposent-elles ?", genAxe),
];
export const vfReperage = [
  g("ce2_reperage_coordonnees_tpl_vf_point", "reperage", "ce2_reperage_coordonnees", 1, "D'abord la colonne, puis la ligne.", genCoord),
];
export const vfDonnees = [
  g("ce2_donnees_lire_graphique_tpl_vf_barre", "donnees", "ce2_donnees_lire_graphique", 1, "Suis le haut de la barre jusqu'à l'axe.", genBarre),
  g("ce2_donnees_interpreter_tpl_vf_plus_choisi", "donnees", "ce2_donnees_interpreter", 1, "Cherche la barre la plus haute.", genPlusChoisi),
  g("ce2_donnees_probleme_tpl_vf_de_plus", "donnees", "ce2_donnees_probleme", 2, "De plus : on calcule l'écart.", genDePlus),
];
export const vfAlgorithmique = [
  g("ce2_algo_instruction_tpl_vf_sequence", "algorithmique", "ce2_algo_instruction", 1, "Ajoute tous les blocs « avancer ».", genSequence),
  g("ce2_algo_repetition_tpl_vf_repeter", "algorithmique", "ce2_algo_repetition", 1, "Le bloc est fait plusieurs fois.", genRepeter),
];
export const vfProbleme = [
  g("ce2_probleme_choisir_operation_tpl_vf_operation", "probleme", "ce2_probleme_choisir_operation", 1, "Paquets pareils : ×. Tas différents : +.", genOperation),
];
