// Correcteurs des vrai/faux SUR LE DESSIN de 3e (11/12/2026), banque correspondante
// dans ../ : chaque correcteur relit le canvas et la phrase, refait le calcul. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;
const egal = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const nb = (s: string) => Number(String(s).replace(",", "."));

/** Fonction linéaire, tableau, image, évolution : on relit le dessin et on décide nous-mêmes. */
function corrVfProp3e(q: Q): string[] {
  const cv = q.canvas as any;
  const p: string[] = [];
  const ch = (q.choices ?? []).map((c) => String(c).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const t = q.text;
  const mots = t.replace(/^Vrai ou faux : /, "").split(/\s+/).length;
  if (!/^Vrai ou faux : /.test(t) || mots < 3 || mots > 9) p.push(`phrase de ${mots} mots (après « Vrai ou faux : ») ou mal tournée`);
  if (!cv) return [...p, "il faut un dessin"];
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (cv.kind === "tableau_proportionnalite") {
    if ((cv.missing ?? []).length) p.push("une case à remplir dans un vrai ou faux");
    const haut: number[] = cv.values[0].map(nb), bas: number[] = cv.values[1].map(nb);
    if ([...haut, ...bas].some((x) => !Number.isFinite(x))) return [...p, "tableau illisible"];
    if (/^Vrai ou faux : ce tableau est de proportionnalité\.$/.test(t)) vrai = bas.every((y, i) => egal(y * haut[0], bas[0] * haut[i]));
  } else if (cv.kind === "fonctionGraphique") {
    const pts: { x: number; y: number }[] = cv.points ?? [];
    if (pts.length < 3) return [...p, "trop peu de points"];
    if (cv.titre) p.push("un titre sur le repère");
    if (pts.some((pt) => pt.x < cv.xmin || pt.x > cv.xmax || pt.y < cv.ymin || pt.y > cv.ymax)) p.push("un point hors du cadre");
    const d = (cv.courbes ?? [])[0];
    const surDroite = (a: number, b: number) => pts.every((pt) => egal(pt.y, a * pt.x + b));
    if (d && !surDroite(d.a, d.b ?? 0)) p.push("les points ne sont pas sur la droite tracée");
    const a0 = (pts[1].y - pts[0].y) / (pts[1].x - pts[0].x);
    const alignes = surDroite(a0, pts[0].y - a0 * pts[0].x);
    const lineaire = alignes && egal(pts[0].y - a0 * pts[0].x, 0);
    if (/^Vrai ou faux : ce graphique représente une fonction linéaire\.$/.test(t)) vrai = lineaire;
    else if ((m = t.match(/^Vrai ou faux : l'image de (\d+) est (\d+)\.$/))) {
      if (!lineaire) p.push("la droite n'est pas celle d'une fonction linéaire");
      const [X, Y] = [Number(m[1]), Number(m[2])];
      const v = (cv.misesEnEvidence ?? [])[0]?.verticale?.x;
      if (v !== X) p.push(`trait rouge en ${v}, phrase en ${X}`);
      if (X > cv.xmax || a0 * X > cv.ymax) p.push("le point à lire sort du cadre");
      vrai = egal(Y, a0 * X);
    }
  } else if (cv.kind === "stat_graph") {
    const dt = cv.data ?? [];
    if (cv.display?.showValues !== false || !cv.display?.showAxis) p.push("les valeurs doivent se lire sur l'axe, pas sur les barres");
    if (dt.length !== 2 || dt[0].label !== "Avant" || dt[1].label !== "Après") return [...p, "deux barres Avant / Après attendues"];
    const st = cv.display?.step ?? 1;
    if (dt.some((b: any) => !Number.isInteger(b.value / st))) p.push("une barre entre deux graduations");
    const [a, b] = [dt[0].value, dt[1].value];
    if ((m = t.match(/^Vrai ou faux : la valeur (augmente|diminue) de (\d+) %\.$/)))
      vrai = (m[1] === "augmente") === b > a && egal((Math.abs(b - a) / a) * 100, Number(m[2]));
    else if ((m = t.match(/^Vrai ou faux : on a multiplié par (\d+(?:,\d+)?)\.$/))) vrai = egal(nb(m[1]) * a, b);
  }
  if (vrai === null) return [...p, `phrase non lue : ${t}`];
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_prop_reconnaitre_tpl_vf_lineaire": corrVfProp3e,
  "3e_prop_table_tpl_vf_tableau": corrVfProp3e,
  "3e_prop_quatrieme_tpl_vf_image": corrVfProp3e,
  "3e_prop_evolution_tpl_vf_barres": corrVfProp3e,
};
