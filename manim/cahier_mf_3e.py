# « Mon cahier de vacances de 3e, maths et français » : MISSION BREVET, une feuille par jour,
# maths au recto (les 16 jours de cahier_3e_vacances.py, inchangés), français au verso (ici).
# Exercices : cahier_francais.py + l'affiche encadrée de cahier_mf_outils.py. Notions : les
# microcompétences du coach de français de 3e (shared/buildCollegeFrancaisSources.ts) et les gestes
# de l'épreuve de français du brevet. Le 4e jour de chaque mission : une lecture, une écriture.
# ⛔ Surf : ni requin ni accident. Musique, jeux vidéo : aucun nom réel. Textes écrits pour ce cahier.
#
# CE QUE CE FICHIER AJOUTE AU SOCLE : `reecris`, la réécriture du brevet (le texte de départ
# encadré, puis le texte transformé où seuls les mots qui changent sont à écrire).
#
# USAGE : python manim/cahier_mf_3e.py [numéro du jour, 1 à 16 | 7c | k]

import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_3e_vacances as S  # noqa: E402
import cahier_cp_vacances as CP  # noqa: E402
import cahier_francais as F  # noqa: E402
import cahier_mf_outils as O  # noqa: E402
import cahier_noel_ulis as N  # noqa: E402
from cahier_francais import X0, X1, choisis, complete, entoure, redige, relie  # noqa: E402
from cahier_mf_outils import document, lecture  # noqa: E402
from cahier_noel_ulis import BLANC, GRIS_LIGNE, H, MARGE, NAVY, ORANGE, VERT_FONCE, W, police, texte_centre  # noqa: E402


# ── LA RÉÉCRITURE ─────────────────────────────────────────────────────────────
P_SOURCE = 92


def act_reecris(img, d, y0, a):
    haut, bas = N.carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🔁")
    f, lg = F.fonte(66), X1 - X0 - 100
    ht = len(F.lignes_de(a["source"], f, lg)) * P_SOURCE + 40
    d.rounded_rectangle([X0, haut, X1, haut + ht], radius=36, fill=BLANC, outline=GRIS_LIGNE, width=5)
    F.ecrire(d, a["source"], X0 + 50, haut + 20, f, lg, P_SOURCE)
    n = len(F.lignes_de(a["cible"], F.fonte(), X1 - X0 - 20))
    y = haut + ht + 15
    F.ecrire(d, a["cible"], X0 + 10, y, F.fonte(), X1 - X0 - 20, min(155, (bas - y) / n))


def _h_reecris(a):
    return (215 + 55 + P_SOURCE * len(F.lignes_de(a["source"], F.fonte(66), X1 - X0 - 100))
            + F.LIGNE * len(F.lignes_de(a["cible"], F.fonte(), X1 - X0 - 20)))


N.ACTIVITES["fr_reecris"] = (act_reecris, _h_reecris)


def reecris(consigne, source, cible):
    return {"type": "fr_reecris", "consigne": consigne, "source": source, "cible": cible}


def JF(mission, jour, objectif, *acts):
    return {"sem": mission, "jour": jour, "objectif": objectif, "activites": list(acts)}


