// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : durées CM2 (voir vf-outils.ts).
// Horloges SANS affichage numérique (l'élève lit les aiguilles), ou une frise.
// Pièges : les aiguilles inversées, 1 h = 100 min, ± 15 min, ± 1 h, une étape
// oubliée. Écritures : « 1 h 05 min », « 45 min », « 2 h ».
// Correcteur : correcteurs/vf-duree.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fabriqueVf, pileOuFace, piege, rnd, tirer, vf, type QVf } from "./vf-outils";

const AIGUILLES = { showNumbers: true, showMinuteTicks: true, showDigital: false, showLabels: false };
const hhmm = (h: number, m: number) => `${h} h ${String(m).padStart(2, "0")}`;
/** 45 → « 45 min » ; 120 → « 2 h » ; 65 → « 1 h 05 min ». */
export const dTxt = (m: number) => (m < 60 ? `${m} min` : m % 60 === 0 ? `${m / 60} h` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`);

/** ★1 duree_lire : une horloge ; piège : aiguilles inversées, ± 1 h, minutes lues en « chiffre × 1 ». */
function genLire(): QVf {
  const h = rnd(1, 11), m = 5 * rnd(1, 11);
  const vrai = pileOuFace();
  const pieges: [number, number][] = [[m / 5, (h * 5) % 60], [h + 1, m], [h, m / 5]];
  const [dh, dm] = vrai ? [h, m] : tirer(pieges.filter(([a, b]) => Number.isInteger(a) && a >= 1 && a <= 12 && (a !== h || b !== m)));
  return vf(`Vrai ou faux : l’horloge indique ${hhmm(dh, dm)}.`, vrai,
    `Méthode : la petite aiguille donne l’heure, la grande les minutes (chaque chiffre = 5 min).\n\nCalcul : il est ${hhmm(h, m)}.`,
    { kind: "duree", variant: "horloge", time: { hour: h, minute: m }, display: AIGUILLES });
}
/** ★1 duree_calculer : deux horloges, la durée écoulée. */
function genEcoule(): QVf {
  for (;;) {
    const h = rnd(7, 16), m = 5 * rnd(0, 11), d = 5 * rnd(3, 23);
    const fin = h * 60 + m + d;
    if (fin >= 20 * 60) continue;
    const vrai = pileOuFace();
    const dit = vrai ? d : piege(d, [d + 15, d - 15, d + 60, d - 60, d + 40]);
    return vf(tirer([`Vrai ou faux : il s’est passé ${dTxt(dit)}.`, `Vrai ou faux : la durée est de ${dTxt(dit)}.`]), vrai,
      `Méthode : on avance de l’heure du début à celle de la fin.\n\nCalcul : de ${hhmm(h, m)} à ${hhmm(Math.floor(fin / 60), fin % 60)}, ${dTxt(d)}.`,
      { kind: "duree", variant: "double_horloge", start: { hour: h, minute: m, label: "début" }, end: { hour: Math.floor(fin / 60), minute: fin % 60, label: "fin" }, display: AIGUILLES });
  }
}
/** ★1 duree_convertir : « 2 h 15 min = 135 min » sur une frise ; piège 1 h = 100 min. */
function genConvertir(): QVf {
  const n = rnd(1, 3), plus = tirer([0, 15, 30, 45]);
  const total = 60 * n + plus;
  const vrai = pileOuFace();
  const dit = vrai ? total : piege(total, [100 * n + plus, total + 10, total - 10]);
  const steps = [...Array.from({ length: n }, () => ({ label: "1 h", minutes: 60 })), ...(plus ? [{ label: `${plus} min`, minutes: plus }] : [])];
  return vf(`Vrai ou faux : ${dTxt(total)} = ${dit} min.`, vrai,
    `Méthode : 1 h = 60 min, pas 100 min.\n\nCalcul : ${n} × 60 min${plus ? ` + ${plus} min` : ""} = ${total} min.`,
    { kind: "duree", variant: "frise", frise: { startLabel: "0", endLabel: "?", steps } });
}
/** ★2 duree_probleme : une frise d'étapes ; la durée totale. Piège : une étape oubliée. */
function genFrise(): QVf {
  const etapes = [5 * rnd(2, 11), 5 * rnd(2, 11), tirer([60, 5 * rnd(2, 9)])];
  const total = etapes.reduce((a, b) => a + b, 0);
  const vrai = pileOuFace();
  const dit = vrai ? total : piege(total, [total - etapes[2], total + 10, total - 10, total + 60]);
  return vf(`Vrai ou faux : en tout, cela dure ${dTxt(dit)}.`, vrai,
    `Méthode : on ajoute toutes les étapes.\n\nCalcul : ${etapes.map(dTxt).join(" + ")} = ${dTxt(total)}.`,
    { kind: "duree", variant: "frise", frise: { startLabel: "début", endLabel: "fin", steps: etapes.map((x) => ({ label: dTxt(x), minutes: x })) } });
}

const gab = fabriqueVf("duree");
export const vfDureeCm2: TutorBankItemV4[] = [
  gab("duree_lire_tpl_vf_horloge", "duree_lire", 1, "Petite aiguille : l’heure. Grande aiguille : les minutes.", genLire),
  gab("duree_calculer_tpl_vf_horloges", "duree_calculer", 1, "Avance d’une horloge à l’autre.", genEcoule),
  gab("duree_convertir_tpl_vf_frise", "duree_convertir", 1, "1 h = 60 min.", genConvertir),
  gab("duree_probleme_tpl_vf_frise", "duree_probleme", 2, "Ajoute toutes les étapes de la frise.", genFrise),
];
