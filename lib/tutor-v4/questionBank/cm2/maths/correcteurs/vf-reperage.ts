// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, repérage CM2 :
// il relit les points du quadrillage, refait le trajet pas à pas, ou retrouve
// l'objet dans le tableau des cases.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { choixVf, finVf } from "./vf-outils";

const PAS: Record<string, [number, number]> = { droite: [1, 0], gauche: [-1, 0], haut: [0, 1], bas: [0, -1] };

function corrVfReperage(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  let vrai: boolean | null = null;
  let m: RegExpMatchArray | null;
  if (c?.kind === "reperage") {
    const pts: any[] = c.points ?? [];
    if (c.display?.showCoordinates === false) p.push("axes non gradués : rien à lire");
    if (pts.some((x) => /\d/.test(String(x.label ?? "")))) p.push("une étiquette écrit des coordonnées");
    const k = t.match(/\((\d+) ; (\d+)\)/);
    if (!k) return [...p, `phrase non lue : ${t}`];
    const [X, Y] = [Number(k[1]), Number(k[2])];
    if (/trajet/.test(t)) {
      let x = c.path.start.x, y = c.path.start.y;
      for (const s of c.path.steps) {
        x += PAS[s.direction][0] * s.count;
        y += PAS[s.direction][1] * s.count;
        if (x < 0 || y < 0 || x > c.grid.cols || y > c.grid.rows) p.push("le trajet sort du quadrillage");
      }
      vrai = x === X && y === Y;
    } else if ((m = t.match(/le point \(\d+ ; \d+\) est ([A-Z])\./))) {
      const ici = pts.filter((x) => x.x === X && x.y === Y);
      if (ici.length !== 1) p.push("aucun point (ou plusieurs) à ces coordonnées");
      vrai = ici[0]?.label === m[1];
    } else if ((m = t.match(/: (?:le point )?([A-Z]) (?:est en|a pour coordonnées)/))) {
      const L = pts.filter((x) => x.label === m![1]);
      if (L.length !== 1) p.push("point du texte introuvable");
      vrai = L[0]?.x === X && L[0]?.y === Y;
    }
  } else if (c?.kind === "tableau_donnees" && (m = t.match(/: (\S+) est dans la case ([A-Z])(\d+)\.$/))) {
    const ou: [number, number][] = [];
    (c.rows ?? []).forEach((r: any, i: number) => r.values.forEach((v: string, j: number) => { if (v === m![1]) ou.push([i, j]); }));
    if (ou.length !== 1) return [...p, "l’objet n’est pas dans une seule case"];
    const [i, j] = ou[0];
    vrai = c.headers[j] === m[2] && c.rows[i].label === m[3];
  }
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  reperage_coordonnees_tpl_vf_point: corrVfReperage,
  reperage_quadrillage_tpl_vf_case: corrVfReperage,
  reperage_deplacement_tpl_vf_trajet: corrVfReperage,
  reperage_placer_point_tpl_vf_trois_points: corrVfReperage,
};
