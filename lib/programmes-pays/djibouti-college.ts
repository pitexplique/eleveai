// Djibouti : enseignement moyen, 6e à 9e année de l'enseignement fondamental
// (notre collège : 6e année = 6e, 9e année = 3e ; brevet de l'enseignement
// fondamental en fin de 9e année).
// Source GOUVERNEMENTALE : « Curriculum de mathématiques de 1re année à 9e
// année », République de Djibouti, ministère de l'Éducation nationale et de la
// Formation professionnelle (MENFOP), Centre de recherche, d'information et de
// production de l'Éducation nationale (CRIPEN, l'établissement public du
// ministère chargé des programmes et des manuels). 61 pages, page « Curricula
// Fondamental » du site du CRIPEN :
//   https://cripen.dj/index.php/curricula-de-base/
//   https://cripen.dj/wp-content/uploads/2025/05/Curricula-maths-Fondamental.pdf
// Relevé le 25/12/2026.
// ⚠ Deux niveaux de détail dans ce document :
//   - 6e année : programme détaillé (pages 48 à 61), colonnes « Contenus » et
//     « Savoirs et savoir-faire » ; la matrice le suit chapitre par chapitre ;
//   - 7e, 8e, 9e années : le document ne donne que le TABLEAU DE PROGRESSION
//     (pages 18 à 26), un titre par notion et par année, sans savoir-faire.
//     Les lignes de ces trois classes reprennent ces titres ; à resserrer quand
//     le programme détaillé sera publié. Pour la 8e et la 9e année, le tableau
//     ne dit rien des statistiques, des probabilités ni des fonctions (lignes
//     présentes mais vides) : la matrice n'en dit rien non plus.
//   - Ligne « Transformations » du tableau : une seule case couvre 7e-9e
//     (« Symétrie centrale Translations ? Agrandissement et réduction ») ; lue
//     ici comme symétrie centrale en 7e, translations en 8e, agrandissement et
//     réduction en 9e.
// Langue : curriculum rédigé en FRANÇAIS.
// Très proche des programmes français de 2008-2016 (six compétences : chercher,
// modéliser, représenter, raisonner, calculer, communiquer ; algorithmique et
// programmation par blocs dès la 6e année). Rien de commun avec la famille HPM :
// la matrice ivoirienne sert peu, les micros du coach tombent presque toutes
// dans la classe française de même rang.
//
// Fin de ligne : d'où vient la ligne, par rapport à la matrice ivoirienne :
//   « = CI … »  renvois repris tels quels d'une ligne ivoirienne ;
//   « ~ CI … »  renvois repris d'une ligne ivoirienne, retouchés ;
//   « neuf »    ligne écrite de zéro.

import type { Classe } from "@/lib/tutor-v4/catalog";
import type { ProgrammePays, RenvoiMicro } from "./types";

const m = (classe: Classe, ...micros: string[]): RenvoiMicro[] =>
  micros.map((micro) => ({ classe, micro }));

const NOMBRES = "Nombres et calcul";
const DONN = "Grandeurs et organisation des données";
const GEO = "Géométrie";
const ALGO = "Algorithmique et programmation";

const SOURCE = "https://cripen.dj/index.php/curricula-de-base/";
const VERSION = "Curriculum de mathématiques de 1re année à 9e année, MENFOP / CRIPEN (fichier mis en ligne en mai 2025)";

