// Correcteurs des vrai/faux SUR LE DESSIN de 3e (11/12/2026), banque correspondante
// dans ../ : chaque correcteur relit le canvas et la phrase, refait le calcul. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;

// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : on relit le triangle (codage de
// l'angle droit, noms, longueurs écrites) et on refait la phrase.
function corrVfPythagore(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "triangle" || !cv.labels || !cv.points) return ["il faut le triangle"];
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const P = cv.points;
  const nomDe: Record<string, string> = cv.labels;
  const pt = (c: string) => Object.keys(nomDe).find((k) => nomDe[k] === c) ?? "?";
  const cle = (s: string) => { const k = [pt(s[0]), pt(s[1])].sort().join(""); return k === "AC" ? "CA" : k; };
  const droit: string | undefined = cv.marks?.rightAngleAt;
  const angleDroitDessine = (k: string) => {
    const [u, v] = ["A", "B", "C"].filter((x) => x !== k).map((x) => ({ x: P[x].x - P[k].x, y: P[x].y - P[k].y }));
    return Math.abs(u.x * v.x + u.y * v.y) / (Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y)) < 0.03;
  };
  if (droit && !angleDroitDessine(droit)) p.push("l’angle codé droit ne l’est pas sur le dessin");
  const hypDe = (k: string) => { const s = ["A", "B", "C"].filter((x) => x !== k).join(""); return s === "AC" ? "CA" : s; };
  const sl: Record<string, string> = cv.sideLabels ?? {};
  const lg = (k: string) => { const m = String(sl[k] ?? "").match(/^(\d+(?:,\d+)?) cm$/); return m ? Number(m[1].replace(",", ".")) : NaN; };
  const t = q.text;
  let vrai: boolean;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^Vrai ou faux : l’hypoténuse est \[([A-Z]{2})\]\.$/))) {
    if (!droit) return [...p, "angle droit non codé"];
    if (Object.keys(sl).length) p.push("le dessin écrit sur les côtés");
    vrai = cle(m[1]) === hypDe(droit);
  } else if ((m = t.match(/^Vrai ou faux : ([A-Z]{2})² = ([A-Z]{2})² \+ ([A-Z]{2})²\.$/))) {
    if (!droit) return [...p, "angle droit non codé"];
    const [g, d1, d2] = [cle(m[1]), cle(m[2]), cle(m[3])];
    if (new Set([g, d1, d2]).size !== 3) return [...p, "côtés répétés"];
    vrai = g === hypDe(droit);
  } else if ((m = t.match(/^Vrai ou faux : ([A-Z]{2}) = (\d+(?:,\d+)?) cm\.$/))) {
    if (!droit) return [...p, "angle droit non codé"];
    const h = hypDe(droit);
    if (cle(m[1]) !== h) return [...p, "longueur demandée inattendue"];
    if (sl[h] !== "?") p.push("le dessin écrit la réponse");
    const [a, b] = ["AB", "BC", "CA"].filter((k) => k !== h).map(lg);
    if ([a, b].some(Number.isNaN)) return [...p, "longueurs non lues"];
    vrai = Math.abs(Math.hypot(a, b) - Number(m[2].replace(",", "."))) < 1e-9;
  } else if ((m = t.match(/^Vrai ou faux : le triangle ([A-Z]{3}) est rectangle\.$/))) {
    if (droit) p.push("le dessin code déjà l’angle droit");
    const l = ["AB", "BC", "CA"].map(lg).sort((x, y) => x - y);
    if (l.some(Number.isNaN)) return [...p, "longueurs non lues"];
    vrai = Math.abs(l[2] * l[2] - l[0] * l[0] - l[1] * l[1]) < 1e-6;
    const rectDessin = ["A", "B", "C"].some(angleDroitDessine);
    if (rectDessin !== vrai && Math.abs(l[2] * l[2] - l[0] * l[0] - l[1] * l[1]) / (l[2] * l[2]) > 0.1) p.push("le dessin n’est pas à l’échelle");
  } else return [...p, `phrase non lue : ${t}`];
  const mots = t.replace(/^Vrai ou faux : /, "").split(/\s+/).length;
  if (mots > 9) p.push(`phrase trop longue (${mots} mots)`);
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

export const CORRECTEURS: CorrecteursMaths = {
  pythagore_theoreme_reconnaitre_tpl_vf_hypotenuse: corrVfPythagore,
  pythagore_theoreme_reconnaitre_tpl_vf_egalite: corrVfPythagore,
  pythagore_theoreme_calculer_hypotenuse_tpl_vf_longueur: corrVfPythagore,
  pythagore_theoreme_reciproque_tpl_vf_rectangle: corrVfPythagore,
};
