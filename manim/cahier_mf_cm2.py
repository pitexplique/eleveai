# « Mon cahier de vacances du CM2, maths et français » : une feuille par jour, maths au recto
# (les 15 jours de cahier_cm2_vacances.py), français au verso (ici).
# Exercices : cahier_francais.py et cahier_mf_outils.py. Notions : les microcompétences du coach
# de français du CM2 (lib/tutor-v4/knowledge/francais/cm2), citées au-dessus de chaque jour.
# Ton complice, presque collégien. Une énigme par mission : message décalé (1-1), grille au mot
# mystère (2-3), charades (3-1). Aucun exercice repris de la 6e (cahier_mf_6e.py).
#
# USAGE : python manim/cahier_mf_cm2.py            (tout)
#         python manim/cahier_mf_cm2.py 7 x.png    (un jour ; 7c : son corrigé)
#         python manim/cahier_mf_cm2.py k          (le remplissage de chaque page)

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_cm2_vacances as S  # noqa: E402
import cahier_mf_outils as O  # noqa: E402
import cahier_noel_ulis as N  # noqa: E402
from cahier_francais import choisis, classe, complete, entoure, ordre, redige, relie  # noqa: E402
from cahier_mf_outils import JF, cesar, document, grille, lecture  # noqa: E402

