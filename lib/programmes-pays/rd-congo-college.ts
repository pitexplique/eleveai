// République démocratique du Congo : cycle terminal de l'éducation de base,
// 7e et 8e années (les anciennes 1re et 2e secondaires ; élèves de 12 à 14 ans).
// C'est l'équivalent du milieu de notre collège : le primaire congolais dure
// 6 ans, puis 7e-8e, puis 4 ans d'humanités (non traités ici).
// Source GOUVERNEMENTALE : « Programme éducatif du domaine d'apprentissage des
// sciences, sous-domaine Mathématiques », classe de 7e année (1re édition,
// Kinshasa, 2018) et classe de 8e année (2019), ministère de l'Enseignement
// primaire, secondaire et professionnel, Direction des programmes scolaires et
// matériel didactique (DIPROMAD). PDF sur le site du ministère de l'Éducation
// nationale, page « Programmes scolaires » :
//   https://edu-nc.gouv.cd/programmes-nationaux
//   7e : https://edu-nc.gouv.cd/wp-content/uploads/2022/09/PE7-MATH.pdf
//   8e : https://edu-nc.gouv.cd/wp-content/uploads/2022/09/PE8-MATH-16062019_DIPROMAD_MEPSP.pdf
// Relevé le 25/12/2026 sur les « matrices » du programme : 67 en 7e (MM1.1 à
// MM1.67), 42 en 8e (MM2.1 à MM2.42). Pour chacune : la catégorie de savoirs
// essentiels et le tableau « Actions de l'élève / Contenus » ; pas les exemples
// de situations. Les matrices voisines sont regroupées en une ligne.
// Langue : programme rédigé en FRANÇAIS (les langues nationales servent au
// début du primaire seulement).
// Vocabulaire congolais (héritage belge) : « mise en évidence » = factoriser par
// un facteur commun ; « amplitude » d'un angle = sa mesure ; « latte » = règle ;
// « caractères de divisibilité » = critères ; « exponentiation » = puissances ;
// « dilatations » = translations et homothéties ; « tableau recensé » = tableau
// des effectifs.
// Différences avec la Côte d'Ivoire : programme propre, pas de la famille HPM.
// Bases de numération en 7e, radian et grade en 8e, trinôme du second degré et
// systèmes dès la 8e, cube d'un binôme, tableur en statistique. Pas de Pythagore,
// de Thalès ni de vecteurs avant les humanités.
//
// Fin de ligne : d'où vient la ligne, par rapport à la matrice ivoirienne :
//   « = CI … »  renvois repris tels quels d'une ligne ivoirienne ;
//   « ~ CI … »  renvois repris d'une ligne ivoirienne, retouchés ;
//   « neuf »    ligne écrite de zéro.

import type { Classe } from "@/lib/tutor-v4/catalog";
import type { ProgrammePays, RenvoiMicro } from "./types";

const m = (classe: Classe, ...micros: string[]): RenvoiMicro[] =>
  micros.map((micro) => ({ classe, micro }));

const NOMBRES = "Nombres et opérations";
const ALGEBRE = "Algèbre";
const GEO = "Géométrie";
const DONN = "Organisation et gestion des données";

const SOURCE = "https://edu-nc.gouv.cd/programmes-nationaux";
const VERSION = "programmes éducatifs du domaine d'apprentissage des sciences, mathématiques, DIPROMAD, 2018 (7e) et 2019 (8e)";

