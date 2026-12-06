# equadiff_defi_en.py
# EleveAI — Grade 12 Math — E6 « Exam challenge: carbon-14 », version ANGLAISE (06/12/2026).
# Hérite de equadiff_defi.py ; anglais.py traduit textes, formules et mots-repères.
# Nombres à l'américaine : séparateur de milliers « , » (5,730 ; 17,190), point décimal, « 30% ».
# Voix : manim/voix/terminale-equadiff-defi-en.json ; marques : equadiff_defi_en_marques.json.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import anglais  # noqa: E402
import equadiff_defi as fr  # noqa: E402
import exp_commun  # noqa: E402

anglais.AUTORISES.add("Lucas")

TEXTES = {
    "Comment dater un os": "How do you date a bone",
    "vieux de milliers d'années ?": "that is thousands of years old?",
    "Défi bac : le carbone 14": "Exam challenge: carbon-14",
    "archéologue": "archaeologist",
    "vivant : du carbone 14": "alive: carbon-14",
    "après la mort : il disparaît": "after death: it disappears",
    "un à un, jamais d'un coup": "one by one, never all at once",
    "ce qui reste": "what is left",
    "→ l'âge de l'os": "→ the bone's age",
    "t (ans)": "t (years)",
    "Le modèle": "The model",
    "N(t) : nombre d'atomes de carbone 14": "N(t): number of carbon-14 atoms",
    "t : en années": "t: in years",
    "plus d'atomes → plus de disparitions": "more atoms → more disappear",
    "C'est  y′ = ay": "It is  y′ = ay",
    "avec  a = −λ": "with  a = −λ",
    "La demi-vie": "The half-life",
    "ne dépend pas de N₀": "does not depend on N₀",
    "carbone 14 :  T = 5730 ans": "carbon-14:  T = 5,730 years",
    "Au bout de 2 demi-vies,": "After 2 half-lives,",
    "(t = 2T), quelle part": "(t = 2T), what fraction",
    "du carbone 14 reste-t-il ?": "of the carbon-14 is left?",
    "rien": "nothing", "un quart": "a quarter", "la moitié": "half",
    "A : deux moitiés ne font pas le tout": "A: two halves do not make the whole",
    "C : oublie la deuxième demi-vie": "C: forgets the second half-life",
    "Revenons à Lucas": "Back to Lucas",
    "T = 5730 ans": "T = 5,730 years",
    "λ ≈ 0,000121 par an": "λ ≈ 0.000121 per year",
    "os : 30 % du carbone 14 de départ": "bone: 30% of the original carbon-14",
    "t ≈ 9 950 ans": "t ≈ 9,950 years",
    "près de 10 000 ans": "nearly 10,000 years",
    "ln : seulement pour un nombre > 0": "ln: only for a number > 0",
    "trop tôt": "too early", "d'abord :": "first:", "puis :": "then:", "on prend le ln": "take the ln",
    "donc  ln 0,3 < 0": "so  ln 0.3 < 0",
    "Un autre os contient": "Another bone contains",
    "12,5 % du carbone 14": "12.5% of the original",
    "de départ. Quel âge ?": "carbon-14. How old?",
    "17 190 ans": "17,190 years", "11 460 ans": "11,460 years", "45 840 ans": "45,840 years",
    "12,5 % = 1/8": "12.5% = 1/8",
    "1/2 → 1/4 → 1/8 : trois demi-vies": "1/2 → 1/4 → 1/8: three half-lives",
    "3 × 5730 = 17 190 ans": "3 × 5,730 = 17,190 years",
    "B : ne compte que deux demi-vies": "B: only counts two half-lives",
    "C : multiplie par 8 au lieu": "C: multiplies by 8 instead",
    "de compter les moitiés": "of counting the halves",
    "Rappel :  T = 5730 ans": "Reminder:  T = 5,730 years",
    "On résout l'équation :  N(t) = N₀ e^{−λt}.": "Solve the equation:  N(t) = N₀ e^{−λt}.",
    "On traduit la donnée par une équation en e^{−λt}.": "Turn the data into an equation in e^{−λt}.",
    "On isole l'exponentielle, on prend le ln,": "Isolate the exponential, take the ln,",
    "et on conclut avec une unité (en ans).": "and conclude with a unit (in years).",
    "Au bac : trois lignes": "On the exam: three lines",
    "Rappel :  λ = ln 2 / 5730": "Reminder:  λ = ln 2 / 5,730",
    "Un morceau de bois contient 80 % de son carbone 14.": "A piece of wood contains 80% of its carbon-14.",
    "Quel est son âge, à 10 ans près ?": "How old is it, to the nearest 10 years?",
    "t ≈ 1 840 ans": "t ≈ 1,840 years",
    "t = 5730 × (−ln 0,8) / ln 2": "t = 5,730 × (−ln 0.8) / ln 2",
    "moins d'une demi-vie : t < T": "less than one half-life: t < T",
    "il reste plus de la moitié": "more than half is left",
    "N′ = −λN   donc   N(t) = N₀ e^{−λt}": "N′ = −λN   so   N(t) = N₀ e^{−λt}",
    "demi-vie :  T = ln 2 / λ,  quel que soit N₀": "half-life:  T = ln 2 / λ,  whatever N₀",
    "un temps : on isole l'exponentielle, puis ln": "a time: isolate the exponential, then ln",
}

