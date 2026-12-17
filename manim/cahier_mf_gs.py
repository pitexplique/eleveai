# « Mon cahier de vacances de Grande section », MATHS ET FRANÇAIS (5 ans, vers le CP) : 15 feuilles,
# maths au recto (cahier_gs_vacances.py, inchangé), langage au verso, trois jeux au plus par page.
# Règles et jeux : cahier_langage_maternelle.py. Programme du cycle 1, colonne « à partir de 5 ans » ;
# au CP : lib/tutor-v4/knowledge/francais/cp (conscience_phonologique, grapheme_phoneme, copie).
#
# ── LES OBJECTIFS → JOURS ─────────────────────────────────────────────────────
# premier son, ou son entendu : a S1J1, i S1J2, o S1J4, é S1J5, u S2J1, s S2J2, f S2J3,
#                               ch S2J5, l S3J1, m S3J2, r S3J3
# syllabes (dénombrer, même début)           S1J1 S2J1 S3J3
# rimes (trouver, intrus)                    S1J3 S2J3 S3J4
# lettres (première lettre, trois écritures) S1J3 S1J4 S2J4 S3J1 S3J4
# encoder (la voyelle, la première lettre)   S2J4 S3J4
# cursive (lettre, syllabe, mot, phrase)     tous les jours, sauf S3J4
# comprendre une histoire lue                S1J2 S1J5 S2J2 S2J5 S3J2 S3J5
# Laissés de côté : raconter, réciter, dicter à l'adulte (à l'oral) ; enlever ou inverser une
# syllabe (à l'oral) ; les sons v, j, z (leurs lettres ne sont pas encore tracées en cursive).
#
# USAGE : python manim/cahier_mf_gs.py [s2j3 | s2j3c]   (l'essai montre la page de langage)

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_gs_vacances as GS  # noqa: E402
from cahier_langage_maternelle import (  # noqa: E402
    cursive, ecritures, histoire, intrus_rime, lancer, meme_debut, premiere_lettre, q, rimes, son, syllabes, trous,
)

JD = GS.JD

