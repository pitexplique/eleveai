// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : aires CM2 (voir vf-outils.ts).
// Carreaux comptés, rectangle et carré cotés, cm² ; pièges : le périmètre, L + l, 10 au lieu de 100.
// Repris tels quels des gabarits 6e du même jour (6e/maths/aires.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-aire.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { airesBank as source6e } from "../../6e/maths/aires.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFAIRECM_: [string, string, string][] = [
  ["aire_compter_tpl_vf_carreaux", "aire_comprendre_tpl_vf_carreaux", "aire_comprendre"],
  ["aire_rectangle_tpl_vf_aire", "aire_carre_rectangle_tpl_vf_rectangle", "aire_carre_rectangle"],
  ["aire_carre_tpl_vf_aire", "aire_carre_rectangle_tpl_vf_carre", "aire_carre_rectangle"],
  ["aire_comparer_tpl_vf_meme", "aire_composer_tpl_vf_meme", "aire_composer"],
  ["aire_comprendre_tpl_vf_unite", "aire_unites_tpl_vf_unite", "aire_unites"],
  ["aire_convertir_tpl_vf_dm2", "aire_convertir_unites_tpl_vf_dm2", "aire_convertir_unites"],
];
export const vfAireCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFAIRECM_, "aire");
