"use client";

import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import {
  getNotionOptions,
  getNotionMicroMap,
  getMicroLabelMap,
  getMicroLabelMathMap,
  getNotionLabelMathMap,
  getDomaineMap,
  getAnneesNotions,
  sansMarqueurAnnee,
  notionLabel,
  type Classe,
  type Matiere,
} from "@/lib/tutor-v4/catalog";
// ⭐ 07/09/2026 — LES FORMULES SE RENDENT DANS LA LISTE DU COACH.
// « Utiliser (a+b)^2 = a^2 + 2ab + b^2 » : du code source projeté à une classe.
// `TexteMath` est le composant des fiches, et il est l'IDENTITÉ sur un libellé
// sans `$` — les 4 200 autres libellés ne bougent donc pas d'un pixel.
// ⛔ IL NE SERT QU'À L'AFFICHAGE. La recherche, l'URL YouTube et l'`aria-label`
// continuent de lire `microLabels` (texte), pas `microLabelsMath` (source).
import TexteMath from "@/components/fiches/TexteMath";
import { displayParamForClasse } from "@/lib/tutor-v4/displayMode";
import { normaliser } from "@/lib/matrice/normaliser";
import { useEleve } from "@/context/EleveContext";
import Link from "next/link";
import SelecteurPays from "@/components/SelecteurPays";
import { BookOpen, Camera, ChevronRight, Loader2, Network, PencilLine, Play } from "lucide-react";
import { ficheExercicesHrefPourCoach } from "@/lib/fiches-exercices/registre";
import { estShortVideo } from "@/lib/videos/lienVideo";
import LienVideoModal from "@/components/LienVideoModal";
import { ficheClasseSource, ficheHrefPourCoach, libelleClasse } from "@/lib/fiches/registre";
import NOTIONS_AVEC_CARTE from "@/lib/cartes/notions-avec-carte.json";
import { useNotionsPliees } from "@/components/coach/useNotionsPliees";
import VisiteGuidee, { BoutonVisiteGuidee } from "@/components/coach/VisiteGuidee";import { track } from "@vercel/analytics";

/* ⭐ 13/09/2026 — LA COLONNE SE LIT DE LA TERMINALE AU CP (Frédéric : « plutôt
   que de démarrer sur CP et aller vers adulte, je préfère inversé »).
   La colonne mesure ~1 175 px et se coupe sous 1 065 px de fenêtre, donc sur
   presque tous les portables : ce qui tombait sous le bord, c'était le lycée
   et les adultes — là où est le public du site. Inversée, c'est le primaire
   qui passe sous le bord, où le coach de maths est le moins visité.
   ⚠️ « Adultes » reste EN DERNIER : c'est le seul bouton qui n'est pas une
   classe, et il ferait une drôle de première ligne.
   ⚠️ C'est le seul sélecteur du site dans ce sens : l'accueil et les autres
   lisent CP → Terminale. Incohérence assumée, parce que cette colonne est la
   seule qui se coupe — ne pas l'étendre ailleurs. Les paliers A1 → B2 restent
   dans l'ordre : quatre boutons ne se coupent jamais. */
const CLASSES: Classe[] = ["terminale-spe", "premiere-spe", "premiere", "seconde", "3e", "4e", "5e", "6e", "cm2", "cm1", "ce2", "ce1", "cp", "stmg", "adulte"];
/* ⛔ CETTE LISTE DÉCIDE DE CE QU'UN ÉLÈVE PEUT CLIQUER EN FRANÇAIS, et elle est
   INDÉPENDANTE de `loadQuestionBankV4` : la 2de répond parfaitement par
   `?classe=seconde` sans qu'aucune pastille ne la propose. Tester par l'URL ne
   prouve donc RIEN sur la visibilité (18/08/2026).

   ✅ LA 2de EST OUVERTE DEPUIS LE 18/08/2026, ET C'EST MESURÉ.
   `npx --yes tsx@4 scripts/verifier-demarrage.ts seconde francais complete`
   → **96 micros sur 96 ouvrent la ligne cliquée**, zéro repli silencieux.
   Le matin même, la même commande rendait 1 franche, 5 détournées et 90 qui
   levaient : la classe n'avait qu'UN item par micro, quand le mode complet en
   oppose deux. Les 96 seconds items ont été écrits dans la journée.
   ⚠️ Toujours mesurer AVEC LE MODE : en mode simple la classe rendait déjà
   96/96 alors qu'elle était injouable ici. Voir le commentaire en tête de
   `scripts/verifier-demarrage.ts`. */
const FRANCAIS_READY_CLASSES: Classe[] = ["seconde", "3e", "4e", "5e", "6e", "cm2", "cm1", "ce2", "ce1", "cp"];
/* ⭐ 10/09/2026 — L'ÉCONOMIE PASSE EN A1 → B2 (Frédéric : « brancher sur coach
   economie qui gère les niveaux A1 A2 B1 B2 »), le jour où sa chip entre sur
   l'accueil.

   ⛔ CE QUE LA LISTE D'AVANT CACHAIT, ET IL FAUT LE SAVOIR : elle disait
   ["eco-decouverte", "eco-college", "eco-lycee"] alors qu'UN SEUL paquet
   existait. « Découverte » et « Lycée » tombaient sur le `default:` du
   catalogue et servaient le contenu du collège — même liste de notions, même
   série d'exercices, sans un mot. Deux boutons sur trois mentaient.

   Les quatre paliers ont chacun leur paquet écrit : A1 l'argent qu'on
   manipule, A2 l'entreprise et le marché, B1 l'État et la protection sociale,
   B2 l'économie du pays. Voir lib/tutor-v4/knowledge/economie/<palier>/bo.ts.

   ⚠️ CES IDENTIFIANTS SONT PARTAGÉS avec l'anglais, l'espagnol et l'échelle
   maison de l'IA : les paquets sont indexés par (classe, MATIÈRE), jamais par
   la classe seule. `a1` en économie et `a1` en espagnol ne se croisent pas. */
const ECONOMIE_CLASSES: Classe[] = ["a1", "a2", "b1", "b2"];

/**
 * LES TROIS ANCIENS LIENS, RATTRAPÉS PLUTÔT QU'AVALÉS.
 *
 * ⚠️ Sans cette table, `?classe=eco-college` retomberait sur le repli de la
 * matière — A1 — c'est-à-dire sur l'argent de poche pour quelqu'un qui venait
 * lire « valeur ajoutée ». Le repli n'aurait rien cassé, et c'est bien le
 * problème : il aurait montré autre chose sans le dire.
 *
 * ⚠️ `eco-lycee` mène à B1 et non à B2 : c'est là que l'ancien « lycée »
 * envoyait de fait ses visiteurs (le paquet du collège, dont la fiscalité fait
 * maintenant partie du B1). On rattrape ce que la page MONTRAIT, pas ce que
 * son étiquette promettait.
 */
const ANCIENS_NIVEAUX_ECONOMIE: Record<string, Classe> = {
  "eco-decouverte": "a1",
  "eco-college": "a2",
  "eco-lycee": "b1",
};
const ESPAGNOL_CLASSES: Classe[] = ["a1", "a2", "b1", "b2"];
/* Le coach IA est adossé au référentiel Pix depuis le 16/08/2026 : deux
   portes, collège (paliers novice + indépendant) et lycée (avancé + expert).
   L'échelle maison A1→C1 n'est plus proposée — son contenu reste en place le
   temps d'être reversé, et `normalizeClasse` renvoie proprement un ancien lien
   `?classe=a1` vers la première classe de la liste plutôt que de casser. */
const IA_CLASSES: Classe[] = ["pix-college", "pix-lycee"];

/* ⭐ 15/12/2026 — LA GRANDE SECTION, en maths seulement (pilote « Les quantités
   jusqu'à 10 », manim/PLAN-grande-section.md). Frédéric : « dans coach il manque
   je crois GS ». Placée sous le CP, comme le veut l'ordre de `CLASSES`. */
const MATHS_CLASSES: Classe[] = CLASSES.flatMap((c) => (c === "cp" ? ["cp", "gs", "ms", "ps"] : [c]));

function getClassesForMatiere(matiere: Matiere): Classe[] {
  if (matiere === "maths") return MATHS_CLASSES;
  if (matiere === "francais") return FRANCAIS_READY_CLASSES;
  if (matiere === "economie") return ECONOMIE_CLASSES;
  if (matiere === "espagnol") return ESPAGNOL_CLASSES;
  if (matiere === "ia") return IA_CLASSES;
  return CLASSES;
}

/**
 * Les classes rangées par cycle, et au lycée par VOIE.
 *
 * À quinze boutons, une colonne plate ne se lit plus : un élève de STMG
 * cherchait sa classe au milieu des CP. Les groupes portent un intitulé
 * minuscule qui sert de repère, pas de titre.
 *
 * ⚠️ Une classe absente d'un groupe DISPARAÎT du sélecteur. Le dernier groupe
 * ramasse donc tout ce qui n'a pas été rangé : ajouter une classe à `CLASSES`
 * sans la ranger ici la laisse visible, à la fin, plutôt que de l'effacer en
 * silence — c'est le même genre de repli muet que le `default:` du catalogue.
 */
