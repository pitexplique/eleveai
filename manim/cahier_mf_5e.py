# « Mon cahier de vacances de 5e, maths et français » : une feuille par jour, maths au recto
# (les 16 niveaux de cahier_5e_vacances.py), français au verso (ici).
# Exercices : cahier_francais.py (et le document encadré de cahier_mf_outils.py). Notions : les
# microcompétences du coach de français de 5e (lib/tutor-v4/knowledge/francais/5e/microSkills.ts),
# citées au-dessus de chaque jour. Mêmes mondes que les maths : jeu vidéo, surf, basket, musique.
# Le 4e jour de chaque monde (le boss) : une lecture et une écriture. Textes et poème écrits ici.
# Laissé de côté : l'oral, la lecture à voix haute, l'histoire littéraire, le dictionnaire.
#
# USAGE : python manim/cahier_mf_5e.py                 (tout)
#         python manim/cahier_mf_5e.py 7 x.png         (un jour, 1 à 16 ; 7c : son corrigé)

import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_5e_vacances as S  # noqa: E402
import cahier_francais as F  # noqa: E402
import cahier_noel_ulis as N  # noqa: E402
from cahier_francais import choisis, classe, complete, entoure, redige, relie  # noqa: E402
from cahier_mf_outils import JF, document, lecture, pilule  # noqa: E402

