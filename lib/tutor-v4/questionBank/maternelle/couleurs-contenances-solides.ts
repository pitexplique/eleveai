// lib/tutor-v4/questionBank/maternelle/couleurs-contenances-solides.ts
//
// ⭐ 22/12/2026 — Ce que les programmes préscolaires du Québec, du Maroc, du
// Sénégal et de la Côte d'Ivoire demandent et que la maternelle du coach
// n'avait pas (lib/programmes-pays/*-prescolaire.ts). Frédéric a dit oui :
//   — LES COULEURS (reconnaître, trier) : ⚠️ HORS du programme français de
//     maths (BO n° 41 du 31/10/2024 : la couleur y est « une propriété
//     qualitative dont on s'abstrait » ; elle se nomme en arts et en langage) ;
//   — PLEIN, VIDE, le plus rempli : ⚠️ HORS BO (seules la longueur et la masse
//     sont au programme de maternelle) ;
//   — LES SOLIDES : au BO dès 4 ans (cube, boule, cylindre ; les empreintes),
//     ⛔ jamais un solide géométrique en perspective : de VRAIS OBJETS dessinés
//     (une balle, un dé, une boîte de conserve).
// ⭐ L'enfant ne lit rien : la voix dit la question, l'enfant touche un dessin.
// `k` = le nombre de dessins : 2 en petite section, 3 ensuite.
// ⚠️ Ce fichier n'importe PAS `./outils` (qui importe la banque de GS) : la
// banque de GS s'en sert aussi.

import type { GsFormeElement, GsFormeId } from "@/lib/canvas/gs-formes";
import type { GsObjetId, GsPoidsId, GsSolideId, GsVerre } from "@/lib/canvas/gs-problemes-types";
import type { CanvasFigure } from "@/lib/tutor-v4/types";
import {
  auxDessins, auxNombres, COULEURS, de, des, entre, feminin, le, maj, melange, scene, tas, un, unParmi, type Niveau, type Q,
} from "@/lib/tutor-v4/questionBank/gs/maths/outils-problemes";

// ═══ LES COULEURS ═════════════════════════════════════════════════════════════

type Teinte = { hex: string; m: string; f: string; mp: string; fp: string; comme: string };
const T = (hex: string, m: string, f: string, comme: string, invariable = false): Teinte => ({ hex, m, f, mp: invariable ? m : `${m}s`, fp: invariable ? f : `${f}s`, comme });

/** ★1 : les quatre que tout enfant nomme ; ★2 : rose et orange ; ★3 : noir, blanc et marron. */
const BASE: readonly Teinte[] = [
  T("#ef4444", "rouge", "rouge", "comme une tomate"),
  T("#3b82f6", "bleu", "bleue", "comme le ciel"),
  T("#eab308", "jaune", "jaune", "comme le soleil"),
  T("#22c55e", "vert", "verte", "comme l'herbe"),
];
const PLUS: readonly Teinte[] = [T("#ec4899", "rose", "rose", "comme un flamant rose"), T("#f97316", "orange", "orange", "comme une carotte", true)];
const RARES: readonly Teinte[] = [T("#1f2937", "noir", "noire", "comme la nuit"), T("#ffffff", "blanc", "blanche", "comme la neige"), T("#92400e", "marron", "marron", "comme le chocolat", true)];
/** Deux teintes qu'un petit confond à l'écran : jamais dans la même question. */
const PROCHES: readonly (readonly [string, string])[] = [["rouge", "orange"], ["orange", "marron"], ["rouge", "rose"], ["noir", "marron"]];
const proches = (a: Teinte, b: Teinte) => PROCHES.some(([x, y]) => (a.m === x && b.m === y) || (a.m === y && b.m === x));
function teintes(niv: Niveau, k: number): Teinte[] {
  const choisies: Teinte[] = [];
  for (const t of melange(niv === 1 ? BASE : niv === 2 ? [...BASE, ...PLUS] : [...BASE, ...PLUS, ...RARES])) {
    if (choisies.length < k && !choisies.some((c) => proches(c, t))) choisies.push(t);
  }
  return choisies;
}

/** Les objets dont le dessin prend la couleur qu'on lui donne. */
// (Pas le vélo : son cadre est un simple trait, invisible en blanc.)
const COLORES: readonly GsObjetId[] = ["bille", "cube", "ballon", "fleur", "bonbon", "chapeau", "jeton"];
const accord = (c: GsObjetId, t: Teinte) => (feminin(c) ? t.f : t.m);
/** « le ballon rouge », « la fleur verte ». */
const leColore = (c: GsObjetId, t: Teinte) => `${le(c)} ${accord(c, t)}`;
const un1 = (c: GsObjetId, t: Teinte, taille = 220): CanvasFigure => scene([tas(c, 1, { couleur: t.hex })], { taille, description: un(c) });
const groupe = (items: readonly [GsObjetId, Teinte][], o: { contenant?: "boite" | "assiette" | "panier"; taille?: number } = {}): CanvasFigure =>
  scene([{ tas: items.map(([chose, t]) => ({ chose, nombre: 1, couleur: t.hex })), colonnes: items.length > 3 ? 2 : items.length, ...(o.contenant ? { contenant: o.contenant } : {}) }], { taille: o.taille ?? 84, description: "des objets de couleur" });

