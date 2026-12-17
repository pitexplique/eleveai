# « Mon cahier de vacances de 4e, maths et français » : une feuille par jour, maths au recto
# (les 16 niveaux de cahier_4e_vacances.py), français au verso (ici).
# Exercices : cahier_francais.py et cahier_mf_outils.py. Notions : les microcompétences du coach de
# français de 4e (buildCollegeFrancaisSources.ts), citées au-dessus de chaque jour.
# 13-14 ans, élèves souvent fragiles : ton d'ado, phrases courtes, un seul geste par exercice.
# ⛔ Aucun artiste, jeu ni marque réels ; tous les textes sont écrits pour ce cahier. Surf : aucun accident.
#
# USAGE : python manim/cahier_mf_4e.py            → le cahier et le corrigé (PDF)
#         python manim/cahier_mf_4e.py k          → le remplissage de chaque page
#         python manim/cahier_mf_4e.py 7c x.png   → le niveau 7 corrigé (7 : la page de l'élève)

import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_4e_vacances as S  # noqa: E402
import cahier_francais as F  # noqa: E402
import cahier_noel_ulis as N  # noqa: E402
from cahier_francais import choisis, classe, complete, entoure, redige, relie  # noqa: E402
from cahier_mf_outils import JF, document, lecture, pilule  # noqa: E402

# Des lignes d'écriture de 9 mm (un ado écrit plus petit) : la lecture du boss respire mieux.
N.ACTIVITES["fr_redige"] = (F.act_redige, lambda a: 270 + 115 * a["lignes"])

