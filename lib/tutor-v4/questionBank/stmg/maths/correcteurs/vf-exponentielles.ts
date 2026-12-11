// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// exponentielles (STMG) : courbe de k × aˣ relue par le moteur commun
// (vf-automatismes-graphiques.ts) ; une expression proposée est évaluée et
// comparée à la courbe tracée.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrVfCourbe } from "./vf-automatismes-graphiques";

const IDS = ["image", "point_zero", "expression", "sens", "signe", "role_k"];
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(IDS.map((i) => [`stmg_expo_tpl_vf_${i}`, corrVfCourbe]));
