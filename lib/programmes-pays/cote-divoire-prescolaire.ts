// Côte d'Ivoire, PRÉSCOLAIRE (maternelle : petite, moyenne, grande section, 3-5 ans).
// Source OFFICIELLE : « Programmes éducatifs et guides d'exécution — Maternelle »,
// un fascicule par section pour toutes les disciplines (partie « Programme
// MATHÉMATIQUES »), ministère de l'Éducation nationale, DPFC, programmes
// « recadrés » par l'approche par les compétences (PDF de nov. 2014, en ligne
// au 22/12/2026 sur la page officielle https://dpfc-ci.net/?page_id=301) :
//   https://dpfc-ci.net/wp-content/uploads/dpfc_fichiers/Programmes/prg_maternels/PETITE_SECTION_MATERELLE.pdf
//   …/MOYENNE_SECTION_MATERNELLE.pdf, …/GRANDE_SECTION_MATERNELLE.pdf
// Relevé le 22/12/2026 sur le CORPS DU PROGRAMME (tableaux « habiletés et
// contenus », leçon par leçon) : PS p. 129-134, MS p. 148-153, GS p. 149-153.
// Aucun programme plus récent sur le site de la DPFC ; son module de formation
// du préscolaire de décembre 2026 renvoie toujours à ces fascicules.
// Trois compétences, les mêmes dans les trois sections : 1 propriétés des objets
// (« les pré-numériques »), 2 suite des nombres, dénombrement, grandeurs
// (« la numération »), 3 repérage et formes géométriques.
// Codes : C n = compétence, T n = thème (compétence 3), L n = leçon, dans
// l'ordre du programme.
// Dénombrement : 1 à 5 en PS, 1 à 9 en MS, 1 à 16 en GS. Notre moyenne section
// s'arrête à 6 et notre grande section à 10 : les renvois montent d'une classe.
// Limites : le coach n'a pas de micro sur les matières ni le rôle des objets
// (compétence 1) ; la grandeur change à chaque section (longueur en PS, masse
// en MS, capacité en GS).
// 22/12/2026 : couleurs, capacité et nombres de 11 à 20 ajoutés à la
// maternelle du coach pour ces programmes (hors programme français).

import type { Classe } from "@/lib/tutor-v4/catalog";
import type { ContenuPays, Couverture, ProgrammePays, RenvoiMicro } from "./types";

const m = (classe: Classe, ...micros: string[]): RenvoiMicro[] =>
  micros.map((micro) => ({ classe, micro }));

/** Un contenu sur une ligne : code, domaine, texte, couverture, micros, note. */
const c = (code: string, domaine: string, texte: string, couverture: Couverture, micros: RenvoiMicro[], note?: string): ContenuPays =>
  note ? { code, domaine, texte, couverture, micros, note } : { code, domaine, texte, couverture, micros };

const PRENUM = "Compétence 1 — Les pré-numériques (propriétés des objets)";
const NUM = "Compétence 2 — La numération";
const POS = "Compétence 3 — Les positions, les orientations";
const FORMES = "Compétence 3 — Les formes géométriques";

const SOURCE = "https://dpfc-ci.net/?page_id=301";
const VERSION = "programmes éducatifs et guides d'exécution de la maternelle, MENET/DPFC (PDF de 2014), relevé le 22/12/2026";
const CORPS = "La position de son propre corps se vit en classe (jeu « Jacques, où es-tu ? »).";

const base = (cle: string, niveau: string, equivalentFrance: Classe, contenus: ContenuPays[]): ProgrammePays => ({
  pays: "cote-divoire", cle, niveau, equivalentFrance, source: SOURCE, version: VERSION, contenus,
});

