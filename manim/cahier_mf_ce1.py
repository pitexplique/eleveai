# « Mon cahier de vacances du CE1, maths et français » : une feuille par jour, maths au recto
# (les 15 pages de cahier_ce1_vacances.py, inchangées), français au verso (ici).
# Exercices : cahier_francais.py, et ceux des petits (grands dessins) de cahier_mf_cp.py.
# Notions : les microcompétences du coach, lib/tutor-v4/knowledge/francais/ce1/microSkills.ts,
# citées au-dessus de chaque jour. Conjugaison du CE1 : être, avoir, verbes en -er au présent,
# à l'imparfait et au futur ; passé composé avec avoir.
# ⛔ Cursive à repasser : aucun mot avec b j v w x z, ni accent, ni majuscule (pas de tracé).
# Laissés de côté : l'oral, la fluence (lire à voix haute), la dictée, devenir lecteur (il faut un
# adulte ou un livre), le dictionnaire, les niveaux de langue.
#
# USAGE : python manim/cahier_mf_ce1.py [numéro du jour, 1 à 15 | 7c (corrigé) | 7m (maths) | 7mc]

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_cp_vacances as CP  # noqa: E402
import cahier_mf_cp as P  # noqa: E402
import cahier_ce1_vacances as S  # noqa: E402
from cahier_francais import choisis, classe, complete, entoure, lecture, ordre, redige, relie  # noqa: E402
from cahier_mf_cp import JF, images, tracer  # noqa: E402

P.regler(78, 136)
CP.SEMAINES, CP.JOURS = S.SEMAINES, S.JOURS   # les thèmes et le tableau du CE1
MATHS = S.JOURS
ORDRE = "Je remets la phrase dans l'ordre. Je l'écris."

