# equadiff_y_prime_ay_en.py
# EleveAI — Grade 12 Math — E2 « Solving y′ = ay », version ANGLAISE (06/12/2026, premier essai).
# La scène HÉRITE de la française (equadiff_y_prime_ay.py) : mêmes écrans, mêmes animations.
# anglais.py traduit au vol chaque texte, chaque formule et chaque mot-repère de la voix.
# Voix : manim/voix/terminale-equadiff-y-prime-ay-en.json ; marques : equadiff_y_prime_ay_en_marques.json.
#
# python -m manim render -qh --disable_caching manim/scripts/terminale/equadiff_y_prime_ay_en.py EquadiffYPrimeAyTerminaleEn -o eleveai-maths-terminale-equadiff-y-prime-ay-en --media_dir manim/scripts/terminale/media-equadiff-y-prime-ay-en

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import anglais  # noqa: E402
import equadiff_y_prime_ay as fr  # noqa: E402
import exp_commun  # noqa: E402

TEXTES = {
    "Quelles fonctions ont une dérivée": "Which functions have a derivative",
    "proportionnelle à elles-mêmes ?": "proportional to themselves?",
    "Résoudre y′ = ay": "Solving y′ = ay",
    "analyste en": "cybersecurity", "cybersécurité": "analyst",
    "vitesse de propagation": "spreading speed",
    "= la moitié des ordinateurs touchés": "= half the computers hit",
    "ordinateurs": "computers",
    "Traduisons": "Let's translate",
    "y(t) = ordinateurs infectés": "y(t) = infected computers",
    "au bout de t heures": "after t hours",
    "vitesse = la dérivée y′(t)": "speed = the derivative y′(t)",
    "L'inconnue n'est pas un nombre :": "The unknown is not a number:",
    "c'est une FONCTION": "it is a FUNCTION",
    "→ toutes les fonctions qui conviennent": "→ all the functions that work",
    "Le théorème": "The theorem",
    "C : un réel quelconque": "C: any real number",
    "une courbe pour chaque C": "one curve for each C",
    "Vérifions :": "Let's check:",
    "Quelles sont les solutions de": "What are the solutions of",
    "y′ = −2y  ?": "y′ = −2y?",
    "2y′ − 5y = 0  ?": "2y′ − 5y = 0?",
    "A : le signe moins est perdu": "A: the minus sign is lost",
    "C : a doit aller dans l'exposant": "C: a must go in the exponent",
    "Revenons à Nora": "Back to Nora",
    "au départ : 100 ordinateurs": "at the start: 100 computers",
    "≈ 272 ordinateurs": "≈ 272 computers",
    "Voilà le piège !": "Here's the trap!",
    "On lit a seulement quand y′ est seul.": "You read a only when y′ is alone.",
    "4y passe de l'autre côté": "4y moves to the other side",
    "On isole y′ :": "Isolate y′:",
    "A : oublie de diviser par 2": "A: forgets to divide by 2",
    "B : erreur de signe en passant 5y": "B: sign error when moving 5y",
    "Au bac : trois lignes": "On the exam: three lines",
    "On écrit l'équation sous la forme y′ = ay, et on donne a.": "Write the equation in the form y′ = ay, and give a.",
    "D'après le cours, les solutions sont les x ↦ C e^{ax},": "From the course: the solutions are the x ↦ C e^{ax},",
    "où C est un réel quelconque.": "where C is any real number.",
    "Résous  y′ = −0,5 y": "Solve  y′ = −0.5 y",
    "Puis trouve la solution": "Then find the solution",
    "qui vaut 4 en 0 :  y(0) = 4": "that equals 4 at 0:  y(0) = 4",
    "Elle décroît, car a < 0.": "It decreases, because a < 0.",
    "y′ = ay  ⟺  y(x) = C e^{ax},  C réel": "y′ = ay  ⟺  y(x) = C e^{ax},  C real",
    "on isole y′ avant de lire a": "isolate y′ before reading a",
    "a > 0 : elles s'éloignent de 0": "a > 0: they move away from 0",
    "a < 0 : elles se rapprochent de 0": "a < 0: they get closer to 0",
}

