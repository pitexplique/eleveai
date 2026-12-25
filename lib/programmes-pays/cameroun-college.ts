// Cameroun, sous-système FRANCOPHONE, premier cycle de l'enseignement
// secondaire général (6e, 5e, 4e, 3e ; le BEPC en fin de 3e).
// Source GOUVERNEMENTALE : « Programmes d'études de 6e et 5e : Mathématiques »
// (août 2014) et « Programmes d'études de 4e et 3e : Mathématiques » (décembre
// 2014), ministère des Enseignements secondaires (MINESEC), Inspection générale
// des enseignements, Inspection de pédagogie chargée de l'enseignement des
// sciences. PDF texte sur le serveur de fichiers du ministère, depuis la page
// « Programmes d'études » de son site :
//   https://www.minesec.gov.cm/web/index.php/fr/systeme-educatif/progammes-officiels
//   6e-5e : https://files.minesec.gov.cm/2b/PROGRAMME_MATH_6ème_5ème.pdf
//   4e-3e : https://files.minesec.gov.cm/2s/Mathématiques_4ème_et_3ème.pdf
//   (lecture directe : https://files.minesec.gov.cm/direct/view.php?s=2b et ?s=2s)
// Relevé le 25/12/2026 sur les colonnes « Savoirs » et « Savoir-faire » des
// tableaux de chaque module (49 et 45 pages lues en entier), pas sur les
// exemples de situations de vie.
// Approche par compétences : 4 modules par classe (nombres ; organisation et
// gestion des données ; configurations du plan ; solides de l'espace), 100 h par
// an en 6e-5e. Le programme numérote les modules de 1 à 16 et leurs chapitres en
// chiffres romains : « M3-V » = module 3, chapitre V.
// Langue : programme du sous-système francophone, rédigé en FRANÇAIS (le
// sous-système anglophone a ses propres « syllabuses », non traités ici).
// Vocabulaire : PPMC et PGDC (pas PPCM, PGCD).
// Très proche de la Côte d'Ivoire : mêmes chapitres, souvent dans la même
// classe (relatifs dès la 6e, vecteurs en 4e, systèmes et demi-plans en 3e).
// Différences : Pythagore en 4e (3e en Côte d'Ivoire) ; sphère et boule en 5e ;
// droites et plans de l'espace en 4e ; homothétie et polygones réguliers en 3e ;
// pas de médiane ni d'effectifs cumulés en statistique.
// Décalages avec la France : vecteurs, coordonnées, équations de droites,
// systèmes, demi-plans en 4e-3e (seconde chez nous) ; pas de probabilités ni
// d'algorithmique.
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
const DONN = "Organisation et gestion des données";
const PLAN = "Configurations du plan";
const ESPACE = "Solides de l'espace";

const SOURCE = "https://www.minesec.gov.cm/web/index.php/fr/systeme-educatif/progammes-officiels (files.minesec.gov.cm : 2b pour 6e-5e, 2s pour 4e-3e)";
const VERSION = "programmes d'études MINESEC, Inspection générale des enseignements, août 2014 (6e-5e) et décembre 2014 (4e-3e)";