const CONTENANTS = [
  { le: "le panier", contenant: "panier" },
  { le: "l'assiette", contenant: "assiette" },
  { le: "la boîte", contenant: "boite" },
] as const;

/** Reconnaître une couleur : la nommer (★1), l'apparier (★2), parmi d'autres objets (★3).
 *  ⚠️ Le nom d'un choix est LU à l'enfant (bouton haut-parleur) : il ne dit jamais
 *  la couleur cherchée. Les objets sont posés dans le panier, l'assiette, la boîte. */
export const couleurReconnaitre = (k: 2 | 3) => (niv: Niveau): Q => {
  const [c, autre] = melange(COLORES);
  // Petite section : pas de noir, de blanc ni de marron.
  const ts = teintes(k === 2 && niv === 3 ? 2 : niv, k);
  const t = ts[0];
  const ou = melange(CONTENANTS).slice(0, k);
  const pose = (i: number, chose: GsObjetId, x: Teinte): CanvasFigure =>
    scene([{ tas: [{ chose, nombre: 1, couleur: x.hex }], contenant: ou[i].contenant, colonnes: 1 }], { taille: 150, description: un(chose) });
  const bonne = ou[0].le;
  if (niv === 1) {
    const cherche = leColore(c, t);
    const texte = unParmi([`Touche ${cherche}.`, `Ti Margo cherche ${cherche}. Où est-${feminin(c) ? "elle" : "il"} ?`, `Où est ${cherche} ?`]);
    return auxDessins(texte, bonne, Object.fromEntries(ou.map((o, i) => [o.le, pose(i, c, ts[i])])), `${maj(t.m)}, ${t.comme}. ${maj(cherche)} est dans ${bonne}.`);
  }
  if (niv === 2) {
    return auxDessins(
      `Regarde ${le(c)}. Touche ${le(autre)} de la même couleur.`, bonne, Object.fromEntries(ou.map((o, i) => [o.le, pose(i, autre, ts[i])])),
      `${maj(le(c))} est ${accord(c, t)}. Dans ${bonne}, ${le(autre)} est ${accord(autre, t)} aussi : c'est la même couleur.`, un1(c, t),
    );
  }
  if (k === 2) {
    // Deux objets différents : le nom du choix ne dit pas la couleur.
    return auxDessins(
      `Touche ce qui est ${t.m}.`, le(c), { [le(c)]: un1(c, t), [le(autre)]: un1(autre, ts[1]) },
      `${maj(le(c))} est ${accord(c, t)}, ${t.comme}. ${maj(le(autre))} est ${accord(autre, ts[1])}.`,
    );
  }
  // Deux choses à regarder : l'objet ET sa couleur.
  const cherche = leColore(c, t);
  return auxDessins(
    `Touche ${cherche}. Attention : il faut ${un(c)}, et ${feminin(c) ? "elle" : "il"} doit être ${accord(c, t)}.`, bonne,
    { [ou[0].le]: pose(0, c, t), [ou[1].le]: pose(1, c, ts[1]), [ou[2].le]: pose(2, autre, t) },
    `Dans ${ou[1].le}, ${le(c)} n'a pas la bonne couleur. Dans ${ou[2].le}, ce n'est pas ${un(c)}. ${maj(cherche)} est dans ${bonne}.`,
  );
};

/** « On range par couleur » : dans quel contenant va l'objet ? `n` objets par contenant. */
function couleurBoites(k: 2 | 3, niv: Niveau, n: number): Q {
  const [x, ...reste] = melange(COLORES);
  const ts = teintes(niv, k);
  const ou = melange(CONTENANTS).slice(0, k);
  const choix = Object.fromEntries(ou.map((o, i) => [o.le, groupe(melange(reste).slice(0, n).map((c) => [c, ts[i]] as [GsObjetId, Teinte]), { contenant: o.contenant, taille: n > 3 ? 100 : 84 })]));
  const bonne = ou[0].le;
  return auxDessins(
    `Ti Margo range par couleur. Où va ${leColore(x, ts[0])} ?`, bonne, choix,
    `Dans ${bonne}, tout est ${ts[0].m}. ${maj(leColore(x, ts[0]))} va là.`, un1(x, ts[0]),
  );
}