FRANCAIS = [
    # ══ Monde 1 : Musique ══
    # 4e_phrc_simple_complexe · 4e_voc_orthographe (c'est / s'est) · 4e_voc_homonymie_polysemie
    JF(1, 1, "l'oreille fine",
       choisis("Phrase simple ou complexe ? J'entoure.", "Le public chante et la salle tremble. [simple|complexe*]",
               "Ma guitare sonne faux depuis hier. [simple*|complexe]", "Je monte le son quand tu arrives. [simple|complexe*]",
               rappel="Un seul verbe conjugué : phrase simple. Deux ou plus : phrase complexe."),
       choisis("c'est ou s'est ? J'entoure.", "[C'est*|S'est] mon morceau préféré.", "Le batteur [c'est|s'est*] trompé.",
               "Elle [c'est|s'est*] acheté un casque.", rappel="Je peux dire « cela est » ? Alors j'écris « c'est »."),
       choisis("Quel est le sens du mot ? J'entoure.", "La chanteuse tient la note. [un son*|un résultat]",
               "J'ai eu une bonne note en anglais. [un son|un résultat*]", "J'ai perdu la clé du studio. [un objet*|un signe]",
               rappel="Un même mot peut avoir plusieurs sens : c'est la polysémie.")),
    # 4e_phrc_juxta_coord_sub · 4e_orth_participe_etre_avoir · 4e_comp_apprecier (figures de style)
    JF(1, 2, "le roi du remix",
       relie("Quel lien entre les propositions ? Je relie.", ("Il chante, je danse.", "juxtaposition"),
             ("Il chante et je danse.", "coordination"), ("Il chante quand je danse.", "subordination"), graine=5),
       choisis("J'entoure la bonne écriture.", "Les chansons que j'ai [écouté|écoutées*].", "Nous avons [écouté*|écoutés] tes chansons.",
               "La guitare que tu as [réparé|réparée*].", "Mes billets, je les ai [perdu|perdus*].",
               rappel="Avec « avoir », j'accorde avec le COD, seulement s'il est placé avant."),
       choisis("Quelle figure de style ? J'entoure.", "Sa voix est un soleil. [comparaison|métaphore*]",
               "Il rugit comme un lion. [comparaison*|métaphore]", "J'ai attendu mille ans ! [métaphore|hyperbole*]",
               rappel="Comparaison : avec « comme ». Métaphore : une image directe. Hyperbole : une exagération.")),
    # 4e_lect_sources_croiser, 4e_cult_informer_deformer · 4e_conj_valeurs_conditionnel
    JF(1, 3, "l'œil du journaliste",
       document("Je compare les deux publications.", "CE MATIN, SUR MON ÉCRAN",
                ["A. « INCROYABLE ! Écoute de la musique en dormant et tu parleras anglais au réveil ! Partage vite ! »",
                 "Compte SuperAstuces.",
                 "B. « La salle de concert de Valbourg fermera six mois pour des travaux, annonce la mairie. »",
                 "Le Courrier de Valbourg, 12 mars, Aline Roche."],
                ("Quelle publication est la plus fiable ?", "A", "B*"),
                ("Elle est plus fiable, car elle donne :", "un ordre", "une date et un auteur*", "un rêve"),
                ("Quel mot cherche à te faire réagir vite ?", "musique", "concert", "INCROYABLE*"), emoji="📱"),
       choisis("Information sûre ou à vérifier ? J'entoure.", "Le groupe a joué samedi. [sûre*|à vérifier]",
               "Le chanteur aurait quitté le groupe. [sûre|à vérifier*]", "Le concert serait annulé. [sûre|à vérifier*]",
               rappel="Dans un article, le conditionnel dit : « ce n'est pas confirmé ».")),
    # 4e_comp_indices, 4e_comp_implicite, 4e_cult_dire_amour · 4e_ecrit_invention
    JF(1, 4, "la voix du récit",
       lecture("Je lis la nouvelle, puis j'entoure.",
               ["Derrière le rideau, Naïm compte les secondes. Il a écrit cette chanson pour Lou, mais il ne l'a dit à "
                "personne. Ses mains moites glissent sur les cordes.",
                "« À toi », souffle la prof de musique. Il avance. Au troisième rang, Lou range son téléphone.",
                "Il joue. Quand la dernière note s'éteint, personne ne bouge. Puis Lou se lève et applaudit. Toute la "
                "salle la suit."],
               ("Que ressent Naïm derrière le rideau ?", "de la colère", "du trac*", "de l'ennui"),
               ("Quel est son secret ?", "il aime Lou*", "il chante faux", "il va déménager"),
               ("Pourquoi « personne ne bouge » ?", "les gens dorment", "les gens sont émus*"), taille=60),
       redige("Je raconte un jour où j'ai eu le trac.", "Le lieu, ce que je sens dans mon corps, la fin.",
              "J'attends mon tour au bord du terrain. Mon ventre se serre, mes jambes sont en coton. L'arbitre siffle. "
              "Je touche le ballon, et ma peur s'envole.")),
    # ══ Monde 2 : Jeux vidéo ══
    # 4e_gram_fonctions (COI) · 4e_conj_composer (passé simple) · 4e_voc_denotation_connotation
    JF(2, 1, "le conteur épique",
       entoure("J'entoure le COI.", "Le mage parle *à son dragon* en secret.", "Tu te souviens *du code* aujourd'hui ?",
               "Zoé prête *à sa cousine* une manette.",
               rappel="Je pose la question avec « à » ou « de » : parler à qui ? se souvenir de quoi ?"),
       complete("J'écris le verbe au passé simple.", "Le héros _ouvrit_ la porte. (ouvrir)", "Deux gardes _arrivèrent_. (arriver)",
                "Elle _prit_ son épée. (prendre)", "Ils _furent_ surpris. (être)",
                rappel="il, elle : -a, -it, -ut. ils, elles : -èrent, -irent, -urent."),
       classe("Le mot valorise ou rabaisse ? Je range.", mélioratif="virtuose, élégant", péjoratif="ringard, bicoque")),
    # 4e_phrc_pronom_relatif · 4e_conj_conditionnel · 4e_voc_racines
    JF(2, 2, "le maître des si",
       choisis("J'entoure le bon pronom relatif.", "Le jeu [que|dont*] tu parles est gratuit.", "Voici la grotte [où*|qui] le boss se cache.",
               "Le niveau [que*|dont] je préfère est le 9.", "C'est une énigme [qui*|que] résiste.",
               rappel="Rêver de, avoir besoin de… : « dont ». Un lieu, un moment : « où »."),
       complete("J'écris au conditionnel présent.", "Si j'avais la clé, j'_entrerais_. (entrer)",
                "Si tu venais, nous _irions_ plus vite. (aller)", "S'ils osaient, ils _prendraient_ le pont. (prendre)",
                rappel="Radical du futur + -ais, -ais, -ait, -ions, -iez, -aient."),
       relie("Je relie la racine à son sens.", ("chrono- (chronomètre)", "temps"), ("poly- (polygone)", "plusieurs"),
             ("auto- (autonome)", "soi-même"), ("-phobe (arachnophobe)", "qui a peur"), graine=3)),
    # 4e_orth_passif · 4e_voc_orthographe (quelle / qu'elle) · 4e_voc_derivation_categorie
    JF(2, 3, "le cerveau du clan",
       complete("Je mets la phrase à la voix passive.", "Le pirate garde le coffre.", "~→ Le coffre _est gardé_ par le pirate.",
                "Mila prépare les potions.", "~→ Les potions _sont préparées_ par Mila.", "Un virus détruira la base.",
                "~→ La base _sera détruite_ par un virus.",
                rappel="« être » au même temps que le verbe de départ + participe passé accordé."),
       choisis("quelle ou qu'elle ? J'entoure.", "[Quelle*|Qu'elle] belle partie !", "Je crois [quelle|qu'elle*] a un plan.",
               "Il faut [quelle|qu'elle*] fonce.", rappel="Je peux dire « qu'il » ? Alors j'écris « qu'elle »."),
       complete("Je transforme l'adjectif en nom.", "courageux → le _courage_", "loyal → la _loyauté_",
                "patient → la _patience_")),
    # 4e_comp_implicite, 4e_culture_genres, 4e_cult_fiction_reel · 4e_ecrit_invention
    JF(2, 4, "l'auteur de minuit",
       lecture("Je lis la nouvelle, puis j'entoure.",
               ["Il était minuit passé quand Adèle termina le dernier niveau. L'écran afficha : « Bien joué, Adèle. » Elle "
                "fronça les sourcils. Elle n'avait jamais donné son prénom.",
                "Une nouvelle ligne apparut : « Jolie, ta lampe bleue. » Adèle regarda la lampe de son bureau, puis arracha "
                "la prise de la console et celle de l'écran.",
                "L'écran resta allumé. « Retourne-toi », disait-il."],
               ("Quel fait est impossible à expliquer ?", "il est minuit", "l'écran reste allumé*"),
               ("Que ressent Adèle à la fin ?", "de la peur*", "de la fierté", "de l'ennui"),
               ("Quel est le genre de ce texte ?", "un article", "une fable", "un récit fantastique*"), taille=60),
       redige("J'écris la suite, au passé simple.", "Je commence par « Adèle ». Je garde une part de mystère.",
              "Adèle se retourna lentement. Rien. Soudain, la lampe s'éteignit. Dans le noir, l'écran brilla plus fort. "
              "Un seul mot clignota : « Raté. »")),
    # ══ Monde 3 : Basket ══
    # 4e_phrc_subordonnees · 4e_conj_subjonctif · 4e_voc_intensite_generalite (les sentiments)
    JF(3, 1, "le mental d'acier",
       choisis("Relative ou conjonctive ? J'entoure.", "Le joueur qui dribble est rapide. [relative*|conjonctive]",
               "Je pense que tu vas marquer. [relative|conjonctive*]", "J'ai raté la passe que tu as faite. [relative*|conjonctive]",
               rappel="Relative : elle complète un nom. Conjonctive : elle complète un verbe."),
       complete("J'écris le verbe au subjonctif présent.", "Il faut que tu _sois_ à l'heure. (être)",
                "Je veux que vous _fassiez_ une passe. (faire)", "Il faut qu'elle _prenne_ le ballon. (prendre)",
                rappel="Exemple : il faut que je vienne, que tu viennes, que nous venions."),
       choisis("J'entoure le sentiment le plus fort.", "Plus fort que « content » : [satisfait|euphorique*].",
               "Plus fort que « fâché » : [furieux*|contrarié].", "Plus fort que « la peur » : [l'inquiétude|la terreur*].")),
    # 4e_discours_rapportees · 4e_discours_registres · 4e_voc_orthographe (peut / peu)
    JF(3, 2, "le porte-parole",
       complete("Je rapporte les paroles : discours indirect.", "Le coach dit : « Je suis fier. »", "~→ Le coach dit qu'_il est_ fier.",
                "Nina demande à Tom : « Tu joues ? »", "~→ Nina demande à Tom s'_il joue_.", "Tom a promis : « Je viendrai. »",
                "~→ Tom a promis qu'_il viendrait_.",
                rappel="Le pronom change. Après un verbe au passé, le futur devient conditionnel."),
       choisis("Quel registre ? J'entoure.", "Il bosse son tir. [familier*|soutenu]", "Nul ne saurait l'arrêter. [familier|soutenu*]",
               "Ce match, c'était ouf ! [familier*|soutenu]"),
       choisis("peut ou peu ? J'entoure.", "Elle [peut*|peu] encore gagner.", "Il reste [peut|peu*] de temps.",
               "On [peut*|peu] changer de joueur.", rappel="Je peux dire « pouvait » ? Alors j'écris « peut ».")),
    # 4e_culture_genres (théâtre), 4e_comp_implicite · 4e_orth_sujet_verbe_complexe
    JF(3, 3, "le metteur en scène",
       lecture("Je lis la scène de théâtre, puis j'entoure.",
               ["Un vestiaire. MILO fouille dans son sac. INÈS entre, un maillot à la main.",
                "INÈS. – C'est ça que tu cherches ?", "MILO (gêné). – Oui… Où était-il ?",
                "INÈS. – Dans la poubelle. Comme avant chaque match.", "MILO (à part). – Elle a compris.",
                "INÈS. – Tu sais, moi aussi, j'ai peur de rater."],
               ("Pourquoi Milo a-t-il jeté son maillot ?", "il est déchiré", "il a peur de jouer*"),
               ("À quoi sert l'indication « (gêné) » ?", "à guider l'acteur*", "à nommer le décor"),
               ("Qui doit entendre « Elle a compris » ?", "Inès", "le public*", "l'arbitre")),
       choisis("J'entoure le verbe bien accordé.", "Toute l'équipe [crie*|crient].", "Les passes d'Inès [surprend|surprennent*].",
               "Milo et toi [jouez*|jouent] bien.", rappel="Je cherche le sujet : qui est-ce qui… ?")),
    # 4e_lect_documents_types, 4e_discours_argumentatif · 4e_ecrit_reflexion
    JF(3, 4, "l'avocat du jeu",
       lecture("Je lis l'article, puis j'entoure.",
               ["PERSONNE NE RESTE SUR LE BANC",
                "Au club de basket de Montreval, la règle a changé : débutant ou non, chacun joue au moins dix minutes "
                "par match.",
                "« Nous avons perdu quatre matchs, reconnaît l'entraîneuse, Maud Sérin. Mais plus aucun jeune ne quitte le "
                "club. »",
                "Tous ne sont pas convaincus. « On s'entraîne pour gagner », regrette Yanis, 14 ans."],
               ("Quel est l'effet positif de la règle ?", "plus de victoires", "plus aucun départ*"),
               ("Que pense Yanis de cette règle ?", "il est contre*", "il est pour", "il hésite"),
               ("Que fait cet article ?", "il vend un ballon", "il donne deux avis*"), taille=60),
       redige("Es-tu pour ou contre cette règle ? Je réponds.", "Mon avis, un argument avec « car », un exemple.",
              "Je suis pour cette règle, car on progresse seulement en jouant. Ainsi, mon ami Hugo marquait peu. "
              "Depuis qu'il joue chaque semaine, il ose enfin tirer.")),
    # ══ Monde 4 : Surf à La Réunion ══
    # 4e_conj_valeurs_aspect · 4e_comp_indices (la comparaison) · 4e_orth_participe_appose
    JF(4, 1, "le peintre des vagues",
       choisis("Décor ou action ? J'entoure.", "Le soleil brillait sur la plage. [décor*|action]",
               "Soudain, une vague se dressa. [décor|action*]", "Le vent soufflait depuis l'aube. [décor*|action]",
               rappel="Imparfait : le décor, ce qui dure. Passé simple : l'action qui fait avancer le récit."),
       entoure("J'entoure l'outil de comparaison.", "La vague est haute *comme* une maison.", "Le lagon est *pareil à* un miroir.",
               "L'écume *ressemble à* de la neige.", rappel="C'est le mot, ou le groupe, qui relie les deux choses comparées."),
       choisis("J'entoure la bonne écriture.", "[Fatigué|Fatiguée*], Léna rentre.", "[Posé|Posées*] sur le sable, les planches sèchent.",
               "[Assis*|Assise] face à l'océan, Tom rêve.", rappel="Le participe s'accorde avec le nom qu'il décrit.")),
    # 4e_phrc_fonction_subordonnee · 4e_conj_pronominaux · 4e_voc_orthographe (quand / quant)
    JF(4, 2, "l'artisan des phrases",
       choisis("Cause, but ou temps ? J'entoure.", "Il rentre parce qu'il a froid. [cause*|but|temps]",
               "Elle insiste pour que tu viennes. [cause|but*|temps]", "Je sors dès que la pluie cesse. [cause|but|temps*]",
               rappel="Cause : pourquoi ? But : dans quel but ? Temps : quand ?"),
       choisis("J'entoure la bonne écriture.", "Léna s'est [relevé|relevée*].", "Les filles se sont [baigné|baignées*].",
               "Ils se sont [téléphoné*|téléphonés].", rappel="« se » est COD : j'accorde avec lui. « se » est COI (à quelqu'un) : je n'accorde pas."),
       choisis("quand ou quant ? J'entoure.", "[Quand*|Quant] la mer monte, j'attends.", "[Quand|Quant*] à moi, je rentre.",
               "Dis-moi [quand*|quant] tu pars.", rappel="Quant : seulement dans « quant à », « quant au », « quant aux ».")),
    # 4e_lect_documents_types, 4e_voc_contexte · 4e_conj_irreguliers
    JF(4, 3, "le lecteur de houle",
       document("Je lis le bulletin, puis j'entoure.", "LE SPOT, SAMEDI",
                ["7 h : vagues de 0,5 m, vent faible. Idéal pour débuter.", "11 h : vagues de 1,5 m. Réservé aux surfeurs confirmés.",
                 "15 h : vagues de 2,5 m, vent fort. Drapeau rouge : baignade et surf interdits.",
                 "École de surf : 25 € le cours, planche comprise."],
                ("Nino n'a jamais surfé. À quelle heure vient-il ?", "à 7 h*", "à 11 h", "à 15 h"),
                ("Que doit-il prévoir pour le cours ?", "une planche", "25 €*"),
                ("Ici, « confirmés » veut dire :", "inscrits", "expérimentés*", "fatigués"), emoji="🌊", picto="🧭"),
       complete("J'écris le verbe au présent.", "Vous _dites_ toujours oui. (dire)", "Elles _viennent_ du port. (venir)",
                "Ils _croient_ au beau temps. (croire)", "Tu _dois_ attendre. (devoir)")),
    # 4e_comp_sens_global, 4e_culture_genres (la lettre) · 4e_ecrit_invention
    JF(4, 4, "la plume du large",
       lecture("Je lis la lettre, puis j'entoure.",
               ["Saint-Leu, le 14 juillet",
                "Chère Mamie, tu m'avais dit : « Là-bas, tu ne voudras plus dormir. » Tu avais raison ! Je me lève avant "
                "le soleil.",
                "Hier, j'ai enfin tenu debout sur ma planche. Trois secondes ! J'ai crié de joie. Ne dis rien à Papa : "
                "c'est une surprise.",
                "Je t'embrasse fort, Jade"],
               ("Que ressent Jade ?", "des regrets", "de la fierté*", "de la jalousie"),
               ("Quel secret Mamie doit-elle garder ?", "elle dort mal", "elle tient sur sa planche*"),
               ("À qui s'adresse « Tu avais raison ! » ?", "à Papa", "à Jade", "à Mamie*"), taille=60),
       redige("J'écris une lettre à quelqu'un qui me manque.", "Le lieu et la date, un bonjour, une nouvelle, un au revoir.",
              "Annecy, le 3 août. Cher Sami, depuis ton départ, le quartier est trop calme. Hier, j'ai battu ton record "
              "de paniers. Reviens vite prendre ta revanche ! À bientôt, Élise")),
]


