// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : angles CM2 (voir vf-outils.ts).
// Les mêmes que la 6e du jour (6e/maths/angles.bank.ts, « _tpl_vf_ ») : aigu ou
// obtus à l'œil, droit ou pas sans petit carré, mesure au rapporteur à
// graduation simple, deux angles aux côtés de longueurs trompeuses. On reprend
// les gabarits 6e tels quels, rangés dans les micros du CM2, avec leurs
// correcteurs (correcteurs/vf-angle.ts).
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { anglesBank as angles6e } from "../../6e/maths/angles.bank";

/** [id 6e, id CM2, micro CM2] */
export const VF_ANGLE_CM2: [string, string, string][] = [
  ["angle_reconnaitre_tpl_vf_nature", "angle_type_tpl_vf_nature", "angle_type"],
  ["angle_droit_tpl_vf_oeil", "angle_droit_tpl_vf_oeil", "angle_droit"],
  ["angle_mesurer_tpl_vf_rapporteur", "angle_mesurer_tpl_vf_rapporteur", "angle_mesurer"],
  ["angle_comparer_tpl_vf_deux", "angle_comparer_sans_mesure_tpl_vf_deux", "angle_comparer_sans_mesure"],
];
export const vfAngleCm2: TutorBankItemV4[] = VF_ANGLE_CM2.map(([id6e, id, microId]) => {
  const g = angles6e.find((x) => x.id === id6e);
  if (!g) throw new Error(`gabarit 6e ${id6e} introuvable`);
  return { ...g, id, niveau: "cm2", notionId: "angle", microId, tags: ["angle", "vrai_faux", "canvas", "template"] } as TutorBankItemV4;
});