const GROUPES: { titre: string; classes: Classe[] }[] = [
  // Du plus haut au plus bas, voir la note de `CLASSES` ; les adultes ferment.
  { titre: "Lycée général", classes: ["terminale-spe", "premiere-spe", "premiere", "seconde"] },
  { titre: "Voie techno.", classes: ["stmg"] },
  { titre: "Collège", classes: ["3e", "4e", "5e", "6e"] },
  { titre: "Primaire", classes: ["cm2", "cm1", "ce2", "ce1", "cp"] },
  { titre: "Maternelle", classes: ["gs", "ms", "ps"] },
  { titre: "Adultes", classes: ["adulte"] },
];

function getGroupesForMatiere(matiere: Matiere): { titre: string | null; classes: Classe[] }[] {
  const disponibles = getClassesForMatiere(matiere);
  if (matiere !== "maths") return [{ titre: null, classes: disponibles }];

  const groupes = GROUPES.map((g) => ({
    titre: g.titre,
    classes: g.classes.filter((c) => disponibles.includes(c)),
  })).filter((g) => g.classes.length > 0);

  const rangees = new Set(GROUPES.flatMap((g) => g.classes));
  const orphelines = disponibles.filter((c) => !rangees.has(c));
  if (orphelines.length > 0) groupes.push({ titre: "Autres", classes: orphelines });

  return groupes;
}

function normalizeClasse(
  value: string | null,
  classes: Classe[],
  fallback: Classe,
  matiere?: Matiere,
): Classe {
  if (classes.includes(value as Classe)) return value as Classe;
  // ⚠️ La traduction des anciens paliers ne vaut QUE pour l'économie : `a1`…`b2`
  // servent aussi l'anglais, l'espagnol et l'IA, et un lien d'économie égaré
  // sur une autre matière ne doit pas y déplacer le niveau par accident.
  if (matiere === "economie" && value && ANCIENS_NIVEAUX_ECONOMIE[value]) {
    return ANCIENS_NIVEAUX_ECONOMIE[value];
  }
  return fallback;
}

/**
 * DEUX ANNÉES DANS UNE SEULE CLASSE (18/08/2026).
 *
 * La STMG du coach est le cycle terminal entier : première ET terminale. Cliquer
 * dessus ouvrait donc 86 notions mélangées (57 de première, 29 de terminale) —
 * un élève de première
 * tombait sur le logarithme, un élève de terminale cherchait ses arbres de
 * probabilités entre deux automatismes. Deux classes séparées auraient coupé au
 * milieu des suites (elles commencent en première et se terminent en terminale) :
 * on garde une classe, on filtre la liste.
 *
 * « Les deux » reste offert, et il n'est pas décoratif : en terminale on
 * retravaille tout le programme de première. La pastille « Tle » montre ce qui
 * est NOUVEAU en terminale, pas tout ce qu'on y fait — d'où la phrase sous les
 * pastilles, qui le dit à l'élève au lieu de le lui laisser deviner.
 */
type AnneeFiltre = "premiere" | "terminale" | "cycle";

const ANNEE_CHIPS: { id: AnneeFiltre; label: string }[] = [
  { id: "premiere", label: "1re STMG" },
  { id: "terminale", label: "Tle STMG" },
  { id: "cycle", label: "Les deux" },
];

function normalizeAnnee(value: string | null): AnneeFiltre {
  return value === "terminale" || value === "cycle" || value === "premiere"
    ? value
    : "premiere";
}

// Les cases des boutons d'une notion (21/09/2026) : largeur FIXE, pour que
// GO, Fiche, Exercices et Vidéo tombent en colonnes d'une notion à l'autre.
// Une case vide garde la place d'un bouton absent. Seule « Fiche · 4e » peut
// élargir la sienne (d'où `min-w`). ⚠️ Largeurs mesurées : 280 px pour les
// quatre avec leurs écarts, et une carte n'offre que 288 px sur un écran de
// 360 — au-delà, « Vidéo » passait seule à la ligne.
const CASE = "inline-flex h-7 shrink-0 items-center justify-center gap-1 text-xs";
const CASE_GO = `${CASE} w-12`;
const CASE_FICHE = `${CASE} min-w-16`;
const CASE_EXERCICES = `${CASE} w-23`;
const CASE_VIDEO = `${CASE} w-16`;
// ⭐ 27/10/2026 — « à côté de cours, exercices, vidéos : CM, comme carte mentale ».
const CARTES_MENTALES = new Set<string>(NOTIONS_AVEC_CARTE as string[]);
const CASE_CM = `${CASE} w-11`;
const BOUTON_SECONDAIRE =
  "rounded-full border border-slate-200 bg-white px-1.5 font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50";

function getMatiereTitle(matiere: string, classe: Classe) {
  const classeLabel: Record<Classe, string> = {
    gs: "GS",
    ps: "PS",
    ms: "MS",
    cp: "CP",
    ce1: "CE1",
    ce2: "CE2",
    cm1: "CM1",
    cm2: "CM2",
    "6e": "6e",
    "5e": "5e",
    "4e": "4e",
    "3e": "3e",
    seconde: "Seconde",
    premiere: "Première",
    "premiere-spe": "Première spé",
    "terminale-spe": "Term Spe",
    stmg: "STMG",
    adulte: "Calculs du quotidien",
    a1: "A1",
    a2: "A2",
    b1: "B1",
    b2: "B2",
    c1: "C1",
    "pix-college": "Collège",
    "pix-lycee": "Lycée",
  };
  const matiereLabel: Record<string, string> = {
    maths: "Maths",
    francais: "Français",
    economie: "Économie",
    espagnol: "Espagnol",
    "english-maths": "English",
    ia: "IA",
  };
  return `${matiereLabel[matiere] ?? matiere} ${classeLabel[classe] ?? classe}`;
}

function getClasseNavLabel(classe: Classe) {
  const labels: Partial<Record<Classe, string>> = {
    gs: "GS",
    ps: "PS",
    ms: "MS",
    cp: "CP",
    ce1: "CE1",
    ce2: "CE2",
    cm1: "CM1",
    cm2: "CM2",
    seconde: "2nd",
    premiere: "1re",
    "premiere-spe": "1re spé",
    "terminale-spe": "Term spec",
    stmg: "STMG",
    adulte: "Adulte",
    "pix-college": "Collège",
    "pix-lycee": "Lycée",
    /* ⭐ LES PALIERS EN CAPITALES (10/09/2026, Frédéric : « corrige »).
       Cette table est un `Partial<Record<…>>`, et ce qui n'y figure pas
       s'affiche TEL QUEL — c'est-à-dire l'identifiant brut. Les cinq paliers du
       cadre européen n'avaient pas d'entrée : la colonne de gauche montrait
       donc « a1 », « b2 » en minuscules, alors qu'un niveau du CECRL s'écrit en
       capitales partout ailleurs sur le site (le titre « Espagnol A1 » juste à
       côté, le menu, les pastilles de la recherche suggérée).
       ⚠️ Le trou datait de l'anglais et de l'espagnol, pas de l'économie : les
       quatre matières en A1 → B2 le portaient depuis le début, et les quatre
       sont réparées d'un coup. */
    a1: "A1",
    a2: "A2",
    b1: "B1",
    b2: "B2",
    c1: "C1",
    /* ⛔ TROIS LIBELLÉS D'ÉCONOMIE VIVAIENT ICI AVEC LEURS ACCENTS CASSÉS —
       « D?couverte », « Coll?ge », « Lyc?e » — et ils s'affichaient tels quels
       dans la colonne de gauche du coach. Ils sont partis avec les paliers
       qu'ils nommaient (10/09/2026) ; les quatre nouveaux (A1…B2) n'ont pas
       d'accent, et n'ont donc pas besoin d'entrée ici. */
  };

  return labels[classe] ?? classe;
}

// Pastilles resserrées : à h-14, les quinze classes de maths débordaient de
// l'écran, et le bas de la colonne (le lycée) devenait inaccessible. Voir le
// commentaire de l'`<aside>` : la taille soulage, le défilement corrige.
function getClasseButtonSize(classe: Classe) {
  if (["seconde", "premiere", "premiere-spe", "terminale-spe", "stmg", "adulte", "pix-college", "pix-lycee"].includes(classe)) {
    return "h-12 min-w-16 px-2 rounded-full text-sm leading-tight";
  }

  return "h-12 w-12 rounded-full text-base";
}

function getMatiereColor(matiere: string) {
  switch (matiere) {
    case "maths":    return "text-orange-500";
    case "francais": return "text-sky-600";
    case "economie": return "text-amber-600";
    case "espagnol": return "text-red-600";
    case "english-maths": return "text-sky-600";
    case "ia": return "text-cyan-700";
    default:         return "text-slate-700";
  }
}

