// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : longueurs CM2 (voir vf-outils.ts).
// Règle, barres et segments ; pièges : les traits comptés, 150 cm > 2 m, × 10.
// Repris tels quels des gabarits 6e du même jour (6e/maths/longueurs.bank.ts),
// rangés dans les micros du CM2, avec leurs correcteurs (correcteurs/vf-longueur.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { longueursBank as source6e } from "../../6e/maths/longueurs.bank";
import { reprendre6e } from "./vf-outils";

/** [id 6e, id CM2, micro CM2] */
export const VF_VFLONGUEURCM_: [string, string, string][] = [
  ["aire_longueur_mesurer_tpl_vf_regle", "longueur_estimer_tpl_vf_regle", "longueur_estimer"],
  ["aire_longueur_comparer_tpl_vf_barres", "longueur_comparer_tpl_vf_barres", "longueur_comparer"],
  ["aire_longueur_convertir_tpl_vf_segment", "longueur_convertir_tpl_vf_segment", "longueur_convertir"],
  ["aire_longueur_probleme_tpl_vf_somme", "longueur_defi_tpl_vf_somme", "longueur_defi"],
];
export const vfLongueurCm2: TutorBankItemV4[] = reprendre6e(source6e, VF_VFLONGUEURCM_, "longueur");