/** Trier par couleur : mêmes objets (★1), objets mêlés (★2), l'objet en piège (★3). */
export const couleurTrier = (k: 2 | 3) => (niv: Niveau): Q => {
  if (k === 3 && niv === 3 && Math.random() < 0.5) return couleurBoites(3, 2, 3);
  const [a, b, c, d] = melange(COLORES);
  const ts = teintes(niv === 3 ? 2 : niv, k);
  const t = ts[0];
  if (niv === 1) {
    const bonne = leColore(a, t);
    return auxDessins(
      `Ti Margo a rangé ces ${des(a)} ensemble. Touche ${feminin(a) ? "celle" : "celui"} qui va avec.`, bonne,
      Object.fromEntries(ts.map((x) => [leColore(a, x), un1(a, x)])),
      `Ici, tout est ${t.m}. ${maj(bonne)} va avec.`, scene([tas(a, 3, { couleur: t.hex })], { taille: 84, description: `des ${des(a)}` }),
    );
  }
  const modele = groupe([[a, t], [b, t], [c, t]]);
  if (niv === 2) {
    const bonne = leColore(d, t);
    return auxDessins(
      unParmi(["Ces choses vont ensemble. Regarde bien ce qui est pareil. Laquelle va avec elles ?", "Ti Margo a mis ces choses dans le même coffre. Qu'est-ce qui va avec elles ?", "Regarde ces choses : elles se ressemblent. Laquelle va avec elles ?"]), bonne,
      Object.fromEntries(ts.map((x) => [leColore(d, x), un1(d, x)])),
      `Ici, tout est ${t.m} : c'est la couleur qui est pareille. ${maj(bonne)} va avec.`, modele,
    );
  }
  // ★3 : un objet DÉJÀ dans le groupe, mais d'une autre couleur.
  const bonne = leColore(d, t);
  const choix: Record<string, CanvasFigure> = { [bonne]: un1(d, t), [leColore(a, ts[1])]: un1(a, ts[1]) };
  if (k === 3) choix[leColore(b, ts[2])] = un1(b, ts[2]);
  return auxDessins(
    unParmi(["Ces choses vont ensemble. Laquelle va avec elles ? Attention au piège !", "Ti Margo a rangé ces choses ensemble. Qu'est-ce qui va avec elles ? Attention au piège !", "Regarde bien ce qui est pareil ici. Qu'est-ce qui va avec ? Attention au piège !"]), bonne, choix,
    `Ici, tout est ${t.m} : on regarde la couleur, pas l'objet. ${maj(bonne)} va avec.`, modele,
  );
};

// ─── Grande section : par couleur, puis par couleur ET par forme ──────────────

type Famille = "carre" | "rectangle" | "triangle" | "disque";
const FAMILLES: readonly Famille[] = ["carre", "rectangle", "triangle", "disque"];
const NOM_FORME: Record<Famille, string> = { carre: "carré", rectangle: "rectangle", triangle: "triangle", disque: "disque" };
const piece = (f: GsFormeId, t: Teinte, o: Partial<GsFormeElement> = {}): GsFormeElement => ({ forme: f, couleur: t.hex, ...o });
const planche = (elements: GsFormeElement[], cote = 70): CanvasFigure => ({ kind: "gs_formes", disposition: "rangee", elements, case: cote, description: "des formes" });
const laForme = (f: Famille, t: Teinte) => `le ${NOM_FORME[f]} ${t.m}`;

export function couleurClasser(niv: Niveau): Q {
  if (niv === 1) return couleurBoites(3, 2, 4);
  const [f1, f2, f3, f4] = melange(FAMILLES);
  const [t, u, v] = teintes(2, 3);
  if (niv === 2) {
    const bonne = laForme(f4, t);
    return auxDessins(
      unParmi(["Ces formes vont ensemble. Regarde bien ce qui est pareil. Laquelle va avec elles ?", "Ti Margo a rangé ces formes dans la même boîte. Laquelle va avec elles ?", "Regarde ces formes : qu'ont-elles de pareil ? Touche celle qui va avec elles."]), bonne,
      { [bonne]: planche([piece(f4, t)], 84), [laForme(f1, u)]: planche([piece(f1, u)], 84), [laForme(f2, v)]: planche([piece(f2, v)], 84) },
      `Elles n'ont pas la même forme, mais elles sont toutes de la même couleur : ${t.m}. On a rangé par couleur. ${maj(bonne)} va avec.`,
      planche([piece(f1, t), piece(f2, t), piece(f3, t)]),
    );
  }
  // ★3 : deux critères à la fois.
  const tourne = (f: Famille) => (f === "disque" ? {} : { rotation: unParmi([0, 20, 45, 70]) });
  const bonne = laForme(f1, t);
  return auxDessins(
    unParmi(["Ces formes vont ensemble : même forme ET même couleur. Laquelle va avec elles ?", "Dans cette boîte, Ti Margo range une seule forme, d'une seule couleur. Laquelle va dedans ?", "Regarde bien la forme ET la couleur. Laquelle va avec elles ?"]), bonne,
    { [bonne]: planche([piece(f1, t, tourne(f1))], 84), [laForme(f1, u)]: planche([piece(f1, u)], 84), [laForme(f2, t)]: planche([piece(f2, t)], 84) },
    `Ce sont tous des ${NOM_FORME[f1]}s, et ils sont tous ${t.mp}. ${maj(laForme(f1, u))} n'a pas la bonne couleur ; ${laForme(f2, t)} n'a pas la bonne forme. C'est ${bonne}.`,
    planche([piece(f1, t, { taille: 0.8 }), piece(f1, t, { taille: 0.55, ...tourne(f1) }), piece(f1, t, { taille: 0.7 })]),
  );
}

// ═══ PLEIN, VIDE, LE PLUS REMPLI ══════════════════════════════════════════════

