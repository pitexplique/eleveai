// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : solides CM2 (voir vf-outils.ts).
// Le solide dessiné SANS nom ni cote (comme dessin() de solides-outils.ts),
// ou un patron de cube sur quadrillage (plié pour de vrai par le correcteur).
// Pièges : pyramide / cône, cylindre / cône, cube / pavé ; ne compter que les
// faces VISIBLES (3 pour un cube), confondre sommets et arêtes, oublier la base
// de la pyramide, oublier les arêtes cachées ; un assemblage de six carrés qui
// ne se referme pas. Correcteur : correcteurs/vf-solide.ts.
// ⛔ Ni « un cube est un pavé droit » ni « un pavé est un prisme » : justes en
// maths, ils ne sont jamais tirés comme pièges.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { surQuadrillage, unPatron } from "./solides-outils";
import { fabriqueVf, pileOuFace, piege, tirer, vf, type QVf } from "./vf-outils";

type Cle = "cube" | "pave" | "pyrC" | "pyrT" | "prisme" | "cyl" | "cone" | "boule";
export const NOM_SOLIDE: Record<Cle, string> = {
  cube: "un cube", pave: "un pavé droit", pyrC: "une pyramide", pyrT: "une pyramide", prisme: "un prisme",
  cyl: "un cylindre", cone: "un cône", boule: "une boule",
};
const dessin = (c: Cle) => ({
  kind: "solide_3d",
  solide: c === "pave" ? "pave_droit" : c === "pyrC" || c === "pyrT" ? "pyramide" : c === "cyl" ? "cylindre" : c,
  ...(c === "pyrT" ? { baseTriangulaire: true } : {}),
  highlight: { base: false, hauteur: false },
  display: { showLabels: false, showDimensions: false, showFormulaHint: false },
});

/** ★1 solide_reconnaitre : ce solide est-il un cylindre ? */
const PIEGES_NOM: Record<Cle, Cle[]> = {
  cube: ["pyrC", "cyl"], pave: ["cube", "pyrC"], pyrC: ["cone", "prisme"], pyrT: ["cone", "prisme"],
  prisme: ["pyrT", "cyl"], cyl: ["cone", "boule"], cone: ["pyrC", "cyl"], boule: ["cyl", "cone"],
};
function genNom(): QVf {
  const c = tirer(Object.keys(PIEGES_NOM) as Cle[]);
  const vrai = pileOuFace();
  const dit = vrai ? c : tirer(PIEGES_NOM[c]);
  return vf(`Vrai ou faux : ce solide est ${NOM_SOLIDE[dit]}.`, vrai,
    `Méthode : on regarde les faces (planes ou courbes), la base, la pointe.\n\nCalcul : ce solide est ${NOM_SOLIDE[c]}.`,
    dessin(c));
}

/** ★1 solide_sommet_arete_face : faces, sommets, arêtes des polyèdres. */
export const COMPTE: Record<"cube" | "pave" | "pyrC" | "pyrT" | "prisme", { faces: number; sommets: number; aretes: number }> = {
  cube: { faces: 6, sommets: 8, aretes: 12 }, pave: { faces: 6, sommets: 8, aretes: 12 },
  pyrC: { faces: 5, sommets: 5, aretes: 8 }, pyrT: { faces: 4, sommets: 4, aretes: 6 }, prisme: { faces: 5, sommets: 6, aretes: 9 },
};
function genCompter(): QVf {
  const c = tirer(Object.keys(COMPTE) as (keyof typeof COMPTE)[]);
  const quoi = tirer(["faces", "sommets", "aretes"] as const);
  const n = COMPTE[c][quoi];
  const vrai = pileOuFace();
  const pieges = quoi === "faces" ? [c === "cube" || c === "pave" ? 3 : n - 1, n + 1, n - 1]
    : quoi === "sommets" ? [COMPTE[c].aretes, n - 1, n + 1]
      : [COMPTE[c].sommets, c === "cube" || c === "pave" ? 9 : n - 1, n + 1];
  const dit = vrai ? n : piege(n, pieges);
  const mot = quoi === "aretes" ? "arêtes" : quoi;
  return vf(`Vrai ou faux : ce solide a ${dit} ${mot}.`, vrai,
    `Méthode : on compte AUSSI ce qui est caché (les traits en pointillés, la face de dessous).\n\nCalcul : ${NOM_SOLIDE[c]} a ${COMPTE[c].faces} faces, ${COMPTE[c].sommets} sommets et ${COMPTE[c].aretes} arêtes.`,
    dessin(c));
}

/** ★1 solide_face : la forme des faces (cube / pavé, base de la pyramide). */
function genFace(): QVf {
  const sorte = tirer(["carres", "base_carre", "base_triangle"] as const);
  const c: Cle = sorte === "carres" ? tirer(["cube", "pave"] as const) : tirer(["pyrC", "pyrT"] as const);
  const texte = sorte === "carres" ? "toutes ses faces sont des carrés" : sorte === "base_carre" ? "sa base est un carré" : "sa base est un triangle";
  const vrai = sorte === "carres" ? c === "cube" : sorte === "base_carre" ? c === "pyrC" : c === "pyrT";
  return vf(`Vrai ou faux : ${texte}.`, vrai,
    `Méthode : on regarde la forme de chaque face sur le dessin.\n\nCalcul : ${c === "cube" ? "le cube a 6 faces carrées" : c === "pave" ? "le pavé droit a des faces rectangulaires, pas toutes carrées" : c === "pyrC" ? "cette pyramide a une base carrée" : "cette pyramide a une base triangulaire"}.`,
    dessin(c));
}

/** ★2 solide_patron : ces six carrés se replient-ils en cube ? */
function genPatron(): QVf {
  const vrai = pileOuFace();
  return vf(tirer(["Vrai ou faux : ce patron se replie en cube.", "Vrai ou faux : c’est un patron de cube."]), vrai,
    `Méthode : on plie en pensant aux faces : deux carrés ne doivent jamais arriver au même endroit.\n\nCalcul : ${vrai ? "les six carrés donnent six faces différentes : c’est un patron de cube" : "deux carrés se superposent en pliant : ce n’est pas un patron de cube"}.`,
    surQuadrillage(unPatron(vrai)));
}

const gab = fabriqueVf("solide");
export const vfSolideCm2: TutorBankItemV4[] = [
  gab("solide_reconnaitre_tpl_vf_nom", "solide_reconnaitre", 1, "Faces planes ou courbes ? Une pointe ? Une base ?", genNom),
  gab("solide_sommet_arete_face_tpl_vf_compter", "solide_sommet_arete_face", 1, "Compte aussi ce qui est caché.", genCompter),
  gab("solide_face_tpl_vf_forme", "solide_face", 1, "Regarde la forme de chaque face.", genFace),
  gab("solide_patron_tpl_vf_cube", "solide_patron", 2, "Plie dans ta tête : deux carrés au même endroit ?", genPatron),
];
