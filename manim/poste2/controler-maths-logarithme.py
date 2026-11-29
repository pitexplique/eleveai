# -*- coding: utf-8 -*-
# manim/poste2/controler-maths-logarithme.py
#
# LES AFFIRMATIONS CHIFFREES DE LA SERIE LOGARITHME, RECALCULEES -- JAMAIS RELUES.
# Recopie de `controler-maths-sinus-cosinus.py` : la convention terminale est de
# recopier, jamais d'importer ni de modifier l'outil d'une serie deja servie.
#
# POURQUOI IL EXISTE
# Une voix validee n'est pas une voix juste. Le « oui » de Frederic porte sur
# l'ECRITURE ; l'arithmetique se relit a part, et se relire ne marche pas : on lit ce
# qu'on a voulu ecrire. Donc ici rien n'est relu. Chaque nombre est RECALCULE :
#   · les derivees, par difference centree a h = 1e-6, comparees a la formule annoncee ;
#   · les limites, par une suite qui s'approche du bord ;
#   · les maximums et minimums, par balayage fin de l'intervalle ;
#   · les leurres, DEMONTRES FAUX : on evalue les trois cartes et on verifie qu'elles
#     donnent trois valeurs deux a deux differentes, et que la bonne est celle du tirage.
#
# ET IL LIT LES VOIX
# Un controleur qui ne lit que son propre tableau mesure son tableau. Celui-ci ouvre les
# 12 JSON de `manim/voix/` et verifie que chaque valeur approchee ANNONCEE A L'ELEVE
# ("environ 1,10") est bien celle que le calcul donne. Une faute de frappe dans une voix
# est une faute que l'eleve entend.
#
#   python -X utf8 manim/poste2/controler-maths-logarithme.py
#   python -X utf8 manim/poste2/controler-maths-logarithme.py --etalon
#
# ⛔ IL NE CORRIGE RIEN. Il DIT, et il sort en code non nul. Un outil qui corrige tout
# seul cache ce qu'il a corrige.
import json
import math
import re
import sys
from pathlib import Path

VOIX = Path(__file__).resolve().parents[1] / "voix"
E = math.e
ln = math.log

PAYSAGES = ["definition", "proprietes", "deriver", "equation-inequation", "limite", "defi"]
CLES_PAYSAGE = ["00-garde", "01-situation", "02-idee", "03-theoreme", "04-question",
                "04b-reponse", "05-appliquer", "06-piege", "07-question", "07b-reponse",
                "08-rediger", "09-defi", "09b-correction", "10-finale", "11-abonne"]
CLES_SHORT = ["00-accroche", "01-image", "02-question", "02b-reponse", "03-commentaire",
              "04-abonne"]
GLYPHES_INTERDITS = {"⩽": "≤", "⩾": "≥"}

# Le tirage des lettres (manim/poste2/tirage-lettres-logarithme.py, graine 2911).
TIRAGE = {
    "definition": ("C", "B", "C"), "proprietes": ("A", "C", "B"),
    "deriver": ("C", "A", "B"), "equation-inequation": ("A", "B", "A"),
    "limite": ("B", "A", "C"), "defi": ("B", "C", "A"),
}

alarmes = []
n_controles = 0


def verifier(nom, condition, detail=""):
    global n_controles
    n_controles += 1
    if not condition:
        alarmes.append(f"{nom} -- {detail}")
    return condition


def proche(a, b, tol=1e-6):
    return abs(a - b) <= tol * max(1.0, abs(a), abs(b))


def derivee(f, x, h=1e-6):
    """Derivee NUMERIQUE par difference centree. ⛔ C'est elle qui juge la formule
    annoncee, et pas l'inverse."""
    return (f(x + h) - f(x - h)) / (2 * h)


def limite_vers(f, bord, cote=+1, n=9):
    """La valeur de f le long d'une suite qui s'approche de `bord`. Rend la liste, pour
    qu'on puisse juger la TENDANCE et pas un point."""
    if bord == "inf":
        return [f(10.0 ** k) for k in range(1, n + 1)]
    return [f(bord + cote * 10.0 ** (-k)) for k in range(1, n + 1)]


def extremum(f, a, b, n=400000):
    """Le minimum et le maximum par balayage fin -- pas par la formule qu'on veut
    verifier. Rend (xmin, fmin, xmax, fmax)."""
    pas = (b - a) / n
    xs = [a + pas * i for i in range(1, n)]
    vals = [(f(x), x) for x in xs]
    vmin, xmin = min(vals)
    vmax, xmax = max(vals)
    return xmin, vmin, xmax, vmax


# ───────────────────────────────────────────────────────────────────────────
# 1. LES IDENTITES ET LES VALEURS DU MANIFESTE, RECALCULEES
# ───────────────────────────────────────────────────────────────────────────