type Recipient = {
  r: NonNullable<GsVerre["recipient"]>; nom: string; noms: string; fem: boolean;
  /** « de jus d'orange », « d'eau ». */ de: string; liquide: string; intro: string;
};
const R = (r: Recipient["r"], nom: string, fem: boolean, quoi: string, liquide: string, intro: string): Recipient => ({ r, nom, noms: `${nom}s`, fem, de: de(quoi), liquide, intro });
const RECIPIENTS: readonly Recipient[] = [
  R("verre", "verre", false, "jus d'orange", "#fb923c", "Ti Margo sert le jus d'orange au goûter."),
  R("verre", "verre", false, "sirop de menthe", "#4ade80", "Ti Margo prépare du sirop de menthe."),
  R("verre", "verre", false, "lait au chocolat", "#a16207", "C'est l'heure du petit déjeuner."),
  R("verre", "verre", false, "eau", "#7dd3fc", "Il fait chaud : Ti Margo sert de l'eau."),
  R("bouteille", "bouteille", true, "eau", "#7dd3fc", "Avant la promenade, Ti Margo prépare les bouteilles."),
  R("bouteille", "bouteille", true, "jus de pomme", "#facc15", "Au pique-nique, on sort les bouteilles."),
  R("seau", "seau", false, "eau", "#7dd3fc", "Ti Margo arrose le jardin avec des seaux."),
  R("seau", "seau", false, "sable", "#e9c46a", "À la plage, Ti Margo remplit des seaux."),
  R("bocal", "bocal", false, "confiture", "#be123c", "La cuisinière range ses bocaux."),
  R("bocal", "bocal", false, "miel", "#f59e0b", "L'apiculteur remplit ses bocaux de miel."),
].map((x) => (x.r === "seau" ? { ...x, noms: "seaux" } : x.r === "bocal" ? { ...x, noms: "bocaux" } : x));

const recipients = (x: Recipient, niveaux: number[], o: { cadre?: string; largeurs?: number[] } = {}): CanvasFigure => ({
  kind: "gs_grandeurs",
  verres: niveaux.map((niveau, i) => ({ niveau, recipient: x.r, liquide: x.liquide, ...(o.largeurs ? { largeur: o.largeurs[i] } : {}) })),
  ...(o.cadre ? { cadre: o.cadre } : {}),
  description: `des ${x.noms}`,
});
const cadres = (k: number) => melange(COULEURS).slice(0, k).map((c) => ({ hex: c.hex, nom: `le cadre ${c.m}` }));

/** Petite section, deux dessins : plein ou vide (★1), plein ou à moitié (★2), le plus (★3). */
export function pleinVide(niv: Niveau): Q {
  const x = unParmi(RECIPIENTS);
  const [bon, autre] = cadres(2);
  const quel = x.fem ? "Quelle" : "Quel";
  const plein = Math.random() < 0.5;
  if (niv === 3) {
    const [haut, bas] = [unParmi([0.8, 0.9, 1]), unParmi([0.2, 0.3])];
    return auxDessins(
      `${x.intro} Où y a-t-il le ${plein ? "plus" : "moins"} ${x.de} ?`, bon.nom,
      { [bon.nom]: recipients(x, [plein ? haut : bas], { cadre: bon.hex }), [autre.nom]: recipients(x, [plein ? bas : haut], { cadre: autre.hex }) },
      `Dans ${bon.nom}, ça monte ${plein ? "bien plus haut" : "bien moins haut"} : il y a ${plein ? "plus" : "moins"} ${x.de}.`,
    );
  }
  const piege = niv === 1 ? (plein ? 0 : 1) : unParmi([0.4, 0.5]);
  const e = x.fem ? "e" : "";
  const il = x.fem ? "elle" : "il";
  return auxDessins(
    `${x.intro} ${quel} ${x.nom} est ${plein ? `plein${e}` : "vide"} ?`, bon.nom,
    { [bon.nom]: recipients(x, [plein ? 1 : 0], { cadre: bon.hex }), [autre.nom]: recipients(x, [piege], { cadre: autre.hex }) },
    plein
      ? `Dans ${bon.nom}, ça monte jusqu'en haut : ${il} est plein${e}.${niv === 2 ? ` L'autre n'est rempli${e} qu'à moitié.` : ""}`
      : `Dans ${bon.nom}, il n'y a rien dedans : ${il} est vide.${niv === 2 ? ` Dans l'autre, il reste un peu ${x.de}.` : ""}`,
  );
}