FRANCAIS = [
    # ══ Monde 1 : le jeu vidéo ══
    # 5e_gram_types_formes · 5e_voc_orthographe (la / l'a / là)
    JF(1, 1, "l'éclaireur",
       relie("Je relie la phrase à son type.", ("Ouvre ce coffre.", "impérative"),
             ("Qui garde la clé ?", "interrogative"), ("Le gardien dort encore.", "déclarative"), graine=3),
       complete("J'écris le contraire avec jamais, plus ou rien.", "Elle hésite toujours. → Elle _n'hésite jamais_.",
                "Il a encore peur. → Il _n'a plus_ peur.",
                "Je vois quelque chose. → Je _ne vois rien_.", rappel="La négation a deux morceaux : « ne » et un autre mot."),
       choisis("la, l'a ou là ? J'entoure le bon mot.", "Ta carte ? Le voleur [la|l'a*|là] prise !",
               "Ne reste pas [la|l'a|là*], le pont craque !", "Suis [la*|l'a|là] lumière bleue.",
               rappel="Je peux dire « l'avait » ? Alors j'écris « l'a ». « là » indique un lieu.")),
    # 5e_gram_simple_complexe · 5e_gram_juxta_coord · 5e_conj_conditionnel_imperatif, 5e_conj_modes
    JF(1, 2, "le stratège",
       choisis("Quelle sorte de phrase ? J'entoure.", "Le pont tremble. [simple*|complexe|non verbale]",
               "Danger à gauche ! [simple|complexe|non verbale*]", "Tu sautes et je tire. [simple|complexe*|non verbale]",
               rappel="Je compte les verbes conjugués : aucun, un seul, ou plusieurs."),
       relie("Quel mot la virgule remplace-t-elle ?", ("Il fait nuit, j'allume ma torche.", "donc"),
             ("Je cherche, je ne trouve pas.", "mais"), ("Je souris, j'ai gagné.", "car"), graine=2),
       complete("Je donne un ordre : j'écris à l'impératif.", "Tu prends la torche. → _Prends_ la torche !",
                "Tu ramasses les pièces. → _Ramasse_ les pièces !", "Vous êtes prudents. → _Soyez_ prudents !",
                rappel="À « tu », les verbes en -er perdent leur s.")),
    # 5e_gram_anaphore_pronom · 5e_gram_reprise_nominale, 5e_gram_chaine_reference
    JF(1, 3, "le détective",
       complete("J'écris qui ou quoi le pronom remplace.", "Nadir lance la corde à Lou. Elle l'attrape.",
                "~Elle, c'est _Lou_. l', c'est _la corde_.", "Le magicien croise les gardes. Il leur ment.",
                "~Il, c'est _le magicien_. leur, c'est _les gardes_."),
       lecture("Qui est qui ? Je lis, puis j'entoure.",
               "En haut de la tour vit une dragonne. La bête dort sur un tas d'or. Une nuit, une voleuse entre par la "
               "fenêtre. La jeune fille ne tremble pas. Elle a un plan : chatouiller le monstre.",
               ("Qui est « la bête » ?", "la voleuse", "la dragonne*"),
               ("Qui a un plan ?", "la voleuse*", "la dragonne"),
               ("Qui est « le monstre » ?", "un nouveau personnage", "la dragonne*"))),
    # 5e_comp_implicite, 5e_gram_reprise_nominale · 5e_ecrit_narratif_descriptif
    JF(1, 4, "le boss n° 1",
       lecture("Je lis l'histoire, puis j'entoure.",
               ["Depuis trois soirs, Yanis perd contre le golem. Ce soir, il ne frappe plus : il regarde. Avant chaque "
                "attaque, le géant de pierre lève le pied gauche.",
                "« Je te tiens », souffle Yanis. Il roule sur le côté et frappe une seule fois. Le sol tremble, puis plus "
                "rien. « À table ! » crie sa mère. Yanis pose la manette. Pour une fois, il arrive le premier."],
               ("Comment trouve-t-il la solution ?", "il frappe plus fort", "il observe*"),
               ("« le géant de pierre », c'est :", "le golem*", "Yanis", "un allié"),
               ("Pourquoi arrive-t-il vite à table ?", "il est puni", "il a enfin gagné*")),
       redige("J'écris le début d'un jeu d'aventure.", "Où est-on ? Que voit-on ? Quel danger approche ?",
              "Tu ouvres les yeux au fond d'une forêt blanche. Les arbres sont en verre. Derrière toi, quelque chose "
              "marche, et les branches cassent une à une.", lignes=4)),
    # ══ Monde 2 : le surf à La Réunion ══
    # 5e_gram_cod_coi · 5e_orth_sujet_verbe_complexe · 5e_voc_relations (famille)
    JF(2, 1, "le guetteur de vagues",
       entoure("J'entoure le COI.", "Naïla parle *à son moniteur*.", "Les débutants obéissent *aux consignes*.",
               "Je pense *à ma première vague*.", rappel="Je pose la question : elle parle à qui ? à quoi ?"),
       choisis("J'entoure le verbe bien accordé.", "Les vagues du large [arrive|arrivent*].",
               "Le bruit des vagues [réveille*|réveillent] Tom.", "Au loin [brille|brillent*] deux voiles.",
               "Lina et son frère [rame|rament*] fort.", rappel="Je cherche qui commande le verbe, pas le mot le plus proche."),
       entoure("J'entoure l'intrus : il n'est pas de la même famille.", "sel, saler, *salon*, salière",
               "mer, marin, maritime, *marron*", "vent, *vendre*, venteux, éventail")),
    # 5e_conj_conditionnel_imperatif · 5e_conj_employer · 5e_gram_circonstanciels
    JF(2, 2, "le rêveur de houle",
       complete("J'écris le verbe au conditionnel présent.", "À ta place, je _prendrais_ la planche. (prendre)",
                "Avec plus de vent, nous _sortirions_. (sortir)", "Elles _voudraient_ recommencer. (vouloir)",
                rappel="Le radical du futur + les terminaisons de l'imparfait : je ferais."),
       choisis("Futur ou conditionnel ? J'entoure.", "Demain, je [surferai*|surferais] à marée haute.",
               "Si j'avais une planche, je [surferai|surferais*].", "Si tu viens, tu [verras*|verrais] les dauphins."),
       relie("Elle rame... Je relie le complément à ce qu'il dit.", ("avec prudence", "la manière"),
             ("à cause du courant", "la cause"), ("avant midi", "le temps"), ("près des rochers", "le lieu"), graine=4)),
    # 5e_comp_indices, 5e_voc_contexte · 5e_gram_gn_etendu
    JF(2, 3, "le lecteur de marées",
       document("Je lis l'affiche, puis j'entoure.", "ÉCOLE DE SURF DE SAINT-LEU",
                ["Débutants : mardi et samedi, 9 h.", "Confirmés : mercredi, 15 h, si la houle le permet.",
                 "Il faut savoir nager 50 mètres sans s'arrêter.",
                 "Planche et combinaison prêtées. À apporter : de l'eau et une serviette."],
                ("Léo n'a jamais surfé. Quel jour vient-il ?", "mercredi", "samedi*", "dimanche"),
                ("Que doit-il apporter ?", "une planche", "une serviette*", "une combinaison"),
                ("« si la houle le permet » veut dire :", "si les vagues sont bonnes*", "si l'école est ouverte"),
                emoji="🏄", couleur=(13, 110, 130)),
       entoure("J'entoure le nom principal du groupe.", "la grande *planche* jaune de ma sœur",
               "une petite *vague* qui casse doucement", "trois *surfeurs* très patients",
               rappel="Je retire tout ce qui peut partir : il reste le déterminant et ce nom.")),
    # 5e_cult_voyage_poesie, 5e_voc_variations_sens (image) · 5e_ecrit_invention
    JF(2, 4, "le boss n° 2",
       lecture("Je lis le poème, puis j'entoure.",
               ["La vague arrive à pas de loup,", "Elle se dresse, elle murmure,", "Puis pose sur mes deux genoux",
                "Un collier d'écume et d'azur.", "Je pars debout, je pars sans bruit,",
                "Le monde entier tient sur ma planche.", "La mer me porte et me conduit", "Vers une plage toute blanche."],
               ("La vague arrive :", "en hurlant", "doucement*", "trop tard"),
               ("À quoi l'écume est-elle comparée ?", "à un loup", "à un bijou*", "à une plage"),
               ("Quel mot rime avec « planche » ?", "blanche*", "porte", "bruit"), taille=64),
       redige("J'écris quatre vers sur la mer.", "J'essaie deux rimes, et une image avec « comme ».",
              "La mer se lève et se balance / Comme un grand chat qui se réveille. / Elle bondit, puis le silence / "
              "Revient dormir sous le soleil.", lignes=4)),
    # ══ Monde 3 : le basket ══
    # 5e_conj_passe_simple · 5e_conj_valeurs · 5e_voc_variations_sens (sens figuré)
    JF(3, 1, "le conteur du match",
       complete("J'écris le verbe au passé simple.", "Elle _dribbla_ jusqu'au panier. (dribbler)",
                "Les joueuses _bondirent_ de joie. (bondir)", "L'arbitre _prit_ le ballon. (prendre)", "Elles _eurent_ très chaud. (avoir)",
                rappel="il / elle : -a, -it, -ut.    ils / elles : -èrent, -irent, -urent."),
       choisis("Imparfait ou passé simple ? J'entoure.", "Le public [chantait*|chanta] depuis une heure.",
               "Soudain, le ballon [touchait|toucha*] le cercle.", "Il [pleuvait*|plut] quand le car [arrivait|arriva*].",
               rappel="Le décor : imparfait. L'action soudaine : passé simple."),
       relie("Je relie l'expression à son sens.", ("jeter l'éponge", "abandonner"),
             ("saisir la balle au bond", "profiter de l'occasion"), ("être sur la touche", "être mis à l'écart"), graine=2)),
    # 5e_orth_participe_avoir, 5e_orth_cod_coi_antepose · 5e_gram_determinant_pronom · 5e_voc_prefixe_suffixe
    JF(3, 2, "le roi de la passe",
       choisis("J'entoure le participe bien accordé.", "La balle qu'il a [lancé|lancée*] est sortie.",
               "Elles ont [gagné*|gagnées] le match.", "Tes maillots ? Je les ai [lavé|lavés*].",
               "Je leur ai [parlé*|parlés].",
               rappel="Avec « avoir », j'accorde avec le COD s'il est placé avant."),
       choisis("Déterminant ou pronom ? J'entoure.", "Leur équipe gagne. Leur : [déterminant*|pronom]",
               "Je leur souris. leur : [déterminant|pronom*]", "Je la lance. la : [déterminant|pronom*]",
               rappel="Déterminant : devant un nom. Pronom : à la place d'un nom."),
       relie("Préfixe, suffixes : je relie à leur sens.", ("re- (relancer)", "à nouveau"),
             ("-eur (un marqueur)", "celui qui fait"),
             ("-able (lavable)", "que l'on peut faire"), ("-ette (une fillette)", "plus petit"), graine=1)),
    # 5e_conj_temps_composes · 5e_discours_direct_indirect, 5e_discours_rapportees · 5e_discours_registres
    JF(3, 3, "le commentateur",
       complete("J'écris le verbe au plus-que-parfait.", "Nous _avions perdu_ trois fois. (perdre)",
                "Elle _était tombée_ au premier tour. (tomber)",
                "Vous _aviez fini_ avant nous. (finir)",
                rappel="avoir ou être à l'imparfait + le participe passé."),
       complete("Je rapporte les paroles sans guillemets.", "Sami répond : « J'ai soif. »", "~→ Sami répond qu'_il a_ soif.",
                "Léna demande : « Où est mon sac ? »", "~→ Léna demande où est _son_ sac."),
       classe("Je range chaque mot dans son registre.", familier="bosser, baraque", courant="travailler, maison",
              soutenu="œuvrer, demeure", graine=5)),
    # 5e_cult_heros, 5e_lect_parcours_personnage, 5e_comp_implicite · 5e_ecrit_narratif_descriptif
    JF(3, 4, "le boss n° 3",
       lecture("Un tournoi au Moyen Âge : je lis, puis j'entoure.",
               ["La veille du tournoi, dame Aliénor trouva Mahaut assise près des chevaux. « Personne ne voudra affronter "
                "la fille du meunier », soupira Mahaut. La dame lui tendit sa propre lance.",
                "Le lendemain, Mahaut renversa trois chevaliers. Le quatrième était vieux et tremblait. Elle baissa son "
                "arme et le salua. Le roi se leva : « Voilà la vraie victoire. »"],
               ("Qui est « la fille du meunier » ?", "Mahaut*", "Aliénor", "la reine"),
               ("Pourquoi baisse-t-elle son arme ?", "par peur", "par respect*", "par fatigue"),
               ("Qu'est-ce que le roi admire ?", "sa force", "sa générosité*", "sa ruse")),
       redige("Je raconte un exploit, au passé simple.", "Qui ? Que se passe-t-il ? Pourquoi est-ce courageux ?",
              "Il restait dix secondes. Hugo leva les yeux, vit Maya seule et lui passa le ballon. Elle marqua. "
              "Il avait préféré l'équipe à la gloire.", lignes=4)),
    # ══ Monde 4 : la musique ══
    # 5e_voc_variations_sens (polysémie) · 5e_orth_accord_attribut · 5e_voc_orthographe (quelle / qu'elle)
    JF(4, 1, "l'oreille fine",
       relie("Le mot « note » : je relie chaque phrase à son sens.", ("Elle chante une note.", "un son"),
             ("J'ai une bonne note en sport.", "un résultat"), ("Le client paie la note.", "une facture"), graine=2),
       choisis("J'accorde l'attribut avec le sujet.", "Les chanteuses sont [émus|émues*].",
               "La flûte et la harpe restent [muets|muettes*].", "Ce morceau semble [joyeux*|joyeuse]."),
       choisis("quelle ou qu'elle ? J'entoure le bon mot.", "[Quelle*|Qu'elle] belle voix !",
               "Je crois [quelle|qu'elle*] chante juste.", "Dans [quelle*|qu'elle] salle jouez-vous ?",
               rappel="Je peux dire « qu'il » ? Alors j'écris « qu'elle ».")),
    # 5e_voc_derivation_orthographe · 5e_discours_inserer · 5e_voc_etymologie
    JF(4, 2, "le parolier",
       complete("J'écris la lettre muette. La parenthèse m'aide.", "un chan_t_ (chanter)", "un accor_d_ (accorder)",
                "un ran_g_ (ranger)", "un écla_t_ (éclater)"),
       entoure("Les guillemets ont disparu ! J'entoure les paroles.", "*Baisse le son*, soupire le voisin.",
               "Nora annonce : *je monte sur scène*.", "*On recommence*, propose le batteur."),
       relie("Racines grecques : je relie à leur sens.", ("chrono- (chronomètre)", "temps"),
             ("micro- (microscope)", "petit"), ("-phile (cinéphile)", "qui aime"),
             ("-logue (cardiologue)", "spécialiste"), graine=3)),
    # 5e_discours_argumentatif, 5e_ecrit_idee_principale, 5e_gram_coordonnants · 5e_conj_identifier, 5e_conj_radical_terminaison
    JF(4, 3, "le critique",
       lecture("Je lis l'avis d'Assia, puis j'entoure.",
               "Faut-il faire ses devoirs en musique ? Je dis oui : je me sens moins seule et je travaille plus longtemps. "
               "Mais j'avoue : dès que j'entends des paroles, je chante et je n'apprends plus rien. Ma solution ? Des "
               "morceaux sans paroles.",
               ("Combien de raisons donne-t-elle pour dire oui ?", "une", "deux*", "trois"),
               ("Quel mot annonce un problème ?", "Mais*", "oui", "solution"),
               ("Que choisit-elle à la fin ?", "le silence", "la musique sans voix*")),
       relie("Je relie chaque verbe à son temps.", ("ils avaient joué", "plus-que-parfait"), ("ils jouèrent", "passé simple"),
             ("ils joueraient", "conditionnel présent"), ("ils jouaient", "imparfait"), graine=6)),
    # 5e_culture_genres, 5e_comp_implicite · 5e_ecrit_argumentatif, 5e_ecrit_reflexion
    JF(4, 4, "le boss final",
       lecture("Je lis cette page, puis j'entoure.",
               ["12 juillet. Le car roule depuis l'aube entre les rizières. Des enfants courent et nous saluent. Personne "
                "ici ne parle notre langue, et je ne sais dire que bonjour.",
                "Ce soir, sur la place du village, j'ai sorti mon violon. Une vieille dame a fredonné, puis toute la place "
                "a chanté. Je n'ai pas compris un mot. J'ai tout compris."],
               ("Quel genre de texte est-ce ?", "un conte", "un carnet de voyage*", "un poème"),
               ("Qu'est-ce qui les réunit ?", "la musique*", "la langue", "le car"),
               ("« J'ai tout compris » veut dire :", "la langue est facile", "l'émotion est passée*")),
       redige("Peut-on vivre sans musique ? Je donne mon avis.", "Mon avis, une raison, un exemple.",
              "Pour moi, non, car la musique donne du courage. Ainsi, avant un match, j'écoute toujours le même "
              "morceau et je n'ai plus peur.", lignes=4)),
]


