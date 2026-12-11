// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : suites CM2 (voir vf-outils.ts).
// Une frise de nombres (canvas `suite`), le terme cherché marqué « ? », SANS
// flèche « +5 » ni règle écrite : l'élève trouve l'écart sur la frise.
// Pièges : ajouter 1 au lieu du pas, le pas ± 1, le premier terme pris pour le
// pas, le pas doublé, 5 au lieu de 0,5, croissante / décroissante inversées.
// Correcteur : correcteurs/vf-suite.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fabriqueVf, fr, pileOuFace, piege, rnd, tirer, vf, type QVf } from "./vf-outils";

const arr = (x: number) => Math.round(x * 1000) / 1000;
const frise = (terms: number[], manquant = false) => ({
  kind: "suite",
  theme: "nombre",
  terms: [...terms.map(fr), ...(manquant ? ["?"] : [])],
  ...(manquant ? { missingIndex: terms.length } : {}),
  display: { showIcons: false, showArrows: false, showRule: false, showLabels: true },
});
const termes = (a: number, k: number, n = 4) => Array.from({ length: n }, (_, i) => arr(a + i * k));

/** ★1 suite_continuer : le nombre suivant est-il … ? */
function genSuivant(): QVf {
  const k = tirer([2, 3, 4, 5, 6, 10, 20, 25, 50, 100]);
  const a = k >= 20 ? k * rnd(1, 9) : rnd(1, 30);
  const t = termes(a, k);
  const next = arr(a + 4 * k);
  const vrai = pileOuFace();
  const dit = vrai ? next : piege(next, [t[3] + 1, next + 1, next - 1, t[3] + 2 * k]);
  return vf(tirer([`Vrai ou faux : le nombre suivant est ${fr(dit)}.`, `Vrai ou faux : à la place du « ? », ${fr(dit)}.`]), vrai,
    `Méthode : on cherche l’écart entre deux nombres voisins, puis on l’ajoute au dernier.\n\nCalcul : on ajoute ${k} à chaque fois ; ${fr(t[3])} + ${k} = ${fr(next)}.`,
    frise(t, true));
}

/** ★1 suite_regle : ajoute-t-on k à chaque fois ? */
function genRegle(): QVf {
  const k = tirer([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 25]);
  const a = rnd(k + 2, 40);
  const t = termes(a, k, 5);
  const vrai = pileOuFace();
  const dit = vrai ? k : piege(k, [k + 1, k - 1, 2 * k, a]);
  return vf(`Vrai ou faux : on ajoute ${dit} à chaque fois.`, vrai,
    `Méthode : on calcule l’écart entre deux nombres voisins, et on vérifie qu’il est toujours le même.\n\nCalcul : ${fr(t[1])} − ${fr(t[0])} = ${k} : on ajoute ${k} à chaque fois.`,
    frise(t));
}

/** ★1 suite_croissante_decroissante : la suite est-elle croissante (ou décroissante) ? */
function genSens(): QVf {
  const k = tirer([2, 3, 4, 5, 10, 25, 100]);
  const monte = pileOuFace();
  const a = monte ? rnd(1, 50) * (k >= 25 ? k : 1) : rnd(5 * k, 5 * k + 60);
  const t = termes(a, monte ? k : -k, 5);
  const dit = tirer(["croissante", "décroissante"] as const);
  const vrai = (dit === "croissante") === monte;
  return vf(`Vrai ou faux : cette suite est ${dit}.`, vrai,
    `Méthode : croissante, les nombres grandissent ; décroissante, ils diminuent.\n\nCalcul : on ${monte ? "ajoute" : "enlève"} ${k} à chaque fois : la suite est ${monte ? "croissante" : "décroissante"}.`,
    frise(t));
}

/** ★2 suite_defi : pas décimal (0,5 ; 0,25 ; 1,5) ou suite qui descend ; le suivant. */
function genDefi(): QVf {
  const dec = pileOuFace();
  const k = dec ? tirer([0.5, 0.25, 1.5, 2.5]) : -tirer([3, 4, 6, 7, 8, 9, 11, 12]);
  const a = dec ? rnd(1, 20) + tirer([0, 0.5]) : rnd(8 * -k, 8 * -k + 40);
  const t = termes(a, k);
  const next = arr(a + 4 * k);
  const vrai = pileOuFace();
  const dit = vrai ? next : piege(next, dec ? [arr(t[3] + 10 * k), arr(next + 1), arr(t[3] - k), arr(t[3] + 1)] : [t[3] - k, next + 1, next - 1, t[3] + 1]);
  return vf(`Vrai ou faux : le nombre suivant est ${fr(dit)}.`, vrai,
    `Méthode : on cherche l’écart entre deux nombres voisins, avec sa virgule et son sens.\n\nCalcul : on ${k > 0 ? "ajoute" : "enlève"} ${fr(Math.abs(k))} à chaque fois ; ${fr(t[3])} ${k > 0 ? "+" : "−"} ${fr(Math.abs(k))} = ${fr(next)}.`,
    frise(t, true));
}

const gab = fabriqueVf("suite");
export const vfSuiteCm2: TutorBankItemV4[] = [
  gab("suite_continuer_tpl_vf_suivant", "suite_continuer", 1, "Quel écart entre deux nombres voisins ?", genSuivant),
  gab("suite_regle_tpl_vf_ecart", "suite_regle", 1, "Calcule l’écart entre deux nombres voisins.", genRegle),
  gab("suite_croissante_decroissante_tpl_vf_sens", "suite_croissante_decroissante", 1, "Les nombres grandissent-ils ou diminuent-ils ?", genSens),
  gab("suite_defi_tpl_vf_suivant", "suite_defi", 2, "Attention à la virgule et au sens.", genDefi),
];
