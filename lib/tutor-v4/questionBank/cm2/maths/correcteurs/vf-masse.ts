// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, masses et
// contenances CM2 : il relit la balance (masses cachées), l'étiquette ou l'objet.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { OBJETS_MASSE } from "../vf-masse";
import { choixVf, finVf, nb } from "./vf-outils";

/** « 1,2 kg » → 1200 ; « 350 g » → 350 ; « 1,5 L » → 1500 ; « 250 mL » → 250. */
const enUnites = (s: string) => {
  const m = String(s).match(/^([\d  ]+(?:,\d+)?) (kg|g|L|mL)$/);
  return m ? nb(m[1]) * (m[2] === "kg" || m[2] === "L" ? 1000 : 1) : NaN;
};
const objet = (label: string) => OBJETS_MASSE.find((o) => o[0].replace(/^(l’|la |le )/, "").toLowerCase() === label.toLowerCase());
function corrVfMasse(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c?.variant === "balance") {
    if (c.display?.showMasses !== false) p.push("la balance écrit les masses");
    const [g, d] = [c.gauche, c.droite];
    if ((m = t.match(/: (.+?) est plus lourde? que (.+)\.$/))) {
      const nom = (x: string) => x.replace(/^(l’|la |le )/, "").toLowerCase();
      const [x, y] = [nom(m[1]), nom(m[2])];
      const cote = (n: string) => (g.label.toLowerCase() === n ? g : d.label.toLowerCase() === n ? d : null);
      const X = cote(x), Y = cote(y);
      if (!X || !Y || X === Y) return [...p, "objets du texte absents de la balance"];
      if (X.grammes === Y.grammes) p.push("balance équilibrée");
      vrai = X.grammes > Y.grammes;
    }
  } else if (c?.variant === "objets" && c.objets?.length === 1) {
    const o = c.objets[0];
    if ((m = t.match(/(?:pèse|contient) ([\d  ]+(?:,\d+)?) (g|mL)\.$/))) {
      const ecrit = enUnites(o.masse ?? o.contenance);
      if (ecrit !== (o.grammes ?? o.millilitres)) p.push("l’étiquette ne dit pas la masse du dessin");
      vrai = nb(m[1]) === ecrit;
    } else if ((m = t.match(/pèse environ (.+)\.$/))) {
      if (o.masse) p.push("le dessin écrit la masse");
      const ref = objet(o.label);
      if (!ref) return [...p, `objet inconnu : ${o.label}`];
      const v = enUnites(m[1]);
      vrai = v >= ref[2] && v <= ref[3];
    }
  }
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  masse_comparer_tpl_vf_balance: corrVfMasse,
  masse_convertir_tpl_vf_etiquette: corrVfMasse,
  masse_estimer_tpl_vf_objet: corrVfMasse,
  contenance_convertir_tpl_vf_etiquette: corrVfMasse,
};
