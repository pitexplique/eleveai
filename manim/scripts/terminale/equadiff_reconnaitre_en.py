# equadiff_reconnaitre_en.py
# EleveAI — Grade 12 Math — E1 « Recognizing a differential equation », version ANGLAISE (06/12/2026).
# Hérite de equadiff_reconnaitre.py ; anglais.py traduit textes, formules et mots-repères.
# Voix : manim/voix/terminale-equadiff-reconnaitre-en.json ; marques : equadiff_reconnaitre_en_marques.json.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import anglais  # noqa: E402
import equadiff_reconnaitre as fr  # noqa: E402
import exp_commun  # noqa: E402

anglais.AUTORISES.add("Chloé")

TEXTES = {
    "Et si l'inconnue d'une équation": "What if the unknown of an equation",
    "n'était pas un nombre ?": "was not a number?",
    "Reconnaître une équation différentielle": "Recognizing a differential equation",
    "météorologue": "meteorologist",
    "le lac": "the lake", "air": "air", "lac": "lake", "écart": "gap", "se refroidit": "cools down",
    "la formule ?": "the formula?",
    "Une équation différentielle": "A differential equation",
    "la fonction inconnue": "the unknown function", "sa dérivée": "its derivative", "relie": "links",
    "(une fonction)": "(a function)",
    "La définition": "The definition",
    "f solution": "f is a solution",
    "⟺  pour tout x,  f′(x) = ce que demande l'équation": "⟺  for every x,  f′(x) = what the equation requires",
    "Pour vérifier :": "To check:",
    "dériver": "differentiate", "remplacer": "substitute", "comparer": "compare",
    "Exemple :": "Example:",
    "Donc f est solution de": "So f is a solution of",
    "Laquelle de ces": "Which of these", "écritures est": "expressions is", "une équation": "a differential",
    "différentielle ?": "equation?",
    "y : une fonction": "y: a function", "y′ : sa dérivée": "y′: its derivative",
    "B : l'inconnue x est un nombre": "B: the unknown x is a number",
    "C : x est aussi un nombre": "C: x is a number too",
    "Revenons à Chloé": "Back to Chloé",
    "c'est une solution": "it is a solution",
    "L'égalité doit être vraie pour tout x, pas en un seul point.":
        "The equality must be true for every x, not at just one point.",
    "f n'est pas solution": "f is not a solution",
    "est-elle solution de": "is it a solution of",
    "oui": "yes", "non": "no", "seulement": "only", "en 0": "at 0",
    "A : oublie de dériver l'exposant": "A: forgets to differentiate the exponent",
    "B : en 0,  f′(0) = 3  et  2 f(0) = 2": "B: at 0,  f′(0) = 3  and  2 f(0) = 2",
    "On calcule f′(x).": "Compute f′(x).",
    "On calcule l'autre membre de l'équation avec f.": "Compute the other side of the equation with f.",
    "Pour tout x, les deux sont égaux : f est solution.": "For every x, both are equal: f is a solution.",
    "Au bac : trois lignes": "On the exam: three lines",
    "Montre que": "Show that", "est solution de": "is a solution of",
    "pour tout x : f est solution": "for every x: f is a solution",
    "Dans une équation différentielle,": "In a differential equation,",
    "l'inconnue est une fonction": "the unknown is a function",
    "Pour vérifier une solution :": "To check a solution:",
    "on dérive, on remplace, on compare": "differentiate, substitute, compare",
    "L'égalité doit être vraie": "The equality must be true",
    "pour tout x": "for every x",
}

EXTRAITS = {
    "Reconnaître": "Recognizing", "Et si": "What if", "n'était pas": "was not",
    "Voici Chloé": "Meet Chloé", "météorologue": "meteorologist", "Elle suit la température": "She tracks the temperature",
    "Elle ne connaît pas": "She does not know", "Mais elle sait": "But she knows",
    "plus le lac est chaud": "the warmer the lake", "par rapport à l'air": "compared to the air",
    "plus il se refroidit": "the faster it", "se refroidit vite": "cools down",
    "Une équation différentielle": "A differential equation", "une fonction inconnue y": "an unknown function y",
    "sa dérivée y prime": "its derivative y prime", "2 y. Ici": "2 y. Here", "un nombre x": "a number x",
    "c'est une fonction": "it is a whole function",
    "La définition": "The definition", "Une fonction f est solution": "A function f is a solution",
    "pour tout x": "for every x", "ce que demande": "what the equation requires", "Pour vérifier": "To check",
    "on dérive": "differentiate", "on remplace": "substitute", "on compare": "compare", "Exemple": "Example",
    "2x. Sa dérivée": "2x. Its derivative", "2x, soit": "2x, that is", "2 fois f de x. Donc": "2 times f of x. So",
    "Laquelle": "Which of these", "écritures": "expressions", "une équation": "a differential",
    "différentielle ?": "equation?", "2 y. B": "2 y. B", "0. C": "0. C", "0. Mets": "0. Pause",
    "une fonction y": "a function y",
    "Revenons à Chloé": "Back to Chloé", "15. Elle propose": "15. She suggests",
    "0,1 t. On dérive": "0.1 t. Differentiate", "0,1 t. On remplace": "0.1 t. Substitute",
    "0,1 t, ça fait": "0.1 t, that also", "0,1 t. Les deux": "0.1 t. Both", "c'est une solution": "it is a solution",
    "20 degrés": "20 degrees",
    "L'égalité": "The equality", "x au carré, et": "x squared, and", "2 x, et": "2 x, and",
    "2 x au carré. En": "2 x squared. At", "0. Mais": "0. But", "8. Donc": "8. So", "Donc f n'est pas": "So f is not",
    "3x est-elle": "3x: is it", "est-elle solution": "is it a solution", "2 y ? A": "2 y? A",
    "3x, soit": "3x, that is", "2 fois f. La": "2 times f. Answer",
    "Au bac": "On the exam", "Un : on calcule": "One: compute", "Deux : on calcule": "Two: compute",
    "Trois : on conclut": "Three: conclude",
    "Montre que": "Show that", "3x est solution": "3x is a solution", "est solution de": "is a solution of",
    "3 y. Mets": "3 y. Pause",
    "3x. Et moins": "3x. And minus", "3x : moins 15": "3x: minus 15", "3x. Pour tout": "3x. For every",
    "Pour tout x": "For every x",
    "Dans une équation": "In a differential", "Et l'égalité": "And the equality",
}

anglais.activer_serie(TEXTES, EXTRAITS, modules=[fr, exp_commun])


class EquadiffReconnaitreTerminaleEn(anglais.EnMixin, fr.EquadiffReconnaitreTerminale):
    fichier_marques = "equadiff_reconnaitre_en_marques.json"
    nom_voix = "terminale-equadiff-reconnaitre-en"