function getClasseBadgeColor(item: Classe, active: boolean) {
  if (!active) {
    return "border-slate-200 bg-white text-orange-500 hover:bg-orange-50";
  }
  if (["ps", "ms", "gs", "cp", "ce1", "ce2", "cm1", "cm2", "6e"].includes(item))
    return "border-lime-500 bg-lime-500 text-white";
  if (["5e", "4e", "3e", "seconde", "premiere", "premiere-spe", "terminale-spe"].includes(item))
    return "border-sky-500 bg-sky-500 text-white";
  if (item === "adulte") return "border-violet-500 bg-violet-500 text-white";
  // A1 → C1 : la même échelle de couleurs pour l'anglais, l'espagnol, l'IA et
  // — depuis le 10/09/2026 — l'économie. Un palier a la même couleur partout,
  // c'est ce qui fait qu'on le reconnaît en changeant de matière.
  if (item === "a1") return "border-green-500 bg-green-500 text-white";
  if (item === "a2") return "border-sky-500 bg-sky-500 text-white";
  if (item === "b1") return "border-indigo-500 bg-indigo-500 text-white";
  if (item === "b2") return "border-violet-500 bg-violet-500 text-white";
  if (item === "c1") return "border-cyan-600 bg-cyan-600 text-white";
  return "border-violet-500 bg-violet-500 text-white";
}

function getMicroButtonStyle(microId: string) {
  if (microId.includes("defis")) return "text-orange-700 hover:bg-orange-50";
  return "text-green-800 hover:bg-green-50";
}

function getDomaineAccent(domaineId: string) {
  // Espagnol A1
  if (domaineId === "ESP_A1_DIGITS")    return { title: "text-red-700",    pill: "bg-red-100 text-red-800"    };
  if (domaineId === "ESP_A1_NUMBERS")   return { title: "text-orange-700", pill: "bg-orange-100 text-orange-800" };
  if (domaineId === "ESP_A1_OPERATIONS")return { title: "text-amber-700",  pill: "bg-amber-100 text-amber-800"  };
  if (domaineId === "ESP_A1_SHAPES")    return { title: "text-sky-700",    pill: "bg-sky-100 text-sky-800"    };
  if (domaineId === "ESP_A1_COLORS")    return { title: "text-violet-700", pill: "bg-violet-100 text-violet-800"};
  if (domaineId === "ESP_A1_FAMILY")    return { title: "text-pink-700",   pill: "bg-pink-100 text-pink-800"  };
  if (domaineId === "ESP_A1_SCHOOL")    return { title: "text-emerald-700",pill: "bg-emerald-100 text-emerald-800"};
  if (domaineId === "ESP_A1_BODY")      return { title: "text-teal-700",   pill: "bg-teal-100 text-teal-800"  };
  if (domaineId === "ESP_A1_FOOD")      return { title: "text-lime-700",   pill: "bg-lime-100 text-lime-800"  };
  if (domaineId === "ESP_A1_ANIMALS")   return { title: "text-green-700",  pill: "bg-green-100 text-green-800"};
  if (domaineId === "ESP_A1_CLOTHES")   return { title: "text-indigo-700", pill: "bg-indigo-100 text-indigo-800"};
  if (domaineId === "ESP_A1_HOUSE")     return { title: "text-cyan-700",   pill: "bg-cyan-100 text-cyan-800"  };
  if (domaineId === "ESP_A1_DAYS")      return { title: "text-blue-700",   pill: "bg-blue-100 text-blue-800"  };
  if (domaineId === "ESP_A1_GREETINGS") return { title: "text-rose-700",   pill: "bg-rose-100 text-rose-800"  };
  // Espagnol A2/B1/B2
  if (domaineId.startsWith("ESP_A2_") || domaineId.startsWith("ESP_B1_") || domaineId.startsWith("ESP_B2_"))
    return { title: "text-red-700", pill: "bg-red-100 text-red-800" };
  // IA
  if (domaineId.startsWith("IA_")) return { title: "text-cyan-800", pill: "bg-cyan-100 text-cyan-800" };
  // Économie — A1 → B2 depuis le 10/09/2026.
  // ⚠️ UNE COULEUR PAR THÈME, PAS PAR PALIER : l'argent est bleu en A1 comme
  // les prix le sont en B2, l'entreprise ambrée en A2 comme en B1. C'est ce
  // qui fait voir qu'on retrouve le même sujet un cran plus haut.
  if (domaineId === "ECO_A1_ARGENT")     return { title: "text-blue-700",    pill: "bg-blue-100 text-blue-800"     };
  if (domaineId === "ECO_A1_BUDGET")     return { title: "text-violet-700",  pill: "bg-violet-100 text-violet-800" };
  if (domaineId === "ECO_A1_CONSOMMER")  return { title: "text-emerald-700", pill: "bg-emerald-100 text-emerald-800"};
  if (domaineId === "ECO_A2_ENTREPRISE") return { title: "text-amber-700",   pill: "bg-amber-100 text-amber-800"   };
  if (domaineId === "ECO_A2_MARCHE")     return { title: "text-emerald-700", pill: "bg-emerald-100 text-emerald-800"};
  if (domaineId === "ECO_A2_TRAVAIL")    return { title: "text-sky-700",     pill: "bg-sky-100 text-sky-800"       };
  if (domaineId === "ECO_B1_FISCALITE")  return { title: "text-rose-700",    pill: "bg-rose-100 text-rose-800"     };
  if (domaineId === "ECO_B1_PROTECTION") return { title: "text-teal-700",    pill: "bg-teal-100 text-teal-800"     };
  if (domaineId === "ECO_B1_ENTREPRISE") return { title: "text-amber-700",   pill: "bg-amber-100 text-amber-800"   };
  if (domaineId === "ECO_B2_CROISSANCE") return { title: "text-indigo-700",  pill: "bg-indigo-100 text-indigo-800" };
  if (domaineId === "ECO_B2_PRIX")       return { title: "text-blue-700",    pill: "bg-blue-100 text-blue-800"     };
  if (domaineId === "ECO_B2_POLITIQUES") return { title: "text-orange-700",  pill: "bg-orange-100 text-orange-800" };
  // Maths
  if (domaineId.includes("N") || domaineId.includes("P"))
    return { title: "text-green-700", pill: "bg-green-100 text-green-800" };
  if (domaineId.includes("G"))
    return { title: "text-sky-700", pill: "bg-sky-100 text-sky-800" };
  if (domaineId.includes("M"))
    return { title: "text-orange-600", pill: "bg-orange-100 text-orange-700" };
  if (domaineId.includes("D"))
    return { title: "text-violet-700", pill: "bg-violet-100 text-violet-800" };
  return { title: "text-slate-700", pill: "bg-slate-100 text-slate-800" };
}

