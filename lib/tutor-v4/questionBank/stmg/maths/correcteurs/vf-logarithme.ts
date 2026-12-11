// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// logarithme (STMG) : courbe de log relue par le moteur commun
// (vf-automatismes-graphiques.ts) : valeurs, sens, signe, solutions.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrVfCourbe } from "./vf-automatismes-graphiques";

const IDS = ["valeur", "sens", "antecedent", "signe", "equation", "nb_solutions"];
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(IDS.map((i) => [`stmg_log_tpl_vf_${i}`, corrVfCourbe]));
