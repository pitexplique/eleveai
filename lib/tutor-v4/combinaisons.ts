/**
 * combinaisons.ts — QUELLES PAIRES classe × matière LE COACH SAIT SERVIR.
 *
 * ⭐⭐ POURQUOI CE FICHIER EXISTE (27/11/2026).
 *
 * Le coach a 22 classes et 6 matières, donc 132 adresses possibles
 * `/coach/serie?classe=…&matiere=…`. Seules 44 ont un paquet de connaissances.
 * Les 88 autres ne tombaient pas en panne : elles se repliaient en silence.
 *
 *   - `lib/tutor-v4/catalog.ts` a cinq `default:` qui rendent le catalogue
 *     d'UNE AUTRE classe (le CE1 en français, l'A1 ailleurs, la 6e en maths) ;
 *   - le fil d'Ariane, lui, affichait la classe DEMANDÉE.
 *
 * Résultat mesuré sur la production le 27/11 :
 * `?classe=terminale-spe&matiere=francais` affichait
 * « Terminale spé › Français › Langage oral » au-dessus des notions du CE1
 * (fluence, écriture cursive). Et au clic sur « Commencer »,
 * `POST /api/coach/start` répondait **500** — « Knowledge V4 introuvable pour
 * terminale-spe/francais » — sans un mot à l'élève : bouton inerte.
 *
 * ⛔ LA SOURCE DE VÉRITÉ EST `loadKnowledgeV4` (lib/tutor-v4/loaders), parce
 * que c'est elle qui lève l'erreur, donc elle qui décide du 500. La table
 * ci-dessous la recopie, et cette copie est VÉRIFIÉE PAR UNE MESURE, pas par
 * relecture : `scripts/verifier-combinaisons-coach.ts` appelle réellement
 * `loadKnowledgeV4` sur les 132 paires et s'arrête si une seule diverge.
 * ⭐ Brancher une classe oblige donc à la nommer ici AUSSI — et le script le
 * dit, au lieu de laisser un `default:` servir une autre classe.
 */

import type { Classe, Matiere } from "@/lib/tutor-v4/catalog";

/**
 * Les classes que chaque matière sait servir, DANS L'ORDRE où on les propose.
 * La première de la liste est celle qu'on ouvre quand l'adresse nomme une
 * matière sans nommer de classe (`?matiere=espagnol` → A1, et non la 6e, qui
 * n'a pas de paquet d'espagnol et rendait un 500).
 */
export const CLASSES_PAR_MATIERE: Record<Matiere, readonly Classe[]> = {
  maths: [
    // ⭐ 15/12/2026 — la GS (pilote : une notion). Pas encore dans les menus :
    // on l'ouvre par l'adresse /coach/serie?classe=gs&matiere=maths.
    "ps",
    "ms",
    "gs",
    "cp",
    "ce1",
    "ce2",
    "cm1",
    "cm2",
    "6e",
    "5e",
    "4e",
    "3e",
    "seconde",
    "premiere",
    "premiere-spe",
    "terminale-spe",
    "stmg",
    "adulte",
  ],
  francais: [
    "cp",
    "ce1",
    "ce2",
    "cm1",
    "cm2",
    "6e",
    "5e",
    "4e",
    "3e",
    "seconde",
  ],
  "english-maths": ["a1", "a2", "b1", "b2"],
  economie: ["a1", "a2", "b1", "b2"],
  espagnol: ["a1", "a2", "b1", "b2"],
  ia: ["a1", "a2", "b1", "b2", "c1", "pix-college", "pix-lycee"],
};

export const MATIERES: readonly Matiere[] = [
  "maths",
  "francais",
  "english-maths",
  "economie",
  "espagnol",
  "ia",
];

/** Toutes les classes du type `Classe`, pour reconnaître ce que l'adresse nomme. */
export const CLASSES: readonly Classe[] = [
  "ps",
  "ms",
  "gs",
  "cp",
  "ce1",
  "ce2",
  "cm1",
  "cm2",
  "6e",
  "5e",
  "4e",
  "3e",
  "seconde",
  "premiere",
  "premiere-spe",
  "terminale-spe",
  "stmg",
  "adulte",
  "a1",
  "a2",
  "b1",
  "b2",
  "c1",
  "pix-college",
  "pix-lycee",
];

/**
 * Les libellés qu'on montre à l'élève.
 * ⚠️ Une autre copie vit dans `app/coach-ia/[matiere]/page.tsx`
 * (`getMatiereTitle`), où « terminale-spe » est abrégé en « Term Spe » pour
 * tenir dans le titre. Les deux listes ne sont pas fusionnées : si tu ajoutes
 * une classe, les DEUX sont à compléter.
 */
