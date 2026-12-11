// Correcteur des vrai ou faux sur la barre, problèmes CM1 (11/12/2026).
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrVfBarre } from "./vf-outils";

export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(["probleme_total", "probleme_manque", "probleme_deux_etapes"].map((k) => [`cm1_vf_${k}`, corrVfBarre]));
