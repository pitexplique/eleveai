// Correcteurs des vrai/faux SUR LE DESSIN de 3e (11/12/2026), banque correspondante
// dans ../ : chaque correcteur relit le canvas et la phrase, refait le calcul. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;

// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : on relit le triangle rectangle
// (angle droit, angle θ, noms, longueurs écrites) et on refait la phrase.
function corrVfTrigo(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "triangle" || !cv.labels || !cv.points) return ["il faut le triangle"];
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  const droit: string = cv.marks?.rightAngleAt;
  const angles = Object.keys(cv.angleLabels ?? {});
  if (angles.length !== 1 || angles[0] === droit) return [...p, "angle θ mal marqué"];
  const en = angles[0];
  // l'angle droit est-il bien droit sur le dessin ?
  const P = cv.points;
  const [u, v] = ["A", "B", "C"].filter((k) => k !== droit).map((k) => ({ x: P[k].x - P[droit].x, y: P[k].y - P[droit].y }));
  if (Math.abs(u.x * v.x + u.y * v.y) > 1e-6) p.push("l’angle marqué droit ne l’est pas");
  const sl: Record<string, string> = cv.sideLabels ?? {};
  if (Object.values(sl).some((s) => /adjacent|oppos|hypot/i.test(String(s)))) p.push("le dessin écrit le nom des côtés");
  const cle = (a: string, b: string) => { const s = [a, b].sort().join(""); return s === "AC" ? "CA" : s; };
  const autre = ["A", "B", "C"].find((k) => k !== droit && k !== en)!;
  const role: Record<string, "adj" | "opp" | "hyp"> = { [cle(droit, en)]: "adj", [cle(droit, autre)]: "opp", [cle(en, autre)]: "hyp" };
  const nomDe: Record<string, string> = cv.labels;
  const pt = (c: string) => Object.keys(nomDe).find((k) => nomDe[k] === c) ?? "?";
  const roleDe = (s: string) => role[cle(pt(s[0]), pt(s[1]))];
  const lg: Partial<Record<"adj" | "opp" | "hyp", number>> = {};
  for (const [k, s] of Object.entries(sl)) {
    const m = String(s).match(/^(\d+(?:,\d+)?) cm$/);
    if (m) lg[role[k]] = Number(m[1].replace(",", "."));
  }
  const PAIRE = { cos: ["adj", "hyp"], sin: ["opp", "hyp"], tan: ["opp", "adj"] } as const;
  const t = q.text;
  let vrai: boolean;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^Vrai ou faux : \[([A-Z]{2})\] est (l’hypoténuse|le côté adjacent à θ|le côté opposé à θ)\.$/))) {
    if (Object.keys(sl).length) p.push("le dessin écrit sur les côtés");
    vrai = roleDe(m[1]) === (m[2].includes("hypot") ? "hyp" : m[2].includes("adjacent") ? "adj" : "opp");
  } else if ((m = t.match(/^Vrai ou faux : (cos|sin|tan) θ = ([A-Z]{2}) \/ ([A-Z]{2})\.$/))) {
    const f = m[1] as keyof typeof PAIRE;
    vrai = roleDe(m[2]) === PAIRE[f][0] && roleDe(m[3]) === PAIRE[f][1];
  } else if ((m = t.match(/^Vrai ou faux : on calcule ([A-Z]{2}) avec (le cosinus|le sinus|la tangente)\.$/))) {
    const cherche = roleDe(m[1]);
    const inc = Object.entries(sl).filter(([, s]) => s === "?").map(([k]) => role[k]);
    const connus = Object.keys(lg) as ("adj" | "opp" | "hyp")[];
    if (inc.length !== 1 || inc[0] !== cherche || connus.length !== 1) return [...p, "côté cherché ou connu mal écrit"];
    if (!/^\d+°$/.test(String(cv.angleLabels[en]))) p.push("la mesure de θ n’est pas écrite");
    const deux = new Set([cherche, connus[0]]);
    const f = (Object.keys(PAIRE) as (keyof typeof PAIRE)[]).find((g) => deux.has(PAIRE[g][0]) && deux.has(PAIRE[g][1]));
    vrai = f === { "le cosinus": "cos", "le sinus": "sin", "la tangente": "tan" }[m[2]];
  } else if ((m = t.match(/^Vrai ou faux : (cos|sin|tan) θ = (\d+(?:,\d+)?)\.$/))) {
    // deux côtés écrits : le troisième par Pythagore
    const { adj, opp, hyp } = lg;
    const L = {
      adj: adj ?? (opp !== undefined && hyp !== undefined ? Math.sqrt(hyp * hyp - opp * opp) : NaN),
      opp: opp ?? (adj !== undefined && hyp !== undefined ? Math.sqrt(hyp * hyp - adj * adj) : NaN),
      hyp: hyp ?? (adj !== undefined && opp !== undefined ? Math.hypot(adj, opp) : NaN),
    };
    if (Object.keys(lg).length !== 2 || Object.values(L).some((x) => !(x > 0))) return [...p, "longueurs non lues"];
    if (L.hyp <= Math.max(L.adj, L.opp)) p.push("l’hypoténuse n’est pas le plus grand côté");
    const f = m[1] as keyof typeof PAIRE;
    vrai = Math.abs(L[PAIRE[f][0]] / L[PAIRE[f][1]] - Number(m[2].replace(",", "."))) < 1e-9;
  } else return [...p, `phrase non lue : ${t}`];
  const mots = t.replace(/^Vrai ou faux : /, "").split(/\s+/).length;
  if (mots > 9) p.push(`phrase trop longue (${mots} mots)`);
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_trigo_triangle_rectangle_tpl_vf_cote": corrVfTrigo,
  "3e_trigo_choisir_rapport_tpl_vf_formule": corrVfTrigo,
  "3e_trigo_calculer_longueur_tpl_vf_rapport": corrVfTrigo,
  "3e_trigo_calculer_angle_tpl_vf_valeur": corrVfTrigo,
};
