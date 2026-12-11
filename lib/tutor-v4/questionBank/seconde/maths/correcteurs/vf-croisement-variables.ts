// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « croiser deux
// variables » (seconde) : on relit le tableau croisé (en vérifiant ses totaux)
// et la phrase, et on recalcule nous-mêmes la case ou la fréquence.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
const decap = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

function corrVfCroise(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_donnees" || cv.rows?.length !== 3) return ["il faut le tableau croisé 2 × 2 avec ses totaux"];
  const lignes: string[] = cv.rows.slice(0, 2).map((r: any) => decap(String(r.values[0])));
  const cols: string[] = cv.headers.slice(1, 3).map((h: string) => decap(h));
  const v = cv.rows.map((r: any) => r.values.slice(1).map((x: any) => (x === "?" ? NaN : Number(x))));
  const p: string[] = [];
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(`^Vrai ou faux : la case « \\? » vaut \\$${N}\\$\\.$`)))) {
    let r = -1, c = -1;
    v.forEach((l: number[], i: number) => l.forEach((x, j) => { if (Number.isNaN(x)) { r = i; c = j; } }));
    if (r < 0 || r > 1 || c > 1) return conclure(q, null, ["la case « ? » doit être une case intérieure"]);
    const parLigne = v[r][2] - v[r][1 - c];
    const parColonne = v[2][c] - v[1 - r][c];
    if (parLigne !== parColonne) p.push("le tableau n'est pas cohérent");
    return conclure(q, eg(nb(m[1]), parLigne), p);
  }
  // Tableau complet : ses totaux doivent tomber juste.
  for (let i = 0; i < 3; i++) if (v[i][0] + v[i][1] !== v[i][2]) p.push(`ligne ${i + 1} : total faux`);
  for (let j = 0; j < 3; j++) if (v[0][j] + v[1][j] !== v[2][j]) p.push(`colonne ${j + 1} : total faux`);
  if ((m = t.match(new RegExp(`^Vrai ou faux : \\$${N}\\$ % des (.+) sont (.+)\\.$`)))) {
    const dit = nb(m[1]);
    const qui = m[2];
    const quoi = m[3];
    // Le plus long libellé qui termine « qui » (« non abonnés » avant « abonnés »).
    const cand = lignes.map((l, i) => [l, i] as const).filter(([l]) => qui.endsWith(" " + l)).sort((a, b) => b[0].length - a[0].length);
    const iCond = cand.length ? cand[0][1] : -1;
    const jCol = cols.indexOf(quoi);
    const iLig = lignes.indexOf(quoi);
    if (iCond >= 0 && jCol >= 0) return conclure(q, eg(dit, (100 * v[iCond][jCol]) / v[iCond][2]), p);
    if (iCond < 0 && iLig >= 0) return conclure(q, eg(dit, (100 * v[iLig][2]) / v[2][2]), p);
    if (iCond < 0 && jCol >= 0) return conclure(q, eg(dit, (100 * v[2][jCol]) / v[2][2]), p);
  }
  // ⭐ 11/12/2026 (suite) — « les A sont plus souvent C que les B » : deux fréquences conditionnelles.
  if ((m = t.match(/^Vrai ou faux : les (.+) sont plus souvent (.+) que les (.+)\.$/))) {
    const cand = lignes.map((l, i) => [l, i] as const).filter(([l]) => m![1].endsWith(" " + l)).sort((a, b) => b[0].length - a[0].length);
    const iA = cand.length ? cand[0][1] : -1;
    const iB = lignes.indexOf(m[3]);
    const j = cols.indexOf(m[2]);
    if (iA < 0 || iB < 0 || iA === iB || j < 0) return conclure(q, null, [...p, "lignes ou colonne introuvables"]);
    const fA = v[iA][j] / v[iA][2], fB = v[iB][j] / v[iB][2];
    if (Math.abs(fA - fB) < 0.02) return conclure(q, null, [...p, "fréquences trop proches"]);
    return conclure(q, fA > fB, p);
  }
  return conclure(q, null, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  "2de_croise_tpl_vf_case": corrVfCroise,
  "2de_croise_tpl_vf_marginale": corrVfCroise,
  "2de_croise_tpl_vf_conditionnelle": corrVfCroise,
  "2de_croise_tpl_vf_comparer": corrVfCroise,
};
