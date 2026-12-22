// Sénégal, ÉDUCATION PRÉSCOLAIRE (petite, moyenne, grande section, 3-6 ans, avant le CI).
// Source : « Curriculum de l'éducation préscolaire », un guide par section
// (« Guide de la petite / moyenne / grande section — année 2023 »), ministère de
// l'Éducation nationale, Direction de l'Éducation préscolaire (DEPS), avec
// l'appui de la Banque mondiale (PIPADHS). C'est le curriculum « rénové », qui
// remplace celui « en vigueur depuis 2008 » (introduction du guide).
// ⚠️ Les sites du ministère ne répondaient pas le 22/12/2026 : PDF lus sur le
// même site de ressources que nos guides de l'élémentaire (fichiers « corrigé 2024 ») :
//   https://lecouloirdusavoir.com/GUIDE%20PETITE%20SECTION%20CORRIGE%202024.pdf
//   (idem MOYENNE, GRANDE)
// Aucun arrêté de généralisation trouvé : « en vigueur » n'est pas confirmé par
// un texte officiel, et une nouvelle réforme du préscolaire était annoncée fin 2025.
// Relevé le 22/12/2026 sur les tableaux « Planification des apprentissages » du
// DOMAINE 2, MATHÉMATIQUES (objectifs spécifiques et contenus, trois périodes
// par an) : PS p. 33-41, MS p. 34-43, GS p. 35-47.
// Trois activités : numériques, géométriques, de mesure. Numération jusqu'à 5
// en PS (dénombrer jusqu'à 3, puis 5), jusqu'à 10 en MS (dénombrer jusqu'à 9),
// jusqu'à 20 en GS (problèmes jusqu'à 10).
// Le curriculum n'a pas de codes. Les codes sont les nôtres : AN n = activités
// numériques, AG n = géométriques, AM n = de mesure ; les objectifs répétés
// d'une période à l'autre sont regroupés en un seul contenu.
// 22/12/2026 : solides (vrais objets : boule, cube, cylindre), plein et vide,
// nombres de 11 à 20 ajoutés à la maternelle du coach.
// Limites : pas de pyramide, pas de tableau à double entrée ; l'écriture des
// chiffres, le dessin et le découpage des formes se font en classe.

import type { Classe } from "@/lib/tutor-v4/catalog";
import type { ContenuPays, Couverture, ProgrammePays, RenvoiMicro } from "./types";

const m = (classe: Classe, ...micros: string[]): RenvoiMicro[] =>
  micros.map((micro) => ({ classe, micro }));

/** Un contenu sur une ligne : code, domaine, texte, couverture, micros, note. */
const c = (code: string, domaine: string, texte: string, couverture: Couverture, micros: RenvoiMicro[], note?: string): ContenuPays =>
  note ? { code, domaine, texte, couverture, micros, note } : { code, domaine, texte, couverture, micros };

const AN = "Activités numériques";
const AG = "Activités géométriques";
const AM = "Activités de mesure";

const SOURCE = "https://lecouloirdusavoir.com/ressources.html (guides du curriculum de l'éducation préscolaire, petite, moyenne et grande section)";
const VERSION = "Curriculum de l'éducation préscolaire, guides par section, MEN/DEPS, année 2023 (fichiers corrigés 2024), domaine 2 Mathématiques, relevé le 22/12/2026";
const SOLIDES = "Boule, cube et cylindre, sur de vrais objets dessinés ; la pyramide n'a pas de micro en maternelle.";
const DUREE = "Comparer deux durées (plus long, plus court) est une micro de notre grande section ; lent, rapide n'a pas de micro.";

const base = (cle: string, niveau: string, equivalentFrance: Classe, contenus: ContenuPays[]): ProgrammePays => ({
  pays: "senegal", cle, niveau, equivalentFrance, source: SOURCE, version: VERSION, contenus,
});