FRANCAIS = [
    # ── Semaine 1 : les jeux de la cour ──
    # ce1_sons_gn_ill · ce1_cm_verbe, ce1_gram_sujet_verbe · ce1_cursive_scripte_cursive
    JF(1, 1, "le chasseur de verbes",
       images("Je complète avec « gn » ou « ill ».", ("🦋", "pap_ill_on"), ("🏔️", "monta_gn_e"), ("🍄", "champi_gn_on"),
              ("🐛", "chen_ill_e"), cols=2, retrait=240, picto="✏️"),
       entoure("J'entoure le verbe.", "Léa *lance* une bille.", "Les garçons *sautent* à la corde.",
               "Le ballon *roule* dans l'herbe."),
       tracer("la toupie tourne", "la toupie tourne", phrase=True, h_ligne=300)),
    # ce1_orth_pluriel · ce1_voc_antonyme · ce1_comp_question, ce1_comp_anaphore, ce1_comp_implicite
    JF(1, 2, "l'as du pluriel",
       complete("J'écris au pluriel.", "une bille → des _billes_", "un ballon → des _ballons_", "un jeu → des _jeux_",
                rappel="Souvent, on ajoute un s. Les mots en -eu prennent un x."),
       relie("Je relie les mots contraires.", ("content", "triste"), ("gagner", "perdre"), ("vide", "plein")),
       lecture("Je lis, puis j'entoure.",
               "C'est la récréation. Mina lance son caillou sur la marelle. Elle saute à cloche-pied. Paul joue après "
               "elle, mais il pose le pied sur une ligne. Il a perdu !",
               ("Où sont les enfants ?", "dans la cour*", "dans la classe"), ("Qui a perdu ?", "Mina", "Paul*"), taille=74)),
    # ce1_conj_present_er, ce1_conj_personne · ce1_cm_trier_corpus · ce1_gram_deplacement
    JF(1, 3, "le pilote du présent",
       complete("J'écris le verbe au présent.", "Je _saute_ à la corde. (sauter)", "Tu _joues_ avec moi. (jouer)",
                "Nous _comptons_ les points. (compter)", "Elles _cherchent_ leur balle. (chercher)",
                rappel="je -e, tu -es, il ou elle -e, nous -ons, vous -ez, ils ou elles -ent"),
       classe("Je range les mots dans le tableau.", noms="corde, école", verbes="courir, lancer", adjectifs="joli, petit"),
       ordre("Dans la cour, / Nora / court / très vite.", consigne=ORDRE)),
    # ce1_conj_present_etre_avoir · ce1_sons_e_accent, ce1_orthlex_accents · ce1_orth_marque_feminin
    JF(1, 4, "le roi des accents",
       complete("J'écris être ou avoir au présent.", "Nous _sommes_ dans la cour. (être)", "Tu _as_ une toupie. (avoir)",
                "Vous _êtes_ en avance. (être)", "Ils _ont_ soif. (avoir)"),
       images("Je complète avec « é » ou « è ».", ("🦓", "z_è_bre"), ("🚲", "v_é_lo"), ("🐐", "ch_è_vre"), ("☕", "caf_é_"),
              cols=2, retrait=240, picto="✏️"),
       complete("J'écris l'adjectif au féminin.", "un ballon vert → une balle _verte_", "un petit jeu → une _petite_ partie",
                "un garçon blond → une fille _blonde_")),
    # ce1_comp_implicite, ce1_comp_personnages · ce1_comp_titre · ce1_prod_phrase
    JF(1, 5, "le raconteur",
       lecture("Je lis l'histoire, puis j'entoure.",
               ["Ce matin, il pleut. Adam et Zoé ne peuvent pas jouer dehors. Ils prennent deux chaises et une grande "
                "couverture.", "Zoé pose une lampe au milieu. Adam apporte des biscuits. Voilà leur cabane !"],
               ("Pourquoi jouent-ils dedans ?", "il fait nuit", "il pleut*", "il neige"),
               ("Qui apporte les biscuits ?", "Adam*", "Zoé"),
               ("Quel est le meilleur titre ?", "Une cabane dans le salon*", "Un jour de soleil"), taille=74),
       redige("J'écris deux phrases.", "Mon jeu préféré : avec qui ? où ?",
              "J'aime jouer aux billes avec Sami. Nous jouons dans la cour.", lignes=3)),
    # ── Semaine 2 : les jeux de société ──
    # ce1_sons_gn_ill (eil, ail) · ce1_flue_phrase, ce1_gram_phrase_types (ponctuation) · ce1_voc_famille
    JF(2, 1, "l'ami des familles de mots",
       images("Je complète avec « ail » ou « eil ».", ("☀️", "sol_eil_"), ("🧄", "l'_ail_"), ("👂", "or_eil_le"),
              ("🪭", "évent_ail_"), cols=2, retrait=240, picto="✏️"),
       choisis("J'entoure le bon signe.", "À qui est-ce de jouer [.|?*]", "Quelle belle partie [!*|?]",
               "Lou range les cartes [.*|?]"),
       relie("Je relie les mots de la même famille.", ("le jeu", "le joueur"), ("la dent", "le dentiste"), ("la fleur", "le fleuriste"),
             graine=4)),
    # ce1_cm_adjectif · ce1_orth_homophone (et / est) · ce1_copie_phrase
    JF(2, 2, "le détective des petits mots",
       entoure("J'entoure l'adjectif.", "Le dé *bleu* roule sur la table.", "Lina tire une *bonne* carte.",
               "Le *petit* pion avance."),
       choisis("et ou est ? J'entoure le bon mot.", "Le dé [et|est*] tombé.", "Lina [et*|est] Hugo jouent aux dames.",
               "La partie [et|est*] finie.", rappel="Je peux dire « était » ? Alors j'écris « est »."),
       tracer("mon pion gagne", "mon pion gagne", phrase=True, h_ligne=300)),
    # ce1_conj_imparfait · ce1_voc_synonyme · ce1_gram_groupe_sujet
    JF(2, 3, "le voyageur du passé",
       complete("J'écris le verbe à l'imparfait.", "Avant, je _jouais_ aux petits chevaux. (jouer)",
                "Avant, tu _étais_ le banquier. (être)", "Avant, nous _avions_ un vieux jeu. (avoir)",
                rappel="À l'imparfait : je -ais, tu -ais, il -ait, nous -ions, vous -iez, ils -aient"),
       relie("Je relie les mots de même sens.", ("finir", "terminer"), ("un copain", "un ami"), ("content", "joyeux"), graine=2),
       entoure("J'entoure le sujet du verbe.", "*Ma sœur* lance les dés.", "*Les pions* avancent.", "Ce soir, *Papa* gagne.",
               rappel="Je cherche : qui est-ce qui lance les dés ?")),
    # ce1_type_prescriptif, ce1_comp_justifier · ce1_gram_forme_negative
    JF(2, 4, "le lecteur de règles",
       lecture("Je lis la règle du jeu, puis j'entoure.",
               "Pose les cartes à l'envers sur la table. Retourne deux cartes. Si les images sont pareilles, garde-les et "
               "rejoue. À la fin, le joueur qui a le plus de cartes gagne.",
               ("À quoi sert ce texte ?", "à raconter une histoire", "à expliquer un jeu*"),
               ("Combien de cartes retournes-tu ?", "une", "deux*", "trois"),
               ("Les images sont pareilles. Que fais-tu ?", "je garde les cartes*", "je perds"), taille=74),
       complete("J'écris le contraire avec ne... pas.", "Je triche. → Je _ne triche pas_.",
                "Il gagne. → Il _ne gagne pas_.", "Nous jouons. → Nous _ne jouons pas_.")),
    # ce1_orth_accord_gn, ce1_cm_determinant (un / une) · ce1_comp_question · ce1_prod_suite
    JF(2, 5, "l'inventeur d'histoires",
       classe("Je range les noms dans le tableau.", un="dé, pion, jeu", une="carte, règle, boîte"),
       lecture("Je lis le début de l'histoire.",
               "Sam ouvre une vieille boîte de jeu. Elle est pleine de poussière. Soudain, un petit bruit sort de la boîte !",
               ("« Elle » remplace quel mot ?", "la poussière", "la boîte*"), taille=74),
       redige("J'écris la suite : deux phrases.", "Qui est dans la boîte ? Que fait Sam ?",
              "Une souris est cachée dans la boîte. Sam lui donne du fromage.", lignes=3)),
    # ── Semaine 3 : le sport dehors ──
    # ce1_conj_futur · ce1_orthlex_s_entre_voyelles · ce1_gram_complement
    JF(3, 1, "le champion du futur",
       complete("J'écris le verbe au futur.", "Demain, je _nagerai_ à la piscine. (nager)",
                "Lundi, nous _jouerons_ dehors. (jouer)", "Demain, tu _seras_ gardien. (être)",
                rappel="Au futur : je -ai, tu -as, il -a, nous -ons, vous -ez, ils -ont"),
       images("Je complète avec « s » ou « ss ».", ("🌹", "ro_s_e"), ("🐟", "poi_ss_on"), ("🚀", "fu_s_ée"), ("☕", "ta_ss_e"),
              cols=2, retrait=240, picto="✏️", rappel="Entre deux voyelles, un seul s se lit « z »."),
       entoure("J'entoure les mots qui disent où.", "Jade court *dans le parc*.", "Le ballon est *sous le banc*.",
               "Tom nage *à la piscine*.")),
    # ce1_orth_accord_gn · ce1_type_documentaire, ce1_comp_question
    JF(3, 2, "l'expert des accords",
       choisis("J'entoure la bonne écriture.", "Les [petit|petits*] ballons sont gonflés.", "Léa met une veste [vert|verte*].",
               "Il a deux maillots [bleu|bleus*]."),
       lecture("Je lis, puis j'entoure.",
               "Le guépard est l'animal qui court le plus vite. Il peut courir à 100 kilomètres à l'heure ! Mais il se "
               "fatigue vite : après quelques secondes, il ralentit. Il chasse surtout le jour.",
               ("À quoi sert ce texte ?", "à raconter une histoire", "à donner des informations*"),
               ("Pourquoi ralentit-il ?", "il est fatigué*", "il a peur"),
               ("Quand chasse-t-il surtout ?", "la nuit", "le jour*"), taille=74)),
    # ce1_orth_accord_suj_v, ce1_orth_pluriel_verbe · ce1_voc_prefixe · ce1_gram_deplacement
    JF(3, 3, "le magicien des mots",
       choisis("J'entoure le verbe bien écrit.", "Les filles [marque|marquent*] un but.", "Le gardien [saute*|sautent] haut.",
               "Mes amis [chante|chantent*] fort.", rappel="Plusieurs personnes : le verbe finit par -ent."),
       complete("J'ajoute dé- pour dire le contraire.", "coller → _décoller_", "gonfler → _dégonfler_", "monter → _démonter_"),
       ordre("Après le match, / les joueurs / boivent / de l'eau.", consigne=ORDRE)),
    # ce1_conj_passe_compose · ce1_orthlex_lettre_muette · ce1_voc_generique_specifique
    JF(3, 4, "le chasseur d'intrus",
       complete("J'écris le verbe au passé composé.", "Hier, j'_ai marqué_ un but. (marquer)",
                "Hier, tu _as gagné_ la course. (gagner)", "Hier, nous _avons nagé_. (nager)",
                rappel="Le verbe avoir au présent, puis le verbe en -é."),
       complete("Je trouve la lettre muette.", "une grande maison → un gran_d_ jardin", "une petite balle → un peti_t_ ballon",
                "une longue route → un lon_g_ chemin"),
       entoure("J'entoure l'intrus.", "judo, natation, *cuisine*, tennis", "pomme, *chaise*, poire, banane",
               "lundi, jeudi, samedi, *marteau*")),
    # ce1_comp_chronologie, ce1_comp_implicite, ce1_comp_titre · ce1_prod_phrase, ce1_prod_reviser
    JF(3, 5, "le champion du français",
       lecture("Je lis l'histoire, puis j'entoure.",
               ["C'est la finale. Il reste une minute. Le score est de 3 à 3. Yanis tire, mais la gardienne arrête le ballon.",
                "Alice le récupère. Elle le passe à Rosa. Rosa tire à son tour : but ! Toute l'équipe saute de joie."],
               ("Qui tire en premier ?", "Alice", "Rosa", "Yanis*"), ("Quel est le score à la fin ?", "3 à 3", "4 à 3*"),
               ("Quel est le meilleur titre ?", "Une belle victoire*", "Un match sous la pluie"), taille=74),
       redige("J'écris une carte à un ami.", "Où je suis, ce que je fais, et je signe.",
              "Cher Sam, je suis à la montagne. Je nage dans un lac. À bientôt ! Nora", lignes=3)),
]

SAIS_FAIRE = {
    1: [("🧱", "Je lis les nombres jusqu'à 1 000."), ("🧮", "Je calcule en colonnes."),
        ("🔎", "Je trouve le verbe."), ("✏️", "J'écris au présent et au pluriel.")],
    2: [("🎲", "Je connais les tables de 2 et de 5."), ("🍕", "Je connais un demi, un tiers, un quart."),
        ("🤔", "Je choisis et ou est."), ("📖", "Je lis une règle de jeu.")],
    3: [("📏", "Je mesure en centimètres."), ("🏃", "Je résous un problème !"),
        ("⏳", "J'écris au futur."), ("💌", "J'écris une carte à un ami.")],
}


if __name__ == "__main__":
    P.lancer("ce1", "ce1", MATHS, FRANCAIS, lambda: [P.couverture(S.couverture), CP.tableau()], SAIS_FAIRE,
             lambda: P.diplome(S.diplome, "CE1"))
