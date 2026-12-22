// PETITE SECTION (maternelle), maths. 16/12/2026, Frédéric : « lance la classe
// Ms et PS dans le coach ». Référence : BO n° 41 du 31/10/2024, colonne
// « À aborder avant 4 ans ». Plan : manim/PLAN-petite-moyenne-section.md.
// ⚠️ L'enfant ne lit pas : ces titres sont pour l'adulte et pour la voix.
import type { MicroSkillSource } from "@/lib/tutor-v4/knowledge/buildKnowledge";

export const microSkills: MicroSkillSource[] = [
  { id: "ps_quantite_voir", label: "Je vois deux", notionId: "quantite", prerequis: [] },
  { id: "ps_quantite_donner", label: "Donne-m'en deux", notionId: "quantite", prerequis: [] },
  { id: "ps_quantite_compter", label: "Et encore un", notionId: "quantite", prerequis: [] },
  { id: "ps_quantite_encore_un", label: "Un de plus", notionId: "quantite", prerequis: [] },
  { id: "ps_quantite_doigts", label: "Comme mes doigts", notionId: "quantite", prerequis: [] },
  { id: "ps_quantite_associer", label: "Les points et le chiffre", notionId: "quantite", prerequis: [] },
  { id: "ps_quantite_comptine", label: "La comptine jusqu'à six", notionId: "quantite", prerequis: [] },
  { id: "ps_comparer_plus_moins", label: "Où y en a-t-il plus ?", notionId: "comparer", prerequis: [] },
  { id: "ps_comparer_chacun", label: "Un pour chacun", notionId: "comparer", prerequis: [] },
  { id: "ps_comparer_pareil", label: "Trois, petits ou grands", notionId: "comparer", prerequis: [] },
  { id: "ps_pb_ajout", label: "La valise", notionId: "probleme", prerequis: [] },
  { id: "ps_pb_retrait", label: "La boîte", notionId: "probleme", prerequis: [] },
  { id: "ps_compo_composer", label: "Deux et un, trois", notionId: "probleme", prerequis: [] },
  { id: "ps_forme_pareille", label: "La même forme", notionId: "formes", prerequis: [] },
  { id: "ps_forme_ranger", label: "Chaque forme dans sa boîte", notionId: "formes", prerequis: [] },
  { id: "ps_forme_trou", label: "La bonne place", notionId: "formes", prerequis: [] },
  { id: "ps_forme_assembler", label: "Le petit puzzle", notionId: "formes", prerequis: [] },
  // ⭐ 22/12/2026 — demandé par les programmes préscolaires du Québec, du Maroc,
  // du Sénégal et de la Côte d'Ivoire (lib/programmes-pays/*-prescolaire.ts) ;
  // ⚠️ couleurs et plein/vide sont HORS du programme français de maths.
  { id: "ps_couleur_reconnaitre", label: "Rouge, bleu, jaune, vert", notionId: "formes", prerequis: [] },
  { id: "ps_couleur_trier", label: "Les mêmes couleurs ensemble", notionId: "formes", prerequis: [] },
  { id: "ps_longueur_comparer", label: "Le plus long", notionId: "formes", prerequis: [] },
  { id: "ps_longueur_pareil", label: "Aussi long", notionId: "formes", prerequis: [] },
  { id: "ps_longueur_escalier", label: "L'escalier de trois", notionId: "formes", prerequis: [] },
  { id: "ps_contenance_plein_vide", label: "Plein, vide", notionId: "formes", prerequis: [] },
  { id: "ps_motif_copier", label: "Le même collier", notionId: "motifs", prerequis: [] },
  { id: "ps_motif_cache", label: "La perle cachée", notionId: "motifs", prerequis: [] },
  { id: "ps_motif_memoire", label: "Je m'en souviens", notionId: "motifs", prerequis: [] },
  { id: "ps_espace_position", label: "Où est Engel ?", notionId: "reperes", prerequis: [] },
  { id: "ps_espace_parcours", label: "Le chemin", notionId: "reperes", prerequis: [] },
  { id: "ps_temps_jour_nuit", label: "Le jour, la nuit", notionId: "reperes", prerequis: [] },
  { id: "ps_temps_avant_apres", label: "Avant, après", notionId: "reperes", prerequis: [] },
];