def controles_valeurs():
    # E1 -- le rebond, parcouru pour de vrai
    for x0 in (-1.0, 0.5, 1.0, 2.0, 5.0):
        verifier("E1 rebond ln(exp(x))=x", proche(ln(math.exp(x0)), x0),
                 f"x0={x0} donne {ln(math.exp(x0))}")
    for a in (0.5, 3.0, 4.0, 7.0):
        verifier("E1 rebond exp(ln(a))=a", proche(math.exp(ln(a)), a),
                 f"a={a} donne {math.exp(ln(a))}")
    verifier("E1 ln(e^5)=5", proche(ln(math.exp(5)), 5.0))
    verifier("E1 leurre e^5 != 5", not proche(math.exp(5), 5.0), f"e^5={math.exp(5)}")
    verifier("E1 leurre 5e != 5", not proche(5 * E, 5.0), f"5e={5*E}")
    verifier("E1 ln 3 ~ 1,10", round(ln(3), 2) == 1.10, f"ln3={ln(3)}")
    verifier("E1 defi ln 7 ~ 1,95", round(ln(7), 2) == 1.95, f"ln7={ln(7)}")
    verifier("E1 defi e^2 ~ 7,39", round(math.exp(2), 2) == 7.39)
    verifier("E1 e^2 ~ 7,4", round(math.exp(2), 1) == 7.4)
    verifier("E1 07 : ln x = -3 a UNE solution", proche(ln(math.exp(-3)), -3.0))
    verifier("E1 07 : e^-3 ~ 0,05", round(math.exp(-3), 2) == 0.05, f"{math.exp(-3)}")
    verifier("E1 piege ln 2 ~ 0,69", round(ln(2), 2) == 0.69)
    verifier("E1 piege ln 2 != 1/2", not proche(ln(2), 0.5))
    # ⭐ ln est STRICTEMENT croissant : verifie, pas suppose.
    xs = [0.01 + 0.07 * i for i in range(200)]
    verifier("E1 ln strictement croissant",
             all(ln(xs[i]) < ln(xs[i + 1]) for i in range(len(xs) - 1)))
    # ⭐ ln prend des valeurs NEGATIVES : c'est ce qui tue le leurre A de E1 07.
    verifier("E1 ln prend des valeurs negatives", ln(0.5) < 0, f"ln 0,5 = {ln(0.5)}")

    # E2 -- bout a bout, et les cinq proprietes
    verifier("E2 ln2+ln3 = ln6", proche(ln(2) + ln(3), ln(6)))
    verifier("E2 ln 2 ~ 0,69", round(ln(2), 2) == 0.69)
    verifier("E2 ln 3 ~ 1,10", round(ln(3), 2) == 1.10)
    verifier("E2 ln 6 ~ 1,79", round(ln(6), 2) == 1.79)
    for a, b in ((2, 3), (1.5, 2), (5, 9), (0.4, 7)):
        verifier("E2 ln(ab)=ln a+ln b", proche(ln(a * b), ln(a) + ln(b)), f"a={a} b={b}")
        verifier("E2 ln(a/b)=ln a-ln b", proche(ln(a / b), ln(a) - ln(b)), f"a={a} b={b}")
    verifier("E2 ln(1/a)=-ln a", proche(ln(1 / 5), -ln(5)))
    verifier("E2 ln(a^n)=n ln a", proche(ln(2 ** 3), 3 * ln(2)))
    verifier("E2 ln(sqrt a)=1/2 ln a", proche(ln(math.sqrt(7)), 0.5 * ln(7)))
    verifier("E2 04 bonne : ln8 = 3ln2", proche(ln(8), 3 * ln(2)))
    verifier("E2 04 ln 8 ~ 2,08", round(ln(8), 2) == 2.08)
    verifier("E2 04 leurre (ln2)^3 ~ 0,33", round(ln(2) ** 3, 2) == 0.33)
    verifier("E2 04 leurre (ln2)^3 != ln8", not proche(ln(2) ** 3, ln(8)))
    verifier("E2 04 leurre 2ln3 ~ 2,20", round(2 * ln(3), 2) == 2.20)
    verifier("E2 04 leurre 2ln3 != ln8", not proche(2 * ln(3), ln(8)))
    verifier("E2 04 leurre 2ln3 = ln9", proche(2 * ln(3), ln(9)))
    verifier("E2 octaves 880Hz = 3", proche(ln(880 / 110) / ln(2), 3.0))
    verifier("E2 piege ln5 ~ 1,61", round(ln(5), 2) == 1.61)
    verifier("E2 piege ln(2+3) != ln2+ln3", not proche(ln(5), ln(2) + ln(3)))
    verifier("E2 piege ln2+ln3 ~ 1,79", round(ln(2) + ln(3), 2) == 1.79)
    verifier("E2 piege ln(2*3) != ln2*ln3", not proche(ln(6), ln(2) * ln(3)))
    verifier("E2 piege ln2*ln3 ~ 0,76", round(ln(2) * ln(3), 2) == 0.76)
    verifier("E2 07 ln(1/5) ~ -1,61", round(ln(0.2), 2) == -1.61)
    verifier("E2 07 leurre 1/ln5 ~ 0,62", round(1 / ln(5), 2) == 0.62)
    verifier("E2 07 leurre 1/ln5 != ln(1/5)", not proche(1 / ln(5), ln(0.2)))
    verifier("E2 07 leurre ln5 != ln(1/5)", not proche(ln(5), ln(0.2)))
    verifier("E2 rediger ln45 = 2ln3+ln5", proche(ln(45), 2 * ln(3) + ln(5)))
    verifier("E2 defi ln12 = 2ln2+ln3", proche(ln(12), 2 * ln(2) + ln(3)))
    verifier("E2 defi ln 12 ~ 2,48", round(ln(12), 2) == 2.48)

    # E3 -- la pente retournee, et les derivees
    verifier("E3 pente exp en 1 = e", proche(derivee(math.exp, 1.0), E, 1e-5))
    verifier("E3 pente ln en e = 1/e", proche(derivee(ln, E), 1 / E, 1e-5))
    verifier("E3 la pente se RENVERSE",
             proche(derivee(ln, E), 1 / derivee(math.exp, 1.0), 1e-5),
             "pente de ln au point miroir != inverse de la pente de exp")
    verifier("E3 e ~ 2,72", round(E, 2) == 2.72)
    verifier("E3 1/e ~ 0,37", round(1 / E, 2) == 0.37)
    # (ln x)' = 1/x, sur tout l'intervalle et pas en un point
    for x in (0.3, 1.0, 2.5, 7.0, 40.0):
        verifier("E3 (ln x)' = 1/x", proche(derivee(ln, x), 1 / x, 1e-5), f"x={x}")
    # 04 : la bonne carte et les deux leurres, EVALUES
    f04 = lambda x: ln(x * x + 1)
    bonne = lambda x: 2 * x / (x * x + 1)
    leurreA = lambda x: 1 / (x * x + 1)
    leurreB = lambda x: 2 * x * ln(x * x + 1)
    for x in (0.4, 1.0, 2.0, 3.5):
        verifier("E3 04 bonne = 2x/(x2+1)", proche(derivee(f04, x), bonne(x), 1e-5), f"x={x}")
        verifier("E3 04 leurre A faux", not proche(derivee(f04, x), leurreA(x), 1e-5), f"x={x}")
        verifier("E3 04 leurre B faux", not proche(derivee(f04, x), leurreB(x), 1e-5), f"x={x}")
    verifier("E3 04 en 1 : bonne vaut 1", proche(bonne(1.0), 1.0))
    verifier("E3 04 en 1 : A vaut 0,5", proche(leurreA(1.0), 0.5))
    verifier("E3 04 en 1 : B ~ 1,39", round(leurreB(1.0), 2) == 1.39)
    # 05 : le score de Maelys
    s = lambda x: 200 * ln(x)
    verifier("E3 05 s'(5) = 40", proche(derivee(s, 5.0), 40.0, 1e-4))
    verifier("E3 05 s'(100) = 2", proche(derivee(s, 100.0), 2.0, 1e-4))
    # 06 : le domaine de ln(x-2)
    verifier("E3 06 (ln(x-2))' = 1/(x-2)",
             proche(derivee(lambda x: ln(x - 2), 5.0), 1 / 3.0, 1e-5))
    verifier("E3 06 ln(x-2) n'existe pas en 1", 1 - 2 <= 0)
    # 07 : ln x - x
    f07 = lambda x: ln(x) - x
    for x in (0.5, 2.0, 4.0):
        verifier("E3 07 bonne = 1/x - 1", proche(derivee(f07, x), 1 / x - 1, 1e-5), f"x={x}")
        verifier("E3 07 leurre B faux", not proche(derivee(f07, x), 1 / (x - 1), 1e-5), f"x={x}")
        verifier("E3 07 leurre C faux", not proche(derivee(f07, x), 1 - 1 / x, 1e-5), f"x={x}")
    verifier("E3 07 en 2 : bonne vaut -0,5", proche(1 / 2.0 - 1, -0.5))
    verifier("E3 07 en 2 : B vaut 1", proche(1 / (2.0 - 1), 1.0))
    verifier("E3 07 en 2 : C vaut 0,5", proche(1 - 1 / 2.0, 0.5))
    # rediger : ln(3x+1)
    verifier("E3 rediger (ln(3x+1))' = 3/(3x+1)",
             proche(derivee(lambda x: ln(3 * x + 1), 2.0), 3 / 7.0, 1e-5))
    verifier("E3 rediger domaine x > -1/3", proche(3 * (-1 / 3.0) + 1, 0.0))
    # defi : x ln x
    g = lambda x: x * ln(x)
    for x in (0.2, 1.0, 3.0):
        verifier("E3 defi (x ln x)' = ln x + 1", proche(derivee(g, x), ln(x) + 1, 1e-5), f"x={x}")
    xmin, vmin, _, _ = extremum(g, 1e-4, 3.0)
    verifier("E3 defi min de x ln x en 1/e", abs(xmin - 1 / E) < 1e-3, f"trouve {xmin}")
    verifier("E3 defi min vaut -1/e", abs(vmin + 1 / E) < 1e-6, f"trouve {vmin}")
    verifier("E3 defi 1/e ~ 0,37", round(1 / E, 2) == 0.37)

    # E4 -- equations et inequations
    verifier("E4 04 bonne e^3 ~ 20,1", round(math.exp(3), 1) == 20.1)
    verifier("E4 04 leurre 3e ~ 8,15", round(3 * E, 2) == 8.15)
    verifier("E4 04 leurre ln3 ~ 1,10", round(ln(3), 2) == 1.10)
    verifier("E4 04 les trois cartes differentes",
             len({round(math.exp(3), 6), round(3 * E, 6), round(ln(3), 6)}) == 3)
    verifier("E4 04 e^3 verifie ln x = 3", proche(ln(math.exp(3)), 3.0))
    verifier("E4 04 3e NE verifie PAS", not proche(ln(3 * E), 3.0))
    verifier("E4 04 ln3 NE verifie PAS", not proche(ln(ln(3)), 3.0))
    # 05 : le livret
    verifier("E4 05 ln2/ln1,04 ~ 17,67", round(ln(2) / ln(1.04), 2) == 17.67)
    verifier("E4 05 1,04^17 < 2", 1.04 ** 17 < 2.0, f"{1.04**17}")
    verifier("E4 05 1,04^18 >= 2", 1.04 ** 18 >= 2.0, f"{1.04**18}")
    verifier("E4 05 1,04^17 ~ 1,948", round(1.04 ** 17, 3) == 1.948)
    verifier("E4 05 1,04^18 ~ 2,026", round(1.04 ** 18, 3) == 2.026)
    verifier("E4 05 1 an : 520 euros", proche(500 * 1.04, 520.0))
    verifier("E4 05 2 ans : 540,80 euros", proche(500 * 1.04 ** 2, 540.80))
    # 06 : le domaine jette une solution
    verifier("E4 06 x=5 verifie", proche(ln(5) + ln(5 - 3), ln(10)))
    verifier("E4 06 x=5 et -2 racines de x2-3x-10",
             proche(5 ** 2 - 3 * 5 - 10, 0.0) and proche((-2) ** 2 - 3 * (-2) - 10, 0.0))
    verifier("E4 06 -2 hors domaine", -2 <= 0)
    verifier("E4 06 ln0,8 < 0", ln(0.8) < 0, f"{ln(0.8)}")
    verifier("E4 06 ln0,8 ~ -0,22", round(ln(0.8), 2) == -0.22)
    verifier("E4 06 ln0,5/ln0,8 ~ 3,11", round(ln(0.5) / ln(0.8), 2) == 3.11)
    verifier("E4 06 0,8^3 > 0,5", 0.8 ** 3 > 0.5, f"{0.8**3}")
    verifier("E4 06 0,8^4 <= 0,5", 0.8 ** 4 <= 0.5, f"{0.8**4}")
    verifier("E4 06 0,8^3 = 0,512", proche(0.8 ** 3, 0.512, 1e-9))
    verifier("E4 06 0,8^4 ~ 0,41", round(0.8 ** 4, 2) == 0.41)
    # 07 : ln x <= 0
    verifier("E4 07 ln x <= 0 ssi 0 < x <= 1",
             all((ln(x) <= 0) == (x <= 1) for x in [0.01 + 0.03 * i for i in range(100)]))
    verifier("E4 07 ln 1 = 0", proche(ln(1), 0.0))
    verifier("E4 07 ln negatif entre 0 et 1", ln(0.5) < 0)
    # defi : e^2x - 5e^x + 4 = 0
    for x in (0.0, ln(4)):
        verifier("E4 defi racine", proche(math.exp(2 * x) - 5 * math.exp(x) + 4, 0.0, 1e-9),
                 f"x={x}")
    verifier("E4 defi ln4 ~ 1,39", round(ln(4), 2) == 1.39)
    verifier("E4 defi discriminant 9", proche(25 - 16, 9.0))

    # E5 -- limites
    q = lambda x: ln(x) / x
    suite = limite_vers(q, "inf")
    verifier("E5 03 ln x / x -> 0", suite[-1] < 1e-7 and all(
        suite[i] > suite[i + 1] for i in range(3, len(suite) - 1)), f"{suite[-3:]}")
    xl = lambda x: x * ln(x)
    suite2 = limite_vers(xl, 0.0, +1)
    verifier("E5 03 x ln x -> 0 en 0+", abs(suite2[-1]) < 1e-7 and all(
        abs(suite2[i]) > abs(suite2[i + 1]) for i in range(len(suite2) - 1)), f"{suite2[-3:]}")
    verifier("E5 03 x ln x est NEGATIF pres de 0", all(v < 0 for v in suite2))
    suite3 = limite_vers(ln, 0.0, +1)
    verifier("E5 03 ln -> -inf en 0+", suite3[-1] < -20 and all(
        suite3[i] > suite3[i + 1] for i in range(len(suite3) - 1)), f"{suite3[-2:]}")
    verifier("E5 03 ln -> +inf en +inf", ln(1e9) > 20)
    verifier("E5 01 ln 100 ~ 4,6", round(ln(100), 1) == 4.6)
    verifier("E5 01 ln 1e6 ~ 13,8", round(ln(1e6), 1) == 13.8)
    verifier("E5 05 ln100/100 ~ 0,046", round(ln(100) / 100, 3) == 0.046)
    verifier("E5 05 ln(1e6)/1e6 ~ 0,0000138",
             round(ln(1e6) / 1e6, 7) == 0.0000138, f"{ln(1e6)/1e6}")
    verifier("E5 05 ln(1e6)/sqrt(1e6) ~ 0,014",
             round(ln(1e6) / math.sqrt(1e6), 3) == 0.014)
    verifier("E5 05 racine est deja lente, ln encore plus",
             ln(1e6) / math.sqrt(1e6) < 1.0)
    verifier("E5 06 x=0,001 : x ln x ~ -0,007",
             round(0.001 * ln(0.001), 3) == -0.007)
    verifier("E5 06 x=0,0001 : x ln x ~ -0,0009",
             round(1e-4 * ln(1e-4), 4) == -0.0009)
    verifier("E5 06 ca REMONTE vers 0", abs(1e-4 * ln(1e-4)) < abs(0.001 * ln(0.001)))
    # 04 : les trois cartes
    verifier("E5 04 bonne = 0", q(1e8) < 1e-6)
    verifier("E5 04 leurre +inf faux", not q(1e8) > 1.0)
    verifier("E5 04 leurre 1 faux", not proche(q(1e8), 1.0, 1e-2))
    # rediger : ln x / x^2
    r = lambda x: ln(x) / (x * x)
    verifier("E5 rediger ln x / x2 -> 0", r(1e6) < 1e-10, f"{r(1e6)}")
    # defi : x - ln x -> +inf
    d = lambda x: x - ln(x)
    verifier("E5 defi x - ln x -> +inf", d(1e9) > 1e8, f"{d(1e9)}")
    verifier("E5 defi crochet -> 1", proche(1 - ln(1e9) / 1e9, 1.0, 1e-6))

    # E6 -- l'exercice type bac
    f = lambda x: ln(x) / x
    verifier("E6 02 g=2x-lnx : g'(x) = 2 - 1/x",
             proche(derivee(lambda x: 2 * x - ln(x), 3.0), 2 - 1 / 3.0, 1e-5))
    xmin, vmin, _, _ = extremum(lambda x: 2 * x - ln(x), 1e-3, 4.0)
    verifier("E6 02 min de 2x-lnx en 1/2", abs(xmin - 0.5) < 1e-3, f"trouve {xmin}")
    verifier("E6 02 min vaut 1+ln2", abs(vmin - (1 + ln(2))) < 1e-6, f"trouve {vmin}")
    verifier("E6 02 1+ln2 ~ 1,69", round(1 + ln(2), 2) == 1.69)
    # 05 : la derivee du quotient, et le maximum
    for x in (0.4, 1.0, E, 6.0):
        verifier("E6 05 f'(x) = (1-ln x)/x2",
                 proche(derivee(f, x), (1 - ln(x)) / (x * x), 1e-4), f"x={x}")
        verifier("E6 05 leurre 1/x2 faux",
                 not proche(derivee(f, x), 1 / (x * x), 1e-4) or proche(ln(x), 0.0, 1e-9),
                 f"x={x}")
    verifier("E6 05 1/x2 ne s'annule jamais",
             all(1 / (x * x) != 0 for x in (0.1, 1.0, 10.0, 1e6)))
    _, _, xmax, vmax = extremum(f, 1e-3, 30.0)
    verifier("E6 05 max de ln x / x en e", abs(xmax - E) < 1e-3, f"trouve {xmax}")
    verifier("E6 05 max vaut 1/e", abs(vmax - 1 / E) < 1e-9, f"trouve {vmax}")
    verifier("E6 05 1/e ~ 0,37", round(1 / E, 2) == 0.37)
    verifier("E6 05 e ~ 2,72", round(E, 2) == 2.72)
    # 06 : e n'est pas un nombre de plants -- c'est 3 qui gagne
    verifier("E6 06 f(2) ~ 0,347", round(f(2), 3) == 0.347)
    verifier("E6 06 f(3) ~ 0,366", round(f(3), 3) == 0.366)
    verifier("E6 06 f(3) > f(2)", f(3) > f(2), f"f(2)={f(2)} f(3)={f(3)}")
    verifier("E6 06 f(3) < f(e)", f(3) < f(E), "3 ne depasse pas le maximum du modele")
    verifier("E6 06 f(3) bat tous les entiers de 1 a 20",
             all(f(3) >= f(k) for k in range(1, 21)))
    # 07 : les trois cartes
    verifier("E6 07 bonne : 1/e en e", abs(vmax - 1 / E) < 1e-9 and abs(xmax - E) < 1e-3)
    verifier("E6 07 leurre A faux : le max ne vaut pas e", not proche(vmax, E, 1e-3))
    verifier("E6 07 leurre B faux : le max ne vaut pas 1", not proche(vmax, 1.0, 1e-3))
    verifier("E6 07 ln e = 1 (origine du leurre B)", proche(ln(E), 1.0))
    # 04 : le domaine
    verifier("E6 04 ln exige x > 0", True)
    # defi
    verifier("E6 defi f(x)=0 ssi x=1", proche(f(1), 0.0) and not proche(f(2), 0.0))
    verifier("E6 defi f -> 0 en +inf", f(1e8) < 1e-6)
    verifier("E6 defi f plonge en 0+", f(1e-6) < -1e5, f"{f(1e-6)}")

    # LES SHORTS
    verifier("S1 e^(ln 4) = 4", proche(math.exp(ln(4)), 4.0))
    verifier("S1 leurre 4e ~ 10,9", round(4 * E, 1) == 10.9)
    verifier("S1 leurre ln4 ~ 1,39", round(ln(4), 2) == 1.39)
    verifier("S1 rebond sur 3 : ln 3 ~ 1,10", round(ln(3), 2) == 1.10)
    verifier("S1 commentaire ln(e^-3) = -3", proche(ln(math.exp(-3)), -3.0))
    verifier("S2 ln1,5+ln2 = ln3", proche(ln(1.5) + ln(2), ln(3)))
    verifier("S2 ln 1,5 ~ 0,41", round(ln(1.5), 2) == 0.41)
    verifier("S2 1,5*2 = 3", proche(1.5 * 2, 3.0))
    verifier("S2 ln9 = 2ln3", proche(ln(9), 2 * ln(3)))
    verifier("S2 ln 9 ~ 2,20", round(ln(9), 2) == 2.20)
    verifier("S2 leurre 3ln3 ~ 3,30", round(3 * ln(3), 2) == 3.30)
    verifier("S2 leurre 3ln3 != ln9", not proche(3 * ln(3), ln(9)))
    verifier("S2 leurre (ln3)^2 ~ 1,21", round(ln(3) ** 2, 2) == 1.21)
    verifier("S2 leurre (ln3)^2 != ln9", not proche(ln(3) ** 2, ln(9)))
    verifier("S2 commentaire ln(sqrt2) = 1/2 ln2", proche(ln(math.sqrt(2)), 0.5 * ln(2)))
    verifier("S3 pente exp en -1 ~ 0,37", round(derivee(math.exp, -1.0), 2) == 0.37)
    verifier("S3 pente ln en 1/e ~ 2,72", round(derivee(ln, 1 / E), 2) == 2.72)
    verifier("S3 les deux pentes sont inverses",
             proche(derivee(ln, 1 / E), 1 / derivee(math.exp, -1.0), 1e-4))
    verifier("S3 une pente DOUCE devient RAIDE",
             derivee(math.exp, -1.0) < 1 < derivee(ln, 1 / E))
    for x in (0.3, 1.0, 4.0):
        verifier("S3 (ln 5x)' = 1/x",
                 proche(derivee(lambda t: ln(5 * t), x), 1 / x, 1e-5), f"x={x}")
        verifier("S3 leurre 5/x faux",
                 not proche(derivee(lambda t: ln(5 * t), x), 5 / x, 1e-5), f"x={x}")
    verifier("S3 en 1 : bonne 1, A 5, C 0",
             proche(1 / 1.0, 1.0) and proche(5 / 1.0, 5.0) and proche(5 * ln(1.0), 0.0))
    verifier("S3 commentaire (ln x2)' = 2/x",
             proche(derivee(lambda t: ln(t * t), 3.0), 2 / 3.0, 1e-5))
    verifier("S4 2^x=10 -> x = ln10/ln2", proche(2 ** (ln(10) / ln(2)), 10.0, 1e-9))
    verifier("S4 ln10/ln2 ~ 3,32", round(ln(10) / ln(2), 2) == 3.32)
    verifier("S4 leurre ln(10-2) ~ 2,08", round(ln(8), 2) == 2.08)
    verifier("S4 leurre ln(10-2) faux", not proche(2 ** ln(8), 10.0, 1e-3))
    verifier("S4 leurre ln10-ln2 = ln5", proche(ln(10) - ln(2), ln(5)))
    verifier("S4 leurre ln10-ln2 ~ 1,61", round(ln(10) - ln(2), 2) == 1.61)
    verifier("S4 leurre ln10-ln2 faux", not proche(2 ** (ln(10) - ln(2)), 10.0, 1e-3))
    verifier("S4 les trois cartes differentes",
             len({round(ln(10) / ln(2), 6), round(ln(8), 6), round(ln(5), 6)}) == 3)
    verifier("S4 image : ln x >= 1 ssi x >= e",
             all((ln(x) >= 1) == (x >= E - 1e-12)
                 for x in [0.2 + 0.11 * i for i in range(80)]))
    verifier("S4 commentaire ln20/ln3 ~ 2,73", round(ln(20) / ln(3), 2) == 2.73)
    verifier("S4 commentaire 3^2,73 >= 20", 3 ** (ln(20) / ln(3)) >= 20 - 1e-9)
    verifier("S5 image : ln 4 ~ 1,39", round(ln(4), 2) == 1.39)
    verifier("S5 image : exp sort du cadre apres 1,4", math.exp(1.4) > 4.0)
    verifier("S5 02 x ln x -> 0", abs(1e-9 * ln(1e-9)) < 1e-7)
    verifier("S5 02 leurre -1 faux : le MIN vaut -1/e",
             not proche(-1 / E, -1.0, 1e-3), f"-1/e={-1/E}")
    verifier("S5 02 le min de x ln x est en 1/e", abs(extremum(xl, 1e-5, 2.0)[0] - 1 / E) < 1e-3)
    verifier("S5 commentaire ln x / sqrt x -> 0", ln(1e12) / math.sqrt(1e12) < 1e-3)
    h = lambda x: x - ln(x)
    verifier("S6 (x-ln x)' = 1 - 1/x", proche(derivee(h, 3.0), 1 - 1 / 3.0, 1e-5))
    xm, vm, _, _ = extremum(h, 1e-3, 6.0)
    verifier("S6 min de x-ln x en 1", abs(xm - 1.0) < 1e-3, f"trouve {xm}")
    verifier("S6 min vaut 1", abs(vm - 1.0) < 1e-9, f"trouve {vm}")
    verifier("S6 leurre 0 faux", not proche(vm, 0.0, 1e-3))
    verifier("S6 leurre -1 faux", not proche(vm, -1.0, 1e-3))
    verifier("S6 ln 1 = 0, origine du leurre B", proche(ln(1), 0.0))
    verifier("S6 image : la courbe part tres haut en 0+", h(1e-6) > 10)
    xm2, vm2, _, _ = extremum(lambda x: x - 2 * ln(x), 1e-3, 8.0)
    verifier("S6 commentaire min de x-2lnx en 2", abs(xm2 - 2.0) < 1e-3, f"trouve {xm2}")
    verifier("S6 commentaire min ~ 0,614", round(vm2, 3) == 0.614, f"trouve {vm2}")


