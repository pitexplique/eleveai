// Maroc, enseignement PRÉSCOLAIRE (4-6 ans, avant la 1re année du primaire).
// Source OFFICIELLE : « Cadre curriculaire de l'enseignement préscolaire.
// Document de référence et d'orientation pédagogique », ministère de
// l'Éducation nationale, Direction des Curricula, avec l'appui de l'UNICEF,
// 1re édition, juillet 2018 (ISBN 978-9920-36-122-4), version française :
//   https://www.men.gov.ma/Ar/Documents/Doc_Enseig_Presc/Ensei_Pres_CADRE%20CURRIC-VA-VF.pdf
// men.gov.ma ne répondait pas le 22/12/2026 : PDF lu sur sa copie d'archive du
// 23/11/2023 (web.archive.org). Aucun cadre postérieur trouvé ; une
// présentation du ministère de 2025 s'y réfère encore.
// ⚠️ Le cadre n'a PAS de matière « mathématiques » : elles sont dans le
// domaine d'apprentissage n° 2, « Construction des outils de base pour
// organiser sa pensée » (compétence 2, p. 37), et le seul contenu détaillé est
// la « matrice » de la page 47 : un tableau de mots-clés (lieu, temps, forme,
// couleurs, volume, mesure, poids, nombres…) par projet thématique. Les textes
// ci-dessous reprennent ces mots-clés tels quels.
// Deux niveaux de 30 semaines, trois projets de 10 semaines chacun (p. 53-55) :
// niveau 1 (4-5 ans) = le corps, la famille, le quartier ; niveau 2 (5-6 ans) =
// l'école, la ville et la campagne, la technologie. Les contenus de chaque
// niveau sont donc ceux des colonnes de ses trois projets.
// Codes : P n = n-ième projet thématique + l'axe de la matrice.
// Le niveau 2 va jusqu'à 20 et aux dizaines (10, 20… 90) : de 11 à 20, deux
// micros « pour aller plus loin » de grande section (22/12/2026), puis le CP.
// 22/12/2026 : couleurs et plein, vide ajoutés à la maternelle du coach.
// Limites : pas de micro sur les lignes (graphisme) ; les
// axes « classification », « explication », « distinction » portent sur la
// découverte du monde (aliments, parenté, animaux, métiers), pas sur les maths.

import type { Classe } from "@/lib/tutor-v4/catalog";
import type { ContenuPays, Couverture, ProgrammePays, RenvoiMicro } from "./types";

const m = (classe: Classe, ...micros: string[]): RenvoiMicro[] =>
  micros.map((micro) => ({ classe, micro }));

/** Un contenu sur une ligne : code, domaine, texte, couverture, micros, note. */
const c = (code: string, domaine: string, texte: string, couverture: Couverture, micros: RenvoiMicro[], note?: string): ContenuPays =>
  note ? { code, domaine, texte, couverture, micros, note } : { code, domaine, texte, couverture, micros };

const P1 = "Projet 1 — Le corps, la nutrition, l'hygiène";
const P2 = "Projet 2 — La famille, la maison";
const P3 = "Projet 3 — Le quartier et ses équipements";
const P4 = "Projet 4 — L'école et les amis";
const P5 = "Projet 5 — La ville et la campagne";
const P6 = "Projet 6 — Le monde de la technologie et de la communication";

const SOURCE = "https://www.men.gov.ma/Ar/Documents/Doc_Enseig_Presc/Ensei_Pres_CADRE%20CURRIC-VA-VF.pdf";
const VERSION = "Cadre curriculaire de l'enseignement préscolaire, MEN, Direction des Curricula, 1re édition juillet 2018, domaine d'apprentissage n° 2 (matrice p. 47), relevé le 22/12/2026";
const MONDE = "Découverte du monde, en classe : ce n'est pas un contenu mathématique du coach.";

const base = (cle: string, niveau: string, equivalentFrance: Classe, contenus: ContenuPays[]): ProgrammePays => ({
  pays: "maroc", cle, niveau, equivalentFrance, source: SOURCE, version: VERSION, contenus,
});

