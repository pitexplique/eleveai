// ⭐ 11/12/2026 — correcteurs des vrai ou faux sur le dessin, calcul mental CM2 : ceux
// des gabarits 6e repris (ils relisent le dessin et refont le calcul).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import { CORRECTEURS as C6E } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/calcul-mental";
import { VF_VFCALCULMENTALCM_ } from "../vf-calcul-mental";
import { correcteursRepris } from "./vf-outils";

export const CORRECTEURS: CorrecteursMaths = correcteursRepris(C6E, VF_VFCALCULMENTALCM_);
