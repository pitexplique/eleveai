// Correcteurs des vrai/faux SUR LE DESSIN de 3e (11/12/2026), banque correspondante
// dans ../ : chaque correcteur relit le canvas et la phrase, refait le calcul. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;
type P2 = { x: number; y: number };
const eq = (a: number, b: number) => Math.abs(a - b) < 1e-9;

/** Règles communes : choix « vrai/faux », phrase courte (3 à 9 mots après « Vrai ou faux : »). */
function communVf(q: Q): string[] {
  const p: string[] = [];
  const ch = (q.choices ?? []).map((c) => String(c).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const m = q.text.match(/^Vrai ou faux : (.+)$/);
  if (!m) return [...p, `phrase non lue : ${q.text}`];
  const n = m[1].trim().split(/\s+/).length;
  if (n < 3 || n > 9) p.push(`${n} mots après « Vrai ou faux : »`);
  return p;
}

/** Toutes les transformations qui envoient A sur B (sommets dans l'ordre). */
function transfosDe(A: P2[], B: P2[]): Set<string> {
  const s = new Set<string>();
  const tous = (f: (a: P2, b: P2) => boolean) => A.every((a, i) => f(a, B[i]));
  const d0 = { x: B[0].x - A[0].x, y: B[0].y - A[0].y };
  if (!(eq(d0.x, 0) && eq(d0.y, 0)) && tous((a, b) => eq(b.x - a.x, d0.x) && eq(b.y - a.y, d0.y))) s.add("translation");
  const m0 = { x: A[0].x + B[0].x, y: A[0].y + B[0].y };
  if (tous((a, b) => eq(a.x + b.x, m0.x) && eq(a.y + b.y, m0.y))) {
    s.add("symetrie_centrale");
    s.add("rotation"); // demi-tour
    s.add("homothetie"); // rapport −1
  }
  for (const k of [1, -1]) {
    const r = { x: -k * A[0].y, y: k * A[0].x };
    const u = B[0].x - r.x, v = B[0].y - r.y;
    const c = { x: (u - k * v) / 2, y: (k * u + v) / 2 };
    if (tous((a, b) => eq(b.x - c.x, -k * (a.y - c.y)) && eq(b.y - c.y, k * (a.x - c.x)))) s.add("rotation");
  }
  const i = A.findIndex((a, j) => !(eq(a.x, B[j].x) && eq(a.y, B[j].y)));
  if (i >= 0) {
    const u = { x: B[i].x - A[i].x, y: B[i].y - A[i].y }, m = { x: (A[i].x + B[i].x) / 2, y: (A[i].y + B[i].y) / 2 };
    const refl = (p: P2) => { const t = ((p.x - m.x) * u.x + (p.y - m.y) * u.y) / (u.x * u.x + u.y * u.y); return { x: p.x - 2 * t * u.x, y: p.y - 2 * t * u.y }; };
    if (tous((a, b) => { const r = refl(a); return eq(r.x, b.x) && eq(r.y, b.y); })) s.add("symetrie_axiale");
  }
  // Homothétie : B_j − B_0 = k (A_j − A_0) pour tous les j, avec k ≠ 0 et k ≠ 1.
  const j = A.findIndex((a) => !(eq(a.x, A[0].x) && eq(a.y, A[0].y)));
  if (j > 0) {
    const ax = A[j].x - A[0].x, ay = A[j].y - A[0].y;
    const k = (ax !== 0 ? (B[j].x - B[0].x) / ax : (B[j].y - B[0].y) / ay);
    if (!eq(k, 0) && !eq(k, 1) && tous((a, b) => eq(b.x - B[0].x, k * (a.x - A[0].x)) && eq(b.y - B[0].y, k * (a.y - A[0].y)))) s.add("homothetie");
  }
  return s;
}

const NOMS: Record<string, string> = {
  "une translation": "translation",
  "une symétrie axiale": "symetrie_axiale",
  "une symétrie centrale": "symetrie_centrale",
  "une rotation": "rotation",
  "une homothétie": "homothetie",
};

function corrVfTransfo3e(q: Q): string[] {
  const p = communVf(q);
  const cv = q.canvas as any;
  if (!cv || cv.kind !== "transformation") return [...p, "il faut la figure"];
  if (cv.axis || cv.center || cv.vector) p.push("le dessin montre l'axe, le centre ou la flèche");
  if (cv.display?.showTransformationInfo !== false) p.push("le dessin écrit le nom de la transformation");
  const A: P2[] = cv.source?.points ?? [], B: P2[] = cv.image?.points ?? [];
  if (A.length < 3 || A.length !== B.length) return [...p, "F et F' illisibles"];
  for (const pt of [...A, ...B]) if (pt.x < 0 || pt.y < 0 || pt.x > cv.grid.cols || pt.y > cv.grid.rows) p.push("sommet hors du quadrillage");
  const m = q.text.match(/^Vrai ou faux : F' est l'image de F par (.+)\.$/);
  if (!m || !NOMS[m[1]]) return [...p, `phrase non lue : ${q.text}`];
  const s = transfosDe(A, B);
  if (!s.size) p.push("aucune transformation ne relie F et F'");
  const vrai = s.has(NOMS[m[1]]);
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"} (${[...s].join(", ")})`);
  return p;
}

/** Homothétie : on recalcule l'image comme le canvas et on relit le rapport en comptant les carreaux. */
function corrVfHomo3e(q: Q): string[] {
  const p = communVf(q);
  const cv = q.canvas as any;
  if (!cv || cv.kind !== "homothetie") return [...p, "il faut le dessin de l'homothétie"];
  if (cv.display?.showInfo) p.push("le dessin écrit k");
  if (cv.mesure) p.push("le dessin écrit une longueur");
  const O: P2 = cv.centre, A: P2[] = cv.source?.points ?? [], k: number = cv.rapport;
  if (A.length < 3) return [...p, "F illisible"];
  const B = A.map((a) => ({ x: O.x + k * (a.x - O.x), y: O.y + k * (a.y - O.y) }));
  for (const pt of [O, ...A, ...B]) {
    if (pt.x < 0 || pt.y < 0 || pt.x > cv.grid.cols || pt.y > cv.grid.rows) p.push("point hors du quadrillage");
    if (!Number.isInteger(pt.x) || !Number.isInteger(pt.y)) p.push("sommet hors des nœuds : rapport illisible");
  }
  if (A.some((a) => eq(a.x, O.x) && eq(a.y, O.y))) p.push("un sommet de F est sur O");
  // Rapport relu sur le dessin : distances et côté, sur le premier sommet.
  const dA = Math.hypot(A[0].x - O.x, A[0].y - O.y), dB = Math.hypot(B[0].x - O.x, B[0].y - O.y);
  const memeCote = (A[0].x - O.x) * (B[0].x - O.x) + (A[0].y - O.y) * (B[0].y - O.y) > 0;
  const lu = (memeCote ? 1 : -1) * (dB / dA);
  let vrai: boolean;
  if (/^Vrai ou faux : le rapport de l'homothétie est négatif\.$/.test(q.text)) vrai = lu < 0;
  else {
    const m = q.text.match(/^Vrai ou faux : le rapport de l'homothétie est (−?)(\d+(?:,\d+)?)\.$/);
    if (!m) return [...p, `phrase non lue : ${q.text}`];
    const dit = (m[1] ? -1 : 1) * Number(m[2].replace(",", "."));
    vrai = eq(dit, lu);
  }
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"} (k lu = ${lu})`);
  return p;
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_sym_symetrie_translation_rotation_tpl_vf_figure": corrVfTransfo3e,
  "3e_sym_homothetie_reconnaitre_tpl_vf_figure": corrVfTransfo3e,
  "3e_sym_homothetie_rapport_tpl_vf_signe": corrVfHomo3e,
  "3e_sym_homothetie_rapport_tpl_vf_valeur": corrVfHomo3e,
};
