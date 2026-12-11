// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « échantillonnage et
// simulation » (seconde) : on relit le graphique de la simulation (rien d'écrit
// sur les barres) et la phrase, et on décide nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrVfEc(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "stat_graph") return ["il faut le graphique de la simulation"];
  const p: string[] = [];
  if (cv.display?.showValues !== false || !cv.display?.showAxis) p.push("le graphique doit se lire sur l'axe, sans valeurs écrites");
  const data: { label: string; value: number }[] = cv.data;
  const step = cv.display?.step;
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(`^Vrai ou faux : la fréquence de (?:« (Pile|Face) »|la face \\$(\\d)\\$) est \\$${N}\\$\\.$`)))) {
    if (data.some((d) => d.value % step)) p.push("un effectif tombe entre deux graduations");
    const total = data.reduce((s, d) => s + d.value, 0);
    if (!String(cv.title ?? "").startsWith(`${total} lancers`)) p.push("le titre doit annoncer le nombre de lancers");
    const d = data.find((x) => x.label === (m![1] ?? m![2]));
    if (!d) return conclure(q, null, [...p, "issue introuvable"]);
    return conclure(q, eg(nb(m[3]), d.value / total), p);
  }
  if ((m = t.match(/^Vrai ou faux : \$(\d+)\$ échantillons sur \$(\d+)\$ dépassent \$50\$ %\.$/))) {
    if (data.length !== Number(m[2])) p.push("nombre d'échantillons faux");
    if (data.some((d) => d.value === 50 || d.value % step)) p.push("une barre ambiguë (pile à 50 ou entre deux graduations)");
    return conclure(q, data.filter((d) => d.value > 50).length === Number(m[1]), p);
  }
  if ((m = t.match(/^Vrai ou faux : la fréquence se stabilise autour de \$(\d+)\$ %\.$/))) {
    // La fin de la courbe : les trois derniers points (les plus grands nombres de lancers).
    const fin = data.slice(-3).map((d) => d.value);
    const ecart = Math.max(...fin.map((v) => Math.abs(v - Number(m![1]))));
    if (ecart > 3 && ecart < 10) return conclure(q, null, [...p, "valeur ni proche ni éloignée de la fin de la courbe"]);
    const n = data.map((d) => Number(d.label));
    if (n.some((x, i) => i && x <= n[i - 1])) p.push("nombres de lancers non croissants");
    return conclure(q, ecart <= 3, p);
  }
  // ⭐ 11/12/2026 (suite) — interpréter : surprenant si |f − 50 %| > 100/√n points.
  if ((m = t.match(/^Vrai ou faux : l'échantillon n°\$(\d+)\$ est surprenant pour une pièce équilibrée\.$/))) {
    const ti = String(cv.title ?? "").match(/dans (\d+) échantillons de (\d+) lancers$/);
    if (!ti) return conclure(q, null, [...p, "titre sans la taille des échantillons"]);
    if (data.length !== Number(ti[1])) p.push("nombre d'échantillons faux");
    const d = data.find((x) => x.label === `n°${m![1]}`);
    if (!d) return conclure(q, null, [...p, "échantillon introuvable"]);
    if (d.value % step) p.push("une barre entre deux graduations");
    const marge = 100 / Math.sqrt(Number(ti[2]));
    if (eg(Math.abs(d.value - 50), marge)) return conclure(q, null, [...p, "fréquence pile sur la borne"]);
    return conclure(q, Math.abs(d.value - 50) > marge, p);
  }
  if ((m = t.match(/^Vrai ou faux : sur \$(\d+)\$ lancers, cette pièce semble truquée\.$/))) {
    if (!String(cv.title ?? "").startsWith(`${m[1]} lancers`)) p.push("le titre doit annoncer le même nombre de lancers");
    const pileF = data.find((x) => x.label === "Pile");
    const face = data.find((x) => x.label === "Face");
    if (!pileF || !face || pileF.value + face.value !== 100) return conclure(q, null, [...p, "Pile et Face doivent faire 100 %"]);
    if (pileF.value % step) p.push("la barre tombe entre deux graduations");
    const n = Number(m[1]);
    if (!Number.isInteger((pileF.value * n) / 100)) p.push("fréquence impossible sur ce nombre de lancers");
    const marge = 100 / Math.sqrt(n);
    if (eg(Math.abs(pileF.value - 50), marge)) return conclure(q, null, [...p, "fréquence pile sur la borne"]);
    return conclure(q, Math.abs(pileF.value - 50) > marge, p);
  }
  return conclure(q, null, p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_ech_tpl_vf_frequence: corrVfEc,
  seconde_ech_tpl_vf_fluctuation: corrVfEc,
  seconde_ech_tpl_vf_grands_nombres: corrVfEc,
  seconde_ech_tpl_vf_surprenant: corrVfEc,
  seconde_ech_tpl_vf_truquee: corrVfEc,
};