def _page(dessine):
    """La 4e suit N.CORRIGE (et S6.CORRIGE) : S.corrige_allume règle les deux."""
    def f(corrige):
        S.corrige_allume(corrige)
        try:
            return dessine()
        finally:
            S.corrige_allume(False)
    return f


def page_maths(j):
    return _page(lambda: S.page_niveau(j))


def page_fr(j):
    def dessine():
        ovale, N.entoure_rouge = N.entoure_rouge, pilule   # l'ovale coupait la première et la dernière lettre
        try:
            return F.page_francais(j, S.en_tete, S.bas_de_page)
        finally:
            N.entoure_rouge = ovale
    return _page(dessine)


def _bande(d, y, h, texte, f, couleur):
    d.rectangle([175, y, N.W - 175, y + h], fill=N.BLANC)   # entre les cadres, plus large que l'ancien texte
    d.text((N.W / 2, y + h / 2), texte, font=f, fill=couleur, anchor="mm")


def couverture():
    img = S.couverture()
    d = ImageDraw.Draw(img)
    F.etiquette(d)
    _bande(d, 2880, 130, "4 mondes · 16 niveaux · une feuille par jour", N.police("ariblk.ttf", 70), N.BLEU)
    return img


def carte_des_niveaux():
    """La carte du cahier de maths ; le succès de français, en violet, sous celui de maths."""
    img = S.carte_des_niveaux()
    d, f = ImageDraw.Draw(img), N.police("arialbd.ttf", 40)
    for i, (m, j) in enumerate(zip(S.JOURS, FRANCAIS)):
        assert len(S.couper(d, m["succes"], f, 420)) == 1 and d.textlength(j["succes"], font=f) < 500, j["succes"]
        N.texte_centre(d, j["succes"], N.MARGE + 262 + i % S.NPM * 525, 760 + i // S.NPM * 620 + 494, f, F.VIOLET)
    return img


def diplome():
    img = S.diplome()
    d = ImageDraw.Draw(img)
    _bande(d, 610, 130, "Jeu terminé : 16 niveaux en maths, 16 en français.", N.police("ariblk.ttf", 66), N.NAVY)
    _bande(d, 2290, 110, "équations, Pythagore, propositions, conditionnel…", N.police("ariblk.ttf", 64), N.VERT_FONCE)
    return img


S.SAIS_FAIRE = {
    1: [("⚡", "Calculer une puissance."), ("🧩", "Résoudre une équation."),
        ("🎤", "Accorder un participe passé."), ("📱", "Vérifier une information.")],
    2: [("❤️", "Calculer avec les relatifs."), ("🧮", "Développer une expression."),
        ("⏳", "Passé simple et conditionnel."), ("👻", "Comprendre un récit fantastique.")],
    3: [("🏀", "Moyenne, médiane, étendue."), ("📐", "Pythagore et le cosinus."),
        ("💬", "Rapporter des paroles."), ("⚖️", "Défendre mon avis.")],
    4: [("🔍", "Utiliser Thalès."), ("📦", "Calculer un volume."),
        ("🌊", "Reconnaître une comparaison."), ("💌", "Écrire une lettre.")],
}


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    assert [(m["sem"], m["jour"]) for m in S.JOURS] == [(j["sem"], j["jour"]) for j in FRANCAIS]
    if arg == "k":
        for j in FRANCAIS:
            hs = [round(N.ACTIVITES[a["type"]][1](a)) for a in j["activites"]]
            k = (N.H - 470 - 640 - 45 * (len(hs) - 1)) / sum(hs)
            print(j["sem"], j["jour"], hs, f"{k:.2f}", "<<<" if not .93 <= k <= 1.35 else "")
    elif arg:
        img = page_fr(FRANCAIS[int(arg.rstrip("c")) - 1])(arg.endswith("c"))
        img.resize((N.W // 2, N.H // 2), Image.LANCZOS).save(sys.argv[2])
    else:
        F.assembler("4e", "4e", [couverture(), carte_des_niveaux()],
                    [(m["sem"], m["jour"], page_maths(m), page_fr(j)) for m, j in zip(S.JOURS, FRANCAIS)],
                    S.fin_de_monde, diplome(), grand=True)
