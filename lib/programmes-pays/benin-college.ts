// Bénin, PREMIER CYCLE DU SECONDAIRE (collège : 6e, 5e, 4e, 3e ; le BEPC en fin
// de 3e). Pays d'ESSAI du passage de 8 à 40 pays (25/12/2026) : la matrice part
// de celle de la Côte d'Ivoire (cote-divoire-college.ts).
// Source OFFICIELLE : « Guide du programme d'études — Mathématiques », un guide
// par classe, ministère des Enseignements secondaire, technique et de la
// Formation professionnelle (MESTFP), Institut national d'ingénierie de
// formation et de renforcement des capacités des formateurs (INIFRCF).
// Versions relues : 6e octobre 2020, 5e août 2020, 4e 2020, 3e septembre 2020.
// ⛔ Règle du 25/12/2026 (« les sources doivent être gouvernementales ») NON
// remplie : le texte est celui du ministère (page de titre MESTFP/INIFRCF), mais
// aucun site du gouvernement ne le publie (enseignementsecondaire.gouv.bj
// cherché le 25/12). Il a été lu sur des copies déposées par des enseignants
// (Scribd), en entier, page par page. À ne pas mettre en ligne sans l'accord de
// Frédéric ou une adresse gouvernementale :
//   6e https://fr.scribd.com/document/894722139/Guide-6eMaths-vf-sept21-gsmaths
//   5e https://fr.scribd.com/document/783063814/Guide-5eMaths-vf-Sept21-Gsmaths
//   4e https://fr.scribd.com/document/783063322/GUIDE-4eme-Maths-Certifie-Vu
//   3e https://fr.scribd.com/document/781643596/Maths-Guide-3e-Certifie-2020
// Relevé le 25/12/2026 sur le « détail des contenus notionnels » de chaque
// situation d'apprentissage (colonne « Faire : »), pas sur les fiches
// pédagogiques ni sur les situations de départ.
// Approche par compétences : 4 situations d'apprentissage (SA) par classe,
// découpées en séquences. Le programme n'a pas de codes : SA n-S k = situation
// d'apprentissage n, séquence k du guide.
// Langue : guides rédigés en FRANÇAIS, exemples en francs ; le français est la
// langue de l'école au Bénin.
// Décalages avec la Côte d'Ivoire : même fonds (harmonisation HPM), mais un
// autre découpage (par « configurations » : espace, plan, applications du plan,
// organisation des données) et un autre calendrier : Pythagore, pyramide, cône,
// boule, droites et plans de l'espace en 4e ; relatifs en 5e (6e en Côte
// d'Ivoire) ; cône et sphère décrits dès la 6e ; triangles semblables,
// relations métriques, troncs en 3e ; pas de fractions rationnelles.
// Décalages avec la France : vecteurs, coordonnées, équations de droites,
// systèmes, demi-plans en 3e (seconde chez nous) ; droites et plans de l'espace
// en 4e (seconde) ; pas de probabilités ni d'algorithmique.
//
// Fin de ligne : d'où vient la ligne (c'est le chiffre attendu pour les autres pays) :
//   « = CI … »  renvois repris tels quels d'une ligne ivoirienne ;
//   « ~ CI … »  renvois repris d'une ligne ivoirienne, retouchés ;
//   « neuf »    ligne écrite de zéro.

import type { Classe } from "@/lib/tutor-v4/catalog";
import type { ProgrammePays, RenvoiMicro } from "./types";

const m = (classe: Classe, ...micros: string[]): RenvoiMicro[] =>
  micros.map((micro) => ({ classe, micro }));

const ESPACE = "Configurations de l'espace";
const PLAN = "Configurations du plan";
const NOMBRES = "Nombres et calcul";
const APPLI = "Applications du plan";
const DONN = "Organisation des données";
const LITT = "Calcul littéral";

const SOURCE = "https://fr.scribd.com/document/894722139/Guide-6eMaths-vf-sept21-gsmaths (6e ; 5e : 783063814, 4e : 783063322, 3e : 781643596)";
const VERSION = "guides du programme d'études MESTFP/INIFRCF, versions relues 2020";

