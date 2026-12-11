// ⭐ 11/12/2026 — correcteur des vrai ou faux sur le dessin, entiers CM2 :
// il relit la droite (pas, bouts écrits, points) ou recompte les rangées.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/6e/maths/correcteurs/types";
import type { Q } from "./outils";
import { choixVf, finVf, nb } from "./vf-outils";

function corrVfEntier(q: Q): string[] {
  const c = q.canvas as any;
  const p = choixVf(q);
  const t = q.text;
  const v = [...t.matchAll(/\d{1,3}(?: \d{3})*/g)].map((m) => nb(m[0]));
  let vrai: boolean | null = null;
  if (c?.kind === "number_line") {
    if (JSON.stringify(c.valeursEcrites) !== JSON.stringify([c.min, c.max])) p.push("d’autres graduations sont écrites");
    const A = (c.points ?? []).find((x: any) => x.label === "A");
    if (/arrondi/.test(t) && A && v.length === 1) {
      const r = A.value % 1000;
      if (r === 500) p.push("A au milieu : arrondi ambigu");
      vrai = v[0] === A.value - r + (r > 500 ? 1000 : 0);
    } else if (/plus grand que/.test(t) && v.length === 2) {
      const pts = (c.points ?? []).map((x: any) => x.value);
      if (!v.every((x) => pts.includes(x))) p.push("les nombres du texte ne sont pas sur la droite");
      vrai = v[0] > v[1];
    } else if (A && v.length === 1) vrai = v[0] === A.value;
  } else if (c?.kind === "objets") {
    const m = t.match(/(\d+) est un multiple de (\d+)/);
    const nbs = (c.elements ?? []).map((e: any) => e.nombre ?? 1);
    const tot = nbs.reduce((s: number, x: number) => s + x, 0);
    if (m) {
      const [n, k] = [Number(m[1]), Number(m[2])];
      if (tot !== n) p.push(`dessin : ${tot} objets, texte : ${n}`);
      if (nbs.slice(0, -1).some((x: number) => x !== k)) p.push("rangées mal faites");
      vrai = nbs[nbs.length - 1] === k;
      if (vrai !== (n % k === 0)) p.push("dessin et calcul ne s’accordent pas");
    }
  }
  return finVf(q, vrai, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  entier_droite_tpl_vf_point: corrVfEntier,
  entier_arrondir_tpl_vf_droite: corrVfEntier,
  entier_comparer_tpl_vf_droite: corrVfEntier,
  entier_multiple_tpl_vf_rangees: corrVfEntier,
};
