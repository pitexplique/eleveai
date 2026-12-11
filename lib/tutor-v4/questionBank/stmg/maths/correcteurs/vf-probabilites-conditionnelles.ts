// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « probabilités
// conditionnelles » (stmg) : on relit l'arbre pondéré (ou le tableau d'effectifs)
// et la phrase ; on refait nous-mêmes produits, sommes de chemins, compléments.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
const BARRE = "̄";
/** « \bar{A} » → « A̅ » (le nom écrit sur l'arbre). */
const nom = (s: string) => s.trim().replace(/^\\bar\{(\w)\}$/, `$1${BARRE}`);

type Arbre = { p1: Record<string, number>; p2: Record<string, number>; cache: string | null; X: string[]; Y: string[] };
function lireArbre(cv: any): Arbre | null {
  if (cv?.kind !== "arbre_proba" || cv.racineEnfants?.length !== 2) return null;
  const a: Arbre = { p1: {}, p2: {}, cache: null, X: [], Y: [] };
  const val = (cle: string, s: string, o: Record<string, number>) => {
    if (s === "?") {
      a.cache = cle;
      o[cle] = NaN;
    } else o[cle] = nb(s);
  };
  for (const x of cv.racineEnfants) {
    a.X.push(x.label);
    val(x.label, x.proba, a.p1);
    if (x.enfants?.length !== 2) return null;
    for (const y of x.enfants) {
      if (!a.Y.includes(y.label)) a.Y.push(y.label);
      val(`${x.label}/${y.label}`, y.proba, a.p2);
    }
  }
  // La branche cachée se retrouve par sa sœur.
  if (a.cache) {
    const [x, y] = a.cache.split("/");
    if (y === undefined) a.p1[x] = 1 - a.p1[a.X.find((k) => k !== x)!];
    else a.p2[a.cache] = 1 - a.p2[`${x}/${a.Y.find((k) => k !== y)!}`];
  }
  return a;
}
const coherent = (a: Arbre) => eg(a.p1[a.X[0]] + a.p1[a.X[1]], 1) && a.X.every((x) => eg(a.p2[`${x}/${a.Y[0]}`] + a.p2[`${x}/${a.Y[1]}`], 1));

/** Le tableau A / Ā × B / B̄ : [a, b, c, d]. */
function lireTableau(cv: any): number[] | null {
  if (cv?.kind !== "tableau_donnees") return null;
  const l = cv.rows.filter((r: any) => r.label !== "Total");
  if (l.length !== 2) return null;
  const t = [Number(l[0].values[0]), Number(l[0].values[1]), Number(l[1].values[0]), Number(l[1].values[1])];
  if (Number(l[0].values[2]) !== t[0] + t[1] || Number(l[1].values[2]) !== t[2] + t[3]) return null;
  return t;
}

function corrVfProba(q: Q): string[] {
  const cv = q.canvas as any;
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  const tab = lireTableau(cv);
  if (tab) {
    const [a, b, c, d] = tab;
    if (/\$A\$ et \$B\$ sont indépendants/.test(t)) vrai = eg(a * d, b * c);
    else if ((m = t.match(new RegExp(`\\$P_\\{A\\}\\(B\\) = ${N}\\$`)))) vrai = eg(a / (a + b), nb(m[1]));
    else if ((m = t.match(new RegExp(`\\$P\\(A \\\\cap B\\) = ${N}\\$`)))) vrai = eg(a / (a + b + c + d), nb(m[1]));
    return conclure(q, vrai);
  }
  const A = lireArbre(cv);
  if (!A) return ["il faut un arbre pondéré à deux niveaux (ou le tableau)"];
  const ok = coherent(A);
  if ((m = t.match(/la branche de \$(.+?)\$ vers \$(.+?)\$ porte \$(.+?)\$/))) {
    if (!A.X.includes(nom(m[1])) || !A.Y.includes(nom(m[2]))) return ["branche inconnue"];
    vrai = m[3].replace(/\s/g, "") === `P_{${m[1]}}(${m[2]})`.replace(/\s/g, "");
  } else if ((m = t.match(new RegExp(`la branche « \\? » porte \\$${N}\\$`)))) {
    if (!A.cache) return ["pas de branche « ? »"];
    vrai = eg(A.cache.includes("/") ? A.p2[A.cache] : A.p1[A.cache], nb(m[1]));
  } else if (/les probabilités de cet arbre sont cohérentes/.test(t)) {
    vrai = ok;
  } else {
    if (!ok) return ["arbre mal pondéré"];
    if ((m = t.match(new RegExp(`\\$P\\((.+?) \\\\cap (.+?)\\) = ${N}\\$`)))) {
      const x = nom(m[1]), y = nom(m[2]);
      vrai = eg(A.p1[x] * A.p2[`${x}/${y}`], nb(m[3]));
    } else if ((m = t.match(new RegExp(`^Vrai ou faux : \\$P\\(([^)]+)\\) = ${N}\\$\\.$`)))) {
      const y = nom(m[1]);
      if (!A.Y.includes(y)) return ["événement inconnu"];
      vrai = eg(A.X.reduce((s, x) => s + A.p1[x] * A.p2[`${x}/${y}`], 0), nb(m[2]));
    } else if (/sur cet arbre, \$A\$ et \$B\$ sont indépendants/.test(t)) {
      vrai = eg(A.p2[`A/B`], A.p2[`A${BARRE}/B`]);
    } else if ((m = t.match(new RegExp(`l'issue \\$(.+?)\\$ a pour probabilité \\$${N}\\$`)))) {
      const k = m[1].match(/\\bar\{\w\}|\w/g) ?? [];
      if (k.length !== 2) return ["issue illisible"];
      const x = nom(k[0]), y = nom(k[1]);
      vrai = eg(A.p1[x] * A.p2[`${x}/${y}`], nb(m[2]));
    } else if ((m = t.match(new RegExp(`obtenir exactement un \\$S\\$ a pour probabilité \\$${N}\\$`)))) {
      const s = "S", sb = `S${BARRE}`;
      vrai = eg(A.p1[s] * A.p2[`${s}/${sb}`] + A.p1[sb] * A.p2[`${sb}/${s}`], nb(m[1]));
    }
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_probaT_interpreter_tpl_vf_notation: corrVfProba,
  stmg_probaT_completer_tpl_vf_manque: corrVfProba,
  stmg_probaT_ponderer_tpl_vf_coherent: corrVfProba,
  stmg_probaT_chemin_tpl_vf_produit: corrVfProba,
  stmg_probaT_totales_tpl_vf_totales: corrVfProba,
  stmg_probaT_somme_tpl_vf_contraire: corrVfProba,
  stmg_probaT_indep_def_tpl_vf_arbre: corrVfProba,
  stmg_probaT_indep_justifier_tpl_vf_tableau: corrVfProba,
  stmg_probaC_calculer_tpl_vf_sachant: corrVfProba,
  stmg_probaC_notation_tpl_vf_inter: corrVfProba,
  stmg_probaI_produit_tpl_vf_issue: corrVfProba,
  stmg_probaI_bernoulli_tpl_vf_un: corrVfProba,
};
