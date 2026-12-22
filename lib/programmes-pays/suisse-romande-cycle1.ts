// Suisse romande, CYCLE 1 (1re à 4e années HarmoS, 4 à 8 ans).
// Source OFFICIELLE : Plan d'études romand (PER), CIIP, version 3.0 d'août 2024,
// domaine MSN, discipline Mathématiques, objectifs MSN 11 à MSN 15.
// Site : https://portail.ciip.ch/per (ancien plandetudes.ch).
// Relevé le 25/10/2026 dans les tableaux « Progression des apprentissages »,
// lus par l'API publique du site :
//   https://per.ciip.ch/api/bdper/objectifs-apprentissage/{36,37,38,39,167}/tableau
// Deux colonnes seulement : « 1re – 2e années » et « 3e – 4e années ».
// 3-4H (6-8 ans, = CP-CE1) depuis le 25/10 ; 1-2H, l'école enfantine
// (4-6 ans, = MS-GS : nombres familiers jusqu'à 12, fréquentés jusqu'à 30,
// calcul de 0 à 10), depuis le 19/12/2026 : la maternelle du coach (PS, MS, GS)
// existe. Colonne « 1re – 2e années » des mêmes tableaux, relue le 19/12.
// Le temps calendaire (jours, mois, saisons) relève de SHS 12, pas de MSN :
// les micros gs_temps_* ne sont reliées qu'à la durée (MSN 14).
// Domaine numérique en 3-4H : 0 à 20 en 3H, 0 à 200 en 4H (MSN 13).
// Codes : objectif officiel + une lettre à nous.

import type { Classe } from "@/lib/tutor-v4/catalog";
import type { ContenuPays, Couverture, ProgrammePays, RenvoiMicro } from "./types";

const m = (classe: Classe, ...micros: string[]): RenvoiMicro[] =>
  micros.map((micro) => ({ classe, micro }));

const c = (
  code: string,
  domaine: string,
  texte: string,
  couverture: Couverture,
  micros: RenvoiMicro[],
  note?: string
): ContenuPays => ({ code, domaine, texte, couverture, micros, ...(note ? { note } : {}) });

const ESP = "MSN 11 — Espace";
const NB = "MSN 12 — Nombres";
const OP = "MSN 13 — Opérations";
const GM = "MSN 14 — Grandeurs et mesures";
const MOD = "MSN 15 — Modélisation";

