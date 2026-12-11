// ⭐ 11/12/2026 — Correcteurs des vrai/faux sur le dessin de la banque
// automatismes-calcul (STMG) : on relit l'abscisse du point A sur la droite
// graduée (seuls 0, 1, 2 y sont écrits) ou les parts bleues du disque, et on
// compare à la fraction de la phrase.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg } from "../../../seconde/maths/correcteurs/vf-outils";

function fraction(t: string): number | null {
  const m = t.match(/\$\\dfrac\{(\d+)\}\{(\d+)\}\$/);
  return m ? Number(m[1]) / Number(m[2]) : null;
}

function corrDroite(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "number_line") return ["il faut une droite graduée"];
  const A = (cv.points ?? []).find((p: any) => p.label === "A");
  const v = fraction(q.text);
  if (!A || v === null) return conclure(q, null);
  const p: string[] = [];
  if (A.below || (cv.valeursEcrites ?? []).some((w: number) => !Number.isInteger(w))) p.push("le dessin écrit l'abscisse de A");
  // A doit tomber sur une graduation : sinon on ne pourrait pas le lire
  const k = (A.value - cv.min) / cv.minorStep;
  if (Math.abs(k - Math.round(k)) > 1e-6) p.push("A n'est pas sur une graduation");
  return conclure(q, eg(A.value, v), p);
}

function corrDisque(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "stat_graph" || cv.graphType !== "camembert") return ["il faut un disque partagé"];
  const parts = cv.data as { value: number; color?: string }[];
  if (parts.some((d) => d.value !== parts[0].value)) return conclure(q, null, ["parts inégales"]);
  if (cv.display?.showValues !== false || cv.display?.valeursParts) return conclure(q, null, ["les parts ne doivent pas être écrites"]);
  const v = fraction(q.text);
  if (v === null || !/partie bleue/.test(q.text)) return conclure(q, null);
  const bleues = parts.filter((d) => d.color === "#2563eb").length;
  return conclure(q, eg(bleues / parts.length, v));
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_num_tpl_vf_abscisse: corrDroite,
  stmg_num_tpl_vf_egale: corrDroite,
  stmg_num_tpl_vf_disque: corrDisque,
};