export const COTE_DIVOIRE_PS = base("ps", "Petite section (maternelle)", "ps", [
  c("C1-L1", PRENUM, "Propriété couleur d'un objet : identifier, reconnaître la propriété couleur des objets ; distinguer des objets de différentes couleurs.", "complete",
    m("ps", "ps_couleur_reconnaitre")),
  c("C1-L2", PRENUM, "Tri des objets : identifier, comparer, choisir des objets de couleurs ; situation faisant appel au tri.", "complete",
    m("ps", "ps_couleur_trier", "ps_forme_ranger")),
  c("C1-L3", PRENUM, "Rangement d'objets : identifier, comparer, ordonner des objets (du plus petit au plus grand).", "complete",
    m("ps", "ps_longueur_comparer", "ps_longueur_escalier")),
  c("C2-L1", NUM, "Suite des nombres : dire la suite des nombres, les comptines numériques ; utiliser les jeux numériques.", "complete",
    m("ps", "ps_quantite_comptine", "ps_quantite_doigts")),
  c("C2-L2", NUM, "Dénombrement : identifier, dénombrer, produire une collection de 1 à 5 objets (comptage simple).", "complete",
    m("ps", "ps_quantite_voir", "ps_quantite_compter", "ps_quantite_donner", "ps_quantite_associer")),
  c("C2-L3", NUM, "Utilisation des termes « ajouter » et « enlever » : énumérer, apprécier le nombre d'objets d'une collection ; augmentation et diminution des objets d'une collection.", "complete",
    m("ps", "ps_quantite_encore_un", "ps_pb_ajout", "ps_pb_retrait", "ps_compo_composer")),
  c("C2-L4", NUM, "Comparaison de collections d'objets : comparer, réaliser des collections ; utiliser les termes « plus », « moins », « pareil ».", "complete",
    m("ps", "ps_comparer_plus_moins", "ps_comparer_chacun", "ps_comparer_pareil")),
  c("C2-L5", NUM, "Comparaison de grandeurs : identifier, comparer la longueur de deux objets.", "complete",
    m("ps", "ps_longueur_comparer", "ps_longueur_pareil")),
  c("C3-T1-L1", POS, "Perception de soi-même dans un espace donné : identifier, expliquer la position de soi-même.", "hors-coach", [], CORPS),
  c("C3-T1-L2", POS, "Perception des objets dans un espace donné : identifier, expliquer la position des objets.", "complete",
    m("ps", "ps_espace_position")),
  c("C3-T2-L1", FORMES, "Formes rondes : nommer, reconnaître, reproduire des objets de formes rondes.", "complete",
    [...m("ps", "ps_forme_pareille", "ps_forme_trou", "ps_forme_assembler"), ...m("ms", "ms_forme_classer")],
    "Reconnaître et assembler en petite section ; le nom (disque) arrive dans notre moyenne section."),
  c("C3-T2-L2", FORMES, "Formes carrées : nommer, reconnaître, reproduire des objets de formes carrées.", "complete",
    [...m("ps", "ps_forme_pareille", "ps_forme_ranger", "ps_forme_assembler"), ...m("ms", "ms_forme_classer")],
    "Reconnaître et assembler en petite section ; le nom (carré) arrive dans notre moyenne section."),
]);

export const COTE_DIVOIRE_MS = base("ms", "Moyenne section (maternelle)", "ms", [
  c("C1-L1", PRENUM, "Propriétés d'un objet : identifier, reconnaître, distinguer des objets de différentes couleurs, de différentes matières.", "partielle",
    m("ms", "ms_couleur_reconnaitre"), "Les couleurs, oui ; pas de micro sur les matières."),
  c("C1-L2", PRENUM, "Tri des objets : identifier, comparer, choisir des objets de différentes couleurs, de différentes matières.", "partielle",
    m("ms", "ms_couleur_trier", "ms_forme_classer", "ms_longueur_groupes"), "Tri par couleur, par forme et par longueur ; pas par matière."),
  c("C1-L3", PRENUM, "Classements des objets : identifier, déterminer, classer des objets de différentes couleurs, de différentes matières.", "partielle",
    m("ms", "ms_couleur_trier", "ms_forme_classer", "ms_longueur_groupes"), "Classer par couleur, par forme ou par longueur ; pas par matière."),
  c("C1-L4", PRENUM, "Le rythme simple : nommer, comparer, mettre en ordre des objets ; réaliser un rythme avec des objets de différentes couleurs et de différentes formes.", "complete",
    m("ms", "ms_motif_continuer", "ms_motif_cache", "ms_motif_intrus", "ms_motif_sonore")),
  c("C2-L1", NUM, "Suite des nombres : dire la suite des nombres, les comptines numériques ; utiliser les jeux numériques.", "complete",
    m("ms", "ms_comptine_apres", "ms_rang_bande", "ms_rang_avancer")),
  c("C2-L2", NUM, "Dénombrement : identifier, dénombrer, produire une collection de 1 à 9 objets (comptage simple).", "complete",
    [...m("ms", "ms_quantite_voir", "ms_quantite_compter", "ms_quantite_sans_oublier", "ms_quantite_donner", "ms_quantite_chiffres"), ...m("gs", "gs_quantite_denombrer", "gs_quantite_constituer")],
    "Notre moyenne section compte jusqu'à 6 ; de 7 à 9, ce sont les micros de grande section."),
  c("C2-L3", NUM, "Utilisation des termes « ajouter » et « enlever » : énumérer, comparer le nombre d'objets d'une collection ; augmentation et diminution des objets d'une collection.", "complete",
    m("ms", "ms_quantite_un_de_plus", "ms_pb_tout", "ms_pb_retrait", "ms_pb_chapeau", "ms_compo_composer")),
  c("C2-L4", NUM, "Comparaison de collections : comparer, réaliser des collections d'objets ; utiliser les termes « plus que », « moins que ».", "complete",
    m("ms", "ms_comparer_plus_moins", "ms_comparer_autant", "ms_comparer_compter", "ms_comparer_meme")),
  c("C2-L5", NUM, "Comparaison de grandeurs : identifier, comparer la masse de deux objets.", "complete",
    m("ms", "ms_masse_balance")),
  c("C3-T1-L1", POS, "Perception de soi-même dans un espace donné : identifier, expliquer la position de soi-même.", "hors-coach", [], CORPS),
  c("C3-T1-L2", POS, "Perception des objets dans un espace donné : identifier, expliquer la position des objets.", "complete",
    m("ms", "ms_espace_position")),
  c("C3-T2-L1", FORMES, "Formes carrées : nommer, reconnaître, reproduire des objets de formes carrées.", "complete",
    m("ms", "ms_forme_pareille", "ms_forme_classer", "ms_forme_poser", "ms_forme_assembler")),
  c("C3-T2-L2", FORMES, "Formes triangulaires : nommer, reconnaître, reproduire des objets de formes triangulaires.", "complete",
    m("ms", "ms_forme_pareille", "ms_forme_classer", "ms_forme_poser", "ms_forme_assembler")),
]);

