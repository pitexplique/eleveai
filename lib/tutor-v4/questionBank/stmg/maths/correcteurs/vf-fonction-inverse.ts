// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// fonction-inverse (STMG) : courbe de k/x relue par le moteur commun ; la
// tangente tracée est contrôlée comme en dérivation (corrDer), f'(a) est
// recalculé sur la courbe.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { corrDer } from "./vf-derivation";

const IDS = ["image", "sens", "antecedent", "derivee", "signe_derivee", "expression"];
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(IDS.map((i) => [`stmg_inv_tpl_vf_${i}`, corrDer]));
