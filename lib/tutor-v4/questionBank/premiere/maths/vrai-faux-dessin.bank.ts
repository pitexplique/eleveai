// =====================================================================
// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN, PREMIÈRE (tronc commun).
// Frédéric : « trop de phrases ; il manque des questions courtes, style vrai ou
// faux, avec dessin » ; « il y a des élèves faibles » ; « adapte le même système
// de la terminale jusqu'au CP ». Mêmes générateurs que la Terminale spé quand la
// notion est la même (tangente, tableau de variations, nuage de points, arbres),
// plus la parabole, la droite et la lecture d'image propres à la 1re.
// Rangés en tête de la banque (index.ts). Correcteurs : correcteurs/vrai-faux-dessin.ts.
// =====================================================================
import type { TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { entre, un, nL } from "../../lycee-commun";
import { figure } from "../../terminale-spe/maths/courbes-commun";
import {
  vf, dite,
  genVfDerTableau, genVfDerSigne, genVfDerTangente, genVfDerCourbe,
  genVfSuiteVariation, genVfSuiteTerme, genVfSuiteArith,
  genVfPcLire, genVfPcInter, genVfPcTotales, genVfBinArbre,
} from "../../terminale-spe/maths/vrai-faux-dessin.bank";

type Q = TutorGeneratedQuestionV4;
const gab = (notionId: string, id: string, microId: string, difficulty: number, hint: string, generate: () => Q): TutorBankItemV4 =>
  ({ kind: "template", id, niveau: "premiere", matiere: "maths", notionId, microId, difficulty, theme: "neutral", hint, tags: [notionId, "vrai_faux", "canvas", "template"], generate }) as TutorBankItemV4;

/** Une parabole $a(x - r_1)(x - r_2)$ à racines entières et sommet entier. */
function parabole() {
  const a = un([-1, -0.5, 0.5, 1]);
  const d = Math.abs(a) === 1 ? un([2, 4]) : 4;
  const r1 = entre(-3, 3 - d), r2 = r1 + d;
  const h = (r1 + r2) / 2, k = (-a * d * d) / 4;
  const canvas = {
    ...figure({ xmin: r1 - 2, xmax: r2 + 2, ymin: -5, ymax: 5 }),
    courbes: [{ id: "f", type: "quadratique" as const, a, b: -a * (r1 + r2), c: a * r1 * r2 }],
  };
  return { a, r1, r2, h, k, f: (x: number) => a * (x - r1) * (x - r2), canvas };
}
function genVfQuadA(): Q {
  const { a, canvas } = parabole();
  const vrai = Math.random() < 0.5;
  const ditPos = vrai ? a > 0 : a < 0;
  return vf(
    `Vrai ou faux : si $f(x) = ax^2 + bx + c$, alors $a ${ditPos ? ">" : "<"} 0$.`,
    vrai,
    `La parabole est tournée vers le ${a > 0 ? "haut (comme un bol)" : "bas (comme un toit)"} : $a ${a > 0 ? ">" : "<"} 0$.`,
    canvas,
  );
}
function genVfQuadRacine(): Q {
  const { r1, r2, h, k, canvas } = parabole();
  const vrai = Math.random() < 0.5;
  const r = un([r1, r2]);
  const v = vrai ? r : dite(false, r, [h, k, -r].filter((x) => x !== r1 && x !== r2));
  return vf(
    `Vrai ou faux : $f(${v}) = 0$.`,
    vrai,
    `$f(x) = 0$ là où la parabole coupe l'axe des abscisses : en $x = ${r1}$ et en $x = ${r2}$.`,
    canvas,
  );
}
function genVfQuadSommet(): Q {
  const { r1, r2, h, k, canvas } = parabole();
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, h, [r1, r2, k]);
  return vf(
    `Vrai ou faux : le sommet a pour abscisse $${v}$.`,
    vrai,
    `Le sommet est le point le plus ${k < 0 ? "bas" : "haut"} de la parabole, à mi-chemin des racines ${r1} et ${r2} : son abscisse est ${h} (et son ordonnée ${k}).`,
    canvas,
  );
}
function genVfImage(): Q {
  const { f, r1, r2, canvas } = parabole();
  const xs = [];
  for (let x = r1 - 1; x <= r2 + 1; x++) if (Number.isInteger(f(x)) && Math.abs(f(x)) <= 4) xs.push(x);
  const x = un(xs), y = f(x);
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, y, [f(x + 1), f(x - 1), x].filter((t) => Number.isInteger(t) && Math.abs(t) <= 5));
  return vf(
    `Vrai ou faux : $f(${x}) = ${v}$.`,
    vrai,
    `On part de $x = ${x}$ sur l'axe horizontal, on monte (ou descend) jusqu'à la courbe et on lit la hauteur : $f(${x}) = ${y}$.`,
    canvas,
  );
}
/** Une droite $y = mx + p$ sur la grille. */
function droite() {
  const m = un([-2, -1, -0.5, 0.5, 1, 2]);
  const p = un([-3, -2, -1, 1, 2, 3]);
  const canvas = figure({ xmin: -4, xmax: 4, ymin: -5, ymax: 5, droites: [{ a: m, b: p, couleur: "#2563eb", id: "d" }] });
  return { m, p, canvas };
}
function genVfCoefDir(): Q {
  const { m, p, canvas } = droite();
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, m, [p, -m, 1 / m]);
  return vf(
    `Vrai ou faux : le coefficient directeur de la droite est $${nL(v)}$.`,
    vrai,
    `Quand $x$ avance de 1, la droite ${m > 0 ? "monte" : "descend"} de ${nL(Math.abs(m))} : le coefficient directeur est $${nL(m)}$. (${nL(p)} est l'ordonnée à l'origine.)`,
    canvas,
  );
}
function genVfOrdOrigine(): Q {
  const { m, p, canvas } = droite();
  const vrai = Math.random() < 0.5;
  const v = dite(vrai, p, [m, -p, -p / m]);
  return vf(
    `Vrai ou faux : l'ordonnée à l'origine est $${nL(v)}$.`,
    vrai,
    `La droite coupe l'axe des ordonnées en $${nL(p)}$ : c'est l'ordonnée à l'origine (la valeur pour $x = 0$).`,
    canvas,
  );
}

