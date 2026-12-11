// Correcteur des vrai ou faux sur la barre, algèbre CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrVfBarre } from "./vf-outils";

export const CORRECTEURS: CorrecteursMaths = { cm1_vf_algebre_inconnu: corrVfBarre, cm1_vf_algebre_barre: corrVfBarre };
