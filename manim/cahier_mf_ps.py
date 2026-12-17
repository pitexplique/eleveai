# « Mon cahier de vacances de Petite section », MATHS ET FRANÇAIS (3 ans) : 15 feuilles,
# maths au recto (cahier_ps_vacances.py, inchangé), langage au verso, deux jeux par page.
# Règles et jeux : cahier_langage_maternelle.py. Programme du cycle 1, colonne « avant 4 ans ».
#
# ── LES OBJECTIFS → JOURS ─────────────────────────────────────────────────────
# vocabulaire (nommer, catégoriser, ce qui va ensemble, petit et gros, émotions)
#                                         S1J1 S1J4 S2J1 S2J2 S2J3 S2J4 S2J5 S3J1 S3J2 S3J4
# comprendre une histoire lue             S1J3 S1J5 S2J3 S3J2 S3J5
# écouter et reconnaître un cri           S1J2
# scander les syllabes d'un mot           S3J3
# reconnaître des lettres, son prénom     S1J4 S2J5 S3J3
# tracer (debout, couché, ronds, points)  S1J2 S1J5 S2J2 S3J1 S3J4
# regarder (la même image, l'ombre)       S1J1 S1J3 S2J1 S2J4 S3J5
# Laissés de côté : parler, réciter une comptine, articuler (cela se dit, ne s'imprime pas).
#
# USAGE : python manim/cahier_mf_ps.py [s2j3 | s2j3c]   (l'essai montre la page de langage)

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_ps_vacances as PS  # noqa: E402
import cahier_maternelle as MT  # noqa: E402
from cahier_langage_maternelle import (  # noqa: E402
    famille, graphisme, histoire, intrus, lancer, ombres, pareil, prenom, q, questions, relier, relier_ombres, syllabes,
)

JD = PS.JD

