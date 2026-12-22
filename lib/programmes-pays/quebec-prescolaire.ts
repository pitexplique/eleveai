// Québec, ÉDUCATION PRÉSCOLAIRE : maternelle 4 ans et maternelle 5 ans.
// Source OFFICIELLE : « Programme de formation de l'école québécoise – Éducation
// préscolaire – Programme-cycle de l'éducation préscolaire », ministère de
// l'Éducation du Québec, 2e édition 2023 (ISBN 978-2-550-95854-3 ; 1re édition 2020) :
// https://cdn-contenu.quebec.ca/cdn-contenu/education/pfeq/prescolaire/Programme-cycle-prescolaire.pdf
// Relevé le 22/12/2026 ; c'est le fichier que sert la page du ministère
// (quebec.ca, mise à jour le 15/12/2026).
// ⚠️ C'est un programme-CYCLE : il ne sépare pas les 4 ans des 5 ans, et ne
// donne aucune borne numérique. Une seule matrice, donc, pour les deux années.
// La mathématique tient en UNE liste de 19 « éléments d'observation » (domaine
// cognitif, compétence « Découvrir le monde qui l'entoure », axe Pensée,
// p. 50), donnée « à titre indicatif » (note 14 du programme). Nous y ajoutons
// quatre éléments du domaine physique et moteur (p. 21, organisation spatiale
// et temporelle) qui sont, chez nous, des micros de maths.
// Le programme ne numérote rien : codes « M » (mathématique) ou « PM »
// (physique et moteur) + rang dans la liste officielle.
// Ajouté le 22/12/2026, quand la maternelle du coach (PS, MS, GS) existe.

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

const MATH = "Domaine cognitif — Mathématique";
const MOT = "Domaine physique et moteur — Organisation spatiale et temporelle";

