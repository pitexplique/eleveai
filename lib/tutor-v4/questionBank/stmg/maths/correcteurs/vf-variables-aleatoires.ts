// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « variables
// aléatoires » (stmg) : on relit la loi dessinée (diagramme en bâtons sans valeur
// écrite, ou tableau à case « ? ») et la phrase ; on recalcule nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrVfVa(q: Q): string[] {
  const cv = q.canvas as any;
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if (cv?.kind === "tableau_donnees") {
    const x: number[] = cv.headers.slice(1).map((h: string) => nb(h));
    const v: string[] = cv.rows[0].values;
    const i = v.indexOf("?");
    if (i < 0 || v.filter((s) => s === "?").length !== 1) return ["il faut une seule case « ? »"];
    if (x.length !== v.length) return ["tableau mal formé"];
    const manque = 1 - v.reduce((s, w, k) => (k === i ? s : s + nb(w)), 0);
    if (!(manque > 0)) return ["les probabilités écrites dépassent 1"];
    if ((m = t.match(new RegExp(`la probabilité manquante vaut \\$${N}\\$`)))) vrai = eg(manque, nb(m[1]));
    return conclure(q, vrai);
  }
  if (cv?.kind !== "stat_graph") return ["il faut le diagramme de la loi"];
  if (cv.display?.showValues !== false || !cv.display?.showAxis) return ["le diagramme doit se lire sur l'axe, sans valeur écrite"];
  const x: number[] = cv.data.map((d: any) => nb(d.label));
  const p: number[] = cv.data.map((d: any) => d.value);
  const somme = p.reduce((s, v) => s + v, 0);
  const P = (k: number) => {
    const i = x.findIndex((v) => eg(v, k));
    return i < 0 ? 0 : p[i];
  };
  const E = x.reduce((s, v, i) => s + v * p[i], 0);
  const bern = x.length === 2 && eg(Math.min(...x), 0) && eg(Math.max(...x), 1) && eg(somme, 1);
  if (/ce diagramme est celui d'une loi de Bernoulli/.test(t)) return conclure(q, bern);
  if (!eg(somme, 1)) return ["la loi dessinée ne fait pas 1 en tout"];
  if ((m = t.match(new RegExp(`\\$P\\(X = ${N}\\) = ${N}\\$`)))) vrai = eg(P(nb(m[1])), nb(m[2]));
  else if ((m = t.match(new RegExp(`\\$P\\(X \\\\leqslant ${N}\\) = ${N}\\$`)))) {
    const k = nb(m[1]);
    vrai = eg(x.reduce((s, v, i) => (v <= k + 1e-9 ? s + p[i] : s), 0), nb(m[2]));
  } else if ((m = t.match(new RegExp(`\\$E\\(X\\) = ${N}\\$`)))) vrai = eg(E, nb(m[1]));
  else if ((m = t.match(/le jeu est (favorable|défavorable) au joueur/))) {
    if (eg(E, 0)) return conclure(q, null, ["jeu équitable"]);
    vrai = (m[1] === "favorable") === E > 0;
  } else if ((m = t.match(new RegExp(`suit la loi de Bernoulli de paramètre \\$${N}\\$`)))) {
    if (!bern) return ["ce n'est pas une loi de Bernoulli"];
    vrai = eg(P(1), nb(m[1]));
  }
  return conclure(q, vrai);
}

