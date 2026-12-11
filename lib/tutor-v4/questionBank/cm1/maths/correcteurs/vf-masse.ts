// Correcteur des vrai ou faux sur la balance, masses CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import type { TutorGeneratedQuestionV4 as Q } from "@/lib/tutor-v4/types";
import { NBRE, choixVraiFaux, lire, verdictVraiFaux } from "./vf-outils";

const nom = (s: string) => s.replace(/^(l’|le |la )/, "").toLowerCase();
function corrVfMasse(q: Q): string[] {
  const c = q.canvas as any;
  if (c?.kind !== "masse") return ["il faut une balance"];
  const p = choixVraiFaux(q);
  if (c.display?.showComparison) p.push("la comparaison est écrite");
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c.variant === "balance" && (m = t.match(/^Vrai ou faux : (.+) pèse plus que (.+)\.$/))) {
    if (c.display?.showMasses) p.push("masses écrites");
    const G = nom(c.gauche.label), D = nom(c.droite.label);
    const [x, y] = [nom(m[1]), nom(m[2])];
    if (!((x === G && y === D) || (x === D && y === G))) p.push("objets de la phrase absents de la balance");
    vrai = x === G ? c.gauche.grammes > c.droite.grammes : c.droite.grammes > c.gauche.grammes;
  } else if (c.variant === "balance" && (m = t.match(new RegExp(`pèse ${NBRE} g\.$`)))) {
    const ms = [...String(c.droite.masse).matchAll(new RegExp(`${NBRE} g`, "g"))].map((x) => lire(x[1]));
    if (c.gauche.masse || c.gauche.grammes !== c.droite.grammes) p.push("balance pas en équilibre ou masse de l'objet écrite");
    vrai = lire(m[1]) === ms.reduce((s, x) => s + x, 0);
  } else if (c.variant === "objets" && (m = t.match(new RegExp(`cet objet pèse ${NBRE} g`)))) {
    const k = String(c.objets[0].masse).match(/^(\d+) kg$/);
    if (!k) return [...p, "masse illisible"];
    vrai = lire(m[1]) === 1000 * Number(k[1]);
  }
  return verdictVraiFaux(q, vrai, p);
}
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(["masse_comparer", "masse_mesurer", "masse_convertir"].map((k) => [`cm1_vf_${k}`, corrVfMasse]));
