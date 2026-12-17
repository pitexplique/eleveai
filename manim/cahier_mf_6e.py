# « Mon cahier de vacances de 6e, maths et français » : une feuille par jour, maths au recto
# (les 15 niveaux de cahier_6e_vacances.py), français au verso (ici).
# Exercices : cahier_francais.py. Notions : les microcompétences du coach de français de 6e.
# Élèves fragiles : phrases courtes, un seul geste par exercice, mêmes mondes que les maths.
# Les niveaux secrets (tables, Scratch, 3D) restent dans le cahier de maths seul.
#
# USAGE : python manim/cahier_mf_6e.py [numéro du jour, 1 à 15 | 7c]

import sys
from pathlib import Path

from PIL import ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_6e_vacances as S  # noqa: E402
import cahier_francais as F  # noqa: E402
import cahier_noel_ulis as N  # noqa: E402
from cahier_francais import choisis, classe, complete, entoure, lecture, ordre, redige, relie  # noqa: E402


def JF(monde, niveau, succes, *acts):
    return {"sem": monde, "jour": niveau, "succes": succes, "activites": list(acts)}


FRANCAIS = [
    # ── Monde 1 : la piste à vélo ──
    # 6e_gram_fonctions (le verbe) · 6e_orth_homophones (a / à) · 6e_comp_implicite
    JF(1, 1, "le chasseur de verbes",
       entoure("J'entoure le verbe conjugué.", "Léa *freine* avant le virage.", "Les cyclistes *montent* la côte.",
               "Mon casque *protège* ma tête."),
       choisis("a ou à ? J'entoure le bon mot.", "Tom [a*|à] un vélo rouge.", "Il va [a|à*] l'école en roulant.",
               "Zoé [a*|à] gagné la course.", rappel="Je peux dire « avait » ? Alors j'écris « a »."),
       lecture("Je lis, puis j'entoure la réponse.",
               "Inès participe à sa première course. Au départ, ses mains tremblent sur le guidon. Elle respire "
               "lentement. Une heure plus tard, elle passe la ligne, fatiguée et souriante.",
               ("Que ressent Inès au départ ?", "de la colère", "du stress*", "de l'ennui"),
               ("Que ressent-elle à la fin ?", "de la joie*", "de la peur"))),
    # 6e_gram_fonctions (le sujet) · 6e_orth_homophones (et / est) · 6e_orth_accord_gn
    JF(1, 2, "le roi des accords",
       entoure("J'entoure le sujet du verbe.", "*Le mécanicien* répare la chaîne.", "Ce matin, *Nora* gonfle ses pneus.",
               "Derrière le mur se cache *un chat*.", rappel="Je pose la question : qui est-ce qui répare ?"),
       choisis("et ou est ? J'entoure le bon mot.", "Le pneu [et|est*] crevé.", "Je prends ma pompe [et*|est] mon casque.",
               "La piste [et|est*] longue [et*|est] belle.", rappel="Je peux dire « était » ? Alors j'écris « est »."),
       complete("J'écris au pluriel.", "un vélo rapide → des _vélos rapides_", "une roue neuve → des _roues neuves_",
                "un cheval blanc → des _chevaux blancs_")),
    # 6e_conj_marques (présent) · 6e_voc_relations (contraires) · 6e_gram_manipulations
    JF(1, 3, "le pilote du présent",
       complete("J'écris le verbe au présent.", "Nous _roulons_ doucement. (rouler)", "Tu _finis_ ta course. (finir)",
                "Ils _prennent_ leur casque. (prendre)", "Je _vais_ au stade. (aller)"),
       relie("Je relie les mots contraires.", ("rapide", "lent"), ("monter", "descendre"), ("ancien", "nouveau"),
             ("prudent", "imprudent")),
       ordre("Le dimanche, / les enfants / pédalent / sur le chemin.")),
    # 6e_orth_homophones (son / sont) · 6e_gram_cc_sortes (lieu, temps) · 6e_gram_constituants (nature)
    JF(1, 4, "le détective des mots",
       choisis("son ou sont ? J'entoure le bon mot.", "Léo cherche [son*|sont] casque.", "Les freins [son|sont*] usés.",
               "Mes gants [son|sont*] dans le sac.", rappel="Je peux dire « étaient » ? Alors j'écris « sont »."),
       entoure("J'entoure ce qui dit où ou quand.", "Paul attend *devant le portail*.", "*Demain*, nous ferons une balade.",
               "*Après le goûter*, Lina répare sa roue."),
       classe("Je range chaque mot dans le tableau.", noms="casque, virage", verbes="rouler, freiner",
              adjectifs="solide, rapide")),
    # 6e_comp_sens_global, 6e_comp_justifier · 6e_ecrit_invention
    JF(1, 5, "le boss n° 1",
       lecture("Je lis l'histoire, puis j'entoure.",
               ["Malik a trouvé un vieux vélo dans le garage de son grand-père. La chaîne est rouillée et un pneu est à plat.",
                "Pendant une semaine, ils le réparent ensemble. Dimanche, Malik monte enfin dessus. Son grand-père le "
                "regarde partir, les yeux brillants."],
               ("Où était le vélo ?", "dans la rue", "dans le garage*", "à l'école"),
               ("Combien de temps dure la réparation ?", "un jour", "une semaine*", "un mois"),
               ("Que ressent le grand-père ?", "de l'émotion*", "de la colère")),
       redige("Je raconte une balade.", "J'utilise : D'abord, Ensuite, Enfin.",
              "D'abord, je gonfle mes pneus. Ensuite, je roule jusqu'à la rivière avec ma sœur. Enfin, nous rentrons "
              "pour goûter.")),
    # ── Monde 2 : le monde des jeux ──
    # 6e_gram_epithete_cn (l'adjectif) · 6e_orth_homophones (ces / ses) · 6e_conj_marques (imparfait)
    JF(2, 1, "le gamer du passé",
       entoure("J'entoure les adjectifs.", "Le *petit* robot traverse la ville *déserte*.", "Un dragon *rouge* garde le trésor.",
               "La reine *courageuse* trouve une clé *rouillée*."),
       choisis("ces ou ses ? J'entoure le bon mot.", "Regarde [ces*|ses] étoiles, là-haut !",
               "Le joueur compte [ces|ses*] pièces.", "Mila prête [ces|ses*] jeux à Tom.",
               rappel="ses = les siens. ces = ceux que je montre."),
       complete("J'écris le verbe à l'imparfait.", "Avant, nous _jouions_ aux cartes. (jouer)",
                "Le héros _marchait_ dans la neige. (marcher)", "Les monstres _étaient_ verts. (être)")),
    # 6e_voc_sens_figure · 6e_voc_formation (préfixes) · 6e_conj_marques (futur)
    JF(2, 2, "le maître des mots",
       relie("Je relie l'expression à son sens.", ("donner un coup de main", "aider"),
             ("avoir un chat dans la gorge", "être enroué"), ("poser un lapin", "ne pas venir"),
             ("dévorer un livre", "le lire très vite"), graine=4),
       complete("J'ajoute un préfixe pour dire le contraire.", "possible → _impossible_", "connu → _inconnu_",
                "heureux → _malheureux_", rappel="Les préfixes : in-, im-, mal-."),
       complete("J'écris le verbe au futur.", "Demain, je _gagnerai_ la partie. (gagner)",
                "Nous _serons_ au niveau 10. (être)", "Vous _aurez_ trois vies. (avoir)")),
    # 6e_orth_homophones (on / ont) · 6e_comp_reprises, 6e_gram_pronom_antecedent · 6e_gram_epithete_cn
    JF(2, 3, "le détective des pronoms",
       choisis("on ou ont ? J'entoure le bon mot.", "[On*|Ont] joue à deux.", "Les pirates [on|ont*] un bateau.",
               "Ils [on|ont*] trouvé la carte.", rappel="Je peux dire « avaient » ? Alors j'écris « ont »."),
       complete("J'écris de qui ou de quoi on parle.", "Le robot cherche une clé. Il la trouve.",
                "~Il, c'est _le robot_. la, c'est _la clé_.", "Les pirates voient Lina. Ils lui parlent.",
                "~Ils, c'est _les pirates_. lui, c'est _Lina_."),
       entoure("J'entoure le complément du nom.", "La porte *du château* est fermée.", "J'ouvre un coffre *en bois*.",
               "Voici la carte *de l'île*.", rappel="Exemple : un jeu de cartes. « de cartes » complète « jeu ».")),
    # 6e_conj_passe_compose · 6e_orth_participe_passe (avec être) · 6e_gram_constituants (types de phrases)
    JF(2, 4, "le voyageur du temps",
       complete("J'écris le verbe au passé composé.", "Hier, nous _avons fini_ la partie. (finir)",
                "Tu _as pris_ la clé. (prendre)", "Il _est parti_ en courant. (partir)"),
       choisis("J'entoure la bonne écriture.", "Les joueuses sont [arrivé|arrivées*].", "Le dragon est [tombé*|tombée].",
               "Les robots sont [parti|partis*].", rappel="Avec « être », le participe s'accorde avec le sujet."),
       relie("Je relie la phrase à ce qu'elle fait.", ("Où est la clé ?", "elle pose une question"),
             ("Ouvre la porte.", "elle donne un ordre"), ("Le coffre est vide.", "elle raconte"), graine=3)),
    # 6e_comp_indices, 6e_comp_genre · 6e_ecrit_invention
    JF(2, 5, "le boss n° 2",
       lecture("Je lis le début du jeu, puis j'entoure.",
               ["Tu te réveilles dans une grotte glacée. Une seule torche éclaire les murs. Au fond, deux portes : l'une est "
                "chaude, l'autre est couverte de givre.",
                "Un vieux gardien murmure : « Seul celui qui n'a pas peur du froid trouvera la sortie. »"],
               ("À qui parle ce texte ?", "au joueur*", "au gardien", "à la torche"),
               ("Quelle porte faut-il ouvrir ?", "la porte chaude", "la porte givrée*"),
               ("Quel mot dit que le gardien parle bas ?", "réveilles", "murmure*", "éclaire")),
       redige("J'invente un héros de jeu vidéo.", "Son nom, son pouvoir, son ennemi.",
              "Elle s'appelle Orage. Elle court plus vite que le vent. Son ennemi est un géant de pierre qui vole la "
              "lumière.")),
    # ── Monde 3 : le grand tour ──
    # 6e_gram_attribut_cod · 6e_orth_homophones (ou / où) · 6e_voc_relations (synonymes)
    JF(3, 1, "le champion des sens",
       entoure("J'entoure le COD.", "Le public applaudit *les coureurs*.", "Zoé regarde *la carte*.",
               "L'arbitre lève *son drapeau*.", rappel="Je pose la question : il applaudit qui ? quoi ?"),
       choisis("ou ou où ? J'entoure le bon mot.", "Tu veux de l'eau [ou*|où] du jus ?", "Voici la ville [ou|où*] je suis né.",
               "[Ou|Où*] est l'arrivée ?", rappel="Je peux dire « ou bien » ? Alors j'écris « ou »."),
       relie("Je relie les mots de même sens.", ("épuisé", "très fatigué"), ("bondir", "sauter"), ("dérober", "voler"),
             ("joyeux", "content"), graine=5)),
    # 6e_conj_imperatif_conditionnel · 6e_gram_manipulations (phrase négative) · 6e_ecrit_codes (ponctuation)
    JF(3, 2, "le capitaine d'équipe",
       complete("Je donne un ordre : j'écris à l'impératif.", "_Attache_ ton casque ! (attacher, tu)",
                "_Buvons_ de l'eau ! (boire, nous)", "_Restez_ à droite ! (rester, vous)",
                rappel="À l'impératif : pas de sujet. Et pas de s à « tu » avec les verbes en -er."),
       complete("J'écris le contraire avec ne... pas.", "Il pleut. → Il _ne pleut pas_.",
                "Je suis fatigué. → Je _ne suis pas_ fatigué.", "Ils ont mangé. → Ils _n'ont pas mangé_."),
       choisis("J'entoure le bon signe.", "Où est l'arrivée [.|?*]", "Quel beau paysage [!*|?]",
               "Le peloton approche de la ville [.*|?]")),
    # 6e_comp_liens_logiques · 6e_voc_racines · 6e_conj_employer (repères de temps)
    JF(3, 3, "le logicien",
       choisis("J'entoure le mot qui convient.", "Il pleut, [donc*|mais] je mets ma veste.",
               "Je suis fatigué, [car|mais*] je continue.", "Il s'arrête [car*|mais] son pneu est crevé.",
               rappel="car : la cause. donc : la conséquence. mais : l'opposition."),
       relie("Je relie la racine à son sens.", ("bi- (bicyclette)", "deux"), ("télé- (téléphone)", "loin"),
             ("hydro- (hydravion)", "eau"), ("thermo- (thermomètre)", "chaleur"), graine=6),
       classe("Je range les mots du temps.", passé="hier, autrefois", présent="maintenant, aujourd'hui",
              futur="demain, bientôt")),
    # 6e_complexe_proposition · 6e_comp_documents · 6e_gram_manipulations
    JF(3, 4, "le lecteur d'affiches",
       entoure("J'entoure les deux verbes conjugués.", "Je *pédale* et tu *regardes* l'heure.",
               "Quand il *pleut*, la route *glisse*.", "Nora *sourit* car elle *gagne*."),
       lecture("Je lis l'affiche, puis j'entoure.",
               ["FÊTE DU VÉLO : samedi 20 juin, de 9 h à 17 h, au parc des Tilleuls. Casque obligatoire.",
                "Entrée gratuite pour les moins de 12 ans, 3 € pour les autres."],
               ("Qui paie 3 € ?", "Nina, 10 ans", "Paul, 14 ans*"),
               ("Que faut-il apporter ?", "un casque*", "un ballon", "un livre")),
       ordre("À midi, / les coureurs / mangent / au bord du lac.")),
    # 6e_comp_sens_global · 6e_ecrit_invention, 6e_ecrit_codes
    JF(3, 5, "le boss final",
       lecture("Je lis l'histoire, puis j'entoure.",
               ["Dernière étape. Samir est troisième. Devant lui, son ami Enzo tombe dans un virage. Samir pourrait passer "
                "et monter à la deuxième place.",
                "Il freine, pose son vélo et aide Enzo à se relever. Ce jour-là, Samir finit dixième, mais tout le public "
                "se lève pour l'applaudir."],
               ("Que fait Samir quand Enzo tombe ?", "il le dépasse", "il s'arrête*", "il rit"),
               ("À quelle place finit Samir ?", "deuxième", "troisième", "dixième*"),
               ("Pourquoi le public applaudit-il ?", "il a gagné", "il a aidé son ami*")),
       redige("J'écris une carte postale à un ami.", "Où je suis, ce que je fais, et je signe.",
              "Cher Enzo, je suis à la mer avec mes cousins. Le matin, je nage. Le soir, nous jouons aux cartes. "
              "À bientôt ! Samir")),
]


