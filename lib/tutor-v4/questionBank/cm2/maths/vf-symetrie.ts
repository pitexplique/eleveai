// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : symétrie axiale CM2 (voir vf-outils.ts).
// Les mêmes que la 6e (6e/maths/symetrie.bank.ts, « 6e_sym_…_tpl_vf_dessin »,
// le modèle de tous les vrai ou faux du 11/12) : image ou glissement sur le
// quadrillage, point symétrique compté en carreaux, axe de la figure, ce que la
// symétrie conserve. Repris tels quels dans les micros du CM2, avec leurs
// correcteurs (correcteurs/vf-symetrie.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { symetrieBank as symetrie6e } from "../../6e/maths/symetrie.bank";

/** [id 6e, id CM2, micro CM2] */
export const VF_SYMETRIE_CM2: [string, string, string][] = [
  ["6e_sym_axe_tpl_vf_dessin", "symetrie_axe_tpl_vf_dessin", "symetrie_axe"],
  ["6e_sym_point_tpl_vf_dessin", "symetrie_completer_tpl_vf_point", "symetrie_completer"],
  ["6e_sym_reconnaitre_tpl_vf_dessin", "symetrie_construire_tpl_vf_image", "symetrie_construire"],
  ["6e_sym_propriete_tpl_vf_dessin", "symetrie_propriete_tpl_vf_dessin", "symetrie_propriete"],
  ["6e_sym_reconnaitre_tpl_vf_dessin_2", "symetrie_defi_tpl_vf_image", "symetrie_defi"],
];
export const vfSymetrieCm2: TutorBankItemV4[] = VF_SYMETRIE_CM2.map(([id6e, id, microId]) => {
  const g = symetrie6e.find((x) => x.id === id6e);
  if (!g) throw new Error(`gabarit 6e ${id6e} introuvable`);
  return { ...g, id, niveau: "cm2", notionId: "symetrie", microId, tags: ["symetrie", "vrai_faux", "canvas", "template"] } as TutorBankItemV4;
});
