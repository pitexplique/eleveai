// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, droites CM2 :
// il relit les extrémités des droites tracées et refait le calcul (produit
// en croix nul = parallèles, produit scalaire nul = perpendiculaires), ou lit
// la sorte de tracé (segment, demi-droite, droite).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { choixVf, finVf } from "./vf-outils";

const SORTE: Record<string, string> = { "un segment": "segment", "une demi-droite": "demi_droite", "une droite": "droite" };

function corrVfDroite(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c?.kind !== "droites") return [...p, "il faut le canvas droites"];
  if (c.display?.showRightAngleMarkers !== false || c.display?.showParallelMarkers !== false || c.markers) p.push("un codage donne la réponse");
  if ((m = t.match(/: (\(.+?\)) et (\(.+?\)) sont (parallèles|perpendiculaires)\.$/))) {
    const [a, b] = [m[1], m[2]].map((n) => (c.lines ?? []).filter((l: any) => l.label === n));
    if (a.length !== 1 || b.length !== 1) return [...p, "droite du texte introuvable"];
    const u = { x: a[0].to.x - a[0].from.x, y: a[0].to.y - a[0].from.y };
    const w = { x: b[0].to.x - b[0].from.x, y: b[0].to.y - b[0].from.y };
    const croix = u.x * w.y - u.y * w.x, scal = u.x * w.x + u.y * w.y;
    if (m[3] === "parallèles") {
      vrai = Math.abs(croix) < 1e-6;
      // Confondues : ce ne serait pas un dessin de deux droites.
      const v = { x: b[0].from.x - a[0].from.x, y: b[0].from.y - a[0].from.y };
      if (vrai && Math.abs(u.x * v.y - u.y * v.x) < 1e-6) p.push("les deux droites sont confondues");
    } else vrai = Math.abs(scal) < 1e-6;
    // Lisible sur le quadrillage : extrémités sur des nœuds.
    for (const l of [a[0], b[0]]) for (const s of [l.from, l.to]) if (s.x % 40 || s.y % 40) p.push("extrémité hors d’un nœud du quadrillage");
  } else if ((m = t.match(/ce tracé est (un segment|une demi-droite|une droite)\.$/))) {
    if ((c.lines ?? []).length !== 1) return [...p, "il faut un seul tracé"];
    vrai = c.lines[0].type === SORTE[m[1]];
  }
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  droite_parallele_tpl_vf_quadrillage: corrVfDroite,
  droite_perpendiculaire_tpl_vf_quadrillage: corrVfDroite,
  droite_reconnaitre_tpl_vf_trace: corrVfDroite,
  droite_defi_tpl_vf_trois_droites: corrVfDroite,
};
