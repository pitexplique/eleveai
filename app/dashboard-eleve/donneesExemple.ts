// 🎬 L'ÉLÈVE D'EXEMPLE DU TABLEAU DE BORD (05/12/2026) : « Léa, CE2 ».
//
// Un visiteur sans compte ne voyait jamais ce qu'il achète : /dashboard-eleve
// lui montrait un mur « Tu dois être connecté ». Il voit maintenant le VRAI
// tableau de bord, rempli avec cette élève inventée (DemoTableauDeBord.tsx).
//
// ⛔ Tout est figé ici : aucun appel réseau, aucune écriture. Seules les DATES
//    sont calculées à l'affichage (« il y a 1 jour », « il y a 2 jours »…),
//    sinon le cockpit, qui regarde les 7 derniers jours, serait vide demain.
//
// ⛔ Léa est la même que sur l'accueil (components/accueil/CompteurFamille.tsx,
//    « La semaine de Léa, CE2 ») : 4 jours, 62 questions, 81 % de réponses
//    justes ; à revoir : la soustraction posée avec retenue (3 justes sur 5) ;
//    acquis : les doubles et les moitiés. Si on change l'un, on change l'autre.
//
// Les identifiants (notion, micro) sont ceux du vrai catalogue CE2
// (lib/tutor-v4/knowledge/maths/ce2) : les liens « S'entraîner » des cartes
// mènent donc à de vraies séries du coach.

import type { SeanceCockpit } from "./CarteCockpit";
import type { Notion } from "./CarteMesNotions";

export const PRENOM_EXEMPLE = "Léa";
export const CLASSE_EXEMPLE = "ce2";
export const CLASSE_EXEMPLE_AFFICHEE = "CE2";

const TITRES: Record<string, string> = {
  nombre_entier: "Nombres jusqu'à 10 000",
  addition_soustraction: "Additions et soustractions posées",
  multiplication: "Multiplication",
  calcul_mental: "Calcul mental et fluence",
  duree: "Temps et durées",
  monnaie: "Monnaie et écriture à virgule",
};

const LIBELLES: Record<string, string> = {
  ce2_entier_lire_ecrire: "Lire et écrire les nombres jusqu'à 10 000",
  ce2_entier_milliers: "Comprendre milliers, centaines, dizaines et unités",
  ce2_entier_comparer: "Comparer et ranger des nombres jusqu'à 10 000",
  ce2_addition_posee: "Poser une addition avec retenues",
  ce2_soustraction_posee: "Poser une soustraction avec retenues",
  ce2_add_sous_vocabulaire: "Comprendre et utiliser les mots terme, somme et différence",
  ce2_tables_2_3_4_5_10: "Connaître les tables de 2, 3, 4, 5 et 10",
  ce2_tables_6_7_8_9: "Connaître les tables de 6, 7, 8 et 9",
  ce2_multiplication_sens: "Relier multiplication, groupes égaux et tableau",
  ce2_calcul_complements: "Utiliser des compléments à 100 et à 1 000",
  ce2_calcul_doubles_moities: "Utiliser doubles et moitiés",
  ce2_calcul_ajouter_9_19: "Ajouter 8, 9, 18 ou 19",
  ce2_duree_lire_heure: "Lire l'heure sur une horloge à aiguilles",
  ce2_monnaie_ecriture_virgule: "Écrire un montant en euros et centimes avec une virgule",
  ce2_monnaie_constituer: "Constituer une somme en euros et centimes",
};

// Nombre de micros de chaque notion dans le catalogue CE2 (« 2 / 6 micros compris »).
const NB_MICROS: Record<string, number> = {
  nombre_entier: 7,
  addition_soustraction: 6,
  multiplication: 7,
  calcul_mental: 11,
  duree: 6,
  monnaie: 6,
};

// L'ordre des micros dans chaque notion, comme au catalogue.
const ORDRE_MICROS = Object.keys(LIBELLES);

type SeanceFigee = {
  /** Il y a combien de jours (1 = hier). */
  ilYA: number;
  notion: keyof typeof TITRES;
  /** micro → [bonnes réponses, questions]. */
  micros: Record<string, [number, number]>;
};