/** Moyenne section, trois récipients pareils : le plus, le moins (★1, ★2), autant (★3). */
export function contenanceComparer(niv: Niveau): Q {
  const x = unParmi(RECIPIENTS);
  const cs = cadres(3);
  if (niv === 3) {
    const niveaux = melange([0.25, 0.5, 0.8]);
    return auxDessins(
      `Voici ${x.fem ? "la" : "le"} ${x.nom} de Ti Margo. Où y a-t-il autant ${x.de} ?`, cs[0].nom,
      Object.fromEntries(cs.map((c, i) => [c.nom, recipients(x, [niveaux[i]], { cadre: c.hex })])),
      `Dans ${cs[0].nom}, ça monte aussi haut que chez Ti Margo : il y a autant ${x.de}.`, recipients(x, [niveaux[0]]),
    );
  }
  const niveaux = niv === 1 ? [0.15, 0.5, 0.95] : unParmi([[0.3, 0.5, 0.7], [0.4, 0.6, 0.8], [0.2, 0.4, 0.6]]);
  const plus = Math.random() < 0.5;
  const pareils = x.fem ? "pareilles" : "pareils";
  const ordre = plus ? [...niveaux].reverse() : niveaux;
  return auxDessins(
    `${x.intro} Les trois ${x.noms} sont ${pareils}. Où y a-t-il le ${plus ? "plus" : "moins"} ${x.de} ?`, cs[0].nom,
    Object.fromEntries(cs.map((c, i) => [c.nom, recipients(x, [ordre[i]], { cadre: c.hex })])),
    `Les ${x.noms} sont ${pareils}. Dans ${cs[0].nom}, ça monte le ${plus ? "plus" : "moins"} haut : c'est là qu'il y a le ${plus ? "plus" : "moins"} ${x.de}.`,
  );
}

/** Grande section : ranger trois puis quatre récipients ; ★3, même hauteur mais verres plus ou moins larges. */
export function contenanceRanger(niv: Niveau): Q {
  const cs = cadres(3);
  if (niv === 3) {
    const x = unParmi(RECIPIENTS.filter((r) => r.r === "verre"));
    const plus = Math.random() < 0.5;
    const largeurs = plus ? [1.5, 1, 0.6] : [0.6, 1, 1.5];
    const h = unParmi([0.6, 0.7, 0.8]);
    return auxDessins(
      `Attention ! Dans les trois verres, ça monte aussi haut. Mais où y a-t-il le ${plus ? "plus" : "moins"} ${x.de} ?`, cs[0].nom,
      Object.fromEntries(cs.map((c, i) => [c.nom, recipients(x, [h], { cadre: c.hex, largeurs: [largeurs[i]] })])),
      `Ça monte aussi haut partout. Mais dans ${cs[0].nom}, le verre est le plus ${plus ? "large" : "étroit"} : il contient le ${plus ? "plus" : "moins"} ${x.de}.`,
    );
  }
  const x = unParmi(RECIPIENTS.filter((r) => r.r !== "seau"));
  const croissant = niv === 1 || Math.random() < 0.5;
  const monte = niv === 1 ? [0.2, 0.5, 0.85] : [0.15, 0.4, 0.65, 0.9];
  const bon = croissant ? monte : [...monte].reverse();
  // Deux pièges : l'ordre inverse, et un ordre qui monte puis redescend.
  const envers = [...bon].reverse();
  const melee = niv === 1 ? [bon[1], bon[2], bon[0]] : [bon[0], bon[2], bon[1], bon[3]];
  const [peu, beaucoup] = x.fem ? ["la moins remplie", "la plus remplie"] : ["le moins rempli", "le plus rempli"];
  const duAu = (a: string, b: string) => (x.fem ? `de ${a} à ${b}` : `du ${a.slice(3)} au ${b.slice(3)}`);
  const sens = croissant ? duAu(peu, beaucoup) : duAu(beaucoup, peu);
  return auxDessins(
    `${x.intro} Dans quel cadre les ${x.noms} sont-${x.fem ? "elles" : "ils"} rangé${x.fem ? "e" : ""}s ${sens} ?`, cs[0].nom,
    { [cs[0].nom]: recipients(x, bon, { cadre: cs[0].hex }), [cs[1].nom]: recipients(x, envers, { cadre: cs[1].hex }), [cs[2].nom]: recipients(x, melee, { cadre: cs[2].hex }) },
    `Dans ${cs[0].nom}, ça ${croissant ? "monte" : "descend"} un peu plus à chaque ${x.nom}, comme un escalier.`,
  );
}

// ═══ LES SOLIDES, EN VRAIS OBJETS ═════════════════════════════════════════════

type FamilleSolide = "boule" | "cube" | "cylindre" | "pave";
type Solide = { id: GsSolideId | GsPoidsId; le: string; fem: boolean; fam: FamilleSolide; couleurs?: readonly string[] };
const VIVES = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"] as const;
const SOLIDES: readonly Solide[] = [
  { id: "balle", le: "la balle", fem: true, fam: "boule", couleurs: VIVES },
  { id: "bille", le: "la bille", fem: true, fam: "boule" },
  { id: "orange", le: "l'orange", fem: true, fam: "boule" },
  { id: "de", le: "le dé", fem: false, fam: "cube" },
  { id: "cube_bois", le: "le cube en bois", fem: false, fam: "cube", couleurs: VIVES },
  { id: "glacon", le: "le glaçon", fem: false, fam: "cube" },
  { id: "conserve", le: "la boîte de conserve", fem: true, fam: "cylindre", couleurs: VIVES },
  { id: "rouleau", le: "le rouleau de papier", fem: false, fam: "cylindre" },
  { id: "bougie", le: "la bougie", fem: true, fam: "cylindre" },
  { id: "boite_chaussures", le: "la boîte à chaussures", fem: true, fam: "pave" },
  { id: "brique", le: "la brique", fem: true, fam: "pave" },
];
const dans = (...fams: FamilleSolide[]) => SOLIDES.filter((s) => fams.includes(s.fam));
/** `n` objets de la famille, tirés sans remise. */
const tirer = (n: number, ...fams: FamilleSolide[]) => melange(dans(...fams)).slice(0, n);
const objet = (s: Solide, taille = 1): CanvasFigure => ({
  kind: "gs_grandeurs", poids: [{ objet: s.id, taille: taille * 1.45, ...(s.couleurs ? { couleur: unParmi(s.couleurs) } : {}) }], description: "un objet",
});
const enDessins = (ss: readonly Solide[], tailles?: number[]) => Object.fromEntries(ss.map((s, i) => [s.le, objet(s, tailles?.[i] ?? 1)]));
const il = (s: Solide) => (s.fem ? "elle" : "il");
/** « du dé », « de la balle », « de l'orange ». */
const duSolide = (s: Solide) => (s.le.startsWith("le ") ? `du ${s.le.slice(3)}` : `de ${s.le}`);

