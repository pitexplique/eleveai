// ⭐ 11/12/2026 — correcteurs des vrai ou faux sur le dessin, addition des décimaux CM2 : ceux
// des gabarits 6e repris (ils relisent le dessin et refont le calcul).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import { CORRECTEURS as C6E } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/decimaux";
import { VF_VFCALCULDECIMALCM_ } from "../vf-calcul-decimal";
import { correcteursRepris } from "./vf-outils";

export const CORRECTEURS: CorrecteursMaths = correcteursRepris(C6E, VF_VFCALCULDECIMALCM_);