export const DJIBOUTI_6E: ProgrammePays = {
  pays: "djibouti",
  cle: "6e-annee",
  niveau: "6e année (enseignement moyen)",
  equivalentFrance: "6e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "6-N1", domaine: NOMBRES, // neuf
      texte: "Nombres entiers et décimaux : valeur des chiffres selon leur rang, écriture en lettres, ℕ et 𝔻, écriture décimale et fraction décimale ; comparer, ranger, encadrer, intercaler ; demi-droite graduée, abscisse ; valeur approchée décimale par défaut ou par excès.",
      couverture: "complete",
      micros: m("6e", "entier_lire_ecrire", "entier_rang", "decimal_lire_ecrire", "decimal_rang", "decimal_comparer", "decimal_encadrer", "decimal_arrondir", "abscisse_lire", "abscisse_placer"),
    },
    {
      code: "6-N2", domaine: NOMBRES, // neuf
      texte: "Addition, soustraction et multiplication de nombres décimaux (calcul mental, posé, instrumenté) ; multiplier par 10, 100, 1 000 et par 0,1 ; 0,01 ; 0,001 ; ordre de grandeur d'un résultat.",
      couverture: "complete",
      micros: m("6e", "decimal_additionner", "decimal_multiplier", "decimal_multiplier_decimaux", "entier_strategie_mentale"),
    },
    {
      code: "6-N3", domaine: NOMBRES, // neuf
      texte: "Division : division euclidienne (dividende, diviseur, quotient, reste, a = bq + r), interpréter quotient et reste ; quotient décimal, division d'un décimal par un entier ; priorités dans un calcul en ligne, avec ou sans parenthèses.",
      couverture: "complete",
      micros: [
        ...m("6e", "entier_division_posee", "entier_division_mentale", "decimal_diviser_par_entier"),
        ...m("cm2", "calcul_priorite"),
      ],
    },
    {
      code: "6-N4", domaine: NOMBRES, // ~ CI 6e C1-L3
      texte: "Fractions : quotients égaux (deux écritures fractionnaires d'un même nombre), additionner et soustraire deux fractions de même dénominateur.",
      couverture: "complete",
      micros: m("6e", "fraction_lire_ecrire", "fraction_egale", "fraction_decimal", "fraction_additionner"),
    },
    {
      code: "6-D1", domaine: DONN, // ~ CI 6e C2-L1
      texte: "Proportionnalité : reconnaître une situation de proportionnalité ou non, passage par l'unité, propriétés de linéarité ; tableau de proportionnalité ; proportion, pourcentage.",
      couverture: "complete",
      micros: m("6e", "prop_reconnaitre", "prop_table", "prop_coeff", "prop_direct", "pourcentage_comprendre", "pourcentage_calcul_simple"),
    },
    {
      code: "6-D2", domaine: DONN, // neuf
      texte: "Statistiques : organiser des données en tableaux (deux lignes, double entrée) ; lire et interpréter diagrammes en bâtons, circulaires, demi-circulaires, graphiques cartésiens ; construire un diagramme en bâtons, un graphique ; tableur.",
      couverture: "complete",
      micros: m("6e", "stat_construire_tableau", "stat_donnee_lire_tableau", "stat_donnee_lire_graphique", "stat_donnee_lire_circulaire", "stat_donnee_prelever", "stat_donnee_interpreter"),
    },
    {
      code: "6-G1", domaine: GEO, // ~ CI 6e C3-L1 + C3-L3
      texte: "Points, droites, segments : appartenance, points alignés, demi-droite, milieu, report de longueurs ; cercle (centre, rayon, diamètre, corde), caractérisation des points du cercle ; triangle construit à partir de ses trois côtés ; droites parallèles et perpendiculaires.",
      couverture: "complete",
      micros: [
        ...m("cm2", "droite_reconnaitre", "droite_parallele", "droite_perpendiculaire", "droite_tracer"),
        ...m("6e", "distance_definition", "distance_milieu", "cercle_vocabulaire", "cercle_ensemble", "cercle_distance"),
        ...m("5e", "triangle_construire"),
      ],
    },
    {
      code: "6-G2", domaine: GEO, // = CI 6e C3-L4
      texte: "Angles : reproduire, comparer ; angle nul, aigu, droit, obtus, plat, saillant, rentrant, plein ; notation ; mesurer et construire au rapporteur.",
      couverture: "complete",
      micros: m("6e", "angle_reconnaitre", "angle_droit", "angle_comparer", "angle_mesurer", "angle_tracer", "bissectrice_definition", "bissectrice_construire", "bissectrice_defi"),
    },
    {
      code: "6-G3", domaine: GEO, // ~ CI 6e C3-L6
      texte: "Quadrilatères et triangles : propriétés des côtés, des angles, des diagonales du rectangle, du losange, du carré ; les reproduire, les construire ; triangles isocèle, équilatéral, rectangle.",
      couverture: "complete",
      micros: [
        ...m("5e", "para_particuliers", "para_diagonales"),
        ...m("6e", "triangle_type_cote", "triangle_type_angle", "triangle_defi"),
      ],
    },
    {
      code: "6-G4", domaine: GEO, // ~ CI 6e C3-L2
      texte: "Médiatrice d'un segment : définition, tracé à la règle et à l'équerre, propriété d'équidistance et réciproque, tracé au compas ; perpendiculaire à une droite passant par un point, au compas.",
      couverture: "complete",
      micros: m("6e", "mediatrice_definition", "mediatrice_construire", "mediatrice_propriete", "mediatrice_defi"),
    },
    {
      code: "6-G5", domaine: GEO, // neuf
      texte: "Périmètre et aire : comparer et calculer le périmètre d'un polygone, changements d'unités ; périmètre du cercle ; différencier aire et périmètre ; aire du rectangle, du carré, du losange, du triangle rectangle ; figures décomposables.",
      couverture: "complete",
      micros: [
        ...m("6e", "aire_perimetre_comprendre", "aire_perimetre_carre", "aire_perimetre_rectangle", "aire_perimetre_figure", "aire_perimetre_probleme", "aire_rectangle", "aire_carre", "cercle_perimetre"),
        ...m("cm2", "aire_triangle_rectangle"),
        ...m("5e", "aire_losange"),
      ],
    },
    {
      code: "6-G6", domaine: GEO, // ~ CI 6e C3-L7
      texte: "Parallélépipède rectangle : fabriquer ou reconnaître à partir de ses dimensions, d'un patron, d'une perspective cavalière ; faces, arêtes, sommets ; patron sans quadrillage ; volume (1 L = 1 dm³, unités de volume).",
      couverture: "complete",
      micros: [
        ...m("cm2", "solide_sommet_arete_face", "solide_patron"),
        ...m("6e", "patron_pave_dimensions", "vision_representation"),
        ...m("5e", "volume_pave"),
      ],
    },
    {
      code: "6-G7", domaine: GEO, // ~ CI 5e C3-L7
      texte: "Symétrie axiale : axe de symétrie d'une figure, figures symétriques par rapport à une droite ; construire le symétrique point par point (pliage, quadrillage, instruments) ; conservation des longueurs, des angles, de l'alignement, des aires ; médiatrice et bissectrice comme axes de symétrie.",
      couverture: "complete",
      micros: m("6e", "sym_reconnaitre", "sym_point", "sym_figure", "sym_propriete", "sym_axe", "sym_defi"),
    },
    {
      code: "6-A1", domaine: ALGO, // neuf
      texte: "Algorithme de déplacement ou de construction géométrique : exécuter, remettre en ordre, compléter, modifier, corriger une suite d'instructions ; programmer par blocs : boucle « répéter », condition « si », actions déclenchées par des évènements.",
      couverture: "complete",
      micros: [
        ...m("6e", "algo_sequence", "algo_deplacement", "algo_repetition", "algo_lire_programme", "algo_figure", "algo_defi"),
        ...m("5e", "algo_evenement", "algo_test_condition"),
      ],
    },
  ],
};

