// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : proportionnalité CM2 (voir vf-outils.ts).
// Tableaux et dessins ; pièges : ajouter au lieu de multiplier.
// Repris tels quels des gabarits 6e du même jour (6e/maths/proportionnalite.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-proportionnalite.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { proportionnaliteBank as source6e } from "../../6e/maths/proportionnalite.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFPROPORTIONNALITECM_: [string, string, string][] = [
  ["prop_reconnaitre_tpl_vf_dessin", "prop_reconnaitre_tpl_vf_dessin", "prop_reconnaitre"],
  ["prop_coeff_tpl_vf_dessin", "prop_coefficient_tpl_vf_dessin", "prop_coefficient"],
  ["prop_table_tpl_vf_dessin", "prop_tableau_tpl_vf_dessin", "prop_tableau"],
  ["prop_unite_tpl_vf_dessin", "prop_quatrieme_tpl_vf_dessin", "prop_quatrieme"],
];
export const vfProportionnaliteCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFPROPORTIONNALITECM_, "proportionnalite");