def page_maths(j):
    def f(corrige):
        S.CORRIGE = corrige   # pas N.CORRIGE : la 6e a son propre drapeau
        try:
            return S.page_niveau(j)
        finally:
            S.CORRIGE = False
    return f


def page_fr(j):
    def f(corrige):
        N.CORRIGE = corrige
        try:
            return F.page_francais(j, S.en_tete, S.bas_de_page)
        finally:
            N.CORRIGE = False
    return f


def _bande(d, y, h, texte, f, couleur):
    d.rectangle([N.MARGE + 20, y, N.W - N.MARGE - 20, y + h], fill=N.BLANC)
    d.text((N.W / 2, y + h / 2), texte, font=f, fill=couleur, anchor="mm")


def couverture():
    img = S.couverture()
    d = ImageDraw.Draw(img)
    F.etiquette(d)
    _bande(d, 2880, 130, "3 mondes · 15 niveaux · une feuille par jour", N.police("ariblk.ttf", 72), N.BLEU)
    return img


def diplome():
    img = S.diplome()
    d = ImageDraw.Draw(img)
    _bande(d, 610, 130, "Jeu terminé : 15 niveaux en maths, 15 en français !", N.police("ariblk.ttf", 64), N.NAVY)
    _bande(d, 2290, 110, "Nombres, fractions, verbes, accords, lecture :", N.police("ariblk.ttf", 72), N.VERT_FONCE)
    return img