export const CAMEROUN_6E: ProgrammePays = {
  pays: "cameroun",
  cle: "6e",
  niveau: "Sixième",
  equivalentFrance: "6e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "M1-I", domaine: NOMBRES, // ~ CI 6e C1-L1
      texte: "Entiers naturels : lire, écrire, ordre, entiers consécutifs (nombre d'entiers de m à n), multiples et diviseurs, les quatre opérations et leurs propriétés ; critères de divisibilité par 2, 5, 3, 9, 10, 100, 1 000.",
      couverture: "partielle",
      micros: [
        ...m("6e", "entier_lire_ecrire"),
        ...m("5e", "div_multiple_diviseur", "div_critere_2_5_10", "div_critere_3_9", "div_lister_diviseurs"),
        ...m("cm2", "entier_multiple"),
      ],
      note: "Manque le nombre d'entiers consécutifs de m à n (n − m + 1).",
    },
    {
      code: "M1-II", domaine: NOMBRES, // ~ CI 6e C1-L3
      texte: "Fractions : numérateur, dénominateur, fractions égales, inverse ; écriture fractionnaire d'un décimal ; simplifier ; additionner et soustraire des fractions de même dénominateur ; multiplier, diviser ; comparer des fractions de même numérateur ou de même dénominateur.",
      couverture: "complete",
      micros: [
        ...m("6e", "fraction_lire_ecrire", "fraction_egale", "fraction_decimal", "fraction_comparer", "fraction_additionner", "fraction_multiplier_entier"),
        ...m("5e", "fraction_simplifier", "fraction_multiplier"),
        ...m("4e", "fraction_inverse", "fraction_diviser"),
      ],
      note: "Inverse et division de fractions : en 4e chez nous.",
    },
    {
      code: "M1-III", domaine: NOMBRES, // neuf (comme Bénin 6e SA2-S8)
      texte: "Nombres décimaux arithmétiques : lire, écrire, comparer ; additionner, soustraire, multiplier, diviser ; propriétés des opérations.",
      couverture: "complete",
      micros: m("6e", "decimal_comparer", "decimal_additionner", "decimal_multiplier", "decimal_multiplier_decimaux", "decimal_diviser_par_entier", "decimal_diviser_par_decimal"),
    },
    {
      code: "M1-IV", domaine: NOMBRES, // = CI 6e C1-L2
      texte: "Nombres décimaux relatifs : entiers relatifs, opposé ; additionner deux entiers ou deux décimaux relatifs ; comparer.",
      couverture: "complete",
      micros: [
        ...m("5e", "relatif_lire", "relatif_signe", "relatif_oppose", "relatif_comparer", "relatif_placer", "relatif_addition", "relatif_defi"),
        ...m("seconde", "reels_ensembles"),
      ],
      note: "Chez nous en 5e.",
    },
    {
      code: "M1-V", domaine: NOMBRES, // neuf
      texte: "Calcul littéral : règles de priorité des opérations (avec ou sans parenthèses, suite de multiplications et de divisions) ; valeur numérique d'une expression littérale simple ; calculer rapidement.",
      couverture: "complete",
      micros: [
        ...m("cm2", "calcul_priorite"),
        ...m("5e", "litteral_expression_comprendre", "litteral_substituer"),
      ],
    },
    {
      code: "M2", domaine: DONN, // ~ CI 6e C2-L1
      texte: "Proportionnalité : tableau, coefficient, suite de nombres proportionnels, quatrième proportionnelle, propriétés ; pourcentage et échelle utilisés comme opérateurs.",
      couverture: "complete",
      micros: [
        ...m("6e", "prop_reconnaitre", "prop_table", "prop_coeff", "prop_direct", "pourcentage_decimal", "pourcentage_fraction", "pourcentage_calcul_simple", "echelle_distance_reelle", "echelle_distance_plan"),
        ...m("5e", "prop_quatrieme"),
      ],
    },
    {
      code: "M3-I", domaine: PLAN, // = CI 6e C3-L1
      texte: "Droites du plan : points alignés, notations, demi-droites, régionnement du plan par une droite ; droites sécantes, perpendiculaires, parallèles (propriétés) ; construire à la règle et à l'équerre.",
      couverture: "complete",
      micros: [
        ...m("cm2", "droite_reconnaitre", "droite_parallele", "droite_perpendiculaire", "droite_tracer"),
        ...m("ce2", "ce2_droite_alignement"),
      ],
    },
    {
      code: "M3-II", domaine: PLAN, // = CI 6e C3-L2
      texte: "Segments : support, longueur et distance (si M ∈ [AB], AM + MB = AB), milieu ; médiatrice (définition, tracé à la règle et à l'équerre) ; convertir des unités de longueur.",
      couverture: "complete",
      micros: [
        ...m("6e", "distance_definition", "distance_milieu", "distance_defi", "mediatrice_definition", "mediatrice_construire", "mediatrice_defi"),
        ...m("5e", "triangle_construire"),
      ],
    },
    {
      code: "M3-III", domaine: PLAN, // = CI 6e C3-L3
      texte: "Cercle : rayon, diamètre, corde, arc, position d'un point par rapport à un cercle ; tracer ; périmètre du cercle, aire du disque ; convertir des unités d'aire.",
      couverture: "complete",
      micros: [
        ...m("6e", "cercle_vocabulaire", "cercle_ensemble", "cercle_distance", "cercle_perimetre", "cercle_proportionnel", "cercle_defi"),
        ...m("3e", "aire_disque"),
      ],
    },
    {
      code: "M3-IV", domaine: PLAN, // = CI 6e C3-L4
      texte: "Angles : sommet, côtés, angle nul, aigu, droit, obtus, plat, rentrant, plein ; mesurer en degrés, construire un angle de mesure donnée ; bissectrice (rapporteur et règle).",
      couverture: "complete",
      micros: m("6e", "angle_reconnaitre", "angle_droit", "angle_comparer", "angle_mesurer", "angle_tracer", "bissectrice_definition", "bissectrice_construire", "bissectrice_defi"),
    },
    {
      code: "M3-V", domaine: PLAN, // = CI 6e C3-L5
      texte: "Triangles : vocabulaire, triangles particuliers ; hauteur, médiane, bissectrice, médiatrice d'un côté ; construire (trois côtés ; deux côtés et l'angle compris) ; périmètre et aire.",
      couverture: "complete",
      micros: [
        ...m("6e", "triangle_type_cote", "triangle_type_angle", "triangle_defi", "mediatrice_construire"),
        ...m("5e", "triangle_construire", "aire_triangle"),
        ...m("4e", "triangle_droites", "aire_perimetre_triangle", "mediane_triangle"),
      ],
    },
    {
      code: "M3-VI", domaine: PLAN, // ~ CI 6e C3-L6
      texte: "Parallélogrammes : parallélogramme, losange, rectangle, carré ; côtés opposés, diagonales, angles opposés ; construire le quatrième sommet ; périmètre et aire.",
      couverture: "complete",
      micros: [
        ...m("5e", "para_reconnaitre", "para_cotes_angles", "para_diagonales", "para_particuliers", "para_construire", "aire_parallelogramme", "aire_losange"),
        ...m("4e", "quadrilatere_parallelogramme_montrer"),
      ],
    },
    {
      code: "M3-VII", domaine: PLAN, // ~ CI 5e C3-L7
      texte: "Symétries orthogonales : points et figures symétriques par rapport à une droite (pliage), conservation de l'alignement, des longueurs, des angles ; construire le symétrique d'un point, d'un segment, d'un triangle, d'un angle, d'un cercle, d'un quadrilatère.",
      couverture: "complete",
      micros: m("6e", "sym_reconnaitre", "sym_point", "sym_figure", "sym_propriete", "sym_axe", "sym_defi"),
    },
    {
      code: "M3-VIII", domaine: PLAN, // = CI 6e C3-L8
      texte: "Symétries centrales : points symétriques par rapport à un point, propriétés de conservation ; construire le symétrique d'un point et d'une figure usuelle.",
      couverture: "complete",
      micros: m("5e", "sym_centrale_reconnaitre", "sym_centrale_point", "sym_centrale_figure", "sym_centrale_propriete"),
      note: "Chez nous en 5e.",
    },
    {
      code: "M3-IX", domaine: PLAN, // neuf
      texte: "Repérage d'un point sur une droite : demi-droite et droite graduées, origine, unité, abscisse d'un point, abscisse du milieu ; placer un point ; distance entre deux points d'abscisses données.",
      couverture: "partielle",
      micros: [
        ...m("6e", "abscisse_lire", "abscisse_placer", "abscisse_graduer"),
        ...m("5e", "relatif_placer"),
      ],
      note: "Lire et placer sont couverts ; manquent l'abscisse du milieu et la distance entre deux points d'abscisses données.",
    },
    {
      code: "M4-I", domaine: ESPACE, // ~ CI 6e C3-L7
      texte: "Cube et pavé droit : faces, arêtes, sommets, propriétés (parallélisme, perpendicularité, égalités) ; patron, fabrication ; aire latérale, aire totale, volume ; convertir des unités de volume.",
      couverture: "complete",
      micros: [
        ...m("cm2", "solide_sommet_arete_face", "solide_patron", "solide_patron_construire"),
        ...m("6e", "patron_pave_dimensions"),
        ...m("5e", "volume_pave"),
        ...m("3e", "aire_prisme_droit"),
      ],
    },
    {
      code: "M4-II", domaine: ESPACE, // ~ CI 6e C3-L7
      texte: "Cylindre de révolution : base, surface latérale, axe, rayon, hauteur ; patron, fabrication ; aire latérale, aire totale, volume, hauteur, rayon de base.",
      couverture: "complete",
      micros: [
        ...m("5e", "volume_cylindre", "patron_prisme_cylindre"),
        ...m("3e", "aire_cylindre"),
      ],
      note: "Chez nous en 5e (volume, patron) et en 3e (aires).",
    },
  ],
};

