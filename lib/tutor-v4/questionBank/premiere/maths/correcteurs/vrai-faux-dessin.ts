// ⭐ 11/12/2026 — CORRECTEURS DES VRAI OU FAUX SUR LE DESSIN (Première).
// Ceux de la Terminale spé pour les gabarits partagés ; ici ceux de la parabole,
// de la droite et de l'image lue. Ils relisent le dessin et la phrase.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import {
  corr, lu, eg,
  cDerTableau, cDerSigne, cDerTangente, cDerCourbe, cSuiteVar, cSuiteTerme, cSuiteArith, cPcLire, cPcInter, cPcTotales, cBinArbre,
} from "../../../terminale-spe/maths/correcteurs/vrai-faux-dessin";

/** La parabole tracée : ses coefficients, ses racines réelles (deux entières attendues). */
function parabole(cv: any) {
  const P = (cv.courbes ?? []).find((c: any) => c.type === "quadratique");
  if (!P) throw new Error("pas de parabole");
  const D = P.b * P.b - 4 * P.a * P.c;
  if (D <= 0) throw new Error("pas deux racines");
  const r = [(-P.b - Math.sqrt(D)) / (2 * P.a), (-P.b + Math.sqrt(D)) / (2 * P.a)];
  const p = r.every((x) => eg(x, Math.round(x))) ? [] : ["racines illisibles sur la grille"];
  if (cv.points?.length) p.push("un point est marqué");
  return { P, r, p, f: (x: number) => P.a * x * x + P.b * x + P.c };
}
function droite(cv: any) {
  const d = (cv.courbes ?? []).filter((c: any) => c.type === "affine");
  if (d.length !== 1) throw new Error("une droite attendue");
  return d[0] as { a: number; b: number };
}
const cQuadA = corr((q, cv) => {
  const { P, p } = parabole(cv);
  const m = q.text.match(/\$a ([<>]) 0\$/);
  return { p, vrai: m ? (m[1] === ">") === P.a > 0 : null };
});
const cQuadRacine = corr((q, cv) => {
  const { r, p } = parabole(cv);
  const m = q.text.match(/\$f\((-?\d+)\) = 0\$/);
  return { p, vrai: m ? r.some((x) => eg(x, Number(m[1]))) : null };
});
const cQuadSommet = corr((q, cv) => {
  const { P, p } = parabole(cv);
  const m = q.text.match(/abscisse \$(-?\d+)\$/);
  return { p, vrai: m ? eg(Number(m[1]), -P.b / (2 * P.a)) : null };
});
const cImage = corr((q, cv) => {
  const { f, p } = parabole(cv);
  const m = q.text.match(/\$f\((-?\d+)\) = (-?\d+)\$/);
  if (!m) return { p, vrai: null };
  const x = Number(m[1]);
  if (!eg(f(x), Math.round(f(x)))) p.push("image illisible sur la grille");
  return { p, vrai: eg(f(x), Number(m[2])) };
});
const cCoefDir = corr((q, cv) => {
  const d = droite(cv);
  const m = q.text.match(/coefficient directeur de la droite est \$(-?[\d{},]+)\$/);
  return { p: [], vrai: m ? eg(lu(m[1]), d.a) : null };
});
const cOrdOrigine = corr((q, cv) => {
  const d = droite(cv);
  const m = q.text.match(/ordonnée à l'origine est \$(-?[\d{},]+)\$/);
  return { p: [], vrai: m ? eg(lu(m[1]), d.b) : null };
});

export const CORRECTEURS: CorrecteursMaths = {
  der_tangente_lire_tpl_vf_dessin: cDerTangente,
  der_tangente_signe_tpl_vf_dessin: cDerCourbe,
  der_variations_deduire_tpl_vf_dessin: cDerTableau,
  der_signe_etudier_tpl_vf_dessin: cDerSigne,
  lin_suite_graphique_tpl_vf_dessin: cSuiteTerme,
  lin_suite_variation_tpl_vf_dessin: cSuiteVar,
  lin_suite_reconnaitre_tpl_vf_dessin: cSuiteArith,
  alea_arbre_lire_tpl_vf_dessin: cPcLire,
  alea_arbre_chemin_tpl_vf_dessin: cPcInter,
  alea_arbre_somme_chemins_tpl_vf_dessin: cPcTotales,
  alea_bern_epreuve_tpl_vf_dessin: cBinArbre,
  quad_role_a_tpl_vf_dessin: cQuadA,
  quad_lire_racines_courbe_tpl_vf_dessin: cQuadRacine,
  quad_sommet_tpl_vf_dessin: cQuadSommet,
  auto_fct_image_antecedent_tpl_vf_dessin: cImage,
  auto_fct_coefficient_directeur_tpl_vf_dessin: cCoefDir,
  lin_affine_graphique_tpl_vf_dessin: cOrdOrigine,
};
