// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : cercle CM2 (voir vf-outils.ts).
// Rayon, diamètre, corde ; point sur, dans ou hors du cercle.
// Repris tels quels des gabarits 6e du même jour (6e/maths/cercle.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-cercle.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { cercleBank as source6e } from "../../6e/maths/cercle.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFCERCLECM_: [string, string, string][] = [
  ["cercle_vocabulaire_tpl_vf_nature", "figure_cercle_tpl_vf_nature", "figure_cercle"],
  ["cercle_vocabulaire_tpl_vf_mesure", "figure_cercle_tpl_vf_mesure", "figure_cercle"],
  ["cercle_ensemble_tpl_vf_point", "cercle_ensemble_points_tpl_vf_point", "cercle_ensemble_points"],
];
export const vfCercleCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFCERCLECM_, "figure_plane");
