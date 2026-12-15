// lib/tutor-v4/questionBank/gs/maths/temps.bank.ts
//
// ⭐ 15/12/2026 — Grande section, notion « Le temps : dates et durées »
// (`temps`). Frédéric : « lance tout le coach de GS », « as-tu mis une section
// durée et date ? », « et la température ? ». Plan : manim/PLAN-grande-section.md
// (§1, §3 I, §4). Dessin : `kind: "gs_temps"` (lib/canvas/GsTempsCanvas.tsx,
// types et données dans lib/canvas/gs-reperes.ts).
//
// PÉRIMÈTRE BO (n° 41 du 31 octobre 2024, « Se repérer dans le temps ») :
//   — chronologie, à 5 ans : « repérer les différentes étapes d'un processus
//     ou d'un évènement vécu et les ordonner » (d'abord, ensuite, puis, enfin) ;
//   — la semaine, à 4 ans : nommer les jours, « aujourd'hui, demain, hier » ;
//     à 5 ans : « il y a trois jours », « dans trois jours » ;
//   — à 5 ans : « énoncer la date », « utiliser les outils de la classe pour
//     composer la date (jour et mois) au tableau », « nommer la plupart des
//     mois », « associer certains mois à un évènement marquant
//     (anniversaires, fêtes, vacances) », « connaitre les saisons » ;
//   — à 4 ans : « nommer l'hiver, l'été et identifier leurs principales
//     caractéristiques (végétation, climat, TEMPÉRATURES) » → il fait chaud,
//     il fait froid, les habits, l'arbre. ⛔ Ni thermomètre ni degrés en GS.
//   — la durée : le sablier (4 ans), « comparer des durées » (5 ans).
//
// ⭐ L'ENFANT NE LIT PAS : la voix dit tout. On répond en touchant un DESSIN
// (`choixDessins`), un nombre de la rangée (`saisie: "pave"`), ou un mot que la
// voix lit : le nom d'un jour, d'un mois, d'une saison (consigne du 15/12).
// ⭐ Les saisons sont celles de l'hémisphère nord, et l'on n'interroge la
// saison que des mois sans ambiguïté (pas mars, juin, septembre ni décembre,
// où la saison change). ⛔ Aucune question réunionnaise ici : l'été austral
// (décembre à mars) contredirait le dessin de Noël sous la neige ; La Réunion
// reste rare (≈ 4 % du site), on l'évite plutôt que de la dire à moitié.
// ⭐ ÉTOILES = ÂGES DU BO : ★1 « à partir de 4 ans », ★2 « à partir de 5 ans »,
// ★3 « voire au-delà ». ⛔ Jamais 0, aucun signe + ou =.