export default function CoachIA() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const matiere = ((params?.matiere as string) ?? "maths") as Matiere;

  const defaultClasse: Classe =
    matiere === "francais" ? "cp" :
    // ⚠️ A1 et non A2 : l'économie s'ouvre sur le palier de l'argent qu'on
    // manipule, celui que tout le monde peut lire. Les trois autres se
    // choisissent, celui-ci s'offre.
    matiere === "economie" ? "a1" :
    matiere === "espagnol" ? "a1" :
    matiere === "english-maths" ? "a1" :
    matiere === "ia" ? "a1" :
    "6e";
  const classes = useMemo(() => getClassesForMatiere(matiere), [matiere]);
  const groupes = useMemo(() => getGroupesForMatiere(matiere), [matiere]);

  // LA CLASSE DE L'ÉLÈVE CONNECTÉ SERT DE DÉFAUT (12/08/2026).
  //
  // Le coach ne lisait que `?classe=`. Or les liens du tableau de bord et du
  // header pointent vers `/coach-ia/maths` tout court : un élève de 5e
  // atterrissait donc sur le repli — la 6e en maths, le CP en français — et
  // devait re-choisir sa classe à chaque visite. Corriger les liens un par un
  // n'aurait rien réglé : le prochain lien oublié rouvrait le trou.
  //
  // ORDRE DE PRIORITÉ. L'URL gagne toujours : un prof qui ouvre `?classe=3e`
  // veut voir la 3e, même connecté. Vient ensuite la classe de l'élève
  // connecté, puis le repli de la matière. `normalizeClasse` écarte au passage
  // ce qui n'existe pas pour cette matière — un élève de 5e sur le coach
  // d'anglais retombe sur `a1`, les niveaux y étant CECRL.
  const { eleve } = useEleve();
  const classeEleve = eleve?.classe ?? null;

  const [classe, setClasse] = useState<Classe>(() =>
    normalizeClasse(
      searchParams.get("classe") ?? classeEleve,
      classes,
      defaultClasse,
      matiere
    )
  );

  useEffect(() => {
    setClasse(
      normalizeClasse(
        searchParams.get("classe") ?? classeEleve,
        classes,
        defaultClasse,
        matiere
      )
    );
  }, [searchParams, classes, defaultClasse, classeEleve, matiere]);

  // Téléphone : la liste des classes repliée quand la classe est déjà connue
  // (`?classe=` ou élève connecté). `null` = pas encore touché par l'élève.
  const [classesOuvertes, setClassesOuvertes] = useState<boolean | null>(null);
  const classeDejaConnue = Boolean(searchParams.get("classe") || classeEleve);
  const listeClassesOuverte = classesOuvertes ?? !classeDejaConnue;

  /* ⭐ 26/11/2026 — Frédéric : « s'il est envoyé directement par la page
     d'accueil, la barre latérale coach doit disparaître comme sur le
     téléphone ». L'accueil pose `?from=accueil` sur ses liens de classe
     (convention déjà mesurée dans `pages_vues`). Sur ordinateur, la colonne
     des quinze classes est alors cachée et la ligne « Ta classe : 4e ·
     Changer » du téléphone s'affiche aussi : « Changer » rouvre la colonne.
     ⛔ Les autres entrées (menu, prof, liens directs) gardent la colonne. */
  const depuisAccueil = searchParams.get("from") === "accueil" && classeDejaConnue;
  const barreCachee = depuisAccueil && !listeClassesOuverte;

  const notionOptions = getNotionOptions(classe, matiere);
  const notionMicroMap = getNotionMicroMap(classe, matiere);
  const microLabels = getMicroLabelMap(classe, matiere);
  // La MÊME donnée, sous ses deux formes : `microLabels` est le texte (recherche,
  // URL, `aria-label`), `microLabelsMath` la source à confier à KaTeX.
  const microLabelsMath = getMicroLabelMathMap(classe, matiere);
  const notionLabelsMath = getNotionLabelMathMap(classe, matiere);

  // Année choisie à l'intérieur de la classe (STMG seulement, cf. AnneeFiltre).
  // `anneesNotions` vaut `null` partout ailleurs : une classe = une année, et
  // les pastilles n'apparaissent pas.
  const anneesNotions = useMemo(() => getAnneesNotions(classe, matiere), [classe, matiere]);
  const [annee, setAnnee] = useState<AnneeFiltre>(() => normalizeAnnee(searchParams.get("annee")));
  useEffect(() => {
    setAnnee(normalizeAnnee(searchParams.get("annee")));
  }, [searchParams]);

  // Une notion que la carte des années ne connaît pas reste VISIBLE dans les
  // deux : mieux vaut la montrer deux fois que l'escamoter en silence.
  const gardeNotion = useCallback(
    (notionId: string) => {
      if (!anneesNotions || annee === "cycle") return true;
      const a = anneesNotions[notionId];
      return a === undefined || a === annee;
    },
    [anneesNotions, annee]
  );

  // Quand l'élève a lui-même choisi son année, le « (Tle) » collé à chaque
  // libellé n'apprend plus rien : la pastille active le dit déjà.
  const libelleNotion = useCallback(
    (notionId: string) => {
      const brut = notionLabel(notionId, classe, matiere);
      return anneesNotions && annee !== "cycle" ? sansMarqueurAnnee(brut) : brut;
    },
    [anneesNotions, annee, classe, matiere]
  );

  // Le même libellé de notion, formules comprises — pour le titre affiché.
  // La recherche continue de passer par `libelleNotion`, en texte.
  const libelleNotionMath = useCallback(
    (notionId: string) => {
      const brut = notionLabelsMath[notionId] ?? notionId;
      return anneesNotions && annee !== "cycle" ? sansMarqueurAnnee(brut) : brut;
    },
    [anneesNotions, annee, notionLabelsMath]
  );

  const comptesAnnee = useMemo(() => {
    if (!anneesNotions) return null;
    let premiere = 0;
    let terminale = 0;
    for (const notionId of notionOptions) {
      if ((notionMicroMap[notionId]?.length ?? 0) === 0) continue;
      if (anneesNotions[notionId] === "terminale") terminale += 1;
      else premiere += 1;
    }
    return { premiere, terminale, cycle: premiere + terminale };
  }, [anneesNotions, notionOptions, notionMicroMap]);

  // Vidéos attachées aux notions (table notion_ressources, gérée depuis
  // /admin/ressources). Clé = notionId du coach → aucune correspondance.
  const [videosParNotion, setVideosParNotion] = useState<
    Record<string, { url: string; titre: string | null; short?: boolean }[]>
  >({});
  // Vidéos attachées à une MICRO-COMPÉTENCE précise (clé = microId) : un petit
  // lien YouTube « pile sur la compétence », en plus de la vidéo de notion.
  const [videosParMicro, setVideosParMicro] = useState<
    Record<string, { url: string; titre: string | null; short?: boolean }[]>
  >({});
  useEffect(() => {
    let annule = false;
    fetch(`/api/notion-videos?matiere=${matiere}&classe=${classe}`)
      .then((r) => r.json())
      .then((d) => {
        if (!annule && d?.ok) {
          setVideosParNotion(d.videos ?? {});
          setVideosParMicro(d.videosMicro ?? {});
        }
      })
      .catch(() => {
        /* pas de vidéos : aucun badge */
      });
    return () => {
      annule = true;
    };
  }, [matiere, classe]);

  // HAUTEUR DE L'EN-TÊTE COLLANT (16/08/2026).
  //
  // La colonne des classes était `sticky top-0 h-screen` : elle réservait donc
  // TOUT l'écran, alors que l'en-tête du site — collant lui aussi, z-50 — lui
  // en mange le haut. Ses derniers ~60 px tombaient sous le bord de la fenêtre,
  // et avec eux les dernières classes. Sur un portable, un élève de terminale
  // voyait « LYCÉE GÉNÉRAL » coupé au ras du bord sans aucun moyen d'y
  // descendre. On mesure l'en-tête au lieu de coder sa hauteur en dur : elle
  // change avec la largeur de la fenêtre (le menu se replie), et un nombre figé
  // aurait re-cassé au premier remaniement du header.
  const [hauteurHeader, setHauteurHeader] = useState(0);
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const mesurer = () => setHauteurHeader(Math.round(header.getBoundingClientRect().height));
    mesurer();
    const ro = new ResizeObserver(mesurer);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  const domaines = useMemo(() => getDomaineMap(classe, matiere), [classe, matiere]);

  /* Ouvert DEPUIS l'évaluation blanche : `?notion=2.3` pré-remplit la
     recherche, donc la liste s'ouvre sur cette compétence.
     On passe par la recherche existante plutôt que d'ajouter un filtre : c'est
     le même comportement que l'élève obtiendrait en tapant, il voit le champ
     rempli, et il peut l'effacer pour revenir à tout. Un filtre invisible
     l'aurait laissé devant une liste tronquée sans lui dire pourquoi. */
  const [search, setSearch] = useState(searchParams.get("notion") ?? "");

  // Les deux compteurs comptent CE QUI EST AFFICHÉ : sur « 1re STMG », annoncer
  // les 86 notions du cycle démentirait la liste juste en dessous.
  const notionsVisibles = notionOptions.filter(gardeNotion);
  const totalNotions = notionsVisibles.length;
  const totalMicros = notionsVisibles.reduce((sum, notionId) => {
    return sum + (notionMicroMap[notionId]?.length ?? 0);
  }, 0);

  // ⛔ LA RECHERCHE DOIT IGNORER LES ACCENTS (07/09/2026). Elle comparait en
  // `toLowerCase()` seul. Tant que les libellés de seconde étaient écrits sans
  // accents, taper « développer » ne rendait RIEN ; une fois les accents posés,
  // c'est « developper » qui n'aurait plus rien rendu. Un élève tape les deux.
  // `normaliser` est déjà le passage obligé de la matrice d'entrée, pour cette
  // raison précise — deux normalisations finissent toujours par diverger.
  const searchLower = normaliser(search);

  /* ⭐ 13/09/2026 — LE MODE SIMPLE : LES NOTIONS SEULES, LES MICROS SUR
     DEMANDE. Frédéric : « ils se perdent avec toutes ses micros ». Sur Maths
     4e, 33 notions et 210 séries s'ouvraient d'un coup. Chaque notion porte
     maintenant un chevron ; « Tout déplier » rend l'ancien écran, et ce choix
     est retenu (voir components/coach/useNotionsPliees.ts). */
  const notionsAvecMicrosIds = notionsVisibles.filter(
    (notionId) => (notionMicroMap[notionId]?.length ?? 0) > 0
  );
  const { estDepliee, basculer, toutDeplier, toutReplier } =
    useNotionsPliees(notionsAvecMicrosIds);
  const tousDeplies =
    notionsAvecMicrosIds.length > 0 && notionsAvecMicrosIds.every(estDepliee);

  /* ⭐ 30/10/2026 — LES MICROS DU CONTRÔLE SE COCHENT ICI. Frédéric : « au
     contrôle j'ai fait 3 notions sur 8 dans fractions 6e », puis « la
     sélection doit se faire dans le coach, qui l'envoie au tutor complet et
     simple ». Une case par micro (notion dépliée) ; GO part alors avec
     `?micros=`, et le tutor ne sert plus que celles-là — ses cases, en mode
     complet, arrivent cochées pareil. */
  const [microsCochees, setMicrosCochees] = useState<Record<string, string[]>>({});

  function basculerMicroCochee(notionId: string, microId: string) {
    setMicrosCochees((prev) => {
      const avant = prev[notionId] ?? [];
      const ordre = notionMicroMap[notionId] ?? [];
      const apres = avant.includes(microId)
        ? avant.filter((id) => id !== microId)
        : ordre.filter((id) => id === microId || avant.includes(id));
      return { ...prev, [notionId]: apres };
    });
  }

  /* ⭐ 26/11/2026 — LE CLIC SUR GO SE VOIT TOUT DE SUITE (Frédéric : « on
     améliore l'expérience utilisateur »). Entre le clic et l'écran du tutor,
     la page restait figée plusieurs secondes : rien ne disait à l'élève que
     ça partait, et il recliquait. `useTransition` garde la trace du départ :
     le GO (ou la ligne) cliqué tourne jusqu'à l'arrivée. Le tutor est aussi
     préchargé dès l'ouverture du coach, pour que son code soit déjà là. */
  const [enRoute, partir] = useTransition();
  const [cible, setCible] = useState<string | null>(null);
  useEffect(() => {
    router.prefetch("/coach/serie");
  }, [router]);

  function handleClick(notionId: string, microId: string) {
    setCible(`${notionId}|${microId}`);
    const cochees = microsCochees[notionId] ?? [];
    // Une micro hors de la sélection ouverte à la main : la sélection ne suit pas.
    const avecSelection = cochees.length > 0 && cochees.includes(microId);
    const micros = avecSelection
      ? `&micros=${encodeURIComponent(cochees.join(","))}`
      : "";
    partir(() => router.push(
      `/coach/serie?classe=${encodeURIComponent(classe)}&matiere=${encodeURIComponent(matiere)}&notion=${encodeURIComponent(notionId)}&microId=${encodeURIComponent(microId)}${micros}&${displayParamForClasse(classe)}${depuisAccueil ? "&from=accueil" : ""}`
    ));
  }

  // ⭐ LA CLASSE CHOISIE S'ÉCRIT DANS L'ADRESSE (18/08/2026).
  //
  // Les pastilles ne faisaient que `setClasse` : la classe ne vivait que dans
  // la mémoire de la page. Elle était donc perdue à chaque rechargement, à
  // chaque retour du navigateur, et à chaque retour depuis le tutor — le coach
  // repartait de son repli (6e en maths, CP en français). Le tutor renvoie
  // maintenant `?classe=`, mais il ne peut le faire que si la classe a été
  // écrite quelque part : c'est ici.
  //
  // `replace` et non `push` : choisir une classe n'est pas une étape de
  // navigation, et sinon le bouton « retour » du navigateur devrait remonter
  // une à une toutes les pastilles essayées. On repart des paramètres existants
  // pour ne pas effacer `annee` (le filtre STMG) ni les UTM d'une campagne.
  function choisirClasse(item: Classe) {
    /* ⭐ 13/09/2026 — LE PREMIER ÉVÉNEMENT DU COACH. Rien ne disait quelles
       classes sont cliquées ici, et Vercel n'affiche pas `?classe=` : sans ça,
       l'inversion de la colonne (voir `CLASSES`) ne se vérifie jamais. Une
       semaine de `coach_classe` dit où va le doigt. `depuis` est la classe
       quittée, pour voir aussi les allers-retours. */
    track("coach_classe", { matiere, classe: item, depuis: classe });
    setClasse(item);
    setClassesOuvertes(false);
    const params = new URLSearchParams(searchParams.toString());
    params.set("classe", item);
    router.replace(`/coach-ia/${matiere}?${params.toString()}`, {
      scroll: false,
    });
    /* 28/09/2026 — Frédéric : « quand on sélectionne la classe, assure-toi que
       l'écran revienne en haut ». La page restait au niveau de défilement de
       la classe précédente, souvent au milieu d'une liste qui n'est plus la
       même. On remonte nous-mêmes (le `scroll: false` ci-dessus reste : c'est
       Next qui ne doit pas sauter, pas nous) ; en instantané, un défilement
       fluide pendant que la liste change de hauteur s'arrête en chemin. */
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }

  return (
    <main className="min-h-screen bg-[#f5f8ef] text-slate-800">
      <div className="flex min-h-screen">
        {/* Sidebar classes */}
        {/* LA COLONNE DOIT POUVOIR DÉFILER (16/08/2026).
            En maths elle empile désormais quinze classes et cinq intitulés de
            groupe : ~1175 px, contre 720 px sur l'écran d'un portable. Comme
            elle est `sticky h-screen`, tout ce qui dépassait — le lycée, la
            voie techno, les adultes — était HORS D'ATTEINTE : la roulette
            faisait défiler la page (qui, elle, ne bouge pas la barre), et rien
            ne permettait de descendre. `overflow-y-auto` lui rend son propre
            ascenseur ; `overscroll-contain` évite d'emporter la page quand on
            arrive en bout de course ; `shrink-0` empêche les pastilles de
            s'écraser au lieu de créer le débordement. Pastilles et espacements
            resserrés au passage, pour que la plupart des écrans n'aient plus
            du tout à défiler.

            ET IL FAUT QUE ÇA SE VOIE. La colonne déborde en dessous de ~1065 px
            de fenêtre, c'est-à-dire sur presque tous les portables : un
            ascenseur qui n'apparaît qu'au survol (le réglage par défaut de
            Windows et de macOS) laisse croire qu'il n'y a rien de plus bas —
            exactement le malentendu qu'on vient de corriger. `scrollbar-color`
            force un ascenseur permanent, `scrollbar-width:thin` le garde
            discret : on VOIT qu'il reste des classes plus bas. */}
        <aside
          className={[
            "sticky hidden w-28 shrink-0 overflow-y-auto overscroll-contain border-r border-slate-200 bg-white [scrollbar-color:theme(colors.slate.300)_transparent] [scrollbar-width:thin]",
            barreCachee ? "" : "md:flex md:flex-col md:items-center md:gap-2 md:py-4",
          ].join(" ")}
          style={{
            top: hauteurHeader,
            height: `calc(100dvh - ${hauteurHeader}px)`,
          }}
        >
          {/* ⛔ 10/09/2026 — LA PASTILLE « IA » EST PARTIE (Frédéric).
              Elle avait la forme et la taille des classes juste en dessous,
              sans en être une : la seule pastille de la colonne sur laquelle
              cliquer ne faisait rien. Elle coûtait en plus un cran de hauteur
              à une colonne qui déborde déjà sous ~1065 px (voir la note de
              l'`<aside>`), donc la retirer rend une classe visible en bas. */}
          {groupes.map((groupe) => (
            <div key={groupe.titre ?? "tous"} className="flex shrink-0 flex-col items-center gap-1.5">
              {groupe.titre && (
                <span className="text-[10px] font-black uppercase tracking-wide text-slate-400">
                  {groupe.titre}
                </span>
              )}
              {groupe.classes.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => choisirClasse(item)}
                  className={[
                    "flex shrink-0 items-center justify-center border text-center font-bold transition",
                    getClasseButtonSize(item),
                    getClasseBadgeColor(item, classe === item),
                  ].join(" ")}
                >
                  {getClasseNavLabel(item)}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <section className="w-full px-4 py-5 sm:px-6 lg:px-8">
          <header className="mb-6 border-b border-slate-200 pb-5">
            {/* ⭐ 21/09/2026 — LE TITRE REPASSE DEVANT LA BARRE. Frédéric :
                « Maths Seconde, puis barre de recherche, puis les notions ».
                Le titre dit où l'on est ; la barre filtre la liste à la frappe,
                elle se pose donc juste au-dessus de ce qu'elle filtre. Sur
                téléphone, les pastilles de classe restent SOUS la barre : au-
                dessus, leurs 415 px la sortiraient du premier écran. */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                {/* ⛔ 10/09/2026 — LE SURTITRE « COACH IA · SÉRIE D'EXERCICES »
                    EST PARTI. Il disait déjà — en plus petit, en majuscules et
                    AVANT le titre — ce que la ligne du dessous dit maintenant
                    en entier. Le nom du coach reste écrit dans l'en-tête du
                    site, dans l'URL et dans le `<title>`. */}
                <h1 className={["mt-1 text-4xl font-bold tracking-tight sm:text-5xl", getMatiereColor(matiere)].join(" ")}>
                  {getMatiereTitle(matiere, classe)}
                </h1>
                {/* ⭐ 10/09/2026 — « raccourcis la ligne des exercices
                    corrigés » puis, dans la foulée, la phrase exacte :
                    « séries d'exercices avec correction et score ! ».
                    Ce qu'elle disait avant tenait en deux lignes et décrivait
                    la liste qui commence 40 px plus bas (« choisis une
                    compétence, puis clique sur une ligne »). Ce qu'elle ne
                    disait NULLE PART, c'est le SCORE — or c'est la seule des
                    trois promesses que l'écran ne montre pas de lui-même : les
                    séries se voient, la correction s'annonce, le score n'arrive
                    qu'après le premier exercice.
                    ⚠️ L'espace avant le « ! » est insécable, comme partout dans
                    ce fichier (`chez toi&nbsp;!` avant lui) : sans elle le
                    point d'exclamation part seul à la ligne suivante dès que la
                    colonne se resserre. */}
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
                  Séries d&apos;exercices avec correction et score&nbsp;!
                </p>

              </div>

              <div className="flex flex-wrap gap-2">
                {/* 26/11/2026 — Frédéric : « met un chips lance l'animation ». En
                    tête de la rangée : relance la visite guidée de Ti Margo
                    (components/coach/VisiteGuidee.tsx). */}
                <BoutonVisiteGuidee />
                <span className="rounded-full border border-orange-300 bg-white px-4 py-2 text-sm font-semibold text-orange-600">
                  {totalNotions} notion{totalNotions > 1 ? "s" : ""}
                </span>
                <span className="rounded-full border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-700">
                  {totalMicros} séries d&apos;exercices
                </span>
                {/* ⭐ 08/10/2026 — le Coach sonore se dit AVANT d'entrer : le
                    bouton qui l'allume est dans l'écran d'exercices. */}
                <span
                  title="Dans les exercices, le bouton « Coach sonore » lit les questions et les réponses à voix haute"
                  className="rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800"
                >
                  🔊 Écrit et sonore
                </span>
                {/* Le « mode complet » de la liste, à un clic et retenu —
                    comme dans le tutor, c'est le DÉFAUT qui a changé, pas le
                    possible. */}
                <button
                  type="button"
                  onClick={tousDeplies ? toutReplier : toutDeplier}
                  aria-pressed={tousDeplies}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {tousDeplies ? "Tout replier" : "Tout déplier"}
                </button>
                {/* ⭐ 22/10/2026 — LE PROGRAMME D'UN AUTRE PAYS (version
                    d'étude). Frédéric : adapter le site aux pays francophones
                    plutôt que le traduire ; « le sélecteur doit venir du
                    coach ». Maths seulement : la matrice ne couvre qu'elles. */}
                {matiere === "maths" ? <SelecteurPays paysActuel="france" /> : null}
                {matiere === "francais" ? (
                  <span className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
                    CP a 3e ouverts
                  </span>
                ) : null}
              </div>
            </div>

            {/* ⭐⭐ 10/09/2026 — LA RECHERCHE PREND LA PLACE DU MOT D'ACCUEIL.
                Frédéric : « une grande barre de recherche à la place de
                bienvenue chez toi, comme dans l'accueil ». C'est le même geste
                que le 09/09 sur `/accueil` (voir `.accueil-champ-en-tete` dans
                globals.css). ⚠️ Elle était alors AU-DESSUS du titre ; le
                21/09 l'a remise dessous (voir le haut de ce `<header>`).

                Le mot d'accueil occupait le premier écran pour n'apprendre
                rien qu'on ne redécouvre au premier clic ; le champ, lui, était
                relégué sous le titre, en `text-sm` et `sm:max-w-md` — plus
                petit que les deux compteurs posés à côté. Sur une classe à 24
                notions, l'élève qui sait ce qu'il veut réviser devait donc
                d'abord LIRE, puis chercher le champ des yeux.

                ⛔ ET IL PASSE AUSSI DEVANT LES PASTILLES DE CLASSE, qui ne
                vivent sur téléphone que dans le bloc `md:hidden` juste en
                dessous. Sur 375 px elles empilent quinze boutons et cinq
                intitulés : le champ posé après elles rouvrait, en plus petit,
                exactement le défaut que `/accueil` venait de corriger — « du
                coup personne ne se sent obligé de taper classe etc. ? ça
                pourrait descendre le bounce » (Frédéric, 09/09). Sur écran
                large la question ne se pose pas : les classes sont dans
                l'`<aside>`, et le champ y est premier de toute façon.

                ⚠️ C'EST LE MÊME CHAMP, PAS UN SECOND. Il porte toujours l'état
                `search`, il filtre toujours la liste en direct, et l'ouverture
                depuis l'évaluation blanche (`?notion=2.3`) continue de le
                pré-remplir — donc de le montrer rempli, désormais en haut de
                l'écran au lieu du milieu.
                ⛔ AUCUN BOUTON « CHERCHER » : ici la liste se filtre à la
                frappe, il n'y a rien à valider. La croix ne paraît qu'une fois
                qu'il y a quelque chose à effacer, et le bouton natif de
                `type="search"` est masqué pour ne pas en afficher deux.
                ⚠️ ET C'EST POURQUOI LA MARGE DE DROITE SUIT `search` : réserver
                les 56 px du bouton en permanence, c'est les retirer au texte de
                l'invite alors qu'aucun bouton ne s'y trouve. Mesuré à 375 px :
                231 px de place avec la réserve, 271 px sans.
                ⚠️ L'INVITE A ÉTÉ RACCOURCIE POUR TENIR À 375 px. « Rechercher
                une notion ou micro-compétence… » demande 336 px pour 271 :
                l'élève lisait « … ou micro » et la fin sautait, chez 38 % des
                visiteurs. Même mesure, même verdict que sur le champ de
                l'accueil — sauf qu'ici la phrase n'est dictée par personne. */}
            <div className="relative mt-6">
              <span className="pointer-events-none absolute inset-y-0 left-5 flex items-center text-lg text-slate-400">
                🔍
              </span>
              <input
                data-visite="recherche"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher une notion…"
                aria-label="Rechercher une notion ou une micro-compétence"
                className={[
                  "w-full rounded-full border-2 border-slate-300 bg-white py-4 pl-14 text-base text-slate-800 shadow-sm outline-none placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 sm:text-lg",
                  "[&::-webkit-search-cancel-button]:appearance-none",
                  /* 13/09 : la caméra occupe la droite en permanence (56 px) ;
                     la croix, quand il y a quelque chose à effacer, se place
                     à sa gauche. « Rechercher une notion… » tient encore dans
                     les 231 px restants à 375 px — c'est le chiffre mesuré le
                     10/09 pour la réserve du bouton, qui n'existait pas alors. */
                  search ? "pr-24" : "pr-14",
                ].join(" ")}
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Effacer la recherche"
                  className="absolute right-14 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-teal-700 text-lg text-white transition hover:bg-teal-800"
                >
                  <span aria-hidden="true">×</span>
                </button>
              ) : null}
              {/* ⭐ 13/09/2026 — LA FEUILLE PHOTOGRAPHIÉE, DANS LE CHAMP. Frédéric
                  voulait la photo « sur la barre latérale gauche », puis : « mon
                  œil ne va jamais sur la barre latérale gauche ». Elle est donc
                  là où l'œil va : dans la recherche, à droite de la loupe, comme
                  Lens dans la barre Google. Taper trois lettres, ou montrer la
                  feuille — c'est la même question posée de deux façons.
                  Sur téléphone, c'est le seul endroit où elle existe sur cette
                  page (la colonne des classes n'y est pas). `coach_photo`
                  compte les clics, comme `coach_classe`. */}
              <Link
                href={`/photo-exercice?classe=${encodeURIComponent(classe)}${anneesNotions && annee !== "cycle" ? `&annee=${annee}` : ""}&matiere=${encodeURIComponent(matiere)}`}
                prefetch={false}
                onClick={() => track("coach_photo", { matiere, classe })}
                aria-label="Photographier un exercice : trouver les séries qui vont avec"
                title="Photographier un exercice : trouver les séries qui vont avec"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-800 transition hover:border-orange-400 hover:bg-orange-100"
              >
                <Camera className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>

            {/* ⭐ 10/09/2026 — LES CLASSES DESCENDENT SOUS LE TITRE, SUR
                TÉLÉPHONE SEULEMENT. Elles n'existent ici que pour les écrans
                étroits (`md:hidden`) : au-delà, c'est l'`<aside>` qui les
                porte. Depuis le 21/09 elles sont aussi sous la barre. Sur 375 px, les
                quinze classes et leurs cinq intitulés de groupe mesurent 415 px
                empilés : laissées au-dessus, elles repoussaient le titre à
                497 px du haut et rendaient l'ordre faux pour les 38 % de
                visiteurs qui n'ont que cette largeur.
                ⚠️ Elles restent AU-DESSUS DE LA LISTE, et juste à côté du
                sélecteur d'année STMG : les deux boutons qui changent ce que la
                liste contient sont maintenant voisins, au lieu d'encadrer le
                titre. */}
            {/* ⭐ 25/11/2026 — Frédéric : « corrige le défaut par téléphone ».
                Arrivé avec SA classe (lien de l'accueil `?classe=`, ou élève
                connecté), l'élève voyait d'abord les quinze classes et devait
                défiler pour trouver ses notions. La liste se replie alors en
                une ligne « Ta classe : 4e · Changer » ; elle reste ouverte
                pour qui n'a encore rien choisi. */}
            {!listeClassesOuverte ? (
              <div className={`mt-5 flex items-center gap-2 ${barreCachee ? "" : "md:hidden"}`}>
                <span className="text-sm font-bold text-slate-600">Ta classe :</span>
                <span
                  className={[
                    "rounded-full border px-4 py-2 text-sm font-bold",
                    getClasseBadgeColor(classe, true),
                  ].join(" ")}
                >
                  {getClasseNavLabel(classe)}
                </span>
                <button
                  type="button"
                  onClick={() => setClassesOuvertes(true)}
                  aria-expanded={false}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                >
                  Changer ▾
                </button>
              </div>
            ) : null}
            <div className={`mt-5 space-y-2 md:hidden ${listeClassesOuverte ? "" : "hidden"}`}>
              {groupes.map((groupe) => (
                <div key={groupe.titre ?? "tous"} className="flex flex-wrap items-center gap-2">
                  {groupe.titre && (
                    <span className="text-[10px] font-black uppercase tracking-wide text-slate-400">
                      {groupe.titre}
                    </span>
                  )}
                  {groupe.classes.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => choisirClasse(item)}
                      className={[
                        "rounded-full border px-4 py-2 text-sm font-bold transition",
                        getClasseBadgeColor(item, classe === item),
                      ].join(" ")}
                    >
                      {getClasseNavLabel(item)}
                    </button>
                  ))}
                </div>
              ))}
            </div>

            {/* Année, à l'intérieur d'une classe qui en couvre deux (STMG). */}
            {anneesNotions && comptesAnnee ? (
              <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
                <p className="text-[11px] font-black uppercase tracking-wide text-sky-700">
                  Ton année
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ANNEE_CHIPS.map((chip) => {
                    const actif = annee === chip.id;
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => setAnnee(chip.id)}
                        aria-pressed={actif}
                        className={[
                          "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition",
                          actif
                            ? "border-sky-600 bg-sky-600 text-white shadow-sm"
                            : "border-sky-200 bg-white text-sky-700 hover:bg-sky-100",
                        ].join(" ")}
                      >
                        {chip.label}
                        <span
                          className={[
                            "rounded-full px-2 py-0.5 text-xs font-bold",
                            actif ? "bg-white/20 text-white" : "bg-sky-100 text-sky-700",
                          ].join(" ")}
                        >
                          {comptesAnnee[chip.id]}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs font-semibold leading-5 text-sky-800/80">
                  {annee === "terminale"
                    ? "Ce qui est nouveau en terminale. Le programme de première reste au menu toute l'année : clique sur « Les deux » pour le revoir."
                    : annee === "premiere"
                      ? "Le programme de première. Les suites, elles, se terminent en terminale : elles sont sur l'autre pastille."
                      : "Les deux années du cycle, dans l'ordre du programme."}
                </p>
              </div>
            ) : null}
          </header>

          <div className="columns-1 gap-8 lg:columns-2 2xl:columns-3">
            {domaines.map((domaine) => {
              const notionsAvecMicros = domaine.notions
                .filter(gardeNotion)
                .map((notionId) => ({ notionId, micros: notionMicroMap[notionId] ?? [] }))
                .filter((item) => {
                  if (!searchLower) return item.micros.length > 0;
                  const notionMatch = normaliser(libelleNotion(item.notionId)).includes(searchLower);
                  const filteredMicros = item.micros.filter((microId) =>
                    normaliser(microLabels[microId] || microId).includes(searchLower)
                  );
                  return notionMatch ? item.micros.length > 0 : filteredMicros.length > 0;
                })
                .map((item) => {
                  if (!searchLower) return item;
                  const notionMatch = normaliser(libelleNotion(item.notionId)).includes(searchLower);
                  return {
                    ...item,
                    micros: notionMatch
                      ? item.micros
                      : item.micros.filter((microId) =>
                          normaliser(microLabels[microId] || microId).includes(searchLower)
                        ),
                  };
                });

              if (notionsAvecMicros.length === 0) return null;

              const accent = getDomaineAccent(domaine.id);

              return (
                <section
                  key={domaine.id}
                  className="mb-8 break-inside-avoid rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className={["text-xl font-bold", accent.title].join(" ")}>
                      {domaine.label}
                    </h2>
                    <span className={["rounded-full px-3 py-1 text-xs font-bold", accent.pill].join(" ")}>
                      {notionsAvecMicros.length}
                    </span>
                  </div>

                  <div className="space-y-5">
                    {notionsAvecMicros.map(({ notionId, micros }) => {
                      const ficheHref = ficheHrefPourCoach(matiere, classe, notionId);
                      // Quand la fiche vient d'une autre année (Pythagore
                      // s'écrit en 4e et se révise en 3e), on l'ANNONCE : un
                      // élève qui ouvre un cours daté d'un autre niveau sans
                      // prévenance croit à une erreur.
                      const ficheAutreClasse = ficheClasseSource(matiere, classe, notionId);
                      // ⭐ 15/09/2026 — la feuille d'exercices, à côté de la
                      // fiche de cours. Frédéric : « la fiche utile avec mode
                      // classe, la vidéo, et la fiche exercices à part ». Une
                      // porte par usage sur la même ligne.
                      const exercicesHref = ficheExercicesHrefPourCoach(matiere, classe, notionId);
                      const videos = videosParNotion[notionId] ?? [];
                      /* Une notion dont le titre ne répond pas à la recherche
                         mais dont une micro y répond se montre DÉPLIÉE et sans
                         chevron : ce sont ses micros qui sont la réponse, un
                         pli les cacherait. */
                      const forceeParLaRecherche =
                        !!searchLower &&
                        !normaliser(libelleNotion(notionId)).includes(searchLower);
                      const ouverte = forceeParLaRecherche || estDepliee(notionId);
                      // Les vidéos des micros, cachées par le pli : on les
                      // annonce sur l'étiquette pour donner envie d'ouvrir.
                      const nbVideosMicros = micros.reduce(
                        (n, m) => n + (videosParMicro[m]?.length ?? 0),
                        0
                      );
                      return (
                      /* ⛔ 15/09/2026 — APERÇUS AU SURVOL DÉBRANCHÉS, TOUTES
                         MATIÈRES. Frédéric : « ça n'apporte rien en fait ».
                         L'`<article>` est celui que rendait NotionAvecApercu.
                         Les images de public/apercus/coach/ sont supprimées et
                         le manifeste est vide ; le composant et le script de
                         capture restent — rebrancher, c'est relancer la
                         capture PUIS remettre le composant ici. */
                      <article key={notionId} data-visite="bloc" className="@container relative">
                        {/* ⭐ 21/09/2026 — « ça fait un peu fouillis non ».
                            Tout était dans UN flex-wrap : les boutons partaient
                            à la ligne là où la place manquait, donc à un
                            endroit différent pour chaque notion, et la vignette
                            de la vidéo rendait sa ligne plus haute que les
                            autres. Désormais le titre a sa place, et les
                            boutons la leur : sur la même ligne quand la carte
                            est assez large (≥ 576 px, requête de CONTENEUR,
                            car la même largeur d'écran donne une ou deux
                            colonnes), dessous sinon. Toujours dans le même
                            ordre, avec une case vide quand un bouton manque,
                            pour que les colonnes s'alignent d'une notion à la
                            suivante. */}
                        <div className="mb-2 flex flex-col gap-1 @xl:flex-row @xl:items-center @xl:gap-3">
                          {/* Le bouton vit DANS le h3 (motif accordéon), et
                              les liens Fiche / Vidéo restent ses voisins : un
                              lien dans un bouton n'est pas du HTML. */}
                          <h3 className="min-w-0 flex-1 text-base font-bold text-slate-800">
                            {forceeParLaRecherche ? (
                              <span className="inline-flex items-center gap-1.5 py-1">
                                <TexteMath>{libelleNotionMath(notionId)}</TexteMath>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => basculer(notionId)}
                                aria-expanded={ouverte}
                                className="group/pli -ml-1 inline-flex items-center gap-1.5 rounded-lg px-1 py-1 text-left transition hover:bg-slate-100"
                              >
                                {/* ⭐ 21/10/2026 — Frédéric : « l'élève ne
                                    voit pas qu'il faut cliquer pour déplier
                                    et voir les vidéos ». Le petit chevron
                                    gris et le compte gris ne disaient rien :
                                    le chevron devient une pastille verte, et
                                    le compte une étiquette qui DIT le geste
                                    (« Voir les 6 séries · ▶ 3 vidéos »). */}
                                <span
                                  aria-hidden="true"
                                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700 transition group-hover/pli:bg-green-600 group-hover/pli:text-white"
                                >
                                  <ChevronRight
                                    className={[
                                      "h-4 w-4 transition-transform",
                                      ouverte ? "rotate-90" : "",
                                    ].join(" ")}
                                  />
                                </span>
                                {/* L'étiquette suit le DERNIER MOT : posée en
                                    frère du titre, elle partait au bord droit
                                    dès que le titre prenait deux lignes. */}
                                <span>
                                  <TexteMath>{libelleNotionMath(notionId)}</TexteMath>
                                  <span
                                    className={[
                                      "ml-2 inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 align-middle text-xs font-semibold transition",
                                      ouverte
                                        ? "border-slate-200 bg-white text-slate-500"
                                        : "border-green-300 bg-green-50 text-green-800 group-hover/pli:border-green-500",
                                    ].join(" ")}
                                  >
                                    {ouverte ? "Masquer" : `Voir les ${micros.length} séries`}
                                    {!ouverte && nbVideosMicros > 0 ? (
                                      <span className="inline-flex items-center gap-0.5 text-rose-700">
                                        · <Play className="h-2.5 w-2.5 fill-current" />
                                        {nbVideosMicros} vidéo{nbVideosMicros > 1 ? "s" : ""}
                                      </span>
                                    ) : null}
                                  </span>
                                </span>
                              </button>
                            )}
                          </h3>
                          <div className="flex shrink-0 flex-wrap items-center gap-1 @md:pl-6 @xl:pl-0">
                          {/* ⭐ 13/09/2026 — « il faudrait un chips GO »
                              (Frédéric). Le pli replié ne laissait qu'un
                              geste : déplier, puis choisir. GO lance le tutor
                              sur la PREMIÈRE série de la notion, comme le
                              ferait le clic sur sa ligne 1 — même `handleClick`,
                              donc même `microId`, même mode simple.
                              C'est le SEUL bouton plein de la ligne : les trois
                              autres partagent un même contour, seule leur icône
                              garde sa couleur. */}
                          <button
                            type="button"
                            onClick={() =>
                              handleClick(notionId, (microsCochees[notionId] ?? [])[0] ?? micros[0])
                            }
                            data-visite="go"
                            aria-busy={enRoute && cible?.startsWith(`${notionId}|`) ? true : undefined}
                            aria-label={`Commencer : ${libelleNotion(notionId)}`}
                            title={
                              microsCochees[notionId]?.length
                                ? `Seulement les ${microsCochees[notionId].length} séries cochées`
                                : undefined
                            }
                            className={[CASE_GO, "rounded-full bg-green-600 font-black tracking-wide text-white shadow-sm transition hover:bg-green-700"].join(" ")}
                          >
                            {enRoute && cible?.startsWith(`${notionId}|`) ? (
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            ) : (
                              "GO"
                            )}
                            {microsCochees[notionId]?.length ? (
                              <span className="rounded-full bg-white/25 px-1 text-[10px]">
                                {microsCochees[notionId].length}
                              </span>
                            ) : null}
                            <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                          </button>
                          {ficheHref ? (
                            <Link
                              href={ficheHref}
                              className={[CASE_FICHE, BOUTON_SECONDAIRE].join(" ")}
                              title="Lire la fiche de cours de cette notion"
                            >
                              <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
                              {ficheAutreClasse ? `Cours · ${libelleClasse(ficheAutreClasse)}` : "Cours"}
                            </Link>
                          ) : <span aria-hidden="true" className={CASE_FICHE} />}
                          {exercicesHref ? (
                            <Link
                              href={exercicesHref}
                              className={[CASE_EXERCICES, BOUTON_SECONDAIRE].join(" ")}
                              title="La feuille d'exercices corrigés de cette notion"
                              data-visite="exercices"
                            >
                              <PencilLine className="h-3.5 w-3.5 text-amber-600" />
                              Exercices
                            </Link>
                          ) : <span aria-hidden="true" className={CASE_EXERCICES} />}
                          {/* ⛔ 21/09/2026 — PLUS DE VIGNETTE YOUTUBE ICI. À
                              48 px de large elle ne se lisait pas, elle rendait
                              la ligne plus haute que ses voisines, et chaque
                              notion à vidéo chargeait une image de ytimg.com.
                              Le ▶ rouge dit « vidéo » aussi bien. */}
                          {videos.length ? (
                            <LienVideoModal
                              url={videos[0].url}
                              libelleRetour="Retour à la liste"
                              retourQuestion={false}
                              className={[CASE_VIDEO, BOUTON_SECONDAIRE].join(" ")}
                              titre={videos[0].titre ?? "Voir la vidéo de cette notion"}
                            >
                              <Play className="h-3 w-3 fill-rose-600 text-rose-600" />
                              Vidéo
                            </LienVideoModal>
                          ) : <span aria-hidden="true" className={CASE_VIDEO} />}
                          {/* La carte mentale de la notion, à imprimer : une par
                              notion du coach qui a des micros (/cartes-mentales).
                              ⛔ 17/12/2026 — seulement si la carte EXISTE : le
                              bouton s'affichait toujours, et les notions de
                              maternelle, absentes de la liste en ligne, menaient
                              à une page introuvable. */}
                          {matiere === "maths" && CARTES_MENTALES.has(`${classe}/${notionId}`) ? (
                            <Link
                              href={`/cartes-mentales/maths/${classe}/${notionId}`}
                              className={[CASE_CM, BOUTON_SECONDAIRE].join(" ")}
                              title="La carte mentale de cette notion, à imprimer"
                              data-visite="cm"
                            >
                              <Network className="h-3.5 w-3.5 text-teal-600" />
                              CM
                            </Link>
                          ) : <span aria-hidden="true" className={CASE_CM} />}
                          </div>
                        </div>
                        {ouverte ? (
                        <ol className="space-y-1">
                          {micros.map((microId, index) => {
                            const microVideos = videosParMicro[microId] ?? [];
                            return (
                            <li key={microId} className="flex items-stretch gap-1">
                              <input
                                type="checkbox"
                                checked={(microsCochees[notionId] ?? []).includes(microId)}
                                onChange={() => basculerMicroCochee(notionId, microId)}
                                aria-label={`Cocher pour le contrôle : ${microLabels[microId] || microId}`}
                                title="Cocher : GO ne posera que les séries cochées"
                                className="mt-2 h-4 w-4 shrink-0 cursor-pointer accent-green-600"
                              />
                              <button
                                type="button"
                                onClick={() => handleClick(notionId, microId)}
                                /* ⛔ SANS CE LIBELLÉ, LA FORMULE EST MUETTE (07/09/2026).
                                   `TexteMath` rend le KaTeX en `output: "html"` —
                                   donc SANS MathML. Le bouton s'annonçait « Utiliser
                                   un exposant négatif () » dans l'arbre
                                   d'accessibilité : les parenthèses vides, et rien
                                   dedans. Le texte le dit en toutes lettres
                                   (« a⁻ⁿ = 1/aⁿ »), et c'est déjà ce que lit la
                                   loupe YouTube juste à côté.
                                   ⚠️ On ne change PAS le mode de `TexteMath` : il
                                   sert 26 points d'affichage de fiches, et du MathML
                                   doublerait leur `innerText` — ce que comptent
                                   `mesurer-fiches.mjs` et `mesurer-mode-classe.mjs`. */
                                aria-label={microLabels[microId] || microId}
                                className={[
                                  "group flex flex-1 items-start gap-2 rounded-lg px-2 py-1.5 text-left text-sm leading-5 transition",
                                  getMicroButtonStyle(microId),
                                ].join(" ")}
                              >
                                <span className="w-6 shrink-0 font-semibold text-slate-500">
                                  {index + 1}
                                </span>
                                <span className="underline-offset-2 group-hover:underline">
                                  <TexteMath>{microLabelsMath[microId] || microId}</TexteMath>
                                </span>
                                {enRoute && cible === `${notionId}|${microId}` ? (
                                  <Loader2 className="ml-auto mt-0.5 h-4 w-4 shrink-0 animate-spin text-green-700" aria-hidden="true" />
                                ) : null}
                                {microId.includes("defis") && (
                                  <span className="ml-1 rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-600">
                                    défi
                                  </span>
                                )}
                              </button>
                              {microVideos.length ? (
                                // Lien YouTube « pile sur la compétence » : petit,
                                // pour ne pas alourdir la liste. La vidéo EleveAI
                                // de la notion reste dans l'en-tête, au-dessus.
                                // ⭐ 13/10/2026 — Frédéric : « on fait un short et une
                                // paysage : pourquoi ne pas afficher le short à côté,
                                // avec un rectangle vertical ? ». La paysage garde le
                                // bouton « Vidéo » ; le short a sa petite case
                                // verticale, le format d'un téléphone.
                                (() => {
                                  // ⭐ 27/11/2026 : le format vient du champ `short`
                                  // de l'API (lu au registre R2) ; l'URL n'est
                                  // qu'un repli pour une réponse encore en cache.
                                  const estShort = (v: { url: string; short?: boolean }) =>
                                    v.short ?? estShortVideo(v.url);
                                  const paysage = microVideos.find((v) => !estShort(v));
                                  const short = microVideos.find((v) => estShort(v));
                                  return (
                                    <span className="flex shrink-0 items-center gap-1 self-center">
                                      {paysage ? (
                                        <LienVideoModal
                                          url={paysage.url}
                                          libelleRetour="Retour à la liste"
                                          retourQuestion={false}
                                          className="flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
                                          titre={paysage.titre ?? "Vidéo sur cette compétence"}
                                        >
                                          <Play className="h-3 w-3 fill-current" />
                                          Vidéo
                                        </LienVideoModal>
                                      ) : null}
                                      {short ? (
                                        <LienVideoModal
                                          url={short.url}
                                          libelleRetour="Retour à la liste"
                                          retourQuestion={false}
                                          className="flex h-7 w-[18px] items-center justify-center rounded-[5px] border-2 border-rose-300 bg-rose-50 text-rose-600 transition hover:bg-rose-100"
                                          titre={short.titre ?? "Le short de cette compétence"}
                                          ariaLabel={`Short : ${short.titre ?? microLabels[microId] ?? microId}`}
                                        >
                                          <Play className="h-2.5 w-2.5 fill-current" />
                                        </LienVideoModal>
                                      ) : null}
                                    </span>
                                  );
                                })()
                              ) : null}
                              {/* ⛔ 13/10/2026 — Frédéric : « avant je faisais une recherche
                                  sur YouTube, il faut enlever cela ». Plus de loupe vers une
                                  recherche YouTube : une micro sans vidéo EleveAI n'affiche rien. */}
                            </li>
                            );
                          })}
                        </ol>
                        ) : null}
                      </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </section>
      </div>

      {/* ⛔ 26/11/2026 — Frédéric : « enlève le chips demander à l'IA ».
          « Demande à l'IA » (FloatingCoach) n'est plus monté sur le coach,
          comme sur le tutor depuis le 12/11 (décision du 22/11 : aucune IA).
          ⛔ 26/11/2026 — et la calculatrice non plus : « calculatrice qui n'a
          rien à faire » (Frédéric). Elle flottait par-dessus la liste des
          notions ; elle reste dans les exercices (tutor), où elle sert. */}
      <VisiteGuidee />
    </main>
  );
}
