// États-Unis, KINDERGARTEN (grade K), Common Core State Standards (mathématiques, 2010).
// 5-6 ans : l'âge de notre grande section. Ajouté le 19/12/2026, quand la
// maternelle du coach (PS, MS, GS) est arrivée ; la case « K » de /pays/etats-unis
// était grisée. Les 22 standards de thecorestandards.org/Math/Content/K ; les
// sous-standards (K.CC.B.4a-c) sont résumés dans leur parent.
// Le K va plus loin que notre GS en nombres (compter jusqu'à 100, écrire
// jusqu'à 20, 11 à 19 = une dizaine et des unités) : ces standards renvoient
// aussi aux micros du CP.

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

const CC = "Compter et dénombrer (Counting & Cardinality)";
const OA = "Opérations et pensée algébrique";
const NBT = "Nombres et numération en base dix";
const MD = "Mesures et données";
const G = "Géométrie";

export const ETATS_UNIS_GRADE_K: ProgrammePays = {
  pays: "etats-unis",
  cle: "grade-k",
  niveau: "Kindergarten",
  codeCours: "CCSS Math K",
  equivalentFrance: "gs",
  source: "https://www.thecorestandards.org/Math/Content/K/",
  version: "2010",
  contenus: [
    c("K.CC.A.1", CC, "Compter jusqu'à 100 de un en un et de dix en dix.", "complete",
      [...m("gs", "gs_comptine_apres", "gs_comptine_deux"), ...m("cp", "cp_suite_compter_avant", "cp_suite_2_5_10")]),
    c("K.CC.A.2", CC, "Compter à partir d'un nombre donné, sans repartir de 1.", "complete",
      [...m("ms", "ms_comptine_apres"), ...m("gs", "gs_comptine_apres", "gs_calcul_surcompter")]),
    c("K.CC.A.3", CC, "Écrire les nombres de 0 à 20 ; représenter une quantité d'objets (0 à 20) par son écriture chiffrée.", "complete",
      [...m("gs", "gs_quantite_chiffres", "gs_quantite_associer"), ...m("cp", "cp_entier_lire_ecrire")]),
    c("K.CC.B.4", CC, "Relier nombres et quantités : un mot-nombre par objet, le dernier mot dit dit combien il y en a, quel que soit l'ordre ; chaque nombre suivant en a un de plus.", "complete",
      [...m("ms", "ms_quantite_sans_oublier"), ...m("gs", "gs_quantite_denombrer", "gs_quantite_enumerer", "gs_quantite_meme_nombre", "gs_quantite_un_de_plus")]),
    c("K.CC.B.5", CC, "Compter pour répondre à « combien ? » (jusqu'à 20 objets rangés, 10 éparpillés) ; un nombre de 1 à 20 étant donné, prendre autant d'objets.", "complete",
      [...m("gs", "gs_quantite_denombrer", "gs_quantite_constituer"), ...m("cp", "cp_entier_denombre", "cp_entier_construire_collection")]),
    c("K.CC.C.6", CC, "Dire si un groupe d'objets en a plus, moins ou autant qu'un autre (en les mettant en face, en comptant).", "complete",
      [...m("ms", "ms_comparer_autant", "ms_comparer_plus_moins"), ...m("gs", "gs_quantite_plus_moins", "gs_quantite_autant", "gs_quantite_comparer")]),
    c("K.CC.C.7", CC, "Comparer deux nombres de 1 à 10 écrits en chiffres.", "complete",
      [...m("gs", "gs_quantite_ranger"), ...m("cp", "cp_entier_comparer")]),
    c("K.OA.A.1", OA, "Représenter l'addition et la soustraction avec des objets, les doigts, des dessins, des sons, en jouant la scène, par des phrases ou des égalités.", "complete",
      [...m("gs", "gs_pb_reunion", "gs_pb_ajout", "gs_pb_retrait", "gs_quantite_doigts"), ...m("cp", "cp_add_sens", "cp_sous_sens")]),
    c("K.OA.A.2", OA, "Résoudre des problèmes d'addition et de soustraction ; additionner et soustraire jusqu'à 10 (objets ou dessins).", "complete",
      [...m("ms", "ms_pb_tout", "ms_pb_retrait"), ...m("gs", "gs_pb_reunion", "gs_pb_ajout", "gs_pb_retrait", "gs_pb_manque", "gs_pb_ecart"), ...m("cp", "cp_probleme_additif", "cp_probleme_soustractif")]),
    c("K.OA.A.3", OA, "Décomposer un nombre jusqu'à 10 en deux nombres de plusieurs façons (5 = 2 + 3 = 4 + 1).", "complete",
      [...m("ms", "ms_compo_decomposer"), ...m("gs", "gs_compo_decomposer", "gs_compo_cinq"), ...m("cp", "cp_entier_decomposer")]),
    c("K.OA.A.4", OA, "Pour un nombre de 1 à 9, trouver celui qui complète à 10.", "complete",
      [...m("gs", "gs_pb_manque"), ...m("cp", "cp_calcul_complements_10")]),
    c("K.OA.A.5", OA, "Additionner et soustraire avec aisance jusqu'à 5.", "complete",
      [...m("ms", "ms_compo_composer"), ...m("gs", "gs_compo_composer", "gs_compo_doubles"), ...m("cp", "cp_calcul_tables_addition")]),
    c("K.NBT.A.1", NBT, "Composer et décomposer les nombres de 11 à 19 en une dizaine et des unités (18 = 10 + 8).", "complete",
      m("cp", "cp_entier_dizaine_unite", "cp_entier_decomposer")),
    c("K.MD.A.1", MD, "Décrire ce qui se mesure dans un objet (sa longueur, son poids…).", "complete",
      [...m("ms", "ms_longueur_comparer", "ms_masse_balance"), ...m("gs", "gs_longueur_comparer", "gs_masse_balance")]),
    c("K.MD.A.2", MD, "Comparer directement deux objets selon une grandeur commune : lequel en a « plus », « moins » (plus grand, plus court…).", "complete",
      [...m("ps", "ps_longueur_comparer"), ...m("gs", "gs_longueur_comparer", "gs_longueur_ranger", "gs_longueur_temoin", "gs_masse_balance", "gs_masse_ranger", "gs_masse_pareil")]),
    c("K.MD.B.3", MD, "Classer des objets dans des catégories données ; compter chaque catégorie et ranger les catégories selon leur effectif (10 au plus).", "complete",
      [...m("ms", "ms_forme_classer"), ...m("gs", "gs_forme_classer", "gs_quantite_ranger")]),
    c("K.G.A.1", G, "Décrire les objets de son environnement par le nom des formes et leurs positions (au-dessus, au-dessous, à côté, devant, derrière).", "complete",
      [...m("ms", "ms_espace_position"), ...m("gs", "gs_espace_position", "gs_forme_nommer"), ...m("cp", "cp_reperage_vocabulaire")]),
    c("K.G.A.2", G, "Nommer correctement les formes, quelles que soient leur orientation et leur taille.", "complete",
      [...m("ms", "ms_forme_pareille"), ...m("gs", "gs_forme_pareille", "gs_forme_trier", "gs_forme_nommer")]),
    c("K.G.A.3", G, "Dire si une forme est plane (deux dimensions) ou un solide (trois dimensions).", "partielle",
      m("cp", "cp_solide_reconnaitre", "cp_figure_reconnaitre"),
      "Pas de micro de maternelle sur les solides : la distinction plat / solide n'arrive qu'au CP."),
    c("K.G.B.4", G, "Comparer des formes planes et des solides, de tailles et d'orientations différentes : ressemblances, différences, côtés, sommets.", "complete",
      [...m("gs", "gs_forme_trier"), ...m("cp", "cp_figure_decrire", "cp_solide_faces")]),
    c("K.G.B.5", G, "Modéliser les formes du monde en les construisant (bâtonnets, boules de pâte) et en les dessinant.", "hors-coach", [],
      "Construire avec du matériel et dessiner : en classe."),
    c("K.G.B.6", G, "Assembler des formes simples pour en faire de plus grandes (deux triangles font un rectangle).", "complete",
      [...m("ms", "ms_forme_assembler"), ...m("gs", "gs_forme_assembler")]),
  ],
};
