// Correcteurs des vrai ou faux « géométrie, repérage, données, algorithmique,
// problèmes » du CE2 (11/12/2026) : on relit la figure, le graphique, les blocs.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { lireObjets, verdict } from "../vrai-faux/outils-vf-ce2";

const N = Number;
type P = { x: number; y: number };
const d2 = (a: P, b: P) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
const droit = (a: P, o: P, b: P) => Math.abs((a.x - o.x) * (b.x - o.x) + (a.y - o.y) * (b.y - o.y)) < 1e-6;
/** La nature d'un quadrilatère lue sur ses SOMMETS (pas sur le texte). */
function nature(pts: Record<string, P>): string {
  const [A, B, C, D] = ["A", "B", "C", "D"].map((k) => pts[k]);
  const cotes = [d2(A, B), d2(B, C), d2(C, D), d2(D, A)];
  const egaux = cotes.every((c) => Math.abs(c - cotes[0]) < 1e-6);
  const droits = droit(D, A, B) && droit(A, B, C) && droit(B, C, D);
  return egaux && droits ? "carré" : droits ? "rectangle" : egaux ? "losange" : "autre";
}
const cle = (pts: P[]) => pts.map((p) => `${p.x},${p.y}`).sort().join(" ");
const SOLIDES: Record<string, string> = { cube: "cube", pavé: "pave_droit", pyramide: "pyramide", cylindre: "cylindre", cône: "cone", boule: "boule" };
const FACES: Record<string, number> = { cube: 6, pave_droit: 6, pyramide: 5 };
function executer(blocks: any[]): number {
  return blocks.reduce((s, b) => s + (b.type === "move" ? b.value : b.type === "repeat" ? b.times * executer(b.children ?? []) : 0), 0);
}

function corr(q: any): string[] {
  const t: string = q.text, c = q.canvas;
  let m: RegExpMatchArray | null;
  switch (c?.kind) {
    case "quadrilatere": {
      if ((m = t.match(/cette figure est un (carré|rectangle|losange)\./))) {
        const n = nature(c.points);
        const codes = c.marks ?? {};
        const codeDroits = (codes.rightAnglesAt ?? []).length === 4, codeEgaux = (codes.equalSides ?? []).length === 3;
        if (codeDroits !== (n === "carré" || n === "rectangle") || codeEgaux !== (n === "carré" || n === "losange")) return verdict(q, "codages ≠ figure");
        if (n === "carré" && m[1] !== "carré") return verdict(q, "question ambiguë sur un carré");
        return verdict(q, m[1] === n);
      }
      break;
    }
    case "angle": {
      const a = c.angle.angleDeg;
      if (c.angle.display?.showMeasure !== false) return verdict(q, "mesure écrite");
      if (Math.abs(a - 90) > 0 && Math.abs(a - 90) < 25) return verdict(q, "angle presque droit");
      if (/cet angle est droit\./.test(t)) return verdict(q, a === 90);
      if ((m = t.match(/cet angle est (plus grand|plus petit) qu'un droit\./))) return verdict(q, m[1] === "plus grand" ? a > 90 : a < 90);
      break;
    }
    case "solide_3d": {
      if ((m = t.match(/ce solide est une? (\S+)\./))) return verdict(q, SOLIDES[m[1]] ? SOLIDES[m[1]] === c.solide : "solide inconnu");
      if ((m = t.match(/ce solide a (\d+) faces\./))) return verdict(q, FACES[c.solide] ? N(m[1]) === FACES[c.solide] : "solide inattendu");
      break;
    }
    case "transformation": {
      const ax = c.axis?.type === "vertical" ? c.axis.x : NaN;
      if (Number.isNaN(ax)) return verdict(q, "axe vertical attendu");
      const src: P[] = c.source.points, img = src.map((p) => ({ x: 2 * ax - p.x, y: p.y }));
      if (/les deux figures sont symétriques\./.test(t)) return verdict(q, c.image ? cle(img) === cle(c.image.points) : "image absente");
      if (/la droite est un axe de symétrie\./.test(t)) return verdict(q, !c.image ? cle(img) === cle(src) : "image en trop");
      break;
    }
    case "reperage": {
      const [p] = c.points ?? [];
      if (c.display?.showCoordinates) return verdict(q, "coordonnées écrites");
      if (p && (m = t.match(/(\w) est au point \((\d+) ; (\d+)\)\./))) return verdict(q, p.label === m[1] ? p.x === N(m[2]) && p.y === N(m[3]) : "point inconnu");
      break;
    }
    case "stat_graph": {
      if (c.display?.showValues !== false) return verdict(q, "valeurs écrites sur les barres");
      const v = (l: string) => c.data.find((d: any) => d.label === l)?.value;
      if ((m = t.match(/: (\d+) enfants préfèrent les (\S+)\./))) return verdict(q, v(m[2]) !== undefined ? N(m[1]) === v(m[2]) : "catégorie inconnue");
      if ((m = t.match(/les (\S+) sont les plus choisies\./))) { const max = Math.max(...c.data.map((d: any) => d.value)); return verdict(q, c.data.filter((d: any) => d.value === max).length === 1 ? v(m[1]) === max : "deux maximums"); }
      if ((m = t.match(/les (\S+) ont (\d+) voix de plus\./))) {
        if (c.data.length !== 2) return verdict(q, "deux barres attendues");
        const autre = c.data.find((d: any) => d.label !== m![1]);
        return verdict(q, N(m[2]) === v(m[1]) - autre.value);
      }
      break;
    }
    case "scratch": {
      if ((m = t.match(/le robot avance de (\d+) cases\./))) return verdict(q, N(m[1]) === executer(c.blocks));
      break;
    }
    case "objets": {
      const o = lireObjets(c);
      if (o && (m = t.match(/en tout, c'est (\d+) ([×+]) (\d+) /))) {
        const egaux = o.length >= 2 && o.every((e) => e.quoi === o[0].quoi && e.nombre === o[0].nombre);
        if (egaux) return verdict(q, N(m[1]) === o.length && N(m[3]) === o[0].nombre ? m[2] === "×" : "paquets ≠ phrase");
        if (o.length === 2 && o[0].quoi !== o[1].quoi) return verdict(q, N(m[1]) === o[0].nombre && N(m[3]) === o[1].nombre ? m[2] === "+" : "tas ≠ phrase");
      }
      break;
    }
  }
  return verdict(q, `phrase non lue : ${t}`);
}
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(
  ["ce2_figure_reconnaitre_tpl_vf_carre_rectangle", "ce2_figure_losange_tpl_vf_losange", "ce2_angle_droit_tpl_vf_equerre", "ce2_angle_droit_codage_tpl_vf_compare",
   "ce2_solide_reconnaitre_tpl_vf_nom", "ce2_solide_decrire_tpl_vf_faces", "ce2_symetrie_completer_tpl_vf_image", "ce2_symetrie_axe_tpl_vf_axe",
   "ce2_reperage_coordonnees_tpl_vf_point", "ce2_donnees_lire_graphique_tpl_vf_barre", "ce2_donnees_interpreter_tpl_vf_plus_choisi", "ce2_donnees_probleme_tpl_vf_de_plus",
   "ce2_algo_instruction_tpl_vf_sequence", "ce2_algo_repetition_tpl_vf_repeter", "ce2_probleme_choisir_operation_tpl_vf_operation"].map((id) => [id, corr]),
);
