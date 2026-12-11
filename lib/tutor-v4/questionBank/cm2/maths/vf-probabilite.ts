// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : probabilités CM2 (voir vf-outils.ts).
// Billes dans un sac ; pièges : compter les billes au lieu des couleurs.
// (proba_lire, « la probabilité est 2/3 », écarté : pas de fraction de probabilité au CM2.)
// Repris tels quels des gabarits 6e du même jour (6e/maths/probabilites.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-probabilite.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { probabilitesBank as source6e } from "../../6e/maths/probabilites.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFPROBABILITECM_: [string, string, string][] = [
  ["proba_vocabulaire_tpl_vf_dessin", "probabilite_vocabulaire_tpl_vf_dessin", "probabilite_vocabulaire"],
  ["proba_issue_tpl_vf_dessin", "probabilite_hasard_tpl_vf_issues", "probabilite_hasard"],
  ["proba_comparer_tpl_vf_dessin", "probabilite_comparer_tpl_vf_dessin", "probabilite_comparer"],
];
export const vfProbabiliteCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFPROBABILITECM_, "probabilite");