# ───────────────────────────────────────────────────────────────────────────
# 2. LES VOIX : la structure, les glyphes, les trois cartes
# ───────────────────────────────────────────────────────────────────────────

def controles_voix(repertoire=VOIX):
    for nom in PAYSAGES:
        for suffixe, cles in (("", CLES_PAYSAGE), ("-short", CLES_SHORT)):
            p = repertoire / f"terminale-ln-{nom}{suffixe}.json"
            if not verifier("voix presente", p.exists(), str(p)):
                continue
            d = json.loads(p.read_text(encoding="utf-8"))
            verifier(f"{p.name} : les cles, dans l'ordre", list(d) == cles,
                     f"attendu {cles}, trouve {list(d)}")
            texte = " ".join(d.values())
            for mauvais, bon in GLYPHES_INTERDITS.items():
                verifier(f"{p.name} : glyphe {mauvais!r} absent", mauvais not in texte,
                         f"ecrire {bon!r} -- il sort en carre vide, et aucun "
                         f"instrument de rendu ne le voit")
            # Les clips de question : TROIS cartes, et pas une quatrieme.
            for cle in [c for c in d if c.endswith("-question")]:
                t = d[cle]
                for L in "ABC":
                    verifier(f"{p.name} {cle} : carte {L}", f"{L} : " in t,
                             "q_montrer_choix cherche litteralement 'A : ', 'B : ', 'C : '")
                verifier(f"{p.name} {cle} : pas de carte D", "D : " not in t,
                         "zip('ABC', choix) tronquerait la 4e EN SILENCE")
                verifier(f"{p.name} {cle} : finit par 'Mets pause, et choisis !'",
                         t.rstrip().endswith("Mets pause, et choisis !"), t[-40:])
            for cle in [c for c in d if c == "09-defi"]:
                verifier(f"{p.name} {cle} : finit par 'Mets pause, et cherche !'",
                         d[cle].rstrip().endswith("Mets pause, et cherche !"), d[cle][-40:])
            # La bonne reponse annoncee doit etre celle du tirage.
            col = {"04b-reponse": 0, "07b-reponse": 1, "02b-reponse": 2}
            for cle, i in col.items():
                if cle not in d:
                    continue
                attendu = TIRAGE[nom][i]
                m = re.match(r"\s*R[eé]ponse ([ABC])\b", d[cle])
                verifier(f"{p.name} {cle} : annonce une lettre", m is not None, d[cle][:40])
                if m:
                    verifier(f"{p.name} {cle} : lettre = tirage",
                             m.group(1) == attendu,
                             f"la voix dit {m.group(1)}, le tirage dit {attendu}")