// ⭐ 11/12/2026 (suite) — Échantillonnage : on relit les huit bâtons, n et p du titre.
function corrVfEch(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "stat_graph") return ["il faut le graphique des échantillons"];
  const p: string[] = [];
  if (cv.display?.showValues !== false || !cv.display?.showAxis) p.push("le graphique doit se lire sur l'axe, sans valeur écrite");
  const ti = String(cv.title ?? "").match(/^(\d+) échantillons de taille (\d+) ; p = (\d+(?:,\d+)?)$/);
  if (!ti) return ["titre illisible (nombre d'échantillons, taille, p)"];
  const n = Number(ti[2]);
  const pp = nb(ti[3]);
  const data: { label: string; value: number }[] = cv.data;
  if (data.length !== Number(ti[1])) p.push("nombre d'échantillons faux");
  const step = cv.display?.step ?? 0.05;
  if (data.some((d) => !eg(Math.round(d.value / step) * step, d.value))) p.push("une fréquence tombe entre deux graduations");
  const f = (k: string) => data.find((d) => d.label === `n°${k}`)?.value;
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(`l'échantillon n°\\$(\\d+)\\$ donne la fréquence \\$${N}\\$\\.$`)))) {
    const v = f(m[1]);
    if (v === undefined) return conclure(q, null, [...p, "échantillon introuvable"]);
    return conclure(q, eg(v, nb(m[2])), p);
  }
  if ((m = t.match(/l'échantillon n°\$(\d+)\$ s'écarte de \$p\$ de plus de \$\\dfrac\{1\}\{\\sqrt\{(\d+)\}\}\$\.$/))) {
    const v = f(m[1]);
    if (v === undefined) return conclure(q, null, [...p, "échantillon introuvable"]);
    if (Number(m[2]) !== n) p.push("la taille de la phrase n'est pas celle du titre");
    const ec = Math.abs(v - pp), marge = 1 / Math.sqrt(n);
    if (eg(ec, marge)) return conclure(q, null, [...p, "écart pile égal à la marge"]);
    return conclure(q, ec > marge, p);
  }
  if ((m = t.match(new RegExp(`l'échantillon n°\\$(\\d+)\\$ s'écarte de \\$p\\$ de \\$${N}\\$\\.$`)))) {
    const v = f(m[1]);
    if (v === undefined) return conclure(q, null, [...p, "échantillon introuvable"]);
    return conclure(q, eg(Math.abs(v - pp), nb(m[2])), p);
  }
  return conclure(q, null, p);
}

const C3 = (n: number, k: number) => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i;
  return Math.round(r);
};
type Feuille = { chemin: string; proba: number };
/** L'arbre relu : ses feuilles (chemin, probabilité), la probabilité de S à chaque nœud, sa profondeur. */
function lireArbre(cv: any): { feuilles: Feuille[]; pS: number[]; n: number; defauts: string[] } {
  const feuilles: Feuille[] = [];
  const pS: number[] = [];
  const defauts: string[] = [];
  const prof = new Set<number>();
  const marche = (noeuds: any[], chemin: string, proba: number) => {
    const labels = noeuds.map((x) => x.label).join("|");
    if (labels !== "S|E") defauts.push(`branches ${labels}`);
    const ps = noeuds.map((x) => nb(String(x.proba)));
    if (!eg(ps[0] + ps[1], 1)) defauts.push("les branches d'un nœud ne font pas 1");
    pS.push(ps[0]);
    noeuds.forEach((x, i) => {
      const c = chemin + x.label, pr = proba * ps[i];
      if (x.enfants?.length) marche(x.enfants, c, pr);
      else {
        prof.add(c.length);
        feuilles.push({ chemin: c, proba: pr });
      }
    });
  };
  marche(cv.racineEnfants ?? [], "", 1);
  if (prof.size !== 1) defauts.push("feuilles à des profondeurs différentes");
  return { feuilles, pS, n: [...prof][0], defauts };
}

// ⭐ 11/12/2026 (suite) — Loi binomiale sur l'arbre : on relit les branches.
function corrVfArbreBin(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "arbre_proba") return ["il faut l'arbre"];
  const { feuilles, pS, n, defauts } = lireArbre(cv);
  if (defauts.length) return defauts;
  const identiques = pS.every((v) => eg(v, pS[0]));
  const t = q.text;
  let m: RegExpMatchArray | null;
  if (/\$X\$ suit une loi binomiale\./.test(t)) return conclure(q, identiques);
  if (!identiques) return ["épreuves non identiques"];
  const p = pS[0];
  const succes = (c: string) => [...c].filter((x) => x === "S").length;
  if ((m = t.match(new RegExp(`suit la loi \\$\\\\mathcal\\{B\\}\\((\\d+)\\\\,;\\\\,${N}\\)\\$`)))) return conclure(q, Number(m[1]) === n && eg(nb(m[2]), p));
  if ((m = t.match(new RegExp(`le chemin \\$([SE](?:\\\\,[SE])*)\\$ a pour probabilité \\$${N}\\$`)))) {
    const c = m[1].replace(/\\,/g, "");
    const f = feuilles.find((x) => x.chemin === c);
    if (!f) return conclure(q, null, ["chemin introuvable"]);
    return conclure(q, eg(f.proba, nb(m[2])));
  }
  if ((m = t.match(/\$(\d+)\$ chemins? donnen?t? exactement \$(\d+)\$ succès/))) return conclure(q, feuilles.filter((x) => succes(x.chemin) === Number(m![2])).length === Number(m[1]));
  if ((m = t.match(/d'après l'arbre, \$\\binom\{(\d+)\}\{(\d+)\} = (\d+)\$/))) {
    if (Number(m[1]) !== n) return conclure(q, null, ["le haut du coefficient n'est pas le nombre d'épreuves"]);
    const compte = feuilles.filter((x) => succes(x.chemin) === Number(m![2])).length;
    if (compte !== C3(n, Number(m[2]))) return ["le compte des chemins ne donne pas le coefficient"];
    return conclure(q, compte === Number(m[3]));
  }
  if ((m = t.match(new RegExp(`\\$P\\(X = (\\d+)\\) = ${N}\\$`)))) {
    const k = Number(m[1]);
    const s = feuilles.filter((x) => succes(x.chemin) === k).reduce((a, x) => a + x.proba, 0);
    return conclure(q, eg(s, nb(m[2])));
  }
  return conclure(q, null);
}