export const DJIBOUTI_7E: ProgrammePays = {
  pays: "djibouti",
  cle: "7e-annee",
  niveau: "7e année (enseignement moyen)",
  equivalentFrance: "5e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "7-N1", domaine: NOMBRES, // ~ CI 6e C1-L2
      texte: "Nombres relatifs : ordre, repérage sur une droite graduée.",
      couverture: "complete",
      micros: m("5e", "relatif_lire", "relatif_signe", "relatif_oppose", "relatif_comparer", "relatif_placer"),
    },
    {
      code: "7-N2", domaine: NOMBRES, // neuf
      texte: "Nombre binaire.",
      couverture: "absente",
      micros: [],
      note: "Aucune micro sur l'écriture binaire au collège.",
    },
    {
      code: "7-N3", domaine: NOMBRES, // ~ CI 5e C1-L3
      texte: "Opérations sur les fractions de dénominateurs différents (positives) ; priorités de la multiplication et de la division dans un enchaînement de calculs.",
      couverture: "complete",
      micros: [
        ...m("5e", "fraction_simplifier", "fraction_comparer", "fraction_additionner", "fraction_multiplier"),
        ...m("4e", "fraction_additionner"),
        ...m("cm2", "calcul_priorite"),
      ],
    },
    {
      code: "7-N4", domaine: NOMBRES, // neuf
      texte: "Calcul littéral : réduire, ordonner, produire une expression ; vérifier une égalité ou une inégalité ; développer et factoriser.",
      couverture: "complete",
      micros: [
        ...m("5e", "litteral_expression_comprendre", "litteral_substituer"),
        ...m("4e", "litteral_expression_reduire", "litteral_distributivite_simple", "litteral_facteur_commun", "equation_verifier"),
      ],
    },
    {
      code: "7-D1", domaine: DONN, // ~ CI 5e C2-L1
      texte: "Proportionnalité : produit en croix, échelle.",
      couverture: "complete",
      micros: [
        ...m("5e", "prop_quatrieme"),
        ...m("4e", "prop_relation"),
        ...m("6e", "echelle_distance_reelle", "echelle_distance_plan"),
      ],
    },
    {
      code: "7-D2", domaine: DONN, // ~ CI 5e C2-L2
      texte: "Statistiques : calcul des effectifs et des fréquences ; diagramme circulaire et semi-circulaire.",
      couverture: "complete",
      micros: [
        ...m("5e", "stat_donnee_organiser", "stat_effectif_frequence", "stat_representer"),
        ...m("6e", "stat_donnee_lire_circulaire"),
      ],
    },
    {
      code: "7-G1", domaine: GEO, // ~ CI 5e C3-L3
      texte: "Quadrilatères : propriétés des côtés, des angles, des diagonales ; triangles : caractérisation (côtés, angles), inégalité triangulaire ; cercle : caractérisation, corde, cercle circonscrit.",
      couverture: "complete",
      micros: [
        ...m("5e", "para_reconnaitre", "para_cotes_angles", "para_diagonales", "para_particuliers", "triangle_nature", "triangle_construire"),
        ...m("6e", "distance_inegalite", "circonscrit_concourantes", "circonscrit_construire"),
      ],
    },
    {
      code: "7-G2", domaine: GEO, // ~ CI 5e C3-L1
      texte: "Angles : angles adjacents, bissectrice ; somme des angles d'un triangle ; caractérisation angulaire du parallélisme.",
      couverture: "complete",
      micros: [
        ...m("5e", "angle_paires", "angle_paralleles", "triangle_somme_angle"),
        ...m("6e", "angle_relations", "bissectrice_construire", "triangle_angle_manquant"),
      ],
    },
    {
      code: "7-G3", domaine: GEO, // neuf
      texte: "Droites du triangle : bissectrices, médianes, hauteurs, médiatrices.",
      couverture: "complete",
      micros: [
        ...m("4e", "triangle_droites", "mediane_triangle"),
        ...m("6e", "mediatrice_construire", "bissectrice_construire"),
      ],
    },
    {
      code: "7-G4", domaine: GEO, // neuf
      texte: "Aires : aire d'un parallélogramme, d'un triangle, d'un disque.",
      couverture: "complete",
      micros: [
        ...m("5e", "aire_parallelogramme", "aire_triangle"),
        ...m("3e", "aire_disque"),
      ],
    },
    {
      code: "7-G5", domaine: GEO, // = CI 6e C3-L8
      texte: "Symétrie centrale.",
      couverture: "complete",
      micros: m("5e", "sym_centrale_reconnaitre", "sym_centrale_point", "sym_centrale_figure", "sym_centrale_propriete"),
    },
    {
      code: "7-G6", domaine: GEO, // ~ CI 5e C3-L6
      texte: "Solides : prisme droit, cylindre de révolution ; calcul de volume.",
      couverture: "complete",
      micros: m("5e", "volume_prisme", "volume_cylindre", "patron_prisme_cylindre"),
    },
  ],
};