EXTRAITS = {
    "14. Comment": "14. How", "os vieux": "bone that", "milliers": "thousands",
    "Voici Lucas": "Meet Lucas", "Il est archéologue": "He is an archaeologist", "Il a trouvé un os": "He found a bone",
    "Tant qu'un être": "As long as", "14. Après": "14. After", "Après sa mort": "After its death",
    "peu à peu": "little by little", "jamais d'un coup": "never all at once", "En mesurant": "By measuring",
    "Lucas peut dater": "Lucas can date",
    "Le modèle": "The model", "N prime égale": "N prime equals", "14, t en": "14 atoms, t in",
    "t en années": "t in years", "lambda est un nombre": "lambda is a positive", "Plus il y a": "The more atoms",
    "C'est y prime": "It is y prime", "avec a égale": "with a equals", "Donc N de t": "So N of t",
    "La demi-vie": "The half-life", "que la moitié": "only half", "2, donc e": "2, so e",
    "un demi. Avec": "one half. With", "2, donc T": "2, so T", "2 sur lambda. Elle": "2 over lambda. It",
    "Elle ne dépend": "It does not depend", "5730 ans": "5,730 years",
    "2 demi-vies": "2 half-lives", "quelle part": "what fraction", "14 reste": "14 is left",
    "la moitié. Au": "half is left. After", "la moitié de la": "half of half", "un quart. La": "a quarter. Answer",
    "Revenons à Lucas": "Back to Lucas", "5730 ans, donc": "5,730 years, so", "5730 : environ": "5,730: about",
    "0,000121 par an": "0.000121 per year", "14 de départ": "original carbon", "0,3. Donc": "0.3. So",
    "0,3 sur lambda": "0.3 over lambda", "9950 ans": "9,950 years", "10000 ans": "10,000 years",
    "strictement positif": "strictly positive", "On isole d'abord": "First isolate", "puis on prend": "then take",
    "1, ln 0,3": "1, ln 0.3", "0,3 est négatif": "0.3 is negative", "le signe moins": "the minus sign",
    "Un autre os": "Another bone", "Quel est": "How old",
    "un huitième :": "one eighth:", "puis un huitième": "then one eighth", "17190 ans. La": "17,190 years. Answer",
    "8, au lieu": "8, instead",
    "Au bac": "On the exam", "Un : on résout": "One: solve", "Deux : on traduit": "Two: turn",
    "Trois : on isole": "Three: isolate",
    "Un morceau": "A piece", "14. Quel": "14. How", "10 ans près": "nearest 10 years",
    "0,8, donc t": "0.8, so t", "0,8 sur lambda": "0.8 over lambda", "2 : environ": "2: about",
    "1840 ans": "1,840 years", "Moins d'une demi-vie": "Less than one half-life", "il reste plus": "more than half",
    "donc N zéro": "so N zero", "2 sur lambda, quel": "2 over lambda, whatever", "Et pour trouver": "And to find",
}

anglais.activer_serie(TEXTES, EXTRAITS, modules=[fr, exp_commun])


class EquadiffDefiTerminaleEn(anglais.EnMixin, fr.EquadiffDefiTerminale):
    fichier_marques = "equadiff_defi_en_marques.json"
    nom_voix = "terminale-equadiff-defi-en"