export const CAMEROUN_5E: ProgrammePays = {
  pays: "cameroun",
  cle: "5e",
  niveau: "Cinquième",
  equivalentFrance: "5e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "M5-I", domaine: NOMBRES, // ~ CI 5e C1-L1
      texte: "Arithmétique : division euclidienne ; puissance entière d'un entier naturel (aⁿ⁺ᵐ = aⁿaᵐ, (ab)ⁿ = aⁿbⁿ) ; nombres premiers, décomposition en facteurs premiers ; PPMC et PGDC (multiples et diviseurs), problèmes ; critères de divisibilité par 4 et par 25.",
      couverture: "partielle",
      micros: [
        ...m("5e", "puissance_simple_notation", "puissance_simple_calculer"),
        ...m("4e", "puissance_comprendre", "puissance_calculer", "puissance_calcul", "div_euclidienne", "premier_definition", "premier_determiner", "premier_decomposer", "div_lister_diviseurs"),
        ...m("3e", "entier_puissance_calcul", "entier_pgcd_ppcm"),
        ...m("cm2", "entier_diviseurs_communs", "entier_multiples_communs"),
        ...m("seconde", "puiss_meme_exposant"),
      ],
      note: "Manquent les critères de divisibilité par 4 et par 25 ; (ab)ⁿ = aⁿbⁿ est dans une micro de seconde. Chez nous on dit PPCM et PGCD.",
    },
    {
      code: "M5-II", domaine: NOMBRES, // ~ CI 5e C1-L3
      texte: "Fractions : fractions irréductibles, réduire au même dénominateur, comparer, encadrer par deux décimaux consécutifs de même ordre ; additionner, soustraire, multiplier, diviser.",
      couverture: "complete",
      micros: [
        ...m("5e", "fraction_simplifier", "fraction_comparer", "fraction_additionner", "fraction_multiplier", "approx_encadrer_quotient"),
        ...m("4e", "fraction_additionner", "fraction_diviser"),
      ],
    },
    {
      code: "M5-III", domaine: NOMBRES, // ~ CI 5e C1-L2
      texte: "Nombres décimaux relatifs : opposé, comparer ; additionner, soustraire, multiplier, diviser ; puissance d'un décimal relatif d'exposant entier naturel.",
      couverture: "complete",
      micros: [
        ...m("5e", "relatif_oppose", "relatif_comparer", "relatif_addition", "relatif_soustraction", "relatif_calcul"),
        ...m("4e", "relatif_multiplication", "relatif_division", "puissance_calculer"),
      ],
    },
    {
      code: "M5-IV", domaine: NOMBRES, // neuf
      texte: "Calcul littéral : expression littérale à trois lettres au plus, valeur d'une expression ; équations a + x = b et ax = b, problèmes s'y ramenant.",
      couverture: "complete",
      micros: [
        ...m("5e", "litteral_expression_comprendre", "litteral_substituer"),
        ...m("4e", "equation_traduire", "equation_resoudre_simple", "equation_verifier", "equation_probleme"),
      ],
      note: "Les équations sont en 4e chez nous.",
    },
    {
      code: "M6-I", domaine: DONN, // ~ CI 5e C2-L1
      texte: "Proportionnalité : coefficients particuliers (vitesse, masse volumique, débit) ; pourcentage, échelle ; représenter et exploiter graphiquement une situation de proportionnalité dans un quadrillage.",
      couverture: "complete",
      micros: [
        ...m("4e", "prop_graphique", "grandeur_quotient", "grandeur_unite_composee"),
        ...m("3e", "prop_vitesse_debit", "affine_tracer"),
        ...m("cm2", "reperage_coordonnees"),
        ...m("6e", "pourcentage_calcul_simple", "echelle_distance_reelle"),
      ],
    },
    {
      code: "M6-II", domaine: DONN, // ~ CI 5e C2-L2
      texte: "Statistiques : population, caractère, modalités, effectif d'une population et d'une modalité ; fréquences ; tableau des effectifs et des fréquences (fraction ou décimal).",
      couverture: "partielle",
      micros: m("5e", "stat_donnee_organiser", "stat_effectif_frequence"),
      note: "Effectifs et fréquences couverts ; manque le vocabulaire : population, caractère, modalités.",
    },
    {
      code: "M7-I", domaine: PLAN, // = CI 5e C3-L2
      texte: "Distances : inégalité triangulaire, caractérisation d'un segment (MA + MB = AB), caractérisation de la médiatrice par l'égalité des distances ; médiatrice à la règle et au compas.",
      couverture: "complete",
      micros: m("6e", "distance_inegalite", "mediatrice_propriete", "mediatrice_construire", "mediatrice_probleme", "mediatrice_defi"),
    },
    {
      code: "M7-II", domaine: PLAN, // ~ CI 5e C3-L3
      texte: "Triangles : hauteurs, médiatrices, médianes, bissectrices ; somme des angles ; caractérisation des triangles rectangle, isocèle, équilatéral ; aire ; construire (un côté et deux angles, triangles particuliers, droites particulières).",
      couverture: "complete",
      micros: [
        ...m("5e", "triangle_somme_angle", "triangle_nature", "triangle_construire", "aire_triangle"),
        ...m("6e", "triangle_angle_manquant", "bissectrice_construire"),
        ...m("4e", "triangle_droites"),
      ],
    },
    {
      code: "M7-III", domaine: PLAN, // neuf
      texte: "Polygones : trapèze, pentagone, hexagone et octogone réguliers (angle au centre) ; parallélogramme caractérisé par ses côtés, ses angles, ses diagonales ; aires du parallélogramme et du trapèze ; reconnaître et construire.",
      couverture: "partielle",
      micros: [
        ...m("5e", "para_reconnaitre", "para_cotes_angles", "para_diagonales", "para_construire", "aire_parallelogramme", "aire_trapeze", "polygone_regulier_reconnaitre", "polygone_regulier_angles"),
        ...m("4e", "quadrilatere_parallelogramme_montrer"),
      ],
      note: "Parallélogramme, aires et angles des polygones réguliers couverts ; manquent le trapèze isocèle et la construction des polygones réguliers.",
    },
    {
      code: "M7-IV", domaine: PLAN, // ~ CI 5e C3-L7 + CI 6e C3-L8
      texte: "Symétries par rapport à un point et à une droite : propriétés de conservation (distances, angles, parallélisme, orthogonalité, alignement) ; construire, justifier ; axe ou centre de symétrie d'une configuration.",
      couverture: "complete",
      micros: [
        ...m("6e", "sym_figure", "sym_propriete", "sym_axe", "sym_defi"),
        ...m("5e", "sym_centrale_point", "sym_centrale_figure", "sym_centrale_propriete", "sym_centrale_defi"),
        ...m("4e", "sym_axiale"),
      ],
    },
    {
      code: "M7-V", domaine: PLAN, // ~ CI 5e C3-L1
      texte: "Angles : complémentaires, supplémentaires, opposés par le sommet ; angles formés par deux parallèles et une sécante : alternes-internes, alternes-externes, correspondants ; justifier une égalité d'angles ou un parallélisme.",
      couverture: "complete",
      micros: [...m("5e", "angle_paires", "angle_paralleles"), ...m("6e", "angle_relations")],
    },
    {
      code: "M7-VI", domaine: PLAN, // ~ CI 5e C3-L4
      texte: "Cercle : cercle circonscrit à un triangle, à un triangle rectangle ; intérieur et extérieur d'un cercle ; positions relatives de deux cercles.",
      couverture: "partielle",
      micros: [
        ...m("6e", "cercle_ensemble", "cercle_distance", "circonscrit_concourantes", "circonscrit_construire", "circonscrit_defi"),
        ...m("3e", "triangle_demi_cercle"),
      ],
      note: "Manquent les positions relatives de deux cercles.",
    },
    {
      code: "M7-VII", domaine: PLAN, // neuf
      texte: "Repérage : abscisse d'un point sur une droite, ranger des nombres ; sur un quadrillage, couple de coordonnées (entiers relatifs), placer et lire un point.",
      couverture: "complete",
      micros: [
        ...m("5e", "relatif_placer", "relatif_comparer"),
        ...m("cm2", "reperage_coordonnees", "reperage_placer_point"),
        ...m("4e", "repere_plan"),
      ],
    },
    {
      code: "M8-I", domaine: ESPACE, // ~ CI 5e C3-L6
      texte: "Prisme droit : faces, bases, arêtes, nombre de faces latérales et d'arêtes ; patron, fabrication ; aire latérale, aire totale, volume.",
      couverture: "complete",
      micros: [
        ...m("5e", "volume_prisme", "patron_prisme_cylindre"),
        ...m("6e", "vision_representation"),
        ...m("cm2", "solide_patron"),
        ...m("3e", "aire_prisme_droit"),
      ],
    },
    {
      code: "M8-II", domaine: ESPACE, // neuf
      texte: "Sphère et boule : centre, rayon, diamètre ; aire d'une sphère, volume d'une boule, retrouver le rayon.",
      couverture: "complete",
      micros: m("3e", "aire_sphere", "volume_boule"),
      note: "Chez nous en 3e.",
    },
  ],
};

