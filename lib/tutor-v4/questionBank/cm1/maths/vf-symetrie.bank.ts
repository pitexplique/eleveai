// ⭐ 11/12/2026 — SYMÉTRIE CM1 : vrai ou faux courts sur le quadrillage (voir vf-outils.ts).
// Pièges (ceux de symetrie-outils.ts) : la figure qui GLISSE au lieu de se
// retourner, un carreau de trop depuis l'axe, la figure tête en bas ; les
// diagonales du rectangle prises pour des axes, l'axe tracé au milieu d'une
// figure qui n'en a pas. Correcteur : correcteurs/vf-symetrie.ts (replie la figure).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type Axe, type Verdict, SYMS, boite, bouge, cadre, candidat, dessin, figureAsym, placer } from "./symetrie-outils";
import { type QVf, gabVf, hasard, pile, un, vf } from "./vf-outils";

const QUOI: Record<Verdict, string> = {
  oui: "Chaque sommet rouge est en face du sommet bleu, à la même distance de l’axe.",
  glisse: "La figure rouge a seulement glissé : elle n’est pas retournée comme dans un miroir.",
  distance: "La figure rouge est retournée, mais un carreau trop loin de l’axe.",
  sens: "La figure rouge est retournée dans le mauvais sens : tête en bas.",
};
/** ★1 (d petit) et ★2 (d grand, seulement « un carreau de trop ») : la figure rouge est-elle la symétrique ? */
function genImage(fin: boolean): QVf {
  const pl = placer(figureAsym(), fin ? hasard(2, 3) : hasard(0, 1));
  const v: Verdict = pile() ? "oui" : fin ? "distance" : un(["glisse", "distance", "sens"] as const);
  const rouge = candidat(pl, v);
  const { cols, rows } = cadre(pl.cols, pl.rows, rouge);
  return vf(un(["la figure rouge est la symétrique de la bleue.", "le rouge est le symétrique du bleu."]), v === "oui", `Méthode : on plie le long de l’axe ; chaque sommet doit tomber sur son symétrique, à la même distance de l’axe.\n\n${QUOI[v]}`,
    dessin({ cols, rows, source: pl.source, image: rouge, axe: pl.axe, points: true }));
}
const sansNom = (d: ReturnType<typeof dessin>) => ({ ...d, axis: { ...d.axis!, label: "" } });
/** ★1 symetrie_axe : la droite tracée est-elle un axe ? Pièges : diagonale du rectangle, milieu d'une figure sans axe. */
function genAxe(): QVf {
  for (;;) {
    const f = un(SYMS);
    const pts = bouge(f.pts, 1, 1);
    const b = boite(pts);
    const vrais: Axe[] = [], faux: Axe[] = [];
    const mx = (b.x0 + b.x1) / 2, my = (b.y0 + b.y1) / 2;
    if (f.v !== undefined) vrais.push({ type: "vertical", x: f.v + 1 }); else faux.push({ type: "vertical", x: mx });
    if (f.h !== undefined) vrais.push({ type: "horizontal", y: f.h + 1 }); else faux.push({ type: "horizontal", y: my });
    const diag: Axe = { type: "line", from: { x: b.x0, y: b.y0 }, to: { x: b.x1, y: b.y1 } };
    if (f.diag) vrais.push(diag); else if (/rectangle|losange|parallélogramme/.test(f.nom)) faux.push(diag);
    const vrai = pile();
    if (!(vrai ? vrais : faux).length) continue;
    const axe = un(vrai ? vrais : faux);
    return vf(un(["la droite verte est un axe de symétrie.", "en pliant sur la droite, tout se superpose."]), vrai, `Méthode : on imagine qu’on plie la figure le long de la droite.\n\n${vrai ? "Les deux moitiés se superposent : c’est un axe de symétrie." : `Les deux moitiés ne se superposent pas : ce n’est pas un axe.${f.piege ? ` Pour ${f.nom}, ${f.piege}.` : ""}`}`,
      // Sans l’étiquette « axe » : elle donnerait la réponse.
      sansNom(dessin({ cols: b.x1 + 2, rows: b.y1 + 2, source: pts, axe, points: false })));
  }
}
const g = (id: string, micro: string, d: 1 | 2, hint: string, gen: () => QVf) => gabVf("symetrie", id, micro, d, hint, gen);
export const vfSymetrieBank: TutorBankItemV4[] = [
  g("sym_image", "symetrie_construire", 1, "Plie le long de l’axe : chaque sommet en face, à la même distance.", () => genImage(false)),
  g("sym_image_loin", "symetrie_completer", 2, "Compte les carreaux depuis l’axe, de chaque côté.", () => genImage(true)),
  g("sym_axe", "symetrie_axe", 1, "Imagine le pliage le long de la droite.", genAxe),
];
