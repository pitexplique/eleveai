# equadiff_condition_initiale_en.py
# EleveAI — Grade 12 Math — E5 « Initial condition », version ANGLAISE (06/12/2026).
# Hérite de equadiff_condition_initiale.py ; anglais.py traduit textes, formules et mots-repères.
# Voix : manim/voix/terminale-equadiff-condition-initiale-en.json ; marques : equadiff_condition_initiale_en_marques.json.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import anglais  # noqa: E402
import equadiff_condition_initiale as fr  # noqa: E402
import exp_commun  # noqa: E402

anglais.AUTORISES.add("Awa")

TEXTES = {
    "Parmi une infinité de solutions,": "Among infinitely many solutions,",
    "comment choisir la bonne ?": "how do you pick the right one?",
    "Condition initiale": "Initial condition",
    "infirmière": "nurse", "dans le sang": "in the blood", "débit constant": "constant rate",
    "élimine": "eliminates", "combien": "how much", "dans le sang ?": "in the blood?",
    "au bout de 2 heures": "after 2 hours",
    "Le modèle": "The model",
    "q : la quantité de médicament (mg)": "q: the amount of medicine (mg)",
    "t : le temps (h)": "t: the time (h)",
    "Ses solutions, une famille :": "Its solutions, a family:",
    "une courbe pour chaque C": "one curve for each C",
    "Laquelle est celle du patient ?": "Which one is the patient's?",
    "La propriété": "The property",
    "condition initiale :": "initial condition:",
    "⟹  une seule solution": "⟹  only one solution",
    "La méthode :": "The method:",
    "écrire les solutions": "write the solutions", "remplacer x par x₀": "replace x with x₀",
    "en déduire C": "deduce C",
    "(x₀ ; y₀)": "(x₀, y₀)",
    "Laquelle vérifie": "Which one satisfies",
    "A : change le signe de l'exposant": "A: changes the sign of the exponent",
    "C : met le 3 dans l'exposant": "C: puts the 3 in the exponent",
    "Revenons à Awa": "Back to Awa",
    "à long terme : 6 mg": "in the long run: 6 mg",
    "e^{ax} vaut 1 seulement en 0": "e^{ax} equals 1 only at 0",
    "Si la condition est en 1 :": "If the condition is at 1:",
    "Que vaut C": "What is C",
    "si  y(0) = 10  ?": "if  y(0) = 10?",
    "A : oublie le + 4": "A: forgets the + 4",
    "B : ajoute 4 au lieu de l'enlever": "B: adds 4 instead of subtracting it",
    "On écrit les solutions générales (avec C).": "Write the general solutions (with C).",
    "On traduit la condition initiale, et on trouve C.": "Translate the initial condition, and find C.",
    "On conclut avec l'unique solution.": "Conclude with the unique solution.",
    "Au bac : trois lignes": "On the exam: three lines",
    "Rappel :  q(t) = C e^{−0,5t} + 6": "Reminder:  q(t) = C e^{−0.5t} + 6",
    "Au départ : déjà 2 mg dans le sang": "At the start: already 2 mg in the blood",
    "Trouve q(t).": "Find q(t).",
    "part de 2": "starts at 2", "et monte vers 6": "and rises toward 6",
    "e^{ax} ne vaut 1 qu'en 0": "e^{ax} equals 1 only at 0",
    "Une condition initiale choisit": "An initial condition picks",
    "une seule solution dans la famille": "only one solution in the family",
    "On remplace x par x₀,": "Replace x with x₀,",
    "et on trouve C": "and find C",
}

EXTRAITS = {
    "Une condition": "An initial condition", "Parmi": "Among", "comment choisir": "how do you pick",
    "Voici Awa": "Meet Awa", "infirmière": "nurse", "Elle pose une perfusion": "She sets up an IV",
    "le médicament entre": "the medicine enters", "à débit constant": "at a constant rate",
    "le corps l'élimine": "the body eliminates", "Awa veut savoir": "Awa wants to know", "2 heures": "2 hours",
    "Le modèle": "The model", "3. q est": "3. q is", "q est la quantité": "q is the amount",
    "et t le temps": "and t the time", "Ses solutions": "Its solutions", "6. Une courbe": "6. One curve",
    "Une courbe pour": "One curve for", "Laquelle": "Which one",
    "La propriété": "The property", "Pour une condition": "For an initial", "y de x zéro": "y of x zero",
    "il existe une seule": "there is only one", "La méthode": "The method",
    "on écrit les solutions": "write the solutions", "on remplace x": "replace x", "on en déduit C": "deduce C",
    "y prime égale moins y sont": "y prime equals minus y are", "C e puissance moins x": "C e to the minus x",
    "3 ? A": "3? A", "3 e puissance x.": "3 e to the x.", "3 e puissance moins x": "3 e to the minus x",
    "3x. Mets": "3x. Pause",
    "1, donc y": "1, so y", "0 égale C": "0 equals C", "3. La réponse A": "3. Answer A", "3 dans": "3 in",
    "Revenons à Awa": "Back to Awa", "0. Donc C plus": "0. So C plus", "0, et C": "0, and C",
    "6. Donc q": "6. So q", "0,5 t. Au bout": "0.5 t. After", "1, environ": "1, about",
    "3,8 milligrammes": "3.8 milligrams",
    "0. Si la": "0. If the", "1, par exemple": "1, for example", "2 y avec": "2 y with",
    "5, on obtient": "5, you get", "5. Donc C": "5. So C", "2, et pas": "2, and not",
    "4 sont C": "4 are C", "4. Que vaut": "4. What is", "Que vaut C": "What is C", "10 ? A": "10? A",
    "6. Mets": "6. Pause",
    "10, donc": "10, so", "6. La": "6. Answer", "4. La réponse B": "4. Answer B", "4 au lieu": "4 instead",
    "Au bac": "On the exam", "Un : on écrit": "One: write", "Deux : on traduit": "Two: translate",
    "Trois : on conclut": "Three: conclude",
    "Cette fois": "This time", "2 milligrammes": "2 milligrams", "2. Trouve": "2. Find", "Trouve q": "Find q",
    "2, donc": "2, so", "4. Donc q": "4. So q", "0,5 t. La courbe": "0.5 t. The curve",
    "2, et monte": "2, and also rises",
    "Une condition initiale choisit": "An initial condition picks", "On remplace": "Replace",
}

anglais.activer_serie(TEXTES, EXTRAITS, modules=[fr, exp_commun])


class EquadiffConditionInitialeTerminaleEn(anglais.EnMixin, fr.EquadiffConditionInitialeTerminale):
    fichier_marques = "equadiff_condition_initiale_en_marques.json"
    nom_voix = "terminale-equadiff-condition-initiale-en"