export const MAROC_PRESCOLAIRE_1 = base("prescolaire-1", "Préscolaire, niveau 1 (4-5 ans)", "ms", [
  c("P1-Lieu", P1, "Lieu : devant, derrière ; sur, sous.", "complete",
    [...m("ps", "ps_espace_position"), ...m("ms", "ms_espace_position")]),
  c("P1-Temps", P1, "Temps : périodes du jour ; jour, nuit ; jours, semaines.", "complete",
    [...m("ps", "ps_temps_jour_nuit"), ...m("ms", "ms_temps_moments", "ms_temps_jours")]),
  c("P1-Nombres", P1, "Nombres : de 1 à 5.", "complete",
    [...m("ps", "ps_quantite_compter", "ps_quantite_comptine"), ...m("ms", "ms_quantite_voir", "ms_quantite_compter", "ms_quantite_donner", "ms_quantite_doigts", "ms_quantite_associer")]),
  c("P1-Classification", P1, "Classification : légumes, fruits, viandes.", "partielle",
    m("ms", "ms_forme_classer", "ms_longueur_groupes"),
    "Classer, oui, mais des formes et des longueurs : pas de classement d'aliments."),
  c("P2-Forme", P2, "Forme (lignes) : fermée, ouverte, discontinue, verticale, horizontale.", "absente", [],
    "Graphisme : pas de micro sur les lignes."),
  c("P2-Couleurs", P2, "Couleurs : rouge, vert.", "complete",
    [...m("ps", "ps_couleur_reconnaitre"), ...m("ms", "ms_couleur_reconnaitre", "ms_couleur_trier")]),
  c("P2-Nombres", P2, "Nombres : de 3 à 7.", "complete",
    [...m("ms", "ms_quantite_compter", "ms_quantite_sans_oublier", "ms_quantite_chiffres", "ms_comptine_apres"), ...m("gs", "gs_quantite_denombrer")],
    "Notre moyenne section compte jusqu'à 6 ; le 7 est en grande section."),
  c("P2-Explication", P2, "Explication : âges, parenté, habits.", "hors-coach", [], MONDE),
  c("P3-Volume", P3, "Volume : grand, petit ; plein, vide.", "complete",
    [...m("ps", "ps_contenance_plein_vide"), ...m("ms", "ms_longueur_comparer", "ms_longueur_groupes", "ms_contenance_comparer")]),
  c("P3-Mesure", P3, "Mesure : long, court ; plus grand, plus petit.", "complete",
    [...m("ps", "ps_longueur_comparer"), ...m("ms", "ms_longueur_comparer", "ms_longueur_ranger")]),
  c("P3-Nombres", P3, "Nombres : de 1 à 9.", "complete",
    [...m("ms", "ms_quantite_compter", "ms_quantite_chiffres", "ms_comparer_compter", "ms_rang_bande"), ...m("gs", "gs_quantite_denombrer", "gs_quantite_constituer", "gs_quantite_chiffres")],
    "Jusqu'à 6 dans notre moyenne section ; de 7 à 9, les micros de grande section."),
  c("P3-Explication", P3, "Explication : arborisation, irrigation, jardinage, organisation de la circulation.", "hors-coach", [], MONDE),
]);

export const MAROC_PRESCOLAIRE_2 = base("prescolaire-2", "Préscolaire, niveau 2 (5-6 ans)", "gs", [
  c("P4-Lieu", P4, "Lieu : en haut, en bas ; à droite, à gauche.", "complete",
    m("gs", "gs_espace_position", "gs_espace_gauche_droite", "gs_espace_fleches")),
  c("P4-Temps", P4, "Temps : saisons de l'année, mois.", "complete",
    [...m("ms", "ms_temps_saisons"), ...m("gs", "gs_temps_mois", "gs_temps_date")]),
  c("P4-Nombres", P4, "Nombres : zéro ; de 1 à 10.", "complete",
    m("gs", "gs_quantite_denombrer", "gs_quantite_enumerer", "gs_quantite_constituer", "gs_quantite_associer", "gs_quantite_chiffres", "gs_comptine_apres", "gs_rang_bande")),
  c("P4-Analyse", P4, "Analyse et synthèse : jeux de démantèlement, jeux de construction, jeux complexes.", "partielle",
    m("gs", "gs_forme_assembler", "gs_compo_decomposer", "gs_compo_composer"),
    "Puzzles, pavages, composer et décomposer un nombre sur image ; les jeux de construction se font en classe."),
  c("P5-Forme", P5, "Forme : cercle, triangle, rectangle, carré.", "complete",
    m("gs", "gs_forme_pareille", "gs_forme_trier", "gs_forme_classer", "gs_forme_nommer")),
  c("P5-Couleurs", P5, "Couleurs : blanc, noir, bleu, jaune.", "complete",
    [...m("ms", "ms_couleur_reconnaitre"), ...m("gs", "gs_couleur_classer")],
    "Le blanc et le noir arrivent à l'étoile 3 des couleurs de moyenne section."),
  c("P5-Nombres", P5, "Nombres : de 11 à 20.", "complete",
    [...m("gs", "gs_quantite_jusqu_a_20", "gs_rang_bande_20"), ...m("cp", "cp_entier_denombre", "cp_entier_lire_ecrire", "cp_suite_compter_avant")],
    "Au-delà du programme français de grande section : deux micros « pour aller plus loin », puis celles du CP."),
  c("P5-Distinction", P5, "Distinction : animaux, métiers, arbres.", "hors-coach", [], MONDE),
  c("P6-Volumes", P6, "Volumes : étroit, large.", "partielle",
    m("gs", "gs_contenance_ranger"), "Verre large, verre étroit : seulement à l'étoile 3 de cette micro."),
  c("P6-Poids", P6, "Poids : léger, lourd.", "complete",
    [...m("ms", "ms_masse_balance"), ...m("gs", "gs_masse_balance", "gs_masse_ranger", "gs_masse_pareil")]),
  c("P6-Mesure", P6, "Mesure : il y a de, autant de, vaut, ne vaut pas.", "complete",
    m("gs", "gs_quantite_autant", "gs_quantite_meme_nombre", "gs_quantite_plus_moins", "gs_quantite_comparer")),
  c("P6-Nombres", P6, "Nombres : multiples de 10 (10, 20, 30… 90).", "complete",
    m("cp", "cp_suite_2_5_10", "cp_calcul_dizaines_entieres"),
    "Les dizaines entières sont des micros du CP."),
  c("P6-Comparaison", P6, "Comparaison : de vieux (anciens) et de nouveaux outils.", "hors-coach", [], MONDE),
]);
