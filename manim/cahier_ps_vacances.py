# « Mon cahier de vacances de Petite section » (3 ans), maths, 15 jours, deux jeux par page.
# Règles et jeux : cahier_maternelle.py. Programme : lib/tutor-v4/knowledge/maths/ps/.
#
# ── LES NOTIONS DE PS → JOURS ─────────────────────────────────────────────────
# quantite (voir, donner, compter, encore un, doigts, points et chiffre)
#                              S1J1 S1J2 S1J4 S2J1 S2J5 S3J2 S3J4 S3J5
# comparer (plus, un pour chacun, trois petits ou grands)   S1J2 S1J4 S2J3
# probleme (ajout, retrait, deux et un)                     S2J3 S3J1 S3J3
# formes   (la même, ranger, le plus long, aussi long, l'escalier de trois)
#                              S1J3 S1J5 S2J4 S3J1 S3J3
# motifs   (copier un collier, la perle cachée)             S2J2 S3J2
# reperes  (dans, sous, le chemin, jour et nuit, avant et après)
#                              S1J2 S1J5 S2J1 S2J4 S2J5 S3J4 S3J5
# Laissés de côté : la comptine (elle se dit, elle ne s'écrit pas), le puzzle (avec de
# vraies pièces) et le collier de mémoire (il faut le cacher).
#
# USAGE : python manim/cahier_ps_vacances.py [s2j3 | s2j3c]

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_cp_vacances as CP  # noqa: E402
from cahier_maternelle import (  # noqa: E402
    apres, associer, cartes, chacun, chemin, collier, colorier, combien, completer, escalier, formes, histoire,
    jour_nuit, lancer, longueur, pareille, position, ranger,
)

SEMAINES = {1: ("Les animaux", "🐰"), 2: ("Les jouets", "🧸"), 3: ("La fête", "🎈")}
CP.SEMAINES = SEMAINES
JD = CP.JD
R, B, J = "rouge", "bleu", "jaune"