// ── CETTE SEMAINE : 4 jours, 62 questions, 50 bonnes réponses (81 %) ──
// ── LA SEMAINE D'AVANT : 3 jours, 36 questions, 24 bonnes réponses ──
// La plus récente d'abord, comme /api/dashboard.
const SEANCES: SeanceFigee[] = [
  { ilYA: 1, notion: "addition_soustraction", micros: { ce2_addition_posee: [4, 5], ce2_soustraction_posee: [3, 5] } },
  { ilYA: 1, notion: "calcul_mental", micros: { ce2_calcul_complements: [5, 5], ce2_calcul_doubles_moities: [5, 5] } },
  { ilYA: 2, notion: "multiplication", micros: { ce2_tables_2_3_4_5_10: [5, 5], ce2_tables_6_7_8_9: [3, 5] } },
  { ilYA: 4, notion: "monnaie", micros: { ce2_monnaie_ecriture_virgule: [4, 4], ce2_monnaie_constituer: [2, 4] } },
  { ilYA: 4, notion: "nombre_entier", micros: { ce2_entier_lire_ecrire: [5, 5], ce2_entier_comparer: [4, 5] } },
  { ilYA: 5, notion: "duree", micros: { ce2_duree_lire_heure: [5, 6] } },
  { ilYA: 5, notion: "calcul_mental", micros: { ce2_calcul_doubles_moities: [4, 4], ce2_calcul_ajouter_9_19: [1, 4] } },

  { ilYA: 8, notion: "addition_soustraction", micros: { ce2_addition_posee: [2, 4], ce2_add_sous_vocabulaire: [3, 4] } },
  { ilYA: 10, notion: "multiplication", micros: { ce2_tables_2_3_4_5_10: [4, 5], ce2_multiplication_sens: [2, 5] } },
  { ilYA: 12, notion: "nombre_entier", micros: { ce2_entier_lire_ecrire: [4, 5], ce2_entier_milliers: [3, 5] } },
  { ilYA: 12, notion: "calcul_mental", micros: { ce2_calcul_doubles_moities: [3, 4], ce2_calcul_complements: [3, 4] } },
];

export type ExempleTableauDeBord = {
  seances: SeanceCockpit[];
  notions: Notion[];
  titreNotion: (classe: string, notionId: string) => string;
  /** Les 7 derniers jours, pour la phrase d'en-tête. */
  semaine: { jours: number; questions: number; justes: number; pourcentage: number };
};

/** Le jour d'il y a `ilYA` jours, à 17 h (après l'école), en ISO. */
function dateIlYA(maintenant: number, ilYA: number, rang: number): string {
  const d = new Date(maintenant);
  d.setDate(d.getDate() - ilYA);
  d.setHours(17, 10 * rang, 0, 0);
  return d.toISOString();
}

export function construireExemple(maintenant: number): ExempleTableauDeBord {
  const seances: SeanceCockpit[] = SEANCES.map((s, i) => {
    const scores = Object.values(s.micros);
    const justes = scores.reduce((a, [j]) => a + j, 0);
    const questions = scores.reduce((a, [, t]) => a + t, 0);
    return {
      id: `exemple-${i}`,
      classe: CLASSE_EXEMPLE,
      notion_id: s.notion,
      score_sur_20: Math.round((justes / questions) * 200) / 10,
      bonnes_reponses: justes,
      nb_tentatives: questions,
      details: { notionLabel: TITRES[s.notion] },
      // Deux séances le même jour : la première de la liste est la plus tardive.
      created_at: dateIlYA(maintenant, s.ilYA, SEANCES.length - i),
      compte_moyenne: true,
      hors_classe: null,
    };
  });

  // Le cumul par notion et par micro, comme /api/mes-notions.
  const cumul = new Map<string, { derniere: string; scores: Record<string, { j: number; t: number }> }>();
  SEANCES.forEach((s, i) => {
    let n = cumul.get(s.notion);
    if (!n) {
      n = { derniere: seances[i].created_at, scores: {} };
      cumul.set(s.notion, n);
    }
    for (const [micro, [j, t]] of Object.entries(s.micros)) {
      const c = (n.scores[micro] ??= { j: 0, t: 0 });
      c.j += j;
      c.t += t;
    }
  });

  const notions: Notion[] = [...cumul.entries()].map(([notionId, n]) => ({
    cle: `${CLASSE_EXEMPLE}|${notionId}`,
    titre: TITRES[notionId],
    classe: CLASSE_EXEMPLE,
    notionId,
    derniere: n.derniere,
    nbMicrosNotion: NB_MICROS[notionId],
    micros: ORDRE_MICROS.filter((id) => n.scores[id]).map((id) => ({
      id,
      libelle: LIBELLES[id],
      ...n.scores[id],
    })),
  }));

  const cetteSemaine = SEANCES.filter((s) => s.ilYA <= 6);
  const justes = cetteSemaine.reduce((a, s) => a + Object.values(s.micros).reduce((b, [j]) => b + j, 0), 0);
  const questions = cetteSemaine.reduce((a, s) => a + Object.values(s.micros).reduce((b, [, t]) => b + t, 0), 0);

  return {
    seances,
    notions,
    titreNotion: (_classe, notionId) => TITRES[notionId] ?? notionId,
    semaine: {
      jours: new Set(cetteSemaine.map((s) => s.ilYA)).size,
      questions,
      justes,
      pourcentage: Math.round((justes / questions) * 100),
    },
  };
}
