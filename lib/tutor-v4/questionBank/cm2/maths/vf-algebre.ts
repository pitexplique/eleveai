// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : algèbre CM2 (voir vf-outils.ts).
// Barres et motifs dessinés ; pièges : le morceau oublié, le motif compté de travers.
// Repris tels quels des gabarits 6e du même jour (6e/maths/algebre.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-algebre.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { algebreBank as source6e } from "../../6e/maths/algebre.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFALGEBRECM_: [string, string, string][] = [
  ["algebre_barres_tpl_vf_dessin", "algebre_schema_barre_tpl_vf_dessin", "algebre_schema_barre"],
  ["algebre_inconnues_tpl_vf_dessin", "algebre_nombre_inconnu_tpl_vf_dessin", "algebre_nombre_inconnu"],
  ["algebre_motif_tpl_vf_dessin", "algebre_motif_tpl_vf_dessin", "algebre_motif"],
  ["algebre_motif_tpl_vf_pas", "algebre_motif_rang_tpl_vf_pas", "algebre_motif_rang"],
];
export const vfAlgebreCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFALGEBRECM_, "algebre");