export const SUISSE_1_2H: ProgrammePays = {
  pays: "suisse",
  cle: "1-2h",
  niveau: "1re – 2e années (1H-2H, cycle 1, école enfantine)",
  equivalentFrance: "gs",
  source: "https://portail.ciip.ch/per",
  version: "Plan d'études romand (CIIP), version 3.0 août 2024, MSN 11 à 15, colonne « 1re – 2e années », relevé le 19/12/2026",
  contenus: [
    c("MSN 11-a", ESP, "Manipuler, observer et reconnaître des formes géométriques simples : solides et formes planes ; reconnaître et nommer le rond, le carré, le rectangle, le triangle.", "complete",
      [...m("ps", "ps_forme_pareille"), ...m("ms", "ms_forme_pareille", "ms_forme_classer"), ...m("ms", "ms_solide_pareil", "ms_solide_roule"), ...m("gs", "gs_forme_pareille", "gs_forme_trier", "gs_forme_nommer", "gs_solide_nommer", "gs_solide_empreinte"), ...m("cp", "cp_solide_reconnaitre")]),
    c("MSN 11-b", ESP, "Classer des objets selon un critère (forme, taille, orientation…).", "complete",
      [...m("ps", "ps_forme_ranger"), ...m("ms", "ms_forme_classer", "ms_longueur_groupes"), ...m("gs", "gs_forme_trier", "gs_forme_classer")]),
    c("MSN 11-c", ESP, "Construire une forme plane ou un solide avec du matériel divers.", "partielle",
      [...m("ps", "ps_forme_assembler"), ...m("ms", "ms_forme_assembler"), ...m("gs", "gs_forme_assembler")],
      "Assembler des pièces (puzzles) se fait sur image ; construire un solide avec du matériel se fait en classe."),
    c("MSN 11-d", ESP, "Reproduire et réaliser des formes planes (frises, pavages…) ; poursuivre une frise de 2 ou 3 formes ; orienter une forme pour qu'elle s'insère dans un ensemble.", "complete",
      [...m("ps", "ps_motif_copier", "ps_motif_cache", "ps_forme_trou"), ...m("ms", "ms_motif_continuer", "ms_motif_intrus", "ms_motif_cache", "ms_forme_poser"), ...m("gs", "gs_motif_continuer", "gs_motif_cache", "gs_motif_intrus", "gs_motif_evolutif", "gs_motif_meme_regle", "gs_forme_assembler")]),
    c("MSN 11-e", ESP, "Découvrir et explorer l'espace ; s'orienter en variant les points de référence (son propre corps, d'autres personnes, d'autres objets).", "partielle",
      [...m("ps", "ps_espace_parcours"), ...m("gs", "gs_espace_gauche_droite", "gs_espace_fleches")],
      "Le coach montre des chemins et la gauche, la droite sur image ; l'exploration avec son corps se vit en classe."),
    c("MSN 11-f", ESP, "Déterminer sa position ou celle d'un objet (devant, derrière, à côté, sur, sous, entre, à l'intérieur, à l'extérieur…) selon différents points de repère.", "complete",
      [...m("ps", "ps_espace_position"), ...m("ms", "ms_espace_position"), ...m("gs", "gs_espace_position")]),
    c("MSN 12-a", NB, "Expérimenter les premiers nombres et leur signification par des exemples proches de l'enfant (nombre d'élèves, jours du mois…) ; nombres fréquentés jusqu'à environ 30.", "partielle",
      [...m("ms", "ms_quantite_chiffres", "ms_rang_premier_dernier", "ms_rang_compter"), ...m("gs", "gs_quantite_chiffres", "gs_temps_date", "gs_rang_premier_dernier", "gs_rang_compter", "gs_rang_sens")],
      "Nos micros de maternelle vont jusqu'à 10 ; les nombres jusqu'à 30 arrivent au CP."),
    c("MSN 12-b", NB, "Dénombrer une petite collection d'objets et exprimer oralement sa quantité (nombres familiers, jusqu'à 12).", "complete",
      [...m("ps", "ps_quantite_compter", "ps_quantite_doigts", "ps_quantite_associer"), ...m("ms", "ms_quantite_compter", "ms_quantite_sans_oublier", "ms_quantite_doigts", "ms_quantite_associer"), ...m("gs", "gs_quantite_denombrer", "gs_quantite_enumerer", "gs_quantite_doigts", "gs_quantite_associer")]),
    c("MSN 12-c", NB, "Estimer le nombre d'objets d'une collection par perception globale (nombres familiers).", "complete",
      [...m("ps", "ps_quantite_voir"), ...m("ms", "ms_quantite_voir"), ...m("gs", "gs_quantite_voir")]),
    c("MSN 12-d", NB, "Comparer deux collections ou constituer une collection ayant un nombre donné d'objets, par correspondance terme à terme.", "complete",
      [...m("ps", "ps_quantite_donner", "ps_comparer_chacun", "ps_comparer_plus_moins", "ps_comparer_pareil"), ...m("ms", "ms_quantite_donner", "ms_comparer_autant", "ms_comparer_plus_moins", "ms_comparer_meme"), ...m("gs", "gs_quantite_constituer", "gs_quantite_autant", "gs_quantite_plus_moins", "gs_quantite_meme_nombre")]),
    c("MSN 12-e", NB, "Augmenter et diminuer le nombre d'objets d'une collection (nombres familiers).", "complete",
      [...m("ps", "ps_quantite_encore_un", "ps_compo_composer"), ...m("ms", "ms_quantite_un_de_plus", "ms_compo_composer", "ms_compo_decomposer"), ...m("gs", "gs_quantite_un_de_plus", "gs_compo_composer", "gs_compo_decomposer", "gs_compo_cinq", "gs_compo_doubles")]),
    c("MSN 12-f", NB, "Mémoriser la suite numérique (nombres fréquentés).", "complete",
      [...m("ps", "ps_quantite_comptine"), ...m("ms", "ms_comptine_apres", "ms_rang_bande"), ...m("gs", "gs_comptine_apres", "gs_comptine_rebours", "gs_comptine_deux", "gs_rang_bande"), ...m("cp", "cp_suite_compter_avant")]),
    c("MSN 12-g", NB, "Utiliser les nombres familiers pour dénombrer et comparer des collections organisées (dés, dominos…) ou non organisées.", "complete",
      [...m("ms", "ms_comparer_compter", "ms_rang_avancer"), ...m("gs", "gs_quantite_comparer", "gs_quantite_ranger", "gs_rang_avancer")]),
    c("MSN 13-a", OP, "Résoudre des problèmes additifs et soustractifs (EEE, ETE) de 0 à 10, sans formalisation, en jouant la situation, en dessinant ou avec du matériel.", "complete",
      [...m("ps", "ps_pb_ajout", "ps_pb_retrait"), ...m("ms", "ms_pb_tout", "ms_pb_retrait", "ms_pb_chapeau"), ...m("gs", "gs_pb_reunion", "gs_pb_ajout", "gs_pb_retrait", "gs_pb_manque", "gs_pb_ecart", "gs_pb_depart")]),
    c("MSN 13-b", OP, "Utiliser le recomptage.", "complete",
      m("gs", "gs_calcul_surcompter")),
    c("MSN 14-a", GM, "Expérimenter avec différents matériaux (eau, sable, bâtons, carrelages, planches…).", "hors-coach", [], "Manipulation en classe."),
    c("MSN 14-b", GM, "Approche perceptive de quelques grandeurs par manipulation (longueur, aire, volume, masse, temps).", "partielle",
      [...m("ps", "ps_longueur_comparer"), ...m("ms", "ms_longueur_comparer", "ms_masse_balance"), ...m("ms", "ms_contenance_comparer"), ...m("gs", "gs_longueur_comparer", "gs_masse_balance", "gs_temps_duree", "gs_contenance_ranger")],
      "Longueur, masse, durée et contenance (plein, vide, le plus rempli) ; l'aire n'a pas de micro en maternelle."),
    c("MSN 14-c", GM, "Comparer directement deux ou plusieurs objets selon une grandeur : longueur, aire, volume, masse.", "partielle",
      [...m("ps", "ps_longueur_pareil", "ps_longueur_escalier"), ...m("ms", "ms_longueur_groupes", "ms_longueur_ranger"), ...m("ps", "ps_contenance_plein_vide"), ...m("ms", "ms_contenance_comparer"), ...m("gs", "gs_longueur_ranger", "gs_longueur_temoin", "gs_masse_ranger", "gs_masse_pareil", "gs_contenance_ranger")],
      "Longueurs, masses et contenances ; pas de comparaison d'aires."),
    c("MSN 11-14", MOD, "Résolution de problèmes (espace, nombres, additions, mesures) : tri des informations, démarche, essais, vérification, communication orale.", "hors-coach", []),
    c("MSN 15", MOD, "Représenter des phénomènes ou des situations mathématiques : « cet objectif n'est pas travaillé pour lui-même ».", "hors-coach", []),
  ],
};

