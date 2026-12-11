// Correcteurs des vrai ou faux de reperage.bank.ts (CE1, 11/12/2026) : relisent
// l'ordre des deux objets, les cubes, le point (nœud ou case), la flèche, et les
// lettres et nombres du quadrillage.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, compteObjets, decide, dessinMuet, nombreDit } from "./vrai-faux";

/** « le chat », « l'oiseau » : le mot de l'objet, sans article. */
const mot = (n: string) => n.replace(/^(le |la |l')/, "");
const SENS: Record<string, [string, number, number]> = { "à gauche": ["gauche", -1, 0], "à droite": ["droite", 1, 0], "en haut": ["haut", 0, 1], "en bas": ["bas", 0, -1] };
export const CORRECTEURS: CorrecteursMaths = {
  ce1_espace_positions_tpl_vf_position: (q: Q) => {
    const c = q.canvas as any, o = compteObjets(q);
    const m = q.text.match(/: (.+?) est (à gauche|à droite|au-dessus|en dessous) (?:du |de la |de l'|de )(.+)\.$/);
    if (!m || o.els.length !== 2) return ["dessin ou phrase illisible"];
    const ia = o.els.findIndex((e) => e.label === mot(m[1])), ib = o.els.findIndex((e) => e.label === mot(`le ${m[3]}`));
    if (ia < 0 || ib < 0 || ia === ib) return ["objets introuvables"];
    const colonne = c.colonnes === 1;
    if (colonne !== /au-dessus|en dessous/.test(m[2])) return ["direction hors du dessin"];
    const avant = /à gauche|au-dessus/.test(m[2]);
    return [...dessinMuet(q), ...decide(q, avant === ia < ib)];
  },
  ce1_espace_assemblages_tpl_vf_cubes: (q: Q) => {
    const c = q.canvas as any;
    if (c?.kind !== "solide_3d" || c.solide !== "assemblage_cubes" || c.cubes.some((k: any) => k.y !== 0)) return ["dessin illisible"];
    return decide(q, nombreDit(q.text) === c.cubes.length);
  },
  ce1_reperage_cases_noeuds_tpl_vf_noeud: (q: Q) => {
    const c = q.canvas as any, m = q.text.match(/est (sur un nœud|dans une case)\.$/);
    if (c?.kind !== "reperage" || c.points?.length !== 1 || !m || c.display?.showCoordinates) return ["dessin ou phrase illisible"];
    const p = c.points[0], noeud = Number.isInteger(p.x) && Number.isInteger(p.y), cas = p.x % 1 === 0.5 && p.y % 1 === 0.5;
    if (noeud === cas) return ["point ni sur un nœud ni au centre d'une case"];
    return decide(q, (m[1] === "sur un nœud") === noeud);
  },
  ce1_reperage_deplacement_tpl_vf_fleche: (q: Q) => {
    const c = q.canvas as any, m = q.text.match(/va (\d+) cases (à gauche|à droite|en haut|en bas)\.$/);
    if (c?.kind !== "reperage" || c.path?.steps?.length !== 1 || !m) return ["dessin ou phrase illisible"];
    const s = c.path.steps[0], st = c.path.start, dir = SENS[m[2]][0], [dx, dy] = SENS[s.direction === "gauche" ? "à gauche" : s.direction === "droite" ? "à droite" : s.direction === "haut" ? "en haut" : "en bas"].slice(1) as number[];
    const fx = st.x + dx * s.count, fy = st.y + dy * s.count;
    if ([st.x, fx].some((v) => v < 0 || v > c.grid.cols) || [st.y, fy].some((v) => v < 0 || v > c.grid.rows)) return ["flèche hors du quadrillage"];
    return decide(q, s.direction === dir && s.count === Number(m[1]));
  },
  ce1_reperage_coordonnees_tpl_vf_place: (q: Q) => {
    const c = q.canvas as any, m = q.text.match(/: (\S+) est en colonne (\S), ligne (\d)\.$/);
    if (c?.kind !== "reperage" || !m) return ["dessin ou phrase illisible"];
    const p = c.points.find((x: any) => x.label === m[1]);
    if (!p) return ["personnage introuvable"];
    return decide(q, c.grid.xLabels[p.x] === m[2] && c.grid.yLabels[p.y] === m[3]);
  },
};
