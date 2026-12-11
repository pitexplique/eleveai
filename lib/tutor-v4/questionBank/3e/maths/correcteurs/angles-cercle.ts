import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { avecRegleMotsCles } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/pourcentages";
import { degresDe, longueursDe, reponseDegres, reponseLongueur, reponsePi, reponseQcm } from "@/lib/tutor-v4/questionBank/outils-geometrie";

// LES CORRECTEURS DE angles-cercle.bank.ts (05/11/2026) : ils relisent angles, longueurs
// et noms dans le TEXTE, et refont le calcul. Vide = juste.

type Q = TutorGeneratedQuestionV4;

const surDegres = (f: (v: number[]) => number) => (q: Q) => {
  const d = degresDe(q.text);
  return d.length ? reponseDegres(q, f(d)) : ["angles illisibles"];
};
const surLongueurs = (f: (v: number[]) => number) => (q: Q) => {
  const l = longueursDe(q.text);
  return l.length ? reponseLongueur(q, f(l.map((m) => m.v)), l[0].u) : ["longueurs illisibles"];
};

function angleCentreOuInscrit(q: Q) {
  const nom = String(q.expected[0]);
  const auCentre = /au centre/.test(q.text) && !/inscrit/.test(q.text);
  const sommet = nom[1];
  if (auCentre && sommet !== "O") return ["le sommet d’un angle au centre est O"];
  if (!auCentre && (sommet === "O" || nom.includes("O"))) return ["un angle inscrit n’a pas O pour point"];
  return [];
}

function comparerOuDiviser(q: Q) {
  if (/plus grand|mesure le plus/.test(q.text)) {
    const c = q.text.match(/\$\\widehat\{[A-Z]O[A-Z]\}\$/)?.[0];
    return c ? reponseQcm(q, `${c}, le double de l’autre`) : ["angle au centre illisible"];
  }
  return reponseQcm(q, "2");
}

function repartition(q: Q) {
  const n = Number(q.text.match(/porte (\d+) /)?.[1]);
  const k = Number(q.text.match(/par (\d+) intervalles/)?.[1]);
  return n && k ? reponseDegres(q, ((360 / n) * k) / 2) : ["nombre et intervalles illisibles"];
}

function angleEgal(q: Q) {
  const p = q.text.match(/([A-Z]), ([A-Z]), ([A-Z]),? (?:et )?([A-Z])/);
  return p ? reponseQcm(q, `${p[1]}${p[4]}${p[2]}`) : ["ordre des points illisible"];
}

function natureDemi(q: Q) {
  const d = q.text.match(/\[([A-Z])([A-Z])\]/);
  if (!d) return ["diamètre illisible"];
  const tri = q.text.match(/triangle ([A-Z]{3})/)?.[1] ?? "";
  const seuls = [...q.text.matchAll(/\b[A-Z]\b/g)].map((m) => m[0]);
  const m = [...tri.split(""), ...seuls].find((x) => x !== d[1] && x !== d[2]);
  return m ? reponseQcm(q, `rectangle en ${m}`) : ["troisième point illisible"];
}

function reciproque(q: Q) {
  const l = longueursDe(q.text);
  const noms = [...q.text.matchAll(/([A-Z])([A-Z]) = /g)];
  if (l.length !== 3 || noms.length !== 3) return ["longueurs illisibles"];
  const [z, x, y] = l.map((m) => m.v);
  const A = noms[1][0].slice(0, 2);
  const B = noms[2][0].slice(0, 2);
  const H = noms[0][0].slice(0, 2);
  const juste = x * x + y * y === z * z ? `Oui : ${A}² + ${B}² = ${H}²` : `Non : ${A}² + ${B}² ≠ ${H}²`;
  return reponseQcm(q, juste);
}

function positionPlan(q: Q) {
  const l = longueursDe(q.text);
  if (l.length !== 2) return ["longueurs illisibles"];
  const distanceDabord = /^Un plan se trouve/.test(q.text);
  const [R, d] = distanceDabord ? [l[1].v, l[0].v] : [l[0].v, l[1].v];
  const juste = d < R ? "Le plan coupe la sphère selon un cercle" : d === R ? "Le plan touche la sphère en un seul point" : "Le plan ne touche pas la sphère";
  return reponseQcm(q, juste);
}

function plusGrandeSection(q: Q) {
  const l = longueursDe(q.text);
  if (l.length !== 3) return ["longueurs illisibles"];
  return l[1].v < l[2].v ? reponseQcm(q, "Celle du plan P") : ["P doit être le plus proche"];
}

function rayonSection(q: Q) {
  const [R, d] = longueursDe(q.text);
  return R && d ? reponseLongueur(q, Math.sqrt(R.v ** 2 - d.v ** 2), R.u) : ["longueurs illisibles"];
}

function aireSection(q: Q) {
  const [R, d] = longueursDe(q.text);
  return R && d ? reponsePi(q, R.v ** 2 - d.v ** 2, `${R.u}²`) : ["longueurs illisibles"];
}

// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : on MESURE les angles sur la figure
// (points calculés sur le cercle), on vérifie l'angle écrit et le « ? », et on refait la phrase.
function corrVfCercle(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "construction" || !cv.cercles?.length) return ["il faut le cercle"];
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const P: Record<string, { x: number; y: number }> = Object.fromEntries((cv.points ?? []).map((x: { id: string; x: number; y: number }) => [x.id, x]));
  const mesureAngle = (a: string, s: string, b: string) => {
    if (!P[a] || !P[s] || !P[b]) return NaN;
    const u = { x: P[a].x - P[s].x, y: P[a].y - P[s].y }, v = { x: P[b].x - P[s].x, y: P[b].y - P[s].y };
    return (Math.acos((u.x * v.x + u.y * v.y) / (Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y))) * 180) / Math.PI;
  };
  const angles: { sommet: string; de: string; vers: string; texte?: string }[] = cv.angles ?? [];
  for (const g of angles) {
    const m = String(g.texte ?? "").match(/^(\d+)°$/);
    if (m && Math.abs(mesureAngle(g.de, g.sommet, g.vers) - Number(m[1])) > 0.5) p.push(`l’angle en ${g.sommet} écrit ${m[1]}° n’est pas à l’échelle`);
  }
  const t = q.text;
  let vrai: boolean;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^Vrai ou faux : \$\\widehat\{([A-Z])([A-Z])([A-Z])\}\$ = (\d+)°\.$/))) {
    const g = angles.find((x) => x.sommet === m![2]);
    if (!g) return [...p, "angle demandé absent du dessin"];
    if (g.texte && g.texte !== "?") p.push("le dessin écrit l’angle demandé");
    if (!angles.some((x) => x !== g && /^\d+°$/.test(String(x.texte ?? "")))) p.push("aucun angle connu écrit");
    vrai = Math.abs(mesureAngle(m[1], m[2], m[3]) - Number(m[4])) < 0.5;
  } else if ((m = t.match(/^Vrai ou faux : ([A-Z])([A-Z])([A-Z]) est rectangle en ([A-Z])\.$/))) {
    if (angles.some((x: any) => x.droit)) p.push("le dessin code déjà l’angle droit");
    const s = m[4], [x, y] = [m[1], m[2], m[3]].filter((c) => c !== s);
    if (![m[1], m[2], m[3]].includes(s)) return [...p, "sommet inconnu"];
    vrai = Math.abs(mesureAngle(x, s, y) - 90) < 0.5;
  } else return [...p, `phrase non lue : ${t}`];
  const mots = t.replace(/^Vrai ou faux : /, "").split(/\s+/).length;
  if (mots > 9) p.push(`phrase trop longue (${mots} mots)`);
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

export const CORRECTEURS: CorrecteursMaths = avecRegleMotsCles({
  angle_inscrit_centre_tpl_vf_moitie: corrVfCercle,
  angle_inscrit_centre_tpl_vf_double: corrVfCercle,
  angles_inscrits_meme_arc_tpl_vf_egal: corrVfCercle,
  triangle_demi_cercle_tpl_vf_droit: corrVfCercle,

  angle_inscrit_centre_tpl_1: surDegres(([c]) => c / 2),
  angle_inscrit_centre_tpl_2: surDegres(([i]) => 2 * i),
  angle_inscrit_centre_tpl_3: angleCentreOuInscrit,
  angle_inscrit_centre_tpl_4: comparerOuDiviser,
  angle_inscrit_centre_tpl_5: repartition,
  angle_inscrit_centre_tpl_6: surDegres(([b]) => 180 - 2 * b),
  angle_inscrit_centre_tpl_7: surDegres(([b]) => (180 - 2 * b) / 2),
  angle_inscrit_centre_tpl_8: surDegres(([x]) => 180 - x),

  angles_inscrits_meme_arc_tpl_1: surDegres(([i]) => i),
  angles_inscrits_meme_arc_tpl_2: (q) => reponseQcm(q, "Ils sont égaux"),
  angles_inscrits_meme_arc_tpl_3: angleEgal,
  angles_inscrits_meme_arc_tpl_4: surDegres(([x, y]) => 180 - x - y),
  angles_inscrits_meme_arc_tpl_5: surDegres(([i]) => i),
  angles_inscrits_meme_arc_tpl_6: surDegres(([i]) => 3 * i),
  angles_inscrits_meme_arc_tpl_7: surDegres(([i, x]) => 180 - i - x),
  angles_inscrits_meme_arc_tpl_8: surDegres(([x, y]) => 360 - x - y),

  triangle_demi_cercle_tpl_1: (q) => (/diam/.test(q.text) ? reponseDegres(q, 90) : ["pas de diamètre"]),
  triangle_demi_cercle_tpl_2: natureDemi,
  triangle_demi_cercle_tpl_3: surDegres(([x]) => 90 - x),
  triangle_demi_cercle_tpl_4: surLongueurs(([h]) => h / 2),
  triangle_demi_cercle_tpl_5: surLongueurs(([z, x]) => Math.sqrt(z * z - x * x)),
  triangle_demi_cercle_tpl_6: surLongueurs(([x, y]) => Math.hypot(x, y)),
  triangle_demi_cercle_tpl_7: reciproque,
  triangle_demi_cercle_tpl_8: surLongueurs(([x, y]) => Math.hypot(x, y) / 2),

  section_sphere_tpl_1: (q) => (/sphère/.test(q.text) ? reponseQcm(q, "un cercle") : ["pas de sphère"]),
  section_sphere_tpl_2: surLongueurs(([R]) => R),
  section_sphere_tpl_3: positionPlan,
  section_sphere_tpl_4: plusGrandeSection,
  section_sphere_tpl_5: rayonSection,
  section_sphere_tpl_6: rayonSection,
  section_sphere_tpl_7: rayonSection,
  section_sphere_tpl_8: aireSection,
});