const LIEUX_ROULE = [
  "Ti Margo pousse ces objets sur la table.", "Ti Margo pose ces objets en haut du toboggan.", "Ti Margo lâche ces objets en haut de la pente.",
  "Ti Margo fait une course d'objets sur le tapis.", "Dans la cour, Ti Margo pousse ces objets du bout du doigt.",
];

/** Ce qui roule : une boule (★1), celui qui ne roule pas (★2), un cylindre couché (★3). */
export function solideRoule(niv: Niveau): Q {
  const lieu = unParmi(LIEUX_ROULE);
  if (niv === 2) {
    const [plat] = tirer(1, "cube", "pave");
    return auxDessins(
      `${lieu} Deux objets roulent. Touche celui qui ne roule pas.`, plat.le, enDessins([plat, ...tirer(2, "boule")]),
      `${maj(plat.le)} a des faces plates : ${il(plat)} ne roule pas. Les deux autres sont ronds comme des boules : ils roulent.`,
    );
  }
  const [rond] = niv === 1 ? tirer(1, "boule") : melange(dans("cylindre").filter((s) => s.id !== "bougie")).slice(0, 1);
  const plats = [tirer(1, "cube")[0], tirer(1, "pave")[0]];
  return auxDessins(
    `${lieu} Lequel roule ?`, rond.le, enDessins([rond, ...plats]),
    niv === 1
      ? `${maj(rond.le)} est toute ronde, comme une boule : elle roule. Les autres ont des faces plates : ils ne roulent pas.`
      : `Couché${rond.fem ? "e" : ""} sur le côté, ${rond.le} roule : son côté est arrondi. Les autres n'ont que des faces plates.`,
  );
}

const PORTRAIT: Record<FamilleSolide, string> = {
  boule: "une boule, toute ronde",
  cube: "un cube, avec des faces carrées",
  cylindre: "un cylindre, arrondi sur le côté et plat aux deux bouts",
  pave: "un pavé, avec des faces en rectangle",
};

/** L'objet de même forme : boule (★1), cube ou boule de tailles différentes (★2), cylindre (★3). */
export function solidePareil(niv: Niveau): Q {
  const fam: FamilleSolide = niv === 1 ? "boule" : niv === 2 ? unParmi(["boule", "cube"] as const) : unParmi(["cylindre", "cylindre", "cube", "boule"] as const);
  const [modele, pareil] = tirer(2, fam);
  const autres = (["boule", "cube", "cylindre"] as const).filter((x) => x !== fam).map((x) => tirer(1, x)[0]);
  const tailles = niv === 1 ? undefined : melange([0.7, 1, 1.25]);
  return auxDessins(
    `${unParmi([`Regarde ${modele.le}. Quel objet a la même forme ?`, `Ti Margo tient ${modele.le}. Touche l'objet qui a la même forme.`, `Voici ${modele.le}. Qu'est-ce qui a la même forme ?`])}${niv === 1 ? "" : " La taille et la couleur ne comptent pas."}`, pareil.le,
    enDessins([pareil, ...autres], tailles),
    `${maj(modele.le)} et ${pareil.le} ont la même forme : c'est ${PORTRAIT[fam]}.`, objet(modele, niv === 1 ? 1.2 : unParmi([0.8, 1.3])),
  );
}

const UN_SOLIDE: Record<FamilleSolide, string> = { boule: "une boule", cube: "un cube", cylindre: "un cylindre", pave: "un pavé" };
const PARCE_QUE: Record<FamilleSolide, string> = {
  boule: "elle est toute ronde, sans aucune face plate",
  cube: "toutes ses faces sont des carrés pareils",
  cylindre: "deux faces plates en forme de disque, et un côté arrondi",
  pave: "ses faces sont des rectangles",
};