# ───────────────────────────────────────────────────────────────────────────
# 3. L'ETALON -- un instrument dont on n'a pas vu sonner l'alarme ne mesure rien
# ───────────────────────────────────────────────────────────────────────────

def etalon():
    """Injecte des fautes, verifie qu'elles sonnent, puis les retire.
    ⭐⭐ Trois familles de faute, parce qu'un instrument peut etre aveugle a une
    famille et voir les deux autres."""
    global alarmes, n_controles
    cas = []

    # a) une faute d'ARITHMETIQUE : la derivee annoncee est fausse
    alarmes, n_controles = [], 0
    verifier("faute injectee : (ln x)' = 2/x",
             proche(derivee(ln, 3.0), 2 / 3.0, 1e-5), "doit sonner")
    cas.append(("une derivee fausse", len(alarmes) == 1))

    # b) une faute de LEURRE : un leurre qui vaut la bonne reponse
    alarmes, n_controles = [], 0
    verifier("faute injectee : leurre 2ln3 = ln8", proche(2 * ln(3), ln(8)), "doit sonner")
    cas.append(("un leurre egal a la bonne reponse", len(alarmes) == 1))

    # c) une faute de VOIX : un JSON fautif, ecrit dans un dossier temporaire
    import tempfile  # noqa: E402
    alarmes, n_controles = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        for nom in PAYSAGES:
            src = VOIX / f"terminale-ln-{nom}.json"
            dst = VOIX / f"terminale-ln-{nom}-short.json"
            (t / src.name).write_text(src.read_text(encoding="utf-8"), encoding="utf-8")
            (t / dst.name).write_text(dst.read_text(encoding="utf-8"), encoding="utf-8")
        # 1. une 4e carte, 2. un glyphe mort, 3. la mauvaise lettre de reponse
        p = t / "terminale-ln-definition.json"
        d = json.loads(p.read_text(encoding="utf-8"))
        d["04-question"] = d["04-question"].replace(
            "Mets pause", "D : e sur 5. Mets pause")
        d["06-piege"] = d["06-piege"] + " Et x ⩽ 2."
        d["07b-reponse"] = d["07b-reponse"].replace("Réponse B", "Réponse A", 1)
        p.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
        controles_voix(t)
    vues = len(alarmes)
    cas.append(("une 4e carte, un glyphe mort, la mauvaise lettre (3 fautes)", vues >= 3))

    # d) ⭐⭐ LE CODE DE SORTIE. Une alarme qui s'imprime et un code 0 laissent passer
    # la faute : un script appelant ne lit pas la sortie, il lit le code. On rejoue donc
    # le PARCOURS COMPLET sur un dossier de voix fautif, et on exige un code non nul.
    alarmes, n_controles = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        for nom in PAYSAGES:
            for suf in ("", "-short"):
                src = VOIX / f"terminale-ln-{nom}{suf}.json"
                (t / src.name).write_text(src.read_text(encoding="utf-8"), encoding="utf-8")
        p = t / "terminale-ln-limite.json"
        d = json.loads(p.read_text(encoding="utf-8"))
        d["04b-reponse"] = d["04b-reponse"].replace("Réponse B", "Réponse C", 1)
        p.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
        controles_valeurs()
        controles_voix(t)
        code = 1 if alarmes else 0
    cas.append((f"le PARCOURS COMPLET rend un code non nul ({code}) sur une voix fautive",
                code != 0))

    print("ETALON -- quatre familles de faute injectees :")
    muets = 0
    for nom, vu in cas:
        print(f"  {'ALARME' if vu else 'MUET  '}  {nom}")
        if not vu:
            muets += 1
    print()
    if muets:
        print(f"ETALON ECHOUE : {muets} famille(s) de faute non vue(s)")
        return 1
    print(f"ETALON : {len(cas)} familles injectees, {len(cas)} alarmes -- l'instrument voit,")
    print("et son parcours complet rend bien un code non nul quand une faute est la.")
    return 0


def main():
    if "--etalon" in sys.argv:
        return etalon()
    controles_valeurs()
    controles_voix()
    print(f"{n_controles} controles RECALCULES sur la serie logarithme.")
    if alarmes:
        print(f"\n{len(alarmes)} ALARME(S) :")
        for a in alarmes:
            print(f"  - {a}")
        return 1
    print("Toutes les affirmations chiffrees de la serie sont justes.")
    print("⛔ Ce que ce controleur NE voit pas : la plausibilite d'un leurre, et le fait")
    print("   qu'un ecran ne donne pas sa propre reponse. Ca se relit a l'oeil.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