export const RD_CONGO_7E: ProgrammePays = {
  pays: "rd-congo",
  cle: "7e",
  niveau: "7e année de l'éducation de base",
  equivalentFrance: "5e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "MM1.1-2", domaine: NOMBRES, // neuf
      texte: "Puissance d'un nombre dans ℕ (exposant, écrire un produit avec des exposants, calculer) ; polynôme arithmétique : écrire un nombre avec les puissances de 10, rang de chaque chiffre.",
      couverture: "complete",
      micros: [
        ...m("5e", "puissance_simple_notation", "puissance_simple_calculer"),
        ...m("4e", "puissance_comprendre", "puissance_calculer", "puissance_dix"),
        ...m("6e", "entier_rang", "entier_decomposer"),
      ],
    },
    {
      code: "MM1.3-5", domaine: NOMBRES, // neuf
      texte: "Bases de numération : écrire un naturel dans une base donnée (divisions successives), passer d'une base quelconque à la base dix, d'une base à une autre.",
      couverture: "absente",
      micros: [],
      note: "Aucune micro sur les bases autres que dix : hors des programmes français du collège.",
    },
    {
      code: "MM1.6-7", domaine: NOMBRES, // neuf
      texte: "Addition, soustraction, multiplication, division dans ℕ : vocabulaire, disposition pratique, propriétés.",
      couverture: "complete",
      micros: m("6e", "entier_addition_posee", "entier_soustraction_posee", "entier_multiplication_posee", "entier_division_posee", "entier_calcul_verifier", "entier_strategie_mentale"),
    },
    {
      code: "MM1.8-9", domaine: NOMBRES, // ~ CI 5e C1-L1
      texte: "Diviseurs et multiples d'un nombre, caractères de divisibilité, problèmes de partage ; nombres premiers inférieurs à 50, décomposition d'un naturel en produit de facteurs premiers.",
      couverture: "complete",
      micros: [
        ...m("5e", "div_multiple_diviseur", "div_critere_2_5_10", "div_critere_3_9", "div_lister_diviseurs"),
        ...m("4e", "premier_definition", "premier_determiner", "premier_decomposer"),
      ],
    },
    {
      code: "MM1.10-11", domaine: NOMBRES, // ~ CI 6e C1-L2
      texte: "Entiers relatifs : construction de ℤ et de ses sous-ensembles, représentation sur une droite orientée ; ordre dans ℤ, comparer, ranger.",
      couverture: "complete",
      micros: m("5e", "relatif_lire", "relatif_signe", "relatif_placer", "relatif_comparer"),
    },
    {
      code: "MM1.12-14", domaine: NOMBRES, // ~ CI 5e C1-L2
      texte: "Addition des entiers relatifs et propriétés ; soustraction : a − b = a + (−b) ; règle des parenthèses (introduire, supprimer).",
      couverture: "complete",
      micros: m("5e", "relatif_oppose", "relatif_addition", "relatif_soustraction", "relatif_calcul", "relatif_defi"),
    },
    {
      code: "MM1.15-17", domaine: NOMBRES, // ~ CI 4e C1-L1
      texte: "Multiplication et division des entiers relatifs (règles des signes) ; puissances dans ℤ : signe d'une puissance, exposant négatif écrit sous forme de fraction.",
      couverture: "complete",
      micros: m("4e", "relatif_multiplication", "relatif_division", "puissance_calculer", "puissance_exposant_negatif"),
    },
    {
      code: "MM1.18-22", domaine: NOMBRES, // neuf
      texte: "Nombres décimaux : lire, écrire, décomposer, comparer ; additionner, soustraire, multiplier, diviser (disposition pratique, propriétés) ; valeur approchée de π, circonférence du cercle ; problèmes (commerce, environnement).",
      couverture: "complete",
      micros: m("6e", "decimal_comparer", "decimal_additionner", "decimal_multiplier", "decimal_multiplier_decimaux", "decimal_diviser_par_entier", "decimal_diviser_par_decimal", "cercle_perimetre"),
      note: "La preuve par 9 n'est pas traitée.",
    },
    {
      code: "MM1.23-27", domaine: NOMBRES, // ~ CI 5e C1-L3
      texte: "Fractions : fraction irréductible, simplifier ; comparer (même dénominateur, même numérateur) ; réduire au même dénominateur, additionner, soustraire ; multiplier, diviser ; problèmes (règle de trois simple, pourcentage, commerce).",
      couverture: "complete",
      micros: [
        ...m("5e", "fraction_simplifier", "fraction_comparer", "fraction_additionner", "fraction_multiplier"),
        ...m("6e", "fraction_comparer"),
        ...m("4e", "fraction_additionner", "fraction_diviser"),
      ],
    },
    {
      code: "MM1.28-33", domaine: NOMBRES, // ~ CI 6e C2-L1
      texte: "Proportionnalité : rapports et proportions, tableau et coefficient de proportionnalité, problèmes ; pourcentage (fraction de dénominateur 100, calculer, appliquer) ; échelle (définition, représenter un objet, problèmes).",
      couverture: "complete",
      micros: [
        ...m("6e", "prop_reconnaitre", "prop_table", "prop_coeff", "prop_direct", "pourcentage_fraction", "pourcentage_calcul_simple", "echelle_distance_reelle", "echelle_distance_plan"),
        ...m("5e", "prop_quatrieme", "prop_pourcentage"),
        ...m("4e", "prop_relation"),
      ],
    },
    {
      code: "MM1.34-35", domaine: ALGEBRE, // neuf
      texte: "Expressions littérales : définition, lire, écrire ; monôme, polynôme, additionner des monômes, multiplier un monôme par un polynôme ; valeur numérique d'une expression littérale.",
      couverture: "complete",
      micros: [
        ...m("5e", "litteral_expression_comprendre", "litteral_substituer"),
        ...m("4e", "litteral_expression_reduire", "litteral_distributivite_simple"),
      ],
    },
    {
      code: "MM1.36-38", domaine: ALGEBRE, // ~ CI 4e C1-L3
      texte: "Factorisation : mise en évidence simple (facteur commun), mise en évidence par regroupement, produits remarquables (a + b)², (a − b)², (a + b)(a − b).",
      couverture: "partielle",
      micros: [
        ...m("4e", "litteral_facteur_commun", "litteral_factoriser_simple", "litteral_identite_lier_distributivite", "litteral_identite_developper", "litteral_identite_reconnaitre", "litteral_identite_choisir"),
        ...m("3e", "litteral_factoriser"),
      ],
      note: "Manque la factorisation par regroupement de termes.",
    },
    {
      code: "MM1.39-44", domaine: ALGEBRE, // ~ CI 4e C1-L4
      texte: "Équations du premier degré à une inconnue dans ℕ, ℤ, 𝔻 et ℚ : principes d'équivalence, équation impossible ou indéterminée, coefficients fractionnaires ; mise en équation de problèmes (commerce, santé, environnement), vérification.",
      couverture: "complete",
      micros: m("4e", "equation_reconnaitre", "equation_traduire", "equation_resoudre_simple", "equation_resoudre_reduction", "equation_verifier", "equation_probleme"),
    },
    {
      code: "MM1.45+61", domaine: GEO, // neuf
      texte: "Quadrilatères : caractéristiques communes et quadrilatères particuliers ; périmètre et aire du carré, du rectangle, du parallélogramme, du losange, du trapèze ; construire un rectangle d'aire donnée.",
      couverture: "complete",
      micros: [
        ...m("6e", "aire_perimetre_carre", "aire_perimetre_rectangle", "aire_rectangle", "aire_carre"),
        ...m("5e", "para_reconnaitre", "para_particuliers", "aire_parallelogramme", "aire_losange", "aire_trapeze"),
      ],
    },
    {
      code: "MM1.46-48", domaine: GEO, // ~ CI 6e C3-L7
      texte: "Solides : cube, parallélépipède rectangle, pyramide, cylindre, cône ; patrons, construction ; aire totale du cube, du parallélépipède rectangle, du cylindre, du cône ; volume du cube et du parallélépipède rectangle.",
      couverture: "partielle",
      micros: [
        ...m("cm2", "solide_sommet_arete_face", "solide_patron", "solide_patron_construire"),
        ...m("6e", "patron_pave_dimensions"),
        ...m("5e", "volume_pave", "patron_prisme_cylindre"),
        ...m("4e", "patron_pyramide"),
        ...m("3e", "aire_prisme_droit", "aire_cylindre", "aire_pyramide_cone"),
      ],
      note: "Manque le patron du cône. Les aires du cylindre et du cône sont en 3e chez nous.",
    },
    {
      code: "MM1.49-51", domaine: GEO, // ~ CI 6e C3-L1
      texte: "Point, droite, plan : modèles physiques, représentation ; demi-droite, segment de droite ; parties convexes et parties concaves du plan.",
      couverture: "partielle",
      micros: [
        ...m("cm2", "droite_reconnaitre", "droite_tracer"),
        ...m("ce2", "ce2_droite_alignement"),
      ],
      note: "Manquent les parties convexes et concaves du plan.",
    },
    {
      code: "MM1.52-56", domaine: GEO, // ~ CI 6e C3-L4
      texte: "Angles : définition, notation, mesure de l'amplitude, classification ; angles particuliers ; angles opposés par le sommet ; angles complémentaires et supplémentaires ; reproduire et construire un angle (rapporteur, compas et règle).",
      couverture: "complete",
      micros: [
        ...m("6e", "angle_reconnaitre", "angle_droit", "angle_comparer", "angle_mesurer", "angle_tracer", "angle_relations"),
        ...m("5e", "angle_paires"),
      ],
    },
    {
      code: "MM1.57-58", domaine: GEO, // = CI 6e C3-L5
      texte: "Triangles : définition, éléments, classification, triangles particuliers ; droites remarquables : hauteurs, médianes, médiatrices, bissectrices (définir, construire).",
      couverture: "complete",
      micros: [
        ...m("6e", "triangle_type_cote", "triangle_type_angle", "triangle_defi", "mediatrice_construire"),
        ...m("5e", "triangle_construire", "aire_triangle"),
        ...m("4e", "triangle_droites", "aire_perimetre_triangle", "mediane_triangle"),
      ],
    },
    {
      code: "MM1.59-60", domaine: GEO, // ~ CI 6e C3-L3
      texte: "Cercle et disque : centre, rayon, diamètre, corde, arc, demi-cercle ; différence entre cercle et disque ; tracer un cercle de rayon donné.",
      couverture: "complete",
      micros: m("6e", "cercle_vocabulaire", "cercle_ensemble", "cercle_distance"),
    },
    {
      code: "MM1.62-67", domaine: DONN, // ~ CI 5e C2-L2
      texte: "Statistique : population, échantillon, individu, caractère ; collecte des données, tableau brut et tableau recensé ; diagramme en bandes et diagramme en bâtons ; moyenne arithmétique simple et moyenne pondérée.",
      couverture: "partielle",
      micros: [
        ...m("5e", "stat_donnee_organiser", "stat_effectif_frequence", "stat_representer", "stat_moyenne"),
        ...m("4e", "stat_effectif", "stat_moyenne"),
      ],
      note: "Tableaux, diagrammes et moyennes couverts ; manque le vocabulaire : population, échantillon, caractère.",
    },
  ],
};

