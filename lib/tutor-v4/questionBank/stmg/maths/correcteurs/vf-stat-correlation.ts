// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « covariance,
// corrélation, régression » (stmg) : on relit le nuage (points sans nom), la droite
// tracée, le point G dessiné et la phrase ; on recalcule r et G nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, fonctionDeCourbe } from "../../../seconde/maths/correcteurs/vf-outils";

function corrVfCor(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "fonctionGraphique") return ["il faut un repère avec le nuage"];
  const p: { x: number; y: number }[] = (cv.points ?? []).filter((k: any) => !k.label);
  if (p.length < 4) return ["il faut un nuage d'au moins 4 points"];
  const n = p.length, gx = p.reduce((s, k) => s + k.x, 0) / n, gy = p.reduce((s, k) => s + k.y, 0) / n;
  const c = p.reduce((s, k) => s + (k.x - gx) * (k.y - gy), 0), vx = p.reduce((s, k) => s + (k.x - gx) ** 2, 0), vy = p.reduce((s, k) => s + (k.y - gy) ** 2, 0);
  const r = vy === 0 ? 0 : c / Math.sqrt(vx * vy);
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(/\$\\mathrm\{cov\}\(x,y\)\$ est (positive|négative)/))) {
    if (Math.abs(r) < 0.8) return conclure(q, null, ["tendance peu nette"]);
    vrai = (m[1] === "positive") === c > 0;
  } else if ((m = t.match(/le coefficient \$r\$ est (positif|négatif)/))) {
    if (Math.abs(r) < 0.8) return conclure(q, null, ["tendance peu nette"]);
    vrai = (m[1] === "positif") === r > 0;
  } else if ((m = t.match(/\$r\$ est proche de \$(-?\d)\$/))) {
    const v = Number(m[1]);
    const proche = r >= 0.9 ? 1 : r <= -0.9 ? -1 : Math.abs(r) <= 0.4 ? 0 : null;
    if (proche === null) return conclure(q, null, [`r = ${r.toFixed(2)} : ni aligné ni dispersé`]);
    vrai = proche === v;
  } else if (/la droite tracée peut être la droite de régression/.test(t)) {
    const G = (cv.points ?? []).find((k: any) => k.label === "G");
    if (!G || !eg(G.x, gx) || !eg(G.y, gy)) return ["le point G dessiné doit être le point moyen du nuage"];
    const dc = (cv.courbes ?? []).find((k: any) => k.id === "d");
    const d = fonctionDeCourbe(cv, "d");
    if (!dc || !d) return ["pas de droite tracée"];
    if (Math.abs(r) < 0.8) return conclure(q, null, ["nuage peu net"]);
    vrai = eg(d(gx), gy) && Math.sign(dc.a) === Math.sign(r);
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_stat_covariance_tpl_vf_signe: corrVfCor,
  stmg_stat_correlation_r_tpl_vf_signe: corrVfCor,
  stmg_stat_correlation_r_tpl_vf_proche: corrVfCor,
  stmg_stat_regression_formules_tpl_vf_point_moyen: corrVfCor,
};
