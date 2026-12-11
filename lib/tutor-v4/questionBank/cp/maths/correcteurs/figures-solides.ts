// Correcteurs des vrai ou faux du CP, figures et solides (11/12/2026) : on
// reconnaît la forme d'après le dessin (sommets, longueurs des côtés, type de
// solide), on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { phrase, reglesVf, verdict, type Q } from "./outils-vf";

const NOMS: Record<string, string> = {
  "un carré": "carre", "un rectangle": "rectangle", "un triangle": "triangle", "un disque": "disque",
  "un cube": "cube", "un pavé": "pave_droit", "une boule": "boule", "un cylindre": "cylindre", "un cône": "cone",
};

/** La figure dessinée, reconnue d'après ses sommets. */
function figureLue(c: any): { fig?: string; cotes?: number; p: string[] } {
  if (c?.showLabels || c?.display?.showLabels || c?.display?.showSides) return { p: ["noms ou mesures écrits sur la figure"] };
  if (c?.kind === "cercle") return { fig: "disque", cotes: 0, p: [] };
  if (c?.kind === "triangle") return { fig: "triangle", cotes: 3, p: [] };
  if (c?.kind !== "quadrilatere") return { p: ["figure inconnue"] };
  const { A, B, C, D } = c.points;
  const d = (u: any, v: any) => Math.hypot(u.x - v.x, u.y - v.y);
  const cotes = [d(A, B), d(B, C), d(C, D), d(D, A)];
  const diag = [d(A, C), d(B, D)];
  if (Math.abs(diag[0] - diag[1]) > 3 || Math.abs(cotes[0] - cotes[2]) > 3 || Math.abs(cotes[1] - cotes[3]) > 3) return { p: ["quadrilatère qui n'est pas un rectangle"] };
  const ecart = Math.abs(cotes[0] - cotes[1]);
  if (ecart > 3 && ecart < 30) return { p: [`rectangle presque carré (écart ${ecart.toFixed(0)} px)`] };
  return { fig: ecart <= 3 ? "carre" : "rectangle", cotes: 4, p: [] };
}

function corrFigure(q: Q): string[] {
  const p = reglesVf(q);
  const f = figureLue(q.canvas);
  const m = phrase(q).match(/^c'est (un \S+)\.$/);
  if (!f.fig || !m || !NOMS[m[1]]) return [...p, ...f.p, `phrase ou figure non lue : ${phrase(q)}`];
  return [...p, ...verdict(q, NOMS[m[1]] === f.fig)];
}

function corrCotes(q: Q): string[] {
  const p = reglesVf(q);
  const f = figureLue(q.canvas);
  const m = phrase(q).match(/^cette figure a (\d) côtés\.$/);
  if (!f.cotes || !m) return [...p, ...f.p, `phrase ou figure non lue : ${phrase(q)}`];
  return [...p, ...verdict(q, Number(m[1]) === f.cotes)];
}

function corrSolide(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "solide_3d" || c.display?.showLabels || c.display?.showDimensions) return [...p, "un solide sans nom ni mesure attendu"];
  const s = c.solide === "assemblage_cubes" && c.cubes?.length === 1 ? "cube" : c.solide;
  const m = phrase(q).match(/^c'est (une? \S+)\.$/);
  if (!m || !NOMS[m[1]]) return [...p, `phrase non lue : ${phrase(q)}`];
  return [...p, ...verdict(q, NOMS[m[1]] === s)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_figure_reconnaitre_tpl_vf_nom: corrFigure,
  cp_figure_decrire_tpl_vf_cotes: corrCotes,
  cp_solide_reconnaitre_tpl_vf_nom: corrSolide,
};