export const RD_CONGO_8E: ProgrammePays = {
  pays: "rd-congo",
  cle: "8e",
  niveau: "8e année de l'éducation de base",
  equivalentFrance: "4e",
  source: SOURCE,
  version: VERSION,
  contenus: [
    {
      code: "MM2.1-3", domaine: NOMBRES, // ~ CI 5e C1-L2
      texte: "Entiers relatifs : valeur absolue ; addition, soustraction et ordre dans ℤ ; règle des parenthèses et règle de priorité des opérations.",
      couverture: "complete",
      micros: [
        ...m("5e", "relatif_valeur_absolue", "relatif_comparer", "relatif_addition", "relatif_soustraction", "relatif_calcul"),
        ...m("cm2", "calcul_priorite"),
      ],
    },
    {
      code: "MM2.4", domaine: NOMBRES, // ~ CI 4e C1-L1
      texte: "Exponentiation : puissances d'un nombre, puissances d'exposant négatif (partages successifs en deux), calculs.",
      couverture: "complete",
      micros: m("4e", "puissance_comprendre", "puissance_calculer", "puissance_exposant_negatif", "puissance_calcul"),
    },
    {
      code: "MM2.5-7", domaine: NOMBRES, // ~ CI 4e C1-L2
      texte: "Décimaux relatifs : partie entière, partie décimale ; intervalles, encadrement, valeur approchée à 10⁻ⁿ près, ordre de grandeur, encadrement d'une somme et d'un produit ; addition, soustraction, multiplication.",
      couverture: "complete",
      micros: [
        ...m("6e", "decimal_arrondir"),
        ...m("5e", "approx_defaut_exces", "approx_troncature_arrondi", "relatif_calcul"),
        ...m("4e", "relatif_multiplication"),
        ...m("seconde", "intervalle_representer", "reels_encadrement", "encadrer_somme_produit"),
      ],
      note: "Intervalles et encadrement d'une somme ou d'un produit : micros de seconde.",
    },
    {
      code: "MM2.8-12", domaine: NOMBRES, // ~ CI 4e C1-L2
      texte: "Nombres rationnels : ensembles 𝔻 et ℚ, passer d'un décimal à une fraction et inversement ; fractions équivalentes, simplifier par décomposition en facteurs premiers ; additionner, soustraire, multiplier, diviser dans ℚ.",
      couverture: "complete",
      micros: [
        ...m("4e", "fraction_rationnel", "fraction_simplifier", "fraction_comparer", "fraction_additionner", "fraction_multiplier", "fraction_inverse", "fraction_diviser"),
        ...m("6e", "fraction_decimal"),
      ],
    },
    {
      code: "MM2.13", domaine: NOMBRES, // neuf
      texte: "Proportionnalité : taxe sur la valeur ajoutée (TVA), prix de vente hors taxe et taxe comprise, calculs.",
      couverture: "complete",
      micros: [
        ...m("cm2", "facture_tva"),
        ...m("4e", "prop_pourcentage", "prop_evolution"),
      ],
    },
    {
      code: "MM2.14-16", domaine: ALGEBRE, // ~ CI 4e C1-L3
      texte: "Expressions algébriques : valeur numérique ; monômes et polynômes (coefficient, puissances de lettres) ; addition, soustraction et multiplication de polynômes.",
      couverture: "complete",
      micros: [
        ...m("4e", "litteral_expression_substituer", "litteral_expression_reduire", "litteral_distributivite_simple", "litteral_distributivite_double", "litteral_distributivite_reduire"),
        ...m("3e", "litteral_reduire", "litteral_developper"),
      ],
    },
    {
      code: "MM2.17", domaine: ALGEBRE, // ~ CI 4e C1-L3
      texte: "Identités usuelles : carré d'un binôme, cube d'un binôme ; factoriser avec (a + b)² et (a + b)³.",
      couverture: "partielle",
      micros: [
        ...m("4e", "litteral_identite_developper", "litteral_identite_reconnaitre", "litteral_identite_choisir", "litteral_identite_defi"),
        ...m("3e", "litteral_identite"),
      ],
      note: "Carré d'un binôme couvert ; manque le cube d'un binôme (a + b)³.",
    },
    {
      code: "MM2.18", domaine: ALGEBRE, // neuf
      texte: "Trinôme du second degré : décomposer (factoriser) le trinôme ; équation produit : résoudre chaque facteur, écrire l'ensemble des solutions.",
      couverture: "complete",
      micros: [
        ...m("3e", "litteral_factoriser", "equation_produit_nul", "equation_carre_factoriser"),
        ...m("premiere-spe", "sd_factorisation"),
      ],
      note: "La factorisation d'un trinôme quelconque est en 1re chez nous.",
    },
    {
      code: "MM2.19-22", domaine: ALGEBRE, // ~ CI 4e C1-L4
      texte: "Équations du premier degré à une inconnue dans ℕ, ℤ et ℚ : ax + b = c, principes d'équivalence, équations réductibles au premier degré ; problèmes s'y ramenant, vérification.",
      couverture: "complete",
      micros: [
        ...m("4e", "equation_traduire", "equation_resoudre_simple", "equation_resoudre_reduction", "equation_verifier", "equation_probleme"),
        ...m("3e", "equation_resoudre_developper"),
      ],
    },
    {
      code: "MM2.23-24", domaine: ALGEBRE, // ~ CI 3e C1-L5
      texte: "Système de deux équations du premier degré à deux inconnues : méthodes par addition, par substitution, par comparaison ; problèmes se ramenant à un système.",
      couverture: "complete",
      micros: m("seconde", "droite_systeme", "droite_intersection"),
      note: "Chez nous en seconde.",
    },
    {
      code: "MM2.25-26", domaine: GEO, // neuf
      texte: "Aires et volumes des solides : unités ; cube, parallélépipède rectangle ; cône, sphère et boule ; prisme, cylindre : patrons, aires latérales, volumes.",
      couverture: "partielle",
      micros: [
        ...m("5e", "volume_pave", "volume_prisme", "volume_cylindre", "patron_prisme_cylindre"),
        ...m("4e", "volume_cone"),
        ...m("3e", "aire_prisme_droit", "aire_cylindre", "aire_pyramide_cone", "volume_cone", "aire_sphere", "volume_boule"),
      ],
      note: "Aires et volumes couverts ; manque le patron du cône.",
    },
    {
      code: "MM2.27", domaine: GEO, // neuf
      texte: "Représentations sur le plan : arêtes et faces du cube et du parallélépipède rectangle, dessin en perspective cavalière.",
      couverture: "complete",
      micros: [
        ...m("6e", "vision_representation"),
        ...m("4e", "vision_representation"),
        ...m("3e", "volume_representation"),
      ],
    },
    {
      code: "MM2.28-29", domaine: GEO, // ~ CI 4e C3-L2
      texte: "Positions relatives de deux droites (sécantes, parallèles, direction) ; distances dans le plan : axe gradué, deux axes perpendiculaires, distance de deux points, distance d'un point à une droite, inégalité triangulaire.",
      couverture: "complete",
      micros: [
        ...m("cm2", "droite_parallele", "droite_perpendiculaire"),
        ...m("6e", "distance_definition", "distance_inegalite"),
        ...m("4e", "distance_point_droite", "repere_plan"),
        ...m("5e", "triangle_construire"),
      ],
    },
    {
      code: "MM2.30-31", domaine: GEO, // ~ CI 5e C3-L1
      texte: "Angles : unités de mesure (degré, radian, grade) et conversions ; deux parallèles coupées par une sécante : angles correspondants, alternes-internes, alternes-externes, intérieurs ou extérieurs du même côté, opposés par le sommet.",
      couverture: "partielle",
      micros: [
        ...m("5e", "angle_paires", "angle_paralleles"),
        ...m("6e", "angle_relations"),
        ...m("premiere-spe", "trig_radian"),
      ],
      note: "Angles et parallèles couverts ; le radian est en 1re chez nous et le grade n'est pas traité.",
    },
    {
      code: "MM2.32-33", domaine: GEO, // ~ CI 5e C3-L3
      texte: "Triangle : classer selon les côtés et les angles, construire au compas et à la latte, aire ; parallélogramme : propriétés (côtés, diagonales, angles opposés), rectangle, carré, losange, construire, aire et périmètre.",
      couverture: "complete",
      micros: [
        ...m("6e", "triangle_type_cote", "triangle_type_angle"),
        ...m("5e", "triangle_construire", "aire_triangle", "para_reconnaitre", "para_cotes_angles", "para_diagonales", "para_particuliers", "para_construire", "aire_parallelogramme"),
      ],
    },
    {
      code: "MM2.34-36", domaine: GEO, // ~ CI 5e C3-L4
      texte: "Cercle : positions relatives d'une droite et d'un cercle, de deux cercles ; cercle inscrit dans un triangle (bissectrices), cercle circonscrit (médiatrices) ; angle au centre et angle inscrit.",
      couverture: "partielle",
      micros: [
        ...m("4e", "cercle_droite_position", "tangente_rayon", "cercle_inscrit", "bissectrice_equidistance"),
        ...m("6e", "circonscrit_concourantes", "circonscrit_construire"),
        ...m("3e", "angle_inscrit_centre"),
      ],
      note: "Manquent les positions relatives de deux cercles.",
    },
    {
      code: "MM2.37", domaine: GEO, // neuf
      texte: "Projections dans le plan : projeté orthogonal d'un point sur une droite, projection sur une droite parallèlement à une autre.",
      couverture: "complete",
      micros: m("seconde", "geo_projete_orthogonal", "projection_parallele"),
      note: "Chez nous en seconde.",
    },
    {
      code: "MM2.38", domaine: GEO, // ~ CI 5e C3-L7
      texte: "Symétries : symétrie centrale et symétrie orthogonale d'un point, d'un segment, d'une figure ; caractéristiques.",
      couverture: "complete",
      micros: [
        ...m("6e", "sym_point", "sym_figure", "sym_propriete"),
        ...m("5e", "sym_centrale_point", "sym_centrale_figure", "sym_centrale_propriete"),
      ],
    },
    {
      code: "MM2.39", domaine: GEO, // ~ CI 4e C3-L6
      texte: "Dilatations du plan : translation, homothétie, identité ; construire l'image d'un point par une translation, par une homothétie.",
      couverture: "complete",
      micros: [
        ...m("4e", "sym_translation", "sym_transformation_propriete"),
        ...m("3e", "sym_homothetie_reconnaitre", "sym_homothetie_construire"),
      ],
    },
    {
      code: "MM2.40-42", domaine: DONN, // ~ CI 4e C2-L1
      texte: "Statistique : population, caractère, fréquence, mode ; diagrammes en bâtons, en bandes, circulaire (au tableur) ; moyenne arithmétique simple et pondérée (au tableur).",
      couverture: "complete",
      micros: [
        ...m("5e", "stat_effectif_frequence", "stat_mode", "stat_representer"),
        ...m("6e", "stat_donnee_lire_circulaire"),
        ...m("4e", "stat_effectif", "stat_moyenne", "stat_lire_graphique"),
        ...m("premiere", "info_tableur_diagramme"),
      ],
    },
  ],
};