export const vraiFauxDessinPremiereBank: TutorBankItemV4[] = [
  gab("der_graphique", "der_tangente_lire_tpl_vf_dessin", "der_tangente_lire", 2, "f'(a) est la pente de la tangente en A : de combien elle monte quand x avance de 1.", genVfDerTangente),
  gab("der_graphique", "der_tangente_signe_tpl_vf_dessin", "der_tangente_signe", 2, "La courbe monte : f'(x) ≥ 0. Elle descend : f'(x) ≤ 0.", genVfDerCourbe),
  gab("der_variations", "der_variations_deduire_tpl_vf_dessin", "der_variations_deduire", 1, "Le signe de f'(x) donne le sens de la flèche.", genVfDerTableau),
  gab("der_signe", "der_signe_etudier_tpl_vf_dessin", "der_signe_etudier", 1, "Flèche qui monte : f'(x) ≥ 0. Flèche qui descend : f'(x) ≤ 0.", genVfDerSigne),
  gab("lin_suite_terme_general", "lin_suite_graphique_tpl_vf_dessin", "lin_suite_graphique", 1, "u₀ est le point d'abscisse 0 ; u₃ celui d'abscisse 3.", genVfSuiteTerme),
  gab("lin_suite_terme_general", "lin_suite_variation_tpl_vf_dessin", "lin_suite_variation", 1, "Les points montent ou descendent ?", genVfSuiteVariation),
  gab("lin_suite_arithmetique", "lin_suite_reconnaitre_tpl_vf_dessin", "lin_suite_reconnaitre", 2, "Arithmétique : les points sont alignés.", genVfSuiteArith),
  gab("alea_arbre", "alea_arbre_lire_tpl_vf_dessin", "alea_arbre_lire", 1, "P_A(B) est sur la branche de A vers B.", genVfPcLire),
  gab("alea_arbre_calcul", "alea_arbre_chemin_tpl_vf_dessin", "alea_arbre_chemin", 1, "Le long d'un chemin, on multiplie.", genVfPcInter),
  gab("alea_arbre_calcul", "alea_arbre_somme_chemins_tpl_vf_dessin", "alea_arbre_somme_chemins", 2, "Additionne les chemins qui mènent à B.", genVfPcTotales),
  gab("alea_bernoulli", "alea_bern_epreuve_tpl_vf_dessin", "alea_bern_epreuve", 2, "Multiplie le long d'un chemin, additionne les chemins.", genVfBinArbre),
  gab("quad_parabole", "quad_role_a_tpl_vf_dessin", "quad_role_a", 1, "Parabole vers le haut : a > 0 ; vers le bas : a < 0.", genVfQuadA),
  gab("quad_parabole", "quad_lire_racines_courbe_tpl_vf_dessin", "quad_lire_racines_courbe", 1, "f(x) = 0 là où la courbe coupe l'axe des abscisses.", genVfQuadRacine),
  gab("quad_sommet_axe", "quad_sommet_tpl_vf_dessin", "quad_sommet", 2, "Le sommet est à mi-chemin des deux racines.", genVfQuadSommet),
  gab("auto_lecture_graphique", "auto_fct_image_antecedent_tpl_vf_dessin", "auto_fct_image_antecedent", 1, "f(x) : pars de x sur l'axe horizontal, lis la hauteur de la courbe.", genVfImage),
  gab("auto_droites", "auto_fct_coefficient_directeur_tpl_vf_dessin", "auto_fct_coefficient_directeur", 1, "Avance de 1 en x : de combien la droite monte-t-elle ?", genVfCoefDir),
  gab("lin_affine_lecture", "lin_affine_graphique_tpl_vf_dessin", "lin_affine_graphique", 1, "L'ordonnée à l'origine : là où la droite coupe l'axe vertical.", genVfOrdOrigine),
];
