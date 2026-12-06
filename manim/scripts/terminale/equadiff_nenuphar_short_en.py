# equadiff_nenuphar_short_en.py
# EleveAI — Grade 12 Math — short S2 « The doubling water lily » (9:16), version ANGLAISE (06/12/2026).
# Hérite de equadiff_nenuphar_short.py ; anglais.py traduit textes, formules et mots-repères.
# Voix : manim/voix/terminale-equadiff-nenuphar-short-en.json ; marques : equadiff_nenuphar_short_en_marques.json.
# python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/equadiff_nenuphar_short_en.py EquadiffNenupharShortEn -o eleveai-maths-terminale-equadiff-nenuphar-short-en --media_dir manim/scripts/terminale/media-equadiff-nenuphar-short-en

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import anglais  # noqa: E402
import equadiff_nenuphar_short as fr  # noqa: E402
import exp_commun  # noqa: E402

TEXTES = {
    "Le nénuphar qui double": "The doubling water lily",
    "il double chaque jour": "it doubles every day",
    "jour 30 :": "day 30:", "tout l'étang": "the whole pond",
    "La moitié :": "Half:", "quel jour ?": "which day?",
    ": double chaque jour": ": doubles every day",
    "jours": "days", "surface": "area",
    "Quel jour couvrait-il": "On which day did it cover",
    "la moitié de l'étang ?": "half of the pond?",
    "jour 29": "day 29", "jour 15": "day 15", "jour 28": "day 28", "jour 30": "day 30",
    "il double en un jour": "it doubles in one day",
    "tout": "full",
    "B : la croissance n'est pas régulière": "B: the growth is not steady",
    "C : un jour de trop": "C: one day too many",
    "Et toi ?": "What about you?",
    "Le quart de l'étang :": "A quarter of the pond:",
}

EXTRAITS = {
    "Un nénuphar": "A water lily", "double sa surface": "doubles its area", "30 jours": "30 days",
    "il couvre tout": "it covers the whole", "Quand en couvrait": "When did it",
    "00-accroche|la moitié": "half of it",
    "S prime égale a S": "S prime equals a S", "Donc S de t": "So S of t", "2 : la surface": "2: the area",
    "double chaque jour": "doubles every day", "Regarde": "Look", "presque rien": "almost nothing",
    "puis tout": "then everything",
    "Quel jour": "On which day", "02-question|la moitié": "half of the pond",
    "Il double en un jour": "It doubles in one day", "la moitié la veille": "half the day before",
    "puis tout l'étang": "then the whole pond",
    "Et le quart": "And a quarter", "quel jour": "which day",
}

anglais.activer_serie(TEXTES, EXTRAITS, modules=[fr, exp_commun])


class EquadiffNenupharShortEn(anglais.EnMixin, fr.EquadiffNenupharShort):
    fichier_marques = "equadiff_nenuphar_short_en_marques.json"
    nom_voix = "terminale-equadiff-nenuphar-short-en"
