# « Mon cahier de vacances de Moyenne section », MATHS ET FRANÇAIS (4 ans) : 15 feuilles,
# maths au recto (cahier_ms_vacances.py, inchangé), langage au verso, deux jeux par page.
# Règles et jeux : cahier_langage_maternelle.py. Programme du cycle 1, colonne « à partir de 4 ans »
# (les rimes y sont placées « à partir de 5 ans » : ici, trois jeux faciles pour commencer).
#
# ── LES OBJECTIFS → JOURS ─────────────────────────────────────────────────────
# dénombrer les syllabes, la syllabe du début       S1J1 S2J4 S3J2 S3J5
# rimes, mots qui se ressemblent                    S1J4 S2J1 S2J5 S3J4
# reconnaître une lettre, un mot en capitales       S1J2 S2J4 S3J4
# tracer des capitales, copier un mot, son prénom   S1J3 S1J5 S2J2 S2J3 S3J2 S3J3 S3J5
# s'initier à la cursive (vagues, ponts, boucles)   S1J1 S2J1 S3J1
# vocabulaire (catégories, contraires)              S1J2 S1J4 S2J2 S3J1
# comprendre une histoire, la remettre en ordre     S1J3 S1J5 S2J3 S2J5 S3J3
# Laissés de côté : raconter, réciter, épeler (à l'oral) ; la correspondance capitales,
# script, cursive (travaillée en Grande section).
#
# USAGE : python manim/cahier_mf_ms.py [s2j3 | s2j3c]   (l'essai montre la page de langage)

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_ms_vacances as MS  # noqa: E402
import cahier_maternelle as MT  # noqa: E402
from cahier_langage_maternelle import (  # noqa: E402
    capitales, copier, famille, graphisme, histoire, intrus, lancer, lettres, meme_debut, ordre, pareil, prenom, q,
    questions, relier, relier_rimes, rimes, syllabes,
)

JD = MS.JD

