// Correcteurs des vrai/faux SUR LE DESSIN de 3e (11/12/2026), banque correspondante
// dans ../ : chaque correcteur relit le canvas et la phrase, refait le calcul. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;
type Pt = { x: number; y: number };

// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : on relit le triangle (angles
// écrits, codages, longueurs), on mesure le dessin et on refait la phrase.
function corrVfTriangle(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "triangle" || !cv.labels || !cv.points) return ["il faut le triangle"];
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const P: Record<string, Pt> = cv.points;
  const nomDe: Record<string, string> = cv.labels;
  const pt = (c: string) => Object.keys(nomDe).find((k) => nomDe[k] === c) ?? "?";
  const angleDessin = (k: string) => {
    const [u, v] = ["A", "B", "C"].filter((x) => x !== k).map((x) => ({ x: P[x].x - P[k].x, y: P[x].y - P[k].y }));
    return (Math.acos((u.x * v.x + u.y * v.y) / (Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y))) * 180) / Math.PI;
  };
  const lgDessin = (s: string) => Math.hypot(P[s[0]].x - P[s[1]].x, P[s[0]].y - P[s[1]].y);
  const al: Record<string, string> = cv.angleLabels ?? {};
  const deg = (k: string) => { const m = String(al[k] ?? "").match(/^(\d+)°$/); return m ? Number(m[1]) : NaN; };
  for (const k of Object.keys(al)) if (!Number.isNaN(deg(k)) && Math.abs(deg(k) - angleDessin(k)) > 1.5) p.push(`l’angle en ${k} n’est pas à l’échelle`);
  const egaux: [string, string][] = cv.marks?.equalSides ?? [];
  const cleS = (s: string) => (s === "CA" ? "AC" : s);
  for (const [s1, s2] of egaux) if (Math.abs(lgDessin(cleS(s1)) - lgDessin(cleS(s2))) > 1) p.push(`côtés ${s1} et ${s2} codés égaux mais inégaux`);
  const droit: string | undefined = cv.marks?.rightAngleAt;
  if (droit && Math.abs(angleDessin(droit) - 90) > 1) p.push("l’angle codé droit ne l’est pas");
  const t = q.text;
  let vrai: boolean;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^Vrai ou faux : l’angle en ([A-Z]) mesure (\d+)°\.$/))) {
    const k = pt(m[1]);
    if (al[k] !== "?") p.push("le dessin écrit la réponse");
    const connus = ["A", "B", "C"].filter((x) => x !== k && !Number.isNaN(deg(x)));
    let juste: number;
    if (connus.length === 2) juste = 180 - deg(connus[0]) - deg(connus[1]);
    else if (connus.length === 1 && egaux.length === 1) {
      // isocèle : le sommet principal est le point commun aux deux côtés codés
      const [s1, s2] = egaux[0].map(cleS);
      const sommet = [...s1].find((c) => s2.includes(c))!;
      if (connus[0] !== sommet || k === sommet) return [...p, "angle connu inattendu"];
      juste = (180 - deg(sommet)) / 2;
    } else return [...p, "angles non lus"];
    vrai = Number(m[2]) === juste;
  } else if ((m = t.match(/^Vrai ou faux : le triangle ([A-Z]{3}) est (isocèle|équilatéral|rectangle)\.$/))) {
    if (Object.keys(al).length || Object.keys(cv.sideLabels ?? {}).length) p.push("le dessin écrit des mesures");
    const nCotes = egaux.length === 2 ? 3 : egaux.length === 1 ? 2 : 0;
    const nature = nCotes === 3 ? "équilatéral" : nCotes === 2 ? "isocèle" : droit ? "rectangle" : "quelconque";
    if (nature === "équilatéral" && m[2] === "isocèle") return [...p, "isocèle sur un équilatéral : ambigu"];
    vrai = m[2] === nature;
  } else if ((m = t.match(/^Vrai ou faux : ([A-Z]{2}) peut mesurer (\d+) cm\.$/))) {
    const sl: Record<string, string> = cv.sideLabels ?? {};
    const k = [pt(m[1][0]), pt(m[1][1])].sort().join("").replace("AC", "CA");
    if (sl[k] !== "?") p.push("le dessin écrit la réponse");
    const autres = ["AB", "BC", "CA"].filter((x) => x !== k).map((x) => Number(String(sl[x] ?? "").replace(/ cm$/, "")));
    if (autres.some((x) => !(x > 0))) return [...p, "longueurs non lues"];
    const x = Number(m[2]);
    vrai = x > Math.abs(autres[0] - autres[1]) && x < autres[0] + autres[1];
  } else return [...p, `phrase non lue : ${t}`];
  const mots = t.replace(/^Vrai ou faux : /, "").split(/\s+/).length;
  if (mots > 9) p.push(`phrase trop longue (${mots} mots)`);
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_triangle_angle_tpl_vf_manquant": corrVfTriangle,
  "3e_triangle_reconnaitre_tpl_vf_nature": corrVfTriangle,
  "3e_triangle_angle_tpl_vf_isocele": corrVfTriangle,
  "3e_triangle_inegalite_tpl_vf_troisieme": corrVfTriangle,
};
