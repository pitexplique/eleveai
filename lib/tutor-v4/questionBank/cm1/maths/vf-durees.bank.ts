// ⭐ 11/12/2026 — DURÉES CM1 : vrai ou faux courts sur l'horloge et la frise (voir vf-outils.ts).
// Pièges : grande et petite aiguilles échangées, l'heure suivante lue trop tôt,
// ± 15 min, ± 1 h, la « base 100 » (1 h 15 = 115 min). L'heure n'est jamais
// écrite en chiffres sous l'horloge. Correcteur : correcteurs/vf-durees.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, pile, piege, un, vf } from "./vf-outils";

export const hm = (h: number, m: number) => (m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, "0")}`);
export const dTxt = (d: number) => (d < 60 ? `${d} min` : d % 60 === 0 ? `${d / 60} h` : `${Math.floor(d / 60)} h ${d % 60} min`);
/** ★1 duree_lire et duree_positionner_aiguilles : l'heure sur le cadran. */
function genLire(phrase: (x: string) => string): () => QVf {
  return () => {
    const h = hasard(1, 11), m = 5 * hasard(1, 11);
    const juste = hm(h, m);
    const faux = [m / 5 !== h && h * 5 < 60 ? hm(m / 5, h * 5) : null, m >= 30 ? hm(h + 1, m) : hm(h - 1 || 12, m), hm(h, (m + 30) % 60)].filter((x): x is string => !!x && x !== juste);
    const vrai = pile();
    const dit = vrai ? juste : piege(juste, faux);
    return vf(phrase(dit), vrai, `Méthode : la petite aiguille donne l’heure, la grande les minutes (chaque chiffre = 5 min).\n\nCalcul : la petite est ${m >= 30 ? `entre ${h} et ${h + 1}` : `juste après ${h}`}, la grande sur le ${m / 5} : ${juste}.`,
      { kind: "duree", variant: "horloge", time: { hour: h, minute: m }, display: { showNumbers: true, showMinuteTicks: true, showDigital: false, showLabels: false } });
  };
}
/** ★1 duree_calculer : deux horloges. Pièges : ± 15 min, ± 1 h. */
function genHorloges(): QVf {
  for (;;) {
    const h = hasard(7, 16), m = 5 * hasard(0, 11), d = 5 * hasard(3, 23), fin = h * 60 + m + d;
    if (fin >= 20 * 60) continue;
    const vrai = pile();
    const dit = vrai ? d : piege(d, [d + 15, d - 15, d + 60, d - 60], (x) => x >= 5);
    return vf(un([`il s’est passé ${dTxt(dit)}.`, `la durée est de ${dTxt(dit)}.`]), vrai,
      `Méthode : on avance de l’horloge « début » à l’horloge « fin ».\n\nCalcul : de ${hm(h, m)} à ${hm(Math.floor(fin / 60), fin % 60)}, il s’écoule ${dTxt(d)}.`,
      { kind: "duree", variant: "double_horloge", start: { hour: h, minute: m, label: "début" }, end: { hour: Math.floor(fin / 60), minute: fin % 60, label: "fin" }, display: { showNumbers: true, showLabels: true, showDigital: false } });
  }
}
/** ★2 duree_convertir : une frise « 1 h » puis « k min » ; en minutes. Piège : 1 h = 100 min. */
function genConvertir(): QVf {
  const h = hasard(1, 2), k = 5 * hasard(1, 11), juste = 60 * h + k;
  const vrai = pile();
  const dit = vrai ? juste : piege(juste, [100 * h + k, juste + 10, juste - 10]);
  return vf(`en tout, cela fait ${dit} min.`, vrai, `Méthode : 1 h = 60 min.\n\nCalcul : ${h} × 60 + ${k} = ${juste} min.`,
    { kind: "duree", variant: "frise", frise: { startLabel: "", endLabel: "", steps: [{ label: `${h} h`, minutes: 60 * h }, { label: `${k} min`, minutes: k }] } });
}
const g = (id: string, micro: string, diff: 1 | 2, hint: string, gen: () => QVf) => gabVf("duree", id, micro, diff, hint, gen);
export const vfDureesBank: TutorBankItemV4[] = [
  g("duree_lire", "duree_lire", 1, "Petite aiguille : l’heure. Grande aiguille : les minutes.", genLire((x) => un([`il est ${x}.`, `l’horloge indique ${x}.`]))),
  g("duree_aiguilles", "duree_positionner_aiguilles", 1, "La grande aiguille sur le 3, c’est 15 minutes.", genLire((x) => `les aiguilles montrent ${x}.`)),
  g("duree_horloges", "duree_calculer", 1, "Avance d’abord jusqu’à l’heure pile, puis compte le reste.", genHorloges),
  g("duree_convertir", "duree_convertir", 2, "1 h = 60 min, pas 100.", genConvertir),
];