LANGAGE = [
    # syllabes · des vagues
    JD(1, 1, "je frappe les mots",
       syllabes("🦆 🐱 🐌"),
       graphisme("vagues", "Suis les vagues, puis continue seul.", "⛵", "🦆", "🐟", n=5)),
    # reconnaître le O · une catégorie
    JD(1, 2, "la lettre O",
       lettres("O", "OTOAOILO"),
       famille("Entoure les animaux qui volent.", "🦋 🐝 🦉", "🐢 🐌 🐰", graine=5)),
    # une histoire · I, L, T
    JD(1, 3, "la grenouille",
       histoire("La grenouille voit un papillon. Hop ! Elle saute pour l'attraper… et plouf, elle tombe dans l'eau. "
                "Le papillon s'envole. La grenouille éclate de rire.",
                q("Qui s'envole ?", "🐸 🐟 🦋", "🦋"), q("Comment est la grenouille à la fin ?", "😢 😀 😠", "😀")),
       capitales("ILT")),
    # rimes · l'intrus
    JD(1, 4, "ça rime",
       rimes("⛵ 🎂 🐰 🌙", "🐑 🐱 🐟 🔑"),
       intrus(("🐸 🐢 🚲 🐟", "🚲"), ("🧦 👖 👕 🍋", "🍋"))),
    # une histoire en trois images · son prénom
    JD(1, 5, "la journée d'Adam",
       ordre("Le matin, Adam mange un bol de céréales. L'après-midi, il joue au ballon dans l'herbe. "
             "Le soir, tout sale, il prend un bon bain.", ["🥣", "⚽", "🛁"], (1, 2, 0)),
       prenom("Copie ton prénom en capitales.", "Écris la même chose :")),
    # relier les rimes · des ponts
    JD(2, 1, "les rimes",
       relier_rimes((1, 2, 0), "⚽ 🍋", "🐰 🎄", "🚲 🎁"),
       graphisme("ponts", "Suis les bonds, puis continue seul.", "⚽", "🐰", "🦘", n=6)),
    # E, H · les contraires
    JD(2, 2, "les contraires",
       capitales("EH"),
       relier("Relie les contraires.", (2, 0, 1), "🔥 ❄️", "😀 😢", "☀️ 🌙", noms=False)),
    # une histoire · copier un mot
    JD(2, 3, "la pluie au parc",
       histoire("Au parc, Inès fait du vélo. Il se met à pleuvoir ! Vite, elle s'abrite sous un arbre. "
                "Son papa arrive avec un grand parapluie.",
                q("Où Inès s'abrite-t-elle ?", "🏠 🌳 🚗", "🌳"), q("Qu'apporte son papa ?", "☂️ 🧢 ⚽", "☂️")),
       copier(("🏍️", "MOTO"))),
    # syllabes · reconnaître le A
    JD(2, 4, "la lettre A",
       syllabes("⚽ 🦋 🐺"),
       lettres("A", "AHAVMAEA")),
    # une histoire en trois images · des mots qui se ressemblent
    JD(2, 5, "l'oreille fine",
       ordre("Au parc, Jade fait d'abord du vélo. Ensuite, elle mange une glace sur un banc. "
             "Enfin, elle rentre à la maison.", ["🚲", "🍦", "🏠"], (2, 0, 1)),
       questions(q("Où est le bateau ?", "🎂 🏰 ⛵", "⛵"), q("Où est le pain ?", "✋ 🍞 🚆", "🍞"),
                 consigne="Écoute bien. Entoure le bon dessin.")),
    # une catégorie · des boucles
    JD(3, 1, "les fruits",
       famille("Entoure les fruits.", "🍎 🍌 🍓 🍐", "🥖 🧀 🥚 🥕", graine=3),
       graphisme("boucles", "Suis les boucles, puis continue seul.", "🥄", "🍝", "🥣", n=7)),
    # le même début · copier un mot
    JD(3, 2, "le début du mot",
       meme_debut("⚽ 🍌 🐟 🌙", "🦆 🤖 🎁 🐭"),
       copier(("🥝", "KIWI"))),
    # une histoire · O, A, M
    JD(3, 3, "la soupe de Malo",
       histoire("Malo fait la soupe avec sa grand-mère. Il lave les carottes, elle les coupe. "
                "C'est cuit ! Malo goûte trop vite : « Aïe, ça brûle ! »",
                q("Que lave Malo ?", "🍎 🥕 🍋", "🥕"), q("Comment est la soupe ?", "❄️ 🔥", "🔥")),
       capitales("OAM")),
    # rimes · retrouver un mot
    JD(3, 4, "je retrouve le mot",
       rimes("🐭 🍎 🐜 🐢", "🐺 🥚 🥕 🦉"),
       pareil("Entoure le même mot que le premier.",
              ("capitale:RIZ", "capitale:ROI capitale:RIZ capitale:NEZ", "capitale:RIZ"),
              ("capitale:LAIT", "capitale:LAIT capitale:LOUP capitale:SEL", "capitale:LAIT"))),
    # syllabes · son prénom
    JD(3, 5, "le grand chef des mots",
       syllabes("🍞 🍍 🍋"),
       prenom("Écris ton prénom en capitales.", "Écris la même chose :")),
]

C = MS.CAHIER
CAHIER = {
    **C,
    "sais_faire": {
        1: C["sais_faire"][1] + [("👏", "Je frappe les syllabes."), ("✏️", "J'écris I, L et T.")],
        2: C["sais_faire"][2] + [("👂", "J'entends les rimes."), ("🔤", "Je reconnais O et A.")],
        3: C["sais_faire"][3] + [("📖", "Je comprends une histoire."), ("✏️", "J'écris mon prénom.")],
    },
    "conseils": [
        "Votre enfant ne lit pas encore : lisez-lui la consigne. Il montre d'abord, puis il entoure ou écrit.",
        "Une feuille par jour : les maths devant, le langage derrière. On peut garder un côté pour demain.",
        "En maths, sortez de vrais objets : mettre la table, partager des gâteaux. À 4 ans, on va jusqu'à 6.",
        "Pour les rimes et les syllabes, dites le mot lentement, à voix haute : c'est un jeu d'oreille.",
        "Dites le nom de la lettre quand il l'écrit. Une capitale se trace de haut en bas, de gauche à droite.",
        "Il se trompe ? On recommence ensemble.",
    ],
}

if __name__ == "__main__":
    lancer(CAHIER, LANGAGE, lambda: MT.couverture(CAHIER), sys.argv[1] if len(sys.argv) > 1 else "")