export const BENIN_6E: ProgrammePays = {
  pays: "benin",
  cle: "6e",
  niveau: "Sixième",
  equivalentFrance: "6e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "SA1-S1", domaine: ESPACE, // ~ CI 6e C3-L7
      texte: "Cube et pavé droit : reconnaître, décrire (sommets, arêtes, faces), dessiner, patrons (reconnaître, réaliser), fabriquer ; aire latérale, aire totale, volume.",
      couverture: "complete",
      micros: [
        ...m("cm2", "solide_sommet_arete_face", "solide_patron", "solide_patron_construire"),
        ...m("6e", "patron_pave_dimensions", "vision_representation"),
        ...m("5e", "volume_pave"),
        ...m("3e", "aire_prisme_droit"),
      ],
    },
    {
      code: "SA1-S2", domaine: ESPACE, // neuf
      texte: "Cône de révolution : décrire (sommet, base, rayon, hauteur, axe, génératrice, apothème), reconnaître et décrire son patron, fabriquer un cône.",
      couverture: "partielle",
      micros: m("3e", "aire_pyramide_cone", "section_cone_pyramide"),
      note: "Le cône n'apparaît chez nous qu'en 4e-3e (volume, aire, section) : pas de micro de description ni de patron du cône.",
    },
    {
      code: "SA1-S3", domaine: ESPACE, // neuf
      texte: "Sphère : reconnaître, décrire ; longitude, latitude, méridien, parallèle, équateur, coordonnées géographiques ; repérer un point sur une carte.",
      couverture: "complete",
      micros: m("4e", "repere_terre"),
      note: "Chez nous en 4e.",
    },
    {
      code: "SA2-S1", domaine: PLAN, // = CI 6e C3-L1
      texte: "Droites du plan : droite, demi-droite, demi-droites opposées, notations ; droites sécantes, perpendiculaires, parallèles (propriétés) ; tracer la perpendiculaire ou la parallèle passant par un point.",
      couverture: "complete",
      micros: [
        ...m("cm2", "droite_reconnaitre", "droite_parallele", "droite_perpendiculaire", "droite_tracer"),
        ...m("ce2", "ce2_droite_alignement"),
      ],
    },
    {
      code: "SA2-S2", domaine: PLAN, // ~ CI 6e C3-L2
      texte: "Segments : segment, longueur, notations, milieu ; médiatrice (définition, tracé à la règle et à l'équerre).",
      couverture: "complete",
      micros: m("6e", "distance_definition", "distance_milieu", "distance_defi", "mediatrice_definition", "mediatrice_construire", "mediatrice_defi"),
    },
    {
      code: "SA2-S3", domaine: PLAN, // = CI 6e C3-L3
      texte: "Cercle : définition, rayon, diamètre, corde, intérieur et extérieur, report de longueurs au compas ; longueur du cercle, aire du disque (valeur approchée de π).",
      couverture: "complete",
      micros: [
        ...m("6e", "cercle_vocabulaire", "cercle_ensemble", "cercle_distance", "cercle_perimetre", "cercle_proportionnel", "cercle_defi"),
        ...m("3e", "aire_disque"),
      ],
    },
    {
      code: "SA2-S4", domaine: PLAN, // ~ CI 6e C3-L4
      texte: "Angles : sommet, côtés, notations, mesure en degrés au rapporteur ; angles nul, aigu, droit, obtus, plat ; angles adjacents ; construire un angle de mesure donnée ; bissectrice (rapporteur et règle).",
      couverture: "complete",
      micros: m("6e", "angle_reconnaitre", "angle_droit", "angle_comparer", "angle_mesurer", "angle_tracer", "angle_relations", "bissectrice_definition", "bissectrice_construire", "bissectrice_defi"),
    },
    {
      code: "SA2-S5", domaine: PLAN, // = CI 6e C3-L5
      texte: "Triangles : vocabulaire, construire (trois côtés ; deux côtés et un angle ; un côté et deux angles) ; isocèle, équilatéral, rectangle ; hauteur, médiatrice, bissectrice d'un triangle ; périmètre, aire.",
      couverture: "complete",
      micros: [
        ...m("6e", "triangle_type_cote", "triangle_type_angle", "triangle_defi", "mediatrice_construire"),
        ...m("5e", "triangle_construire", "aire_triangle"),
        ...m("4e", "triangle_droites", "aire_perimetre_triangle", "mediane_triangle"),
      ],
      note: "La somme des angles d'un triangle est hors programme en 6e au Bénin.",
    },
    {
      code: "SA2-S6", domaine: PLAN, // ~ CI 6e C3-L6
      texte: "Parallélogramme : définition, vocabulaire, diagonales et côtés opposés (propriétés et réciproques) ; rectangle, carré, losange (définir, construire) ; périmètre et aire.",
      couverture: "complete",
      micros: [
        ...m("5e", "para_reconnaitre", "para_cotes_angles", "para_diagonales", "para_particuliers", "para_construire", "aire_parallelogramme", "aire_losange"),
        ...m("4e", "quadrilatere_parallelogramme_montrer"),
      ],
    },
    {
      code: "SA2-S7", domaine: NOMBRES, // ~ CI 6e C1-L1
      texte: "Entiers naturels : lire, écrire, calculer dans ℕ ; nombres pairs et impairs, multiples, diviseurs (tous les diviseurs dans des cas simples) ; caractères de divisibilité par 2, 3, 5, 9, 25, 10, 100, 1 000.",
      couverture: "partielle",
      micros: [
        ...m("6e", "entier_lire_ecrire"),
        ...m("5e", "div_multiple_diviseur", "div_critere_2_5_10", "div_critere_3_9", "div_lister_diviseurs"),
        ...m("cm2", "entier_multiple"),
      ],
      note: "Manque le caractère de divisibilité par 25.",
    },
    {
      code: "SA2-S8", domaine: NOMBRES, // neuf
      texte: "Nombres décimaux arithmétiques : partie entière, partie décimale, comparer, ranger ; somme, différence, produit ; organiser un calcul (priorités) ; diviser un décimal par un décimal non nul (quotient, reste, valeur approchée).",
      couverture: "complete",
      micros: [
        ...m("6e", "decimal_comparer", "decimal_additionner", "decimal_multiplier", "decimal_multiplier_decimaux", "decimal_diviser_par_entier", "decimal_diviser_par_decimal"),
        ...m("cm2", "calcul_priorite"),
      ],
    },
    {
      code: "SA2-S9", domaine: NOMBRES, // ~ CI 6e C1-L3
      texte: "Fractions : simplifier, écritures d'une même fraction, décimal sous forme fractionnaire ; somme et différence de fractions de même dénominateur ; fraction d'une grandeur ; produit d'une fraction par un entier.",
      couverture: "complete",
      micros: [
        ...m("6e", "fraction_lire_ecrire", "fraction_egale", "fraction_quantite", "fraction_decimal", "fraction_additionner", "fraction_multiplier_entier"),
        ...m("5e", "fraction_simplifier"),
      ],
    },
    {
      code: "SA2-S10", domaine: LITT, // neuf
      texte: "Calcul littéral : valeur numérique d'une expression littérale ; retrouver une dimension d'une figure ou d'un solide à partir de son aire, de son périmètre ou de son volume.",
      couverture: "partielle",
      micros: [
        ...m("5e", "litteral_expression_comprendre", "litteral_substituer"),
        ...m("seconde", "expr_exprimer_variable"),
      ],
      note: "La valeur numérique est couverte (5e chez nous) ; retrouver une dimension à partir d'une aire ou d'un volume n'a pas de micro au collège.",
    },
    {
      code: "SA3-S1", domaine: APPLI, // ~ CI 5e C3-L7
      texte: "Figures symétriques par rapport à une droite : reconnaître par pliage, symétrique d'un point, d'une droite, d'un segment, d'un triangle ; propriétés ; axes de symétrie de figures simples.",
      couverture: "complete",
      micros: m("6e", "sym_reconnaitre", "sym_point", "sym_figure", "sym_propriete", "sym_axe", "sym_defi"),
    },
    {
      code: "SA3-S2", domaine: APPLI, // = CI 6e C3-L8
      texte: "Figures symétriques par rapport à un point : symétrique d'un point, d'une droite, d'un segment, d'un angle, d'un triangle ; propriétés ; centre de symétrie.",
      couverture: "complete",
      micros: m("5e", "sym_centrale_reconnaitre", "sym_centrale_point", "sym_centrale_figure", "sym_centrale_propriete"),
    },
    {
      code: "SA3-S3", domaine: APPLI, // neuf
      texte: "Glissement : reconnaître des figures qui se correspondent dans un glissement, construire l'image d'une figure.",
      couverture: "complete",
      micros: m("4e", "sym_translation"),
      note: "Le « glissement » est la translation, sans le mot : chez nous en 4e.",
    },
    {
      code: "SA4-S1", domaine: DONN, // = CI 6e C2-L1
      texte: "Proportionnalité : reconnaître et dresser un tableau de proportionnalité, coefficient ; déterminer un pourcentage, une échelle ; les utiliser comme opérateurs.",
      couverture: "complete",
      micros: m("6e", "prop_reconnaitre", "prop_table", "prop_coeff", "prop_direct", "pourcentage_decimal", "pourcentage_fraction", "pourcentage_calcul_simple", "echelle_distance_reelle", "echelle_distance_plan"),
    },
    {
      code: "SA4-S2", domaine: DONN, // ~ CI 6e C2-L2
      texte: "Statistique : population, caractère qualitatif ou quantitatif, modalité ; fréquence, moyenne ; diagramme en bâtons (lire, construire, en tirer un tableau) ; diagramme semi-circulaire ; lire des tableaux.",
      couverture: "partielle",
      micros: [
        ...m("6e", "stat_construire_tableau", "stat_donnee_lire_tableau", "stat_donnee_lire_graphique", "stat_donnee_lire_circulaire"),
        ...m("5e", "stat_effectif_frequence", "stat_representer", "stat_moyenne"),
        ...m("premiere", "info_rep_circulaire"),
      ],
      note: "Manque le vocabulaire : population, caractère qualitatif ou quantitatif, modalité. Le demi-disque de 180° est dans une micro de 1re.",
    },
  ],
};

