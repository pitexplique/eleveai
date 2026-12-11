// Correcteurs des vrai ou faux de monnaie.bank.ts (CE1, 11/12/2026) : ajoutent
// les pièces et billets du dessin.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, decide, nombreDit } from "./vrai-faux";

const euros = (els: any[]) => els.reduce((s, e) => s + Number(String(e.valeur).replace("e", "")) * (e.nombre ?? 1) * (String(e.valeur).endsWith("c") ? NaN : 1), 0);
const fig = (q: Q) => q.canvas as any;
export const CORRECTEURS: CorrecteursMaths = {
  ce1_monnaie_valeur_ensemble_tpl_vf_somme: (q: Q) => {
    const s = euros(fig(q)?.elements ?? []);
    return Number.isNaN(s) || !s ? ["monnaie illisible"] : decide(q, nombreDit(q.text) === s);
  },
  ce1_monnaie_comparer_ensembles_tpl_vf_riche: (q: Q) => {
    const m = q.text.match(/: (\S+) a plus d'argent que (\S+)\./);
    const g = new Map<string, number>((fig(q)?.groupes ?? []).map((x: any) => [x.nom, euros(x.elements)]));
    const a = m && g.get(m[1]), b = m && g.get(m[2]);
    if (!a || !b) return ["monnaie illisible"];
    return decide(q, a > b);
  },
  ce1_monnaie_rendre_tpl_vf_rendre: (q: Q) => {
    const m = q.text.match(/pour (\d+) €, on rend (\d+) €\./), els = fig(q)?.elements ?? [];
    if (!m || els.length !== 1 || (els[0].nombre ?? 1) !== 1) return ["dessin ou phrase illisible"];
    return decide(q, Number(m[1]) + Number(m[2]) === euros(els));
  },
};