/** Grande section : boule, cube (★1), cylindre (★2), pavé ou « ce n'est pas un cube » (★3). */
export function solideNommer(niv: Niveau): Q {
  if (niv === 3 && Math.random() < 0.5) {
    const fam = unParmi(["cube", "boule"] as const);
    const [intrus] = tirer(1, ...(["boule", "cube", "cylindre", "pave"] as const).filter((x) => x !== fam));
    return auxDessins(
      `Deux objets ont la forme d'${UN_SOLIDE[fam]}. Touche celui qui n'a pas cette forme.`, intrus.le, enDessins([intrus, ...tirer(2, fam)], melange([0.75, 1, 1.2])),
      `${maj(intrus.le)} a la forme d'${UN_SOLIDE[intrus.fam]} : ${PARCE_QUE[intrus.fam]}. Les deux autres sont des ${fam}s.`,
    );
  }
  const fam: FamilleSolide = niv === 1 ? unParmi(["boule", "cube"] as const) : niv === 2 ? unParmi(["cylindre", "cylindre", "boule", "cube"] as const) : "pave";
  const [bon] = tirer(1, fam);
  const autres = melange((["boule", "cube", "cylindre"] as const).filter((x) => x !== fam)).slice(0, 2).map((x) => tirer(1, x)[0]);
  return auxDessins(
    unParmi([`Touche l'objet qui a la forme d'${UN_SOLIDE[fam]}.`, `Ti Margo cherche ${UN_SOLIDE[fam]}. Quel objet a cette forme ?`, `Lequel de ces objets a la forme d'${UN_SOLIDE[fam]} ?`]), bon.le, enDessins([bon, ...autres]),
    `${maj(bon.le)} a la forme d'${UN_SOLIDE[fam]} : ${PARCE_QUE[fam]}.`,
  );
}

const TRACE: Record<Exclude<FamilleSolide, "boule">, Famille> = { cube: "carre", cylindre: "disque", pave: "rectangle" };
const PEINTURE = "#1d4ed8";
const trace = (f: Famille, cadre?: string): CanvasFigure => ({
  kind: "gs_formes", disposition: "rangee", elements: [{ forme: f, couleur: PEINTURE, ...(f === "rectangle" ? { allonge: 1.8 } : {}) }], case: 84, ...(cadre ? { cadre } : {}), description: "une trace de peinture",
});

/** L'empreinte : disque ou carré (★1), le rectangle en plus (★2), de la trace à l'objet (★3). */
export function solideEmpreinte(niv: Niveau): Q {
  if (niv === 3) {
    const fam = unParmi(["cube", "cylindre", "pave"] as const);
    const [bon] = tirer(1, fam);
    const autres = (["cube", "cylindre", "pave"] as const).filter((x) => x !== fam).map((x) => tirer(1, x)[0]);
    return auxDessins(
      unParmi(["Un objet a été posé dans la peinture, puis sur la feuille. Voici sa trace. Quel objet l'a laissée ?", "Ti Margo a posé un objet dans la peinture, puis sur la feuille. Voici la trace. Quel objet a-t-il pris ?", "Regarde cette trace de peinture. Quel objet l'a laissée ?"]), bon.le, enDessins([bon, ...autres]),
      `${maj(bon.le)} a une face plate en forme de ${NOM_FORME[TRACE[fam]]} : c'est ${bon.fem ? "elle" : "lui"} qui laisse cette trace.`, trace(TRACE[fam]),
    );
  }
  const fam = niv === 1 ? unParmi(["cube", "cylindre"] as const) : unParmi(["cube", "cylindre", "pave", "pave"] as const);
  const [s] = tirer(1, fam).map((x) => (x.id === "brique" ? SOLIDES.find((y) => y.id === "boite_chaussures")! : x));
  const formes: Famille[] = niv === 1 ? ["carre", "disque", "triangle"] : ["carre", "disque", "rectangle"];
  const cs = melange(cadres(3));
  const bonne = cs[formes.indexOf(TRACE[fam])].nom;
  return auxDessins(
    unParmi([`Ti Margo pose ${s.le} dans la peinture, puis sur la feuille. Quelle trace laisse-t-${il(s)} ?`, `Ti Margo trempe le dessous ${duSolide(s)} dans la peinture, et le pose sur la feuille. Quelle trace voit-on ?`]), bonne,
    Object.fromEntries(formes.map((f, i) => [cs[i].nom, trace(f, cs[i].hex)])),
    `Le dessous ${duSolide(s)} est plat, en forme de ${NOM_FORME[TRACE[fam]]}. Sa trace est un ${NOM_FORME[TRACE[fam]]} : c'est ${bonne}.`,
    objet(s, 1.3),
  );
}

// ═══ GRANDE SECTION : LES NOMBRES DE 11 À 20 (« pour aller plus loin ») ═══════
// ⚠️ AU-DELÀ du programme français (BO : dénombrer jusqu'à dix, « voire
// au-delà » ; la comptine seule va jusqu'à trente). Côte d'Ivoire : 16 ;
// Sénégal, Maroc : 20. Frédéric, 22/12/2026 : « oui, 2 micros pour aller plus loin ».

const L20 = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt"];