export const BENIN_5E: ProgrammePays = {
  pays: "benin",
  cle: "5e",
  niveau: "Cinquième",
  equivalentFrance: "5e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "SA1-S1", domaine: ESPACE, // ~ CI 5e C3-L6
      texte: "Prisme droit : reconnaître, décrire (base, face latérale, sommet, arête, hauteur), dessiner, patron (reconnaître, réaliser), fabriquer ; aire latérale, aire de base, aire totale ; volume V = B × h.",
      couverture: "complete",
      micros: [
        ...m("5e", "volume_prisme", "patron_prisme_cylindre"),
        ...m("6e", "vision_representation"),
        ...m("cm2", "solide_patron"),
        ...m("3e", "aire_prisme_droit"),
      ],
    },
    {
      code: "SA1-S2", domaine: NOMBRES, // ~ CI 5e C1-L1
      texte: "Division dans ℕ : multiples, diviseurs, division euclidienne (égalité, encadrement entre deux multiples consécutifs) ; nombres premiers, décomposition en facteurs premiers, diviseurs d'un entier ; puissance d'un entier naturel ; PPCM et PGCD de deux entiers.",
      couverture: "complete",
      micros: [
        ...m("5e", "div_multiple_diviseur", "puissance_simple_notation", "puissance_simple_calculer"),
        ...m("4e", "puissance_comprendre", "puissance_calculer", "puissance_calcul", "div_euclidienne", "premier_definition", "premier_determiner", "premier_decomposer", "div_lister_diviseurs"),
        ...m("3e", "entier_puissance_calcul", "entier_pgcd_ppcm"),
        ...m("cm2", "entier_diviseurs_communs", "entier_multiples_communs"),
      ],
    },
    {
      code: "SA2-S1", domaine: PLAN, // ~ CI 5e C3-L2
      texte: "Distance : inégalité triangulaire, alignement (une distance égale à la somme des deux autres) ; tout point de la médiatrice est équidistant des extrémités ; médiatrice à la règle et au compas ; demi-plans déterminés par la médiatrice.",
      couverture: "partielle",
      micros: [
        ...m("6e", "distance_inegalite", "mediatrice_propriete", "mediatrice_construire", "mediatrice_probleme", "mediatrice_defi"),
        ...m("5e", "triangle_inegalite"),
      ],
      note: "Manque la caractérisation des deux demi-plans de la médiatrice (plus près de A que de B).",
    },
    {
      code: "SA2-S2", domaine: PLAN, // ~ CI 5e C3-L1
      texte: "Angles : complémentaires, supplémentaires, opposés par le sommet ; alternes-internes et correspondants (propriétés directes et réciproques, parallélisme) ; triangle ayant deux angles complémentaires.",
      couverture: "complete",
      micros: [
        ...m("5e", "angle_paires", "angle_paralleles", "triangle_somme_angle"),
        ...m("6e", "angle_relations", "triangle_angle_manquant"),
      ],
    },
    {
      code: "SA2-S3", domaine: PLAN, // ~ CI 5e C3-L3
      texte: "Triangles : triangles superposables (éléments homologues, cas de superposition) ; reporter un angle au compas ; triangle isocèle et équilatéral (axes de symétrie, angles à la base, réciproque) ; construire ; bissectrice à la règle et au compas.",
      couverture: "partielle",
      micros: [
        ...m("5e", "triangle_nature", "triangle_construire"),
        ...m("6e", "bissectrice_construire", "sym_axe"),
        ...m("4e", "triangle_egalite"),
      ],
      note: "Les triangles superposables sont en 4e chez nous (cas d'égalité) ; manquent le report d'un angle et la bissectrice au compas.",
    },
    {
      code: "SA2-S4", domaine: PLAN, // = CI 5e C3-L4
      texte: "Cercle : intérieur, extérieur, disque (en termes de distances) ; cercle circonscrit à un triangle (construire ; cas du triangle rectangle : l'hypoténuse est un diamètre).",
      couverture: "complete",
      micros: [
        ...m("6e", "cercle_ensemble", "cercle_distance", "circonscrit_concourantes", "circonscrit_construire", "circonscrit_defi"),
        ...m("3e", "triangle_demi_cercle"),
      ],
    },
    {
      code: "SA2-S5", domaine: PLAN, // = CI 5e C3-L5
      texte: "Parallélogrammes : angles opposés et consécutifs ; rectangle, losange, carré (propriétés des côtés et des diagonales, réciproques) ; reconnaître et justifier.",
      couverture: "complete",
      micros: [
        ...m("5e", "para_cotes_angles", "para_particuliers", "para_construire", "aire_losange"),
        ...m("6e", "quadrilatere_nommer_vocabulaire", "quadrilatere_lire_propriete", "quadrilatere_distinguer", "quadrilatere_identifier_nature", "quadrilatere_completer_construire", "quadrilatere_lien_propriete", "quadrilatere_conclusion", "quadrilatere_defi", "quadrilatere_propriete_defi"),
      ],
    },
    {
      code: "SA2-S6", domaine: PLAN, // neuf
      texte: "Polygones particuliers : trapèze, trapèze rectangle, trapèze isocèle (définir, construire, propriétés), aire du trapèze ; hexagone, hexagone régulier (construire au rapporteur).",
      couverture: "partielle",
      micros: m("5e", "aire_trapeze", "polygone_regulier_reconnaitre", "polygone_regulier_angles"),
      note: "Aire du trapèze et polygones réguliers couverts ; manquent le trapèze rectangle ou isocèle (propriétés) et la construction de l'hexagone.",
    },
    {
      code: "SA2-S7", domaine: NOMBRES, // ~ CI 6e C1-L2 + CI 5e C1-L2
      texte: "Nombres décimaux relatifs : positifs, négatifs, entiers relatifs ; droite graduée (repère, abscisse, placer, lire), distance à zéro, opposé ; comparer, ranger ; somme, différence, somme algébrique ; produit de deux ou plusieurs relatifs (signe).",
      couverture: "complete",
      micros: [
        ...m("5e", "relatif_lire", "relatif_signe", "relatif_oppose", "relatif_valeur_absolue", "relatif_comparer", "relatif_placer", "relatif_addition", "relatif_soustraction", "relatif_calcul", "relatif_defi"),
        ...m("4e", "relatif_multiplication"),
      ],
    },
    {
      code: "SA2-S8", domaine: NOMBRES, // ~ CI 5e C1-L3
      texte: "Fractions : fraction irréductible, réduire au même dénominateur ; comparer (même numérateur, quelconques, à 1) ; somme et différence de fractions de dénominateurs différents ; encadrer une fraction par deux décimaux ; produit de deux fractions.",
      couverture: "complete",
      micros: [
        ...m("5e", "fraction_simplifier", "fraction_comparer", "fraction_additionner", "fraction_multiplier", "approx_encadrer_quotient"),
        ...m("4e", "fraction_additionner"),
      ],
    },
    {
      code: "SA2-S9", domaine: NOMBRES, // ~ CI 5e C1-L3
      texte: "Puissances : puissance d'une fraction, puissance d'un nombre décimal relatif.",
      couverture: "complete",
      micros: [
        ...m("4e", "puissance_calculer", "puissance_calcul"),
        ...m("seconde", "puiss_meme_exposant"),
      ],
      note: "La puissance d'une fraction ((a/b)ⁿ = aⁿ/bⁿ) est dans une micro de seconde.",
    },
    {
      code: "SA3-S1", domaine: APPLI, // = CI 5e C3-L7
      texte: "Figures symétriques par rapport à une droite : symétrique d'un point, d'un segment, d'une droite, d'un angle, d'un cercle ; propriétés de conservation ; constructions ; axes de symétrie.",
      couverture: "complete",
      micros: [
        ...m("6e", "sym_reconnaitre", "sym_point", "sym_figure", "sym_propriete", "sym_axe", "sym_defi"),
        ...m("4e", "sym_axiale"),
      ],
    },
    {
      code: "SA3-S2", domaine: APPLI, // = CI 6e C3-L8
      texte: "Figures symétriques par rapport à un point : symétrique du milieu d'un segment, de droites parallèles, de droites perpendiculaires, d'un cercle ; propriétés, constructions.",
      couverture: "complete",
      micros: m("5e", "sym_centrale_reconnaitre", "sym_centrale_point", "sym_centrale_figure", "sym_centrale_propriete"),
    },
    {
      code: "SA3-S3", domaine: APPLI, // neuf
      texte: "Glissement : construire le correspondant d'un point (direction, sens, longueur) ; propriétés : alignement, longueur d'un segment, milieu, mesure d'un angle.",
      couverture: "complete",
      micros: m("4e", "sym_translation", "sym_transformation_propriete"),
      note: "Le « glissement » est la translation, sans le mot : chez nous en 4e.",
    },
    {
      code: "SA4-S1", domaine: DONN, // neuf
      texte: "Équations : traduire un problème par une équation x + a = b ou ax = b (a, b décimaux relatifs), en chercher la solution.",
      couverture: "complete",
      micros: m("4e", "equation_traduire", "equation_resoudre_simple", "equation_verifier"),
      note: "Chez nous en 4e.",
    },
    {
      code: "SA4-S2", domaine: DONN, // ~ CI 5e C2-L1
      texte: "Proportionnalité : compléter et reconnaître un tableau, coefficient ; vitesse moyenne, débit moyen, échelle, pourcentage, masse volumique (définir, calculer une des trois grandeurs) ; placer et lire des points dans un repère ; représentation graphique d'un tableau de proportionnalité.",
      couverture: "complete",
      micros: [
        ...m("6e", "prop_table", "prop_coeff", "pourcentage_calcul_simple", "echelle_distance_reelle"),
        ...m("4e", "prop_graphique", "grandeur_quotient", "grandeur_unite_composee"),
        ...m("3e", "prop_vitesse_debit", "affine_tracer"),
        ...m("cm2", "reperage_coordonnees", "reperage_placer_point"),
      ],
    },
  ],
};