export const SENEGAL_PS = base("ps", "Petite section (préscolaire)", "ps", [
  c("AN 1", AN, "Suites organisées : réaliser un algorithme simple (alternance 1/1, puis 1/2) selon la couleur, la forme ou la taille.", "complete",
    [...m("ps", "ps_motif_copier", "ps_motif_cache"), ...m("ms", "ms_motif_continuer")]),
  c("AN 2", AN, "Comparer des collections d'objets : peu, beaucoup ; exprimer le résultat d'une comparaison avec « plus que ».", "complete",
    m("ps", "ps_comparer_plus_moins", "ps_comparer_pareil")),
  c("AN 3", AN, "Réaliser une collection de 1, 2, 3 objets, puis une petite collection (moins de 5) ; réaliser une collection qui comporte la même quantité d'objets qu'une autre (visible et proche).", "complete",
    m("ps", "ps_quantite_donner", "ps_comparer_chacun")),
  c("AN 4", AN, "Dénombrer une toute petite quantité d'objets (jusqu'à 2, puis 3), puis jusqu'à 5.", "complete",
    m("ps", "ps_quantite_voir", "ps_quantite_compter", "ps_quantite_doigts")),
  c("AN 5", AN, "Décomposer et recomposer les nombres 2 et 3 ; résoudre des problèmes par décomposition et recomposition mentale.", "partielle",
    m("ps", "ps_compo_composer"), "Composer (deux et un, trois) en petite section ; décomposer un nombre arrive dans notre moyenne section, avec 5."),
  c("AN 6", AN, "Résoudre des problèmes de quantités : ajout, retrait pour obtenir une collection donnée (nombres connus, sans recourir aux opérations).", "complete",
    m("ps", "ps_quantite_encore_un", "ps_pb_ajout", "ps_pb_retrait")),
  c("AN 7", AN, "Repérer le premier, le dernier, le deuxième et le troisième élément d'une suite ; lexique de position : devant, derrière ; correspondance entre la suite des nombres et le rang.", "complete",
    [...m("ps", "ps_espace_position"), ...m("ms", "ms_rang_premier_dernier", "ms_rang_compter")],
    "Devant, derrière en petite section ; premier, dernier et le rang sont des micros de notre moyenne section."),
  c("AN 8", AN, "Mémoriser la comptine numérique orale jusqu'à 2, puis 3 (jusqu'à 5 en fin d'année).", "complete",
    m("ps", "ps_quantite_comptine")),
  c("AN 9", AN, "Lire les nombres 1, 2 et 3 (identification et lecture).", "complete",
    m("ps", "ps_quantite_associer")),
  c("AG 1", AG, "Reconnaître des formes solides simples : cube, pyramide, boule, cylindre ; caractéristiques des formes.", "partielle",
    m("ms", "ms_solide_pareil", "ms_solide_roule"), `Dans notre moyenne section. ${SOLIDES}`),
  c("AG 2", AG, "Réaliser des constructions libres en assemblant des solides.", "hors-coach", [], "Manipulation en classe."),
  c("AG 3", AG, "Reconnaître des formes planes simples : carré, triangle, rectangle, cercle.", "complete",
    [...m("ps", "ps_forme_pareille", "ps_forme_ranger", "ps_forme_trou"), ...m("ms", "ms_forme_classer")],
    "Reconnaître en petite section ; les noms (triangle, carré, disque) arrivent dans notre moyenne section."),
  c("AG 4", AG, "Réaliser des puzzles (4 pièces au plus), des pavages ; reproduire un assemblage de formes simples à partir d'un modèle.", "complete",
    m("ps", "ps_forme_assembler", "ps_forme_trou")),
  c("AG 5", AG, "Reproduire des cercles à l'aide d'un gabarit.", "hors-coach", [], "Tracé en classe."),
  c("AM 1", AM, "Utiliser les notions petit, grand, long, court ; comparer des objets selon leur taille, leur longueur (plus long, plus court).", "complete",
    m("ps", "ps_longueur_comparer", "ps_longueur_pareil", "ps_longueur_escalier")),
  c("AM 2", AM, "Utiliser les notions lourd, léger ; comparer les masses des objets (plus lourd, plus léger).", "complete",
    m("ms", "ms_masse_balance"), "La balance arrive dans notre moyenne section."),
  c("AM 3", AM, "Utiliser les notions plein et vide.", "complete", m("ps", "ps_contenance_plein_vide")),
  c("AM 4", AM, "Explorer des durées : lent, rapide ; comparer des durées (plus lent, plus rapide ; plus long, plus court).", "partielle",
    m("gs", "gs_temps_duree"), DUREE),
]);

