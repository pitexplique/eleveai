// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : tableaux CM2 (voir vf-outils.ts).
// Un tableau, une case ou un total ; piège : la mauvaise ligne.
// Repris tels quels des gabarits 6e du même jour (6e/maths/donnees.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-tableau.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { donneesBank as source6e } from "../../6e/maths/donnees.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFTABLEAUCM_: [string, string, string][] = [
  ["stat_donnee_lire_tableau_tpl_vf_dessin", "tableau_lire_tpl_vf_dessin", "tableau_lire"],
  ["stat_construire_tableau_tpl_vf_dessin", "tableau_completer_tpl_vf_total", "tableau_completer"],
  ["stat_enquete_mesurer_tpl_vf_dessin", "tableau_interpreter_tpl_vf_dessin", "tableau_interpreter"],
];
export const vfTableauCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFTABLEAUCM_, "tableau");
