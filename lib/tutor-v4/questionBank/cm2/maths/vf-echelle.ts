// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : échelles CM2 (voir vf-outils.ts).
// Plan et segment d'échelle ; pièges : diviser au lieu de multiplier, l'unité.
// Repris tels quels des gabarits 6e du même jour (6e/maths/echelles.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-echelle.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { echelles6eBank as source6e } from "../../6e/maths/echelles.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFECHELLECM_: [string, string, string][] = [
  ["echelle_comprendre_tpl_vf_dessin", "echelle_comprendre_tpl_vf_dessin", "echelle_comprendre"],
  ["echelle_distance_reelle_tpl_vf_dessin", "echelle_distance_reelle_tpl_vf_dessin", "echelle_distance_reelle"],
  ["echelle_distance_plan_tpl_vf_dessin", "echelle_distance_plan_tpl_vf_dessin", "echelle_distance_plan"],
];
export const vfEchelleCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFECHELLECM_, "echelle");