LANGAGE = [
    # nommer les animaux · retrouver la même image
    JD(1, 1, "je connais les animaux",
       famille("Entoure tous les animaux.", "🐱 🐔 🐟", "🚗 🍎 👟", graine=4),
       pareil("Entoure la même image que la première.", ("🐰", "🐷 🐰 🐭", "🐰"), ("🐶", "🐶 🦊 🐻", "🐶"))),
    # reconnaître un cri · tracer des traits debout
    JD(1, 2, "j'écoute les animaux",
       questions(q("Qui fait « meuh » ?", "🐱 🐮 🐔", "🐮"), q("Qui fait « miaou » ?", "🐱 🐶 🐑", "🐱")),
       graphisme("debout", "Fais tomber la pluie, de haut en bas.")),
    # l'ombre · une histoire : que mange le lapin ?
    JD(1, 3, "les ombres",
       relier_ombres((1, 2, 0), "🐘 🐢 🐰"),
       histoire("Le petit lapin a faim. Il ne veut pas de fromage. Il ne veut pas d'os. "
                "Miam ! Il croque une belle carotte.", q("Que mange le lapin ?", "🧀 🦴 🥕", "🥕"))),
    # mon prénom · l'intrus
    JD(1, 4, "mon prénom",
       prenom("Voici ton prénom. Suis-le avec ton doigt.", "À toi d'écrire, comme tu veux :"),
       intrus(("🐱 🐶 🚗 🐰", "🚗"), ("🍎 🍌 🍓 🐟", "🐟"))),
    # une histoire : qui ? · tracer des traits couchés
    JD(1, 5, "l'histoire du hibou",
       histoire("Il fait nuit. Tout le monde dort. Un animal aux grands yeux vole sans bruit. "
                "« Hou, hou ! » C'est le hibou.", q("Qui vole dans la nuit ?", "🐔 🐶 🦉", "🦉")),
       graphisme("couches", "Trace le chemin, de gauche à droite.", ("🐌", "🍓"), ("🐝", "🌸"), ("🐭", "🧀"))),
    # une famille d'objets · la même image
    JD(2, 1, "la musique",
       famille("Entoure ce qui fait de la musique.", "🎸 🥁 🎺", "🧸 ⚽ 🚲", graine=2),
       pareil("Entoure la même image que la première.", ("🚌", "🚚 🚗 🚌", "🚌"), ("🧸", "🐻 🧸 🐼", "🧸"))),
    # tracer des ronds · ce qui va ensemble
    JD(2, 2, "les belles balles",
       graphisme("ronds", "Fais le tour des balles. Pars du point vert."),
       relier("Relie ce qui va ensemble.", (2, 0, 1), "🔑 🚪", "🧦 👟", "🪥 🦷")),
    # une histoire : où ? · les vêtements
    JD(2, 3, "je cherche Nounours",
       histoire("Lina cherche son nounours. Il n'est pas dans le lit. Il n'est pas dans la voiture. "
                "Coucou ! Il est sous la chaise.", q("Où est le nounours ?", "🛏️ 🪑 🚗", "🪑")),
       famille("Entoure les vêtements.", "👕 👖 🧦", "🍌 🪑 ⚽", graine=6)),
    # l'ombre · les émotions
    JD(2, 4, "content ou triste",
       ombres("Entoure l'ombre du premier dessin.", ("🚲", "🚗 🚲 ⛵"), ("🪁", "🪁 🤖 🧸")),
       questions(q("Qui est triste ?", "😀 😠 😢", "😢"), q("Qui est en colère ?", "😠 😢 😀", "😠"))),
    # l'intrus · mon prénom
    JD(2, 5, "la lettre de mon prénom",
       intrus(("🚗 🚌 🍓 🚲", "🍓"), ("⚽ 🐑 🧸 🥁", "🐑")),
       prenom("Montre la première lettre de ton prénom.", "Écris sa première lettre, puis décore tout autour :")),
    # ce qui se mange · tracer les barreaux
    JD(3, 1, "le goûter",
       famille("Entoure ce qui se mange.", "🍓 🧁 🍌", "👟 🎈 🔑", graine=3),
       graphisme("echelle", "Trace les barreaux, de gauche à droite.")),
    # une histoire : quoi ? · petit, gros
    JD(3, 2, "le cadeau de Sami",
       histoire("C'est la fête de Sami ! Mamie apporte un très grand cadeau. Ce n'est pas un camion. "
                "Ce n'est pas un livre. C'est un vélo !", q("Quel est le cadeau ?", "📕 🚲 🚚", "🚲")),
       questions(q("Où est le petit chat ?", [("🐱", 1), ("🐱", .42), ("🐶", .42)], ("🐱", .42)),
                 q("Où est le gros poisson ?", [("🐟", .42), ("🐘", 1), ("🐟", 1)], ("🐟", 1)))),
    # scander les syllabes · la même lettre
    JD(3, 3, "je tape dans mes mains",
       syllabes("🐱 🐰 🐘", juste=True, consigne="Frappe le mot. Colorie un rond à chaque fois."),
       pareil("Entoure la même lettre que la première.",
              ("capitale:O", "capitale:T capitale:O capitale:L", "capitale:O"),
              ("capitale:A", "capitale:A capitale:I capitale:S", "capitale:A"))),
    # ce qui va ensemble · des points
    JD(3, 4, "ce qui va ensemble",
       relier("Relie ce qui va ensemble.", (1, 2, 0), "🌧️ ☂️", "🐵 🍌", "🐝 🌸"),
       graphisme("points", "Fais un gros point dans chaque rond.")),
    # une histoire : à la fin · l'ombre
    JD(3, 5, "la fête est finie",
       histoire("Tom souffle ses bougies et mange du gâteau. Ensuite, il danse sur la musique. "
                "Puis il est fatigué : il va dormir.", q("Que fait Tom à la fin ?", "🎵 🎂 🛏️", "🛏️")),
       ombres("Entoure l'ombre du premier dessin.", ("🐌", "🐢 🐘 🐌"), ("🎁", "🎁 🎂 🎈"))),
]

C = PS.CAHIER
CAHIER = {
    **C,
    "sais_faire": {
        1: C["sais_faire"][1] + [("🐱", "Je dis le nom des animaux."), ("👂", "J'écoute une histoire.")],
        2: C["sais_faire"][2] + [("😀", "Je dis : content, triste."), ("✏️", "Je trace des ronds.")],
        3: C["sais_faire"][3] + [("👏", "Je frappe les mots."), ("✏️", "Je trace de gauche à droite.")],
    },
    "conseils": [
        "Votre enfant ne lit pas : lisez-lui la consigne. Il montre avec le doigt, puis avec le crayon.",
        "Une feuille par jour : les maths devant, le langage derrière. Un seul côté, 5 à 10 minutes, c'est déjà bien.",
        "En maths, sortez de vrais objets : deux pommes, trois cailloux. À 3 ans, on apprend un, deux et trois.",
        "En langage, nommez chaque dessin. Il dit « voiture » ? Répondez : « Oui, c'est une voiture rouge ! »",
        "Lisez l'histoire deux fois, lentement. Puis demandez-lui de la raconter avec ses mots.",
        "Un trait qui dépasse n'est pas une erreur. Il se trompe ? On refait ensemble.",
    ],
}

if __name__ == "__main__":
    lancer(CAHIER, LANGAGE, lambda: MT.couverture(CAHIER), sys.argv[1] if len(sys.argv) > 1 else "")
