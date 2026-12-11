// Correcteur des vrai ou faux sur les blocs, algorithmique CM1 (11/12/2026) : EXÉCUTE le programme.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { choixVraiFaux, verdictVraiFaux } from "./vf-outils";

const DIRS = ["le haut", "la droite", "le bas", "la gauche"];
function executer(blocs: any[]) {
  const e = { dist: 0, cap: 0, ordre: [] as string[] };
  const pas = (b: any) => {
    if (b.type === "repeat") { for (let k = 0; k < b.times; k++) (b.children ?? []).forEach(pas); return; }
    if (b.type === "move") { const n = Number(String(b.value).match(/^(\d+) cases?$/)?.[1]); if (!Number.isFinite(n)) throw new Error(`bloc illisible : ${b.value}`); e.dist += n; e.ordre.push("avancer"); }
    else if (b.type === "turn") { e.cap += b.text === "tourner à droite" ? 1 : b.text === "tourner à gauche" ? -1 : NaN; }
    else if (b.type === "say") e.ordre.push(`dire ${b.text}`);
  };
  blocs.forEach(pas);
  return e;
}
function corrVfAlgo(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "scratch") return ["il faut des blocs"];
  const p = choixVraiFaux(q);
  const [tete, ...corps] = c.blocks;
  if (tete?.type !== "event") p.push("il faut le bloc de départ");
  let e;
  try { e = executer(corps); } catch (x) { return [...p, String(x)]; }
  if (Number.isNaN(e.cap)) return [...p, "virage illisible"];
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if ((m = t.match(/(?:le robot avance de (\d+) cases? en tout|en tout, le robot avance de (\d+) cases?)\.$/))) vrai = e.dist === Number(m[1] ?? m[2]);
  else if ((m = t.match(/à la fin, le robot regarde vers (le haut|la droite|le bas|la gauche)\.$/))) {
    if (tete?.text !== "départ : le robot regarde vers le haut") p.push("le départ doit dire où regarde le robot");
    vrai = DIRS[((e.cap % 4) + 4) % 4] === m[1];
  } else if ((m = t.match(/le robot dit (« .+ ») (avant|après) d’avancer\.$/))) {
    const iD = e.ordre.indexOf(`dire ${m[1]}`), iA = e.ordre.indexOf("avancer");
    if (iD < 0 || iA < 0 || e.ordre.length !== 2) return [...p, "il faut un « dire » et un « avancer »"];
    vrai = m[2] === "avant" ? iD < iA : iD > iA;
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = { cm1_vf_algo_somme: corrVfAlgo, cm1_vf_algo_repeter: corrVfAlgo, cm1_vf_algo_regard: corrVfAlgo, cm1_vf_algo_ordre: corrVfAlgo };