export const SENEGAL_MS = base("ms", "Moyenne section (préscolaire)", "ms", [
  c("AN 1", AN, "Suites organisées : réaliser un algorithme 1/1, 1/2, puis plus complexe (couleur et forme, forme et taille).", "complete",
    m("ms", "ms_motif_continuer", "ms_motif_cache", "ms_motif_intrus")),
  c("AN 2", AN, "Dénombrer de petites quantités (moins de 5), puis une quantité jusqu'à 6, 7, 8 et 9.", "complete",
    [...m("ms", "ms_quantite_compter", "ms_quantite_sans_oublier", "ms_quantite_doigts"), ...m("gs", "gs_quantite_denombrer", "gs_quantite_enumerer")],
    "Notre moyenne section compte jusqu'à 6 ; de 7 à 9, ce sont les micros de grande section."),
  c("AN 3", AN, "Réaliser une petite collection d'objets ; réaliser une collection qui comporte la même quantité qu'une autre (correspondance terme à terme) ; associer une constellation de dé à une quantité.", "complete",
    m("ms", "ms_quantite_donner", "ms_comparer_autant", "ms_quantite_voir", "ms_quantite_associer")),
  c("AN 4", AN, "Exprimer le résultat d'une comparaison avec « plus que » et « moins que ».", "complete",
    m("ms", "ms_comparer_plus_moins", "ms_comparer_compter", "ms_comparer_meme")),
  c("AN 5", AN, "Décomposer et recomposer les premiers nombres, de 4 jusqu'à 9 ; résoudre des problèmes par décomposition et recomposition mentale.", "complete",
    [...m("ms", "ms_compo_composer", "ms_compo_decomposer"), ...m("gs", "gs_compo_composer", "gs_compo_decomposer", "gs_compo_cinq")],
    "Jusqu'à 5 ou 6 dans notre moyenne section ; au-delà, les micros de grande section."),
  c("AN 6", AN, "Résoudre des problèmes de quantités et de partage : ajout, retrait pour obtenir une collection donnée ; distribution, partage (sans recourir aux opérations).", "complete",
    m("ms", "ms_quantite_un_de_plus", "ms_pb_tout", "ms_pb_retrait", "ms_pb_chapeau", "ms_pb_partage", "ms_pb_groupement")),
  c("AN 7", AN, "Repérer le premier et le dernier, le deuxième et le troisième élément d'une suite ; lexique de position : devant, derrière ; correspondance entre la suite des nombres et le rang.", "complete",
    m("ms", "ms_rang_premier_dernier", "ms_rang_compter", "ms_espace_position")),
  c("AN 8", AN, "Mémoriser la comptine numérique orale jusqu'à 4, 5, puis 10.", "complete",
    [...m("ms", "ms_comptine_apres", "ms_rang_bande"), ...m("gs", "gs_comptine_apres")]),
  c("AN 9", AN, "Lire les nombres jusqu'à 4, 5, 6, 7, 8, puis 10.", "complete",
    [...m("ms", "ms_quantite_chiffres", "ms_quantite_associer"), ...m("gs", "gs_quantite_chiffres")],
    "Les chiffres de 1 à 6 dans notre moyenne section, de 1 à 10 en grande section."),
  c("AG 1", AG, "Identifier quelques solides : boule, pyramide, cube, cylindre.", "partielle",
    [...m("ms", "ms_solide_pareil", "ms_solide_roule"), ...m("gs", "gs_solide_nommer")], SOLIDES),
  c("AG 2", AG, "Identifier des formes simples : carré, triangle, cercle, rectangle.", "complete",
    [...m("ms", "ms_forme_pareille", "ms_forme_classer"), ...m("gs", "gs_forme_nommer")],
    "Triangles, carrés, disques dans notre moyenne section ; le rectangle est nommé en grande section."),
  c("AG 3", AG, "Faire des puzzles (6 pièces au plus) ; reproduire un assemblage de formes simples à partir d'un modèle.", "complete",
    m("ms", "ms_forme_poser", "ms_forme_assembler")),
  c("AG 4", AG, "Découper des formes ; reproduire des formes simples à l'aide d'un gabarit.", "hors-coach", [], "Découpage et tracé en classe."),
  c("AM 1", AM, "Utiliser les notions petit, grand, long, court ; comparer des objets selon leur taille, leur longueur (plus long, plus court).", "complete",
    m("ms", "ms_longueur_comparer", "ms_longueur_groupes", "ms_longueur_ranger")),
  c("AM 2", AM, "Utiliser les notions lourd, léger ; comparer les masses des objets (plus lourd, plus léger).", "complete",
    m("ms", "ms_masse_balance")),
  c("AM 3", AM, "Utiliser les notions plein et vide.", "complete", [...m("ps", "ps_contenance_plein_vide"), ...m("ms", "ms_contenance_comparer")]),
  c("AM 4", AM, "Explorer des durées : lent, rapide ; comparer des durées (plus lent, plus rapide ; plus long, plus court).", "partielle",
    m("gs", "gs_temps_duree"), DUREE),
]);