JOURS = [
    # quantite : je vois deux, donne-m'en deux
    JD(1, 1, "je vois deux",
       cartes("Entoure la boîte où il y a deux chats.", 2, ("🐱", 1), ("🐱", 3), ("🐱", 2)),
       colorier(2, "ballons", 4)),
    # reperes : le chemin · comparer : où y en a-t-il le plus ?
    JD(1, 2, "le petit lapin",
       chemin("Emmène le lapin jusqu'à la carotte.", "🐰", "🥕", 1),
       cartes("Entoure la boîte où il y en a le plus.", "plus", ("🥕", 6), ("🥕", 2))),
    # formes : la même, colorier les disques
    JD(1, 3, "les formes",
       pareille(("disque", [("carre", 0), ("disque", 0), ("triangle", 0)]),
                ("carre", [("triangle", 0), ("disque", 0), ("carre", 0)])),
       formes("disque", ("disque", 0), ("carre", 0), ("disque", 0), ("triangle", 0), ("carre", 0), ("disque", 0))),
    # quantite : compter jusqu'à trois · comparer : un pour chacun
    JD(1, 4, "un pour chacun",
       combien("poussins", "🐥", 3),
       chacun("Un os pour chaque chien : relie.", ("🐶", 3), ("🦴", 3))),
    # formes : le plus long · reperes : le jour, la nuit
    JD(1, 5, "le jour et la nuit",
       longueur("long", 4, 9, 6),
       jour_nuit("nuit", ("jour", "🐔"), ("nuit", "🦉"), ("jour", "🏠"), ("nuit", "🏠"))),
    # quantite : comme mes doigts · reperes : dans
    JD(2, 1, "mes petits doigts",
       associer("main", (1, 2, 3)),
       position("Entoure : le chat est dans la boîte.", "dans_b", "sur_b", "dans_b", "cote_b")),
    # motifs : copier un collier · quantite : compter
    JD(2, 2, "le beau collier",
       collier("copier", ([R, B, R, B], None)),
       combien("nounours", "🧸", 2)),
    # probleme : la valise · comparer : trois, petits ou grands
    JD(2, 3, "la valise",
       histoire("ajout", "Dans la valise, il y a 2 nounours. On en met encore 1. "
                "Combien y en a-t-il dans la valise ?", ("🧸", 2), ("🧸", 1)),
       cartes("Entoure la boîte où il y en a trois.", 3, ("🐘", 1), ("🐜", 3), ("🐘", 2),
              tailles={"🐜": 190})),
    # formes : chaque forme dans sa boîte · reperes : le chemin
    JD(2, 4, "chaque chose à sa place",
       ranger("disque carre triangle", ("carre", 0), ("triangle", 0), ("disque", 0)),
       chemin("Emmène la voiture jusqu'à la maison.", "🚗", "🏠", 1.5)),
    # quantite : encore un · reperes : avant, après
    JD(2, 5, "encore un",
       completer("Il en faut trois. Dessine ceux qui manquent.", 3, 2),
       apres(("🥚", ["🐣", "🚗"], "🐣"), ("🛁", ["🍎", "🛏️"], "🛏️"))),
    # probleme : la boîte · formes : aussi long
    JD(3, 1, "la boîte de crayons",
       histoire("retrait", "Il y a 4 crayons. On en enlève 2 (ils sont barrés). "
                "Combien en reste-t-il ?", "🖍️", 4, 2),
       longueur("pareil", 9, 4, 6, modele=6)),
    # motifs : la perle cachée · quantite : les points et le chiffre
    JD(3, 2, "la perle cachée",
       collier("cache", ([J, B, J, B, J, B, J], {5}), ([R, J, R, J, R, J, R], {4})),
       associer("de", (2, 1, 3), droite="chiffre", consigne="Relie les points à leur chiffre.")),
    # formes : l'escalier de trois · probleme : deux et un, trois
    JD(3, 3, "l'escalier",
       escalier(3, 2, 3, 1, 2),
       histoire("reunion", "Léo a 1 ballon. Lina a 2 ballons. "
                "Combien de ballons en tout ?", ("🎈", 1), ("🎈", 2))),
    # quantite : donne-m'en trois · reperes : sous
    JD(3, 4, "trois étoiles",
       colorier(3, "étoiles", 5),
       position("Entoure : le chat est sous la table.", "sous", "cote", "sur", "sous")),
    # quantite : jusqu'à quatre · reperes : le chemin
    JD(3, 5, "la grande fête",
       combien("gâteaux", "🧁", 4),
       chemin("Emmène l'enfant jusqu'au cadeau.", "🧒", "🎁", 2)),
]

CAHIER = {
    "cle": "ps", "nom": "Petite section", "age": "3 ans", "jours": JOURS, "semaines": SEMAINES,
    "decor": ["🐰", "🎈", "🧸", "🐥", "🖍️", "🧁"],
    "pret": "Je suis prêt, je suis prête pour la Moyenne section !",
    "sais_faire": {
        1: [("🐥", "Je montre deux, je montre trois."), ("🔵", "Je trouve la même forme.")],
        2: [("🖐️", "Je montre trois avec mes doigts."), ("📿", "Je fais le même collier.")],
        3: [("🎲", "Je relie les points au chiffre."), ("🐱", "Je dis : dans, sur, sous.")],
    },
    "conseils": [
        "Votre enfant ne lit pas : lisez-lui la consigne. Il montre d'abord avec le doigt, puis avec le crayon.",
        "Une page par jour, 5 à 10 minutes, jamais plus. Un seul jeu sur les deux, c'est déjà très bien.",
        "Avant la page, jouez avec de vrais objets : deux pommes, trois cailloux, un bouchon pour chaque pot.",
        "Dites « un, et encore un, ça fait deux ». À 3 ans, on apprend surtout un, deux et trois.",
        "Un trait qui dépasse n'est pas une erreur. Il se trompe ? On refait ensemble, avec les doigts.",
    ],
}

if __name__ == "__main__":
    lancer(CAHIER, sys.argv[1] if len(sys.argv) > 1 else "")
