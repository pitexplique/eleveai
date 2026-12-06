# equadiff_cafe_short_en.py
# EleveAI — Grade 12 Math — short S1 « The cooling coffee » (9:16), version ANGLAISE (06/12/2026).
# Hérite de equadiff_cafe_short.py ; anglais.py traduit textes, formules et mots-repères.
# Voix : manim/voix/terminale-equadiff-cafe-short-en.json ; marques : equadiff_cafe_short_en_marques.json.
# python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/equadiff_cafe_short_en.py EquadiffCafeShortEn -o eleveai-maths-terminale-equadiff-cafe-short-en --media_dir manim/scripts/terminale/media-equadiff-cafe-short-en

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import anglais  # noqa: E402
import equadiff_cafe_short as fr  # noqa: E402
import exp_commun  # noqa: E402

TEXTES = {
    "Le café qui refroidit": "The cooling coffee",
    "chaud": "hot", "tiède": "lukewarm",
    "finissent tous": "all end up", "à la même température.": "at the same temperature.",
    "Laquelle ?": "Which one?", "Et pourquoi ?": "And why?",
    "plus il est chaud,": "the hotter it is,", "plus il refroidit vite": "the faster it cools",
    "pièce : 20 °C": "room: 20 °C",
    "t (min)": "t (min)", "à 20 °C :": "at 20 °C:",
    "la solution constante": "the constant solution",
    "Une soupe à 90 °C,": "A soup at 90 °C,", "dans la même pièce.": "in the same room.",
    "Vers quelle température ?": "Toward which temperature?",
    "20 °C : la température de la pièce": "20 °C: the room temperature",
    "soupe": "soup",
    "B : tout ne finit pas à 0 !": "B: not everything ends at 0!",
    "C : la soupe refroidit !": "C: the soup cools down!",
    "Et toi ?": "What about you?",
    "Boisson glacée à 5 °C :": "Iced drink at 5 °C:",
    "elle monte ou elle descend ?": "does it go up or down?",
    "Vers combien ?": "Toward what value?",
}

EXTRAITS = {
    "Tous les cafés": "All the coffees", "chauds ou tièdes": "hot or lukewarm", "tièdes": "lukewarm",
    "finissent": "end up", "Laquelle": "Which one", "Et pourquoi": "And why",
    "Le café refroidit": "The coffee cools", "plus chaud que la pièce": "compared to the room",
    "20. La pièce": "20. The room", "20 degrés. Regarde": "20 degrees. Look", "Regarde les courbes": "Look at the curves",
    "80 degrés": "80 degrees", "celui à 50": "the one at 50", "50, tous": "50, all",
    "la même droite": "the same line", "20. C'est": "20. It is", "la solution constante": "the constant solution",
    "la dérivée est nulle": "the derivative is zero", "ne bouge plus": "stops changing",
    "90 degrés, dans": "90 degrees, in", "dans la même": "in the same", "Vers quelle": "Toward which",
    "comme tous les cafés": "like all the coffees", "la température de la pièce": "the room temperature",
    "0. La": "0. Answer",
    "Et une boisson": "And an iced drink", "5 degrés": "5 degrees", "elle monte": "does it go up",
    "Et vers combien": "And toward what",
}

anglais.activer_serie(TEXTES, EXTRAITS, modules=[fr, exp_commun])


class EquadiffCafeShortEn(anglais.EnMixin, fr.EquadiffCafeShort):
    fichier_marques = "equadiff_cafe_short_en_marques.json"
    nom_voix = "terminale-equadiff-cafe-short-en"
