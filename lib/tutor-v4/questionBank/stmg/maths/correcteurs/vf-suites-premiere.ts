// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « suites » de 1re
// STMG : on relit le nuage (n ; u_n), la frise (à partir de u₀) ou la colonne du
// tableur, et la phrase ; on recalcule écarts, rapports et seuils nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

/** Les termes dessinés, rangés par rang à partir de u₀. */
function termes(cv: any): number[] | null {
  if (cv?.kind === "fonctionGraphique") {
    const p = [...(cv.points ?? [])].sort((a: any, b: any) => a.x - b.x);
    if (p.some((k: any, i: number) => k.x !== i || k.label)) return null;
    return p.map((k: any) => k.y);
  }
  if (cv?.kind === "suite") {
    if ((cv.premierRang ?? 1) !== 0) return null;
    return cv.terms.map((t: any) => nb(String(t)));
  }
  if (cv?.kind === "tableau_donnees") {
    const r = cv.rows.map((k: any) => k.values);
    if (r.some((v: any, i: number) => Number(v[0]) !== i)) return null;
    return r.map((v: any) => Number(v[1]));
  }
  return null;
}

function corrVfSuite1(q: Q): string[] {
  const cv = q.canvas as any;
  const u = termes(cv);
  if (!u || u.length < 4 || u.some((v) => Number.isNaN(v))) return ["termes illisibles sur le dessin"];
  const d = u.slice(1).map((v, i) => v - u[i]);
  const arith = d.every((x) => eg(x, d[0]));
  const geo = u.every((v) => v !== 0) && u.slice(1).every((v, i) => eg(v / u[i], u[1] / u[0]));
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`^Vrai ou faux : \\$u_\\{(\\d+)\\} = ${N}\\$\\.$`)))) {
    const k = Number(m[1]);
    if (k >= u.length) return ["rang hors du dessin"];
    vrai = eg(u[k], nb(m[2]));
  } else if ((m = t.match(/la suite semble (croissante|décroissante)/))) {
    const monte = d.every((x) => x > 0), descend = d.every((x) => x < 0);
    if (!monte && !descend) return conclure(q, null, ["suite ni croissante ni décroissante"]);
    vrai = (m[1] === "croissante") === monte;
  } else if (/cette suite semble arithmétique/.test(t)) vrai = arith;
  else if ((m = t.match(new RegExp(`la raison de cette suite arithmétique est \\$${N}\\$`)))) {
    if (!arith) return ["la suite dessinée n'est pas arithmétique"];
    vrai = eg(d[0], nb(m[1]));
  } else if (/cette suite est géométrique/.test(t)) vrai = geo;
  else if ((m = t.match(new RegExp(`cette suite géométrique a pour raison \\$${N}\\$`)))) {
    if (!geo) return ["la suite dessinée n'est pas géométrique"];
    vrai = eg(u[1] / u[0], nb(m[1]));
  } else if ((m = t.match(new RegExp(`\\$u_\\{n\\} > ${N}\\$ pour la première fois au rang \\$(\\d+)\\$`))) || (m = t.match(new RegExp(`le premier rang où \\$u_\\{n\\} > ${N}\\$ est \\$(\\d+)\\$`)))) {
    const S = nb(m[1]);
    if (cv.kind === "fonctionGraphique" && !(cv.misesEnEvidence ?? []).some((e: any) => eg(e.horizontale?.y, S))) return ["la ligne du seuil doit être tracée"];
    if (u.some((v) => eg(v, S))) return conclure(q, null, ["un terme vaut exactement le seuil"]);
    const k = u.findIndex((v) => v > S);
    if (k < 0) return ["le seuil n'est jamais dépassé sur le dessin"];
    vrai = k === Number(m[2]);
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_suite_rep_lire_tpl_vf_terme: corrVfSuite1,
  stmg_suite_rep_conjecturer_tpl_vf_sens: corrVfSuite1,
  stmg_suite_arith_reconnaitre_tpl_vf_alignes: corrVfSuite1,
  stmg_suite_arith_variation_tpl_vf_raison: corrVfSuite1,
  stmg_suite_geo_reconnaitre_tpl_vf_frise: corrVfSuite1,
  stmg_suite_geo_recurrence_tpl_vf_raison: corrVfSuite1,
  stmg_suite_seuil_graphique_tpl_vf_rang: corrVfSuite1,
  stmg_suite_seuil_tableau_tpl_vf_rang: corrVfSuite1,
  stmg_suite_terme_rang_tpl_vf_frise: corrVfSuite1,
};