export const CAMEROUN_4E: ProgrammePays = {
  pays: "cameroun",
  cle: "4e",
  niveau: "Quatrième",
  equivalentFrance: "4e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "M9-I", domaine: NOMBRES, // ~ CI 4e C1-L2
      texte: "Arithmétique : décomposition en produit de facteurs premiers ; PPMC et PGDC de deux entiers par la décomposition ; problèmes simples.",
      couverture: "complete",
      micros: [
        ...m("4e", "premier_decomposer"),
        ...m("3e", "entier_pgcd_ppcm"),
        ...m("cm2", "entier_diviseurs_communs", "entier_multiples_communs"),
      ],
    },
    {
      code: "M9-IIa", domaine: NOMBRES, // ~ CI 4e C1-L2
      texte: "Nombres rationnels : opposé d'une fraction, ℚ et ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ, rationnel décimal (dénominateur 2ⁿ × 5ᵐ) ; simplifier, réduire au même dénominateur ; additionner, soustraire, multiplier, diviser, inverse ; comparer, ranger ; troncature, arrondi, encadrement (d'un rationnel, de a + b et de ab).",
      couverture: "partielle",
      micros: [
        ...m("4e", "fraction_rationnel", "fraction_comparer", "fraction_additionner", "fraction_multiplier", "fraction_inverse", "fraction_diviser", "fraction_simplifier", "ordre_regles"),
        ...m("6e", "decimal_arrondir"),
        ...m("5e", "approx_encadrer_quotient", "approx_defaut_exces", "approx_troncature_arrondi"),
        ...m("seconde", "reels_ensembles"),
      ],
      note: "Manquent le critère « un rationnel est décimal si son dénominateur s'écrit 2ⁿ × 5ᵐ » et l'encadrement d'une somme ou d'un produit au collège.",
    },
    {
      code: "M9-IIb", domaine: NOMBRES, // ~ CI 4e C1-L1
      texte: "Puissance d'un nombre rationnel d'exposant entier relatif : a⁰ = 1, (a/b)ⁿ, (aⁿ)ᵐ, aⁿ⁺ᵐ, aⁿ/aᵐ ; écriture scientifique d'un décimal, puissances de 10.",
      couverture: "complete",
      micros: [
        ...m("4e", "puissance_exposant_negatif", "puissance_dix", "puissance_notation_scientifique", "puissance_comparer", "puissance_calcul", "puissance_defi"),
        ...m("3e", "entier_puissance_ecriture_scientifique"),
        ...m("seconde", "puiss_meme_exposant"),
      ],
      note: "(a/b)ⁿ = aⁿ/bⁿ est dans une micro de seconde.",
    },
    {
      code: "M9-III", domaine: NOMBRES, // = CI 4e C1-L3
      texte: "Calcul littéral : expressions à une, deux ou trois variables, valeur numérique ; développer a(b + c), (a + b)(c + d) ; identités remarquables (a + b)², (a − b)², a² − b² ; factoriser par un facteur commun ou une identité remarquable.",
      couverture: "complete",
      micros: [
        ...m("4e", "litteral_distributivite_simple", "litteral_distributivite_double", "litteral_distributivite_reduire", "litteral_distributivite_reconnaitre", "litteral_distributivite_defi", "litteral_identite_lier_distributivite", "litteral_identite_developper", "litteral_identite_reconnaitre", "litteral_identite_choisir", "litteral_identite_defi", "litteral_facteur_commun", "litteral_factoriser_simple"),
        ...m("3e", "litteral_factoriser"),
      ],
    },
    {
      code: "M9-IV", domaine: NOMBRES, // = CI 4e C1-L4
      texte: "Équations et inéquations : ax + b = 0 (a, b rationnels), ax + b ≥ 0 ; vérifier qu'un nombre est solution ; résoudre ; problèmes s'y ramenant.",
      couverture: "complete",
      micros: [
        ...m("4e", "equation_reconnaitre", "equation_traduire", "equation_resoudre_simple", "equation_resoudre_reduction", "equation_verifier", "equation_probleme", "ordre_regles", "inequation_college"),
        ...m("seconde", "inequation_resoudre", "intervalle_representer"),
      ],
    },
    {
      code: "M10-I", domaine: DONN, // neuf
      texte: "Proportionnalité : suites de nombres proportionnels, coefficient ; a/b = c/d équivaut à ad = bc ; propriétés de linéarité du tableau ; compléter un tableau, justifier une situation de proportionnalité, problèmes.",
      couverture: "complete",
      micros: [
        ...m("4e", "prop_quatrieme", "prop_relation"),
        ...m("6e", "prop_reconnaitre", "prop_table", "prop_coeff"),
      ],
    },
    {
      code: "M10-II", domaine: DONN, // ~ CI 4e C2-L1
      texte: "Statistiques (séries discrètes) : vocabulaire, tableau des effectifs ou des fréquences (en pourcentage) ; mode, moyenne ; diagrammes à bâtons, à bandes, pictogramme (représenter, interpréter).",
      couverture: "complete",
      micros: [
        ...m("4e", "stat_effectif", "stat_moyenne", "stat_lire_graphique"),
        ...m("5e", "stat_effectif_frequence", "stat_representer", "stat_mode"),
        ...m("3e", "stat_lire_tableau"),
      ],
      note: "Le pictogramme n'a pas de micro à lui.",
    },
    {
      code: "M11-I", domaine: PLAN, // = CI 4e C3-L2
      texte: "Distances : distance d'un point à une droite, de deux droites parallèles ; caractérisation de la bissectrice d'un angle (égalité de distances, appartenance d'un point).",
      couverture: "complete",
      micros: [
        ...m("6e", "bissectrice_definition", "bissectrice_construire", "bissectrice_probleme", "bissectrice_defi"),
        ...m("seconde", "geo_projete_orthogonal"),
        ...m("4e", "bissectrice_equidistance", "distance_point_droite", "distance_paralleles"),
      ],
    },
    {
      code: "M11-II", domaine: PLAN, // ~ CI 4e C3-L3
      texte: "Triangles : droite des milieux (propriété et réciproque) ; bissectrices et cercle inscrit, hauteurs et orthocentre, médianes et centre de gravité ; triangle rectangle : Pythagore, sa réciproque, relation métrique (produit des côtés de l'angle droit = hypoténuse × hauteur).",
      couverture: "complete",
      micros: [
        ...m("4e", "milieux_droite", "milieux_reciproque", "cercle_inscrit", "bissectrice_equidistance", "orthocentre", "mediane_triangle", "centre_gravite", "pythagore_reconnaitre", "pythagore_calculer_hypotenuse", "pythagore_calculer_cote", "pythagore_reciproque_verifier", "pythagore_reciproque_conclure", "pythagore_defi"),
        ...m("3e", "metrique_produit"),
      ],
    },
    {
      code: "M11-III", domaine: PLAN, // ~ CI 4e C3-L3 + C3-L1
      texte: "Cercle : positions relatives d'une droite et d'un cercle, tangente (en un point du cercle, passant par un point extérieur) ; secteur angulaire et angle au centre, arcs de même longueur, mesure de l'arc intercepté.",
      couverture: "partielle",
      micros: [
        ...m("4e", "cercle_droite_position", "tangente_rayon", "arc_longueur"),
        ...m("3e", "angle_inscrit_centre"),
      ],
      note: "Manque la construction des tangentes passant par un point extérieur au cercle.",
    },
    {
      code: "M11-IV", domaine: PLAN, // = CI 4e C3-L4
      texte: "Vecteurs : direction, sens, longueur, vecteur nul, égalité ; parallélogramme et vecteurs ; somme, relation de Chasles, opposé ; caractérisation vectorielle du milieu.",
      couverture: "complete",
      micros: m("seconde", "vecteur_definition", "vecteur_egalite", "vecteur_somme", "vecteur_chasles_calcul"),
      note: "Chez nous en seconde.",
    },
    {
      code: "M11-V", domaine: PLAN, // ~ CI 4e C3-L6
      texte: "Translation : translation et vecteur ; conservation de l'alignement, des distances, des angles ; image d'un point, d'une droite, d'un segment, d'un angle, d'un cercle ; reconnaître une translation et son vecteur ; justifier.",
      couverture: "complete",
      micros: m("4e", "sym_translation", "sym_transformation_propriete"),
    },
    {
      code: "M11-VI", domaine: PLAN, // neuf
      texte: "Repérage dans le plan : repère orthogonal, orthonormé ; coordonnées d'un point (abscisse, ordonnée) ; placer un point, lire ses coordonnées.",
      couverture: "complete",
      micros: [...m("4e", "repere_plan"), ...m("seconde", "repere_coordonnees_point")],
    },
    {
      code: "M12-I", domaine: ESPACE, // neuf
      texte: "Plans et droites de l'espace : positions relatives (parallélisme, orthogonalité) de deux droites, d'une droite et d'un plan, de deux plans, sur un pavé droit.",
      couverture: "complete",
      micros: m("seconde", "espace_positions_relatives", "espace_orthogonalite_droite_plan"),
      note: "Chez nous en seconde.",
    },
    {
      code: "M12-II", domaine: ESPACE, // ~ CI 3e C3-L7
      texte: "Pyramide : faces, arêtes, sommets, hauteur ; formule S + F = a + 2 ; patron, pyramide régulière, fabrication ; aire latérale, aire totale, volume.",
      couverture: "partielle",
      micros: [
        ...m("4e", "patron_pyramide", "volume_pyramide"),
        ...m("3e", "aire_pyramide_cone", "volume_pyramide"),
      ],
      note: "Patron, aires et volume couverts ; manque la formule S + F = a + 2 (sommets, faces, arêtes).",
    },
    {
      code: "M12-III", domaine: ESPACE, // ~ CI 3e C3-L7
      texte: "Cône de révolution : surface latérale, base, hauteur ; patron, fabrication ; aires, volume.",
      couverture: "partielle",
      micros: [...m("4e", "volume_cone"), ...m("3e", "aire_pyramide_cone", "volume_cone")],
      note: "Volume et aires couverts ; manque le patron du cône.",
    },
  ],
};

