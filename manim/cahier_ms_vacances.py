# « Mon cahier de vacances de Moyenne section » (4 ans), maths, 15 jours, deux jeux par page
# (trois d'entre eux : repasser les chiffres de 1 à 6, en grand).
# Règles et jeux : cahier_maternelle.py. Programme : lib/tutor-v4/knowledge/maths/ms/.
#
# ── LES NOTIONS DE MS → JOURS ─────────────────────────────────────────────────
# quantite    (voir, compter, donner, doigts, associer, chiffres 1 → 6)
#                               S1J1 S1J2 S1J5 S2J5 S3J3 S3J5
# comparer    (plus, un pour chacun, compter pour comparer)      S1J4 S1J5
# composition (un de plus, deux et trois, combien sont cachés)   S2J1 S2J4 S3J3
# rang        (premier, dernier, quatrième, la bande)            S1J4 S2J1 S3J1
# probleme    (réunion, retrait, groupes, partage)               S2J1 S2J4 S3J1 S3J4
# formes      (la même même tournée, colorier les triangles)     S1J3
# grandeurs   (le plus court, l'escalier, la balance)            S2J3 S3J2
# motifs      (continuer, l'intrus, la perle qui manque)         S2J2 S3J5
# reperes     (entre, au début / ensuite / à la fin)             S2J3 S3J4
# Laissés de côté : les motifs sonores, les jours et les saisons (à l'oral), les puzzles
# et couvrir un modèle (avec de vraies pièces), avancer sur une piste (avec un jeu de l'oie).
#
# USAGE : python manim/cahier_ms_vacances.py [s2j3 | s2j3c]

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_cp_vacances as CP  # noqa: E402
from cahier_maternelle import (  # noqa: E402
    associer, balance, bande, cartes, chacun, collier, colorier, combien, completer, escalier, file, formes,
    histoire, lancer, longueur, ordre, pareille, position, tracer,
)

SEMAINES = {1: ("À la mare", "🦆"), 2: ("Au parc", "⚽"), 3: ("Dans la cuisine", "🥕")}
CP.SEMAINES = SEMAINES
JD = CP.JD
R, B, J, V = "rouge", "bleu", "jaune", "vert"
CH = {"sorte": "chiffres", "maxi": 6}
REP = {"rep": "chiffres", "maxi": 6}

