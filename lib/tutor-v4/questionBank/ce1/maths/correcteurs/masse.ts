// Correcteurs des vrai ou faux de masse.bank.ts (CE1, 11/12/2026) : relisent la
// balance (masses des deux plateaux) et la liste des objets du CE1.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, decide } from "./vrai-faux";
import { CHOSES_MASSE_CE1 as CHOSES } from "../masse.bank";

const parNom = (texte: string) => CHOSES.find((c) => new RegExp(`(?:^|: )(?:le |la |l')${c.le.replace(/^(un|une) /, "")} (?:est|se)`).test(texte));
export const CORRECTEURS: CorrecteursMaths = {
  ce1_masse_comparer_tpl_vf_balance: (q: Q) => {
    const f = q.canvas as any, c = parNom(q.text);
    if (f?.variant !== "balance" || f.display?.showMasses || !c) return ["balance ou phrase illisible"];
    const ici = [f.gauche, f.droite].find((x: any) => x.label === c.le.replace(/^(un|une) /, ""));
    const la = [f.gauche, f.droite].find((x: any) => x !== ici);
    if (!ici || !la || ici.grammes === la.grammes) return ["objet absent de la balance"];
    return decide(q, ici.grammes > la.grammes);
  },
  ce1_masse_kg_g_tpl_vf_unite: (q: Q) => {
    const c = parNom(q.text), m = q.text.match(/en (kg|g)\.$/);
    return c && m ? decide(q, m[1] === c.u) : ["phrase illisible"];
  },
};
