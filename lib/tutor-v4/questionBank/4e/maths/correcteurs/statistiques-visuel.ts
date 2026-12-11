import type { CorrecteursMaths } from "./types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

// LES CORRECTEURS DE statistiques-visuel.bank.ts (08/12/2026).
// Chacun relit le DESSIN (tableau_donnees ou stat_graph) et les nombres de
// l'énoncé, refait le calcul, et rend la liste des problèmes (vide = juste).
// Jamais la formule du gabarit.

type Q = TutorGeneratedQuestionV4;

const num = (s: string | number) => Number(String(s).replace(/\s/g, "").replace("−", "-").replace(",", "."));
const egal = (a: number, b: number) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) < 1e-6;
const somme = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const med = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
const etendue = (xs: number[]) => Math.max(...xs) - Math.min(...xs);
const guillemets = (t: string) => [...t.matchAll(/« ([^»]+) »/g)].map((m) => m[1]);
const nombreApres = (t: string, re: RegExp) => {
  const m = t.match(re);
  return m ? num(m[1]) : NaN;
};

type Table = { headers: string[]; rows: { label?: string; values: (string | number)[] }[] };
type Graphe = { labels: string[]; vals: number[]; title?: string };

function table(q: Q): Table | null {
  const c = q.canvas as unknown as { kind?: string } & Table;
  return c && c.kind === "tableau_donnees" ? c : null;
}
function graphe(q: Q): Graphe | null {
  const c = q.canvas as unknown as { kind?: string; data: { label: string; value: number }[]; title?: string };
  return c && c.kind === "stat_graph" ? { labels: c.data.map((d) => d.label), vals: c.data.map((d) => d.value), title: c.title } : null;
}
/** Les valeurs d'une ligne de tableau ou d'un graphique. */
function valeurs(q: Q, ligne = 0): number[] {
  const t = table(q);
  if (t) return t.rows[ligne].values.map(num);
  const g = graphe(q);
  return g ? g.vals : [];
}

/** Réponse courte : chaque écriture acceptée vaut `juste`, deux décimales au plus. */
function rep(q: Q, juste: number, quoi: string): string[] {
  if (!Number.isFinite(juste)) return [`calcul impossible à refaire (${quoi})`];
  if (q.format === "qcm") return ["QCM inattendu"];
  const p: string[] = [];
  if (Math.abs(juste * 100 - Math.round(juste * 100)) > 1e-6) p.push(`${juste} : plus de deux décimales (${quoi})`);
  for (const e of q.expected) if (!egal(num(String(e).replace("%", "")), juste)) p.push(`attendu « ${e} », le dessin donne ${juste} (${quoi})`);
  return p;
}
/** QCM : la bonne proposition, une seule fois, et c'est l'attendue. */
function choix(q: Q, juste: string): string[] {
  if (q.format !== "qcm") return ["QCM attendu"];
  const cs = q.choices ?? [];
  if (new Set(cs).size !== cs.length) return ["deux propositions identiques"];
  if (cs.length < 3) return [`${cs.length} propositions seulement`];
  if (!cs.includes(juste)) return [`la bonne réponse « ${juste} » manque`];
  if (q.expected[0] !== juste) return [`attendu « ${q.expected[0]} », le dessin donne « ${juste} »`];
  return [];
}
function besoinDessin(q: Q): string[] {
  return q.canvas ? [] : ["aucun dessin"];
}

function colonne(q: Q, label: string): number {
  return table(q)!.headers.indexOf(label);
}
function valeurDe(q: Q, label: string, ligne = 0): number {
  const t = table(q);
  if (t) return num(t.rows[ligne].values[t.headers.indexOf(label)]);
  const g = graphe(q)!;
  return g.vals[g.labels.indexOf(label)];
}
function libelles(q: Q): string[] {
  const t = table(q);
  return t ? t.headers : graphe(q)!.labels;
}

/** Valeur/effectif : en-têtes (tableau) ou étiquettes (bâtons) = valeurs ; ligne 0 = effectifs. */
function discrete(q: Q): { vs: number[]; es: number[] } {
  return { vs: libelles(q).map(num), es: valeurs(q) };
}

/** Ligne « Effectif » avec « ? » et colonne « Total ». */
function avecTotal(q: Q) {
  const t = table(q)!;
  const vals = t.rows[0].values;
  const T = num(vals[vals.length - 1]);
  const i = vals.indexOf("?");
  const connus = vals.slice(0, -1).filter((v) => v !== "?").map(num);
  return { t, T, i, connus, cache: T - somme(connus) };
}

const extremeQcm = (q: Q, grand: boolean) => {
  const ls = libelles(q);
  const vs = valeurs(q);
  const cible = grand ? Math.max(...vs) : Math.min(...vs);
  if (vs.filter((v) => v === cible).length !== 1) return ["extrême à égalité"];
  return choix(q, ls[vs.indexOf(cible)]);
};

// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : on relit les barres (sans valeur
// écrite, lues sur l'axe) ou le tableau, puis la phrase ; on refait le calcul.
function vfVisuel(q: Q): string[] {
  const p: string[] = [];
  const ch = (q.choices ?? []).map((c) => String(c).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const t = q.text;
  const mots = t.replace(/^Vrai ou faux : /, "").split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
  if (!/^Vrai ou faux : /.test(t) || mots < 3 || mots > 9) p.push(`phrase de ${mots} mots (après « Vrai ou faux : ») ou mal tournée`);
  const cv = q.canvas as any;
  const g = graphe(q);
  if (g) {
    if (cv.display?.showValues !== false || !cv.display?.showAxis) p.push("les valeurs doivent se lire sur l'axe");
    const st = cv.display?.step ?? 1;
    if (g.vals.some((v) => !Number.isInteger(v / st))) p.push("une barre entre deux graduations");
  }
  const xs = valeurs(q);
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  const cat = guillemets(t)[0];
  if (g && cat !== undefined && (m = t.match(/a un effectif de (\d+)\.$/))) {
    const i = g.labels.indexOf(cat);
    if (i < 0) return [...p, "catégorie absente"];
    vrai = g.vals[i] === num(m[1]);
  } else if (g && cat !== undefined && /est le plus choisi\.$/.test(t)) {
    const mx = Math.max(...g.vals);
    if (g.vals.filter((v) => v === mx).length !== 1) return [...p, "deux barres à égalité"];
    vrai = g.vals[g.labels.indexOf(cat)] === mx;
  } else if (cat !== undefined && (m = t.match(/fait ([\d,]+) % du total\.$/))) {
    const tb = table(q);
    if (!tb) return [...p, "tableau attendu"];
    const i = tb.headers.indexOf(cat);
    const iT = tb.headers.indexOf("Total");
    const v = tb.rows[0].values.map(num);
    if (i < 0 || iT < 0) return [...p, "catégorie ou total absent"];
    if (somme(v.filter((_, k) => k !== iT)) !== v[iT]) p.push("le total est faux");
    vrai = egal(num(m[1]), (v[i] * 100) / v[iT]);
  } else if ((m = t.match(/étendue de la série est (\d+)\.$/))) {
    vrai = etendue(xs) === num(m[1]);
  } else if ((m = t.match(/moyenne de ces barres est ([\d,]+)\.$/))) {
    vrai = egal(somme(xs) / xs.length, num(m[1]));
  } else if ((m = t.match(/médiane de cette série est ([\d,]+)\.$/))) {
    const s = [...xs].sort((a, b) => a - b);
    if (s.every((x, k) => x === xs[k])) p.push("la série est déjà rangée : le piège n'existe plus");
    vrai = egal(med(xs), num(m[1]));
  }
  if (vrai === null) return [...p, `phrase non lue : ${t}`];
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

const C: Record<string, (q: Q) => string[]> = {
  stat_lire_graphique_tpl_vf_barre: vfVisuel,
  stat_lire_graphique_tpl_vf_max: vfVisuel,
  stat_frequence_tpl_vf_pct: vfVisuel,
  stat_etendue_tpl_vf_barres: vfVisuel,
  stat_moyenne_tpl_vf_barres: vfVisuel,
  stat_mediane_tpl_vf_tableau: vfVisuel,
  lire_tableau_1: (q) => rep(q, valeurDe(q, guillemets(q.text)[0]), "effectif lu"),
  lire_tableau_max: (q) => extremeQcm(q, /plus grand/.test(q.text)),
  lire_tableau_double: (q) => rep(q, valeurDe(q, guillemets(q.text)[0], /garçons/.test(q.text) ? 1 : 0), "case croisée"),
  lire_tableau_valeur: (q) => rep(q, valeurDe(q, String(nombreApres(q.text, /valeur (\d+)/))), "effectif de la valeur"),
  lire_tableau_double_total: (q) => {
    const l = guillemets(q.text)[0];
    return rep(q, valeurDe(q, l, 0) + valeurDe(q, l, 1), "total de colonne");
  },
  lire_tableau_metier: (q) => rep(q, valeurDe(q, guillemets(q.text)[0], /dimanche/.test(q.text) ? 1 : 0), "case croisée"),

  lire_barres: (q) => rep(q, valeurDe(q, guillemets(q.text)[0]), "barre lue"),
  barres_extreme: (q) => extremeQcm(q, /plus haute/.test(q.text)),
  courbe_lire: (q) => rep(q, valeurDe(q, guillemets(q.text)[0]), "point lu"),
  courbe_extreme: (q) => extremeQcm(q, /plus grande/.test(q.text)),
  batons_ecart: (q) => {
    const [a, b] = guillemets(q.text);
    const d = valeurDe(q, a) - valeurDe(q, b);
    return d <= 0 ? ["écart négatif ou nul"] : rep(q, d, "écart");
  },
  courbe_metier_ecart: (q) => {
    const [a, b] = guillemets(q.text);
    return rep(q, Math.abs(valeurDe(q, a) - valeurDe(q, b)), "écart");
  },
  camembert_total: (q) => rep(q, somme(valeurs(q)), "total des parts"),

  total_tableau: (q) => rep(q, somme(valeurs(q)), "total"),
  compter_valeur: (q) => {
    const v = nombreApres(q.text, /valeur (\d+)/);
    return rep(q, valeurs(q).filter((x) => x === v).length, "comptage");
  },
  total_graphe: (q) => rep(q, somme(valeurs(q)), "total"),
  effectif_manquant: (q) => {
    const { cache } = avecTotal(q);
    return cache <= 0 ? ["effectif caché ≤ 0"] : rep(q, cache, "effectif manquant");
  },
  au_moins_metier: (q) => {
    const s = nombreApres(q.text, /au moins (\d+)/);
    const { vs, es } = discrete(q);
    return rep(q, somme(es.filter((_, j) => vs[j] >= s)), "au moins");
  },

  freq_decimal: (q) => {
    const { T } = avecTotal(q);
    const vs = valeurs(q).slice(0, -1);
    if (!egal(somme(vs), T)) return ["la colonne Total ne fait pas la somme"];
    return rep(q, valeurDe(q, guillemets(q.text)[0]) / T, "fréquence décimale");
  },
  freq_pct: (q) => {
    const { T } = avecTotal(q);
    if (!egal(somme(valeurs(q).slice(0, -1)), T)) return ["la colonne Total ne fait pas la somme"];
    const p = rep(q, (valeurDe(q, guillemets(q.text)[0]) * 100) / T, "fréquence en %");
    if (!q.expected.some((e) => /%$/.test(String(e)))) p.push("aucune réponse acceptée avec « % »");
    return p;
  },
  freq_qcm_graphe: (q) => {
    const g = graphe(q)!;
    const T = nombreApres(g.title ?? "", /total (\d+)/);
    if (!egal(somme(g.vals), T)) return ["le total du titre ne fait pas la somme des barres"];
    const f = valeurDe(q, guillemets(q.text)[0]) / T;
    const justes = (q.choices ?? []).filter((c) => egal(num(c), f));
    if (justes.length !== 1) return [`${justes.length} proposition(s) de valeur ${f}`];
    return choix(q, justes[0]);
  },
  freq_metier: (q) => rep(q, (valeurDe(q, guillemets(q.text)[0]) * 100) / somme(valeurs(q)), "fréquence en %"),
  freq_deux_cats: (q) => {
    const [a, b] = guillemets(q.text);
    return rep(q, ((valeurDe(q, a) + valeurDe(q, b)) * 100) / somme(valeurs(q)), "fréquence réunie");
  },
  defi_camembert_pct: (q) => {
    const T = nombreApres(q.text, /Il y a (\d+)/);
    const pcts = valeurs(q);
    if (somme(pcts) !== 100) return ["les pourcentages ne font pas 100"];
    const e = (valeurDe(q, guillemets(q.text)[0]) * T) / 100;
    return Number.isInteger(e) ? rep(q, e, "effectif d'une part") : [`effectif non entier : ${e}`];
  },
  defi_freq_manquante: (q) => {
    const { T, cache, t } = avecTotal(q);
    const l = guillemets(q.text)[0];
    if (t.rows[0].values[colonne(q, l)] !== "?") return ["la catégorie demandée n'est pas la case cachée"];
    return cache <= 0 ? ["effectif caché ≤ 0"] : rep(q, (cache * 100) / T, "fréquence de la case cachée");
  },

  moyenne_tableau: (q) => rep(q, somme(valeurs(q)) / valeurs(q).length, "moyenne"),
  moyenne_barres: (q) => rep(q, somme(valeurs(q)) / valeurs(q).length, "moyenne"),
  moyenne_metier: (q) => rep(q, somme(valeurs(q)) / valeurs(q).length, "moyenne"),
  moyenne_ponderee: (q) => {
    const { vs, es } = discrete(q);
    return rep(q, somme(es.map((e, j) => e * vs[j])) / somme(es), "moyenne pondérée");
  },
  moyenne_batons_metier: (q) => {
    const { vs, es } = discrete(q);
    return rep(q, somme(es.map((e, j) => e * vs[j])) / somme(es), "moyenne pondérée");
  },
  moyenne_manquante: (q) => {
    const m = nombreApres(q.text, /moyenne vaut (\d+)/);
    const cells = table(q)!.rows[0].values;
    const connus = cells.filter((v) => v !== "?").map(num);
    return rep(q, m * cells.length - somme(connus), "valeur cachée");
  },

  mediane_rangee: (q) => {
    const xs = valeurs(q);
    if (xs.some((x, j) => j && x < xs[j - 1])) return ["la série n'est pas rangée"];
    return rep(q, med(xs), "médiane");
  },
  mediane_non_rangee: (q) => rep(q, med(valeurs(q)), "médiane"),
  mediane_metier: (q) => rep(q, med(valeurs(q)), "médiane"),
  mediane_effectifs: (q) => {
    const { vs, es } = discrete(q);
    return rep(q, med(vs.flatMap((v, j) => Array(es[j]).fill(v))), "médiane d'un tableau d'effectifs");
  },

  etendue_tableau: (q) => rep(q, etendue(valeurs(q)), "étendue"),
  etendue_barres: (q) => rep(q, etendue(valeurs(q)), "étendue"),
  etendue_metier: (q) => rep(q, etendue(valeurs(q)), "étendue"),
  etendue_deux_series: (q) => {
    const A = valeurs(q, 0);
    const B = valeurs(q, 1);
    if (!egal(somme(A) / A.length, somme(B) / B.length)) return ["les moyennes diffèrent"];
    if (etendue(A) === etendue(B)) return ["étendues égales"];
    return choix(q, etendue(A) > etendue(B) ? "la série A" : "la série B");
  },

  indicateurs_lire: (q) => {
    const t = table(q)!;
    const col = /moyenne/.test(q.text) ? 0 : 1;
    const xs = t.rows.map((r) => num(r.values[col]));
    const cible = /dispersée|grande moyenne/.test(q.text) ? Math.max(...xs) : Math.min(...xs);
    if (xs.filter((x) => x === cible).length !== 1) return ["égalité"];
    return choix(q, `série ${t.rows[xs.indexOf(cible)].label}`);
  },
  regulier_deux_series: (q) => {
    const g = graphe(q)!;
    const A = g.vals.filter((_, j) => g.labels[j].startsWith("A"));
    const B = g.vals.filter((_, j) => g.labels[j].startsWith("B"));
    const m = nombreApres(q.text, /commune : (\d+)/);
    if (!egal(somme(A) / A.length, m) || !egal(somme(B) / B.length, m)) return ["la moyenne commune annoncée est fausse"];
    if (etendue(A) === etendue(B)) return ["étendues égales"];
    return choix(q, etendue(A) < etendue(B) ? "la série A" : "la série B");
  },
  au_dessus_moyenne: (q) => {
    const xs = valeurs(q);
    const m = somme(xs) / xs.length;
    return rep(q, xs.filter((x) => x > m).length, "au-dessus de la moyenne");
  },
  moyenne_ou_mediane: (q) => {
    const xs = valeurs(q);
    const m = somme(xs) / xs.length;
    const d = med(xs);
    if (egal(m, d)) return ["moyenne = médiane"];
    return choix(q, m > d ? "la moyenne" : "la médiane");
  },

  nouvelle_moyenne: (q) => {
    const v = nombreApres(q.text, /ajoute la valeur (\d+)/);
    const xs = valeurs(q);
    return rep(q, (somme(xs) + v) / (xs.length + 1), "nouvelle moyenne");
  },
  objectif_moyenne: (q) => {
    const m = nombreApres(q.text, /moyenne de (\d+)/);
    const xs = valeurs(q);
    return rep(q, m * (xs.length + 1) - somme(xs), "valeur pour la moyenne visée");
  },
  defi_remplacer_valeur: (q) => {
    const m = q.text.match(/corrige (\d+) en (\d+)/);
    if (!m) return ["énoncé illisible"];
    const xs = valeurs(q);
    if (!xs.includes(num(m[1]))) return [`${m[1]} n'est pas dans le tableau`];
    return rep(q, (num(m[1]) - num(m[2])) / xs.length, "baisse de la moyenne");
  },
  defi_etendue_max: (q) => {
    const e = nombreApres(q.text, /étendue vaut (\d+)/);
    const connus = table(q)!.rows[0].values.filter((v) => v !== "?").map(num);
    const x = Math.min(...connus) + e;
    if (x <= Math.max(...connus)) return ["« ? » ne serait pas la plus grande valeur"];
    return rep(q, x, "plus grande valeur");
  },
};

export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(
  Object.entries(C).map(([id, f]) => [`stat4v_${id}`, (q: Q) => [...besoinDessin(q), ...f(q)]]),
);
