# « Mon cahier de vacances du CE2, maths et français » : une feuille par jour, maths au recto
# (les 15 jours de cahier_ce2_vacances.py), français au verso (ici).
# Exercices : cahier_francais.py et cahier_mf_outils.py. Notions : les microcompétences du coach
# de français du CE2 (lib/tutor-v4/knowledge/francais/ce2), citées au-dessus de chaque jour.
# Conjugaison du CE2 : être, avoir, les verbes en -er, et les huit irréguliers du BO
# (faire, aller, dire, venir, pouvoir, voir, vouloir, prendre). Rien d'autre.
#
# USAGE : python manim/cahier_mf_ce2.py            (tout)
#         python manim/cahier_mf_ce2.py 7 x.png    (un jour ; 7c : son corrigé)
#         python manim/cahier_mf_ce2.py k          (le remplissage de chaque page)

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_ce2_vacances as S  # noqa: E402
import cahier_mf_outils as O  # noqa: E402
import cahier_noel_ulis as N  # noqa: E402
from cahier_francais import choisis, classe, complete, entoure, ordre, redige, relie  # noqa: E402
from cahier_mf_outils import JF, document, etapes, lecture, plan, symboles  # noqa: E402

FRANCAIS = [
    # ── Semaine 1 : les animaux ──
    # ce2_gram_ponctuation_fin, ce2_gram_phrase_types · ce2_comp_infos_explicites, ce2_comp_inferences
    JF(1, 1, "l'ami du hérisson",
       choisis("J'entoure le bon signe à la fin.", "Où dort la chouette [.|?*]", "Le renard traverse la forêt [.*|?]",
               "Que ce paon est beau [?|!*]", "As-tu vu l'écureuil [?*|.]",
               rappel="? : je pose une question.   ! : je montre une émotion.   . : je raconte."),
       lecture("Je lis, puis j'entoure la réponse.",
               "Le soir tombe sur le jardin. Un petit hérisson sort de son tas de feuilles. Il cherche des vers et des "
               "limaces. Soudain, un chien arrive ! Vite, le hérisson se roule en boule. Le chien se pique le nez et repart.",
               ("Quand le hérisson sort-il ?", "le matin", "à midi", "le soir*"),
               ("Que fait-il quand il voit le chien ?", "il s'enfuit", "il se roule en boule*"),
               ("Pourquoi le chien repart-il ?", "il a mal au nez*", "il a sommeil"))),
    # ce2_cm_nom, ce2_cm_verbe, ce2_cm_adjectif · ce2_cm_determinant · ce2_orth_pluriel, _pluriel_irregulier
    JF(1, 2, "le chasseur de mots",
       classe("Je range chaque mot dans le tableau.", noms="souris, forêt", verbes="galoper, mordre",
              adjectifs="féroce, doux"),
       entoure("J'entoure les déterminants.", "*Le* lapin creuse *un* terrier.", "*Ma* cousine brosse *son* poney.",
               "*Ces* oiseaux quittent *leur* nid.", rappel="Le déterminant est le petit mot placé devant le nom."),
       complete("J'écris au pluriel.", "un chien noir → des _chiens noirs_", "la vache brune → les _vaches brunes_",
                "un oiseau bleu → des _oiseaux bleus_", "un animal rapide → des _animaux rapides_",
                rappel="Un journal, des journaux. Un bateau, des bateaux.")),
    # ce2_gram_sujet_verbe · ce2_comp_infos_explicites, ce2_comp_retour_texte (lire un plan)
    JF(1, 3, "le guide du zoo",
       entoure("J'entoure le sujet du verbe.", "*La girafe* attrape une feuille.", "Le matin, *le soigneur* nettoie l'enclos.",
               "*Le lama et l'âne* mangent du foin."),
       plan("Le plan du zoo : j'écris les noms qui manquent.",
            [("🦁", "les lions"), ("", "les singes"), ("🦒", "les girafes"), ("", "les ours")],
            [("🐧", "les manchots"), ("", "les tortues"), ("🐘", "les éléphants"), ("", "les loups")],
            ["Les singes vivent entre les lions et les girafes.", "Les tortues sont juste en face des singes.",
             "Les ours sont à côté des girafes.", "Les loups sont juste en face des ours."],
            ("Qui vit entre les tortues et les loups ?", "les manchots", "les éléphants*"))),
    # ce2_conj_present_er, _present_etre_avoir · ce2_orth_homophones (a / à) · ce2_voc_contexte (les cris)
    JF(1, 4, "l'ami des bêtes",
       complete("J'écris le verbe au présent.", "Les canards _nagent_ sur l'étang. (nager)",
                "Nous _sommes_ dans la réserve. (être)", "Tu _as_ un lapin nain. (avoir)",
                "Je _donne_ du foin aux ânes. (donner)"),
       choisis("a ou à ? J'entoure le bon mot.", "Le chameau [a*|à] deux bosses.", "Nous allons [a|à*] la ferme.",
               "Mamie [a*|à] adopté un chaton.", rappel="Je peux dire « avait » ? Alors j'écris « a »."),
       relie("Je relie l'animal à son cri.", ("le loup", "hurle"), ("le cheval", "hennit"), ("l'abeille", "bourdonne"),
             ("le mouton", "bêle"), graine=2)),
    # ce2_comp_anaphore, ce2_comp_inferences · ce2_prod_phrase_complexe, ce2_prod_lexique_precis
    JF(1, 5, "le conteur",
       lecture("Je lis l'histoire, puis j'entoure.",
               ["Un matin, Yanis entend un petit bruit dans le garage. Derrière les cartons, une chatte cache trois "
                "chatons.", "Yanis pose un bol d'eau et repart sur la pointe des pieds. « Elle a besoin de calme », dit-il à "
                "sa sœur."],
               ("Où sont les chatons ?", "dans le jardin", "derrière les cartons*"),
               ("« Elle a besoin de calme » : qui est « elle » ?", "sa sœur", "la chatte*"),
               ("Pourquoi Yanis ne fait-il pas de bruit ?", "pour ne pas faire peur à la chatte*", "il a peur du noir")),
       redige("J'écris 3 phrases sur un animal.", "Son nom, ce qu'il mange, ce qu'il aime.",
              "Mon animal s'appelle Filou. Il mange des carottes et de la salade. Il aime dormir au soleil.")),
    # ── Semaine 2 : le sport ──
    # ce2_cm_adverbe, ce2_cm_adverbes_frequents · ce2_comp_mise_en_page, ce2_type_informatif (une affiche)
    JF(2, 1, "le lecteur d'affiches",
       entoure("J'entoure l'adverbe.", "Le nageur plonge *rapidement*.", "Nous jouons *souvent* au tennis.",
               "Le gardien est *très* grand.", "L'équipe attend *calmement*.",
               rappel="L'adverbe dit comment, quand ou combien. Il ne change jamais."),
       document("Je lis l'affiche, puis j'entoure.", "TOURNOI DE HANDBALL",
                ["Samedi 15 mai, à partir de 9 h 30", "au gymnase des Érables", "Équipes de 7 joueurs, filles et garçons",
                 "Apporte tes baskets et ta gourde !"],
                ("Où a lieu le tournoi ?", "au stade", "au gymnase*", "à la piscine"),
                ("Combien de joueurs y a-t-il dans une équipe ?", "7*", "9", "15"),
                ("Que faut-il apporter ?", "un ballon", "un casque", "des baskets*"), emoji="🤾", centre=True)),
    # ce2_conj_imparfait, ce2_conj_imparfait_irreguliers · ce2_orth_homophones (on / ont) · ce2_voc_synonyme_antonyme
    JF(2, 2, "le sportif d'autrefois",
       complete("J'écris le verbe à l'imparfait.", "Avant, on _jouait_ pieds nus. (jouer)",
                "Tu _étais_ gardien de but. (être)", "Nous _avions_ un vieux filet. (avoir)",
                "Les filles _faisaient_ la course. (faire)", rappel="Les fins : -ais, -ais, -ait, -ions, -iez, -aient."),
       choisis("on ou ont ? J'entoure le bon mot.", "Les rameuses [on|ont*] soif.", "Ce soir, [on*|ont] regarde le match.",
               "Mes amis [on|ont*] un but d'avance.", rappel="Je peux dire « il » ? Alors j'écris « on »."),
       relie("Je relie les mots contraires.", ("gagner", "perdre"), ("attaquer", "défendre"), ("lever", "baisser"),
             ("fort", "faible"), graine=3)),
    # ce2_voc_prefixes_negatifs, ce2_orthlex_affixes · ce2_comp_anaphore, ce2_comp_inferences
    JF(2, 3, "le buteur de mots",
       complete("J'ajoute un préfixe pour dire le contraire.", "lacer → _délacer_", "patient → _impatient_",
                "adroit → _maladroit_", "visible → _invisible_", rappel="Les préfixes : dé-, im-, in-, mal-."),
       lecture("Je lis, puis j'entoure la réponse.",
               "C'est la finale. Il reste une minute et le score est de 2 à 2. Awa court avec le ballon. Elle voit Lucie, "
               "toute seule devant le but. Awa lui passe la balle, et Lucie tire. Le filet tremble : toute l'équipe saute "
               "de joie !",
               ("« Elle voit Lucie » : qui est « elle » ?", "Awa*", "la balle", "l'équipe"),
               ("Qui marque le but ?", "Awa", "le gardien", "Lucie*"),
               ("Quel est le score maintenant ?", "2 à 2", "3 à 2*", "2 à 0"))),
    # ce2_conj_futur, ce2_conj_futur_irreguliers · ce2_orth_feminin_entendu · ce2_gram_complements
    JF(2, 4, "le champion de demain",
       complete("J'écris le verbe au futur.", "Demain, je _serai_ à la piscine. (être)",
                "Samedi, vous _nagerez_ dans la mer. (nager)", "Tu _auras_ un maillot neuf. (avoir)",
                "Ils _iront_ au stade à pied. (aller)"),
       complete("J'écris au féminin.", "un champion → une _championne_", "un joueur → une _joueuse_",
                "un spectateur → une _spectatrice_",
                rappel="Un lion, une lionne. Un vendeur, une vendeuse. Un acteur, une actrice."),
       ordre("Avant le match, / les joueurs / courent / sur la piste.")),
    # ce2_type_informatif, ce2_comp_inferences · ce2_prod_paragraphe
    JF(2, 5, "le reporter du sport",
       lecture("Je lis, puis j'entoure la réponse.",
               "Le judo vient du Japon. Les judokas portent un kimono et une ceinture. On commence par la ceinture blanche. "
               "La ceinture noire est pour les très bons judokas. Avant et après le combat, les deux adversaires se "
               "saluent : c'est un signe de respect.",
               ("Que fait ce texte ?", "il raconte un conte", "il explique un sport*"),
               ("Quelle est la première ceinture ?", "la blanche*", "la noire"),
               ("Pourquoi les judokas se saluent-ils ?", "pour se reposer", "par respect*")),
       redige("J'explique mon sport préféré.", "Son nom, où on y joue, pourquoi je l'aime.",
              "Mon sport préféré est la natation. On nage à la piscine ou dans un lac. J'aime ce sport parce que l'eau "
              "me porte.")),
    # ── Semaine 3 : les énigmes ──
    # ce2_comp_connaissances (message codé) · ce2_orth_homophones (son / sont) · ce2_voc_famille
    JF(3, 1, "le briseur de codes",
       symboles("Message codé : j'écris les lettres.", "LE LIVRE EST SOUS LE LIT",
                ["🌙", "⭐", "🍎", "🐟", "🔔", "🌵", "🎈", "⚓", "🍄"], case=125),
       choisis("son ou sont ? J'entoure le bon mot.", "Le détective met [son*|sont] chapeau.", "Les traces [son|sont*] fraîches.",
               "Elle suit [son*|sont] idée.", rappel="Je peux dire « étaient » ? Alors j'écris « sont »."),
       entoure("J'entoure l'intrus de chaque famille.", "dent, dentiste, dentifrice, *danser*",
               "terre, enterrer, *terrible*, terrain", "lait, *laine*, laitier, laitage")),
    # ce2_conj_passe_compose · ce2_lect_genres_recit (policier), ce2_comp_inferences
    JF(3, 2, "le fin limier",
       complete("J'écris le verbe au passé composé.", "Hier, nous _avons trouvé_ une clé. (trouver)",
                "Tu _as vu_ une ombre. (voir)", "Le voleur _est allé_ au grenier. (aller)", "Vous _avez fait_ du bruit. (faire)",
                rappel="être ou avoir au présent + le participe passé : j'ai pris, je suis venu."),
       lecture("Je mène l'enquête.",
               "Le gâteau a disparu ! Le détective interroge trois amis. Rose était à la danse. Karim dormait. Paul jouait "
               "dans le jardin. Près du plat vide, le détective voit un poil roux. « J'ai compris », dit-il en regardant "
               "le chat.",
               ("Où était Rose ?", "à la danse*", "dans son lit", "au jardin"),
               ("Quel indice le détective trouve-t-il ?", "une clé", "un poil*", "un gant"),
               ("Qui a mangé le gâteau ?", "Karim", "Paul", "le chat*"))),
    # ce2_cm_adverbes_ment · ce2_orth_homophones (et / est) · ce2_gram_substituer_pronom
    JF(3, 3, "le magicien des mots",
       complete("J'écris l'adverbe en -ment.", "lente → _lentement_", "douce → _doucement_", "joyeuse → _joyeusement_",
                rappel="J'ajoute -ment à l'adjectif au féminin : forte, fortement."),
       choisis("et ou est ? J'entoure le bon mot.", "Le coffre [et|est*] vide.", "Nina [et*|est] Sofiane cherchent.",
               "La nuit [et|est*] noire [et*|est] froide.", rappel="Je peux dire « était » ? Alors j'écris « est »."),
       complete("Je remplace le sujet par il, elle, ils ou elles.", "Les espionnes sortent. → _Elles_ sortent.",
                "Le mystère dure. → _Il_ dure.", "Paul et Zoé écoutent. → _Ils_ écoutent.")),
    # ce2_comp_chronologie · ce2_voc_expressions, ce2_voc_sens_propre_figure · ce2_gram_phrase_negative
    JF(3, 4, "le maître du temps",
       etapes("Je numérote l'histoire de 1 à 4.", "D'abord, Lou découvre un vieux coffre fermé.",
              "Alors, elle cherche la clé partout.", "Elle la trouve enfin dans une botte.",
              "Quand le coffre s'ouvre, il est plein de photos !", graine=5),
       relie("Je relie l'expression à son sens.", ("être dans la lune", "rêver"), ("avoir une faim de loup", "avoir très faim"),
             ("perdre la mémoire", "tout oublier"), graine=1),
       complete("J'écris le contraire avec ne... pas.", "Le voleur est là. → Il _n'est pas_ là.",
                "Nous avons peur. → Nous _n'avons pas_ peur.", "Je vois la clé. → Je _ne vois pas_ la clé.")),
    # ce2_comp_titre, ce2_comp_inferences · ce2_prod_recit, ce2_prod_destinataire
    JF(3, 5, "l'inventeur d'énigmes",
       lecture("Je lis l'histoire, puis j'entoure.",
               ["Ce soir, la lumière du vieux phare clignote. Pourtant, personne n'y habite ! Maëlle et son frère montent "
                "voir.", "En haut, une mouette a fait son nid juste sur le bouton. Les enfants sourient, puis ils "
                "redescendent en silence."],
               ("Pourquoi la lumière clignote-t-elle ?", "un gardien joue", "la mouette touche le bouton*"),
               ("Pourquoi les enfants ne font-ils pas de bruit ?", "pour l'oiseau*", "ils sont fatigués"),
               ("Quel est le meilleur titre ?", "Un jour à la plage", "Le mystère du phare*")),
       redige("J'invente une devinette.", "Trois indices, puis : Qui suis-je ?",
              "Je suis ronde et blanche. Je brille la nuit. Parfois, on ne voit que la moitié de moi. Qui suis-je ? "
              "(la lune)")),
]

SAIS_FAIRE = {
    1: [("🔢", "Je lis les nombres jusqu'à 10 000."), ("➕", "Je pose les additions, les soustractions."),
        ("🔎", "Je trouve le sujet, le nom, le verbe."), ("📖", "Je comprends une petite histoire.")],
    2: [("⚽", "Je lis un diagramme, je mesure."), ("📐", "Je trouve les angles droits."),
        ("⏳", "Je conjugue à l'imparfait et au futur."), ("📰", "Je lis une affiche.")],
    3: [("🧩", "Je résous des énigmes !"), ("🍕", "Je lis et je colorie les fractions."),
        ("✏️", "J'écris au passé composé."), ("💡", "J'invente une devinette.")],
}


if __name__ == "__main__":
    O.lancer(S, "ce2", FRANCAIS, [N], "Badge du jour", SAIS_FAIRE)
