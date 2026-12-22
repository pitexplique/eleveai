// Micro-compétences de mathématiques pour la GRANDE SECTION (maternelle).
// Référence : BO n° 41 du 31 octobre 2024 (rentrée 2025), « Exprimer une
// quantité par un nombre », colonne « À partir de 5 ans ». Plan :
// manim/PLAN-grande-section.md (§3, notion A).

// lib/tutor-v4/knowledge/maths/gs/microSkills.ts

// ⚠️ L'ENFANT NE LIT PAS. Ces intitulés sont pour l'adulte (parent, maître) et
// pour la voix ; ils restent courts et dits comme on parle à un enfant.
//
// PÉRIMÈTRE DE LA GS — ce qui suit décide de chaque question :
//   — on dénombre et on constitue des collections jusqu'à DIX, « voire
//     au-delà » (★3 va jusqu'à douze) ;
//   — on écrit et on reconnait les chiffres de 1 à 10 ;
//   — ⛔ AUCUN signe + ni = : ils n'arrivent qu'au CP ;
//   — ⛔ le ZÉRO n'est pas introduit trop tôt : aucune question n'a 0 pour
//     réponse dans cette notion ;
//   — on varie la TAILLE, la NATURE et la DISPOSITION des objets : trois
//     vaches, c'est autant que trois fourmis ;
//   — on compare globalement (sans compter) quand l'une des collections a au
//     moins le double de l'autre ; sinon on compte chacune ;
//   — la correction dit « un, et encore un, ça fait deux » : le geste du BO,
//     jamais le numérotage.
//
// ÉTOILES = LES ÂGES DU BO : ★1 « à partir de 4 ans » (jusqu'à six), ★2
// « à partir de 5 ans » (jusqu'à dix), ★3 « voire au-delà ».

import type { MicroSkillSource } from "@/lib/tutor-v4/knowledge/buildKnowledge";