export const DJIBOUTI_8E: ProgrammePays = {
  pays: "djibouti",
  cle: "8e-annee",
  niveau: "8e année (enseignement moyen)",
  equivalentFrance: "4e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "8-N1", domaine: NOMBRES, // ~ CI 5e C1-L2
      texte: "Addition, soustraction, multiplication, division des nombres relatifs.",
      couverture: "complete",
      micros: [
        ...m("5e", "relatif_addition", "relatif_soustraction", "relatif_calcul"),
        ...m("4e", "relatif_multiplication", "relatif_division"),
      ],
    },
    {
      code: "8-N2", domaine: NOMBRES, // ~ CI 4e C1-L1
      texte: "Puissances d'exposant entier relatif ; notation scientifique.",
      couverture: "complete",
      micros: m("4e", "puissance_comprendre", "puissance_calculer", "puissance_exposant_negatif", "puissance_dix", "puissance_notation_scientifique", "puissance_calcul"),
    },
    {
      code: "8-N3", domaine: NOMBRES, // ~ CI 4e C1-L3
      texte: "Calcul littéral : substitution par des valeurs numériques ; réduction, développement et factorisation.",
      couverture: "complete",
      micros: m("4e", "litteral_expression_substituer", "litteral_expression_reduire", "litteral_distributivite_simple", "litteral_distributivite_double", "litteral_distributivite_reduire", "litteral_facteur_commun", "litteral_factoriser_simple"),
    },
    {
      code: "8-N4", domaine: NOMBRES, // ~ CI 4e C1-L4
      texte: "Résoudre une équation du premier degré à une inconnue.",
      couverture: "complete",
      micros: m("4e", "equation_reconnaitre", "equation_traduire", "equation_resoudre_simple", "equation_resoudre_reduction", "equation_verifier", "equation_probleme"),
    },
    {
      code: "8-D1", domaine: DONN, // neuf
      texte: "Pourcentage : augmentation et réduction.",
      couverture: "complete",
      micros: m("4e", "prop_pourcentage", "prop_pourcentage_mental", "prop_evolution"),
    },
    {
      code: "8-G1", domaine: GEO, // neuf
      texte: "Théorème de Pythagore.",
      couverture: "complete",
      micros: m("4e", "pythagore_reconnaitre", "pythagore_calculer_hypotenuse", "pythagore_calculer_cote", "pythagore_reciproque_verifier", "pythagore_reciproque_conclure", "pythagore_defi"),
    },
    {
      code: "8-G2", domaine: GEO, // ~ CI 3e C3-L1
      texte: "Cosinus d'un angle.",
      couverture: "complete",
      micros: m("3e", "trigo_triangle_rectangle", "trigo_cosinus", "trigo_calculer_longueur", "trigo_calculer_angle"),
      note: "Chez nous en 3e.",
    },
    {
      code: "8-G3", domaine: GEO, // ~ CI 3e C3-L2
      texte: "Théorème de Thalès.",
      couverture: "complete",
      micros: m("3e", "thales_configuration", "thales_rapport", "thales_calculer_longueur"),
    },
    {
      code: "8-G4", domaine: GEO, // ~ CI 4e C3-L6
      texte: "Translations.",
      couverture: "complete",
      micros: m("4e", "sym_translation", "sym_transformation_propriete"),
      note: "Lecture d'une case commune à trois années du tableau : à confirmer.",
    },
    {
      code: "8-G5", domaine: GEO, // ~ CI 3e C3-L7
      texte: "Solides : pyramide, cône de révolution ; calcul de volume.",
      couverture: "complete",
      micros: m("4e", "patron_pyramide", "volume_pyramide", "volume_cone"),
    },
  ],
};

