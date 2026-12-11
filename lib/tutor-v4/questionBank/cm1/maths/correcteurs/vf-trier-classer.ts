// Correcteur des vrai ou faux sur les ensembles, trier et classer CM1 (11/12/2026) :
// replace chaque élément d'après ses propriétés, puis relit la zone dite.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { critereParLabel, objetDe, sat } from "../../../tri-donnees";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

const L = ["A", "B", "C"];
function corrVfTri(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "ensembles") return ["il faut des ensembles"];
  const p = choixVraiFaux(q);
  const cs = c.ensembles.map((e: string) => critereParLabel(e.replace(/^[ABC] : /, "")));
  if (cs.some((k: any) => !k)) return [...p, "critère illisible"];
  for (const e of c.elements) {
    const x = objetDe(e.nom);
    if (!x) return [...p, `élément inconnu : ${e.nom}`];
    const dans = cs.flatMap((k: any, i: number) => (sat(x, k) ? [i] : []));
    if (dans.join() !== [...e.dans].sort().join()) p.push(`${e.nom} est mal placé`);
  }
  const m = q.text.match(/^Vrai ou faux : (.+?) (n’est dans aucun cercle|est seulement dans ([ABC])|est dans ([ABC]) et dans ([ABC])|est dans A, B et C)\.$/);
  if (!m) return verdictVraiFaux(q, null, p);
  const el = c.elements.find((e: any) => objetDe(e.nom)?.le === m[1]);
  if (!el) return [...p, `élément absent : ${m[1]}`];
  const z = [...el.dans].sort().map((i: number) => L[i]).join();
  const dit = m[2] === "n’est dans aucun cercle" ? "" : m[3] ? m[3] : m[4] ? `${m[4]},${m[5]}` : "A,B,C";
  return verdictVraiFaux(q, z === dit, p);
}
export const CORRECTEURS: CorrecteursMaths = { cm1_vf_tri_deux: corrVfTri, cm1_vf_tri_trois: corrVfTri };