JOURS = [
    # quantite : compter jusqu'à 4 · les chiffres 1 et 2
    JD(1, 1, "les canards",
       combien("canards", "🦆", 4, **CH),
       tracer("1", "2")),
    # quantite : d'un coup d'œil, juste ce qu'il faut
    JD(1, 2, "d'un coup d'œil",
       cartes("Entoure la boîte où il y a cinq poissons.", 5, ("🐟", 4), ("🐟", 5), ("🐟", 3)),
       colorier(4, "poissons", 6)),
    # formes : la même, même tournée ; trier
    JD(1, 3, "les triangles",
       pareille(("triangle", [("carre", 20), ("tri_rect", 20), ("disque", 0), ("rectangle", 20)]),
                ("carre", [("rectangle", 0), ("triangle", 180), ("carre", 45), ("disque", 0)])),
       formes("triangle", ("triangle", 0), ("carre", 0), ("tri_rect", 0), ("disque", 0), ("rectangle", 0),
              ("triangle", 180), ("carre", 45), ("tri_quelc", 0))),
    # rang : premier, dernier · comparer : un pour chacun (il en reste un)
    JD(1, 4, "la file",
       file("Pars du drapeau. Entoure l'animal demandé.",
            (["🐸", "🦆", "🐢", "🐟", "🐌"], 1), (["🦆", "🐌", "🐸", "🐢", "🐟"], "dernier")),
       chacun("Une fleur pour chaque abeille : relie.", ("🐝", 5), ("🌼", 5))),
    # comparer : compter pour savoir · les chiffres 3 et 4
    JD(1, 5, "je compte pour savoir",
       cartes("Compte. Entoure la boîte où il y en a le plus.", "plus", ("🐢", 4), ("🐌", 6), serre=True,
              tailles={"🐌": 210}),
       tracer("3", "4")),
    # probleme : combien en tout · rang : la bande des nombres
    JD(2, 1, "les ballons",
       histoire("reunion", "Il y a 2 ballons dans un panier et 3 ballons dans l'autre. "
                "Combien de ballons en tout ?", ("⚽", 2), ("⚽", 3), **REP),
       bande({3, 5}, {2, 4, 6})),
    # motifs : continuer, l'intrus
    JD(2, 2, "les colliers",
       collier("continuer", ([R, J, R, J, R, J, R, J], {6, 7}), ([B, J, J, B, J, J, B, J, J], {7, 8})),
       collier("intrus", ([V, R, V, R, V, B, V, R], 2), ([B, B, J, B, B, J, B, R, J], 3))),
    # grandeurs : le plus court · reperes : entre
    JD(2, 3, "entre les arbres",
       longueur("court", 8, 5, 9, 6),
       position("Entoure : le chat est entre les arbres.", "entre", "gauche", "droite", "entre")),
    # probleme : retrait · composition : combien sont cachés
    JD(2, 4, "cache-cache",
       histoire("retrait", "Lilou a 5 kiwis. Elle en mange 2 (ils sont barrés). "
                "Combien en reste-t-il ?", "🥝", 5, 2, **REP),
       histoire("cache", "Il y a 5 billes en tout. On en voit 3. "
                "Combien sont cachées dans la boîte ?", "🔵", 5, 3, **REP)),
    # quantite : sur une main · les chiffres 5 et 6
    JD(2, 5, "avec mes doigts",
       associer("main", (3, 5, 4), droite="chiffre", consigne="Relie chaque main à son chiffre."),
       tracer("5", "6")),
    # probleme : deux dans chaque boîte · rang : le quatrième
    JD(3, 1, "les boîtes d'œufs",
       histoire("groupes", "Il y a 3 boîtes. Dans chaque boîte, 2 œufs. "
                "Combien d'œufs en tout ?", "🥚", 3, 2, **REP),
       file("Pars du drapeau. Entoure le fruit demandé.",
            (["🍎", "🍌", "🍐", "🍓", "🍋", "🍊"], 4), (["🍓", "🍊", "🍌", "🍎", "🍐", "🍋"], 3))),
    # grandeurs : le plus lourd (gros ne veut pas dire lourd), l'escalier
    JD(3, 2, "la balance",
       balance(("🍉", "🍓", "g"), ("🎈", "🔨", "d")),
       escalier(5, 3, 2, 4, 3)),
    # quantite : les points et le chiffre · composition : un de plus, encore deux
    JD(3, 3, "les points du dé",
       associer("de", (4, 6, 3, 5), droite="chiffre", consigne="Relie chaque dé à son chiffre."),
       completer("Il en faut six. Dessine ceux qui manquent.", 6, 4)),
    # probleme : pareil pour chacun · reperes : au début, ensuite, à la fin
    JD(3, 4, "pareil pour chacun",
       histoire("partage", "Les 2 ours se partagent 6 pots de miel. Chacun en a autant. "
                "Combien de pots pour chacun ?", "🍯", 6, ("🐻", "🧸"), **REP),
       ordre(["🌱", "🌷", "💐"], (1, 2, 0))),
    # quantite : six en vrac · motifs : la perle qui manque
    JD(3, 5, "le grand chef",
       combien("carottes", "🥕", 6, vrac=True, **CH),
       collier("cache", ([R, V, R, V, R, V, R, V], {5}), ([J, B, B, J, B, B, J, B, B], {6}))),
]

CAHIER = {
    "cle": "ms", "nom": "Moyenne section", "age": "4 ans", "jours": JOURS, "semaines": SEMAINES,
    "decor": ["🦆", "⚽", "🐸", "🥕", "🖍️", "🐢"],
    "pret": "Je suis prêt, je suis prête pour la Grande section !",
    "sais_faire": {
        1: [("🦆", "Je compte jusqu'à six."), ("🔺", "Je connais les triangles.")],
        2: [("📿", "Je continue un collier."), ("🖐️", "Je relie mes doigts au chiffre.")],
        3: [("⚖️", "Je trouve le plus lourd."), ("🎲", "Je connais les points du dé.")],
    },
    "conseils": [
        "Votre enfant ne lit pas encore : lisez-lui la consigne. Il montre d'abord, puis il entoure ou colorie.",
        "Une page par jour, 10 minutes, quand il est en forme. On peut garder le deuxième jeu pour demain.",
        "Avant la page, jouez avec de vrais objets : mettre la table, partager des gâteaux, un jeu de l'oie.",
        "Pour compter, il touche chaque objet une seule fois. Il se trompe ? On recommence ensemble.",
        "Pas de signe + ni = : on dit « 2 et 3, ça fait 5 ». À 4 ans, on va jusqu'à 6.",
    ],
}

if __name__ == "__main__":
    lancer(CAHIER, sys.argv[1] if len(sys.argv) > 1 else "")
