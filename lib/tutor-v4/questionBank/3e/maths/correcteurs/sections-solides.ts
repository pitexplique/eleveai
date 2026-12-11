// Correcteurs des vrai/faux SUR LE DESSIN de sections_solides.bank.ts (11/12/2026) : on relit
// le solide et la coupe du canvas, puis la phrase, et on décide nous-mêmes de la forme vraie
// de la section et de la position du plan. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { formeVraiFaux, verdict } from "./vf-commun";

/** Ce que la section EST vraiment, pour chaque coupe dessinée. */
function proprietes(solide: string, section: string): string[] | null {
  const parallele = section === "parallele_base" || section === "horizontale";
  if (solide === "cube") {
    if (section === "diagonale") return ["est un rectangle non carré", "est un rectangle"];
    return ["est un carré", "est un rectangle"];
  }
  if (solide === "pave_droit") return ["est un rectangle"];
  if (solide === "cylindre") return parallele ? ["est un disque", "a la forme de la base"] : ["est un rectangle"];
  if (solide === "cone") return parallele ? ["est un disque", "a la forme de la base"] : section === "verticale" ? ["est un triangle"] : null;
  if (solide === "pyramide") return parallele ? ["a la forme de la base"] : section === "verticale" ? ["est un triangle"] : null;
  return null;
}
const CONNUES = ["est un carré", "est un rectangle", "est un rectangle non carré", "est un triangle", "est un disque", "est un ovale", "est un losange", "a la forme de la base"];

function corrVfSection(q: TutorGeneratedQuestionV4): string[] {
  const cv = q.canvas as any;
  const p = formeVraiFaux(q);
  if (cv?.kind !== "section_solide") return [...p, "il faut un solide coupé"];
  if (cv.display?.showSectionName !== false) p.push("le dessin écrit le nom de la section");
  if (cv.labels?.section) p.push("le dessin nomme la section");
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = q.text.match(/^Vrai ou faux : la section (.+)\.$/))) {
    const vraies = proprietes(cv.solide, cv.section);
    if (!vraies) return [...p, `coupe inattendue : ${cv.solide} ${cv.section}`];
    if (!CONNUES.includes(m[1])) return [...p, `forme inconnue : ${m[1]}`];
    vrai = vraies.includes(m[1]);
  } else if ((m = q.text.match(/^Vrai ou faux : le plan est (parallèle|perpendiculaire) à la base\.$/))) {
    if (cv.solide === "cube" || cv.solide === "pave_droit") return [...p, "la base d'un pavé est ambiguë"];
    const parallele = cv.section === "parallele_base" || cv.section === "horizontale";
    vrai = (m[1] === "parallèle") === parallele;
  }
  return [...p, ...verdict(q, vrai)];
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_section_reconnaitre_tpl_vf_plan": corrVfSection,
  "3e_section_pave_cube_tpl_vf_forme": corrVfSection,
  "3e_section_cylindre_tpl_vf_forme": corrVfSection,
  "3e_section_cone_pyramide_tpl_vf_forme": corrVfSection,
};