FRANCAIS = [
    # ══ Mission 1 : surf à La Réunion ══
    # 3e_gram_constituants (natures) · 3e_orth_homophones · 3e_voc_contexte
    JF(1, 1, "Avant de ramer, on observe. Les mots aussi.",
       choisis("J'entoure la nature du mot.", "Elle rame vite. vite : [adjectif|adverbe*]",
               "La vague est rapide. rapide : [adjectif*|adverbe]", "Je la vois venir. la : [déterminant|pronom*]",
               "On attend sous l'arbre. sous : [préposition*|adverbe]"),
       choisis("quand, quant ou qu'en ? J'entoure.", "[Quand*|Quant|Qu'en] la série arrive, je rame.",
               "[Quand|Quant*|Qu'en] à Malo, il attend.", "On ne progresse [quand|quant|qu'en*] essayant.",
               rappel="quand = lorsque. quant à = en ce qui concerne. qu'en = que + en."),
       choisis("Je devine le sens du mot grâce à la phrase.",
               "La houle forcit, les débutants sortent. forcir : [grossir*|se calmer]",
               "Après vingt ans de surf, Ève est chevronnée. chevronnée : [débutante|expérimentée*]")),
    # 3e_gram_fonctions · 3e_orth_accord_distance · 3e_gram_accords (réécriture : la personne)
    JF(1, 2, "Chaque mot a son poste. Trouve-le.",
       choisis("J'entoure la fonction du groupe.", "Le juge donne le signal. le signal : [COD*|COI]",
               "Léna parle à son coach. à son coach : [COD|COI*]", "L'eau paraît claire. claire : [COD|attribut*]"),
       choisis("J'accorde le verbe avec son sujet.", "Les vagues du large [arrive|arrivent*] par séries.",
               "La planche de mes cousins [flotte*|flottent].", "Je les [regarde*|regardes] partir.",
               rappel="Je cherche le mot qui commande le verbe, même s'il est loin."),
       reecris("Réécriture : « je » devient « nous ».", "Je pose ma planche et je regarde la mer. Je suis prêt.",
               "Nous _posons_ notre planche et nous _regardons_ la mer. Nous _sommes prêts_.")),
    # 3e_conj_composer (conditionnel) · figures de style (3e_cult_visions_poetiques) · 3e_gram_accords (participe)
    JF(1, 3, "Si la mer parlait, elle dirait quoi ?",
       complete("J'écris au conditionnel présent.", "Si j'avais une planche, je _surferais_. (surfer)",
                "Si tu voulais, tu _pourrais_ essayer. (pouvoir)", "Si on partait tôt, on _serait_ seuls. (être)",
                rappel="Le radical du futur + les terminaisons de l'imparfait."),
       choisis("J'entoure la figure de style.", "La mer est un miroir. [comparaison|métaphore*]",
               "Il glisse comme une plume. [comparaison*|métaphore]", "J'attends depuis mille ans ! [hyperbole*|métaphore]",
               rappel="Comparaison : un mot-outil. Métaphore : sans mot-outil. Hyperbole : j'exagère."),
       choisis("J'accorde le participe passé.", "Léna a [loué*|louée] une planche.",
               "La planche que Léna a [loué|louée*] est bleue.", "Les vagues sont [passé|passées*].",
               rappel="Avec avoir : accord avec le COD, seulement s'il est placé avant.")),
    # 3e_comp_implicite, 3e_cult_se_raconter · 3e_ecrit_invention
    JF(1, 4, "Dernière session : lire un souvenir, puis écrire le tien.",
       lecture("Je lis ce récit, puis j'entoure.",
               ["J'avais douze ans et je me méfiais des vagues. Ce matin-là, ma grand-mère m'a tendu sa vieille planche : "
                "« Elle m'a appris la patience. À ton tour. » J'ai raté vingt vagues. La suivante m'a porté jusqu'au sable.",
                "Aujourd'hui encore, quand tout va trop vite, je repense à cette planche et je respire."],
               ("Quel est le genre de ce texte ?", "un récit de soi*", "un article", "une publicité"),
               ("Quand le narrateur raconte-t-il cela ?", "le jour même", "des années après*"),
               ("Que lui apporte ce souvenir ?", "du calme*", "de la colère", "des regrets"), taille=62),
       redige("Je raconte un moment qui m'a changé.", "Au passé, avec « je » : le lieu, l'action, ce que j'ai ressenti.",
              "Le jour du spectacle, mes jambes tremblaient. Je suis entré sur scène et j'ai dit ma première phrase. La "
              "salle a ri. Depuis, j'ose parler en public.", lignes=5)),
    # ══ Mission 2 : basket ══
    # 3e_voc_nominalisation, 3e_lect_titraille · 3e_lect_fiabilite_numerique (fait / opinion) · 3e_phrc_analyse_complete
    JF(2, 1, "Les faits d'abord. Les avis après.",
       complete("Je transforme la phrase en titre de journal.", "Le gymnase ouvre. → _Ouverture_ du gymnase",
                "Le public arrive. → _Arrivée_ du public", "La finale est annulée. → _Annulation_ de la finale",
                rappel="J'utilise le nom de la même famille que le verbe."),
       choisis("Fait ou opinion ? J'entoure.", "Le match a duré 40 minutes. [fait*|opinion]",
               "Ce maillot est affreux. [fait|opinion*]", "Inès a marqué 12 points. [fait*|opinion]",
               rappel="Un fait se vérifie. Une opinion se discute."),
       entoure("J'entoure la proposition relative.", "La joueuse \u00a0*qui dribble*\u00a0 s'appelle Awa.",
               "Le ballon \u00a0*que tu tiens*\u00a0 est dégonflé.", "La salle \u00a0*où je m'entraîne*\u00a0 est petite.",
               rappel="Elle complète un nom. Elle commence par un pronom relatif.")),
    # 3e_discours_rapportees, 3e_conj_concordance · 3e_phrc_circonstancielles_logique · 3e_conj_composer (subjonctif)
    JF(2, 2, "Temps mort. Qui a dit quoi, et pourquoi ?",
       complete("Je rapporte les paroles au discours indirect.", "Awa a dit : « Je suis prête. »",
                "~Awa a dit qu'elle _était_ prête.", "Sami a promis : « Je viendrai. »", "~Sami a promis qu'il _viendrait_.",
                rappel="Après un verbe au passé : présent → imparfait, futur → conditionnel."),
       choisis("Quel lien logique ? J'entoure.", "Il rejoue parce qu'il est guéri. [cause*|but]",
               "Elle crie pour qu'on l'entende. [cause|but*]",
               "Bien qu'il soit petit, il domine. [cause|opposition*]"),
       complete("J'écris au subjonctif présent.", "Il faut que tu _sois_ à l'heure. (être)",
                "Je veux que vous _fassiez_ la passe. (faire)", "Il faut qu'elle _ait_ son maillot. (avoir)")),
    # 3e_lect_titraille, 3e_comp_implicite, 3e_discours_rapportees · 3e_orth_passif_agent
    JF(2, 3, "À la une : un match, et un vrai problème.",
       document("Je lis l'article, puis j'entoure.", "LE BASKET FAUTEUIL FAIT SALLE COMBLE",
                ["Samedi, 800 personnes se sont serrées dans le gymnase pour la demi-finale. Menée de dix points à la pause, "
                 "l'équipe locale a renversé le match : 61 à 58.",
                 "« On me demande souvent si jouer en fauteuil est difficile, sourit Karim, le capitaine. Le plus dur, c'est "
                 "de trouver une salle sans escaliers ! »"],
                ("« faire salle comble » veut dire :", "jouer sans public", "remplir la salle*"),
                ("Quel problème Karim dénonce-t-il ?", "le manque d'accès*", "le bruit", "l'arbitre"),
                ("Les paroles de Karim sont rapportées :", "directement*", "indirectement"), emoji="🏀"),
       complete("Je passe à la voix passive.", "L'arbitre siffle la faute.", "~La faute _est sifflée_ par l'arbitre.",
                "Le public a acclamé les joueurs.", "~Les joueurs _ont été acclamés_ par le public.",
                rappel="Être (au temps du verbe de départ) + participe passé accordé avec le sujet.")),
    # 3e_lect_these_arguments, 3e_cult_denoncer, 3e_lect_procedes_argumentatifs · 3e_ecrit_reflexion
    JF(2, 4, "Fin de saison : défendre une idée, ça s'apprend.",
       lecture("Je lis ce texte engagé, puis j'entoure.",
               ["Dans notre cour, le terrain appartient toujours aux mêmes. Les autres regardent, assis contre le mur. Ce n'est "
                "pas l'envie qui leur manque, c'est la place.",
                "Au collège voisin, deux midis par semaine sont réservés aux équipes mixtes et aux débutants. Résultat : le "
                "terrain est plein. Partageons la cour !"],
               ("Quelle est la thèse ?", "le sport fatigue", "le terrain est à tous*"),
               ("À quoi sert le collège voisin ?", "d'exemple*", "de thèse", "de décor"),
               ("Pourquoi écrire « Partageons » ?", "pour raconter", "pour faire agir*"), taille=62),
       redige("Du sport chaque jour au collège : pour ou contre ?", "Mon avis, un argument avec « car », un exemple.",
              "Je suis pour, car bouger aide à se concentrer. Après une partie de basket, je suis plus calme "
              "en classe, par exemple. Une demi-heure par jour suffirait.", lignes=5)),
    # ══ Mission 3 : musique ══
    # 3e_conj_employer (valeurs du présent, imparfait / passé simple) · 3e_voc_connecteurs
    JF(3, 1, "Festival : ici, tout est une question de tempo.",
       choisis("Quelle est la valeur du présent ? J'entoure.", "Chut, elle chante ! [moment présent*|habitude]",
               "Chaque soir, il répète. [habitude*|vérité générale]",
               "Le son voyage dans l'air. [moment présent|vérité générale*]"),
       choisis("Imparfait ou passé simple ? J'entoure.", "La foule [chantait*|chanta] depuis une heure.",
               "Soudain, le micro [grésillait|grésilla*].", "Chaque été, nous [campions*|campâmes] ici.",
               rappel="Imparfait : durée, habitude. Passé simple : action soudaine."),
       choisis("J'entoure le connecteur qui convient.", "La scène est prête ; [pourtant*|donc], il pleut.",
               "Il pleut ; [pourtant|donc*], on s'abrite.", "Plus de son ; [en effet*|pourtant], un câble a lâché.",
               rappel="pourtant : opposition. donc : conséquence. en effet : explication.")),
    # 3e_cult_visions_poetiques, 3e_voc_sens_figure · 3e_voc_formation · 3e_conj_participe_gerondif
    JF(3, 2, "Un poème, c'est de la musique sans ampli.",
       lecture("Je lis ce poème, puis j'entoure.",
               ["La ville dort sous un manteau de pluie,", "Un saxophone éclaire le trottoir.",
                "Une chanson se lève dans la nuit,", "Et le silence a cessé d'être noir."],
               ("« La ville dort » : quelle figure de style ?", "une personnification*", "une comparaison"),
               ("Les rimes sont :", "suivies (AABB)", "croisées (ABAB)*"),
               ("Que fait la musique dans ce poème ?", "elle fait peur", "elle redonne vie*")),
       complete("Je forme l'adverbe en -ment.", "doux → _doucement_", "patient → _patiemment_", "bruyant → _bruyamment_", "évident → _évidemment_",
                rappel="-ent donne -emment. -ant donne -amment.")),
    # 3e_conj_systeme_temps_texte (réécriture : le temps) · 3e_phrc_analyse_complete (nature des subordonnées) · 3e_voc_sens_figure
    JF(3, 3, "Même morceau, autre version : on réécrit.",
       reecris("Réécriture : je passe à l'imparfait.", "Le chanteur entre. Les musiciens le suivent. Il prend le micro et sourit.",
               "Chaque soir, le chanteur _entrait_. Les musiciens le _suivaient_. Il _prenait_ le micro et _souriait_."),
       choisis("Quelle subordonnée ? J'entoure.", "J'aime l'air que tu joues. [relative*|complétive]",
               "Je crois que tu joues bien. [relative|complétive*]", "L'ami qui chante est là. [relative*|complétive]",
               rappel="La relative complète un nom. La complétive complète un verbe."),
       relie("Je relie l'expression à son sens.", ("connaître la musique", "avoir l'habitude"),
             ("accorder ses violons", "se mettre d'accord"), ("mettre un bémol", "nuancer son avis"), graine=2)),
    # 3e_lect_image_argument, 3e_lect_procedes_argumentatifs, 3e_voc_sens_figure · 3e_ecrit_reflexion
    JF(3, 4, "Une affiche veut te convaincre. Et toi ?",
       document("Je lis l'affiche, puis j'entoure.", "BAISSE LE SON, GARDE TES OREILLES",
                ["Ton casque hurle ? Tes oreilles trinquent.", "Trois gestes : volume à la moitié,",
                 "une pause chaque heure, des bouchons en concert.", "Semaine du son, infirmerie du collège"],
                ("Quel est le but de l'affiche ?", "vendre un casque", "faire changer une habitude*"),
                ("« Tes oreilles trinquent » veut dire :", "elles souffrent*", "elles font la fête"),
                ("« Baisse » : quel est le mode ?", "l'indicatif", "l'impératif*", "le subjonctif"), emoji="🎧", centre=True),
       redige("La musique aide-t-elle à grandir ?", "Mon avis, deux raisons (d'abord, ensuite), un exemple.",
              "Je pense que oui. D'abord, elle console. Ensuite, elle rapproche : dans la chorale du collège, j'ai rencontré "
              "mes meilleurs amis. Chanter à plusieurs, c'est apprendre à écouter.", lignes=5)),
    # ══ Mission 4 : jeux vidéo ══
    # 3e_phrc_condition_hypothese · point de vue narratif (3e_comp_indices) · 3e_orth_homophones
    JF(4, 1, "Nouvelle partie. Qui tient la caméra ?",
       complete("J'écris au conditionnel passé.", "Si j'avais su, j'_aurais sauté_. (sauter)",
                "Si tu avais visé, tu _aurais gagné_. (gagner)",
                rappel="L'auxiliaire au conditionnel présent + le participe passé."),
       choisis("Quel est le point de vue ? J'entoure.",
               "J'entends un pas. Mon cœur cogne. [interne*|externe|omniscient]",
               "Un homme entre, pose une boîte, repart. [interne|externe*|omniscient]",
               "Elle rit : elle ignore que le piège l'attend. [interne|externe|omniscient*]",
               rappel="Interne : un personnage. Externe : une caméra. Omniscient : il sait tout."),
       choisis("quelle ou qu'elle ? J'entoure.", "[Quelle*|Qu'elle] aventure !", "Je crois [quelle|qu'elle*] a gagné.",
               "Il faut [quelle|qu'elle*] saute !", rappel="Je peux dire « qu'il » ? Alors j'écris « qu'elle ».")),
    # 3e_gram_accords (réécriture : le genre et le nombre) · 3e_discours_ironie · 3e_voc_histoire_mots (racines)
    JF(4, 2, "On change de personnage : tout s'accorde.",
       reecris("Réécriture : « le héros » devient « les héroïnes ».", "Le héros avance, épuisé. Il ouvre la porte. Il est sauvé.",
               "Les héroïnes _avancent_, _épuisées_. Elles _ouvrent_ la porte. Elles _sont sauvées_."),
       choisis("Sincère ou ironique ? J'entoure.", "Dix échecs. Bravo, quel talent ! [sincère|ironique*]",
               "Niveau réussi. Bravo, quel talent ! [sincère*|ironique]",
               "Une heure d'attente. C'est rapide ! [sincère|ironique*]",
               rappel="Ironie : je dis le contraire de ce que je pense."),
       relie("Je relie le mot à son sens (racines grecques).", ("la chronologie", "l'ordre du temps"),
             ("la démocratie", "le pouvoir du peuple"), ("un bibliophile", "il aime les livres"), graine=4)),
    # 3e_cult_progres_reves, 3e_culture_genres, 3e_comp_implicite · 3e_phrc_analyse_complete
    JF(4, 3, "Et si le jeu remplaçait la vraie vie ?",
       lecture("Je lis ce début d'histoire, puis j'entoure.",
               ["En 2090, plus personne ne sort. Chacun porte un casque et vit dans le jeu. On y travaille, on y fête ses "
                "anniversaires.",
                "Un soir, une panne coupe tout. Nour retire son casque et ouvre sa porte. Sur le palier, des voisins qui ne "
                "s'étaient jamais parlé se regardent. Quelqu'un rit. Quand le courant revient, beaucoup de casques restent "
                "par terre."],
               ("Quel est le genre de ce récit ?", "une autobiographie", "de la science-fiction*"),
               ("Pourquoi les casques restent-ils par terre ?", "ils sont cassés", "on préfère se parler*"),
               ("Que critique ce texte ?", "les pannes", "une vie sans les autres*"), taille=62),
       choisis("Combien de propositions ? J'entoure.", "Le vieux robot traverse le couloir. [1*|2|3]",
               "Je crois que le boss dort. [1|2*|3]", "Quand il bouge, le sol tremble et tout s'ouvre. [1|2|3*]",
               rappel="Je compte les verbes conjugués : un verbe, une proposition.")),
    # 3e_lect_these_arguments, 3e_voc_connecteurs, 3e_discours_argumentatif · 3e_ecrit_reflexion
    JF(4, 4, "Le boss final : convaincre, comme au brevet.",
       lecture("Je lis cette argumentation, puis j'entoure.",
               ["On répète que les jeux vidéo isolent. Je crois le contraire. Beaucoup de parties se gagnent à plusieurs : il "
                "faut écouter, prévenir, attendre l'autre. Mon frère, très timide, s'est fait ses premiers amis pendant un "
                "tournoi au collège.",
                "Certes, jouer trop tard fatigue. Mais faut-il interdire les livres parce qu'on lit parfois la nuit ?"],
               ("Quelle est la thèse de l'auteur ?", "les jeux isolent", "les jeux rapprochent*"),
               ("Le frère timide, c'est :", "un exemple*", "une thèse", "un connecteur"),
               ("À quoi sert « Certes » ?", "à admettre un défaut*", "à conclure"), taille=62),
       redige("Un livre ou un jeu : lequel raconte le mieux ?", "Mon avis, un argument, un exemple, une conclusion.",
              "Pour moi, c'est le livre, car il laisse imaginer. Ainsi, chaque lecteur invente le visage du héros. "
              "Le jeu montre tout. Le livre, lui, me fait confiance.", lignes=5)),
]