def page_maths(j):
    return lambda corrige: S.page(j, corrige)


def page_fr(j):
    def f(corrige):
        N.CORRIGE = corrige
        ovale, N.entoure_rouge = N.entoure_rouge, pilule   # l'ovale coupait les réponses longues
        try:
            return F.page_francais(j, S.en_tete, S.S6.bas_de_page)
        finally:
            N.CORRIGE, N.entoure_rouge = False, ovale
    return f


def _bande(d, y, h, texte, f, couleur):
    d.rectangle([N.MARGE + 20, y, N.W - N.MARGE - 20, y + h], fill=N.BLANC)
    d.text((N.W / 2, y + h / 2), texte, font=f, fill=couleur, anchor="mm")


def couverture():
    img = S.couverture()
    d = ImageDraw.Draw(img)
    F.etiquette(d)
    _bande(d, 2880, 130, "4 mondes · 16 niveaux · une feuille par jour", N.police("ariblk.ttf", 72), N.BLEU)
    return img


def diplome():
    img = S.diplome()
    d = ImageDraw.Draw(img)
    _bande(d, 610, 130, "Jeu terminé : 16 niveaux en maths, 16 en français !", N.police("ariblk.ttf", 62), N.NAVY)
    _bande(d, 2290, 110, "Relatifs, fractions, verbes, accords, lecture :", N.police("ariblk.ttf", 72), N.VERT_FONCE)
    return img