export const COTE_DIVOIRE_GS = base("gs", "Grande section (maternelle)", "gs", [
  c("C1-L1", PRENUM, "Propriétés d'un objet : identifier, comparer des objets de différentes couleurs ; expliquer le rôle d'un objet.", "partielle",
    m("gs", "gs_couleur_classer"), "Comparer les couleurs, oui ; pas de micro sur le rôle des objets."),
  c("C1-L2", PRENUM, "Classements des objets : reconnaître des objets de différentes couleurs, déterminer le rôle d'un objet ; réaliser des regroupements d'objets selon la couleur et le rôle.", "partielle",
    m("gs", "gs_couleur_classer", "gs_forme_trier", "gs_forme_classer"), "Regrouper par couleur et par forme ; pas par rôle."),
  c("C1-L3", PRENUM, "Rythme complexe : nommer, comparer, mettre en ordre des objets de différentes couleurs, de différentes formes.", "complete",
    m("gs", "gs_motif_continuer", "gs_motif_cache", "gs_motif_intrus", "gs_motif_evolutif", "gs_motif_meme_regle")),
  c("C2-L1", NUM, "Suite des nombres : dire la suite des nombres (bande numérique), les comptines numériques ; utiliser les jeux numériques.", "complete",
    m("gs", "gs_comptine_apres", "gs_comptine_rebours", "gs_comptine_deux", "gs_rang_bande", "gs_rang_avancer")),
  c("C2-L2", NUM, "Dénombrement : identifier, dénombrer, produire une collection de 1 à 16 objets (comptage simple).", "complete",
    [...m("gs", "gs_quantite_voir", "gs_quantite_denombrer", "gs_quantite_enumerer", "gs_quantite_constituer", "gs_quantite_chiffres", "gs_quantite_jusqu_a_20", "gs_rang_bande_20"), ...m("cp", "cp_entier_denombre", "cp_entier_construire_collection")],
    "Jusqu'à 10 au programme français ; de 11 à 16, deux micros « pour aller plus loin » de notre grande section, puis celles du CP."),
  c("C2-L3", NUM, "Utilisation des termes « ajouter », « enlever » et « partager » : énumérer, comparer le nombre d'objets d'une collection ; augmentation, diminution et partage des objets d'une collection.", "complete",
    m("gs", "gs_quantite_un_de_plus", "gs_pb_ajout", "gs_pb_retrait", "gs_pb_reunion", "gs_pb_manque", "gs_pb_partage", "gs_pb_groupement")),
  c("C2-L4", NUM, "Comparaison des collections d'objets : comparer, réaliser des collections ; utiliser les termes « plus que », « moins que », « autant que ».", "complete",
    m("gs", "gs_quantite_plus_moins", "gs_quantite_autant", "gs_quantite_comparer", "gs_quantite_meme_nombre", "gs_pb_ecart")),
  c("C2-L5", NUM, "Comparaison de grandeurs : identifier des objets de différentes capacités ; comparer la capacité de deux objets.", "complete",
    [...m("ms", "ms_contenance_comparer"), ...m("gs", "gs_contenance_ranger")]),
  c("C3-T1-L1", POS, "Perception de soi-même dans un espace donné : identifier, expliquer la position de soi-même ; des trajets.", "partielle",
    m("gs", "gs_espace_gauche_droite", "gs_espace_fleches"),
    "Gauche, droite et trajets sur image ; la position de son propre corps se vit en classe."),
  c("C3-T1-L2", POS, "Perception des objets dans un espace donné : identifier, expliquer la position des objets ; des trajets.", "complete",
    m("gs", "gs_espace_position", "gs_espace_fleches")),
  c("C3-T2-L1", FORMES, "Formes triangulaires : nommer, reconnaître, reproduire des objets de formes triangulaires.", "complete",
    m("gs", "gs_forme_trier", "gs_forme_nommer", "gs_forme_pareille", "gs_forme_assembler")),
  c("C3-T2-L2", FORMES, "Formes rectangulaires : nommer, reconnaître, reproduire des objets de formes rectangulaires.", "complete",
    m("gs", "gs_forme_nommer", "gs_forme_classer", "gs_forme_pareille", "gs_forme_assembler")),
]);
