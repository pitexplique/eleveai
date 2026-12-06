# equadiff_y_prime_ay_b_en.py
# EleveAI — Grade 12 Math — E3 « Solving y′ = ay + b », version ANGLAISE (06/12/2026).
# Hérite de equadiff_y_prime_ay_b.py ; anglais.py traduit textes, formules et mots-repères.
# Voix : manim/voix/terminale-equadiff-y-prime-ay-b-en.json ; marques : equadiff_y_prime_ay_b_en_marques.json.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import anglais  # noqa: E402
import equadiff_y_prime_ay_b as fr  # noqa: E402
import exp_commun  # noqa: E402

TEXTES = {
    "Vers quelle valeur toutes les": "Toward which value do all the",
    "solutions se rapprochent-elles ?": "solutions get closer?",
    "Résoudre y′ = ay + b": "Solving y′ = ay + b",
    "moniteur de": "skydiving", "parachutisme": "instructor",
    "poids": "weight", "freinage de l'air": "air drag", "vitesse": "speed",
    "vitesse limite ?": "terminal speed?",
    "Le modèle": "The model",
    "v : la vitesse (m/s)": "v: the speed (m/s)", "t : le temps (s)": "t: the time (s)",
    "accélère": "speeds up", "freine": "slows down",
    "de la forme  y′ = ay + b": "of the form  y′ = ay + b",
    "Le théorème": "The theorem",
    "C : un réel quelconque": "C: any real number",
    "−b/a : la solution constante": "−b/a: the constant solution",
    "sa dérivée :  (−b/a)′ = 0": "its derivative:  (−b/a)′ = 0",
    "Quelle est la solution constante de": "What is the constant solution of",
    "A : oublie un signe moins": "A: forgets a minus sign",
    "C : oublie de diviser par a": "C: forgets to divide by a",
    "Revenons à Hugo": "Back to Hugo",
    "La formule ne marche que si b est une constante.": "The formula only works if b is a constant.",
    "dépend de x !": "depends on x!",
    "pas de solution constante": "no constant solution",
    "→ on cherche une solution particulière": "→ look for a particular solution",
    "Toutes les solutions de": "All the solutions of",
    "→ vers quelle droite ?": "→ toward which line?",
    "B : erreur de signe": "B: sign error",
    "C : prend b au lieu de −b/a": "C: takes b instead of −b/a",
    "On identifie a et b, et on vérifie que a ≠ 0.": "Identify a and b, and check that a ≠ 0.",
    "On calcule la solution constante :  −b/a.": "Compute the constant solution:  −b/a.",
    "Les solutions sont les x ↦ C e^{ax} − b/a,  C réel.": "The solutions are the x ↦ C e^{ax} − b/a,  C real.",
    "Au bac : trois lignes": "On the exam: three lines",
    "Vers quelle vitesse tend celle de Hugo ?": "Toward which speed does Hugo's speed tend?",
    "Sa limite quand t → +∞ ?": "Its limit as t → +∞?",
    "Puis v(5) ?": "Then v(5)?",
    "c'est la solution constante": "it is the constant solution",
    "vitesse limite : 180 km/h": "terminal speed: 180 km/h",
    "a < 0 : toutes les solutions s'en rapprochent": "a < 0: all the solutions get closer to it",
    "si a ≠ 0 :": "if a ≠ 0:",
    "a = 2   et   b = −6": "a = 2   and   b = −6",
    "a = −0,2   et   b = 10": "a = −0.2   and   b = 10",
    "a < 0 :  C e^{−3x} → 0  en +∞": "a < 0:  C e^{−3x} → 0  at +∞",
}

EXTRAITS = {
    "Résoudre": "Solving", "Vers quelle": "Toward which", "se rapprochent": "get closer",
    "Voici Hugo": "Meet Hugo", "moniteur de parachutisme": "skydiving instructor",
    "Quand il saute": "When he jumps", "il accélère": "he speeds up", "Mais plus il va vite": "But the faster",
    "l'air le freine": "the air slows", "Au bout d'un moment": "After a while",
    "ne monte presque plus": "barely increases", "Hugo veut savoir": "Hugo wants to know",
    "Le modèle": "The model", "10. v est": "10. v is", "v est la vitesse": "v is the speed",
    "et t le temps": "and t the time", "Le 10 fait": "The 10 makes", "0,2 v freine": "0.2 v slows",
    "C'est une équation": "It is an equation", "0,2 et b": "0.2 and b",
    "Le théorème": "The theorem", "quand a n'est pas nul": "when a is not zero",
    "sont les fonctions": "are the functions", "avec C réel": "with C real",
    "la solution constante": "the constant solution", "sa dérivée est nulle": "its derivative is zero",
    "0 aussi": "0 too",
    "Quelle est": "What is", "6 ? A": "6? A",
    "6. Moins": "6. Minus", "3. On vérifie": "3. Let's check", "0, comme": "0, like",
    "La réponse A": "Answer A", "La réponse B": "Answer B", "La réponse C": "Answer C",
    "Revenons à Hugo": "Back to Hugo", "10. Moins": "10. Minus", "50. Les": "50. The", "50. Au": "50. At",
    "0. Donc": "0. So", "0, et C": "0, and C", "50. Donc v": "50. So v", "0,2 t.": "0.2 t.",
    "Voilà le piège": "Here's the trap", "La formule": "The formula", "3, le second": "3, the right",
    "dépend de x": "depends on x", "il n'y a pas": "there is no", "n'a plus de sens": "no longer makes sense",
    "On cherche alors": "So we look for",
    "Toutes les": "All the", "12 se": "12 get", "Laquelle": "Which one", "12. Mets": "12. Pause",
    "4. Et comme": "4. And since", "0 en plus": "0 at plus", "4. La": "4. Answer",
    "Au bac": "On the exam", "Un : on identifie": "One: identify", "Deux : on calcule": "Two: compute",
    "Trois : on écrit": "Three: write",
    "0,2 t, quand": "0.2 t, as", "plus l'infini": "plus infinity", "5 secondes": "5 seconds",
    "0, donc v": "0, so v", "50 mètres": "50 meters", "C'est la solution constante": "It is the constant solution",
    "180 kilomètres": "180 kilometers", "1 : environ": "1: about", "31,6 mètres": "31.6 meters",
    "fonctions C": "functions C", "Moins b sur a est": "Minus b over a is", "quand a est négatif": "when a is negative",
}

anglais.activer_serie(TEXTES, EXTRAITS, modules=[fr, exp_commun])


class EquadiffYPrimeAyBTerminaleEn(anglais.EnMixin, fr.EquadiffYPrimeAyBTerminale):
    fichier_marques = "equadiff_y_prime_ay_b_en_marques.json"
    nom_voix = "terminale-equadiff-y-prime-ay-b-en"