# Les médailles : deux réussites de maths, deux de français.
S.SAIS_FAIRE = {
    1: [("🌡️", "Je calcule avec les relatifs."), ("🧊", "Carré, cube, volume d'un pavé."),
        ("🧩", "Phrase simple, phrase complexe."), ("🔎", "Je sais qui se cache sous un pronom.")],
    2: [("🔤", "Je calcule avec des lettres."), ("📐", "Je trouve un angle."),
        ("💭", "Je conjugue au conditionnel."), ("🌊", "Je comprends un poème.")],
    3: [("📊", "Moyenne, mode, pourcentage."), ("🔍", "Divisibilité, fractions simplifiées."),
        ("⏳", "Imparfait ou passé simple ?"), ("💬", "Je rapporte des paroles.")],
    4: [("🥁", "Je complète un tableau proportionnel."), ("🎲", "Je calcule une probabilité."),
        ("🧠", "Racines, suffixes, sens des mots."), ("✍️", "Je donne mon avis par écrit.")],
}


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    assert [(m["sem"], m["jour"]) for m in S.JOURS] == [(j["sem"], j["jour"]) for j in FRANCAIS]
    if arg:
        page_fr(FRANCAIS[int(arg.rstrip("c")) - 1])(arg.endswith("c")).resize((N.W // 3, N.H // 3), Image.LANCZOS).save(sys.argv[2])
    else:
        F.assembler("5e", "5e", [couverture(), S.carte_des_niveaux()],
                    [(m["sem"], m["jour"], page_maths(m), page_fr(j)) for m, j in zip(S.JOURS, FRANCAIS)],
                    S.fin_de_monde, diplome(), grand=True)