# ── LES PAGES D'UN JOUR ───────────────────────────────────────────────────────
def _corrige(dessine):
    def f(corrige):
        N.CORRIGE = corrige
        try:
            return dessine()
        finally:
            N.CORRIGE = False
    return f


def bas_de_page(img, d):
    S.bas_de_page(img, d)
    if N.CORRIGE:   # l'auto-évaluation est plus large que le tampon du socle : on l'efface en entier
        d.rectangle([W - MARGE - 1000, H - 390, W - MARGE - 30, H - 200], fill=N.JAUNE_CLAIR)


def _francais(j):
    ovale, N.entoure_rouge = N.entoure_rouge, O.pilule
    try:
        return F.page_francais(j, S.en_tete, bas_de_page)
    finally:
        N.entoure_rouge = ovale


def page_maths(j):
    return _corrige(lambda: S.page_jour(j))


def page_fr(j):
    return _corrige(lambda: _francais(j))


# ── LES AUTRES PAGES ──────────────────────────────────────────────────────────
def _bande(d, y, h, texte, f, couleur):
    d.rectangle([MARGE + 20, y, W - MARGE - 20, y + h], fill=BLANC)
    d.text((W / 2, y + h / 2), texte, font=f, fill=couleur, anchor="mm")


def couverture():
    img = S.couverture()
    d = ImageDraw.Draw(img)
    F.etiquette(d)
    _bande(d, 2875, 110, "4 missions · 16 jours · une feuille par jour", police("ariblk.ttf", 72), N.BLEU)
    return img