FRANCAIS = [
    # ══ Mission 1 : agent secret ══
    # (message codé) · cm2_orth_homophones (c'est / s'est) · cm2_voc_niveau_langue
    JF(1, 1, "le casseur de codes",
       cesar("Je décode le message.", "Chaque lettre a avancé d'un rang : A est devenu B.", "LE PLAN EST DANS LE PIANO", case=130),
       choisis("c'est ou s'est ? J'entoure.", "[C'est*|S'est] une fausse piste.", "L'espion [c'est|s'est*] déguisé.",
               "La porte [c'est|s'est*] refermée.", rappel="Je peux dire « cela est » ? Alors j'écris « c'est »."),
       relie("Je relie le mot familier au mot courant.", ("une bagnole", "une voiture"), ("bouquiner", "lire"),
             ("le boulot", "le travail"), ("se marrer", "rire"), graine=3)),
    # cm2_conj_imparfait · cm2_comp_implicite, cm2_comp_autonomie
    JF(1, 2, "l'agent de filature",
       complete("J'écris le verbe à l'imparfait.", "Nous _surveillions_ la rue. (surveiller)",
                "L'agent _lisait_ un journal troué. (lire)", "Vous _vouliez_ la vérité. (vouloir)",
                "Ils _venaient_ chaque nuit. (venir)"),
       lecture("Rapport de filature : je lis, puis j'entoure.",
               "À 21 h, la cible est sortie de l'hôtel par la porte de service. Elle portait une valise grise. À 21 h 10, "
               "elle est entrée dans la gare. Quand elle en est ressortie, ses mains étaient vides. J'ai aussitôt prévenu "
               "le quartier général.",
               ("Où la valise se trouve-t-elle sans doute ?", "à l'hôtel", "dans la gare*", "dans la rue"),
               ("« elle en est ressortie » : ressortie d'où ?", "de la gare*", "de la valise", "de l'hôtel"),
               ("Qui a écrit ce texte ?", "la cible", "un voyageur", "un agent*"))),
    # cm2_gram_sujet_inverse · cm2_gram_classes_mots · cm2_voc_racines
    JF(1, 3, "l'analyste",
       entoure("J'entoure le sujet, même bien caché.", "Dans l'ombre attend *un inconnu*.", "Où se cachent *les microfilms* ?",
               "*Le chef des espions* ne sourit jamais.", "Sous le pont passent *deux barques*."),
       classe("Je classe les mots du dossier.", prépositions="sous, avec", pronoms="elle, nous", adverbes="souvent, ici"),
       relie("Racines grecques : je relie le mot à son sens.", ("un polyglotte", "parle plusieurs langues"),
             ("un monologue", "une seule personne parle"), ("une biographie", "raconte une vie"), graine=1)),
    # cm2_orth_homophones (leur / leurs) · cm2_doc_croiser_infos, cm2_doc_prelever_combiner
    JF(1, 4, "le cerveau de l'équipe",
       choisis("leur ou leurs ? J'entoure.", "Les agents changent [leur*|leurs] code.", "Ils cachent [leur|leurs*] badges.",
               "Je [leur*|leurs] envoie un signal.", rappel="Devant un verbe, « leur » ne prend jamais de s."),
       document("Je croise les deux documents.", "GARE DU LAC, DÉPARTS DU SOIR",
                ["Rive-Haute : 18 h 05, quai 2", "Port-Blanc : 18 h 40, quai 5",
                 "Col du Loup : 19 h 15, quai 1, sauf le dimanche",
                 "Message de l'agent Zéphyr : « Je prends le dernier train de dimanche. Rendez-vous sur le quai. »"],
                ("Quel train Zéphyr va-t-il prendre ?", "Rive-Haute", "Port-Blanc*", "Col du Loup"),
                ("Sur quel quai faut-il l'attendre ?", "quai 1", "quai 2", "quai 5*"),
                ("« sauf le dimanche » veut dire :", "pas le dimanche*", "seulement le dimanche"), emoji="🚆",
                picto="🔎")),
    # cm2_comp_implicite, cm2_conj_passe_simple_intro · cm2_ecrit_varie, cm2_ecrit_coherence
    JF(1, 5, "l'agent reçu",
       lecture("Dernière épreuve : je lis, puis j'entoure.",
               ["L'agente Orphée glissa la clé dans la serrure, puis poussa la porte. Derrière le "
                "bureau, son professeur souriait, deux tasses fumantes devant lui.",
                "« Tu as onze minutes de retard, dit-il. L'examen est terminé. Tu es reçue. »"],
               ("En réalité, cette mission était :", "un cambriolage", "un examen*", "un rêve"),
               ("Quel détail montre qu'il l'attendait ?", "la serrure", "les deux tasses*", "la porte"),
               ("À quel temps est « glissa » ?", "imparfait", "futur", "passé simple*")),
       redige("J'écris un rapport de mission.", "L'heure, le lieu, ce que j'ai vu, ce que j'ai fait.",
              "À 8 h, dans la cuisine, j'ai vu ma sœur cacher le dernier croissant. J'ai suivi les miettes jusqu'au "
              "placard. Le croissant est en lieu sûr : je l'ai mangé.")),
    # ══ Mission 2 : le grand tournoi ══
    # cm2_conj_passe_compose, cm2_orth_participe_passe · cm2_gram_attribut · cm2_voc_nuance
    JF(2, 1, "le capitaine",
       complete("J'écris le verbe au passé composé.", "Les joueuses _sont revenues_ au score. (revenir)",
                "L'arbitre _a sifflé_ la fin. (siffler)", "Vous _avez mis_ la pression. (mettre)",
                "Deux équipes _sont parties_ ensemble. (partir)"),
       entoure("J'entoure l'attribut du sujet.", "Le gardien semble *inquiet*.", "Cette équipe est *invincible*.",
               "Nora devient *capitaine*.", rappel="Il dit comment est le sujet, ou ce qu'il est."),
       entoure("J'entoure le mot le plus fort.", "surpris, étonné, *stupéfait*", "grand, *gigantesque*, haut",
               "parler, murmurer, *hurler*")),
    # cm2_conj_futur, cm2_conj_radical_variations · cm2_comp_essentiel, cm2_comp_implicite
    JF(2, 2, "le commentateur",
       complete("J'écris le verbe au futur.", "Nous _enverrons_ une photo. (envoyer)", "Elle _courra_ plus vite. (courir)",
                "Tu _sauras_ la réponse. (savoir)", "Ils _devront_ se battre. (devoir)"),
       lecture("L'article du jour : je lis, puis j'entoure.",
               "Menés 3 à 0 à la pause, les Faucons semblaient perdus. Leur entraîneuse a osé un pari : faire jouer Basile, "
               "remplaçant depuis le début de l'année. Il a marqué quatre fois ! En face, plus un seul but. « J'avais "
               "surtout froid sur le banc », a-t-il expliqué.",
               ("Quel est le score final pour les Faucons ?", "3 à 0", "3 à 3", "4 à 3*"),
               ("Pourquoi est-ce un pari ?", "Basile joue rarement*", "Basile est blessé"),
               ("Basile répond :", "avec colère", "avec humour*", "avec tristesse"))),
    # cm2_voc_emploi_defi (énigme) · cm2_complexe_pronom_relatif · cm2_conj_passe_simple_intro
    JF(2, 3, "le roi de la grille",
       grille("Je remplis la grille et je trouve le mot mystère.", "RECORD", ("Il siffle les fautes.", "ARBITRE", 1),
              ("Le contraire de « gagner ».", "PERDRE", 1), ("Le total des points.", "SCORE", 1),
              ("Le trophée du vainqueur.", "COUPE", 1), ("Les spectateurs y sont assis.", "TRIBUNE", 1),
              ("On y joue au football, dehors.", "STADE", 3)),
       choisis("qui, que ou où ? J'entoure.", "Le joueur [qui*|que] tire est Adam.", "La balle [qui|que*] tu lances est crevée.",
               "La salle [où*|que] nous jouons est pleine."),
       entoure("J'entoure le verbe au passé simple.", "Il pleuvait quand l'équipe *entra*.", "Lila *tira*, mais le gardien veillait.",
               "Les juges *levèrent* le drapeau qui flottait.")),
    # cm2_complexe_coordination, _propositions · cm2_doc_prelever_combiner, cm2_voc_polysemie
    JF(2, 4, "l'expert du règlement",
       entoure("J'entoure le mot qui relie les deux propositions.", "Il pleut, *mais* le match continue.",
               "Nous attaquons *et* ils défendent.", "Elle boite *car* elle est tombée.", "On joue *quand* la cloche sonne."),
       document("Je lis le règlement, puis j'entoure.", "TOURNOI DE JEU VIDÉO",
                ["1. Une équipe : trois joueurs et un remplaçant.", "2. Une partie dure dix minutes.",
                 "3. Un retard de 5 min ou plus entraîne l'élimination.",
                 "4. En cas d'égalité, les capitaines s'affrontent en duel."],
                ("Combien de personnes compte une équipe ?", "trois", "quatre*", "cinq"),
                ("Ton équipe a 4 minutes de retard. Elle est :", "éliminée", "acceptée*"),
                ("Ici, « entraîne » veut dire :", "provoque*", "fait du sport", "tire"),
                emoji="🎮", couleur=(80, 50, 160))),
    # cm2_conj_plus_que_parfait · cm2_voc_homonymie · cm2_ecrit_varie (dialogue), cm2_ecrit_codes
    JF(2, 5, "le grand reporter",
       complete("J'écris le verbe au plus-que-parfait.", "Ils _avaient préparé_ ce tir. (préparer)",
                "Tu _avais oublié_ ton maillot. (oublier)", "Elle _était arrivée_ en avance. (arriver)",
                rappel="être ou avoir à l'imparfait + participe passé : j'avais joué."),
       choisis("J'entoure le mot qui convient.", "À force de crier, il n'a plus de [voie|voix*].",
               "Le [maire*|mer|mère] remet les prix.", "Au dernier tour, elle fait un [sceau|saut*]."),
       redige("J'écris l'interview d'un champion.", "Une question, une réponse, avec des tirets.",
              "— Avez-vous eu peur ? — Oui, jusqu'au premier but ! Après, je n'ai plus pensé qu'au ballon.", lignes=4)),
    # ══ Mission 3 : expédition 6e ══
    # cm2_voc_composition (énigme : charades) · cm2_comp_implicite, cm2_oeuvre_theme
    JF(3, 1, "le maître des charades",
       complete("Charades : j'écris chaque mot.", "Mon premier est la couleur de l'herbe : _vert_.", "~Mon second porte la fleur : _tige_.",
                "~Mon tout fait tourner la tête : _vertige_.", "Mon premier est entre la tête et les épaules : _cou_.",
                "~Mon second est une grande colère : _rage_.", "~Mon tout aide à vaincre sa peur : _courage_."),
       lecture("Je lis, puis j'entoure la réponse.",
               "Le refuge n'est plus qu'à une heure, mais le ciel devient noir. Théo veut continuer. Ambre secoue la tête. "
               "« La montagne sera encore là demain, dit-elle. Nous, ce n'est pas sûr. » Théo soupire, puis fait demi-tour.",
               ("Pourquoi Ambre veut-elle redescendre ?", "un orage arrive*", "elle s'ennuie"),
               ("« Nous, ce n'est pas sûr » veut dire :", "nous serons partis", "c'est dangereux*"))),
    # cm2_gram_cc_sortes · cm2_conj_present · cm2_voc_composition
    JF(3, 2, "le navigateur",
       choisis("Quel complément circonstanciel ? J'entoure.", "Il campe près du lac. [temps|lieu*|cause]",
               "On part dès l'aube. [temps*|lieu|cause]", "Elle tousse à cause du froid. [temps|lieu|cause*]"),
       complete("J'écris le verbe au présent.", "Vous _faites_ vos sacs. (faire)", "Ils _peuvent_ dormir ici. (pouvoir)",
                "Je _rejoins_ le camp. (rejoindre)", "Tu _appelles_ les secours. (appeler)"),
       relie("J'assemble les mots composés.", ("un ouvre-", "boîte"), ("un gratte-", "ciel"), ("un porte-", "bagages"),
             ("un tire-", "bouchon"), graine=2)),
    # cm2_orth_attribut, cm2_orth_accords_defi · cm2_doc_composite, cm2_doc_prelever_combiner
    JF(3, 3, "le guide de haute montagne",
       choisis("J'entoure la bonne écriture.", "La neige est [frais|fraîche*].", "Les sommets paraissent [proches*|proche].",
               "Mes doigts sont [gelé|gelés*].", "La gourde et la carte sont [perdus|perdues*]."),
       document("Je lis le bulletin, puis j'entoure.", "BULLETIN DU CAMP DES CRÊTES",
                ["Samedi : soleil, 18 degrés.", "Dimanche : neige et vent violent, moins 5 degrés.", "Lundi : nuages, 4 degrés.",
                 "Consignes : crampons s'il neige ; lunettes s'il y a du soleil. Sommet interdit en cas de vent violent."],
                ("Quel jour le sommet est-il interdit ?", "samedi", "dimanche*", "lundi"),
                ("Que faut-il emporter samedi ?", "des crampons", "des lunettes*"),
                ("« en cas de vent » veut dire :", "malgré le vent", "s'il y a du vent*"), emoji="🏔️", picto="🧭",
                couleur=(13, 110, 130))),
    # cm2_orth_participe_passe (infinitif ou participe) · cm2_voc_sens_figure · cm2_gram_manipulations
    JF(3, 4, "le linguiste",
       choisis("-er ou -é ? J'entoure la bonne écriture.", "Nous devons [traverser*|traversé] le col.",
               "Elle a [marcher|marché*] toute la nuit.", "Il faut [économiser*|économisé] l'eau.",
               rappel="Je remplace par « vendre » ou « vendu »."),
       choisis("Sens propre ou sens figuré ? J'entoure.", "Le marteau brise la glace. [propre*|figuré]",
               "Sa blague brise la glace. [propre|figuré*]", "Elle a le cœur lourd. [propre|figuré*]",
               rappel="Sens figuré : c'est une image."),
       ordre("Malgré la fatigue, / l'équipe / atteint / le sommet.")),
    # cm2_comp_implicite, cm2_comp_essentiel (titre) · cm2_ecrit_varie, cm2_ecrit_paragraphe
    JF(3, 5, "prêt pour le collège",
       lecture("Je lis, puis j'entoure la réponse.",
               "La cour du collège paraît immense. Jasmine serre la sangle de son sac et cherche un visage connu. Rien. "
               "À côté d'elle, un garçon étudie le plan, l'air sérieux. « Tu cherches la salle 12 ? — Non, je cherche le "
               "haut du plan. » Ils éclatent de rire.",
               ("Que ressent Jasmine au début ?", "elle est intimidée*", "elle est en colère"),
               ("Pourquoi éclatent-ils de rire ?", "le collège est vide", "il ne sait pas tenir son plan*"),
               ("Quel est le meilleur titre ?", "Perdus en mer", "La cantine", "Une rencontre*")),
       redige("J'écris à celui ou celle que je serai en juin.", "Ce que je sais, ce que j'espère, un conseil.",
              "Salut, futur moi ! Aujourd'hui, je sais monter une tente et poser une division. J'espère que tu as gardé tes "
              "amis. Un conseil : pose des questions, même les petites.")),
]

SAIS_FAIRE = {
    1: [("🔢", "Je compare les grands nombres."), ("✏️", "Je pose une multiplication."),
        ("🔐", "Je décode un message secret."), ("📖", "Je comprends ce qui n'est pas dit.")],
    2: [("💧", "Je complète un tableau proportionnel."), ("📐", "Périmètre, aire, angles."),
        ("⏳", "Passé composé, passé simple, futur."), ("📰", "Je lis un article, un règlement.")],
    3: [("🍕", "Je calcule avec les fractions."), ("🎲", "Impossible, possible, certain ?"),
        ("💬", "Sens propre ou sens figuré ?"), ("🎒", "Je suis prêt, prête pour la 6e !")],
}


if __name__ == "__main__":
    O.lancer(S, "cm2", FRANCAIS, [N, S.S6], "Succès à débloquer", SAIS_FAIRE)