export const BENIN_4E: ProgrammePays = {
  pays: "benin",
  cle: "4e",
  niveau: "Quatrième",
  equivalentFrance: "4e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "SA1-S1", domaine: PLAN, // ~ CI 4e C3-L1
      texte: "Angle au centre : reconnaître, définir, arc intercepté ; cordes d'un cercle (définition, propriétés des arcs et des cordes de même longueur).",
      couverture: "partielle",
      micros: [...m("3e", "angle_inscrit_centre"), ...m("4e", "arc_longueur")],
      note: "L'angle au centre et l'arc sont couverts ; manquent les cordes.",
    },
    {
      code: "SA1-S2", domaine: PLAN, // ~ CI 4e C3-L2
      texte: "Distance : distance d'un point à une droite, de deux droites parallèles ; axe médian de deux parallèles (points équidistants) ; bissectrice et points équidistants de deux droites sécantes.",
      couverture: "partielle",
      micros: [
        ...m("4e", "distance_point_droite", "distance_paralleles", "bissectrice_equidistance"),
        ...m("6e", "bissectrice_definition", "bissectrice_probleme"),
        ...m("seconde", "geo_projete_orthogonal"),
      ],
      note: "Manque l'axe médian de deux droites parallèles.",
    },
    {
      code: "SA1-S3", domaine: PLAN, // ~ CI 4e C3-L3
      texte: "Triangles : droite des milieux (deux propriétés) ; hauteurs et orthocentre ; bissectrices et cercle inscrit ; médianes et centre de gravité (aux 2/3) ; droites particulières du triangle isocèle et équilatéral ; propriété de Pythagore.",
      couverture: "complete",
      micros: m("4e", "milieux_droite", "milieux_reciproque", "orthocentre", "cercle_inscrit", "bissectrice_equidistance", "mediane_triangle", "centre_gravite", "pythagore_reconnaitre", "pythagore_calculer_hypotenuse", "pythagore_calculer_cote", "pythagore_reciproque_verifier", "pythagore_reciproque_conclure", "pythagore_defi"),
    },
    {
      code: "SA1-S4", domaine: PLAN, // neuf
      texte: "Polygones réguliers : définir, pentagone régulier et décagone régulier (définir, construire).",
      couverture: "partielle",
      micros: m("5e", "polygone_regulier_reconnaitre", "polygone_regulier_angles", "polygone_regulier_aire"),
      note: "Reconnaissance et angles couverts ; manque la construction du pentagone et du décagone.",
    },
    {
      code: "SA1-S5", domaine: NOMBRES, // ~ CI 4e C1-L1
      texte: "Nombres décimaux : puissances de 10, écriture a × 10ᵖ, produit, encadrement, comparaison ; décimal d'ordre n, troncature à n décimales.",
      couverture: "complete",
      micros: [
        ...m("4e", "puissance_exposant_negatif", "puissance_dix", "puissance_notation_scientifique", "puissance_comparer", "puissance_calcul", "puissance_defi"),
        ...m("3e", "entier_puissance_ecriture_scientifique"),
        ...m("5e", "approx_troncature_arrondi"),
      ],
    },
    {
      code: "SA1-S6", domaine: NOMBRES, // ~ CI 4e C1-L2
      texte: "Nombres rationnels : fractions opposées, ℚ, signe, comparer ; somme, différence, produit, inverse, quotient ; encadrer par deux décimaux, approximations décimales, arrondi d'ordre n.",
      couverture: "complete",
      micros: [
        ...m("4e", "fraction_rationnel", "fraction_comparer", "fraction_additionner", "fraction_multiplier", "fraction_inverse", "fraction_diviser", "fraction_simplifier"),
        ...m("6e", "decimal_arrondir"),
        ...m("5e", "approx_encadrer_quotient", "approx_defaut_exces", "approx_troncature_arrondi"),
      ],
    },
    {
      code: "SA1-S7", domaine: NOMBRES, // ~ CI 5e C1-L1
      texte: "Puissances : puissance d'un nombre rationnel, règles de calcul (aᵐ × aⁿ, (aᵐ)ⁿ, (a × b)ⁿ, a et b rationnels, exposants entiers naturels).",
      couverture: "complete",
      micros: [
        ...m("4e", "puissance_comprendre", "puissance_calculer", "puissance_calcul"),
        ...m("3e", "entier_puissance_calcul"),
        ...m("seconde", "puiss_meme_exposant"),
      ],
      note: "(a × b)ⁿ = aⁿ × bⁿ et la base fractionnaire sont dans une micro de seconde.",
    },
    {
      code: "SA1-S8", domaine: LITT, // ~ CI 4e C1-L3
      texte: "Calculs sur les expressions algébriques : somme et produit, factoriser par un facteur commun ; produits remarquables (a + b)², (a − b)², (a + b)(a − b) pour factoriser, développer, calculer ; réduire, développer, valeur numérique.",
      couverture: "complete",
      micros: [
        ...m("4e", "litteral_expression_substituer", "litteral_expression_reduire", "litteral_distributivite_simple", "litteral_distributivite_double", "litteral_distributivite_reduire", "litteral_identite_lier_distributivite", "litteral_identite_developper", "litteral_identite_reconnaitre", "litteral_identite_choisir", "litteral_identite_defi", "litteral_facteur_commun", "litteral_factoriser_simple"),
        ...m("3e", "litteral_factoriser"),
      ],
    },
    {
      code: "SA2-S1", domaine: ESPACE, // ~ CI 3e C3-L7
      texte: "Pyramide : reconnaître, décrire (sommet, arêtes, faces latérales, base), patron, fabriquer ; aire latérale, aire totale, volume ; retrouver l'aire de base ou la hauteur à partir du volume.",
      couverture: "complete",
      micros: [
        ...m("4e", "patron_pyramide", "volume_pyramide"),
        ...m("3e", "aire_pyramide_cone", "volume_pyramide"),
      ],
    },
    {
      code: "SA2-S2", domaine: ESPACE, // ~ CI 3e C3-L7
      texte: "Cône de révolution : réaliser le patron, fabriquer ; aire latérale, aire totale ; volume.",
      couverture: "partielle",
      micros: [...m("4e", "volume_cone"), ...m("3e", "aire_pyramide_cone", "volume_cone")],
      note: "Volume et aires couverts ; manque le patron du cône (secteur circulaire, angle de développement).",
    },
    {
      code: "SA2-S3", domaine: ESPACE, // = CI 4e C3-L5
      texte: "Représentation en perspective cavalière : reconnaître et réaliser la représentation de solides usuels.",
      couverture: "complete",
      micros: [
        ...m("4e", "vision_representation"),
        ...m("3e", "volume_representation"),
      ],
    },
    {
      code: "SA2-S4", domaine: ESPACE, // neuf
      texte: "Sphère et boule : reconnaître, définir (centre, rayon) ; aire de la sphère, volume de la boule.",
      couverture: "complete",
      micros: m("3e", "aire_sphere", "volume_boule"),
      note: "Chez nous en 3e.",
    },
    {
      code: "SA2-S5", domaine: ESPACE, // neuf
      texte: "Plans et droites de l'espace : droite contenue dans un plan, droites parallèles, sécantes, non coplanaires ; droite sécante, parallèle ou perpendiculaire à un plan ; plans sécants, parallèles, perpendiculaires.",
      couverture: "complete",
      micros: m("seconde", "espace_positions_relatives", "espace_orthogonalite_droite_plan"),
      note: "Chez nous en seconde.",
    },
    {
      code: "SA2-S6", domaine: NOMBRES, // ~ CI 4e C1-L2
      texte: "Arithmétique : PGCD et PPCM de deux ou plusieurs entiers naturels (méthodes), PGCD pour rendre une fraction irréductible, utiliser le PPCM.",
      couverture: "partielle",
      micros: [
        ...m("3e", "entier_pgcd_ppcm"),
        ...m("cm2", "entier_diviseurs_communs", "entier_multiples_communs"),
        ...m("4e", "fraction_simplifier"),
      ],
      note: "PGCD et PPCM de deux entiers couverts ; ceux de plus de deux entiers ne sont pas travaillés.",
    },
    {
      code: "SA3-S1-3", domaine: APPLI, // = CI 4e C3-L6
      texte: "Symétrie centrale, symétrie orthogonale, translation : application du plan dans lui-même (antécédent, image), notations, images d'un point et des figures usuelles, propriétés de conservation ; direction et sens.",
      couverture: "complete",
      micros: m("4e", "sym_axiale", "sym_centrale", "sym_translation", "sym_transformation_propriete"),
    },
    {
      code: "SA3-S4", domaine: APPLI, // neuf
      texte: "Projection sur une droite parallèlement à une autre, projection orthogonale : projeté d'un segment, du milieu ; partager un segment en segments de même longueur ; repérage sur une droite et dans le plan (repère orthogonal, orthonormé, coordonnées).",
      couverture: "complete",
      micros: [
        ...m("seconde", "projection_parallele", "geo_projete_orthogonal"),
        ...m("4e", "abscisse_lire", "abscisse_placer", "repere_plan"),
      ],
      note: "La projection est en seconde chez nous.",
    },
    {
      code: "SA4-S1", domaine: DONN, // = CI 4e C1-L4
      texte: "Équations et inéquations : propriétés des égalités et des inégalités, mise en équation, équations se ramenant à ax + b = 0 dans ℚ ; traduire une situation par une inéquation, tester une solution, résoudre une inéquation.",
      couverture: "complete",
      micros: [
        ...m("4e", "equation_reconnaitre", "equation_traduire", "equation_resoudre_simple", "equation_resoudre_reduction", "equation_verifier", "equation_probleme", "ordre_regles", "inequation_college"),
        ...m("seconde", "inequation_resoudre", "intervalle_representer"),
      ],
    },
    {
      code: "SA4-S2", domaine: DONN, // neuf
      texte: "Proportionnalité : tableau de proportionnalité et suite de rapports égaux, a/b = c/d équivaut à ad = bc, propriété des rapports égaux ; quatrième proportionnelle ; partages proportionnels.",
      couverture: "partielle",
      micros: m("4e", "prop_quatrieme", "prop_relation", "prop_ratio_partager"),
      note: "Produit en croix et partages couverts ; manque la propriété des rapports égaux (a/b = c/d = (a + c)/(b + d)).",
    },
    {
      code: "SA4-S3", domaine: DONN, // ~ CI 4e C2-L1
      texte: "Statistique : population, individu, effectif total, caractère, modalités ; tableau des effectifs, fréquences en pourcentage ; moyenne d'un caractère quantitatif ; diagramme en bâtons et diagramme semi-circulaire (reconnaître, lire, tracer).",
      couverture: "partielle",
      micros: [
        ...m("4e", "stat_effectif", "stat_moyenne", "stat_lire_graphique"),
        ...m("5e", "stat_effectif_frequence", "stat_representer"),
        ...m("6e", "stat_donnee_lire_circulaire"),
        ...m("premiere", "info_rep_circulaire"),
      ],
      note: "Manque le vocabulaire : population, individu, caractère, modalités. Le demi-disque de 180° est dans une micro de 1re.",
    },
  ],
};

