// ⭐ 11/12/2026 — correcteurs des vrai ou faux sur le dessin, angles CM2 : ceux
// des gabarits 6e repris (ils relisent l'angle tracé ou le rapporteur).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import { CORRECTEURS as C6E } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/angles";
import { VF_ANGLE_CM2 } from "../vf-angle";

export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(VF_ANGLE_CM2.map(([id6e, id]) => [id, C6E[id6e]]));
