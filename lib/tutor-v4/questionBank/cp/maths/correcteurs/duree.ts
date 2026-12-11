// Correcteurs des vrai ou faux du CP, durées (11/12/2026) : on relit les
// aiguilles dessinées, on relit la phrase, on décide.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { phrase, reglesVf, verdict, type Q } from "./outils-vf";

function corrHeure(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "duree" || c.variant !== "horloge" || c.time?.minute !== 0) return [...p, "une horloge à l'heure pile attendue"];
  if (c.display?.showDigital) p.push("l'heure écrite en chiffres sous le cadran");
  const m = phrase(q).match(/^il est (\d+) heures?\.$/);
  if (!m) return [...p, `phrase non lue : ${phrase(q)}`];
  return [...p, ...verdict(q, Number(m[1]) === c.time.hour)];
}

function corrAvant(q: Q): string[] {
  const p = reglesVf(q);
  const c = q.canvas as any;
  if (c?.kind !== "duree" || c.variant !== "double_horloge") return [...p, "deux horloges attendues"];
  if (c.display?.showDigital) p.push("l'heure écrite en chiffres");
  const m = phrase(q).match(/^(\S+) se lève avant (\S+)\.$/);
  const h = (nom?: string) => [c.start, c.end].find((t: any) => t?.label === nom);
  const [ta, tb] = [h(m?.[1]), h(m?.[2])];
  if (!m || !ta || !tb || ta === tb) return [...p, `phrase non lue : ${phrase(q)}`];
  if (ta.hour === tb.hour || ta.minute || tb.minute || ta.hour < 6 || tb.hour > 11) return [...p, "deux heures pleines du matin attendues"];
  return [...p, ...verdict(q, ta.hour < tb.hour)];
}

export const CORRECTEURS: CorrecteursMaths = {
  cp_duree_lire_heure_tpl_vf_heure: corrHeure,
  cp_duree_ordonner_tpl_vf_avant: corrAvant,
};
