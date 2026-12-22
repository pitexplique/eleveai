// MOYENNE SECTION (maternelle), maths. 16/12/2026, Frédéric : « lance la classe
// Ms et PS dans le coach ». Référence : BO n° 41 du 31/10/2024, colonne
// « À partir de 4 ans ». Plan : manim/PLAN-petite-moyenne-section.md.
// ⚠️ L'enfant ne lit pas : ces titres sont pour l'adulte et pour la voix.
import type { MicroSkillSource } from "@/lib/tutor-v4/knowledge/buildKnowledge";

export const microSkills: MicroSkillSource[] = [
  { id: "ms_quantite_voir", label: "D'un coup d'œil", notionId: "quantite", prerequis: [] },
  { id: "ms_quantite_compter", label: "Combien de canards ?", notionId: "quantite", prerequis: [] },
  { id: "ms_quantite_sans_oublier", label: "Sans en oublier", notionId: "quantite", prerequis: [] },
  { id: "ms_quantite_donner", label: "Juste ce qu'il faut", notionId: "quantite", prerequis: [] },
  { id: "ms_quantite_doigts", label: "Sur une main, sur deux", notionId: "quantite", prerequis: [] },
  { id: "ms_quantite_associer", label: "Les points, le mot, le chiffre", notionId: "quantite", prerequis: [] },
  { id: "ms_quantite_chiffres", label: "Les chiffres de 1 à 6", notionId: "quantite", prerequis: [] },
  { id: "ms_comparer_plus_moins", label: "Plus, moins", notionId: "comparer", prerequis: [] },
  { id: "ms_comparer_autant", label: "Un verre par assiette", notionId: "comparer", prerequis: [] },
  { id: "ms_comparer_compter", label: "Quatre voitures, six vélos", notionId: "comparer", prerequis: [] },
  { id: "ms_comparer_meme", label: "Même nombre", notionId: "comparer", prerequis: [] },
  { id: "ms_comptine_apres", label: "Et après ?", notionId: "composition", prerequis: [] },
  { id: "ms_quantite_un_de_plus", label: "Un de plus", notionId: "composition", prerequis: [] },
  { id: "ms_compo_composer", label: "Deux et trois, cinq", notionId: "composition", prerequis: [] },
  { id: "ms_compo_decomposer", label: "Cinq, c'est…", notionId: "composition", prerequis: [] },
  { id: "ms_rang_premier_dernier", label: "Premier, dernier", notionId: "rang", prerequis: [] },
  { id: "ms_rang_compter", label: "Le quatrième", notionId: "rang", prerequis: [] },
  { id: "ms_rang_bande", label: "La bande des nombres", notionId: "rang", prerequis: [] },
  { id: "ms_rang_avancer", label: "J'avance de deux", notionId: "rang", prerequis: [] },
  { id: "ms_pb_tout", label: "Combien en tout ?", notionId: "probleme", prerequis: [] },
  { id: "ms_pb_retrait", label: "Les kiwis de Lilou", notionId: "probleme", prerequis: [] },
  { id: "ms_pb_chapeau", label: "Sous le chapeau", notionId: "probleme", prerequis: [] },
  { id: "ms_pb_groupement", label: "Deux dans chaque boîte", notionId: "probleme", prerequis: [] },
  { id: "ms_pb_partage", label: "Pareil pour chacun", notionId: "probleme", prerequis: [] },
  { id: "ms_forme_pareille", label: "La même, même tournée", notionId: "formes", prerequis: [] },
  { id: "ms_forme_classer", label: "Triangles, carrés, disques", notionId: "formes", prerequis: [] },
  { id: "ms_forme_poser", label: "Tourne et pose", notionId: "formes", prerequis: [] },
  { id: "ms_forme_assembler", label: "Le puzzle de cinq", notionId: "formes", prerequis: [] },
  // ⭐ 22/12/2026 — demandé par les programmes préscolaires du Québec, du Maroc,
  // du Sénégal et de la Côte d'Ivoire (lib/programmes-pays/*-prescolaire.ts) ;
  // ⚠️ couleurs et plein/vide sont HORS du programme français de maths ;
  // les solides y sont dès 4 ans, ici en VRAIS OBJETS dessinés (pas de perspective).
  { id: "ms_couleur_reconnaitre", label: "Les couleurs", notionId: "formes", prerequis: [] },
  { id: "ms_couleur_trier", label: "Ranger par couleur", notionId: "formes", prerequis: [] },
  { id: "ms_solide_roule", label: "Ça roule, ça ne roule pas", notionId: "formes", prerequis: [] },
  { id: "ms_solide_pareil", label: "Comme une boule, comme un cube", notionId: "formes", prerequis: [] },
  { id: "ms_longueur_comparer", label: "Plus long, plus court", notionId: "grandeurs", prerequis: [] },
  { id: "ms_longueur_groupes", label: "Courts, moyens, longs", notionId: "grandeurs", prerequis: [] },
  { id: "ms_longueur_ranger", label: "L'escalier de six", notionId: "grandeurs", prerequis: [] },
  { id: "ms_masse_balance", label: "Le plus lourd", notionId: "grandeurs", prerequis: [] },
  { id: "ms_contenance_comparer", label: "Le plus rempli", notionId: "grandeurs", prerequis: [] },
  { id: "ms_motif_continuer", label: "Continuer le collier", notionId: "motifs", prerequis: [] },
  { id: "ms_motif_intrus", label: "L'intrus", notionId: "motifs", prerequis: [] },
  { id: "ms_motif_cache", label: "La perle qui manque", notionId: "motifs", prerequis: [] },
  { id: "ms_motif_sonore", label: "Clap, clap, tambour", notionId: "motifs", prerequis: [] },
  { id: "ms_espace_position", label: "Entre, au milieu", notionId: "reperes", prerequis: [] },
  { id: "ms_temps_moments", label: "Les moments du jour", notionId: "reperes", prerequis: [] },
  { id: "ms_temps_ordre", label: "Au début, ensuite, à la fin", notionId: "reperes", prerequis: [] },
  { id: "ms_temps_jours", label: "Les sept jours", notionId: "reperes", prerequis: [] },
  { id: "ms_temps_saisons", label: "L'hiver, l'été", notionId: "reperes", prerequis: [] },
];