LANGAGE = [
    # ── Semaine 1 : à la ferme ──
    JD(1, 1, "j'entends « a »",
       son("a", "🍍 🌙 🐝 🐟 🌳 🔑"),
       syllabes("🐷 🐱 🐘"),
       cursive("a", 3)),
    JD(1, 2, "la ferme se réveille",
       histoire("Ce matin, le coq a mal à la gorge : il ne chante pas. Tout le monde dort encore. "
                "Alors le chien aboie très fort. Les vaches et les poules se réveillent !",
                q("Qui a mal à la gorge ?", "🐶 🐓 🐮", "🐓"), q("Qui réveille la ferme ?", "🐓 🐔 🐶", "🐶")),
       son("i", "🐭 🐔 🛏️ 🥝 🐺 ⚽", partout=True),
       cursive("i", 3)),
    JD(1, 3, "ça rime à la ferme",
       rimes("🐑 🐴 🐷 🦆", "🐱 🐼 🐶 🐢"),
       ecritures("a", "i", "r"),
       cursive("o", 3)),
    JD(1, 4, "j'entends « o »",
       son("o", "🚲 🐰 🏍️ 🍓 🤖 🛏️", partout=True),
       premiere_lettre(("🍍", "AOI"), ("🍊", "EOA")),
       cursive("la", 2)),
    JD(1, 5, "l'écharpe du mouton",
       histoire("On a coupé la laine du mouton : il a froid. La souris lui tricote une écharpe. "
                "Elle est si longue que la souris dort dedans, bien au chaud !",
                q("Qui a froid ?", "🐭 🐑 🐷", "🐑"), q("Que tricote la souris ?", "🧤 🧦 🧣", "🧣")),
       son("é", "🐘 🌙 ⭐ 🐑 🐿️ 🍎"),
       cursive("lune")),
    # ── Semaine 2 : le jardin et le marché ──
    JD(2, 1, "j'entends « u »",
       son("u", "🐢 🐺 🌙 🍎 🚌 🦉", partout=True),
       syllabes("🍋 🍄 🌸"),
       cursive("m", 3)),
    JD(2, 2, "le tournesol de Nino",
       histoire("Nino plante une graine et l'arrose chaque matin. Un jour, un escargot mange les feuilles ! "
                "Nino le pose plus loin, dans l'herbe. En été, un grand tournesol fleurit.",
                q("Qui mange les feuilles ?", "🐰 🐦 🐌", "🐌"), q("Qu'est-ce qui a poussé ?", "🌻 🌳 🍄", "🌻")),
       son("s", "☀️ 🐰 🥗 🐍 🍎 🤖"),
       cursive("si", 2)),
    JD(2, 3, "j'entends « f »",
       son("f", "🔥 🐱 🌸 🍌 🍓 🐢"),
       intrus_rime("🎂 🏰 🍎 🔨", "🍇 🍌 🎄 🍞"),
       cursive("fil")),
    JD(2, 4, "les trois écritures",
       ecritures("e", "m", "s"),
       trous("Écris la lettre qui manque : A, O ou I.", ("🏍️", "MOTO", "O"), ("🦙", "LAMA", "A"), ("🥝", "KIWI", "I")),
       cursive("salade")),
    JD(2, 5, "j'entends « ch »",
       histoire("Au marché, Zoé veut des cerises. Il n'y en a plus ! Elle choisit des fraises. "
                "En chemin, elle en mange une, puis deux… Oh ! Le panier est vide.",
                q("Que choisit Zoé ?", "🍒 🍓 🍇", "🍓"), q("Qui a mangé les fraises ?", "🐦 🐶 👧", "👧")),
       son("ch", "🐱 🍋 🏰 🍄 🐢 🐴"),
       cursive("chat")),
    # ── Semaine 3 : en voyage ──
    JD(3, 1, "j'entends « l »",
       son("l", "🛏️ 🐺 🚆 🌙 🎩 🐰"),
       premiere_lettre(("🏍️", "SLM"), ("🤖", "RMF")),
       cursive("lit")),
    JD(3, 2, "le sac de Lucas",
       histoire("Lucas prend le train pour la montagne. Il a ses gants et son écharpe. "
                "Mais où est son sac ? Il l'a oublié sur le quai ! Ouf, une dame le lui rapporte.",
                q("Où va Lucas ?", "🏝️ ⛰️ 🏰", "⛰️"), q("Qu'a-t-il oublié ?", "🎒 🧤 🧣", "🎒")),
       son("m", "🏠 🐟 🏍️ 🍎 ✋ 🚲"),
       cursive("moto")),
    JD(3, 3, "j'entends « r »",
       son("r", "🤖 🐟 🦊 🍇 🐱 🦈"),
       meme_debut("🎄 🐺 🥗 🚲", "🦆 🎁 🍋 🐭"),
       cursive("rue")),
    JD(3, 4, "les mots du voyage",
       ecritures("lune", "moto", "train", colonnes=("capitale", "cursive"), consigne="Relie le même mot."),
       trous("Écris la première lettre : F, L ou M.", ("🐺", "LOUP", "L"), ("🔥", "FEU", "F"), ("🐑", "MOUTON", "M")),
       rimes("🚆 🏠 🐰 🌙", "🐘 🦷 🍎 🔑")),
    JD(3, 5, "prêt pour le CP",
       histoire("Mina est en bateau avec son papi. Un dauphin saute tout près ! Elle veut faire une photo, "
                "mais il a déjà plongé. Alors, le soir, elle le dessine.",
                q("Quel animal a sauté ?", "🦀 🐬 🐢", "🐬"), q("Que prend Mina le soir ?", "🖍️ 📷 🎣", "🖍️")),
       cursive("le train part", rangs=3, haut=1250)),
]

S = GS.SAIS_FAIRE
CAHIER = {
    "cle": "gs", "nom": "Grande section", "jours": GS.JOURS, "semaines": GS.SEMAINES,
    "pret": "Je suis prêt, je suis prête pour le CP !",
    "sais_faire": {
        1: S[1] + [("👂", "J'entends « a », « i », « o », « é »."), ("✏️", "J'écris « la » et « lune ».")],
        2: S[2] + [("👂", "J'entends « u », « s », « f », « ch »."), ("🔤", "Je connais trois écritures.")],
        3: S[3] + [("👂", "J'entends « l », « m », « r »."), ("✏️", "J'écris une phrase en cursive.")],
    },
    "conseils": [
        "Votre enfant ne lit pas encore : lisez-lui la consigne à voix haute. Il montre, entoure, écrit.",
        "Une feuille par jour : les maths devant, le langage derrière. On peut garder un côté pour demain.",
        "En maths, comptez de vrais objets. Pas de signe + ni = : on dit « 3 et 2, ça fait 5 ».",
        "En langage, dites le SON, pas le nom de la lettre : « mmm » pour M, « sss » pour S. Faites durer le son.",
        "En cursive, il part du point vert. Trois belles lettres valent mieux que dix.",
        "Il se trompe ? On redit le mot lentement, ensemble.",
    ],
}

if __name__ == "__main__":
    lancer(CAHIER, LANGAGE, GS.couverture, sys.argv[1] if len(sys.argv) > 1 else "")