export const QUEBEC_MATERNELLE: ProgrammePays = {
  pays: "quebec",
  cle: "maternelle",
  niveau: "Maternelle 4 ans et 5 ans (éducation préscolaire)",
  equivalentFrance: "gs",
  source: "https://cdn-contenu.quebec.ca/cdn-contenu/education/pfeq/prescolaire/Programme-cycle-prescolaire.pdf",
  version: "Programme-cycle de l'éducation préscolaire, ministère de l'Éducation du Québec, 2e édition 2023, p. 21 et 50, relevé le 22/12/2026",
  contenus: [
    c("M-1", MATH, "Faire des prédictions (« C'est possible », « C'est impossible »).", "hors-coach", [],
      "Discussion en classe : pas de micro sur le possible et l'impossible en maternelle."),
    c("M-2", MATH, "Compter ou dénombrer des objets, mais pas nécessairement dans le bon ordre.", "complete",
      [...m("ps", "ps_quantite_compter"), ...m("ms", "ms_quantite_compter"), ...m("gs", "gs_quantite_denombrer")]),
    c("M-3", MATH, "Réciter la comptine des nombres, sans nécessairement faire le lien avec les nombres réels.", "complete",
      [...m("ps", "ps_quantite_comptine"), ...m("ms", "ms_comptine_apres"), ...m("gs", "gs_comptine_apres", "gs_comptine_rebours")]),
    c("M-4", MATH, "Expérimenter des jeux de dénombrement, d'association, de classement et de logique.", "complete",
      [...m("ps", "ps_quantite_associer", "ps_forme_ranger"), ...m("ms", "ms_quantite_associer", "ms_forme_classer", "ms_motif_intrus"), ...m("gs", "gs_quantite_associer", "gs_forme_classer", "gs_motif_intrus")]),
    c("M-5", MATH, "Reconnaître de petites quantités (trois points noirs sur un dé).", "complete",
      [...m("ps", "ps_quantite_voir"), ...m("ms", "ms_quantite_voir"), ...m("gs", "gs_quantite_voir")]),
    c("M-6", MATH, "Découvrir, manipuler, comparer, reconnaître et décrire des formes géométriques.", "complete",
      [...m("ps", "ps_forme_pareille", "ps_forme_trou"), ...m("ms", "ms_forme_pareille", "ms_forme_classer"), ...m("gs", "gs_forme_pareille", "gs_forme_trier", "gs_forme_nommer"), ...m("cp", "cp_figure_decrire")]),
    c("M-7", MATH, "Combiner des figures pour en créer de nouvelles.", "complete",
      [...m("ps", "ps_forme_assembler"), ...m("ms", "ms_forme_poser", "ms_forme_assembler"), ...m("gs", "gs_forme_assembler")]),
    c("M-8", MATH, "Reconnaître différentes quantités et grandeurs (beaucoup, peu, autant, plus que, moins que).", "complete",
      [...m("ps", "ps_comparer_plus_moins", "ps_comparer_chacun", "ps_longueur_comparer"), ...m("ms", "ms_comparer_plus_moins", "ms_comparer_autant", "ms_longueur_comparer"), ...m("gs", "gs_quantite_plus_moins", "gs_quantite_autant", "gs_longueur_comparer")]),
    c("M-9", MATH, "Résoudre des problèmes simples par une action (enlever [un de moins], ajouter [un de plus], partager) en utilisant des objets concrets.", "complete",
      [...m("ps", "ps_pb_ajout", "ps_pb_retrait", "ps_quantite_encore_un"), ...m("ms", "ms_pb_tout", "ms_pb_retrait", "ms_pb_partage", "ms_quantite_un_de_plus"), ...m("gs", "gs_pb_ajout", "gs_pb_retrait", "gs_pb_partage", "gs_quantite_un_de_plus")]),
    c("M-10", MATH, "Trier, ranger, classifier et comparer des objets (selon leur grandeur, leur couleur ou leur forme).", "partielle",
      [...m("ps", "ps_forme_ranger", "ps_longueur_escalier"), ...m("ms", "ms_forme_classer", "ms_longueur_groupes", "ms_longueur_ranger"), ...m("gs", "gs_forme_trier", "gs_forme_classer", "gs_longueur_ranger", "gs_masse_ranger")],
      "Tri par forme et rangement par grandeur ; pas de micro de tri par couleur."),
    c("M-11", MATH, "Former et comparer des collections réelles (regrouper des autos rouges).", "complete",
      [...m("ps", "ps_quantite_donner", "ps_comparer_pareil"), ...m("ms", "ms_quantite_donner", "ms_comparer_compter", "ms_comparer_meme"), ...m("gs", "gs_quantite_constituer", "gs_quantite_comparer", "gs_quantite_meme_nombre")]),
    c("M-12", MATH, "Dénombrer des collections en coordonnant un geste et le nombre correspondant.", "complete",
      [...m("ps", "ps_quantite_compter", "ps_quantite_doigts"), ...m("ms", "ms_quantite_sans_oublier", "ms_quantite_doigts"), ...m("gs", "gs_quantite_enumerer", "gs_quantite_doigts")]),
    c("M-13", MATH, "Manipuler différents objets, matériaux et instruments ou utiliser les technologies de l'information et de la communication (TIC) pour comparer, classer, compter, etc.", "hors-coach", [],
      "Manipulation en classe ; le coach est lui-même l'un de ces outils."),
    c("M-14", MATH, "Utiliser différents objets pour mesurer (bloc, mètre, ficelle).", "complete",
      [...m("gs", "gs_longueur_temoin"), ...m("cp", "cp_longueur_mesurer_unite")]),
    c("M-15", MATH, "Repérer des objets dans l'espace (derrière, devant, en haut, en bas, sous).", "complete",
      [...m("ps", "ps_espace_position"), ...m("ms", "ms_espace_position"), ...m("gs", "gs_espace_position")]),
    c("M-16", MATH, "Avancer un pion sur un jeu après avoir jeté un dé.", "complete",
      [...m("ms", "ms_rang_avancer"), ...m("gs", "gs_rang_avancer", "gs_pb_depart")]),
    c("M-17", MATH, "Poursuivre des suites logiques et des régularités ou en créer.", "partielle",
      [...m("ps", "ps_motif_copier", "ps_motif_cache"), ...m("ms", "ms_motif_continuer", "ms_motif_cache", "ms_motif_intrus"), ...m("gs", "gs_motif_continuer", "gs_motif_cache", "gs_motif_evolutif", "gs_motif_meme_regle")],
      "Poursuivre, compléter, transposer une suite : oui ; inventer sa propre suite se fait en classe."),
    c("M-18", MATH, "Découvrir les nombres (découvrir que le chiffre 4 correspond à son âge).", "complete",
      [...m("ps", "ps_quantite_associer"), ...m("ms", "ms_quantite_chiffres", "ms_quantite_associer"), ...m("gs", "gs_quantite_chiffres", "gs_quantite_associer")]),
    c("M-19", MATH, "Utiliser les nombres (compter le nombre de blocs qu'il utilise pour sa construction).", "complete",
      [...m("ms", "ms_quantite_compter", "ms_quantite_donner", "ms_rang_compter"), ...m("gs", "gs_quantite_denombrer", "gs_quantite_constituer", "gs_rang_compter")]),
    c("PM-1", MOT, "Se situer dans l'espace par rapport à des objets ou à une personne (derrière, en face de, en avant de, sous, entre, à gauche, à droite).", "partielle",
      [...m("ps", "ps_espace_position", "ps_espace_parcours"), ...m("ms", "ms_espace_position"), ...m("gs", "gs_espace_position", "gs_espace_gauche_droite", "gs_espace_fleches")],
      "Sur image seulement : se situer avec son propre corps se vit en classe."),
    c("PM-2", MOT, "Se référer au calendrier ou aux pictogrammes représentant l'horaire de la journée pour se repérer.", "complete",
      [...m("ps", "ps_temps_jour_nuit"), ...m("ms", "ms_temps_moments", "ms_temps_jours"), ...m("gs", "gs_temps_jours", "gs_temps_date", "gs_temps_mois")]),
    c("PM-3", MOT, "Reproduire une séquence rythmique.", "partielle",
      [...m("ms", "ms_motif_sonore"), ...m("gs", "gs_motif_sonore")],
      "Le coach fait écouter et reconnaître le motif ; le frapper soi-même se fait en classe."),
    c("PM-4", MOT, "Appliquer des notions temporelles (premier, dernier, avant, après, en même temps).", "complete",
      [...m("ps", "ps_temps_avant_apres"), ...m("ms", "ms_temps_ordre", "ms_rang_premier_dernier"), ...m("gs", "gs_temps_ordre", "gs_rang_premier_dernier")]),
    c("PM-5", MOT, "Explorer différents moyens de se repérer dans le temps (avec un sablier).", "partielle",
      m("gs", "gs_temps_duree"),
      "Comparer deux durées en grande section ; le sablier lui-même se manipule en classe."),
  ],
};