EXTRAITS = {
    "Résoudre": "Solving", "Quelles fonctions": "Which functions", "proportionnelle": "proportional",
    "Voici Nora": "Meet Nora", "analyste en cybersécurité": "cybersecurity analyst",
    "Un virus": "A computer virus", "se propage": "is spreading", "Plus il y a": "The more computers",
    "plus ils en infectent": "the more others", "À chaque instant": "At every moment",
    "vaut la moitié": "equals half",
    "Traduisons": "Let's translate", "On note": "Let y of t", "au bout de t heures": "after t hours",
    "La vitesse": "The speed", "0,5 y. L'inconnue": "0.5 y. The unknown", "L'inconnue": "The unknown",
    "c'est une fonction": "it is a function", "On cherche toutes": "We are looking for all",
    "Le théorème": "The theorem", "sont les fonctions": "are the functions", "réel quelconque": "any real number",
    "une infinité": "infinitely many", "une pour chaque": "one for each", "Vérifions": "Let's check",
    "la dérivée de C": "the derivative of C", "c'est C fois a": "is C times a", "soit a fois y": "that is, a times y",
    "Quelles sont": "What are", "2 y ?": "2 y?",
    "2 : les solutions": "2: the solutions", "2x. La": "2x. Answer",
    "La réponse A": "Answer A", "La réponse B": "Answer B", "La réponse C": "Answer C",
    "Revenons à Nora": "Back to Nora", "0,5 y : ici": "0.5 y: here", "0,5. Donc": "0.5. So",
    "Donc y de t": "So y of t", "Au départ": "At the start", "100 ordinateurs": "100 computers",
    "1, donc C": "1, so C", "donc C égale 100": "so C equals 100", "Au bout de 2 heures": "After 2 hours",
    "y de 2 égale": "y of 2 equals", "272 ordinateurs": "272 computers",
    "Voilà le piège": "Here's the trap", "On lit a": "You read a", "3 y prime égale y": "3 y prime equals y",
    "on divise": "first divide", "un tiers de y": "one third of y", "Donc a vaut": "So a is", "pas 3": "not 3",
    "0, on fait": "0, move", "égale moins 4 y": "equals minus 4 y", "donc a égale moins 4": "so a equals minus 4",
    "0 ? A": "0? A", "C fois": "C times", "5x. B": "5x. B", "2,5 x. C": "2.5 x. C", "2,5 x. Mets": "2.5 x. Pause",
    "On isole": "Isolate", "5 y, donc": "5 y, so", "2,5 y. Ici": "2.5 y. Here", "2,5 x. La": "2.5 x. Answer",
    "Au bac": "On the exam", "Un : on écrit": "One: write", "Deux : on cite": "Two: quote",
    "Trois : on précise": "Three: state",
    "0,5 y. Puis": "0.5 y. Then", "Puis trouve": "Then find", "0. Mets": "0. Pause",
    "0,5 : les": "0.5: the", "les solutions sont": "the solutions are", "0 vaut 1": "0 equals 1",
    "4 : C": "4: C", "C égale 4": "C equals 4", "La solution est": "The solution is", "Elle décroît": "It decreases",
    "avec C réel": "with C real", "s'il est": "if it is", "s'en rapprochent": "get closer",
}

anglais.activer_serie(TEXTES, EXTRAITS, modules=[fr, exp_commun])


class EquadiffYPrimeAyTerminaleEn(anglais.EnMixin, fr.EquadiffYPrimeAyTerminale):
    fichier_marques = "equadiff_y_prime_ay_en_marques.json"
    nom_voix = "terminale-equadiff-y-prime-ay-en"