AU_PROGRAMME = {
    1: "Natures · Homophones · Sens d'un mot", 2: "Fonctions · Accord du verbe · Réécriture",
    3: "Conditionnel · Figures de style · Participe passé", 4: "Lire un récit de soi · Raconter un souvenir",
    5: "Nominalisation · Fait ou opinion · Relatives", 6: "Paroles rapportées · Liens logiques · Subjonctif",
    7: "Lire un article · Voix passive", 8: "Lire un texte engagé · Argumenter",
    9: "Valeurs des temps · Connecteurs", 10: "Lire un poème · Former des adverbes",
    11: "Réécriture · Subordonnées · Expressions", 12: "Lire une affiche · Argumenter",
    13: "Conditionnel passé · Point de vue · Homophones", 14: "Réécriture · Ironie · Racines grecques",
    15: "Lire un récit du futur · Propositions", 16: "Lire une argumentation · Argumenter",
}


def plan():
    """Le plan des 4 missions : pour chaque jour, les maths puis le français (en violet)."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.text((MARGE, 150), "Le plan de mission", font=police("ariblk.ttf", 120), fill=NAVY)
    N.bulle(d, MARGE, 360, W - MARGE - 380, 560, "Une feuille par jour. Au recto, maths. Au verso, français.", taille=60)
    N.margo(img, W - MARGE - 300, 290, 380, fichier=N.MARGO2)
    y, hl, f = 690, 625, police("arialbd.ttf", 42)
    for s in S.MISSIONS:
        nom, e, _ = S.MISSIONS[s]
        d.rounded_rectangle([MARGE, y, W - MARGE, y + hl - 40], radius=40, fill=(248, 250, 252), outline=GRIS_LIGNE, width=5)
        N.emoji(img, e, MARGE + 95, y + 70, 90)
        d.text((MARGE + 170, y + 70), f"Mission {s} : {nom}", font=police("ariblk.ttf", 66), fill=ORANGE, anchor="lm")
        for k in range(4):
            n, yy = (s - 1) * 4 + k + 1, y + 187 + k * 110
            d.rounded_rectangle([MARGE + 60, yy - 35, MARGE + 130, yy + 35], radius=14, outline=VERT_FONCE, width=7, fill=BLANC)
            d.text((MARGE + 170, yy), f"Jour {n}", font=police("ariblk.ttf", 46), fill=NAVY, anchor="lm")
            for t, dy, c in ((S.AU_PROGRAMME[n], -24, NAVY), (AU_PROGRAMME[n], 25, F.VIOLET)):
                assert d.textlength(t, font=f) <= W - 2 * MARGE - 470, t
                d.text((MARGE + 400, yy + dy), t, font=f, fill=c, anchor="lm")
        y += hl
    texte_centre(d, "Calculatrice permise (π, trigo). Les corrigés : dernière page (QR).", W / 2, H - 300,
                 police("arialbd.ttf", 46), S.GRIS)
    N.pied(d, "Mission brevet")
    return img


def diplome():
    img = S.diplome()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE + 20, 2140, W - MARGE - 20, 2500], fill=BLANC)
    texte_centre(d, "Équations, Pythagore, Thalès, fonctions,", W / 2, 2150, police("ariblk.ttf", 70), VERT_FONCE)
    texte_centre(d, "accords, réécriture, lecture, argumentation :", W / 2, 2250, police("ariblk.ttf", 70), F.VIOLET)
    texte_centre(d, "prêt, prête pour le brevet et la seconde.", W / 2, 2380, police("ariblk.ttf", 80), ORANGE)
    return img


S.SAIS_FAIRE = {
    1: [("📊", "Moyenne, médiane, étendue."), ("📐", "Pythagore : je calcule une longueur."),
        ("🎨", "Je reconnais une figure de style."), ("✍️", "Je raconte un souvenir.")],
    2: [("📉", "Je calcule une hausse, une baisse en %."), ("🔍", "Nombres premiers, PGCD."),
        ("💬", "Je rapporte des paroles."), ("📣", "Thèse, argument, exemple.")],
    3: [("⚖️", "J'écris et je résous une équation."), ("📏", "Thalès et trigo : une longueur."),
        ("⏳", "Je réécris un texte à l'imparfait."), ("📰", "Je comprends le but d'une affiche.")],
    4: [("🎲", "Probabilités : P et P du contraire."), ("📈", "Fonction affine : coefficient et ordonnée."),
        ("🎥", "Je trouve le point de vue du récit."), ("🏆", "Je défends mon avis par écrit.")],
}

# `F.assembler` appelle les pages QR et Coach du CP (« avec un adulte ») : on les lui donne
# retouchées comme dans le cahier de maths de 3e (« Je vérifie mes réponses moi-même »).
_QR, _COACH = CP.page_qr_corrige, CP.page_coach


def page_qr_corrige(classe, n):
    img = _QR(classe, n)
    S._retouche(img, 1260, 265, "Une page finie ?", police("comicbd.ttf", 92), NAVY)
    texte_centre(ImageDraw.Draw(img), "Je vérifie mes réponses moi-même :", W / 2, 1385, police("comicbd.ttf", 92), NAVY)
    S._retouche(img, 2940, 110, "Je scanne", police("ariblk.ttf", 84), NAVY)
    return img


def page_coach(classe, n):
    img = _COACH(classe, n)
    S._retouche(img, 3020, 110, "Je scanne", police("ariblk.ttf", 84), NAVY)
    return img


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    assert [(m["sem"], m["jour"]) for m in S.JOURS] == [(j["sem"], j["jour"]) for j in FRANCAIS]
    if arg == "k":   # le remplissage des pages, sans rien dessiner
        for n, j in enumerate(FRANCAIS, 1):
            hs = [round(N.ACTIVITES[a["type"]][1](a)) for a in j["activites"]]
            k = (H - 470 - 640 - 45 * (len(hs) - 1)) / sum(hs)
            print(n, hs, f"{k:.2f}", "" if .93 <= k <= 1.3 else "<<<")
    elif arg:
        dossier = S.SORTIE / "pages-mf"
        dossier.mkdir(parents=True, exist_ok=True)
        page_fr(FRANCAIS[int(arg.rstrip("c")) - 1])(arg.endswith("c")).resize((W // 3, H // 3), Image.LANCZOS).save(
            dossier / f"essai-{arg}.png")
    else:
        CP.page_qr_corrige, CP.page_coach = page_qr_corrige, page_coach
        F.assembler("3e", "3e", [couverture(), plan()],
                    [(m["sem"], m["jour"], page_maths(m), page_fr(j)) for m, j in zip(S.JOURS, FRANCAIS)],
                    S.fin_de_mission, diplome(), grand=True)