export const SUISSE_3_4H: ProgrammePays = {
  pays: "suisse",
  cle: "3-4h",
  niveau: "3e – 4e années (3H-4H, cycle 1)",
  equivalentFrance: "cp",
  source: "https://portail.ciip.ch/per",
  version: "Plan d'études romand (CIIP), version 3.0 août 2024, MSN 11 à 15, relevé le 25/10/2026",
  contenus: [
    c("MSN 11-a", ESP, "Manipuler, observer, reconnaître, décrire et nommer des formes géométriques simples : solides et formes planes.", "complete",
      [...m("cp", "cp_figure_reconnaitre", "cp_figure_decrire", "cp_solide_reconnaitre", "cp_solide_faces", "cp_figure_defi"), ...m("ce1", "ce1_figure_reconnaitre", "ce1_solide_nommer", "ce1_figure_decrire", "ce1_figure_defi")]),
    c("MSN 11-b", ESP, "Composer une surface élémentaire à partir d'autres surfaces élémentaires ; construire une forme plane ou un solide avec du matériel (plots, mosaïque…).", "partielle",
      [...m("cp", "cp_reperage_assemblage"), ...m("ce1", "ce1_espace_assemblages", "ce1_solide_construire"), ...m("gs", "gs_forme_assembler")],
      "Construire un solide est travaillé sur image ; composer une surface est approché par les puzzles et pavages de grande section (gs_forme_assembler)."),
    c("MSN 11-c", ESP, "Classer des objets selon deux critères (forme, taille, orientation…).", "partielle",
      m("ce1", "ce1_tri_critere", "ce1_tri_ensembles"), "L'orientation n'est pas un critère de nos tris ; le tableau à double entrée de formes n'existe pas."),
    c("MSN 11-d", ESP, "Observer « ce qui change » et « ce qui ne change pas » lors de transformations géométriques ; reproduire et réaliser des formes planes (frises, pavages…).", "partielle",
      [...m("cp", "cp_algo_suite_logique", "cp_figure_tracer"), ...m("ce1", "ce1_figure_construire"), ...m("gs", "gs_motif_continuer", "gs_motif_meme_regle", "gs_forme_assembler")], "Frises : les motifs de grande section ; pavages : gs_forme_assembler ; pas d'observation d'une transformation."),
    c("MSN 11-e", ESP, "Situer sa position ou celle d'un objet (devant, derrière, sur, sous, entre, à gauche, à droite…) selon différents repères ; décrire un trajet (départ, arrivée, directions, repères) ; code personnel pour mémoriser un itinéraire.", "complete",
      [...m("cp", "cp_reperage_vocabulaire", "cp_reperage_gauche_droite", "cp_reperage_deplacement", "cp_reperage_quadrillage", "cp_reperage_defi", "cp_algo_deplacement", "cp_algo_instruction", "cp_algo_defi"), ...m("ce1", "ce1_espace_positions", "ce1_reperage_deplacement", "ce1_algo_deplacement", "ce1_espace_situer", "ce1_espace_representation", "ce1_reperage_cases_noeuds", "ce1_reperage_coordonnees", "ce1_reperage_defi")]),
    c("MSN 12-a", NB, "Dénombrer une collection par comptage organisé, par groupements de 10 ; estimer le nombre d'objets par perception globale.", "partielle",
      [...m("cp", "cp_entier_denombre", "cp_entier_dizaine_unite"), ...m("ce1", "ce1_entier_denombrer"), ...m("gs", "gs_quantite_voir")],
      "L'estimation globale n'est travaillée que d'un coup d'œil, sur de petites quantités (gs_quantite_voir)."),
    c("MSN 12-b", NB, "Comparer des collections ou constituer une collection d'un nombre donné (terme à terme, dénombrement, estimation).", "complete",
      [...m("cp", "cp_entier_construire_collection", "cp_entier_comparer"), ...m("gs", "gs_quantite_autant", "gs_quantite_constituer")]),
    c("MSN 12-c", NB, "Produire le nombre plus grand ou plus petit d'une unité ; compter et décompter de 1 en 1, de 10 en 10 à partir d'un nombre ; compter de 2 en 2, de 5 en 5 à partir de 0.", "complete",
      [...m("cp", "cp_suite_compter_avant", "cp_suite_compter_arriere", "cp_suite_2_5_10", "cp_calcul_plus_moins_1_2_10", "cp_suite_defi"), ...m("ce1", "ce1_suite_pas", "ce1_suite_10_100")]),
    c("MSN 12-d", NB, "Reconnaître quelques suites numériques (pair, impair…).", "complete",
      [...m("ce1", "ce1_nombre_parite", "ce1_suite_continuer", "ce1_suite_defi"), ...m("cp", "cp_suite_completer")]),
    c("MSN 12-e", NB, "Passer du mot-nombre (oral ou écrit) à l'écriture chiffrée et à la décomposition en unités et dizaines, et inversement (0 à 200).", "complete",
      [...m("cp", "cp_entier_lire_ecrire", "cp_entier_decomposer", "cp_entier_representations"), ...m("ce1", "ce1_entier_lire_ecrire", "ce1_entier_centaines", "ce1_entier_decomposer", "ce1_entier_valeur_position", "ce1_entier_representations")]),
    c("MSN 12-f", NB, "Comparer, classer, encadrer, intercaler des nombres.", "complete",
      [...m("cp", "cp_entier_ordonner", "cp_entier_droite", "cp_entier_defi"), ...m("ce1", "ce1_entier_comparer", "ce1_entier_encadrer", "ce1_entier_ordonner", "ce1_entier_expressions", "ce1_entier_droite", "ce1_entier_defi")]),
    c("MSN 13-a", OP, "Traduire les données d'un problème en additions et soustractions.", "complete",
      [...m("cp", "cp_probleme_additif", "cp_probleme_soustractif", "cp_probleme_schema", "cp_probleme_identifier", "cp_probleme_reponse", "cp_probleme_deux_etapes", "cp_probleme_defi", "cp_add_sens", "cp_sous_sens"), ...m("ce1", "ce1_probleme_add_sous", "ce1_probleme_comparaison", "ce1_probleme_deux_etapes", "ce1_probleme_operation", "ce1_probleme_reponse", "ce1_probleme_schema", "ce1_probleme_defi")]),
    c("MSN 13-b", OP, "Approche de la multiplication par des situations-problèmes : itération (5+5+5), produit cartésien (3×5).", "complete",
      [...m("cp", "cp_mult_sens", "cp_probleme_multiplicatif"), ...m("ce1", "ce1_multiplication_sens", "ce1_probleme_multiplicatif", "ce1_multiplication_symbole", "ce1_multiplication_calculer", "ce1_multiplication_defi"), ...m("ce2", "ce2_probleme_produit_cartesien")]),
    c("MSN 13-c", OP, "Surcomptage ; calcul réfléchi avec un support (bande numérique, tableau des nombres), répertoire mémorisé, calculatrice ; propriétés de la numération et de l'addition (commutativité, associativité, élément neutre).", "complete",
      [...m("cp", "cp_add_calculer", "cp_calcul_complement_dizaine", "cp_calcul_ajouter_deux_nombres", "cp_sous_calculer", "cp_calcul_ajouter_9", "cp_calcul_dizaines_entieres", "cp_calcul_soustraire_dizaine", "cp_add_sous_ligne", "cp_signe_egal", "cp_calcul_defi", "cp_add_sous_defi"), ...m("ce1", "ce1_calcul_dizaines_centaines", "ce1_calcul_ajouter_9_19_29_39", "ce1_calcul_complements_100", "ce1_calcul_soustraire_9", "ce1_calcul_soustraire_inferieur_9", "ce1_calcul_moitie_nombre_pair", "ce1_add_sous_complement", "ce1_calcul_defi", "ce1_add_sous_defi"), ...m("gs", "gs_calcul_surcompter")]),
    c("MSN 13-d", OP, "Mémoriser le répertoire additif (0+0 à 9+9) et soustractif (0−0 à 10−10).", "complete",
      [...m("cp", "cp_calcul_tables_addition", "cp_calcul_complements_10", "cp_calcul_doubles", "cp_calcul_moitie"), ...m("ce1", "ce1_calcul_tables_addition", "ce1_calcul_doubles_moities")]),
    c("MSN 13-e", OP, "Anticiper le résultat d'un calcul.", "complete",
      m("ce1", "ce1_add_sous_estimer")),
    c("MSN 14-a", GM, "Expérimenter avec différents matériaux (eau, sable, bâtons, carrelages…).", "hors-coach", [], "Manipulation en classe."),
    c("MSN 14-b", GM, "Organiser un mesurage, choisir une unité (conventionnelle ou non) et une procédure (longueur, aire, volume, masse, temps) ; estimer longueurs et aires en reportant ou en recouvrant avec une unité.", "partielle",
      [...m("cp", "cp_longueur_mesurer_unite", "cp_longueur_regle", "cp_masse_contenance_estimer", "cp_longueur_m_cm"), ...m("ce1", "ce1_longueur_choisir_unite", "ce1_longueur_estimer", "ce1_longueur_unites", "ce1_longueur_mesurer_cm_m", "ce1_longueur_references", "ce1_duree_lire_heure_demi", "ce1_duree_positionner_aiguilles", "ce1_duree_unites_h_min", "ce1_duree_calculer_simple", "ce1_duree_defi")],
      "L'aire par recouvrement (pavage d'une surface par une unité) n'a pas de micro avant le CM1."),
    c("MSN 14-c", GM, "Comparer directement ou indirectement et classer des objets selon une grandeur (longueur, aire, volume, masse) ; relier grandeurs perçues et mesurées.", "complete",
      [...m("cp", "cp_longueur_comparer", "cp_masse_comparer", "cp_longueur_lexique", "cp_longueur_defi"), ...m("ce1", "ce1_longueur_comparer", "ce1_masse_comparer", "ce1_masse_soupeser", "ce1_longueur_defi"), ...m("ce2", "ce2_contenance_comparer"), ...m("cm1", "aire_unite")]),
    c("MSN 11-14", MOD, "Résolution de problèmes (espace, nombres, additions, mesures) : démarche, essais, vérification, communication.", "hors-coach", []),
    c("MSN 15", MOD, "Représenter des phénomènes ou des situations mathématiques : « cet objectif n'est pas travaillé pour lui-même ».", "hors-coach", []),
  ],
};
