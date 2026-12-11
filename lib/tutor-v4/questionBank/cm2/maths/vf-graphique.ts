// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : graphiques CM2 (voir vf-outils.ts).
// Barres lues sur l'axe gradué, valeurs jamais écrites ; diagramme circulaire.
// Repris tels quels des gabarits 6e du même jour (6e/maths/donnees.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-graphique.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { donneesBank as source6e } from "../../6e/maths/donnees.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFGRAPHIQUECM_: [string, string, string][] = [
  ["stat_donnee_lire_graphique_tpl_vf_dessin", "graphique_lire_tpl_vf_barre", "graphique_lire"],
  ["stat_donnee_comparer_tpl_vf_dessin", "graphique_interpreter_tpl_vf_comparer", "graphique_interpreter"],
  ["stat_donnee_lire_circulaire_tpl_vf_dessin", "graphique_lire_tpl_vf_circulaire", "graphique_lire"],
];
export const vfGraphiqueCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFGRAPHIQUECM_, "graphique");
