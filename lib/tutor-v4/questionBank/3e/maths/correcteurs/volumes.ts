// Correcteurs des vrai/faux SUR LE DESSIN de volumes.bank.ts (11/12/2026) : on relit les cotes
// écrites sur le solide (ou on compte les petits cubes), puis la phrase, et on refait le
// volume nous-mêmes. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { formeVraiFaux, verdict } from "./vf-commun";

/** « 5 cm » → 5, et la cote écrite doit être celle du dessin. */
function cote(cv: any, cle: string, p: string[]): number {
  const s = String(cv.labels?.[cle] ?? "");
  const m = s.match(/^(\d+) cm$/);
  if (!m) { p.push(`cote ${cle} illisible : « ${s} »`); return NaN; }
  if (cv.dimensions?.[cle] !== undefined && cv.dimensions[cle] !== Number(m[1])) p.push(`cote ${cle} écrite ≠ dessinée`);
  return Number(m[1]);
}

function corrVfVolume(q: TutorGeneratedQuestionV4): string[] {
  const cv = q.canvas as any;
  const p = formeVraiFaux(q);
  if (cv?.kind !== "solide_3d") return [...p, "il faut un solide dessiné"];
  if (cv.labels?.volume || cv.display?.showFormulaHint) p.push("le dessin écrit le volume ou la formule");
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = q.text.match(/^Vrai ou faux : son volume est (\d+)(π?) cm³\.$/))) {
    const dit = Number(m[1]);
    if (cv.solide === "pave_droit" && !m[2]) {
      vrai = dit === cote(cv, "longueur", p) * cote(cv, "largeur", p) * cote(cv, "hauteur", p);
    } else if (cv.solide === "cylindre" && m[2]) {
      const r = cote(cv, "rayon", p);
      vrai = dit === r * r * cote(cv, "hauteur", p);
    } else return [...p, `solide ${cv.solide} inattendu`];
  } else if (cv.solide === "assemblage_cubes") {
    const cubes: { x: number; y: number; z: number }[] = cv.cubes ?? [];
    if (cv.display?.showLabels !== false) p.push("le dessin écrit le nombre de cubes");
    const k = Math.round(Math.cbrt(cubes.length));
    const cles = new Set(cubes.map((c) => `${c.x},${c.y},${c.z}`));
    const plein = k ** 3 === cubes.length && cles.size === cubes.length && cubes.every((c) => [c.x, c.y, c.z].every((v) => v >= 0 && v < k));
    if (!plein) return [...p, "ce n'est pas un grand cube plein"];
    if ((m = q.text.match(/^Vrai ou faux : ce grand cube contient (\d+) petits cubes\.$/))) vrai = Number(m[1]) === cubes.length;
    else if ((m = q.text.match(/^Vrai ou faux : côté (doublé|triplé), volume multiplié par (\d+)\.$/))) {
      if ((m[1] === "doublé" ? 2 : 3) !== k) p.push(`« ${m[1]} » mais le côté vaut ${k} petits cubes`);
      vrai = Number(m[2]) === k ** 3;
    }
  }
  return [...p, ...verdict(q, vrai)];
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_volume_pave_tpl_vf_produit": corrVfVolume,
  "3e_volume_cylindre_tpl_vf_pi": corrVfVolume,
  "3e_volume_agrandissement_reduction_tpl_vf_cubes": corrVfVolume,
};
