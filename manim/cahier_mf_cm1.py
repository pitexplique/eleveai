# « Mon cahier de vacances du CM1, maths et français » : une feuille par jour, maths au recto
# (les 15 défis de cahier_cm1_vacances.py), français au verso (ici).
# Exercices : cahier_francais.py et cahier_mf_outils.py. Notions : les microcompétences du coach
# de français du CM1 (lib/tutor-v4/knowledge/francais/cm1), citées au-dessus de chaque jour.
#
# USAGE : python manim/cahier_mf_cm1.py            (tout)
#         python manim/cahier_mf_cm1.py 7 x.png    (un jour ; 7c : son corrigé)
#         python manim/cahier_mf_cm1.py k          (le remplissage de chaque page)

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_cm1_vacances as S  # noqa: E402
import cahier_mf_outils as O  # noqa: E402
import cahier_noel_ulis as N  # noqa: E402
from cahier_francais import choisis, classe, complete, entoure, ordre, redige, relie  # noqa: E402
from cahier_mf_outils import JF, document, lecture, symboles  # noqa: E402

FRANCAIS = [
    # ── Semaine 1 : l'expédition dans la jungle ──
    # cm1_gram_sujets_types, cm1_gram_sujet_verbe · cm1_comp_explicite, cm1_comp_implicite, cm1_voc_contexte
    JF(1, 1, "le pisteur de sujets",
       entoure("J'entoure le sujet du verbe.", "*Nous* traversons la rivière.", "*Le guide et Salomé* coupent les lianes.",
               "Au loin gronde *le tonnerre*.", "Chaque soir, *elle* dessine la carte."),
       lecture("Je lis, puis j'entoure la réponse.",
               "L'expédition avance depuis trois jours. Il pleut sans arrêt et les sacs pèsent lourd. Soudain, Salomé lève la "
               "main : dans la boue, une trace aussi large qu'une assiette. « Un jaguar est passé ici », souffle le guide. "
               "Plus personne ne parle.",
               ("Depuis quand l'expédition marche-t-elle ?", "ce matin", "trois jours*", "une semaine"),
               ("« souffle le guide » veut dire :", "il parle tout bas*", "il crie", "il est essoufflé"),
               ("Pourquoi plus personne ne parle-t-il ?", "ils sont fâchés", "ils ont peur du jaguar*"))),
    # cm1_conj_present, cm1_conj_radical_variations · cm1_orth_accord_gn · cm1_voc_syn_ant
    JF(1, 2, "l'aventurier du présent",
       complete("J'écris le verbe au présent.", "Nous _commençons_ la montée. (commencer)",
                "Nous _mangeons_ des mangues. (manger)", "Tu _fais_ un feu de camp. (faire)",
                "Elles _voient_ un toucan. (voir)", rappel="Le son ne change pas : nous lançons, nous nageons."),
       complete("J'écris au pluriel.", "un singe hurleur → des _singes hurleurs_", "un tronc creux → des _troncs creux_",
                "un serpent royal → des _serpents royaux_", rappel="Un signal, des signaux. Un chat peureux, des chats peureux."),
       relie("Je relie les mots de même sens.", ("étroit", "peu large"), ("grimper", "monter"),
             ("apercevoir", "voir de loin"), ("touffu", "épais"), graine=2)),
    # cm1_doc_infos (message codé) · cm1_gram_types_phrases_interro · cm1_orth_homophones (ce / se)
    JF(1, 3, "le déchiffreur",
       symboles("Message gravé : j'écris les lettres.", "LA GROTTE EST AU NORD",
                ["🐍", "🌴", "🦜", "🔥", "💧", "🐒", "🗿", "🌙", "🦋", "🍌", "🌺"], case=130),
       complete("Je pose la question autrement.", "Est-ce que tu viens ? → _Viens-tu_ ?",
                "Est-ce que vous montez ? → _Montez-vous_ ?", "Est-ce qu'il pleut ? → _Pleut-il_ ?",
                rappel="Exemple : Est-ce que tu dors ? Dors-tu ?"),
       choisis("ce ou se ? J'entoure le bon mot.", "Le boa [ce|se*] cache.", "Regarde [ce*|se] papillon !",
               "Les singes [ce|se*] balancent.", rappel="ce : devant un nom. se : devant un verbe.")),
    # cm1_gram_gn_epithete, cm1_gram_gn · cm1_comp_documents_defi, cm1_doc_infos, cm1_voc_contexte
    JF(1, 4, "le savant de la forêt",
       entoure("J'entoure le nom principal de chaque groupe.", "une petite *grenouille* bleue", "les longues *racines* de l'arbre",
               "ce vieux *pont* en bois", "la dernière *plume* rouge",
               rappel="Exemple : dans « un joli carnet vert », le nom principal est « carnet »."),
       lecture("Je lis, puis j'entoure la réponse.",
               "La forêt tropicale a plusieurs étages. Tout en haut, la canopée reçoit le soleil : beaucoup d'animaux y "
               "trouvent des fruits et des fleurs. Au sol, il fait sombre et humide, car les feuilles arrêtent le soleil.",
               ("Où fait-il sombre ?", "tout en haut", "au sol*"),
               ("La canopée, c'est :", "le sommet de la forêt*", "une rivière", "un singe"),
               ("Pourquoi la lumière manque-t-elle au sol ?", "à cause des feuilles*", "à cause de la nuit"))),
    # cm1_comp_genres, cm1_comp_implicite, cm1_gram_pronoms · cm1_ecrit_recit, cm1_ecrit_phrase
    JF(1, 5, "l'écrivain voyageur",
       lecture("Je lis, puis j'entoure la réponse.",
               ["12 juillet. Ce matin, un singe a volé la boussole de Tom ! Nous l'avons suivi pendant une heure.",
                "Tom a posé une banane sur une pierre. Aussitôt, le singe a lâché la boussole pour l'attraper. Dans la "
                "jungle, un bon goûter vaut mieux qu'un filet."],
               ("Ce texte vient :", "d'un carnet de voyage*", "d'un livre de recettes"),
               ("« pour l'attraper » : attraper quoi ?", "la boussole", "la pierre", "la banane*"),
               ("Comment Tom récupère-t-il la boussole ?", "avec un filet", "par la ruse*", "en criant")),
       redige("J'écris une page de mon carnet de voyage.", "La date, ce que je vois, ce que je ressens.",
              "3 août. Ce matin, j'ai vu un perroquet vert. Il m'a regardé sans bouger. J'avais envie de "
              "rire, mais je n'ai pas fait de bruit.")),
    # ── Semaine 2 : les records du sport ──
    # cm1_conj_futur · cm1_doc_infos, cm1_doc_composite (une affiche)
    JF(2, 1, "le chasseur de records",
       complete("J'écris le verbe au futur.", "Samedi, tu _viendras_ au stade. (venir)", "Nous _verrons_ la finale. (voir)",
                "Elles _pourront_ gagner. (pouvoir)", "Je _prendrai_ mes baskets. (prendre)"),
       document("Je lis l'affiche, puis j'entoure.", "LE GRAND DÉFI DES RECORDS",
                ["Dimanche 6 juin, de 10 h à 16 h, stade des Peupliers", "Saut à la corde, course en sac, lancer de botte",
                 "Inscription : 2 € par épreuve, avant 15 h", "Un trophée pour chaque record battu !"],
                ("Que gagne-t-on si l'on bat un record ?", "2 €", "un trophée*", "une botte"),
                ("Léna fait deux épreuves. Combien paie-t-elle ?", "2 €", "4 €*", "10 €"),
                ("Enzo arrive à 15 h 30. Peut-il s'inscrire ?", "oui", "non*"), emoji="🏆", centre=True, couleur=(13, 148, 136))),
    # cm1_gram_complements, cm1_gram_cod_coi · cm1_gram_complements_circonstanciels, cm1_gram_manipulations
    # · cm1_orth_homophones (mes / mais)
    JF(2, 2, "le lanceur de mots",
       entoure("J'entoure le complément d'objet.", "L'athlète lance *le javelot*.", "Le coach parle *à son équipe*.",
               "Zélie prépare *son sac*.", rappel="Je demande : elle lance quoi ? il parle à qui ?"),
       entoure("J'entoure le groupe que je peux déplacer.", "La course commence *à midi*.",
               "*Sur la piste*, les coureurs s'échauffent.", "Le public chante *pendant la pause*.",
               rappel="Il dit où ou quand. Je peux le mettre au début ou à la fin."),
       choisis("mes ou mais ? J'entoure le bon mot.", "Je suis fatigué, [mes|mais*] je continue.", "[Mes*|Mais] lacets sont défaits.",
               "Il est petit, [mes|mais*] très rapide.")),
    # cm1_conj_passe_compose, cm1_orth_participe_passe_etre · cm1_comp_implicite, cm1_cult_heros
    JF(2, 3, "le plongeur",
       complete("J'écris le verbe au passé composé.", "Hier, Lila _est arrivée_ première. (arriver)",
                "Les filles _sont montées_ sur le podium. (monter)", "Nous _avons couru_ dix minutes. (courir)",
                "Mes frères _sont venus_ me voir. (venir)", rappel="Avec « être », le participe passé s'accorde avec le sujet."),
       lecture("Je lis, puis j'entoure la réponse.",
               "À cinq ans, Jeanne avait peur de l'eau. Elle restait au bord du bassin, les pieds au sec. Un jour, les lunettes "
               "de son petit frère sont tombées au fond. Jeanne a plongé sans réfléchir. Depuis, elle nage "
               "tous les jours.",
               ("Quel détail montre sa peur ?", "les pieds au sec*", "les lunettes"),
               ("Pourquoi a-t-elle plongé ?", "pour gagner une course", "pour aider son frère*"),
               ("Ce jour-là, Jeanne a été :", "paresseuse", "courageuse*", "jalouse"))),
    # cm1_voc_morpho_orthographe · cm1_conj_negation_passe_compose · cm1_gram_classes_mots
    JF(2, 4, "l'arbitre des mots",
       choisis("J'entoure le mot bien écrit.", "bondir → un [bont|bond*]", "reposer → le [repos*|repot]",
               "galoper → le [galot|galop*]", rappel="Le mot de la même famille fait entendre la dernière lettre."),
       complete("J'écris à la forme négative avec ne... pas.", "Il a gagné. → Il _n'a pas gagné_.",
                "Nous avons triché. → Nous _n'avons pas triché_.", "Elle est tombée. → Elle _n'est pas tombée_."),
       classe("Je range les petits mots.", déterminants="cette, notre", adverbes="jamais, vite", conjonctions="donc, ou")),
    # cm1_comp_genres, cm1_comp_implicite · cm1_ecrit_recit, cm1_ecrit_coherence
    JF(2, 5, "le champion du récit",
       lecture("Je lis, puis j'entoure la réponse.",
               ["LE REPORTER : Vos chaussures sont pleines de boue ! Comment avez-vous tenu ?",
                "LA CHAMPIONNE, en riant : J'ai pensé à mon goûter.", "LE REPORTER : Et demain ?",
                "LA CHAMPIONNE : Demain, je dors jusqu'à midi !"],
               ("Ce texte ressemble à :", "un poème", "une scène de théâtre*", "une recette"),
               ("Quel temps faisait-il sans doute ?", "un grand soleil", "de la pluie*"),
               ("« en riant » indique :", "comment parler*", "où se placer")),
       redige("Je raconte un exploit.", "Qui ? Où ? Comment cela finit-il ?",
              "Au parc, ma cousine Assia a sauté cent fois à la corde sans s'arrêter. À la fin, ses jambes tremblaient. "
              "Nous avons crié de joie.")),
    # ── Semaine 3 : les chefs et les petits métiers ──
    # cm1_conj_imparfait · cm1_doc_infos, cm1_doc_source (une recette)
    JF(3, 1, "le lecteur de recettes",
       complete("J'écris le verbe à l'imparfait.", "Mamie _faisait_ son pain. (faire)",
                "Vous _preniez_ le temps de cuisiner. (prendre)", "Nous _allions_ au marché à pied. (aller)"),
       document("Je lis la recette, puis j'entoure.", "LE GÂTEAU AU YAOURT",
                ["Préparation : 10 min. Cuisson : 30 min.",
                 "Il faut : 1 yaourt, 2 œufs, 3 pots de farine, 1 pot de sucre, 1 demi-pot d'huile, 1 sachet de levure.",
                 "1. Mélange le yaourt, le sucre et les œufs.", "2. Ajoute la farine, la levure et l'huile.",
                 "3. Verse dans un moule beurré et fais cuire."],
                ("À quoi sert ce texte ?", "à raconter une histoire", "à expliquer comment faire*"),
                ("Que met-on en premier dans le mélange ?", "la farine", "le yaourt*", "l'huile"),
                ("Combien de temps faut-il en tout ?", "10 min", "30 min", "40 min*"), emoji="🍰", picto="📖",
                couleur=(190, 80, 20))),
    # cm1_voc_polysemie · cm1_gram_pronoms · cm1_voc_morphologie, cm1_voc_famille (suffixes des métiers)
    JF(3, 2, "l'artisan des mots",
       relie("Le mot « glace » : je relie à son sens.", ("une glace à la fraise", "un dessert"),
             ("la glace du lac", "de l'eau gelée"), ("se voir dans la glace", "un miroir"), graine=2),
       choisis("J'entoure le pronom qui convient.", "Tu coupes les pommes. Tu [le|les*] coupes.",
               "Elle goûte la sauce. Elle [la*|lui] goûte.", "Il parle au chef. Il [le|lui*] parle."),
       complete("J'écris le nom du métier.", "Elle soigne les dents : une _dentiste_.", "Il coiffe les gens : un _coiffeur_.",
                "Elle danse sur scène : une _danseuse_.", rappel="Les suffixes : -iste, -eur, -euse.")),
    # cm1_conj_infinitif_groupe · cm1_comp_implicite, cm1_oeuvre_personnages
    JF(3, 3, "le gardien du secret",
       complete("J'écris l'infinitif du verbe.", "nous servons → _servir_", "ils veulent → _vouloir_",
                "elle a mis → _mettre_", "tu épluches → _éplucher_"),
       lecture("Je lis, puis j'entoure la réponse.",
               "Tout le monde demande à Madame Ba le secret de sa soupe. Elle sourit sans répondre. Un soir, Nino reste pour "
               "ranger la cuisine. Il la voit prendre une pincée de poudre jaune. « Du curcuma ? — Chut ! répond-elle. "
               "Maintenant, nous sommes deux à savoir. »",
               ("Quel est l'ingrédient secret ?", "le sel", "le curcuma*", "le citron"),
               ("« Maintenant, nous sommes deux » : qui ?", "Nino et Madame Ba*", "deux clients"),
               ("À la fin, Madame Ba :", "est fâchée", "fait confiance à Nino*"))),
    # cm1_orth_sujet_verbe · cm1_conj_valeur_temps · cm1_gram_manipulations
    JF(3, 4, "le contremaître",
       choisis("J'entoure le verbe bien accordé.", "Les clients [attend|attendent*] leur tour.",
               "L'odeur des tartes [attire*|attirent] la foule.", "Le chef et son aide [goûte|goûtent*] la sauce."),
       choisis("J'entoure le verbe au bon temps.", "Autrefois, on [portera|portait*] des sabots.",
               "Demain, la couturière [finira*|finissait].", "En ce moment, il [sciait|scie*] du bois.",
               "Hier, elle [a peint*|peindra] la porte."),
       ordre("Depuis ce matin, / la fleuriste / prépare / un bouquet.")),
    # cm1_voc_contexte, cm1_comp_implicite · cm1_cult_poesie, cm1_ecrit_produire_defi
    JF(3, 5, "la plume d'or",
       lecture("Je lis, puis j'entoure la réponse.",
               ["À quatre heures du matin, une seule fenêtre brille dans la rue : celle de la boulangerie. Idir sort les "
                "baguettes du four. Elles chantent en refroidissant.",
                "Dehors, il gèle. Un livreur transi pousse la porte. Sans un mot, Idir lui tend un croissant chaud."],
               ("« Elles chantent » : qui fait ce petit bruit ?", "les clientes", "les baguettes*"),
               ("Un livreur « transi » :", "a très froid*", "est très pressé", "est perdu"),
               ("Comment est Idir ?", "bavard", "avare", "généreux*")),
       redige("J'écris une recette magique.", "Trois ingrédients, puis ce que je fais.",
              "Il me faut un rayon de soleil, deux rires et une plume. Je mélange tout dans un chapeau. Je souffle "
              "dessus : la tristesse s'envole !")),
]

SAIS_FAIRE = {
    1: [("🔢", "Je lis et je compare les grands nombres."), ("🍕", "Je colorie et je compare des fractions."),
        ("🔎", "Je trouve le sujet et le nom principal."), ("📓", "J'écris un carnet de voyage.")],
    2: [("🏃", "Je range les nombres à virgule."), ("⏱️", "Je calcule une durée."),
        ("🎯", "Je trouve le complément d'objet."), ("⏳", "Je conjugue au futur, au passé composé.")],
    3: [("🧁", "Je complète un tableau de recette."), ("📐", "Aire, périmètre, angles, symétrie."),
        ("📖", "Je lis une recette et une histoire."), ("✏️", "J'accorde le verbe avec son sujet.")],
}


if __name__ == "__main__":
    O.lancer(S, "cm1", FRANCAIS, [N, S.S6], "Défi du jour", SAIS_FAIRE)