/** Des cartes-nombres : `n` et ses pièges, chacune dans un cadre de couleur. */
function cartesNombres(n: number, pieges: number[]) {
  const nombres = melange([n, ...pieges.filter((p) => p !== n).slice(0, 2)]);
  const cs = melange(COULEURS);
  const choix: Record<string, CanvasFigure> = {};
  let bonne = "";
  nombres.forEach((x, i) => {
    const nomCarte = `la carte ${cs[i].f}`;
    choix[nomCarte] = { kind: "gs_file", style: "bande", cases: [{ nombre: x }], cadre: cs[i].hex, description: "un nombre écrit" };
    if (x === n) bonne = nomCarte;
  });
  return { choix, bonne };
}

const RANGEURS: readonly { c: GsObjetId; intro: string }[] = [
  { c: "oeuf", intro: "La fermière range ses œufs." },
  { c: "biscuit", intro: "Le boulanger range ses biscuits." },
  { c: "pomme", intro: "Le jardinier range ses pommes." },
  { c: "fraise", intro: "La marchande range ses fraises." },
  { c: "bille", intro: "Ti Margo range ses billes." },
  { c: "jeton", intro: "Ti Margo range les jetons du jeu." },
  { c: "bonbon", intro: "La confiseuse range ses bonbons." },
  { c: "carotte", intro: "Le maraîcher range ses carottes." },
];

/** Dix dans la boîte, et ce qui dépasse : 11 à 13 (★1), 11 à 16 (★2), jusqu'à 20 (★3). */
export function jusquA20(niv: Niveau): Q {
  const { c, intro } = unParmi(RANGEURS);
  const n = niv === 1 ? entre(11, 13) : niv === 2 ? entre(12, 16) : entre(15, 20);
  const zones = [tas(c, 10, { contenant: "boite", colonnes: 5 }), tas(c, n - 10, n === 20 ? { contenant: "boite", colonnes: 5 } : { colonnes: 5 })];
  const dessin = scene(zones, { taille: 34, description: `des ${des(c)}, dont une boîte de dix` });
  const texte = `${intro} ${n === 20 ? "Chaque boîte pleine en contient dix" : "La boîte est pleine : il y en a dix dedans"}. Combien y en a-t-il en tout ?`;
  const suite = n - 10 <= 4 ? L20.slice(11, n + 1).join(", ") : `onze, douze, treize… jusqu'à ${L20[n]}`;
  const dire = `${n === 20 ? "Dans la première boîte" : "Dans la boîte"}, il y en a dix. On continue à compter : ${suite}. Il y en a ${L20[n]} (${n}).`;
  if (niv === 3) return auxNombres(texte, n, dire, dessin);
  // ★2 : l'enfant qui oublie la boîte répond « quatre » pour quatorze.
  const { choix, bonne } = cartesNombres(n, niv === 1 ? melange([n - 1, n + 1, n + 2]) : [n - 10, ...melange([n - 1, n + 1])]);
  return auxDessins(`${texte} Touche la bonne carte.`, bonne, choix, `${dire} C'est ${bonne}.`, dessin);
}

/** La bande de 11 à 20 : le nombre envolé (★1, ★2), lire un nombre dit ou la case orange (★3). */
export function bande20(niv: Niveau): Q {
  if (niv === 3 && Math.random() < 0.5) {
    const n = entre(11, 19);
    const u = n - 10;
    const { choix, bonne } = cartesNombres(n, [u, ...melange([n - 1, n + 1].filter((x) => x >= 11 && x <= 20))]);
    return auxDessins(`Écoute bien : ${L20[n]}. Touche le nombre ${L20[n]}.`, bonne, choix, `${maj(L20[n])} s'écrit avec un 1, puis un ${u} : ${n}. C'est ${bonne}.`);
  }
  const debut = niv === 1 ? 8 : 11;
  const fin = niv === 1 ? 15 : 20;
  const n = niv === 1 ? entre(11, 14) : entre(12, 20);
  const second = niv === 3 ? unParmi(Array.from({ length: fin - debut + 1 }, (_, i) => debut + i).filter((x) => Math.abs(x - n) > 1)) : -1;
  const dessin: CanvasFigure = {
    kind: "gs_file", style: "bande", description: "la bande des nombres, avec une case vide",
    cases: Array.from({ length: fin - debut + 1 }, (_, i) => debut + i).map((x) => (x === n ? { vide: true, ...(niv === 3 ? { marque: true } : {}) } : x === second ? { vide: true } : { nombre: x })),
  };
  const dire = `On lit la bande : ${n - 2 >= debut && n - 2 !== second ? `${n - 2}, ` : ""}${n - 1}, et juste après vient ${L20[n]} (${n}).`;
  if (niv === 3) return auxNombres("Deux nombres se sont envolés de la bande. Quel nombre va dans la case orange ?", n, dire, dessin);
  const { choix, bonne } = cartesNombres(n, [n === 20 ? 12 : n - 10, n === 20 ? 30 : n + 10]);
  return auxDessins(
    unParmi(["Un nombre s'est envolé de la bande. Lequel ? Touche la bonne carte.", "Sur la bande des nombres, une case est vide. Quel nombre va dedans ? Touche la bonne carte."]),
    bonne, choix, `${dire} C'est ${bonne}.`, dessin,
  );
}