# Les niveaux secrets ne sont pas dans ce cahier : la carte n'en parle pas.
S.SECRETS = {1: [], 2: [], 3: []}
S.SAIS_FAIRE = {
    1: [("🚲", "Je place les nombres sur une droite."), ("🍕", "Je colorie et je lis une fraction."),
        ("🔎", "Je trouve le verbe et son sujet."), ("✏️", "Je choisis a ou à, et ou est.")],
    2: [("🔢", "Je compare les nombres à virgule."), ("🎲", "Impossible, possible ou certain ?"),
        ("⏳", "Je conjugue au passé et au futur."), ("📖", "Je comprends une histoire.")],
    3: [("🎯", "Je compte mes chances."), ("🍕", "Je compare des fractions."),
        ("💬", "Je choisis car, donc ou mais."), ("💌", "J'écris une carte postale.")],
}


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    maths = S.JOURS
    assert [(m["sem"], m["jour"]) for m in maths] == [(j["sem"], j["jour"]) for j in FRANCAIS]
    if arg:
        i = int(arg.rstrip("c"))
        dossier = F.RACINE / "public" / "cahier-vacances" / "6e-maths" / "pages-mf"
        dossier.mkdir(parents=True, exist_ok=True)
        page_fr(FRANCAIS[i - 1])(arg.endswith("c")).resize((N.W // 3, N.H // 3)).save(dossier / f"essai-{arg}.png")
    else:
        F.assembler("6e-maths", "6e", [couverture(), S.regles()],
                    [(m["sem"], m["jour"], page_maths(m), page_fr(j)) for m, j in zip(maths, FRANCAIS)],
                    S.fin_de_monde, diplome())
