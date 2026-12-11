// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : pourcentages CM2 (voir vf-outils.ts).
// Grille de 100 cases et barres ; pièges : 50 % = 1/5, 25 % = 0,025.
// (pourcentage_fraction, « 3/4 », écarté : pas de barre de fraction dans cette notion au CM2.)
// Repris tels quels des gabarits 6e du même jour (6e/maths/pourcentages.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-pourcentage.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { pourcentagesBank as source6e } from "../../6e/maths/pourcentages.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFPOURCENTAGECM_: [string, string, string][] = [
  ["pourcentage_comprendre_tpl_vf_dessin", "pourcentage_comprendre_tpl_vf_dessin", "pourcentage_comprendre"],
  ["pourcentage_decimal_tpl_vf_dessin", "pourcentage_fraction_decimal_tpl_vf_decimal", "pourcentage_fraction_decimal"],
  ["pourcentage_calcul_simple_tpl_vf_dessin", "pourcentage_calculer_tpl_vf_dessin", "pourcentage_calculer"],
];
export const vfPourcentageCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFPOURCENTAGECM_, "pourcentage");
