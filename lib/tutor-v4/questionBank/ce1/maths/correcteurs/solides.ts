// Correcteurs des vrai ou faux de solides.bank.ts (CE1, 11/12/2026) :
// reconnaissent le solide dessiné (cube et pavé mesurés sur la face avant),
// puis comptent dans leur propre table.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, decide, nombreDit } from "./vrai-faux";

function solide(q: Q): string | null {
  const c = q.canvas as any;
  if (c?.kind === "solide_3d") return !c.baseTriangulaire && !c.display?.showLabels && ["boule", "cylindre", "cone", "pyramide"].includes(c.solide) ? c.solide : null;
  if (c?.kind !== "construction" || (c.points ?? []).some((p: any) => p.nom)) return null;
  const P = (id: string) => c.points.find((p: any) => p.id === id);
  const [a, b, d] = [P("F0"), P("F1"), P("F3")];
  if (!a || !b || !d || c.polygones?.length !== 3) return null;
  return Math.abs(b.x - a.x - (d.y - a.y)) < 0.01 ? "cube" : "pave_droit";
}
const NOMS: Record<string, string> = { cube: "cube", pave_droit: "pavé", boule: "boule", cylindre: "cylindre", cone: "cône", pyramide: "pyramide" };
const T: Record<string, Record<string, number>> = {
  faces: { cube: 6, pave_droit: 6, pyramide: 5 },
  "faces plates": { cylindre: 2, cone: 1, boule: 0 },
  "face plate": { cylindre: 2, cone: 1, boule: 0 },
  sommets: { cube: 8, pave_droit: 8, pyramide: 5 },
  arêtes: { cube: 12, pave_droit: 12, pyramide: 8 },
};
const compter = (q: Q) => {
  const s = solide(q), m = q.text.match(/: (?:ce|cette) (\S+) a (\d+) (faces plates|face plate|faces|sommets|arêtes)\.$/);
  if (!s || !m || NOMS[s] !== m[1] || T[m[3]][s] === undefined) return ["dessin ou phrase illisible"];
  return decide(q, nombreDit(m[2]) === T[m[3]][s]);
};
export const CORRECTEURS: CorrecteursMaths = {
  ce1_solide_nommer_tpl_vf_nom: (q: Q) => {
    const s = solide(q), m = q.text.match(/ce solide est (?:un|une) (\S+)\.$/);
    if (!s || !m) return ["dessin ou phrase illisible"];
    if (s === "cube" && m[1] === "pavé") return ["un cube est aussi un pavé : phrase ambiguë"];
    return decide(q, NOMS[s] === m[1]);
  },
  ce1_solide_reconnaitre_tpl_vf_roule: (q: Q) => {
    const s = solide(q);
    if (!s || !/ce solide peut rouler sur la table\.$/.test(q.text)) return ["dessin ou phrase illisible"];
    return decide(q, ["boule", "cylindre", "cone"].includes(s));
  },
  ce1_solide_faces_tpl_vf_faces: compter,
  ce1_solide_sommets_aretes_tpl_vf_compter: compter,
};
