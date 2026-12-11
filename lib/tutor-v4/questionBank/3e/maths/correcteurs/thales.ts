// Correcteurs des vrai/faux SUR LE DESSIN de 3e (11/12/2026), banque correspondante
// dans ../ : chaque correcteur relit le canvas et la phrase, refait le calcul. Vide = juste.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

type Q = TutorGeneratedQuestionV4;

// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : on relit la figure de Thalès
// (variante, noms, longueurs écrites, marques de parallèles) et on refait la phrase.
function corrVfThales(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "thales" || !cv.labels) return ["il faut la figure de Thalès"];
  const p: string[] = [];
  const ch = (q.choices ?? []).map((x) => String(x).trim()).sort().join("|");
  if (ch !== "faux|vrai") p.push(`choix : ${ch}`);
  if (cv.display?.showFormula) p.push("le dessin écrit la formule de Thalès");
  const nomDe: Record<string, string> = cv.labels;
  const pt = (c: string) => Object.keys(nomDe).find((k) => nomDe[k] === c) ?? "?";
  const seg = (s: string) => [pt(s[0]), pt(s[1])].sort().join("");
  const sl: Record<string, string> = cv.sideLabels ?? {};
  const lg = (k: string) => Number(String(sl[k] ?? "").replace(/ ?cm$/, "").replace(",", "."));
  const marques = !!cv.display?.showParallelMarks;
  const papillon = cv.variant === "papillon";
  const t = q.text;
  let vrai: boolean;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/^Vrai ou faux : \(([A-Z]{2})\) est parallèle à \(([A-Z]{2})\)\.$/))) {
    if (!marques) p.push("les parallèles ne sont pas marquées");
    if (papillon) p.push("papillon inattendu");
    vrai = seg(m[1]) === "MN" && seg(m[2]) === "BC";
  } else if ((m = t.match(/^Vrai ou faux : ([A-Z]{2}) \/ ([A-Z]{2}) = ([A-Z]{2}) \/ ([A-Z]{2})\.$/))) {
    if (!marques) p.push("les parallèles ne sont pas marquées");
    // les rapports d'un même sens : petit triangle / grand (ou triangle 1 / triangle 2 en papillon)
    const sens = papillon ? ["AB/AC", "AM/AN", "BM/CN"] : ["AM/AB", "AN/AC", "MN/BC"];
    const inv = sens.map((s) => s.split("/").reverse().join("/"));
    const r1 = `${seg(m[1])}/${seg(m[2])}`, r2 = `${seg(m[3])}/${seg(m[4])}`;
    vrai = r1 !== r2 && ((sens.includes(r1) && sens.includes(r2)) || (inv.includes(r1) && inv.includes(r2)));
  } else if ((m = t.match(/^Vrai ou faux : ([A-Z]{2}) = (\d+(?:,\d+)?) cm\.$/))) {
    if (seg(m[1]) !== "AC") return [...p, `longueur demandée ${m[1]}`];
    if (sl.AC) p.push("le dessin écrit la réponse");
    const [am, ab, an] = [lg("AM"), lg("AB"), lg("AN")];
    if ([am, ab, an].some(Number.isNaN)) return [...p, "longueurs non lues"];
    vrai = Math.abs(Number(m[2].replace(",", ".")) - (an * ab) / am) < 1e-6;
  } else if ((m = t.match(/^Vrai ou faux : \(([A-Z]{2})\) et \(([A-Z]{2})\) sont parallèles\.$/))) {
    if (marques || cv.display?.highlightParallel) p.push("le dessin marque déjà les parallèles");
    if (seg(m[1]) !== "MN" || seg(m[2]) !== "BC") return [...p, "droites inattendues"];
    const [am, ab, an, ac] = [lg("AM"), lg("AB"), lg("AN"), lg("AC")];
    if ([am, ab, an, ac].some(Number.isNaN)) return [...p, "longueurs non lues"];
    vrai = Math.abs(am * ac - an * ab) < 1e-9;
  } else return [...p, `phrase non lue : ${t}`];
  const mots = t.replace(/^Vrai ou faux : /, "").split(/\s+/).length;
  if (mots > 9) p.push(`phrase trop longue (${mots} mots)`);
  if (q.expected[0] !== (vrai ? "vrai" : "faux")) p.push(`attendu ${q.expected[0]}, la phrase est ${vrai ? "vraie" : "fausse"}`);
  return p;
}

export const CORRECTEURS: CorrecteursMaths = {
  "3e_thales_theoreme_configuration_tpl_vf_parallele": corrVfThales,
  "3e_thales_theoreme_rapport_tpl_vf_lettres": corrVfThales,
  "3e_thales_theoreme_calculer_longueur_tpl_vf_fois": corrVfThales,
  "3e_thales_theoreme_reciproque_tpl_vf_rapports": corrVfThales,
};
