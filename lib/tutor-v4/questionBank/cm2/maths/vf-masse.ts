// ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN : masses et contenances CM2 (voir vf-outils.ts).
// La balance penche du côté le plus LOURD (masses cachées) ; une étiquette
// « 1,2 kg » à convertir ; un objet à estimer. Pièges : le plateau du haut pris
// pour le plus lourd, 1 kg = 100 g, 1,2 kg = 12 g ou 120 g, 150 kg pour une
// pomme ; 1 L = 100 mL. Correcteur : correcteurs/vf-masse.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { fabriqueVf, fr, pileOuFace, piege, rnd, tirer, vf, type QVf } from "./vf-outils";

export const OBJETS_MASSE: [string, string, number, number][] = [
  // nom (avec article), icône, masse mini et maxi en g
  ["la pastèque", "🍉", 3000, 6000], ["le melon", "🍈", 800, 1500], ["l’ananas", "🍍", 900, 2000], ["la pomme", "🍎", 120, 220],
  ["le livre", "📕", 300, 900], ["le riz", "🍚", 1000, 5000], ["le ballon", "⚽", 400, 450], ["la citrouille", "🎃", 2000, 5000],
];
const cap = (s: string) => s.replace(/^(l’|la |le )/, "").replace(/^./, (c) => c.toUpperCase());

/** ★1 masse_comparer : la balance penche ; masses cachées. */
function genBalance(): QVf {
  let a = tirer(OBJETS_MASSE), b = tirer(OBJETS_MASSE);
  while (b === a) b = tirer(OBJETS_MASSE);
  const ga = rnd(a[2], a[3]); let gb = rnd(b[2], b[3]);
  if (Math.abs(ga - gb) < 50) gb = ga + tirer([-1, 1]) * 200;
  const vrai = pileOuFace();
  const [x, y] = vrai === ga > gb ? [a, b] : [b, a];
  return vf(`Vrai ou faux : ${x[0]} est plus lourd${x[0].startsWith("la") ? "e" : ""} que ${y[0].replace(/^le /, "le ")}.`, vrai,
    `Méthode : le plateau qui DESCEND porte l’objet le plus lourd.\n\nObservation : le plateau ${ga > gb ? "de gauche" : "de droite"} descend : ${ga > gb ? a[0] : b[0]} est plus lourd.`,
    { kind: "masse", variant: "balance", gauche: { label: cap(a[0]), icon: a[1], masse: "?", grammes: ga }, droite: { label: cap(b[0]), icon: b[1], masse: "?", grammes: gb },
      display: { showLabels: true, showMasses: false, showComparison: true } });
}
/** ★1 masse_convertir : l'étiquette dit « 1,2 kg » ; « il pèse 1 200 g » ? */
function genConvertir(): QVf {
  const o = tirer(OBJETS_MASSE.filter((x) => x[2] >= 800));
  const g = 100 * rnd(o[2] / 100, o[3] / 100);
  const vrai = pileOuFace();
  const dit = vrai ? g : piege(g, [g / 10, g / 100, g * 10]);
  return vf(`Vrai ou faux : ${o[0]} pèse ${fr(dit)} g.`, vrai,
    `Méthode : 1 kg = 1 000 g.\n\nCalcul : ${fr(g / 1000)} kg = ${fr(g / 1000)} × 1 000 g = ${fr(g)} g.`,
    { kind: "masse", variant: "objets", objets: [{ label: cap(o[0]), icon: o[1], masse: `${fr(g / 1000)} kg`, grammes: g }], display: { showLabels: true, showMasses: true } });
}
/** ★1 masse_estimer : l'objet dessiné, sans masse ; ordre de grandeur. */
function genEstimer(): QVf {
  const o = tirer(OBJETS_MASSE);
  const r = rnd(o[2], o[3]);
  const g = r >= 1000 ? Math.min(o[3], 100 * Math.round(r / 100)) : Math.min(o[3], 10 * Math.round(r / 10));
  const vrai = pileOuFace();
  const ecrit = (x: number) => (x >= 1000 ? `${fr(x / 1000)} kg` : `${fr(x)} g`);
  const dit = vrai ? ecrit(g) : tirer([g >= 1000 ? `${fr(g / 1000)} g` : `${fr(g)} kg`, g >= 1000 ? `${fr(g / 10)} kg` : `${fr(g / 10)} g`]);
  return vf(`Vrai ou faux : ${o[0]} pèse environ ${dit}.`, vrai,
    `Méthode : on compare à des objets connus (1 L d’eau pèse 1 kg ; une pomme, environ 150 g).\n\nOrdre de grandeur : ${o[0]} pèse entre ${ecrit(o[2])} et ${ecrit(o[3])}.`,
    { kind: "masse", variant: "objets", objets: [{ label: cap(o[0]), icon: o[1] }], display: { showLabels: true, showMasses: false } });
}
/** ★1 contenance_convertir : l'étiquette dit « 1,5 L » ; « 1 500 mL » ? */
function genLitres(): QVf {
  const [nom, icon] = tirer([["la bouteille", "🍾"], ["le seau", "🪣"], ["la carafe", "🫗"], ["le bidon", "🛢️"]] as const);
  const ml = 250 * rnd(2, 16);
  const vrai = pileOuFace();
  const dit = vrai ? ml : piege(ml, [ml / 10, ml / 100, ml * 10]);
  return vf(`Vrai ou faux : ${nom} contient ${fr(dit)} mL.`, vrai,
    `Méthode : 1 L = 1 000 mL.\n\nCalcul : ${fr(ml / 1000)} L = ${fr(ml)} mL.`,
    { kind: "contenance", variant: "objets", objets: [{ label: cap(nom), icon, contenance: `${fr(ml / 1000)} L`, millilitres: ml }], display: { showLabels: true, showContenances: true } });
}

export const vfMasseCm2: TutorBankItemV4[] = [
  fabriqueVf("masse")("masse_comparer_tpl_vf_balance", "masse_comparer", 1, "Le plateau qui descend porte le plus lourd.", genBalance),
  fabriqueVf("masse")("masse_convertir_tpl_vf_etiquette", "masse_convertir", 1, "1 kg = 1 000 g.", genConvertir),
  fabriqueVf("masse")("masse_estimer_tpl_vf_objet", "masse_estimer", 1, "Compare à un objet que tu connais.", genEstimer),
];
export const vfContenanceCm2: TutorBankItemV4[] = [
  fabriqueVf("contenance")("contenance_convertir_tpl_vf_etiquette", "contenance_convertir", 1, "1 L = 1 000 mL.", genLitres),
];