export const DJIBOUTI_9E: ProgrammePays = {
  pays: "djibouti",
  cle: "9e-annee",
  niveau: "9e année (brevet de l'enseignement fondamental)",
  equivalentFrance: "3e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "9-N1", domaine: NOMBRES, // ~ CI 3e C1-L2
      texte: "Racine carrée d'un nombre positif ; produit et quotient de deux radicaux.",
      couverture: "complete",
      micros: [
        ...m("3e", "entier_racine_comprendre", "entier_racine_carre_parfait", "entier_racine_calculer", "entier_racine_encadrer"),
        ...m("seconde", "racine_produit", "racine_simplification"),
      ],
      note: "Les règles sur les produits et quotients de radicaux sont en seconde chez nous.",
    },
    {
      code: "9-N2", domaine: NOMBRES, // neuf
      texte: "Puissances (approfondissement) ; diviseurs communs à deux entiers, PGCD.",
      couverture: "complete",
      micros: [
        ...m("3e", "entier_puissance_calcul", "entier_puissance_ecriture_scientifique", "entier_multiple_diviseur", "entier_decomposer_facteur", "entier_pgcd_ppcm"),
        ...m("cm2", "entier_diviseurs_communs"),
      ],
    },
    {
      code: "9-N3", domaine: NOMBRES, // ~ CI 4e C1-L2
      texte: "Opérations sur les nombres relatifs en écriture fractionnaire (approfondissement sur les relatifs et les fractions).",
      couverture: "complete",
      micros: m("4e", "fraction_rationnel", "fraction_additionner", "fraction_multiplier", "fraction_inverse", "fraction_diviser", "relatif_calcul"),
    },
    {
      code: "9-N4", domaine: NOMBRES, // ~ CI 3e C1-L1
      texte: "Calcul littéral : factorisation, identités remarquables.",
      couverture: "complete",
      micros: [
        ...m("3e", "litteral_developper", "litteral_factoriser", "litteral_identite"),
        ...m("4e", "litteral_identite_developper", "litteral_identite_reconnaitre", "litteral_identite_choisir"),
      ],
    },
    {
      code: "9-N5", domaine: NOMBRES, // ~ CI 3e C1-L4 + C1-L5
      texte: "Équation, inéquation, équations produits ; système de deux équations à deux inconnues.",
      couverture: "complete",
      micros: [
        ...m("3e", "equation_resoudre_simple", "equation_resoudre_developper", "equation_produit_nul", "equation_probleme"),
        ...m("4e", "inequation_college"),
        ...m("seconde", "inequation_resoudre", "droite_systeme"),
      ],
      note: "Inéquations et systèmes : micros de 4e et de seconde.",
    },
    {
      code: "9-G1", domaine: GEO, // ~ CI 3e C3-L1
      texte: "Trigonométrie : cosinus, sinus et tangente.",
      couverture: "complete",
      micros: m("3e", "trigo_triangle_rectangle", "trigo_cosinus", "trigo_sinus", "trigo_tangente", "trigo_choisir_rapport", "trigo_calculer_longueur", "trigo_calculer_angle", "trigo_defi"),
    },
    {
      code: "9-G2", domaine: GEO, // = CI 3e C3-L2
      texte: "Théorème de Thalès (suite).",
      couverture: "complete",
      micros: [...m("3e", "thales_configuration", "thales_rapport", "thales_calculer_longueur", "thales_reciproque", "thales_rediger"), ...m("4e", "thales_reciproque_verifier", "thales_reciproque_conclure", "thales_defi")],
    },
    {
      code: "9-G3", domaine: GEO, // neuf
      texte: "Polygones réguliers.",
      couverture: "complete",
      micros: m("5e", "polygone_regulier_reconnaitre", "polygone_regulier_angles", "polygone_regulier_aire"),
    },
    {
      code: "9-G4", domaine: GEO, // = CI 3e C3-L3
      texte: "Angle inscrit dans un cercle et angle au centre.",
      couverture: "complete",
      micros: m("3e", "angle_inscrit_centre", "angles_inscrits_meme_arc"),
    },
    {
      code: "9-G5", domaine: GEO, // neuf
      texte: "Agrandissement et réduction.",
      couverture: "complete",
      micros: [
        ...m("4e", "agrandissement_rapport", "agrandissement_aire", "agrandissement_volume"),
        ...m("3e", "aire_agrandissement_reduction", "volume_agrandissement_reduction"),
      ],
      note: "Lecture d'une case commune à trois années du tableau : à confirmer.",
    },
    {
      code: "9-G6", domaine: GEO, // neuf
      texte: "Solides : sphère et boule ; calcul de volume.",
      couverture: "complete",
      micros: m("3e", "aire_sphere", "volume_boule"),
    },
  ],
};