export const CAMEROUN_3E: ProgrammePays = {
  pays: "cameroun",
  cle: "3e",
  niveau: "Troisième (BEPC)",
  equivalentFrance: "3e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "M13-I", domaine: NOMBRES, // neuf
      texte: "Arithmétique : PGDC par l'algorithme des soustractions et par l'algorithme d'Euclide ; PPMC(a, b) × PGDC(a, b) = ab ; problèmes simples.",
      couverture: "partielle",
      micros: [...m("3e", "entier_pgcd_ppcm"), ...m("4e", "div_euclidienne")],
      note: "PGDC et PPMC par la décomposition couverts ; manquent l'algorithme des soustractions, l'algorithme d'Euclide et la relation PPMC × PGDC = ab.",
    },
    {
      code: "M13-II", domaine: NOMBRES, // ~ CI 4e C1-L2
      texte: "Nombres rationnels : additionner, soustraire, multiplier, diviser des nombres en écriture fractionnaire ou décimale ; problèmes.",
      couverture: "complete",
      micros: m("4e", "fraction_additionner", "fraction_multiplier", "fraction_diviser", "relatif_calcul", "relatif_probleme"),
    },
    {
      code: "M13-III", domaine: NOMBRES, // ~ CI 3e C1-L2 + C1-L3
      texte: "Nombres réels : racine carrée, √(a²), √(ab), √(a/b), ℝ et ses sous-ensembles ; calculs sur les radicaux, expression conjuguée, quotient sans radical au dénominateur ; comparer, ranger, encadrer (un réel, une somme, une différence, un produit, un quotient) ; intervalles ; puissance d'exposant entier relatif d'un réel.",
      couverture: "complete",
      micros: [
        ...m("5e", "relatif_valeur_absolue"),
        ...m("3e", "entier_racine_comprendre", "entier_racine_calculer", "entier_racine_encadrer", "entier_puissance_calcul"),
        ...m("4e", "puissance_exposant_negatif", "ordre_regles"),
        ...m("seconde", "racine_carre_de_a2", "racine_produit", "racine_simplification", "racine_somme", "ir_difference_carres", "racine_denominateur_rationnel", "reels_ensembles", "reels_encadrement", "encadrer_somme_produit", "comparer_difference_quotient", "intervalle_representer", "intervalle_appartenance"),
      ],
    },
    {
      code: "M13-IV", domaine: NOMBRES, // = CI 3e C1-L1
      texte: "Calcul littéral : polynôme (monôme, degré, coefficient), fraction rationnelle (condition d'existence, simplification) ; valeur numérique ; développer, réduire, ordonner un produit de deux polynômes ; égalités remarquables ; factoriser en produit de facteurs du premier degré.",
      couverture: "partielle",
      micros: [
        ...m("3e", "litteral_substituer", "litteral_reduire", "litteral_developper", "litteral_factoriser", "litteral_identite", "equation_produit_nul", "equation_carre_factoriser", "entier_puissance_calcul"),
        ...m("4e", "puissance_exposant_negatif"),
      ],
      note: "Les fractions rationnelles (valeurs interdites, simplification) n'ont pas de micro.",
    },
    {
      code: "M13-V", domaine: NOMBRES, // ~ CI 3e C1-L4
      texte: "Équations et inéquations du premier degré à une inconnue dans ℝ : ax + b = 0 et équations s'y ramenant ; ax + b > 0 ; ensemble solution en intervalles ; mettre un problème en équation ou en inéquation.",
      couverture: "complete",
      micros: [
        ...m("3e", "equation_resoudre_simple", "equation_resoudre_developper", "equation_produit_nul", "equation_verifier", "equation_probleme"),
        ...m("seconde", "inequation_resoudre", "inequation_intervalle"),
      ],
    },
    {
      code: "M13-VI", domaine: NOMBRES, // = CI 3e C1-L5
      texte: "Équations et inéquations du premier degré dans ℝ × ℝ : couples solutions, représentation ; système de deux équations (substitution), problèmes ; représenter les solutions d'une inéquation ou d'un système d'inéquations.",
      couverture: "complete",
      micros: m("seconde", "droite_systeme", "droite_intersection", "demi_plan_couple_solution", "demi_plan_representer", "demi_plan_systeme"),
      note: "Chez nous en seconde.",
    },
    {
      code: "M14-I", domaine: DONN, // ~ CI 3e C1-L6
      texte: "Applications linéaires et affines : définition, linéarité, proportionnalité, images et antécédents, coefficient directeur, sens de variation, représentation graphique ; applications affines par intervalles (exemples concrets).",
      couverture: "complete",
      micros: [
        ...m("3e", "fonction_affine_lineaire", "affine_reconnaitre", "affine_coeff_directeur", "affine_ordonnee_origine", "affine_calcul_image", "affine_expression", "affine_graphique", "affine_tracer", "affine_probleme", "affine_defi"),
        ...m("seconde", "fct_par_intervalles"),
      ],
      note: "Les fonctions affines par intervalles sont dans une micro de seconde.",
    },
    {
      code: "M14-II", domaine: DONN, // ~ CI 3e C2-L1
      texte: "Statistiques : regroupement en classes d'égale amplitude, classe modale, fréquence d'une classe, moyenne d'une série en classes ; diagrammes à bandes, à bâtons, circulaire, semi-circulaire, à lignes brisées.",
      couverture: "complete",
      micros: [
        ...m("3e", "stat_effectif_frequence", "stat_classes_regrouper", "stat_classe_modale_centre", "stat_moyenne_classes", "stat_lire_graphique"),
        ...m("6e", "stat_donnee_lire_circulaire"),
        ...m("5e", "stat_representer"),
        ...m("premiere", "info_rep_circulaire"),
      ],
    },
    {
      code: "M15-I", domaine: PLAN, // = CI 3e C3-L2
      texte: "Thalès dans le triangle : propriété directe (proportions, calcul d'une longueur), réciproque (parallélisme).",
      couverture: "complete",
      micros: [...m("3e", "thales_configuration", "thales_rapport", "thales_calculer_longueur", "thales_reciproque", "thales_rediger"), ...m("4e", "thales_reciproque_verifier", "thales_reciproque_conclure", "thales_defi")],
    },
    {
      code: "M15-II", domaine: PLAN, // ~ CI 3e C3-L1
      texte: "Trigonométrie dans le triangle rectangle : cosinus, sinus, tangente d'un angle aigu ; cos² α + sin² α = 1, tan α = sin α / cos α ; valeurs pour 0°, 30°, 45°, 60°, 90° ; calculatrice ; calculer une longueur ou un angle.",
      couverture: "partielle",
      micros: [
        ...m("3e", "trigo_triangle_rectangle", "trigo_cosinus", "trigo_sinus", "trigo_tangente", "trigo_choisir_rapport", "trigo_calculer_longueur", "trigo_calculer_angle", "trigo_defi"),
        ...m("seconde", "geo_trig_identite"),
      ],
      note: "Manquent les valeurs exactes pour 30°, 45°, 60°.",
    },
    {
      code: "M15-III", domaine: PLAN, // = CI 3e C3-L3
      texte: "Angles inscrits dans un cercle : secteur angulaire et angle au centre, angle inscrit, arc intercepté ; angle au centre et angles inscrits associés ; angles inscrits interceptant le même arc.",
      couverture: "complete",
      micros: m("3e", "angle_inscrit_centre", "angles_inscrits_meme_arc"),
    },
    {
      code: "M15-IV", domaine: PLAN, // neuf
      texte: "Polygones réguliers : triangle équilatéral et hexagone, carré et octogone, pentagone ; les construire inscrits dans un cercle ; éléments de symétrie ; mesure des angles.",
      couverture: "partielle",
      micros: m("5e", "polygone_regulier_reconnaitre", "polygone_regulier_angles", "polygone_regulier_aire"),
      note: "Reconnaissance et angles couverts (5e chez nous) ; manque la construction d'un polygone régulier inscrit dans un cercle.",
    },
    {
      code: "M15-V", domaine: PLAN, // ~ CI 3e C3-L4
      texte: "Multiplication d'un vecteur par un réel : définition, propriétés ; vecteurs colinéaires, vecteur directeur d'une droite ; construire ku ; parallélisme, alignement.",
      couverture: "complete",
      micros: m("seconde", "vecteur_produit_reel", "vecteur_point_defini", "vecteur_colinearite", "droite_vecteur_directeur"),
      note: "Chez nous en seconde.",
    },
    {
      code: "M15-VI", domaine: PLAN, // = CI 3e C3-L5
      texte: "Coordonnées d'un vecteur dans un repère orthonormé : coordonnées de AB, d'une somme, d'un produit par un réel ; colinéarité, orthogonalité, norme, distance de deux points.",
      couverture: "complete",
      micros: [
        ...m("seconde", "vecteur_coordonnees", "vecteur_egalite", "vecteur_combinaison_lineaire", "repere_milieu", "repere_distance", "vecteur_colinearite"),
        ...m("premiere-spe", "ps_orthogonalite"),
      ],
      note: "Chez nous en seconde et en 1re.",
    },
    {
      code: "M15-VII", domaine: PLAN, // neuf
      texte: "Homothétie : centre, rapport (valeurs simples et positives) ; longueurs multipliées par k, aires par k², angles conservés, parallélisme et orthogonalité conservés ; agrandir ou réduire une figure, image d'un point.",
      couverture: "complete",
      micros: m("3e", "sym_homothetie_reconnaitre", "sym_homothetie_construire", "sym_homothetie_rapport", "sym_transformation_effet"),
    },
    {
      code: "M15-VIII", domaine: PLAN, // ~ CI 3e C3-L6
      texte: "Équations de droites : équation cartésienne, vecteur directeur, coefficient directeur ; parallélisme et orthogonalité de deux droites ; tracer une droite ; équation par deux points, par un point et un vecteur ou un coefficient directeur, parallèle ou perpendiculaire à une droite ; appartenance d'un point, intersection de deux droites.",
      couverture: "complete",
      micros: [
        ...m("seconde", "droite_pente_ordonne", "droite_vecteur_directeur", "droite_equation_reduite", "droite_equation_cartesienne", "droite_parallelisme", "droite_perpendiculaire_coeff", "droite_intersection"),
        ...m("premiere-spe", "gr_droites"),
      ],
      note: "Chez nous en seconde.",
    },
    {
      code: "M16", domaine: ESPACE, // ~ CI 3e C3-L7
      texte: "Section d'une pyramide ou d'un cône de révolution par un plan parallèle à la base : section, tronc de pyramide et de cône (aire latérale, aire totale, volume) ; propriété de réduction (longueurs × k, aires × k², volumes × k³).",
      couverture: "partielle",
      micros: [
        ...m("3e", "section_cone_pyramide", "section_calculer_longueur", "aire_agrandissement_reduction", "volume_agrandissement_reduction", "volume_pyramide_cone_reduction"),
        ...m("4e", "agrandissement_volume"),
      ],
      note: "Sections et réduction couvertes ; restent les aires et le volume des troncs.",
    },
  ],
};