// ⭐ 15/12 : les 59 micros du coach (65 depuis le 22/12, compléments des pays) (plan §3, 12 notions de 3 à 7). Seules
// celles qui ont une banque sont montrées (`actives.ts`).
export const microSkills: MicroSkillSource[] = [
  // ─── Voir et compter jusqu'à 10 (quantite) ───
  { id: "gs_quantite_voir", label: "Voir d'un coup d'œil", notionId: "quantite", prerequis: [] },
  { id: "gs_quantite_denombrer", label: "Compter une collection", notionId: "quantite", prerequis: ["gs_quantite_voir"] },
  { id: "gs_quantite_enumerer", label: "Compter sans oublier", notionId: "quantite", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_quantite_constituer", label: "Prendre juste ce qu'il faut", notionId: "quantite", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_quantite_doigts", label: "Les nombres avec les doigts", notionId: "quantite", prerequis: ["gs_quantite_voir"] },
  { id: "gs_quantite_associer", label: "Quantité, mot, chiffre", notionId: "quantite", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_quantite_chiffres", label: "Les chiffres de 1 à 10", notionId: "quantite", prerequis: [] },
  // ⭐ 22/12/2026 — AU-DELÀ du programme français (dix, « voire au-delà ») :
  // Côte d'Ivoire 16, Sénégal et Maroc 20. Frédéric : « oui, pour aller plus loin ».
  { id: "gs_quantite_jusqu_a_20", label: "Dix dans la boîte, et encore", notionId: "quantite", prerequis: ["gs_quantite_denombrer"] },
  // ─── Comparer des quantités (comparer) ───
  { id: "gs_quantite_meme_nombre", label: "Même nombre, objets différents", notionId: "comparer", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_quantite_plus_moins", label: "Où y en a-t-il plus ?", notionId: "comparer", prerequis: [] },
  { id: "gs_quantite_autant", label: "Autant que", notionId: "comparer", prerequis: ["gs_quantite_plus_moins"] },
  { id: "gs_quantite_comparer", label: "Comparer en comptant", notionId: "comparer", prerequis: ["gs_quantite_denombrer", "gs_quantite_plus_moins"] },
  { id: "gs_quantite_ranger", label: "Ranger des quantités", notionId: "comparer", prerequis: ["gs_quantite_comparer"] },
  // ─── La comptine des nombres (comptine) ───
  { id: "gs_comptine_apres", label: "Le nombre d'après", notionId: "comptine", prerequis: [] },
  { id: "gs_comptine_rebours", label: "Compte à rebours", notionId: "comptine", prerequis: ["gs_comptine_apres"] },
  { id: "gs_comptine_deux", label: "De deux en deux", notionId: "comptine", prerequis: ["gs_comptine_apres"] },
  { id: "gs_quantite_un_de_plus", label: "Un de plus, un de moins", notionId: "comptine", prerequis: ["gs_comptine_apres"] },
  // ─── Composer les nombres (composition) ───
  { id: "gs_compo_composer", label: "Trois et deux, ça fait…", notionId: "composition", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_compo_decomposer", label: "Décomposer un nombre", notionId: "composition", prerequis: ["gs_compo_composer"] },
  { id: "gs_compo_cinq", label: "Le repère cinq", notionId: "composition", prerequis: ["gs_quantite_doigts"] },
  { id: "gs_compo_doubles", label: "Les doubles", notionId: "composition", prerequis: ["gs_compo_composer"] },
  { id: "gs_calcul_surcompter", label: "Surcompter", notionId: "composition", prerequis: ["gs_compo_composer"] },
  // ─── Le rang et la bande numérique (rang) ───
  { id: "gs_rang_premier_dernier", label: "Premier, dernier", notionId: "rang", prerequis: [] },
  { id: "gs_rang_compter", label: "Trouver le rang", notionId: "rang", prerequis: ["gs_rang_premier_dernier"] },
  { id: "gs_rang_sens", label: "Partir de l'autre bout", notionId: "rang", prerequis: ["gs_rang_compter"] },
  { id: "gs_rang_bande", label: "La bande numérique", notionId: "rang", prerequis: ["gs_comptine_apres"] },
  { id: "gs_rang_avancer", label: "Avancer, reculer", notionId: "rang", prerequis: ["gs_rang_bande"] },
  { id: "gs_rang_bande_20", label: "La bande jusqu'à 20", notionId: "rang", prerequis: ["gs_rang_bande"] },
  // ─── Ajouter et enlever (probleme) ───
  { id: "gs_pb_reunion", label: "Combien en tout ?", notionId: "probleme", prerequis: ["gs_quantite_denombrer"] },
  { id: "gs_pb_ajout", label: "On en rajoute", notionId: "probleme", prerequis: ["gs_pb_reunion"] },
  { id: "gs_pb_retrait", label: "Il en part", notionId: "probleme", prerequis: ["gs_pb_reunion"] },
  { id: "gs_pb_manque", label: "Combien en manque-t-il ?", notionId: "probleme", prerequis: ["gs_pb_ajout"] },
  { id: "gs_pb_ecart", label: "De plus, de moins", notionId: "probleme", prerequis: ["gs_quantite_comparer"] },
  // ─── Partager et grouper (partage) ───
  { id: "gs_pb_groupement", label: "Autant dans chaque assiette", notionId: "partage", prerequis: ["gs_pb_reunion"] },
  { id: "gs_pb_partage", label: "Partager pareil", notionId: "partage", prerequis: ["gs_pb_groupement"] },
  { id: "gs_pb_depart", label: "D'où est parti le pion ?", notionId: "partage", prerequis: ["gs_rang_avancer"] },
  // ─── Les formes (formes) ───
  { id: "gs_forme_pareille", label: "La même forme", notionId: "formes", prerequis: [] },
  { id: "gs_forme_trier", label: "C'est un triangle ou pas ?", notionId: "formes", prerequis: ["gs_forme_pareille"] },
  { id: "gs_forme_classer", label: "Ranger par formes", notionId: "formes", prerequis: ["gs_forme_trier"] },
  { id: "gs_forme_nommer", label: "Nommer les formes", notionId: "formes", prerequis: ["gs_forme_pareille"] },
  { id: "gs_forme_assembler", label: "Puzzles et pavages", notionId: "formes", prerequis: ["gs_forme_pareille"] },
  // ⭐ 22/12/2026 — demandé par les programmes préscolaires des pays. Couleurs :
  // hors BO de maths. Solides : au BO, ici en VRAIS OBJETS dessinés (une balle,
  // un dé, une boîte de conserve), jamais un solide géométrique en perspective.
  { id: "gs_couleur_classer", label: "Par couleur, par forme", notionId: "formes", prerequis: [] },
  { id: "gs_solide_nommer", label: "Boule, cube, cylindre", notionId: "formes", prerequis: [] },
  { id: "gs_solide_empreinte", label: "La trace de l'objet", notionId: "formes", prerequis: ["gs_solide_nommer"] },
  // ─── Longueurs et masses (grandeurs) ───
  { id: "gs_longueur_comparer", label: "Le plus long", notionId: "grandeurs", prerequis: [] },
  { id: "gs_longueur_ranger", label: "L'escalier", notionId: "grandeurs", prerequis: ["gs_longueur_comparer"] },
  { id: "gs_longueur_temoin", label: "La bande témoin", notionId: "grandeurs", prerequis: ["gs_longueur_comparer"] },
  { id: "gs_masse_balance", label: "La balance", notionId: "grandeurs", prerequis: [] },
  { id: "gs_masse_ranger", label: "Du plus léger au plus lourd", notionId: "grandeurs", prerequis: ["gs_masse_balance"] },
  { id: "gs_masse_pareil", label: "Même masse", notionId: "grandeurs", prerequis: ["gs_masse_balance"] },
  // 22/12/2026 : plein, vide, le plus rempli (hors BO ; Maroc, Sénégal, Côte d'Ivoire).
  { id: "gs_contenance_ranger", label: "Du moins rempli au plus rempli", notionId: "grandeurs", prerequis: [] },
  // ─── Les motifs (motifs) ───
  { id: "gs_motif_continuer", label: "Continuer le collier", notionId: "motifs", prerequis: [] },
  { id: "gs_motif_cache", label: "La perle cachée", notionId: "motifs", prerequis: ["gs_motif_continuer"] },
  { id: "gs_motif_intrus", label: "L'intrus", notionId: "motifs", prerequis: ["gs_motif_continuer"] },
  { id: "gs_motif_evolutif", label: "Un de plus à chaque fois", notionId: "motifs", prerequis: ["gs_motif_continuer"] },
  { id: "gs_motif_meme_regle", label: "La même règle", notionId: "motifs", prerequis: ["gs_motif_continuer"] },
  { id: "gs_motif_sonore", label: "Le motif qu'on entend", notionId: "motifs", prerequis: ["gs_motif_continuer"] },
  // ─── Se repérer dans l'espace (reperes) ───
  { id: "gs_espace_position", label: "Où est le chat ?", notionId: "reperes", prerequis: [] },
  { id: "gs_espace_gauche_droite", label: "Gauche, droite", notionId: "reperes", prerequis: [] },
  { id: "gs_espace_fleches", label: "Le chemin en flèches", notionId: "reperes", prerequis: ["gs_espace_gauche_droite"] },
  // ─── Le temps : dates et durées (temps) ─── 15/12, « durée et date » ; BO :
  // « situer un évènement dans la semaine », « énoncer la date », « nommer la
  // plupart des mois », « connaitre les saisons », « comparer des durées ».
  { id: "gs_temps_ordre", label: "D'abord, ensuite, enfin", notionId: "temps", prerequis: [] },
  { id: "gs_temps_jours", label: "Hier, aujourd'hui, demain", notionId: "temps", prerequis: [] },
  { id: "gs_temps_date", label: "La date du jour", notionId: "temps", prerequis: ["gs_temps_jours"] },
  { id: "gs_temps_mois", label: "Les mois et les saisons", notionId: "temps", prerequis: ["gs_temps_date"] },
  { id: "gs_temps_duree", label: "Plus long, plus court", notionId: "temps", prerequis: [] },
];