import type { CanvasFigure, TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import {
  ACTIVITES,
  ETAPES,
  JOURS,
  MOIS,
  NOM_SAISON,
  type GsActivite,
  type GsHistoire,
  type GsSaison,
  type GsTenue,
} from "@/lib/canvas/gs-reperes";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { entre, unParmi } from "@/lib/tutor-v4/questionBank/cycle2/maths/animaux";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

type Q = TutorGeneratedQuestionV4;
type Niveau = 1 | 2 | 3;

const melange = <T,>(t: readonly T[]): T[] => melangeEnPlace([...t]);
const Maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// ─── Les formats de réponse ───────────────────────────────────────────────────

/** On touche le nombre dans la rangée 1 → 10 (au-delà, le pavé de l'enfant). */
function auxNombres(text: string, n: number, explanation: string, canvas?: CanvasFigure): Q {
  return { text, format: "short", expected: [String(n)], comparator: "number_equal", saisie: "pave", explanation, canvas };
}

/** On touche un DESSIN. `choix` : le nom dit par la voix → le dessin du bouton. */
function auxDessins(text: string, bonne: string, choix: Record<string, CanvasFigure>, explanation: string, canvas?: CanvasFigure): Q {
  const choices = melange(Object.keys(choix));
  return { text, format: "qcm", choices, expected: [bonne], comparator: "mcq_exact", explanation, choixDessins: choix, canvas };
}

/** On touche un MOT que la voix lit : un jour, un mois, une saison. */
function auxMots(text: string, bonne: string, autres: string[], explanation: string, canvas?: CanvasFigure): Q {
  const choices = melange([bonne, ...autres]);
  return { text, format: "qcm", choices, expected: [bonne], comparator: "mcq_exact", explanation, canvas };
}

// ─── 1. D'abord, ensuite, enfin ───────────────────────────────────────────────

const HISTOIRES: Record<GsHistoire, { intro: string; pourquoi: string }> = {
  fleur: { intro: "Malik plante une graine.", pourquoi: "La graine pousse dans la terre, puis la plante grandit et fait une fleur." },
  bonhomme: { intro: "Il a neigé. Léna fait un bonhomme de neige.", pourquoi: "On roule une boule, on fait le bonhomme ; et quand le soleil revient, il fond." },
  poussin: { intro: "La poule a pondu un œuf.", pourquoi: "Le poussin grandit dans l'œuf, l'œuf craque, puis le poussin sort." },
  gateau: { intro: "Papi et Jules font un gâteau.", pourquoi: "On prépare la pâte, on la fait cuire dans le four, puis on met les bougies." },
  tour: { intro: "Inès construit une tour avec des cubes.", pourquoi: "On pose un cube, puis un autre sur le dessus : la tour grandit." },
  pomme: { intro: "Sacha mange une pomme.", pourquoi: "On croque la pomme, encore et encore ; à la fin, il reste le trognon." },
};
const LISTE_HISTOIRES = Object.keys(HISTOIRES) as GsHistoire[];

function recit(h: GsHistoire): string {
  const [a, b, c] = ETAPES[h];
  return `D'abord ${a}, ensuite ${b}, enfin ${c}. ${HISTOIRES[h].pourquoi}`;
}

/** Les trois images d'une histoire, en réponses. */
function imagesDe(h: GsHistoire): Record<string, CanvasFigure> {
  const choix: Record<string, CanvasFigure> = {};
  ETAPES[h].forEach((nom, e) => {
    choix[nom] = { kind: "gs_temps", variante: "etape", histoire: h, etape: e as 0 | 1 | 2 };
  });
  return choix;
}

const BANDES = [
  { hex: "#dc2626", nom: "la bande rouge" },
  { hex: "#2563eb", nom: "la bande bleue" },
  { hex: "#16a34a", nom: "la bande verte" },
] as const;

function ordre(niv: Niveau): Q {
  const h = unParmi(LISTE_HISTOIRES);
  const { intro } = HISTOIRES[h];
  if (niv === 1) {
    const debut = Math.random() < 0.5;
    return auxDessins(
      debut ? `${intro} Qu'est-ce qui vient d'abord, au tout début ?` : `${intro} Qu'est-ce qui vient à la fin ?`,
      ETAPES[h][debut ? 0 : 2],
      imagesDe(h),
      recit(h),
    );
  }
  if (niv === 2) {
    return auxDessins(
      `${intro} Regarde la première et la dernière image. Qu'est-ce qui se passe ensuite, au milieu ?`,
      ETAPES[h][1],
      imagesDe(h),
      recit(h),
      { kind: "gs_temps", variante: "frise", histoire: h, ordre: [0, 1, 2], cache: 1 },
    );
  }
  // ★3 : trois bandes, une seule dans l'ordre.
  const faux = melange([[2, 1, 0], [1, 0, 2], [0, 2, 1], [2, 0, 1], [1, 2, 0]]).slice(0, 2);
  const ordres = [[0, 1, 2], ...faux];
  const couleurs = melange([0, 1, 2]);
  const choix: Record<string, CanvasFigure> = {};
  ordres.forEach((o, i) => {
    const b = BANDES[couleurs[i]];
    choix[b.nom] = { kind: "gs_temps", variante: "frise", histoire: h, ordre: o, couleur: b.hex };
  });
  return auxDessins(
    `${intro} Touche la bande où les images sont dans l'ordre : d'abord, ensuite, enfin.`,
    BANDES[couleurs[0]].nom,
    choix,
    `On lit la bande de gauche à droite. ${recit(h)}`,
  );
}

// ─── 2. Hier, aujourd'hui, demain ─────────────────────────────────────────────

const jour = (i: number) => JOURS[((i % 7) + 7) % 7];

function jours(niv: Niveau): Q {
  if (niv === 1) {
    // ★1 : le train de la semaine sous les yeux, sans passer de dimanche à lundi.
    const i = entre(1, 5);
    const demain = Math.random() < 0.5;
    const cible = demain ? i + 1 : i - 1;
    return auxMots(
      demain ? `Aujourd'hui, c'est ${jour(i)}. Demain, ce sera quel jour ?` : `Aujourd'hui, c'est ${jour(i)}. Hier, c'était quel jour ?`,
      jour(cible),
      [jour(demain ? i - 1 : i + 1), jour(i)],
      demain
        ? `Demain, c'est le jour qui vient juste après aujourd'hui. Sur le train, après ${jour(i)}, il y a ${jour(cible)}.`
        : `Hier, c'est le jour qui vient juste avant aujourd'hui. Sur le train, avant ${jour(i)}, il y a ${jour(cible)}.`,
      { kind: "gs_temps", variante: "semaine", aujourdhui: i, cache: cible },
    );
  }
  if (niv === 2) {
    // ★2 : sans le train ; la semaine recommence après dimanche.
    const i = entre(0, 6);
    const type = unParmi(["demain", "hier", "apres", "hierDonne"] as const);
    if (type === "hierDonne") {
      return auxMots(
        `Hier, c'était ${jour(i - 1)}. Aujourd'hui, c'est quel jour ?`,
        jour(i),
        [jour(i - 2), jour(i + 1)],
        `Aujourd'hui vient juste après hier. Après ${jour(i - 1)}, c'est ${jour(i)}.`,
      );
    }
    const cible = type === "hier" ? i - 1 : i + 1;
    return auxMots(
      type === "apres"
        ? `Quel jour vient juste après ${jour(i)} ?`
        : type === "demain"
          ? `Aujourd'hui, c'est ${jour(i)}. Demain, ce sera quel jour ?`
          : `Aujourd'hui, c'est ${jour(i)}. Hier, c'était quel jour ?`,
      jour(cible),
      [jour(type === "hier" ? i + 1 : i - 1), jour(type === "hier" ? i - 2 : i + 2)],
      `${type === "hier" ? `Avant ${jour(i)}, il y a ${jour(cible)}` : `Après ${jour(i)}, il y a ${jour(cible)}`}. Les jours, dans l'ordre : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche ; et après dimanche, la semaine recommence par lundi.`,
    );
  }
  // ★3 : « dans trois jours », « il y a deux jours » ; ou combien de jours dans la semaine.
  if (Math.random() < 0.2) {
    return auxNombres(
      "Combien y a-t-il de jours dans une semaine ?",
      7,
      "Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche : il y a sept jours dans une semaine.",
      { kind: "gs_temps", variante: "semaine" },
    );
  }
  const i = entre(0, 6);
  const k = entre(2, 3);
  const futur = Math.random() < 0.5;
  const cible = futur ? i + k : i - k;
  const etapes = Array.from({ length: k }, (_, n) => jour(futur ? i + n + 1 : i - n - 1)).join(", ");
  return auxMots(
    futur ? `Aujourd'hui, c'est ${jour(i)}. Dans ${k === 2 ? "deux" : "trois"} jours, quel jour sera-t-on ?` : `Aujourd'hui, c'est ${jour(i)}. Il y a ${k === 2 ? "deux" : "trois"} jours, quel jour était-ce ?`,
    jour(cible),
    [jour(futur ? i + k - 1 : i - k + 1), jour(futur ? i - k : i + k)],
    futur
      ? `On avance d'un jour à la fois en partant de ${jour(i)} : ${etapes}. Dans ${k === 2 ? "deux" : "trois"} jours, ce sera ${jour(cible)}.`
      : `On recule d'un jour à la fois en partant de ${jour(i)} : ${etapes}. Il y a ${k === 2 ? "deux" : "trois"} jours, c'était ${jour(cible)}.`,
  );
}

// ─── 3. La date du jour (le tableau de la classe) ─────────────────────────────

const NOM_COULEUR_JOUR = ["rouge", "orange", "jaune", "verte", "bleue", "violette", "rose"] as const;
const CADRES = [
  { hex: "#dc2626", nom: "le tableau rouge" },
  { hex: "#2563eb", nom: "le tableau bleu" },
  { hex: "#f59e0b", nom: "le tableau jaune" },
] as const;
/** Les mois d'école (pas août) : le tableau de la date est celui de la classe. */
const MOIS_ECOLE = [0, 1, 2, 3, 4, 5, 8, 9, 10, 11];

const dateDite = (j: number, n: number, m: number) => `${jour(j)} ${n === 1 ? "premier" : n} ${MOIS[m]}`;

function date(niv: Niveau): Q {
  const j = entre(0, 4); // un jour d'école
  const m = unParmi(MOIS_ECOLE);
  if (niv === 1) {
    const n = entre(2, 9);
    return auxNombres(
      `Voici le tableau de la classe : aujourd'hui, nous sommes ${dateDite(j, n, m)}. Demain, quel nombre mettra-t-on au tableau ?`,
      n + 1,
      `Chaque jour, le nombre de la date avance de un. Après ${n}, c'est ${n + 1} : demain, nous serons ${dateDite(j + 1, n + 1, m)}.`,
      { kind: "gs_temps", variante: "date", jour: j, numero: n, mois: m },
    );
  }
  if (niv === 2) {
    // ★2 : composer la date. Un seul tableau dit le jour, le nombre et le mois.
    const n = entre(2, 10);
    let nFaux = n + unParmi([-2, -1, 1, 2]);
    if (nFaux < 1 || nFaux > 10) nFaux = n === 10 ? 8 : n + 1;
    const mFaux = unParmi(MOIS_ECOLE.filter((x) => Math.abs(x - m) >= 3 && Math.abs(x - m) <= 9));
    const jFaux = (j + unParmi([1, 2, 3])) % 7;
    const faux = melange([
      { j, n: nFaux, m },
      { j, n, m: mFaux },
      { j: jFaux, n, m },
    ]).slice(0, 2);
    const tableaux = [{ j, n, m }, ...faux];
    const couleurs = melange([0, 1, 2]);
    const choix: Record<string, CanvasFigure> = {};
    tableaux.forEach((t, i) => {
      const c = CADRES[couleurs[i]];
      choix[c.nom] = { kind: "gs_temps", variante: "date", jour: t.j, numero: t.n, mois: t.m, couleur: c.hex };
    });
    return auxDessins(
      `Aujourd'hui, nous sommes ${dateDite(j, n, m)}. Touche le tableau qui dit la bonne date.`,
      CADRES[couleurs[0]].nom,
      choix,
      `Il faut le bon jour, ${jour(j)} (l'étiquette ${NOM_COULEUR_JOUR[j]}), le bon nombre, ${n}, et le bon mois, ${MOIS[m]}.`,
    );
  }
  // ★3 : dans trois jours, il y a deux jours.
  const k = entre(2, 3);
  const futur = Math.random() < 0.6;
  const n = futur ? entre(2, 9) : entre(k + 1, 10);
  const cible = futur ? n + k : n - k;
  return auxNombres(
    futur
      ? `Aujourd'hui, nous sommes le ${n === 1 ? "premier" : n} ${MOIS[m]}. Dans ${k === 2 ? "deux" : "trois"} jours, nous serons le combien ?`
      : `Aujourd'hui, nous sommes le ${n} ${MOIS[m]}. Il y a ${k === 2 ? "deux" : "trois"} jours, nous étions le combien ?`,
    cible,
    futur
      ? `On avance d'un jour à la fois : ${Array.from({ length: k }, (_, x) => n + x + 1).join(", ")}. Dans ${k === 2 ? "deux" : "trois"} jours, nous serons le ${cible} ${MOIS[m]}.`
      : `On recule d'un jour à la fois : ${Array.from({ length: k }, (_, x) => n - x - 1).join(", ")}. Il y a ${k === 2 ? "deux" : "trois"} jours, nous étions le ${cible} ${MOIS[m]}.`,
    { kind: "gs_temps", variante: "date", jour: j, numero: n, mois: m },
  );
}

// ─── 4. Les mois et les saisons (et la température) ───────────────────────────

const HABITS: Record<GsTenue, string> = {
  froid: "le bonnet et l'écharpe",
  chaud: "le short et la casquette",
  pluie: "l'imperméable et les bottes",
};
const ARBRES: Record<GsSaison, string> = {
  hiver: "l'arbre sans feuilles",
  printemps: "l'arbre en fleurs",
  ete: "l'arbre tout vert",
  automne: "l'arbre aux feuilles orange",
};
const INDICES: Record<GsSaison, string> = {
  hiver: "Il fait froid, il neige, l'arbre n'a plus de feuilles et l'enfant a un bonnet et une écharpe : c'est l'hiver.",
  printemps: "Il fait doux, l'herbe repousse, l'arbre est en fleurs : c'est le printemps.",
  ete: "Il fait chaud, le soleil brille fort, l'arbre est tout vert et l'enfant est en short : c'est l'été.",
  automne: "Il pleut, il fait frais, les feuilles deviennent orange et tombent, l'enfant a un imperméable et des bottes : c'est l'automne.",
};
const SAISONS: readonly GsSaison[] = ["hiver", "printemps", "ete", "automne"];
/** Les mois dont la saison ne fait pas de doute (hémisphère nord). */
const MOIS_SURS: Record<number, GsSaison> = { 0: "hiver", 1: "hiver", 3: "printemps", 4: "printemps", 6: "ete", 7: "ete", 9: "automne", 10: "automne" };

function habitsDessins(tenues: GsTenue[]): Record<string, CanvasFigure> {
  const choix: Record<string, CanvasFigure> = {};
  for (const t of tenues) choix[HABITS[t]] = { kind: "gs_temps", variante: "habits", tenue: t };
  return choix;
}

function mois(niv: Niveau): Q {
  if (niv === 1) {
    // ★1 (4 ans) : l'hiver et l'été, le chaud et le froid.
    const s: GsSaison = Math.random() < 0.5 ? "hiver" : "ete";
    const type = unParmi(["habits", "temperature", "paysage"] as const);
    if (type === "habits") {
      const froid = s === "hiver";
      return auxDessins(
        froid ? "Il fait très froid dehors. Comment t'habilles-tu pour sortir ?" : "Il fait très chaud dehors. Comment t'habilles-tu pour sortir ?",
        HABITS[froid ? "froid" : "chaud"],
        habitsDessins(["froid", "chaud"]),
        froid
          ? "Quand il fait froid, on se couvre : un bonnet, une écharpe, un manteau et des moufles. Le short, c'est pour quand il fait chaud."
          : "Quand il fait chaud, on met des habits légers : un short, un tee-shirt, et une casquette contre le soleil.",
      );
    }
    if (type === "temperature") {
      return auxMots(
        "Regarde le paysage. Il fait chaud ou il fait froid ?",
        s === "hiver" ? "Il fait froid." : "Il fait chaud.",
        [s === "hiver" ? "Il fait chaud." : "Il fait froid."],
        INDICES[s],
        { kind: "gs_temps", variante: "saison", saison: s },
      );
    }
    const noms: Record<"hiver" | "ete", string> = { hiver: "le paysage avec la neige", ete: "le paysage avec le grand soleil" };
    return auxDessins(
      `Touche le paysage de ${NOM_SAISON[s]}.`,
      noms[s as "hiver" | "ete"],
      {
        [noms.hiver]: { kind: "gs_temps", variante: "saison", saison: "hiver" },
        [noms.ete]: { kind: "gs_temps", variante: "saison", saison: "ete" },
      },
      `${INDICES.hiver} ${INDICES.ete}`,
    );
  }
  if (niv === 2) {
    // ★2 : les quatre saisons, leur végétation et leur climat.
    const s = unParmi(SAISONS);
    const type = unParmi(["quelle", "arbre", "habits"] as const);
    if (type === "quelle") {
      return auxMots(
        "Regarde le paysage. Quelle est cette saison ?",
        NOM_SAISON[s],
        melange(SAISONS.filter((x) => x !== s)).slice(0, 2).map((x) => NOM_SAISON[x]),
        INDICES[s],
        { kind: "gs_temps", variante: "saison", saison: s },
      );
    }
    if (type === "arbre") {
      const autres = melange(SAISONS.filter((x) => x !== s)).slice(0, 2);
      const choix: Record<string, CanvasFigure> = {};
      for (const x of [s, ...autres]) choix[ARBRES[x]] = { kind: "gs_temps", variante: "arbre", saison: x };
      return auxDessins(
        `Touche l'arbre ${{ hiver: "en hiver", printemps: "au printemps", ete: "en été", automne: "en automne" }[s]}.`,
        ARBRES[s],
        choix,
        `${Maj(NOM_SAISON[s])} : ${ARBRES[s]}. ${{ hiver: "En hiver, l'arbre a perdu ses feuilles, et la neige se pose sur ses branches.", printemps: "Au printemps, les fleurs et les petites feuilles arrivent.", ete: "En été, l'arbre est plein de feuilles vertes, et les fruits mûrissent.", automne: "En automne, les feuilles deviennent orange et rouges, puis elles tombent." }[s]}`,
      );
    }
    const tenue: GsTenue = s === "hiver" ? "froid" : s === "ete" ? "chaud" : "pluie";
    const quand = { froid: "En hiver, il fait très froid.", chaud: "En été, il fait très chaud.", pluie: "En automne, il pleut souvent." }[tenue];
    return auxDessins(
      `${quand} Quels habits mets-tu pour sortir ?`,
      HABITS[tenue],
      habitsDessins(["froid", "chaud", "pluie"]),
      {
        froid: "Contre le froid de l'hiver : un bonnet, une écharpe, un manteau, des moufles.",
        chaud: "Contre la chaleur de l'été : un short, un tee-shirt et une casquette.",
        pluie: "Sous la pluie de l'automne : un imperméable, des bottes, un parapluie.",
      }[tenue],
    );
  }
  // ★3 (5 ans) : les mois, leurs évènements, leur ordre ; la saison d'un mois.
  const type = unParmi(["evenement", "apres", "anniversaire", "saisonMois", "ordreSaisons", "combien"] as const);
  if (type === "evenement") {
    const ev = unParmi([
      { q: "Noël, c'est en quel mois ?", m: 11, pourquoi: "Noël, c'est le 25 décembre, à la fin de l'année." },
      { q: "Le premier jour de l'année, c'est le premier jour de quel mois ?", m: 0, pourquoi: "L'année commence le premier janvier : janvier est le premier mois." },
      { q: "Les grandes vacances d'été commencent en quel mois ?", m: 6, pourquoi: "Les grandes vacances commencent en juillet, et l'école reprend en septembre." },
      { q: "La rentrée des classes, après les grandes vacances, c'est en quel mois ?", m: 8, pourquoi: "On revient à l'école en septembre, après juillet et août." },
      { q: "Le poisson d'avril, c'est en quel mois ?", m: 3, pourquoi: "Le poisson d'avril, c'est le premier avril." },
    ]);
    const autres = melange([...Array(12).keys()].filter((x) => Math.abs(x - ev.m) >= 2 && Math.abs(x - ev.m) <= 10)).slice(0, 2);
    return auxMots(ev.q, MOIS[ev.m], autres.map((x) => MOIS[x]), ev.pourquoi);
  }
  if (type === "apres" || type === "anniversaire") {
    const m = entre(0, 10);
    const avant = type === "apres" && Math.random() < 0.4 && m > 0;
    const cible = avant ? m - 1 : m + 1;
    const autres: number[] = [];
    for (const x of [avant ? m + 1 : m - 1, avant ? cible - 1 : cible + 1, ...melange([...Array(12).keys()])]) {
      if (autres.length >= 2) break;
      if (x >= 0 && x <= 11 && x !== cible && x !== m && !autres.includes(x)) autres.push(x);
    }
    const prenomA = unParmi(["Lina", "Adam", "Jade", "Malo", "Aya", "Hugo"]);
    const prenomB = unParmi(["Tom", "Zoé", "Noé", "Inès", "Sacha", "Léa"]);
    return auxMots(
      type === "anniversaire"
        ? `L'anniversaire de ${prenomA} est en ${MOIS[m]}. Celui de ${prenomB} est le mois d'après. En quel mois est l'anniversaire de ${prenomB} ?`
        : `Quel mois vient juste ${avant ? "avant" : "après"} ${MOIS[m]} ?`,
      MOIS[cible],
      autres.slice(0, 2).map((x) => MOIS[x]),
      `Les mois, dans l'ordre : ${MOIS.slice(Math.max(0, Math.min(m, cible) - 1), Math.max(m, cible) + 2).join(", ")}… Juste ${avant ? "avant" : "après"} ${MOIS[m]}, il y a ${MOIS[cible]}.`,
    );
  }
  if (type === "saisonMois") {
    const ms = Object.keys(MOIS_SURS).map(Number);
    const noel = Math.random() < 0.25;
    const m = noel ? 11 : unParmi(ms);
    const s = noel ? "hiver" : MOIS_SURS[m];
    return auxMots(
      noel ? "Noël, c'est en quelle saison ?" : `En ${MOIS[m]}, quelle saison est-ce ?`,
      NOM_SAISON[s],
      melange(SAISONS.filter((x) => x !== s)).slice(0, 2).map((x) => NOM_SAISON[x]),
      noel
        ? "Noël, le 25 décembre, c'est en hiver : il fait froid, et parfois il neige."
        : `${Maj(MOIS[m])}, c'est ${NOM_SAISON[s]}. ${INDICES[s]}`,
    );
  }
  if (type === "ordreSaisons") {
    const i = entre(0, 3);
    const cible = SAISONS[(i + 1) % 4];
    return auxMots(
      `Après ${NOM_SAISON[SAISONS[i]]}, quelle saison arrive ?`,
      NOM_SAISON[cible],
      [NOM_SAISON[SAISONS[(i + 3) % 4]], NOM_SAISON[SAISONS[(i + 2) % 4]]],
      "Les saisons reviennent toujours dans le même ordre : l'hiver, le printemps, l'été, l'automne, puis de nouveau l'hiver.",
    );
  }
  return Math.random() < 0.5
    ? auxNombres(
        "Combien y a-t-il de mois dans une année ?",
        12,
        "Janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre : douze mois dans une année.",
      )
    : auxNombres(
        "Combien y a-t-il de saisons dans une année ?",
        4,
        "L'hiver, le printemps, l'été, l'automne : il y a quatre saisons.",
      );
}

// ─── 5. Plus long, plus court ; le sablier ────────────────────────────────────

const LISTE_ACTIVITES = Object.keys(ACTIVITES) as GsActivite[];
const SABLIERS = [
  { hex: "#dc2626", nom: "le sablier rouge" },
  { hex: "#2563eb", nom: "le sablier bleu" },
  { hex: "#16a34a", nom: "le sablier vert" },
] as const;

function activitesDessins(acts: GsActivite[]): Record<string, CanvasFigure> {
  const choix: Record<string, CanvasFigure> = {};
  for (const a of acts) choix[ACTIVITES[a].nom] = { kind: "gs_temps", variante: "activite", activite: a };
  return choix;
}

/** `n` moments de durées toutes différentes ; `ecart` : l'écart minimal entre deux durées. */
function tirerActivites(n: number, ecart: number): GsActivite[] {
  for (let essai = 0; essai < 500; essai++) {
    const acts = melange(LISTE_ACTIVITES).slice(0, n);
    const d = acts.map((a) => ACTIVITES[a].duree).sort((x, y) => x - y);
    if (d.every((v, i) => i === 0 || v - d[i - 1] >= ecart)) return acts;
  }
  throw new Error("gs_temps_duree : aucun tirage");
}

function comparerActivites(n: number, ecart: number, intro: string): Q {
  const acts = tirerActivites(n, ecart);
  const long = Math.random() < 0.5;
  const tri = [...acts].sort((a, b) => ACTIVITES[a].duree - ACTIVITES[b].duree);
  const bonne = long ? tri[tri.length - 1] : tri[0];
  return auxDessins(
    `${intro}${long ? "Qu'est-ce qui dure le plus longtemps ?" : "Qu'est-ce qui dure le moins longtemps ?"}`,
    ACTIVITES[bonne].nom,
    activitesDessins(acts),
    `Du plus court au plus long : ${tri.map((a) => ACTIVITES[a].nom).join(", puis ")}. ${Maj(ACTIVITES[bonne].nom)}, c'est ${long ? "le plus long" : "le plus court"}.`,
  );
}

function duree(niv: Niveau): Q {
  if (niv === 1) {
    if (Math.random() < 0.5) return comparerActivites(2, 3, "");
    // Le sablier : quand tout le sable est en bas, c'est fini.
    const couleurs = melange([0, 1, 2]).slice(0, 2);
    const reste = [0, unParmi([0.5, 0.7, 0.9])];
    const choix: Record<string, CanvasFigure> = {};
    reste.forEach((r, i) => {
      choix[SABLIERS[couleurs[i]].nom] = { kind: "gs_temps", variante: "sablier", reste: r, couleur: SABLIERS[couleurs[i]].hex };
    });
    return auxDessins(
      "Quand tout le sable est tombé en bas, le temps est fini. Touche le sablier qui est fini.",
      SABLIERS[couleurs[0]].nom,
      choix,
      `Dans ${SABLIERS[couleurs[0]].nom}, il ne reste plus de sable en haut : tout est tombé, le temps est fini. Dans l'autre, le sable coule encore.`,
    );
  }
  if (niv === 2) {
    if (Math.random() < 0.5) return comparerActivites(3, 1, "");
    const couleurs = melange([0, 1, 2]);
    const restes = [0.15, 0.5, 0.85];
    const presque = Math.random() < 0.5;
    const choix: Record<string, CanvasFigure> = {};
    restes.forEach((r, i) => {
      choix[SABLIERS[couleurs[i]].nom] = { kind: "gs_temps", variante: "sablier", reste: r, couleur: SABLIERS[couleurs[i]].hex };
    });
    const bonne = SABLIERS[couleurs[presque ? 0 : 2]].nom;
    return auxDessins(
      presque ? "Touche le sablier qui a presque fini." : "Touche le sablier qu'on vient juste de retourner.",
      bonne,
      choix,
      presque
        ? `Dans ${bonne}, il ne reste presque plus de sable en haut : il a presque fini.`
        : `Dans ${bonne}, presque tout le sable est encore en haut : on vient de le retourner.`,
    );
  }
  // ★3 : deux sabliers retournés en même temps ; qui a mis le moins de temps ?
  if (Math.random() < 0.3) return comparerActivites(3, 1, "Réfléchis bien. ");
  const fille = unParmi(["Léa", "Jade", "Lina", "Aya"]);
  const garcon = unParmi(["Tom", "Adam", "Noé", "Malo"]);
  const r1 = unParmi([0.2, 0.3, 0.4]);
  const r2 = unParmi([0.7, 0.8]);
  const [rFille, rGarcon] = Math.random() < 0.5 ? [r1, r2] : [r2, r1];
  const moins = Math.random() < 0.5;
  const nomF = `le sablier de ${fille}`;
  const nomG = `le sablier de ${garcon}`;
  // Le moins de temps : il est tombé le moins de sable, il en reste le PLUS en haut.
  const filleGagne = moins ? rFille > rGarcon : rFille < rGarcon;
  const gagnant = filleGagne ? fille : garcon;
  return auxDessins(
    `${fille} et ${garcon} retournent leur sablier en même temps, puis font chacun un puzzle. Voici leurs sabliers au moment où chacun a fini. Qui a mis le ${moins ? "moins" : "plus"} de temps ? Touche son sablier.`,
    filleGagne ? nomF : nomG,
    {
      [nomF]: { kind: "gs_temps", variante: "sablier", reste: rFille, couleur: "#db2777" },
      [nomG]: { kind: "gs_temps", variante: "sablier", reste: rGarcon, couleur: "#2563eb" },
    },
    moins
      ? `Dans le sablier de ${gagnant}, il est tombé moins de sable : ${gagnant} a fini plus vite, ${gagnant} a mis le moins de temps.`
      : `Dans le sablier de ${gagnant}, il est tombé plus de sable : ${gagnant} a mis le plus de temps.`,
  );
}

// ─── Les gabarits ─────────────────────────────────────────────────────────────

const NOTION_DE: Record<string, string> = Object.fromEntries(microSkills.map((m) => [m.id, m.notionId]));

function gab(microId: string, difficulty: Niveau, hint: string, famille: (niv: Niveau) => Q): TutorBankItemV4 {
  return {
    kind: "template",
    id: `${microId}_${difficulty}`,
    niveau: "gs",
    matiere: "maths",
    notionId: NOTION_DE[microId] ?? "temps",
    microId,
    difficulty,
    theme: "neutral",
    hint,
    tags: ["gs", "temps", "canvas", "template"],
    generate: () => famille(difficulty),
  };
}

function troisEtoiles(microId: string, hints: [string, string, string], famille: (niv: Niveau) => Q): TutorBankItemV4[] {
  return [gab(microId, 1, hints[0], famille), gab(microId, 2, hints[1], famille), gab(microId, 3, hints[2], famille)];
}

export const tempsGsBank: TutorBankItemV4[] = [
  ...troisEtoiles(
    "gs_temps_ordre",
    ["Raconte l'histoire dans ta tête : qu'est-ce qui se passe en premier ?", "Qu'est-ce qui se passe entre le début et la fin ?", "Lis chaque bande de gauche à droite et raconte-la."],
    ordre,
  ),
  ...troisEtoiles(
    "gs_temps_jours",
    ["Regarde le train : demain est juste après, hier juste avant.", "Récite les jours dans l'ordre : lundi, mardi, mercredi…", "Avance (ou recule) d'un jour à la fois."],
    jours,
  ),
  ...troisEtoiles(
    "gs_temps_date",
    ["Chaque jour, le nombre avance de un.", "Regarde le jour, le nombre, puis le mois.", "Avance (ou recule) d'un jour à la fois."],
    date,
  ),
  ...troisEtoiles(
    "gs_temps_mois",
    ["Regarde le ciel, l'arbre et les habits.", "Regarde l'arbre, le ciel et les habits.", "Récite les mois ou les saisons dans l'ordre."],
    mois,
  ),
  ...troisEtoiles(
    "gs_temps_duree",
    [
      "Pense à ta journée. Un sablier est fini quand tout le sable est en bas.",
      "Pense à ta journée. Dans un sablier, regarde le sable qui reste en haut.",
      "Moins de sable tombé, c'est moins de temps.",
    ],
    duree,
  ),
];