export const LIBELLE_CLASSE: Record<Classe, string> = {
  ps: "Petite section",
  ms: "Moyenne section",
  gs: "Grande section",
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
  "terminale-spe": "Terminale spé",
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

export const LIBELLE_MATIERE: Record<Matiere, string> = {
  maths: "Maths",
  francais: "Français",
  "english-maths": "English",
  economie: "Économie",
  espagnol: "Espagnol",
  ia: "IA",
};

export function estClasse(valeur: string | null | undefined): valeur is Classe {
  return typeof valeur === "string" && (CLASSES as readonly string[]).includes(valeur);
}

export function estMatiere(valeur: string | null | undefined): valeur is Matiere {
  return typeof valeur === "string" && (MATIERES as readonly string[]).includes(valeur);
}

/** Cette paire a-t-elle un paquet de connaissances ? */
export function combinaisonServie(classe: string, matiere: string): boolean {
  if (!estMatiere(matiere)) return false;

  return (CLASSES_PAR_MATIERE[matiere] as readonly string[]).includes(classe);
}

/** Les 44 paires servies, à plat — pour mesurer, et pour les tests. */
export function combinaisonsServies(): { classe: Classe; matiere: Matiere }[] {
  return MATIERES.flatMap((matiere) =>
    CLASSES_PAR_MATIERE[matiere].map((classe) => ({ classe, matiere })),
  );
}

export type DemandeCoach =
  | { ok: true; classe: Classe; matiere: Matiere }
  | {
      ok: false;
      /* Ce que l'adresse disait, tel quel : on le montre à l'élève plutôt
         que de le remplacer en douce par autre chose. */
      classeDemandee: string | null;
      matiereDemandee: string | null;
      raison: "classe-inconnue" | "matiere-inconnue" | "pas-de-paquet";
      /* Ce qu'on peut lui proposer à la place. Vide si la matière elle-même
         est inconnue. */
      matiere: Matiere | null;
      classesPossibles: readonly Classe[];
    };

/**
 * ⭐ CE QUE L'ADRESSE DEMANDE, ET CE QU'ON PEUT EN FAIRE — sans repli muet.
 *
 * - rien de nommé → le défaut historique du coach (6e / maths) ;
 * - une matière seule → sa PREMIÈRE classe servie, et le titre l'annonce ;
 * - une classe ou une matière que le coach ne connaît pas → `ok: false`, et
 *   la page le dit à l'écran. Avant, `normalizeClasse` remplaçait toute
 *   classe inconnue par la 6e : `?classe=4eme` affichait « Classe : 6e » sans
 *   expliquer que « 4eme » n'était pas lu.
 * - une paire sans paquet → `ok: false`. C'est le cas des 88.
 */
export function analyserDemandeCoach(
  classeBrute: string | null,
  matiereBrute: string | null,
): DemandeCoach {
  const classeNommee = classeBrute?.trim() ? classeBrute.trim() : null;
  const matiereNommee = matiereBrute?.trim() ? matiereBrute.trim() : null;

  if (matiereNommee !== null && !estMatiere(matiereNommee)) {
    return {
      ok: false,
      classeDemandee: classeNommee,
      matiereDemandee: matiereNommee,
      raison: "matiere-inconnue",
      matiere: null,
      classesPossibles: [],
    };
  }

  const matiere: Matiere = matiereNommee ?? "maths";

  if (classeNommee === null) {
    /* Pas de classe nommée : la 6e si la matière la sert (le défaut du coach
       depuis toujours), sinon la première classe de cette matière. */
    const classe = combinaisonServie("6e", matiere)
      ? ("6e" as Classe)
      : CLASSES_PAR_MATIERE[matiere][0];

    return { ok: true, classe, matiere };
  }

  if (!estClasse(classeNommee)) {
    return {
      ok: false,
      classeDemandee: classeNommee,
      matiereDemandee: matiereNommee,
      raison: "classe-inconnue",
      matiere,
      classesPossibles: CLASSES_PAR_MATIERE[matiere],
    };
  }

  if (!combinaisonServie(classeNommee, matiere)) {
    return {
      ok: false,
      classeDemandee: classeNommee,
      matiereDemandee: matiereNommee,
      raison: "pas-de-paquet",
      matiere,
      classesPossibles: CLASSES_PAR_MATIERE[matiere],
    };
  }

  return { ok: true, classe: classeNommee, matiere };
}