// ⭐ 11/12/2026 (suite) — Loi binomiale en barres : n = nombre de barres − 1, p au titre ; on vérifie les hauteurs.
function corrVfDiagBin(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "stat_graph") return ["il faut le diagramme de la loi"];
  if (cv.display?.showValues !== false || !cv.display?.showAxis) return ["le diagramme doit se lire sur l'axe, sans valeur écrite"];
  const ti = String(cv.title ?? "").match(/^Loi binomiale de X, p = (\d+(?:,\d+)?)$/);
  if (!ti) return ["titre illisible"];
  const p = nb(ti[1]);
  const v: number[] = cv.data.map((d: any) => d.value);
  const n = v.length - 1;
  if (cv.data.some((d: any, k: number) => d.label !== String(k))) return ["les barres doivent aller de 0 à n"];
  if (v.some((x, k) => Math.abs(x - C3(n, k) * p ** k * (1 - p) ** (n - k)) > 1e-5)) return ["les hauteurs ne sont pas celles de la loi binomiale"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/la valeur la plus probable de \$X\$ est \$(\d+)\$/))) {
    const tri = [...v].sort((a, b) => b - a);
    if (tri[0] - tri[1] < 0.02) return conclure(q, null, ["deux barres presque égales"]);
    return conclure(q, v.indexOf(tri[0]) === Number(m[1]));
  }
  if ((m = t.match(/\$P\(X \\(leqslant|geqslant) (\d+)\) (>|<) 0\{,\}5\$/))) {
    const k = Number(m[2]);
    const s = v.reduce((a, x, i) => ((m![1] === "leqslant" ? i <= k : i >= k) ? a + x : a), 0);
    if (Math.abs(s - 0.5) < 0.05) return conclure(q, null, ["somme trop proche de 0,5 pour se lire"]);
    return conclure(q, (m[3] === ">") === s > 0.5);
  }
  if ((m = t.match(new RegExp(`\\$E\\(X\\) = ${N}\\$`)))) return conclure(q, eg(n * p, nb(m[1])));
  return conclure(q, null);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_va_ech_fluctuation_tpl_vf_lire: corrVfEch,
  stmg_va_ech_distance_tpl_vf_ecart: corrVfEch,
  stmg_va_ech_rare_tpl_vf_marge: corrVfEch,
  stmg_vaT_bin_parametres_tpl_vf_param: corrVfArbreBin,
  stmg_vaT_bin_arbre_tpl_vf_chemin: corrVfArbreBin,
  stmg_vaT_bin_contre_tpl_vf_identiques: corrVfArbreBin,
  stmg_vaT_denombrer_tpl_vf_chemins: corrVfArbreBin,
  stmg_vaT_coef_def_tpl_vf_binom: corrVfArbreBin,
  stmg_vaT_bin_extremes_tpl_vf_extreme: corrVfArbreBin,
  stmg_vaT_bin_pk_tpl_vf_mode: corrVfDiagBin,
  stmg_vaT_bin_reunion_tpl_vf_moitie: corrVfDiagBin,
  stmg_vaT_bin_esperance_tpl_vf_esp: corrVfDiagBin,
  stmg_va_ecritures_tpl_vf_lire: corrVfVa,
  stmg_va_calculer_tpl_vf_inf: corrVfVa,
  stmg_va_somme_un_tpl_vf_manque: corrVfVa,
  stmg_va_esp_calculer_tpl_vf_esperance: corrVfVa,
  stmg_va_esp_equitable_tpl_vf_jeu: corrVfVa,
  stmg_va_bern_reconnaitre_tpl_vf_param: corrVfVa,
  stmg_va_bern_esperance_tpl_vf_esp: corrVfVa,
  stmg_va_bern_representer_tpl_vf_diag: corrVfVa,
};
