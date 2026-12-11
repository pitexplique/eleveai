// Correcteurs des vrai ou faux de calcul du CE2 (11/12/2026) : on recompte le dessin.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { lireObjets, lireRangees, verdict } from "../vrai-faux/outils-vf-ce2";

const N = (s: string) => Number(s);
function corr(q: any): string[] {
  const t: string = q.text, c = q.canvas;
  let m: RegExpMatchArray | null;
  const o = lireObjets(c), g = lireRangees(c);
  const cad = c?.kind === "base_dix" && c.variante === "cadres" ? { n: c.nombre ?? 0, aj: c.ajout ?? 0, k: c.cadres ?? 1 } : null;
  if (cad && cad.n + cad.aj > cad.k * 10) return verdict(q, "jetons hors des cadres");
  if (o && o.some((e) => e.nombre > 20 || e.nombre < 1)) return verdict(q, "collection hors de 1 à 20");
  if (o && o.some((e) => /\d/.test(e.label ?? ""))) return verdict(q, "nombre écrit sur le dessin");
  // Suites : trois paquets
  if (o && o.length === 3) {
    const [a, b, d] = o.map((e) => e.nombre);
    if (b - a !== d - b || a === b) return verdict(q, "paquets sans écart régulier");
    const r = b - a;
    if ((m = t.match(/ensuite, il y aura (\d+) /))) return verdict(q, N(m[1]) === d + r);
    if ((m = t.match(/le nombre de .+ (augmente|diminue)\.$/))) return verdict(q, (m[1] === "augmente") === r > 0);
    if ((m = t.match(/on (ajoute|retire) (\d+) à chaque fois/))) return verdict(q, (m[1] === "ajoute") === r > 0 ? N(m[2]) === Math.abs(r) : "sens de la règle faux");
  }
  if (o && o.length === 2) {
    const [a, b] = o.map((e) => e.nombre);
    if ((m = t.match(/en tout, il y a (\d+) fruits/))) return verdict(q, o[0].quoi !== o[1].quoi ? N(m[1]) === a + b : "deux sortes attendues");
    if ((m = t.match(/: (\S+) a (\d+) .+ de plus\.$/))) return verdict(q, o[0].label === m[1] && o[0].quoi === o[1].quoi ? N(m[2]) === a - b : "mauvaise collection");
    if ((m = t.match(/le double de (\d+) est (\d+)/))) return verdict(q, a === b && o[0].quoi === o[1].quoi && a === N(m[1]) ? N(m[2]) === 2 * a : "paquets inégaux");
  }
  if (cad) {
    if ((m = t.match(/il manque (\d+) jetons pour (10|20)\./))) return verdict(q, cad.aj === 0 && cad.k * 10 === N(m[2]) ? N(m[1]) === N(m[2]) - cad.n : "cadres incohérents");
    if ((m = t.match(/: (\d+) \+ 9 = (\d+)\./))) return verdict(q, cad.aj === 9 && cad.n === N(m[1]) ? N(m[2]) === cad.n + 9 : "jetons incohérents");
  }
  if (g) {
    const r = Math.ceil(g.n / g.col), pleines = Math.floor(g.n / g.col), reste = g.n % g.col;
    if ((m = t.match(/il y a (\d+) rangées de (\d+) /))) return verdict(q, reste === 0 ? N(m[1]) === r && N(m[2]) === g.col : "rangées incomplètes");
    if ((m = t.match(/: (\d+) × (\d+) = (\d+)\./))) return verdict(q, reste === 0 && N(m[1]) === r && N(m[2]) === g.col ? N(m[3]) === g.n : "facteurs ≠ dessin");
    if ((m = t.match(/: (\d+) ÷ (\d+) = (\d+)\./))) return verdict(q, reste === 0 && N(m[1]) === g.n && N(m[2]) === g.col ? N(m[3]) === pleines : "division ≠ dessin");
    if ((m = t.match(/: (\d+) ÷ (\d+), il reste (\d+)\./))) return verdict(q, N(m[1]) === g.n && N(m[2]) === g.col && reste > 0 ? N(m[3]) === reste : "division ≠ dessin");
  }
  return verdict(q, `phrase non lue : ${t}`);
}
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(
  ["ce2_suite_continuer_tpl_vf_suivant", "ce2_suite_croissante_decroissante_tpl_vf_sens", "ce2_suite_regle_tpl_vf_regle",
   "ce2_addition_posee_tpl_vf_en_tout", "ce2_add_sous_complement_tpl_vf_vingt", "ce2_soustraction_posee_tpl_vf_de_plus",
   "ce2_multiplication_sens_tpl_vf_rangees", "ce2_tables_2_3_4_5_10_tpl_vf_rangees", "ce2_tables_6_7_8_9_tpl_vf_rangees",
   "ce2_division_sens_tpl_vf_rangees", "ce2_division_reste_tpl_vf_reste",
   "ce2_calcul_doubles_moities_tpl_vf_double", "ce2_calcul_complements_tpl_vf_dix", "ce2_calcul_ajouter_9_19_tpl_vf_neuf"].map((id) => [id, corr]),
);