export const SENEGAL_GS = base("gs", "Grande section (préscolaire)", "gs", [
  c("AN 1", AN, "Suites organisées : compléter des algorithmes 1-1, 2-2, 1-1-1, 2-2-2, 2-1, 1-2-3, 2-1-1 (couleur, forme ou taille) ; trouver des erreurs dans un algorithme.", "complete",
    m("gs", "gs_motif_continuer", "gs_motif_cache", "gs_motif_intrus", "gs_motif_evolutif", "gs_motif_meme_regle")),
  c("AN 2", AN, "Créer un algorithme : 1-1, puis 1-1-1 ou 2-2-2.", "hors-coach", [], "Inventer sa propre suite se fait en classe, avec du matériel."),
  c("AN 3", AN, "Utiliser, lire et compléter un tableau à double entrée (à trous, grâce à des indices) ; notion de tri selon la forme, la couleur, la nature.", "partielle",
    m("gs", "gs_couleur_classer", "gs_forme_classer"), "Trier par couleur et par forme, oui ; pas de tableau à double entrée en maternelle : micro à écrire."),
  c("AN 4", AN, "Reconnaître une petite quantité jusqu'à 5 dans ses représentations usuelles (cartes à jouer, dés, dominos).", "complete",
    m("gs", "gs_quantite_voir")),
  c("AN 5", AN, "Comparer de petites collections avec « plus que », « moins que », « autant de… que de… » ; comparer de grandes collections (jusqu'à 20).", "complete",
    [...m("gs", "gs_quantite_plus_moins", "gs_quantite_autant", "gs_quantite_comparer", "gs_quantite_ranger"), ...m("cp", "cp_entier_comparer")],
    "Jusqu'à 10 dans notre grande section ; jusqu'à 20, les micros du CP."),
  c("AN 6", AN, "Réaliser une collection identique à une autre (correspondance terme à terme) ; construire une collection équipotente à une collection éloignée.", "complete",
    m("gs", "gs_quantite_constituer", "gs_quantite_autant", "gs_quantite_meme_nombre")),
  c("AN 7", AN, "Associer et reconnaître différentes représentations des nombres de 0 à 10 : dé, doigts, cartes à points, écriture chiffrée, disposition inhabituelle des objets.", "complete",
    m("gs", "gs_quantite_associer", "gs_quantite_doigts", "gs_quantite_chiffres", "gs_quantite_meme_nombre")),
  c("AN 8", AN, "Décomposer les nombres de 4 à 10 (décompositions additives) ; résoudre des problèmes de complément et de décomposition.", "complete",
    m("gs", "gs_compo_composer", "gs_compo_decomposer", "gs_compo_cinq", "gs_compo_doubles", "gs_pb_manque")),
  c("AN 9", AN, "Dénombrer une collection d'objets jusqu'à 6, 8, puis 10 ; construire une collection ; compléter une collection pour atteindre un nombre donné.", "complete",
    m("gs", "gs_quantite_denombrer", "gs_quantite_enumerer", "gs_quantite_constituer", "gs_pb_manque")),
  c("AN 10", AN, "Résoudre des problèmes d'ajout, de retrait ou de partage ; trouver le résultat d'un ajout, d'un retrait (nombres connus, sans recourir aux opérations).", "complete",
    m("gs", "gs_pb_reunion", "gs_pb_ajout", "gs_pb_retrait", "gs_pb_ecart", "gs_pb_partage", "gs_pb_groupement", "gs_quantite_un_de_plus")),
  c("AN 11", AN, "Surcompter (compter sans partir de 1), compter à rebours.", "complete",
    m("gs", "gs_calcul_surcompter", "gs_comptine_rebours")),
  c("AN 12", AN, "Utiliser le nombre pour désigner un rang, une position : le premier, le dernier, 1er, 2e, 3e… ; placer un élément en connaissant sa position et le sens du parcours ; garder en mémoire la position des objets.", "complete",
    m("gs", "gs_rang_premier_dernier", "gs_rang_compter", "gs_rang_sens", "gs_rang_avancer")),
  c("AN 13", AN, "Réciter la comptine numérique jusqu'à 10, 15, puis 20 ; dire la suite à partir d'un nombre donné ; suite orale avec des ruptures.", "complete",
    [...m("gs", "gs_comptine_apres", "gs_comptine_deux"), ...m("cp", "cp_suite_compter_avant")],
    "Jusqu'à 10 dans notre grande section ; jusqu'à 20, la micro du CP."),
  c("AN 14", AN, "Reconnaître l'écriture chiffrée des nombres jusqu'à 10 ; lire les nombres jusqu'à 20 avec un support ; retrouver un nombre sur la bande numérique.", "complete",
    [...m("gs", "gs_quantite_chiffres", "gs_rang_bande", "gs_rang_bande_20"), ...m("cp", "cp_entier_lire_ecrire")],
    "Les chiffres de 1 à 10 au programme français ; jusqu'à 20, la micro « pour aller plus loin » de grande section, puis celle du CP."),
  c("AN 15", AN, "Écrire les chiffres (avec le doigt, en pâte à modeler), puis les nombres jusqu'à 10 sans modèle.", "hors-coach", [], "Le geste d'écriture s'apprend en classe."),
  c("AG 1", AG, "Différencier des formes simples : cercle, carré, triangle, rectangle.", "complete",
    m("gs", "gs_forme_pareille", "gs_forme_trier", "gs_forme_classer", "gs_forme_nommer")),
  c("AG 2", AG, "Reproduire un assemblage de formes à partir d'un modèle ou sans modèle ; paver une surface ; puzzles de plusieurs pièces, tangram.", "complete",
    m("gs", "gs_forme_assembler")),
  c("AG 3", AG, "Dessiner des formes simples (cercle, carré, triangle, rectangle) ; découper des formes ; tracer avec une règle.", "hors-coach", [], "Dessin, découpage et tracé en classe."),
  c("AG 4", AG, "Différencier des formes simples : cube, cylindre, pyramide.", "partielle",
    m("gs", "gs_solide_nommer", "gs_solide_empreinte"), SOLIDES),
  c("AG 5", AG, "Assembler librement des solides ; reproduire une construction, un assemblage de solides à partir d'un modèle.", "hors-coach", [], "Manipulation en classe."),
  c("AM 1", AM, "Comparer des objets selon leur longueur ; comparer des tailles en utilisant une toise ; ranger dans l'ordre croissant ou décroissant selon la longueur.", "complete",
    m("gs", "gs_longueur_comparer", "gs_longueur_ranger", "gs_longueur_temoin")),
  c("AM 2", AM, "Comparer des objets selon leur masse ; ranger dans l'ordre croissant ou décroissant selon la masse.", "complete",
    m("gs", "gs_masse_balance", "gs_masse_ranger", "gs_masse_pareil")),
  c("AM 3", AM, "Comparer des objets selon leur capacité (plein, vide) ; ranger dans l'ordre croissant ou décroissant selon la capacité.", "complete",
    [...m("ms", "ms_contenance_comparer"), ...m("gs", "gs_contenance_ranger")]),
  c("AM 4", AM, "Explorer des durées : comparer des événements selon la durée, des sons selon la durée (bref, long).", "complete",
    m("gs", "gs_temps_duree")),
]);
