// ⭐ 11/12/2026 — Vrai ou faux sur le matériel de numération (voir outils-vf-ce2.ts).
// Peu de plaques, peu de barres (dessin calme). Pièges : dizaines et unités
// échangées, le nombre de cubes pris pour le nombre de dizaines.
import type { BaseDixCanvasData } from "@/lib/tutor-v4/types";
import { gabVf, pick, pile, rint, vf, type Q } from "./outils-vf-ce2";

const N = "nombre_entier";
function materiel(): { c: number; d: number; u: number; n: number; canvas: BaseDixCanvasData } {
  const c = rint(1, 4), d = rint(1, 6), u = rint(1, 9);
  return { c, d, u, n: 100 * c + 10 * d + u, canvas: { kind: "base_dix", centaines: c, dizaines: d, unites: u, etiquettes: true } };
}

/** ★1 Lire le nombre montré. Pièges : dizaines/unités échangées, un rang de plus ou de moins. */
function genLire(): Q {
  for (;;) {
    const m = materiel();
    if (m.d === m.u) continue;
    const vrai = pile();
    const dit = vrai ? m.n : pick([100 * m.c + 10 * m.u + m.d, m.n + 10, m.n - 10, m.n + 100, m.c + m.d + m.u]);
    if (!vrai && dit === m.n) continue;
    return vf(`Vrai ou faux : ce nombre est ${dit}.`, vrai,
      `${m.c} plaques = ${m.c} centaines, ${m.d} barres = ${m.d} dizaines, ${m.u} cubes = ${m.u} unités : ${m.n}.`, m.canvas);
  }
}

/** ★1 Combien de dizaines (ou de centaines) ? Piège : le nombre d'un autre rang. */
function genRang(): Q {
  for (;;) {
    const m = materiel();
    const rang = pick(["dizaines", "centaines", "unités"] as const);
    const juste = rang === "dizaines" ? m.d : rang === "centaines" ? m.c : m.u;
    const vrai = pile();
    const autres = [m.c, m.d, m.u].filter((x) => x !== juste);
    if (!vrai && !autres.length) continue;
    const dit = vrai ? juste : pick(autres);
    return vf(`Vrai ou faux : il y a ${dit} ${rang}.`, vrai,
      `Plaques = centaines, barres = dizaines, cubes = unités. Il y a ${juste} ${rang}.`, m.canvas);
  }
}

/** ★2 Comparer le nombre montré à un nombre écrit. Piège : le nombre aux chiffres échangés. */
function genComparer(): Q {
  for (;;) {
    const m = materiel();
    if (m.d === m.u) continue;
    const autre = pick([100 * m.c + 10 * m.u + m.d, m.n + pick([-10, 10, -1, 1, 100, -100])]);
    if (autre === m.n || autre < 100) continue;
    const sens = pick(["plus grand", "plus petit"] as const);
    const vrai = sens === "plus grand" ? m.n > autre : m.n < autre;
    return vf(`Vrai ou faux : ce nombre est ${sens} que ${autre}.`, vrai,
      `Le dessin montre ${m.n} (${m.c} centaines, ${m.d} dizaines, ${m.u} unités). ${m.n} ${m.n > autre ? ">" : "<"} ${autre}.`, m.canvas);
  }
}

export const vfNombresEntiers = [
  gabVf("ce2_entier_decomposer_tpl_vf_lire", N, "ce2_entier_decomposer", 1, "Plaque = 100, barre = 10, cube = 1.", genLire),
  gabVf("ce2_entier_milliers_tpl_vf_rang", N, "ce2_entier_milliers", 1, "Compte les barres pour les dizaines.", genRang),
  gabVf("ce2_entier_comparer_tpl_vf_dessin", N, "ce2_entier_comparer", 2, "Écris d'abord le nombre du dessin.", genComparer),
];
