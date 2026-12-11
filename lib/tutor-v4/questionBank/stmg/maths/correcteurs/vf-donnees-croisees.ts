// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin des « données croisées »
// (stmg) : on relit le tableau croisé (cases, marges, case « ? ») et la phrase,
// on recalcule marges, fréquences et filtres nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrVfDon(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_donnees") return ["il faut le tableau croisé"];
  const marges = cv.headers[cv.headers.length - 1] === "Total";
  const cols: string[] = cv.headers.slice(1, marges ? -1 : undefined);
  const lignes: any[] = cv.rows.filter((r: any) => r.label !== "Total");
  if (lignes.length !== 2) return ["il faut deux lignes de modalités"];
  const noms: string[] = lignes.map((r) => r.label);
  // Les cases ; la case « ? » se retrouve par le total de sa ligne.
  let cache: [number, number] | null = null;
  const v: number[][] = lignes.map((r, i) =>
    cols.map((_, j) => {
      if (r.values[j] === "?") {
        cache = [i, j];
        return NaN;
      }
      return Number(r.values[j]);
    }),
  );
  if (cache) {
    if (!marges) return ["case cachée sans marges"];
    const [i, j] = cache as [number, number];
    v[i][j] = Number(lignes[i].values[cols.length]) - v[i].reduce((s, x, k) => (k === j ? s : s + x), 0);
    // Contrôle : la colonne doit redonner le même nombre.
    const tc = Number(cv.rows.find((r: any) => r.label === "Total").values[j]);
    if (!eg(tc - v[1 - i][j], v[i][j])) return ["les marges du tableau ne sont pas cohérentes"];
  }
  const lt = v.map((l) => l.reduce((s, x) => s + x, 0));
  const ct = cols.map((_, j) => v[0][j] + v[1][j]);
  const g = lt[0] + lt[1];
  if (marges && !cache) {
    const tot = cv.rows.find((r: any) => r.label === "Total");
    if (!tot || tot.values.some((x: any, j: number) => Number(x) !== (j < cols.length ? ct[j] : g)) || lignes.some((r, i) => Number(r.values[cols.length]) !== lt[i]))
      return ["les marges écrites sont fausses"];
  }
  const L = (s: string) => noms.indexOf(s);
  const C = (s: string) => cols.indexOf(s);
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`la case « (.+?) », « (.+?) » contient \\$${N}\\$`)))) {
    if (L(m[1]) < 0 || C(m[2]) < 0) return ["modalité inconnue"];
    vrai = eg(v[L(m[1])][C(m[2])], nb(m[3]));
  } else if ((m = t.match(new RegExp(`au total, \\$${N}\\$ .+? sont « (.+?) »\\.`)))) {
    if (marges) return ["la marge ne doit pas être écrite"];
    const k = L(m[2]) >= 0 ? lt[L(m[2])] : C(m[2]) >= 0 ? ct[C(m[2])] : NaN;
    if (Number.isNaN(k)) return ["modalité inconnue"];
    vrai = eg(k, nb(m[1]));
  } else if ((m = t.match(new RegExp(`la case « \\? » vaut \\$${N}\\$`)))) {
    if (!cache) return ["pas de case « ? »"];
    const [i, j] = cache as [number, number];
    vrai = eg(v[i][j], nb(m[1]));
  } else if ((m = t.match(new RegExp(`parmi les « (.+?) », la fréquence des « (.+?) » est \\$${N}\\$`)))) {
    const i = L(m[1]), j = C(m[2]);
    if (i < 0 || j < 0) return ["modalité inconnue"];
    vrai = eg(v[i][j] / lt[i], nb(m[3]));
  } else if ((m = t.match(new RegExp(`la fréquence des « (.+?) » et « (.+?) » est \\$${N}\\$`)))) {
    const i = L(m[1]), j = C(m[2]);
    if (i < 0 || j < 0) return ["modalité inconnue"];
    vrai = eg(v[i][j] / g, nb(m[3]));
  } else if ((m = t.match(new RegExp(`la fréquence des « (.+?) » est \\$${N}\\$`)))) {
    const j = C(m[1]);
    if (j < 0) return ["modalité inconnue"];
    vrai = eg(ct[j] / g, nb(m[2]));
  } else if ((m = t.match(new RegExp(`\\$${N}\\$ .+? sont « (.+?) » (et|ou) « (.+?) »\\.`)))) {
    const i = L(m[2]), j = C(m[4]);
    if (i < 0 || j < 0) return ["modalité inconnue"];
    vrai = eg(m[3] === "et" ? v[i][j] : lt[i] + ct[j] - v[i][j], nb(m[1]));
  } else if ((m = t.match(new RegExp(`\\$${N}\\$ .+? ne sont pas « (.+?) »\\.`)))) {
    const k = L(m[2]) >= 0 ? lt[L(m[2])] : C(m[2]) >= 0 ? ct[C(m[2])] : NaN;
    if (Number.isNaN(k)) return ["modalité inconnue"];
    vrai = eg(g - k, nb(m[1]));
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_don_tab_lire_tpl_vf_case: corrVfDon,
  stmg_don_tab_marges_tpl_vf_marge: corrVfDon,
  stmg_don_tab_completer_tpl_vf_case: corrVfDon,
  stmg_don_freq_marginale_tpl_vf_freq: corrVfDon,
  stmg_don_freq_conditionnelle_tpl_vf_freq: corrVfDon,
  stmg_don_freq_interpreter_tpl_vf_et: corrVfDon,
  stmg_don_filtre_et_tpl_vf_et: corrVfDon,
  stmg_don_filtre_ou_tpl_vf_ou: corrVfDon,
  stmg_don_filtre_non_tpl_vf_non: corrVfDon,
};
