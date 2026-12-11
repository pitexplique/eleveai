// Correcteurs des vrai ou faux du CP, repérage (11/12/2026) : on relit la place
// des deux objets dessinés (ordre et colonnes), on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { objetNomme, phrase, reglesVf, verdict, type Q } from "./outils-vf";

function corrPlace(colonnes: 1 | 2, premierMot: string, secondMot: string) {
  return (q: Q): string[] => {
    const p = reglesVf(q);
    const c = q.canvas as any;
    if (c?.kind !== "objets" || c.compter || c.elements?.length !== 2 || c.colonnes !== colonnes) return [...p, "deux objets placés attendus"];
    if (c.elements[0].quoi === c.elements[1].quoi) return [...p, "deux fois le même objet"];
    const t = phrase(q);
    const i = c.elements.findIndex((e: any) => objetNomme(t, e.quoi));
    const m = t.match(new RegExp(`est (?:à |en )(${premierMot}|${secondMot})\.$`));
    if (!m || i < 0 || objetNomme(t, c.elements[1 - i].quoi)) return [...p, `phrase non lue : ${t}`];
    return [...p, ...verdict(q, (m[1] === premierMot) === (i === 0))];
  };
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_reperage_gauche_droite_tpl_vf_cote: corrPlace(2, "gauche", "droite"),
  cp_reperage_vocabulaire_tpl_vf_haut_bas: corrPlace(1, "haut", "bas"),
};