export const BENIN_3E: ProgrammePays = {
  pays: "benin",
  cle: "3e",
  niveau: "Troisième (BEPC)",
  equivalentFrance: "3e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "SA1-S1", domaine: NOMBRES, // ~ CI 3e C1-L2
      texte: "Nombres réels : racine carrée (découverte par Pythagore), règles de calcul sur les radicaux, comparer, quotient sans radical au dénominateur ; puissances d'exposant entier relatif ; ordre et racines carrées ; encadrer une racine, une somme, une différence, un produit, un quotient.",
      couverture: "complete",
      micros: [
        ...m("3e", "entier_racine_comprendre", "entier_racine_calculer", "entier_racine_encadrer", "entier_puissance_calcul"),
        ...m("4e", "puissance_exposant_negatif"),
        ...m("seconde", "racine_carre_de_a2", "racine_produit", "racine_simplification", "racine_somme", "ir_difference_carres", "racine_denominateur_rationnel", "encadrer_somme_produit"),
      ],
    },
    {
      code: "SA1-S2", domaine: NOMBRES, // ~ CI 3e C1-L3
      texte: "Intervalles de ℝ : types d'intervalles, bornes, amplitude, représentation sur une droite graduée ; intersection et réunion d'intervalles.",
      couverture: "partielle",
      micros: m("seconde", "intervalle_representer", "intervalle_appartenance", "logique_union_intersection"),
      note: "Chez nous en seconde ; manque l'amplitude d'un intervalle.",
    },
    {
      code: "SA1-S3", domaine: PLAN, // ~ CI 3e C3-L1
      texte: "Trigonométrie : cosinus, sinus, tangente et cotangente d'un angle aigu ; les calculer dans un triangle rectangle ; rapports trigonométriques des angles de 0°, 30°, 45°, 60°, 90°.",
      couverture: "partielle",
      micros: m("3e", "trigo_triangle_rectangle", "trigo_cosinus", "trigo_sinus", "trigo_tangente", "trigo_choisir_rapport", "trigo_calculer_longueur", "trigo_calculer_angle", "trigo_defi"),
      note: "Manquent la cotangente et les valeurs exactes pour 30°, 45°, 60°.",
    },
    {
      code: "SA1-S4", domaine: PLAN, // ~ CI 3e C3-L2
      texte: "Propriété de Thalès relative au triangle et sa réciproque ; construire une quatrième proportionnelle à partir de trois longueurs.",
      couverture: "partielle",
      micros: [
        ...m("3e", "thales_configuration", "thales_rapport", "thales_calculer_longueur", "thales_reciproque", "thales_rediger", "prop_quatrieme"),
        ...m("4e", "thales_reciproque_verifier", "thales_reciproque_conclure", "thales_defi"),
      ],
      note: "Manque la construction géométrique d'une quatrième proportionnelle.",
    },
    {
      code: "SA1-S5", domaine: PLAN, // neuf
      texte: "Triangles semblables : définition (côtés proportionnels), éléments homologues, rapport de similitude ; propriétés (angles de même mesure, deux angles égaux).",
      couverture: "partielle",
      micros: m("4e", "triangle_semblable"),
      note: "Une seule micro (reconnaître des triangles semblables) : le rapport de similitude et les calculs de longueurs ne sont pas travaillés.",
    },
    {
      code: "SA1-S6", domaine: PLAN, // ~ CI 3e C3-L1
      texte: "Triangle rectangle : relations métriques (AB × AC = BC × AH ; AH² = HB × HC ; AB² = BH × BC) ; les utiliser pour calculer des longueurs et construire des segments.",
      couverture: "partielle",
      micros: m("3e", "metrique_produit", "metrique_carre"),
      note: "Les trois relations sont couvertes ; manquent les constructions (moyenne proportionnelle).",
    },
    {
      code: "SA1-S7", domaine: PLAN, // ~ CI 3e C3-L3
      texte: "Angles et cercles : angle saillant, rentrant ; angle inscrit, arc intercepté, angle au centre associé ; angles inscrits interceptant le même arc ; quadrilatère inscrit dans un cercle (angles opposés supplémentaires) ; angle d'un polygone régulier.",
      couverture: "partielle",
      micros: [
        ...m("3e", "angle_inscrit_centre", "angles_inscrits_meme_arc"),
        ...m("5e", "polygone_regulier_angles"),
      ],
      note: "Manque le quadrilatère inscriptible (angles opposés supplémentaires).",
    },
    {
      code: "SA2-S1", domaine: ESPACE, // ~ CI 3e C3-L7
      texte: "Cône de révolution : reprise avec les nombres réels (aire, volume, calculs avec des irrationnels).",
      couverture: "complete",
      micros: m("3e", "volume_cone", "aire_pyramide_cone", "pythagore_solide"),
    },
    {
      code: "SA2-S2", domaine: ESPACE, // ~ CI 3e C3-L7
      texte: "Sections planes : section d'une pyramide régulière ou d'un cône de révolution par un plan parallèle à la base ; échelle de réduction, aires des bases ; volume d'un tronc de pyramide ou de cône.",
      couverture: "partielle",
      micros: [
        ...m("3e", "section_cone_pyramide", "section_calculer_longueur", "aire_agrandissement_reduction", "volume_agrandissement_reduction", "volume_pyramide_cone_reduction"),
        ...m("4e", "agrandissement_volume"),
      ],
      note: "Sections et réduction couvertes ; reste le volume des troncs.",
    },
    {
      code: "SA3-S1", domaine: LITT, // ~ CI 3e C1-L1
      texte: "Polynômes : monôme, polynôme, degré, coefficient, variable ; additionner, multiplier, réduire, ordonner, factoriser ; valeur numérique.",
      couverture: "complete",
      micros: m("3e", "litteral_substituer", "litteral_reduire", "litteral_developper", "litteral_factoriser", "litteral_identite"),
      note: "Le vocabulaire (monôme, degré) n'est pas travaillé pour lui-même.",
    },
    {
      code: "SA3-S2", domaine: LITT, // ~ CI 3e C3-L6
      texte: "Équations de droite : équations du premier degré dans ℝ, produit nul ; équation du premier degré dans ℝ × ℝ, couples solutions, représentation ; équation d'une droite par deux points, coefficient directeur, par un point et le coefficient directeur ; droites parallèles, perpendiculaires.",
      couverture: "complete",
      micros: [
        ...m("3e", "equation_resoudre_simple", "equation_resoudre_developper", "equation_produit_nul"),
        ...m("seconde", "droite_pente_ordonne", "droite_equation_reduite", "droite_equation_cartesienne", "droite_parallelisme", "droite_perpendiculaire_coeff"),
        ...m("premiere-spe", "gr_droites"),
      ],
      note: "Les équations de droites sont en seconde chez nous.",
    },
    {
      code: "SA3-S3", domaine: LITT, // ~ CI 3e C1-L4 + C1-L5
      texte: "Inéquations et systèmes : inéquation et système d'inéquations du premier degré à une inconnue ; système de deux équations dans ℝ × ℝ ; résolution graphique d'une inéquation ou d'un système d'inéquations dans ℝ × ℝ ; problèmes.",
      couverture: "partielle",
      micros: m("seconde", "inequation_resoudre", "droite_systeme", "droite_intersection", "demi_plan_couple_solution", "demi_plan_representer", "demi_plan_systeme"),
      note: "Chez nous en seconde ; pas de micro « système de deux inéquations à une inconnue ».",
    },
    {
      code: "SA3-S4", domaine: PLAN, // ~ CI 3e C3-L4
      texte: "Vecteurs : somme, produit par un réel, vecteurs colinéaires (égalité vectorielle), vecteur directeur d'une droite, alignement de trois points.",
      couverture: "complete",
      micros: m("seconde", "vecteur_somme", "vecteur_produit_reel", "vecteur_point_defini", "vecteur_colinearite", "vecteur_chasles_calcul", "droite_vecteur_directeur"),
      note: "Chez nous en seconde.",
    },
    {
      code: "SA3-S5", domaine: PLAN, // ~ CI 3e C3-L5
      texte: "Coordonnées : abscisse sur une droite, coordonnées d'un point et d'un vecteur ; égalité, somme, produit par un réel, milieu, colinéarité ; distance et orthogonalité en repère orthonormé ; coordonnées de l'image d'un point par une translation ou une symétrie centrale.",
      couverture: "partielle",
      micros: [
        ...m("seconde", "repere_coordonnees_point", "vecteur_coordonnees", "vecteur_egalite", "vecteur_combinaison_lineaire", "repere_milieu", "repere_distance", "vecteur_colinearite"),
        ...m("premiere-spe", "ps_orthogonalite"),
      ],
      note: "Chez nous en seconde et en 1re ; manquent les coordonnées de l'image d'un point par une translation ou une symétrie centrale.",
    },
    {
      code: "SA4-S1-2", domaine: DONN, // = CI 3e C1-L6
      texte: "Applications affines et linéaires : définir, reconnaître, déterminer par le coefficient et le terme constant, sens de variation ; application linéaire et tableau de proportionnalité, propriétés.",
      couverture: "complete",
      micros: m("3e", "fonction_affine_lineaire", "affine_reconnaitre", "affine_coeff_directeur", "affine_ordonnee_origine", "affine_calcul_image", "affine_expression", "affine_graphique", "affine_tracer", "affine_probleme", "affine_defi"),
    },
    {
      code: "SA4-S3", domaine: DONN, // ~ CI 3e C2-L1
      texte: "Statistique : regrouper en classes d'égale amplitude, classe modale ; diagramme circulaire et semi-circulaire (construire, interpréter) ; histogramme (construire, interpréter).",
      couverture: "complete",
      micros: [
        ...m("3e", "stat_classes_regrouper", "stat_classe_modale_centre", "stat_lire_graphique"),
        ...m("6e", "stat_donnee_lire_circulaire"),
        ...m("5e", "stat_representer"),
        ...m("4e", "stat_histogramme_lire"),
        ...m("seconde", "stat_histogramme"),
        ...m("premiere", "info_rep_circulaire"),
      ],
    },
  ],
};
