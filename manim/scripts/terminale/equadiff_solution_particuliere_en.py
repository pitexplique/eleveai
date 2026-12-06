# equadiff_solution_particuliere_en.py
# EleveAI — Grade 12 Math — E4 « Checking a particular solution », version ANGLAISE (06/12/2026).
# Hérite de equadiff_solution_particuliere.py ; anglais.py traduit textes, formules et mots-repères.
# Voix : manim/voix/terminale-equadiff-solution-particuliere-en.json ; marques : equadiff_solution_particuliere_en_marques.json.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import anglais  # noqa: E402
import equadiff_solution_particuliere as fr  # noqa: E402
import exp_commun  # noqa: E402

anglais.AUTORISES.add("Théo")

TEXTES = {
    "Une seule solution suffit-elle": "Is one single solution enough",
    "pour les trouver toutes ?": "to find them all?",
    "Vérifier une solution particulière": "Checking a particular solution",
    "biologiste": "biologist",
    "arrive de moins en moins vite": "flows in more and more slowly",
    "l'eau s'en débarrasse peu à peu": "the water gets rid of it little by little",
    "Quelle quantité de polluant, jour après jour ?": "How much pollutant, day after day?",
    "Le modèle": "The model",
    "q : la quantité de polluant (kg)": "q: the amount of pollutant (kg)",
    "t : le temps (jours)": "t: the time (days)",
    "l'étang nettoie": "the pond cleans", "le polluant arrive": "the pollutant flows in",
    "pas une constante !": "not a constant!", "ne marche pas ici !": "does not work here!",
    "Le théorème": "The theorem",
    "si g est une solution particulière de  y′ = ay + f": "if g is a particular solution of  y′ = ay + f",
    "alors toutes les solutions :": "then all the solutions:",
    "C réel": "C real",
    "→ il suffit d'en trouver UNE seule": "→ finding just ONE is enough",
    "→ et d'y ajouter les solutions de  y′ = ay": "→ and adding the solutions of  y′ = ay",
    "est-elle solution de": "is it a solution of",
    "oui": "yes", "non": "no", "seulement en": "only at",
    "égal pour tout x": "equal for every x",
    "B : oublie de calculer": "B: forgets to compute", "C : rien ne dépend de x": "C: nothing depends on x",
    "t (jours)": "t (days)",
    "Revenons à Théo": "Back to Théo",
    "on dérive un produit :  (uv)′ = u′v + uv′": "product rule:  (uv)′ = u′v + uv′",
    "g est solution": "g is a solution",
    "toutes les solutions :": "all the solutions:",
    "On ajoute C e^{ax}, avec le a de l'équation.": "Add C e^{ax}, with the a of the equation.",
    "pas une simple constante": "not a simple constant",
    "pas C fois g": "not C times g",
    "Pour Théo :  a = −1": "For Théo:  a = −1",
    "g(x) = x, solution de": "g(x) = x, a solution of",
    "Quelles solutions ?": "All the solutions?",
    "on ajoute  C e^{−x}": "add  C e^{−x}",
    "A : une simple constante": "A: a simple constant",
    "B : erreur de signe pour a": "B: wrong sign for a",
    "On calcule g′(x).": "Compute g′(x).",
    "On montre que g′(x) = a g(x) + f(x), pour tout x.": "Show that g′(x) = a g(x) + f(x), for every x.",
    "Les solutions sont les x ↦ g(x) + C e^{ax},  C réel.": "The solutions are the x ↦ g(x) + C e^{ax},  C real.",
    "Au bac : trois lignes": "On the exam: three lines",
    "Montre que  g(x) = 2x + 1": "Show that  g(x) = 2x + 1",
    "est solution de  y′ = −y + 2x + 3.": "is a solution of  y′ = −y + 2x + 3.",
    "Puis donne toutes les solutions.": "Then give all the solutions.",
    "une solution particulière g suffit :": "one particular solution g is enough:",
    "on ajoute C e^{ax},": "add C e^{ax},",
    "jamais une simple constante": "never a simple constant",
    "Vérifier une solution :": "To check a solution:",
    "on dérive et on remplace": "differentiate and substitute",
}

EXTRAITS = {
    "Vérifier": "Checking", "Une seule": "Is one single", "pour les trouver": "to find them all",
    "Voici Théo": "Meet Théo", "Il est biologiste": "He is a biologist", "Un polluant arrive": "A pollutant flows",
    "de moins en moins vite": "more and more slowly", "pendant que l'eau": "while the water",
    "peu à peu": "little by little", "jour après jour": "day after day",
    "Le modèle": "The model", "10 e puissance moins t. q est": "10 e to the minus t. q is",
    "q est la quantité": "q is the amount", "et t le temps": "and t the time", "Le moins q": "The minus q",
    "10 e puissance moins t, c'est": "10 e to the minus t is", "Ce n'est pas une constante": "It is not a constant",
    "la formule de": "the formula for", "ne marche pas": "does not work",
    "Le théorème": "The theorem", "Si g est": "If g is", "alors toutes": "then all",
    "g plus C fois": "g plus C times", "avec C réel": "with C real", "Il suffit donc": "So it is enough",
    "et d'y ajouter": "and to add",
    "3 est-elle": "3: is it", "est-elle": "is it", "6 ? A": "6? A", "seulement": "only", "0. Mets": "0. Pause",
    "est nulle": "is zero", "0 aussi": "0 too", "égal pour tout x": "equal for every x",
    "Revenons à Théo": "Back to Théo", "10 t e puissance moins t. On": "10 t e to the minus t. Differentiate",
    "On dérive un produit": "Differentiate a product", "10 t e puissance moins t. Soit": "10 t e to the minus t. That is",
    "10 e puissance moins t : g": "10 e to the minus t: g", "g est solution": "g is a solution",
    "Donc toutes": "So all", "C e puissance moins t.": "C e to the minus t.",
    "C e puissance a x, avec": "C e to the a x, with", "Pas une simple": "Not a simple", "constante C": "constant C",
    "Et pas": "And not", "C fois g": "C times g", "1 : on ajoute": "1: you add",
    "C e puissance moins t": "C e to the minus t",
    "solution particulière": "particular solution", "1. Quelles": "1. What", "Quelles sont": "What are",
    "C fois": "C times", "e puissance x": "e to the x", "plus x. C": "plus x. C",
    "e puissance moins x": "e to the minus x", "plus x. Mets": "plus x. Pause",
    "1, et moins": "1, and minus", "1. Ici": "1. Here", "C e puissance moins x": "C e to the minus x",
    "Au bac": "On the exam", "Un : on calcule": "One: compute", "Deux : on montre": "Two: show",
    "Trois : on conclut": "Three: conclude",
    "1 est solution": "1 is a solution", "3. Puis": "3. Then", "Puis donne": "Then give",
    "2. Et moins": "2. And minus", "2 aussi": "2 too", "Donc g est solution": "So g is a solution",
    "1 : les solutions": "1: the solutions", "C e puissance moins x.": "C e to the minus x.",
    "on dérive et on remplace": "differentiate and substitute", "Une solution particulière": "One particular solution",
    "Et on ajoute": "And you add",
}

anglais.activer_serie(TEXTES, EXTRAITS, modules=[fr, exp_commun])


class EquadiffSolutionParticuliereTerminaleEn(anglais.EnMixin, fr.EquadiffSolutionParticuliereTerminale):
    fichier_marques = "equadiff_solution_particuliere_en_marques.json"
    nom_voix = "terminale-equadiff-solution-particuliere-en"
