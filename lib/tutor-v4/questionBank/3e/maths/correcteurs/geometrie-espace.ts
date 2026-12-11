// Correcteurs des vrai/faux SUR LE DESSIN de geometrie-espace.bank.ts (11/12/2026) : on relit
// le solide du canvas (sa sorte, base triangulaire ou non), puis la phrase, et on recompte
// nous-mêmes noms, bases, faces, sommets et arêtes. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { formeVraiFaux, verdict } from "./vf-commun";

/** Les noms justes de chaque solide dessiné (un cube EST un pavé droit et un prisme droit). */
const NOMS: Record<string, string[]> = {
  cube: ["un cube", "un pavé droit", "un prisme droit"],
  pave_droit: ["un pavé droit", "un prisme droit"],
  prisme: ["un prisme droit"],
  pyramide: ["une pyramide"],
  cylindre: ["un cylindre"],
  cone: ["un cône"],
  boule: ["une boule"],
};
const TOUS_LES_NOMS = ["un cube", "un pavé droit", "un prisme droit", "une pyramide", "un cylindre", "un cône", "une boule", "un carré", "un rectangle", "un triangle", "un disque", "un cercle"];
const BASES: Record<string, number> = { prisme: 2, cylindre: 2, pyramide: 1, cone: 1, boule: 0 };

/** Faces, sommets, arêtes recomptés à partir de la base : n côtés. */
function fsa(cv: any): [number, number, number] | null {
  if (cv.solide === "cube" || cv.solide === "pave_droit") return [6, 8, 12];
  if (cv.solide === "prisme") return [5, 6, 9]; // le prisme dessiné est à base triangulaire
  if (cv.solide === "pyramide") {
    const n = cv.baseTriangulaire ? 3 : 4;
    return [n + 1, n + 1, 2 * n];
  }
  return null;
}

function corrVfGe(q: TutorGeneratedQuestionV4): string[] {
  const cv = q.canvas as any;
  const p = formeVraiFaux(q);
  if (cv?.kind !== "solide_3d") return [...p, "il faut un solide dessiné"];
  if (cv.display?.showLabels !== false) p.push("le dessin écrit le nom du solide");
  if (cv.display?.showDimensions !== false) p.push("le dessin écrit des cotes inutiles");
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^Vrai ou faux : ce solide est (.+)\.$/))) {
    if (!TOUS_LES_NOMS.includes(m[1])) return [...p, `nom inconnu : ${m[1]}`];
    vrai = (NOMS[cv.solide] ?? []).includes(m[1]);
  } else if ((m = t.match(/^Vrai ou faux : ce solide (?:n[’']a aucune base|a une seule base|a deux bases)\.$/))) {
    const dit = /aucune/.test(t) ? 0 : /une seule/.test(t) ? 1 : 2;
    if (!(cv.solide in BASES)) return [...p, `bases de ${cv.solide} : ambigu`];
    vrai = BASES[cv.solide] === dit;
  } else if ((m = t.match(/^Vrai ou faux : ce solide a (\d+) (faces|sommets|arêtes)\.$/))) {
    const c = fsa(cv);
    if (!c) return [...p, `pas un polyèdre : ${cv.solide}`];
    const juste = c[["faces", "sommets", "arêtes"].indexOf(m[2])];
    vrai = Number(m[1]) === juste;
  }
  return [...p, ...verdict(q, vrai)];
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_volume_solide_reconnaitre_tpl_vf_nom": corrVfGe,
  "3e_volume_solide_reconnaitre_tpl_vf_bases": corrVfGe,
  "3e_volume_representation_tpl_vf_faces": corrVfGe,
  "3e_volume_representation_tpl_vf_aretes": corrVfGe,
};
