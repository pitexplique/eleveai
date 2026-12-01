# -*- coding: utf-8 -*-
# manim/poste2/controler-maths-derivation.py
#
# LES AFFIRMATIONS CHIFFREES DE LA SERIE DERIVATION, RECALCULEES -- JAMAIS RELUES.
# Recopie de `controler-maths-logarithme.py` : la convention terminale est de recopier,
# jamais d'importer ni de modifier l'outil d'une serie deja servie. Une serie en
# production ne doit pas bouger quand on en ecrit une autre.
#
# POURQUOI IL EXISTE
# Une voix validee n'est pas une voix juste. Le « oui » de Frederic porte sur
# l'ECRITURE ; l'arithmetique se relit a part, et se relire ne marche pas : on lit ce
# qu'on a voulu ecrire. Donc ici rien n'est relu. Chaque nombre est RECALCULE :
#   · les derivees, par difference centree a h = 1e-6, comparees a la formule annoncee ;
#   · les maximums et minimums (E7, E8), par balayage fin de l'intervalle ;
#   · les leurres, DEMONTRES FAUX : on evalue les trois cartes et on verifie qu'elles
#     donnent trois valeurs deux a deux differentes, et que la bonne est celle du
#     manifeste.
#
# ⛔⛔ ET IL EXISTE POUR UNE RAISON DE PLUS, PROPRE A CETTE SERIE
# Le § 4.5 de `manim/REPRISE-derivation-terminale.md` annonce « A = 8 · B = 8 · C = 8,
# mesure sur l'etat final ». Ce compte etait, au moment ou ce fichier est ecrit, un
# comptage A LA MAIN presente comme une mesure : l'outil qu'il nommait n'existait pas.
# Celui-ci LIT LES SCENES et RECOMPTE -- et il donne le compte sur le nombre de
# questions REELLEMENT TROUVEES, jamais sur 24 supposees.
#
# ET IL LIT LES VOIX
# Un controleur qui ne lit que son propre tableau mesure son tableau. Celui-ci ouvre les
# JSON de `manim/voix/terminale-der-*.json` et verifie que chaque valeur approchee
# ANNONCEE A L'ELEVE (« 6 metres par seconde ») est bien celle que le calcul donne. Une
# faute de frappe dans une voix est une faute que l'eleve ENTEND.
#
# ⭐ IL DIT COMBIEN IL A REGARDE, A CHAQUE LIGNE DE CONCLUSION. Un outil de cette serie
# a deja annonce « 0 bloc au-dessus du seuil » en n'ayant rien regarde du tout. Devant
# un zero, la premiere question est « sur combien ? ».
#
# ⭐ LES DIX EPISODES NON ECRITS NE SONT PAS UNE FAUTE : ils sont COMPTES COMME ABSENTS,
# et le denominateur le dit (« 6/16 »). Le jour ou leurs fichiers paraissent, l'outil
# les prend SANS MODIFICATION et le denominateur grandit tout seul.
# ⛔ En revanche un fichier `der_*.py` ou `terminale-der-*.json` INCONNU du manifeste
# CRIE : un repli silencieux ferait compter « absent » un episode qui est la sous un
# autre nom.
#
#   python -X utf8 manim/poste2/controler-maths-derivation.py
#   python -X utf8 manim/poste2/controler-maths-derivation.py --etalon
#
# ⛔ IL NE CORRIGE RIEN. Il DIT, et il sort en code non nul. Un outil qui corrige tout
# seul cache ce qu'il a corrige.
import ast
import json
import math
import re
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
SCENES = RACINE / "scripts" / "terminale"
VOIX = RACINE / "voix"

E = math.e
ln = math.log
exp = math.exp
rac = math.sqrt

CLES_PAYSAGE = ["00-garde", "01-situation", "02-idee", "03-theoreme", "04-question",
                "04b-reponse", "05-appliquer", "06-piege", "07-question", "07b-reponse",
                "08-rediger", "09-defi", "09b-correction", "10-finale", "11-abonne"]
CLES_SHORT = ["00-accroche", "01-image", "02-question", "02b-reponse", "03-commentaire",
              "04-abonne"]

# ⛔ Les variantes U+2A7D / U+2A7E ne se rendent pas : carre vide, et ni le dry run ni
# l'audit ne voient un tofu. Seuls U+2264 / U+2265 sont admis.
GLYPHES_INTERDITS = {"⩽": "≤", "⩾": "≥"}

# ───────────────────────────────────────────────────────────────────────────
# LE MANIFESTE DES SEIZE, tel que le § 4 de la note le fixe.
# `module` est le fichier de scene, `voix` le JSON. Les dix non ecrits y sont deja :
# c'est ce qui fait grandir le denominateur tout seul.
# ───────────────────────────────────────────────────────────────────────────
EPISODES = [
    # tag, module de scene, base de voix, format
    ("E1", "der_formules", "terminale-der-formules", "paysage"),
    ("E2", "der_somme_produit_quotient", "terminale-der-somme-produit-quotient", "paysage"),
    ("E3", "der_composee_ecrire", "terminale-der-composee-ecrire", "paysage"),
    ("E4", "der_composee", "terminale-der-composee", "paysage"),
    ("E5", "der_variation", "terminale-der-variation", "paysage"),
    ("E6", "der_tangente", "terminale-der-tangente", "paysage"),
    ("E7", "der_optimisation", "terminale-der-optimisation", "paysage"),
    ("E8", "der_defi", "terminale-der-defi", "paysage"),
    ("S1", "der_formules_short", "terminale-der-formules-short", "short"),
    ("S2", "der_somme_produit_quotient_short", "terminale-der-somme-produit-quotient-short", "short"),
    ("S3", "der_composee_ecrire_short", "terminale-der-composee-ecrire-short", "short"),
    ("S4", "der_composee_short", "terminale-der-composee-short", "short"),
    ("S5", "der_variation_short", "terminale-der-variation-short", "short"),
    ("S6", "der_tangente_short", "terminale-der-tangente-short", "short"),
    ("S7", "der_optimisation_short", "terminale-der-optimisation-short", "short"),
    ("S8", "der_defi_short", "terminale-der-defi-short", "short"),
]
SOCLES = {"der_ecrans", "der_ecrans_short"}

# § 4.5 -- la place de la bonne reponse, REPARTIE A LA MAIN. Ce tableau est ce que la
# note AFFIRME ; l'outil le confronte a ce que les scenes CONTIENNENT.
PLACE_ATTENDUE = {
    "E1": ("B", "A"), "E2": ("B", "C"), "E3": ("A", "C"), "E4": ("C", "B"),
    "E5": ("B", "C"), "E6": ("B", "A"), "E7": ("B", "A"), "E8": ("A", "C"),
    "S1": ("B",), "S2": ("C",), "S3": ("A",), "S4": ("C",),
    "S5": ("A",), "S6": ("C",), "S7": ("A",), "S8": ("B",),
}

# § 4.3 -- les huit titres, les huit accroches, et les reponses attendues de 04 et 07.
# ⭐ LE CONTRE-CONTROLE DE LA REGLE 6 DU § 3 : ni le titre ni l'accroche ne contient la
# reponse d'une des deux questions-pauses de son episode.
TITRES = {
    "E1": ("A quelle vitesse, pile a cet instant ?",
           "une courbe, un instant, un seul nombre",
           "5x⁴", "1/(2√x)"),
    "E2": ("Un sandwich de plus, combien de benefice en plus ?",
           "trois operations, trois regles",
           "2x ln x + x", "−1/x²"),
    "E3": ("Et si on echange les deux etapes ?",
           "deux etapes, deux ordres possibles",
           "12", "1 et 2"),
    "E4": ("Combien de degres perd-il par heure ?",
           "deux pentes, et une seule question",
           "3e^(3x)", "6x(x² + 1)²"),
    "E5": ("A quel kilometre ca commence a descendre ?",
           "le signe d'un nombre, et le sens d'une courbe",
           "est decroissante", "[2 ; +∞["),
    "E6": ("Il quitte la vague : dans quelle direction ?",
           "une droite, et un seul point de contact",
           "f ′(a)", "y = 3x − 2"),
    "E7": ("40 m de grillage, quelle surface au maximum ?",
           "une quantite a rendre la plus grande possible",
           "f ′(x) = 0", "x = 3"),
    "E8": ("A quel instant le son est-il le plus fort ?",
           "un exercice de bac, du debut a la fin",
           "le produit et la composee", "positif puis negatif"),
}

alarmes = []
n_controles = 0


def verifier(nom, condition, detail=""):
    global n_controles
    n_controles += 1
    if not condition:
        alarmes.append(f"{nom} -- {detail}")
    return bool(condition)


def proche(a, b, tol=1e-6):
    return abs(a - b) <= tol * max(1.0, abs(a), abs(b))


def derivee(f, x, h=1e-6):
    """Derivee NUMERIQUE par difference centree. ⛔ C'est elle qui juge la formule
    annoncee, et pas l'inverse."""
    return (f(x + h) - f(x - h)) / (2 * h)


def extremum(f, a, b, n=200000):
    """Le minimum et le maximum par BALAYAGE FIN -- pas par la formule qu'on veut
    verifier. Rend (xmin, fmin, xmax, fmax)."""
    pas = (b - a) / n
    xs = [a + pas * i for i in range(1, n)]
    vals = [(f(x), x) for x in xs]
    vmin, xmin = min(vals)
    vmax, xmax = max(vals)
    return xmin, vmin, xmax, vmax


def formule_juste(f, fp, xs, tol=1e-5):
    """La formule annoncee f' est-elle la derivee de f, sur TOUT un echantillon de
    points et pas en un seul ? Un leurre peut coincider en un point."""
    return all(proche(derivee(f, x), fp(x), tol) for x in xs)


def leurre_faux(f, fl, xs, tol=1e-5):
    """⛔ DEMONTRE FAUX : le leurre doit differer de la vraie derivee en AU MOINS un
    point de l'echantillon. Un leurre qui coincide partout n'est pas un leurre."""
    return any(not proche(derivee(f, x), fl(x), tol) for x in xs)


# ───────────────────────────────────────────────────────────────────────────
# 1. LES DERIVEES, LES EXTREMUMS ET LES LEURRES DU MANIFESTE, RECALCULES
#    ⭐ Ces controles ne dependent PAS de l'existence des fichiers : ils portent sur ce
#    que le manifeste (§ 4.3, § 4.4) ANNONCE a l'eleve pour les seize episodes. Les dix
#    non ecrits sont donc deja sous surveillance arithmetique.
# ───────────────────────────────────────────────────────────────────────────

n_derivees = 0


def ctrl_derivee(nom, f, fp, xs, leurres=()):
    """Une formule annoncee + ses leurres, en un geste. Compte les derivees
    recalculees, parce que le denominateur fait partie du resultat."""
    global n_derivees
    n_derivees += len(xs) * (1 + len(leurres))
    verifier(f"{nom} : la formule annoncee EST la derivee", formule_juste(f, fp, xs),
             "difference centree a h = 1e-6 sur "
             + ", ".join(f"x={x:g}" for x in xs))
    for i, fl in enumerate(leurres):
        verifier(f"{nom} : leurre {i + 1} DEMONTRE FAUX", leurre_faux(f, fl, xs),
                 "ce leurre coincide avec la vraie derivee sur tout l'echantillon")


def controles_valeurs():
    # ═══ § 4.5 · LE COMPTE DU TABLEAU, ADDITIONNE ════════════════════════════
    # ⭐ Le § 4.5 annonce « A = 8 · B = 8 · C = 8, sur 24 questions ». Avant de
    # confronter ce tableau aux scenes, on ADDITIONNE le tableau lui-meme : une somme
    # fausse dans la note ferait croire a un desequilibre que les scenes n'ont pas, ou
    # l'inverse. ⛔ Ce controle ne depend d'aucun fichier : il porte sur la note.
    t45 = [L for lettres in PLACE_ATTENDUE.values() for L in lettres]
    verifier("§ 4.5 : le tableau porte bien 24 questions", len(t45) == 24,
             f"trouve {len(t45)}")
    for L in "ABC":
        verifier(f"§ 4.5 : le tableau donne {L} = 8", t45.count(L) == 8,
                 f"le tableau donne {L} = {t45.count(L)}, la note annonce 8")
    verifier("§ 4.5 : chaque paysage a DEUX places et chaque short UNE",
             all(len(v) == (2 if k.startswith("E") else 1)
                 for k, v in PLACE_ATTENDUE.items()))

    # ═══ E1 · derivation_formules ════════════════════════════════════════════
    carre = lambda t: t * t
    # 04 : (x⁵)′ = 5x⁴ ; leurres x⁴ (on baisse juste l'exposant) et 5x⁶ (on le monte)
    ctrl_derivee("E1 04 (x⁵)′ = 5x⁴",
                 lambda x: x ** 5, lambda x: 5 * x ** 4, (0.4, 1.0, 2.0, 3.0),
                 (lambda x: x ** 4, lambda x: 5 * x ** 6))
    verifier("E1 04b : 5×2⁴ = 80", proche(5 * 2 ** 4, 80.0))
    verifier("E1 04b : 5×2⁶ = 320", proche(5 * 2 ** 6, 320.0))
    verifier("E1 04b : le faux fait QUATRE fois trop", proche(320 / 80, 4.0))
    # 07 : (√x)′ = 1/(2√x) ; leurres 2√x (confond f et f′) et 1/√x (oublie le 2)
    ctrl_derivee("E1 07 (√x)′ = 1/(2√x)",
                 rac, lambda x: 1 / (2 * rac(x)), (0.5, 1.0, 2.0, 4.0),
                 (lambda x: 2 * rac(x), lambda x: 1 / rac(x)))
    verifier("E1 07b : la pente de √x en 1 vaut un demi",
             proche(derivee(rac, 1.0), 0.5, 1e-5), f"{derivee(rac, 1.0)}")
    verifier("E1 07b : le leurre C donnerait 1, DEUX fois trop raide",
             proche(1 / rac(1.0), 1.0) and proche(1 / rac(1.0) / 0.5, 2.0))
    # 01 et 02 : les secantes qui se couchent sur la tangente
    verifier("E1 01 : pente moyenne de t² entre 1 et 2 = 3",
             proche((carre(2.0) - carre(1.0)) / 1.0, 3.0))
    verifier("E1 02 : secante sur un demi-seconde = 2,5",
             proche((carre(1.5) - carre(1.0)) / 0.5, 2.5))
    verifier("E1 02 : secante sur deux dixiemes = 2,2",
             proche((carre(1.2) - carre(1.0)) / 0.2, 2.2, 1e-9))
    verifier("E1 02 : la tangente en 1 a pour pente 2",
             proche(derivee(carre, 1.0), 2.0, 1e-5))
    verifier("E1 02 : les secantes DESCENDENT vers la tangente",
             (carre(2.0) - carre(1.0)) / 1.0 > (carre(1.5) - carre(1.0)) / 0.5
             > (carre(1.2) - carre(1.0)) / 0.2 > derivee(carre, 1.0) - 1e-9)
    # 05 : la reponse a Mae
    verifier("E1 05 : d′(3) = 6 m/s", proche(derivee(carre, 3.0), 6.0, 1e-5))
    verifier("E1 05 : 6 m/s = 21,6 km/h", proche(6 * 3.6, 21.6))
    verifier("E1 05 : quand le temps double, la vitesse double",
             proche(derivee(carre, 2.0) / derivee(carre, 1.0), 2.0, 1e-5))
    # 06 : les deux pieges, le signe et la constante
    ctrl_derivee("E1 06 (1/x)′ = −1/x²",
                 lambda x: 1 / x, lambda x: -1 / (x * x), (0.5, 1.0, 2.0, 5.0),
                 (lambda x: 1 / (x * x),))
    verifier("E1 06 : la pente de 1/x en 1 vaut −1",
             proche(derivee(lambda x: 1 / x, 1.0), -1.0, 1e-5))
    verifier("E1 06 : 1/x descend PARTOUT (pente negative)",
             all(derivee(lambda x: 1 / x, x) < 0 for x in (0.3, 1.0, 4.0, 20.0)))
    ctrl_derivee("E1 06 (constante 2)′ = 0",
                 lambda x: 2.0, lambda x: 0.0, (-3.0, 0.5, 7.0))
    # 03 et 08 : le jeu de cles, recalcule cle par cle
    for n in (2, 3, 4, 5):
        ctrl_derivee(f"E1 03 (x^{n})′ = {n}x^{n - 1}",
                     (lambda n: lambda x: x ** n)(n),
                     (lambda n: lambda x: n * x ** (n - 1))(n), (0.7, 1.0, 2.0))
    ctrl_derivee("E1 03 (e^x)′ = e^x", exp, exp, (-1.0, 0.0, 1.5))
    ctrl_derivee("E1 03 (ln x)′ = 1/x", ln, lambda x: 1 / x, (0.4, 1.0, 3.0))
    # 09b : les deux defis
    ctrl_derivee("E1 09b (3x⁴ − 5x + 2)′ = 12x³ − 5",
                 lambda x: 3 * x ** 4 - 5 * x + 2, lambda x: 12 * x ** 3 - 5,
                 (-1.0, 0.5, 2.0))
    ctrl_derivee("E1 09b (2e^x + ln x)′ = 2e^x + 1/x",
                 lambda x: 2 * exp(x) + ln(x), lambda x: 2 * exp(x) + 1 / x,
                 (0.5, 1.0, 2.0))
    verifier("E1 09b : le terme constant disparait",
             proche(derivee(lambda x: 3 * x ** 4 - 5 * x + 2, 1.3),
                    derivee(lambda x: 3 * x ** 4 - 5 * x, 1.3), 1e-4))

    # ═══ S1 · le short de E1 ═════════════════════════════════════════════════
    ctrl_derivee("S1 02 (5x²)′ = 10x",
                 lambda x: 5 * x * x, lambda x: 10 * x, (0.5, 1.0, 2.0, 4.0),
                 (lambda x: 5 * x, lambda x: 10 * x * x))
    verifier("S1 02b : en x = 2 la bonne donne 20", proche(10 * 2.0, 20.0))
    verifier("S1 02b : en x = 2 le leurre C donne 40", proche(10 * 2.0 ** 2, 40.0))
    ctrl_derivee("S1 01 (x³)′ = 3x²",
                 lambda x: x ** 3, lambda x: 3 * x * x, (0.5, 1.0, 2.0))
    verifier("S1 01 : la pente de x³ en 1 vaut 3",
             proche(derivee(lambda x: x ** 3, 1.0), 3.0, 1e-5))

    # ═══ E2 · derivation_somme_produit_quotient ══════════════════════════════
    recette = lambda x: 6.0 * x
    cout = lambda x: 0.05 * x * x + 2.0 * x + 45.0
    benefice = lambda x: recette(x) - cout(x)
    verifier("E2 01 : R′ = 6 partout",
             all(proche(derivee(recette, x), 6.0, 1e-5) for x in (1.0, 20.0, 50.0)))
    verifier("E2 02 : C′(20) = 4", proche(derivee(cout, 20.0), 4.0, 1e-5))
    verifier("E2 02 : B′(20) = 6 − 4 = 2",
             proche(derivee(benefice, 20.0), 2.0, 1e-4))
    verifier("E2 02 : la derivee d'une difference est la difference des derivees",
             proche(derivee(benefice, 20.0),
                    derivee(recette, 20.0) - derivee(cout, 20.0), 1e-4))
    # 01 : la bascule a 13 sandwichs -- ⛔ RECALCULEE, pas relue
    verifier("E2 01 : a 13 sandwichs Lucas PERD encore",
             cout(13.0) > recette(13.0), f"R={recette(13.0)} C={cout(13.0)}")
    verifier("E2 01 : a 14 sandwichs il GAGNE",
             cout(14.0) < recette(14.0), f"R={recette(14.0)} C={cout(14.0)}")
    # 04 : (x² ln x)′
    ctrl_derivee("E2 04 (x² ln x)′ = 2x ln x + x",
                 lambda x: x * x * ln(x), lambda x: 2 * x * ln(x) + x,
                 (0.5, 1.0, 2.0, 4.0),
                 (lambda x: 2 * x * (1 / x), lambda x: 2 * x * ln(x) + x * x * ln(x)))
    verifier("E2 04b : x² × 1/x = x", all(proche(x * x / x, x)
                                                    for x in (0.5, 2.0, 7.0)))
    # 05 : le cout moyen
    moyen = lambda x: cout(x) / x
    ctrl_derivee("E2 05 M′(x) = (0,05x² − 45)/x²",
                 moyen, lambda x: (0.05 * x * x - 45) / (x * x), (5.0, 10.0, 30.0))
    verifier("E2 05 : M′(10) = −0,4 €",
             proche(derivee(moyen, 10.0), -0.4, 1e-4), f"{derivee(moyen, 10.0)}")
    verifier("E2 05 : −0,4 €, c'est bien 40 centimes",
             proche(abs(-0.4) * 100, 40.0))
    # 06 : multiplier les derivees est faux, et UN NOMBRE le demontre
    verifier("E2 06 : x² × x³ = x⁵",
             all(proche(x ** 2 * x ** 3, x ** 5) for x in (0.7, 2.0, 3.0)))
    verifier("E2 06 : le vrai resultat en x = 2 fait 80", proche(5 * 2 ** 4, 80.0))
    verifier("E2 06 : le faux (2x × 3x²) en x = 2 fait 48",
             proche(2 * 2.0 * 3 * 2.0 ** 2, 48.0))
    verifier("E2 06 : les deux ne sont pas du meme degre",
             not proche(5 * 2 ** 4, 2 * 2.0 * 3 * 2.0 ** 2))
    # 07 : le quotient, et le signe moins
    quot = lambda x: (2 * x + 1) / x
    ctrl_derivee("E2 07 ((2x+1)/x)′ = −1/x²",
                 quot, lambda x: -1 / (x * x), (0.5, 1.0, 2.0, 5.0),
                 (lambda x: 2.0, lambda x: 1 / (x * x)))
    verifier("E2 07b : (2x+1)/x s'ecrit aussi 2 + 1/x",
             all(proche(quot(x), 2 + 1 / x) for x in (0.5, 2.0, 9.0)))
    verifier("E2 07b : cette fonction DECROIT (derivee negative partout)",
             all(derivee(quot, x) < 0 for x in (0.4, 1.0, 3.0, 12.0)))
    # 09b : les deux defis
    ctrl_derivee("E2 09b ((x²+1)(x−3))′ = 3x² − 6x + 1",
                 lambda x: (x * x + 1) * (x - 3), lambda x: 3 * x * x - 6 * x + 1,
                 (-1.0, 0.5, 2.0, 4.0))
    ctrl_derivee("E2 09b (x/(x+1))′ = 1/(x+1)²",
                 lambda x: x / (x + 1), lambda x: 1 / (x + 1) ** 2, (0.5, 2.0, 6.0))
    verifier("E2 09b : cette derivee est strictement positive partout",
             all(1 / (x + 1) ** 2 > 0 for x in (0.1, 1.0, 50.0)))

    # ═══ S2 · le short de E2 ═════════════════════════════════════════════════
    ctrl_derivee("S2 02 (x e^x)′ = e^x + x e^x",
                 lambda x: x * exp(x), lambda x: exp(x) + x * exp(x),
                 (-1.0, 0.0, 1.0, 2.0),
                 (exp, lambda x: x * exp(x)))
    verifier("S2 02b : e^x + x e^x se factorise en (1 + x)e^x",
             all(proche(exp(x) + x * exp(x), (1 + x) * exp(x))
                 for x in (-1.0, 0.5, 3.0)))
    verifier("S2 01 : le carre de coin vaut bien u′ × v′ "
             "(le seul terme jete)", proche(1.0 * exp(1.0), exp(1.0)))

    # ═══ E3 · composee_ecrire -- pas de derivee, des COMPOSEES ═══════════════
    f3, g3 = (lambda x: 2 * x), (lambda x: x + 5)
    verifier("E3 04 : f∘g(1) = 12", proche(f3(g3(1.0)), 12.0))
    verifier("E3 04 : g(1) = 6 (l'etape du milieu)", proche(g3(1.0), 6.0))
    verifier("E3 04 : le leurre B (g∘f(1)) = 7", proche(g3(f3(1.0)), 7.0))
    verifier("E3 04 : les trois cartes sont deux a deux differentes",
             len({f3(g3(1.0)), g3(f3(1.0)), g3(1.0)}) == 3)
    verifier("E3 01 : (2+3)² = 25", proche((2.0 + 3) ** 2, 25.0))
    verifier("E3 01 : 2²+3 = 7", proche(2.0 ** 2 + 3, 7.0))
    verifier("E3 01 : 25 est « trois fois et demie » plus grand que 7",
             3.4 < 25.0 / 7.0 < 3.7, f"{25.0 / 7.0}")
    verifier("E3 05 : h(1) = (3×1+1)⁴ = 256", proche((3.0 * 1 + 1) ** 4, 256.0))
    verifier("E3 05 : l'interieur d'abord donne 4", proche(3.0 * 1 + 1, 4.0))
    verifier("E3 07 : (ln x)² en e vaut 1", proche(ln(E) ** 2, 1.0))
    verifier("E3 07 : ln(x²) en e vaut 2", proche(ln(E ** 2), 2.0))
    verifier("E3 07 : les deux composees DIFFERENT en e",
             not proche(ln(E) ** 2, ln(E ** 2)))
    verifier("E3 06 : √(x−2) exige x ≥ 2",
             all((x - 2 >= 0) == (x >= 2) for x in [0.0 + 0.25 * i for i in range(40)]))
    verifier("E3 06 : elle n'existe pas en x = 1", 1.0 - 2 < 0)
    f3b, g3b = (lambda x: x * x), (lambda x: x - 1)
    verifier("E3 09b : g∘f(3) = 8", proche(g3b(f3b(3.0)), 8.0))
    verifier("E3 09b : f∘g(3) = 4", proche(f3b(g3b(3.0)), 4.0))
    verifier("E3 09b : l'ordre change tout",
             not proche(g3b(f3b(3.0)), f3b(g3b(3.0))))

    # ═══ S3 · le short de E3 ═════════════════════════════════════════════════
    verifier("S3 01 : 5×2 = 10 puis +1 = 11", proche((5.0 * 2) + 1, 11.0))
    verifier("S3 01 : 5+1 = 6 puis ×2 = 12", proche((5.0 + 1) * 2, 12.0))
    verifier("S3 01 : un seul point d'ecart",
             proche(abs((5.0 + 1) * 2 - ((5.0 * 2) + 1)), 1.0))
    f3c, g3c = (lambda x: 3 * x), (lambda x: x + 2)
    verifier("S3 02 : g∘f(1) = 5", proche(g3c(f3c(1.0)), 5.0))
    verifier("S3 02 : f(1) = 3 (l'etape du milieu)", proche(f3c(1.0), 3.0))
    verifier("S3 02 : le leurre B (f∘g(1)) = 9", proche(f3c(g3c(1.0)), 9.0))
    verifier("S3 02 : les trois cartes sont deux a deux differentes",
             len({g3c(f3c(1.0)), f3c(g3c(1.0)), f3c(1.0)}) == 3)

    # ═══ E4 · derivation_composee (§ 4.3, § 4.4) ═════════════════════════════
    ctrl_derivee("E4 04 (e^(3x))′ = 3e^(3x)",
                 lambda x: exp(3 * x), lambda x: 3 * exp(3 * x), (-0.5, 0.0, 0.7),
                 (lambda x: exp(3 * x), lambda x: 3 * x * exp(3 * x)))
    ctrl_derivee("E4 05 ((2x+1)⁵)′ = 10(2x+1)⁴",
                 lambda x: (2 * x + 1) ** 5, lambda x: 10 * (2 * x + 1) ** 4,
                 (-0.3, 0.0, 1.0), (lambda x: 5 * (2 * x + 1) ** 4,))
    ctrl_derivee("E4 07 ((x²+1)³)′ = 6x(x²+1)²",
                 lambda x: (x * x + 1) ** 3, lambda x: 6 * x * (x * x + 1) ** 2,
                 (-1.0, 0.5, 1.0, 2.0),
                 (lambda x: 3 * (x * x + 1) ** 2, lambda x: 6 * x * (x * x + 1) ** 3))
    ctrl_derivee("E4 09 (e^(−2x))′ = −2e^(−2x)",
                 lambda x: exp(-2 * x), lambda x: -2 * exp(-2 * x), (-0.5, 0.0, 1.0))
    ctrl_derivee("E4 09 (√(4x+1))′ = 2/√(4x+1)",
                 lambda x: rac(4 * x + 1), lambda x: 2 / rac(4 * x + 1),
                 (0.0, 1.0, 3.0))
    ctrl_derivee("E4 short (ln 5x)′ = 1/x",
                 lambda x: ln(5 * x), lambda x: 1 / x, (0.3, 1.0, 4.0),
                 (lambda x: 5 / x,))

    # ═══ E5 · derivation_variation (§ 4.3, § 4.4, et la voix existe) ═════════
    alt = lambda x: -10 * x ** 3 + 60 * x * x + 200
    verifier("E5 01 : a(0) = 200 m", proche(alt(0.0), 200.0))
    verifier("E5 01 : a(6) = 200 m — Lea termine a son altitude de depart",
             proche(alt(6.0), 200.0))
    ctrl_derivee("E5 05 a′(x) = −30x² + 120x",
                 alt, lambda x: -30 * x * x + 120 * x, (0.5, 2.0, 4.0, 5.5))
    verifier("E5 02 : a′(2) = 120, POSITIF — elle grimpe",
             proche(derivee(alt, 2.0), 120.0, 1e-4) and derivee(alt, 2.0) > 0)
    verifier("E5 02 : a′(5) = −150, NEGATIF — elle devale",
             proche(derivee(alt, 5.0), -150.0, 1e-4) and derivee(alt, 5.0) < 0)
    verifier("E5 05 : la factorisation −30x(x−4) est la bonne",
             all(proche(-30 * x * x + 120 * x, -30 * x * (x - 4))
                 for x in (0.5, 2.0, 4.0, 5.5)))
    _, _, xmax5, vmax5 = extremum(alt, 0.0, 6.0)
    verifier("E5 05 : la bascule est au 4ᵉ kilometre (BALAYAGE)",
             abs(xmax5 - 4.0) < 1e-3, f"trouve {xmax5}")
    verifier("E5 05 : le sommet vaut 520 m", abs(vmax5 - 520.0) < 1e-6,
             f"trouve {vmax5}")
    verifier("E5 06 : a(5) = 450 m — haute ET decroissante",
             proche(alt(5.0), 450.0))
    verifier("E5 06 : 1/x a une derivee negative partout ou elle existe",
             all(derivee(lambda x: 1 / x, x) < 0
                 for x in (-5.0, -0.5, 0.5, 5.0)))
    verifier("E5 06 : et pourtant 1/x MONTE de −1 a 1 "
             "(deux morceaux, pas un intervalle)", (1 / -1.0) < (1 / 1.0))
    # 07 : x² − 4x, croissante sur [2 ; +∞[
    par = lambda x: x * x - 4 * x
    ctrl_derivee("E5 07 (x² − 4x)′ = 2x − 4",
                 par, lambda x: 2 * x - 4, (-1.0, 1.0, 2.0, 5.0))
    verifier("E5 07 : f′ > 0 exactement a droite de 2",
             all((derivee(par, x) > 0) == (x > 2.0)
                 for x in [-3.0 + 0.17 * i for i in range(60)] if abs(x - 2.0) > 1e-3))
    verifier("E5 07 : le sommet de la parabole est en x = 2",
             abs(extremum(par, -4.0, 8.0)[0] - 2.0) < 1e-3)
    verifier("E5 07 : la tangente y est horizontale",
             proche(derivee(par, 2.0), 0.0, 1e-5))
    # 09 : x³ − 3x sur [−2 ; 2]
    cub = lambda x: x ** 3 - 3 * x
    ctrl_derivee("E5 09b (x³ − 3x)′ = 3x² − 3",
                 cub, lambda x: 3 * x * x - 3, (-2.0, -0.5, 1.0, 2.0))
    verifier("E5 09b : 3x²−3 = 3(x−1)(x+1)",
             all(proche(3 * x * x - 3, 3 * (x - 1) * (x + 1))
                 for x in (-2.0, 0.0, 1.5)))
    verifier("E5 09b : f(−2) = −2", proche(cub(-2.0), -2.0))
    verifier("E5 09b : f(−1) = 2", proche(cub(-1.0), 2.0))
    verifier("E5 09b : f(1) = −2", proche(cub(1.0), -2.0))
    verifier("E5 09b : f(2) = 2", proche(cub(2.0), 2.0))
    verifier("E5 09b : DEUX changements de signe, donc trois morceaux",
             derivee(cub, -1.5) > 0 > derivee(cub, 0.0) and derivee(cub, 1.5) > 0)
    # S5 : le ballon du § 4.4
    bal = lambda x: 4 * x - x * x
    ctrl_derivee("S5 (4x − x²)′ = 4 − 2x",
                 bal, lambda x: 4 - 2 * x, (0.0, 1.0, 3.0))
    verifier("S5 : f′ s'annule en 2, PAS en 3",
             proche(derivee(bal, 2.0), 0.0, 1e-5)
             and not proche(derivee(bal, 3.0), 0.0, 1e-3),
             f"f′(3) = {derivee(bal, 3.0)}")
    verifier("S5 : le maximum de 4x − x² vaut 4 en x = 2",
             abs(extremum(bal, -1.0, 5.0)[3] - 4.0) < 1e-6)

    # ═══ E6 · derivation_tangente (§ 4.3, § 4.4) ═════════════════════════════
    # 04 : le coefficient directeur de la tangente EST f′(a). Verifie, pas suppose.
    for f6, a6, nom6 in ((lambda x: x * x / 4, 2.0, "x²/4"),
                         (lambda x: x * x, 3.0, "x²"),
                         (lambda x: x ** 3, 1.0, "x³"),
                         (lambda x: 1 / x, 2.0, "1/x"),
                         (rac, 4.0, "√x")):
        p = derivee(f6, a6)
        tang = (lambda f6, a6, p: lambda x: f6(a6) + p * (x - a6))(f6, a6, p)
        verifier(f"E6 04 : la tangente a {nom6} en {a6:g} touche la courbe",
                 proche(tang(a6), f6(a6), 1e-9))
        verifier(f"E6 04 : son coefficient directeur est f′({a6:g})",
                 proche(derivee(tang, a6), derivee(f6, a6), 1e-5))
    verifier("E6 02 : la trajectoire x²/4 passe par (2 ; 1)",
             proche((2.0 ** 2) / 4, 1.0))
    verifier("E6 02 : sa pente en 2 vaut 1",
             proche(derivee(lambda x: x * x / 4, 2.0), 1.0, 1e-5))
    verifier("E6 05 : la tangente a x² en 3 est y = 6x − 9",
             proche(derivee(lambda x: x * x, 3.0), 6.0, 1e-5)
             and proche(9.0 - 6 * 3.0, -9.0))
    # 07 : x³ en a = 1 → y = 3x − 2 (la reponse annoncee au § 4.3)
    verifier("E6 07 : f(1) = 1 et f′(1) = 3 pour x³",
             proche(1.0 ** 3, 1.0) and proche(derivee(lambda x: x ** 3, 1.0), 3.0, 1e-5))
    verifier("E6 07 : la tangente est donc y = 3x − 2",
             proche(3 * 1.0 - 2, 1.0 ** 3)
             and all(proche(3 * x - 2, 1 + 3 * (x - 1)) for x in (-2.0, 0.0, 5.0)))
    verifier("E6 09 : la tangente a 1/x en 2 a pour pente −1/4",
             proche(derivee(lambda x: 1 / x, 2.0), -0.25, 1e-5))
    verifier("E6 09 : une PARALLELE a la meme pente et ne touche pas en 2",
             proche(derivee(lambda x: -0.25 * x + 2.0, 2.0), -0.25, 1e-6))
    verifier("E6 short : √x en a = 4 — f(4) = 2, f′(4) = 1/4",
             proche(rac(4.0), 2.0) and proche(derivee(rac, 4.0), 0.25, 1e-5))
    verifier("E6 short : f(2) = 5 et f′(2) = −3 donne y = −3x + 11",
             proche(-3 * 2.0 + 11, 5.0))

    # ═══ E7 · derivation_optimisation (§ 4.3, § 4.4) ═════════════════════════
    petit = lambda x: x * (6 - x)
    xm, _, xM, vM = extremum(petit, 0.0, 6.0)
    verifier("E7 02 : x(6−x) est maximal en x = 3 (BALAYAGE)",
             abs(xM - 3.0) < 1e-3, f"trouve {xM}")
    verifier("E7 02 : ce maximum vaut 9", abs(vM - 9.0) < 1e-6, f"trouve {vM}")
    verifier("E7 04 : au maximum, f′(x) = 0",
             proche(derivee(petit, 3.0), 0.0, 1e-5), f"{derivee(petit, 3.0)}")
    enclos = lambda x: x * (40 - 2 * x)
    _, _, xE, vE = extremum(enclos, 0.0, 20.0)
    verifier("E7 05 : l'enclos de 40 m est maximal en x = 10",
             abs(xE - 10.0) < 1e-3, f"trouve {xE}")
    verifier("E7 05 : la surface maximale vaut 200 m²",
             abs(vE - 200.0) < 1e-6, f"trouve {vE}")
    verifier("E7 05 : et f′ s'y annule",
             proche(derivee(enclos, 10.0), 0.0, 1e-4))
    # 07 : x² − 6x + 10 sur [0 ; 5] -- la reponse annoncee est x = 3
    q7 = lambda x: x * x - 6 * x + 10
    x7, v7, xM7, vM7 = extremum(q7, 0.0, 5.0)
    verifier("E7 07 : x² − 6x + 10 est minimale en x = 3 (BALAYAGE)",
             abs(x7 - 3.0) < 1e-3, f"trouve {x7}")
    verifier("E7 07 : ce minimum vaut 1", abs(v7 - 1.0) < 1e-6, f"trouve {v7}")
    verifier("E7 07 : f′(3) = 0", proche(derivee(q7, 3.0), 0.0, 1e-5))
    verifier("E7 07 : le maximum sur [0 ; 5] est AU BORD, pas a l'interieur",
             abs(vM7 - 10.0) < 1e-3 and xM7 < 0.01, f"trouve x={xM7} v={vM7}")
    # 09 : la boite, plaque de 12 cm
    boite = lambda x: x * (12 - 2 * x) ** 2
    _, _, xb, vb = extremum(boite, 0.0, 6.0)
    verifier("E7 09 : la boite est maximale pour x = 2 cm (BALAYAGE)",
             abs(xb - 2.0) < 1e-3, f"trouve {xb}")
    verifier("E7 09 : son volume vaut 128 cm³", abs(vb - 128.0) < 1e-5,
             f"trouve {vb}")
    verifier("E7 09 : f′(2) = 0", proche(derivee(boite, 2.0), 0.0, 1e-4))
    # short : le ballon −5t² + 10t
    ballon = lambda t: -5 * t * t + 10 * t
    _, _, tb, hb = extremum(ballon, 0.0, 2.0)
    verifier("S7 : le ballon culmine en t = 1 s", abs(tb - 1.0) < 1e-3,
             f"trouve {tb}")
    verifier("S7 : a 5 m de hauteur", abs(hb - 5.0) < 1e-6, f"trouve {hb}")
    verifier("S7 : v(t) = −10t + 10 s'y annule",
             proche(derivee(ballon, 1.0), 0.0, 1e-5))

    # ═══ E8 · derivation_defi (§ 4.3, § 4.4) ═════════════════════════════════
    son = lambda t: 5 * t * exp(-t / 2)
    verifier("E8 02 : la tangente en 0 est y = 5t",
             proche(son(0.0), 0.0) and proche(derivee(son, 0.0), 5.0, 1e-5),
             f"v′(0) = {derivee(son, 0.0)}")
    ctrl_derivee("E8 04 (5t e^(−t/2))′ = 5e^(−t/2)(1 − t/2) "
                 "— produit ET composee",
                 son, lambda t: 5 * exp(-t / 2) * (1 - t / 2), (0.0, 1.0, 2.0, 5.0),
                 (lambda t: 5 * exp(-t / 2), lambda t: -2.5 * t * exp(-t / 2)))
    _, _, ts, vs = extremum(son, 0.0, 12.0)
    verifier("E8 05 : le son est le plus fort en t = 2 (BALAYAGE)",
             abs(ts - 2.0) < 1e-3, f"trouve {ts}")
    verifier("E8 05 : le maximum vaut 10/e", abs(vs - 10 / E) < 1e-6, f"trouve {vs}")
    # 07 : le signe de v′ -- POSITIF PUIS NEGATIF (la reponse annoncee au § 4.3)
    verifier("E8 07 : v′ est POSITIVE avant 2",
             all(derivee(son, t) > 0 for t in (0.1, 0.9, 1.9)))
    verifier("E8 07 : v′ est NEGATIVE apres 2",
             all(derivee(son, t) < 0 for t in (2.1, 4.0, 9.0)))
    verifier("E8 07 : elle change de signe UNE SEULE fois sur [0 ; 12]",
             sum(1 for i in range(1, 240)
                 if derivee(son, 0.05 * i) * derivee(son, 0.05 * (i + 1)) < 0) == 1)
    # 09 : (x − 1)eˣ sur [−2 ; 2]
    defi8 = lambda x: (x - 1) * exp(x)
    ctrl_derivee("E8 09b ((x−1)e^x)′ = x e^x",
                 defi8, lambda x: x * exp(x), (-2.0, -0.5, 0.0, 2.0))
    x8, v8, xM8, vM8 = extremum(defi8, -2.0, 2.0)
    verifier("E8 09b : le minimum sur [−2 ; 2] est en x = 0 (BALAYAGE)",
             abs(x8 - 0.0) < 1e-3, f"trouve {x8}")
    verifier("E8 09b : il vaut −1", abs(v8 + 1.0) < 1e-6, f"trouve {v8}")
    verifier("E8 09b : le maximum est au bord droit, (1)e²",
             abs(vM8 - exp(2.0)) < 1e-3 and xM8 > 1.99, f"trouve x={xM8} v={vM8}")
    # short : x e^(−x)
    s8 = lambda x: x * exp(-x)
    _, _, xs8, vs8 = extremum(s8, 0.0, 10.0)
    verifier("S8 : x e^(−x) est maximal en x = 1", abs(xs8 - 1.0) < 1e-3,
             f"trouve {xs8}")
    verifier("S8 : ce maximum vaut 1/e", abs(vs8 - 1 / E) < 1e-6, f"trouve {vs8}")
    ctrl_derivee("S8 (x e^(−x))′ = (1 − x)e^(−x)",
                 s8, lambda x: (1 - x) * exp(-x), (0.0, 1.0, 3.0))


# ───────────────────────────────────────────────────────────────────────────
# 2. LES VALEURS ANNONCEES A L'ELEVE DANS LES VOIX
#    ⛔ Deux controles en un : le fragment est-il BIEN DANS la voix (donc la valeur est
#    bien annoncee), et la valeur est-elle JUSTE ? Une faute de frappe echoue au
#    premier, une faute de calcul au second.
# ───────────────────────────────────────────────────────────────────────────

VALEURS_VOIX = [
    # (base de voix, cle, fragment litteral, le recalcul)
    ("terminale-der-formules", "00-garde", "4 mètres",
     lambda: proche((2.0) ** 2, 4.0)),
    ("terminale-der-formules", "01-situation", "3 mètres par seconde en moyenne",
     lambda: proche((2.0 ** 2 - 1.0 ** 2) / 1.0, 3.0)),
    ("terminale-der-formules", "02-idee", "tombe à 2,5",
     lambda: proche((1.5 ** 2 - 1.0) / 0.5, 2.5)),
    ("terminale-der-formules", "02-idee", "elle tombe à 2,2",
     lambda: proche((1.2 ** 2 - 1.0) / 0.2, 2.2, 1e-9)),
    ("terminale-der-formules", "02-idee", "2 mètres par seconde",
     lambda: proche(derivee(lambda t: t * t, 1.0), 2.0, 1e-5)),
    ("terminale-der-formules", "04b-reponse", "5 fois 2 puissance 4 fait 80",
     lambda: proche(5 * 2 ** 4, 80.0)),
    ("terminale-der-formules", "04b-reponse", "5 fois 2 puissance 6 fait 320",
     lambda: proche(5 * 2 ** 6, 320.0)),
    ("terminale-der-formules", "05-appliquer", "6 mètres par seconde",
     lambda: proche(derivee(lambda t: t * t, 3.0), 6.0, 1e-5)),
    ("terminale-der-formules", "05-appliquer", "21,6 kilomètres par heure",
     lambda: proche(derivee(lambda t: t * t, 3.0) * 3.6, 21.6, 1e-5)),
    ("terminale-der-formules", "06-piege", "pente moins 1",
     lambda: proche(derivee(lambda x: 1 / x, 1.0), -1.0, 1e-5)),
    ("terminale-der-formules", "09b-correction", "12 x au cube moins 5",
     lambda: formule_juste(lambda x: 3 * x ** 4 - 5 * x + 2,
                           lambda x: 12 * x ** 3 - 5, (0.5, 2.0))),
    ("terminale-der-formules-short", "01-image", "je monte de 3",
     lambda: proche(derivee(lambda x: x ** 3, 1.0), 3.0, 1e-5)),
    ("terminale-der-formules-short", "02b-reponse", "40 au lieu de 20",
     lambda: proche(10 * 2.0 ** 2, 40.0) and proche(10 * 2.0, 20.0)),
    ("terminale-der-somme-produit-quotient", "00-garde", "20 sandwichs par jour",
     lambda: True),
    ("terminale-der-somme-produit-quotient", "01-situation", "13 sandwichs",
     lambda: (0.05 * 13 ** 2 + 2 * 13 + 45) > 6 * 13
     and (0.05 * 14 ** 2 + 2 * 14 + 45) < 6 * 14),
    ("terminale-der-somme-produit-quotient", "02-idee", "je monte de 4",
     lambda: proche(derivee(lambda x: 0.05 * x * x + 2 * x + 45, 20.0), 4.0, 1e-5)),
    ("terminale-der-somme-produit-quotient", "02-idee", "6 moins 4, soit 2 euros",
     lambda: proche(6 - derivee(lambda x: 0.05 * x * x + 2 * x + 45, 20.0), 2.0, 1e-4)),
    ("terminale-der-somme-produit-quotient", "05-appliquer", "moins 0,4 euro",
     lambda: proche(derivee(lambda x: (0.05 * x * x + 2 * x + 45) / x, 10.0),
                    -0.4, 1e-4)),
    ("terminale-der-somme-produit-quotient", "05-appliquer", "40 centimes",
     lambda: proche(abs(-0.4) * 100, 40.0)),
    ("terminale-der-somme-produit-quotient", "06-piege", "le vrai résultat fait 80",
     lambda: proche(5 * 2 ** 4, 80.0)),
    ("terminale-der-somme-produit-quotient", "06-piege", "le faux en fait 48",
     lambda: proche(2 * 2.0 * 3 * 2.0 ** 2, 48.0)),
    ("terminale-der-composee-ecrire", "01-situation", "5 au carré font 25",
     lambda: proche(5.0 ** 2, 25.0)),
    ("terminale-der-composee-ecrire", "01-situation", "4 plus 3 font 7",
     lambda: proche(2.0 ** 2 + 3, 7.0)),
    ("terminale-der-composee-ecrire", "01-situation",
     "trois fois et demie plus grand", lambda: 3.4 < 25.0 / 7.0 < 3.7),
    ("terminale-der-composee-ecrire", "04b-reponse", "le double : 12",
     lambda: proche(2.0 * (1.0 + 5), 12.0)),
    ("terminale-der-composee-ecrire", "05-appliquer", "4 puissance 4, soit 256",
     lambda: proche((3.0 * 1 + 1) ** 4, 256.0)),
    ("terminale-der-composee-ecrire", "07b-reponse", "vaut 2",
     lambda: proche(ln(E ** 2), 2.0)),
    ("terminale-der-composee-ecrire", "09b-correction", "ce qui donne 8",
     lambda: proche((3.0 ** 2) - 1, 8.0)),
    ("terminale-der-composee-ecrire-short", "01-image", "ce qui donne 11",
     lambda: proche(5.0 * 2 + 1, 11.0)),
    ("terminale-der-composee-ecrire-short", "01-image", "ce qui donne 12",
     lambda: proche((5.0 + 1) * 2, 12.0)),
    ("terminale-der-composee-ecrire-short", "02b-reponse", "on obtient 5",
     lambda: proche((3.0 * 1) + 2, 5.0)),
    ("terminale-der-composee-ecrire-short", "02b-reponse", "f de 3 égale 9",
     lambda: proche(3.0 * (1.0 + 2), 9.0)),
    # ⭐ E5 : sa voix est ecrite, sa scene ne l'est pas encore. Les valeurs annoncees
    # sont deja sous controle -- une voix est servie a l'eleve, scene ou pas.
    ("terminale-der-variation", "01-situation", "vaut 200 mètres",
     lambda: proche(-10 * 0.0 ** 3 + 60 * 0.0 ** 2 + 200, 200.0)
     and proche(-10 * 6.0 ** 3 + 60 * 6.0 ** 2 + 200, 200.0)),
    ("terminale-der-variation", "02-idee", "sa pente vaut 120",
     lambda: proche(derivee(lambda x: -10 * x ** 3 + 60 * x * x + 200, 2.0),
                    120.0, 1e-4)),
    ("terminale-der-variation", "02-idee", "sa pente vaut moins 150",
     lambda: proche(derivee(lambda x: -10 * x ** 3 + 60 * x * x + 200, 5.0),
                    -150.0, 1e-4)),
    ("terminale-der-variation", "05-appliquer", "520 mètres",
     lambda: abs(extremum(lambda x: -10 * x ** 3 + 60 * x * x + 200, 0.0, 6.0)[3]
                 - 520.0) < 1e-6),
    ("terminale-der-variation", "05-appliquer", "au quatrième kilomètre",
     lambda: abs(extremum(lambda x: -10 * x ** 3 + 60 * x * x + 200, 0.0, 6.0)[2]
                 - 4.0) < 1e-3),
    ("terminale-der-variation", "06-piege", "vaut 450 mètres",
     lambda: proche(-10 * 5.0 ** 3 + 60 * 5.0 ** 2 + 200, 450.0)),
    ("terminale-der-variation", "07b-reponse", "vaut 2 x moins 4",
     lambda: formule_juste(lambda x: x * x - 4 * x, lambda x: 2 * x - 4, (0.0, 3.0))),
    ("terminale-der-variation", "09b-correction", "3 x au carré moins 3",
     lambda: formule_juste(lambda x: x ** 3 - 3 * x, lambda x: 3 * x * x - 3,
                           (-1.5, 0.5, 2.0))),
    # ═══ E4 · la chaine altitude -> temperature ══════════════════════════════
    ("terminale-der-composee", "00-garde", "0,6 degré tous les 100 mètres",
     lambda: proche(0.6 / 100 * 100, 0.6)),
    ("terminale-der-composee", "02-idee", "2,4 degrés pour 400 mètres",
     lambda: proche(400 * (0.6 / 100), 2.4, 1e-9)),
    ("terminale-der-composee", "02-idee", "quatre fois 0,6",
     lambda: proche(4 * 0.6, 2.4, 1e-9)),
    ("terminale-der-composee", "04b-reponse", "3 fois e puissance 3 x",
     lambda: formule_juste(lambda x: exp(3 * x), lambda x: 3 * exp(3 * x),
                           (-0.4, 0.0, 0.8))),
    ("terminale-der-composee", "05-appliquer", "5 fois 2 fait 10",
     lambda: proche(5 * 2, 10.0)),
    ("terminale-der-composee", "05-appliquer",
     "la fonction vaut 1 et sa dérivée vaut 10",
     lambda: proche((2 * 0.0 + 1) ** 5, 1.0)
     and proche(derivee(lambda x: (2 * x + 1) ** 5, 0.0), 10.0, 1e-5)),
    ("terminale-der-composee", "06-piege", "la vraie dérivée vaut 3",
     lambda: proche(derivee(lambda x: exp(3 * x), 0.0), 3.0, 1e-5)),
    ("terminale-der-composee", "06-piege", "la fausse vaut 1",
     lambda: proche(exp(3 * 0.0), 1.0)),
    ("terminale-der-composee", "06-piege", "c'est-à-dire 1 sur x",
     lambda: formule_juste(lambda x: ln(3 * x), lambda x: 1 / x, (0.4, 1.0, 3.0))),
    ("terminale-der-composee", "07b-reponse", "6 fois 4, soit 24",
     lambda: proche(derivee(lambda x: (x * x + 1) ** 3, 1.0), 24.0, 1e-4)),
    ("terminale-der-composee", "07b-reponse", "donnerait 12",
     lambda: proche(3 * (1.0 ** 2 + 1) ** 2, 12.0)),
    ("terminale-der-composee", "07b-reponse", "donnerait 8",
     lambda: proche(2 * 1.0 * (1.0 ** 2 + 1) ** 2, 8.0)),
    ("terminale-der-composee", "09b-correction",
     "2 divisé par racine de 4 x plus 1",
     lambda: formule_juste(lambda x: rac(4 * x + 1),
                           lambda x: 2 / rac(4 * x + 1), (0.0, 1.0, 3.0))),
    # ═══ S4 · les engrenages du velo ═════════════════════════════════════════
    ("terminale-der-composee-short", "01-image", "3 fois 2 mètres, soit 6",
     lambda: proche(3 * 2, 6.0)),
    ("terminale-der-composee-short", "02b-reponse", "5 divisé par 5 x",
     lambda: formule_juste(lambda x: ln(5 * x), lambda x: 5 / (5 * x),
                           (0.3, 1.0, 4.0))),
    ("terminale-der-composee-short", "02b-reponse", "il reste 1 sur x",
     lambda: all(proche(5 / (5 * x), 1 / x) for x in (0.3, 1.0, 4.0))),
    # ═══ E6 · la tangente ════════════════════════════════════════════════════
    ("terminale-der-tangente", "01-situation", "2 au carré sur 4",
     lambda: proche((2.0 ** 2) / 4, 1.0)),
    ("terminale-der-tangente", "02-idee", "la dérivée de x au carré "
     "sur 4 est x sur 2",
     lambda: formule_juste(lambda x: x * x / 4, lambda x: x / 2, (1.0, 2.0, 5.0))),
    ("terminale-der-tangente", "04b-reponse", "la hauteur vaut 4 et la pente vaut 2",
     lambda: proche((4.0 ** 2) / 4, 4.0)
     and proche(derivee(lambda x: x * x / 4, 4.0), 2.0, 1e-5)),
    ("terminale-der-tangente", "05-appliquer", "f de 3 vaut 9",
     lambda: proche(3.0 ** 2, 9.0)),
    ("terminale-der-tangente", "05-appliquer", "f prime de 3 vaut 6",
     lambda: proche(derivee(lambda x: x * x, 3.0), 6.0, 1e-5)),
    ("terminale-der-tangente", "05-appliquer", "6 x moins 9",
     lambda: all(proche(6 * x - 9, 9 + 6 * (x - 3)) for x in (0.0, 3.0, 7.0))),
    ("terminale-der-tangente", "06-piege", "c'est-à-dire 27",
     lambda: proche(6 * 3.0 + 9, 27.0)),
    ("terminale-der-tangente", "06-piege", "18 unités au-dessus",
     lambda: proche((6 * 3.0 + 9) - 3.0 ** 2, 18.0)),
    ("terminale-der-tangente", "07b-reponse", "c'est-à-dire 3 x moins 2",
     lambda: all(proche(3 * x - 2, 1 + 3 * (x - 1)) for x in (0.0, 1.0, 4.0))),
    ("terminale-der-tangente", "07b-reponse",
     "coupe l'axe des ordonnées en moins 2",
     lambda: proche(3 * 0.0 - 2, -2.0)),
    ("terminale-der-tangente", "09b-correction",
     "f prime de 2 vaut moins un quart",
     lambda: proche(derivee(lambda x: 1 / x, 2.0), -0.25, 1e-5)),
    ("terminale-der-tangente", "09b-correction", "moins x sur 4 plus 1",
     lambda: all(proche(-x / 4 + 1, 0.5 - 0.25 * (x - 2))
                 for x in (0.0, 2.0, 6.0))),
    ("terminale-der-tangente", "09b-correction",
     "x égale 2 ou x égale moins 2",
     lambda: all(proche(derivee(lambda t: 1 / t, x), -0.25, 1e-5)
                 for x in (2.0, -2.0))),
    ("terminale-der-tangente", "09b-correction", "2 et 0,5",
     lambda: proche(1 / 2.0, 0.5)),
    # ═══ S6 · le short de la tangente ════════════════════════════════════════
    ("terminale-der-tangente-short", "01-image", "la hauteur y vaut 2",
     lambda: proche(rac(4.0), 2.0)),
    ("terminale-der-tangente-short", "01-image", "vaut bien un quart quand x "
     "égale 4",
     lambda: proche(derivee(rac, 4.0), 0.25, 1e-5)),
    ("terminale-der-tangente-short", "01-image", "y égale x sur 4 plus 1",
     lambda: all(proche(x / 4 + 1, 2 + 0.25 * (x - 4)) for x in (0.0, 4.0, 9.0))),
    ("terminale-der-tangente-short", "01-image", "1 plus 1, c'est-à-dire 2",
     lambda: proche(4.0 / 4 + 1, 2.0)),
    ("terminale-der-tangente-short", "02b-reponse",
     "la pente est moins 3, l'écart est x moins 2, et la hauteur est 5",
     lambda: all(proche(-3 * (x - 2) + 5, 5 - 3 * (x - 2)) for x in (0.0, 2.0, 5.0))
     and proche(-3 * (2.0 - 2) + 5, 5.0)),
    # ═══ E7 · l'optimisation ═════════════════════════════════════════════════
    ("terminale-der-optimisation", "01-situation", "40 moins deux x",
     lambda: proche(2 * 10.0 + (40 - 2 * 10.0), 40.0)),
    ("terminale-der-optimisation", "02-idee",
     "le sommet est à l'abscisse 3, et la hauteur y vaut 9",
     lambda: abs(extremum(lambda x: x * (6 - x), 0.0, 6.0)[2] - 3.0) < 1e-3
     and abs(extremum(lambda x: x * (6 - x), 0.0, 6.0)[3] - 9.0) < 1e-6),
    ("terminale-der-optimisation", "04b-reponse",
     "nulle pour x égale zéro et pour x égale 20",
     lambda: proche(0.0 * (40 - 0.0), 0.0)
     and proche(20.0 * (40 - 2 * 20.0), 0.0)),
    ("terminale-der-optimisation", "05-appliquer",
     "sa dérivée vaut 40 moins quatre x",
     lambda: formule_juste(lambda x: 40 * x - 2 * x * x, lambda x: 40 - 4 * x,
                           (0.0, 5.0, 15.0))),
    ("terminale-der-optimisation", "05-appliquer",
     "zéro donne x égale 10",
     lambda: proche(derivee(lambda x: x * (40 - 2 * x), 10.0), 0.0, 1e-4)),
    ("terminale-der-optimisation", "05-appliquer",
     "10 fois 20, c'est-à-dire 200 mètres carrés",
     lambda: abs(extremum(lambda x: x * (40 - 2 * x), 0.0, 20.0)[3] - 200.0) < 1e-6),
    ("terminale-der-optimisation", "06-piege",
     "5 fois 30, c'est-à-dire 150 mètres carrés",
     lambda: proche(5.0 * (40 - 2 * 5.0), 150.0)
     and abs(extremum(lambda x: x * (40 - 2 * x), 0.0, 5.0)[3] - 150.0) < 1e-2),
    ("terminale-der-optimisation", "06-piege",
     "En zéro, sa dérivée vaut zéro",
     lambda: proche(derivee(lambda x: x ** 3, 0.0), 0.0, 1e-5)
     and derivee(lambda x: x ** 3, -0.5) > 0
     and derivee(lambda x: x ** 3, 0.5) > 0),
    ("terminale-der-optimisation", "07b-reponse", "est deux x moins six",
     lambda: formule_juste(lambda x: x * x - 6 * x + 10, lambda x: 2 * x - 6,
                           (0.0, 3.0, 5.0))),
    ("terminale-der-optimisation", "07b-reponse",
     "f de 3 vaut 1, f de zéro vaut 10, et f de 5 vaut 5",
     lambda: proche(3.0 ** 2 - 18 + 10, 1.0) and proche(10.0, 10.0)
     and proche(5.0 ** 2 - 30 + 10, 5.0)),
    ("terminale-der-optimisation", "09b-correction",
     "strictement entre zéro et 6", lambda: proche(12 / 2.0, 6.0)),
    ("terminale-der-optimisation", "09b-correction",
     "12 moins deux x, fois 12 moins six x",
     lambda: all(proche(derivee(lambda t: t * (12 - 2 * t) ** 2, x),
                        (12 - 2 * x) * (12 - 6 * x), 1e-4)
                 for x in (0.5, 2.0, 4.0))),
    ("terminale-der-optimisation", "09b-correction",
     "2 fois 8 au carré, c'est-à-dire 128",
     lambda: abs(extremum(lambda x: x * (12 - 2 * x) ** 2, 0.0, 6.0)[3]
                 - 128.0) < 1e-5 and proche(2.0 * 8 ** 2, 128.0)),
    # ═══ S7 · le ballon ══════════════════════════════════════════════════════
    ("terminale-der-optimisation-short", "01-image",
     "h prime de t vaut moins 10 t plus 10",
     lambda: formule_juste(lambda t: -5 * t * t + 10 * t, lambda t: -10 * t + 10,
                           (0.0, 1.0, 2.0))),
    ("terminale-der-optimisation-short", "01-image", "ça donne t égale 1",
     lambda: proche(derivee(lambda t: -5 * t * t + 10 * t, 1.0), 0.0, 1e-5)),
    ("terminale-der-optimisation-short", "01-image",
     "moins 5 plus 10, c'est-à-dire 5 mètres",
     lambda: proche(-5 * 1.0 ** 2 + 10 * 1.0, 5.0)
     and abs(extremum(lambda t: -5 * t * t + 10 * t, 0.0, 2.0)[3] - 5.0) < 1e-6),
    ("terminale-der-optimisation-short", "02b-reponse", "est 10 moins deux x",
     lambda: formule_juste(lambda x: x * (10 - x), lambda x: 10 - 2 * x,
                           (0.0, 5.0, 9.0))),
    ("terminale-der-optimisation-short", "02b-reponse",
     "5 fois 5, c'est-à-dire 25",
     lambda: abs(extremum(lambda x: x * (10 - x), 0.0, 10.0)[3] - 25.0) < 1e-6),
    ("terminale-der-optimisation-short", "02b-reponse",
     "La carte B donne une aire nulle",
     lambda: proche(10.0 * (10 - 10.0), 0.0) and proche(0.0 * (10 - 0.0), 0.0)),
    # ═══ S5 · le short des variations ════════════════════════════════════════
    # ⭐ Ces trois valeurs tranchent la cellule S5 du § 4.4 : la fonction du short est
    # 4x − x², et f′(3) y vaut −2 -- le « f′(3) = 0 » de la
    # cellule parle de la QUESTION, qui porte sur une fonction g quelconque.
    ("terminale-der-variation-short", "01-image", "la dérivée y vaut 2",
     lambda: proche(derivee(lambda x: 4 * x - x * x, 1.0), 2.0, 1e-5)),
    ("terminale-der-variation-short", "01-image", "la dérivée y vaut 0",
     lambda: proche(derivee(lambda x: 4 * x - x * x, 2.0), 0.0, 1e-5)),
    ("terminale-der-variation-short", "01-image",
     "la dérivée y vaut moins 2",
     lambda: proche(derivee(lambda x: 4 * x - x * x, 3.0), -2.0, 1e-5)),
    ("terminale-der-variation-short", "01-image", "Positif, nul, négatif",
     lambda: derivee(lambda x: 4 * x - x * x, 1.0) > 0
     > derivee(lambda x: 4 * x - x * x, 3.0)),
    # ═══ S2 · le rectangle qui grandit ═══════════════════════════════════════
    ("terminale-der-somme-produit-quotient-short", "02b-reponse",
     "1 fois e puissance x, plus x fois e puissance x",
     lambda: formule_juste(lambda x: x * exp(x), lambda x: exp(x) + x * exp(x),
                           (-1.0, 0.0, 1.5))),
    ("terminale-der-somme-produit-quotient-short", "02b-reponse",
     "1 plus x, le tout fois e puissance x",
     lambda: all(proche(exp(x) + x * exp(x), (1 + x) * exp(x))
                 for x in (-1.0, 0.5, 3.0))),
    ("terminale-der-somme-produit-quotient-short", "01-image",
     "son aire vaut u prime fois v prime",
     lambda: proche(1.0 * exp(1.0), exp(1.0))),
    # ═══ E8 · l'enveloppe du son ═════════════════════════════════════════════
    ("terminale-der-defi", "02-idee", "v prime de 0 vaut 5",
     lambda: proche(derivee(lambda t: 5 * t * exp(-t / 2), 0.0), 5.0, 1e-5)),
    ("terminale-der-defi", "02-idee", "son équation est donc y égale 5 t",
     lambda: proche(5 * 0.0, 0.0)
     and proche(derivee(lambda t: 5 * t, 0.0), 5.0, 1e-6)),
    ("terminale-der-defi", "05-appliquer",
     "5 e puissance moins t sur 2, multiplié par 1 moins t sur 2",
     lambda: formule_juste(lambda t: 5 * t * exp(-t / 2),
                           lambda t: 5 * exp(-t / 2) * (1 - t / 2),
                           (0.0, 1.0, 2.0, 6.0))),
    ("terminale-der-defi", "05-appliquer",
     "positif tant que t est plus petit que 2",
     lambda: all((derivee(lambda t: 5 * t * exp(-t / 2), t) > 0) == (t < 2.0)
                 for t in [0.1 + 0.3 * i for i in range(30)]
                 if abs(t - 2.0) > 1e-3)),
    ("terminale-der-defi", "05-appliquer", "le plus fort à 2 secondes",
     lambda: abs(extremum(lambda t: 5 * t * exp(-t / 2), 0.0, 10.0)[2]
                 - 2.0) < 1e-3),
    ("terminale-der-defi", "05-appliquer", "environ 3,68",
     lambda: round(10 / E, 2) == 3.68
     and abs(extremum(lambda t: 5 * t * exp(-t / 2), 0.0, 10.0)[3]
             - 10 / E) < 1e-6),
    ("terminale-der-defi", "06-piege", "s'annule en t égale 1 au lieu de 2",
     lambda: proche(5 * exp(-0.5) * (1 - 1.0), 0.0)
     and not proche(derivee(lambda t: 5 * t * exp(-t / 2), 1.0), 0.0, 1e-3)),
    ("terminale-der-defi", "06-piege", "sa pente vaut environ 1,5",
     lambda: round(derivee(lambda t: 5 * t * exp(-t / 2), 1.0), 1) == 1.5),
    ("terminale-der-defi", "09b-correction",
     "il reste x fois e puissance x",
     lambda: formule_juste(lambda x: (x - 1) * exp(x), lambda x: x * exp(x),
                           (-2.0, -0.5, 0.0, 2.0))),
    ("terminale-der-defi", "09b-correction", "ce minimum vaut moins 1",
     lambda: abs(extremum(lambda x: (x - 1) * exp(x), -2.0, 2.0)[1] + 1.0) < 1e-6),
    ("terminale-der-defi", "09b-correction",
     "son équation est y égale moins 1",
     lambda: proche(derivee(lambda x: (x - 1) * exp(x), 0.0), 0.0, 1e-5)
     and proche((0.0 - 1) * exp(0.0), -1.0)),
    # ═══ S8 · le short du defi ═══════════════════════════════════════════════
    ("terminale-der-defi-short", "01-image", "il est en x égale 1",
     lambda: abs(extremum(lambda x: x * exp(-x), 0.0, 10.0)[2] - 1.0) < 1e-3),
    ("terminale-der-defi-short", "01-image",
     "1 sur e, c'est-à-dire environ 0,37",
     lambda: round(1 / E, 2) == 0.37
     and abs(extremum(lambda x: x * exp(-x), 0.0, 10.0)[3] - 1 / E) < 1e-6),
    ("terminale-der-defi-short", "02b-reponse",
     "e puissance moins x, fois 1 moins x",
     lambda: formule_juste(lambda x: x * exp(-x),
                           lambda x: exp(-x) * (1 - x), (0.0, 1.0, 3.0))),
    ("terminale-der-defi-short", "02b-reponse",
     "Elle s'annule bien en x égale 1",
     lambda: proche(exp(-1.0) * (1 - 1.0), 0.0)),
    ("terminale-der-defi-short", "02b-reponse",
     "Ni l'une ni l'autre ne s'annule jamais",
     lambda: all(exp(-x) != 0 and -exp(-x) != 0
                 for x in (0.0, 1.0, 5.0, 20.0))),
]

# ⛔⛔ CE QUE LA TABLE NE COUVRE PAS, NOMME. Un trou nomme vaut mieux qu'un trou
# comble au hasard : ces deux voix n'existent pas encore, et le jour ou elles
# paraissent la ligne de couverture le dira toute seule (« 14/16 fichiers couverts »).
# ⛔ On n'invente PAS une valeur qui n'est pas recalculable depuis le manifeste.
# ⚠️ Il a porte « terminale-der-defi : E8 pas encore ecrit » pendant une heure, et
# E8 a ete ecrit le jour meme : une raison de manque PERIME plus vite que le manque.
# Les seize voix sont couvertes, donc ce dictionnaire est VIDE -- et toute voix qui
# paraitra sans entree dans la table CRIERA, au lieu de grossir un denominateur en
# silence.
VOIX_NON_COUVERTES = {}


# ───────────────────────────────────────────────────────────────────────────
# 3. LES FICHIERS : LES SCENES ET LES VOIX, LUS ET RECOMPTES
# ───────────────────────────────────────────────────────────────────────────

def _cles_litterales(noeud):
    """Les chaines litterales d'un sous-arbre, sans les cles de clip ni les miettes."""
    out = []
    for n in ast.walk(noeud):
        if isinstance(n, ast.Constant) and isinstance(n.value, str):
            s = n.value.strip()
            if len(s) >= 2 and not re.match(r"^\d\d[a-z]?-[a-z]", s):
                out.append(s)
    return out


def lire_scene(chemin, format_):
    """⛔ LECTURE PAR AST, PAS PAR IMPORT : importer une scene importerait Manim, et un
    Manim de plus dans ce depot corrompt le cache texte→SVG d'une autre session.

    Rend {"questions": [...], "garde": [textes de l'ecran de garde]}, ou None si le
    fichier ne se lit pas. Chaque question porte :
      cle ("04"/"07"/"02"), choix (les textes des trois cartes), lettre (le 4e membre
      du tuple Qxx), lettre_pause (celle passee a q_pause), index_reponse (celui
      passe a q_reponse).
    """
    src = chemin.read_text(encoding="utf-8")
    arbre = ast.parse(src, filename=str(chemin))

    # a) les tuples Q04 / Q07 / Q02, au niveau du module
    tuples = {}
    for n in arbre.body:
        if isinstance(n, ast.Assign) and len(n.targets) == 1 \
                and isinstance(n.targets[0], ast.Name) \
                and re.fullmatch(r"Q\d\d", n.targets[0].id):
            try:
                tuples[n.targets[0].id[1:]] = ast.literal_eval(n.value)
            except ValueError:
                tuples[n.targets[0].id[1:]] = None

    # b) les appels q_pause(..., "04", t0, "B") et q_reponse(cartes, 1, ...)
    pauses, reponses = {}, []
    for n in ast.walk(arbre):
        if not isinstance(n, ast.Call) or not isinstance(n.func, ast.Attribute):
            continue
        if n.func.attr == "q_pause" and len(n.args) >= 5:
            cle, bonne = n.args[2], n.args[4]
            if isinstance(cle, ast.Constant) and isinstance(bonne, ast.Constant):
                pauses[cle.value] = (bonne.value, n.lineno)
        if n.func.attr == "q_reponse" and len(n.args) >= 2 \
                and isinstance(n.args[1], ast.Constant):
            reponses.append((n.lineno, n.args[1].value))
    reponses.sort()

    # c) l'ecran de garde / d'accroche, pour le contre-controle du titre
    garde = []
    for n in ast.walk(arbre):
        if isinstance(n, ast.FunctionDef) and n.name == "page_de_garde":
            garde = _cles_litterales(n)
        if isinstance(n, ast.FunctionDef) and n.name == "construct" \
                and format_ == "short":
            bornes = {}
            for c in ast.walk(n):
                if isinstance(c, ast.Call) and isinstance(c.func, ast.Attribute) \
                        and c.func.attr == "ouvrir" and c.args \
                        and isinstance(c.args[0], ast.Constant):
                    bornes[c.args[0].value] = c.lineno
            deb = bornes.get("00-accroche", n.lineno)
            fin = bornes.get("01-image", deb + 40)
            garde = [s.value.strip() for s in ast.walk(n)
                     if isinstance(s, ast.Constant) and isinstance(s.value, str)
                     and deb <= getattr(s, "lineno", -1) < fin
                     and len(s.value.strip()) >= 2
                     and not re.match(r"^\d\d[a-z]?-[a-z]", s.value.strip())]

    # d) ⛔ LES CHAINES, PAS LA SOURCE BRUTE. Un commentaire n'est jamais rendu : les
    # deux socles portent justement un commentaire qui CITE « ⩽ » pour l'interdire, et
    # un controle sur la source brute crierait dessus. Ce qui atteint l'ecran, c'est
    # une chaine litterale -- et c'est la seule chose qu'on regarde.
    chaines = [n.value for n in ast.walk(arbre)
               if isinstance(n, ast.Constant) and isinstance(n.value, str)]

    questions = []
    for i, cle in enumerate(sorted(tuples)):
        t = tuples[cle]
        if not (isinstance(t, tuple) and len(t) == 4):
            questions.append({"cle": cle, "choix": None, "lettre": None,
                              "lettre_pause": pauses.get(cle, (None, 0))[0],
                              "index_reponse": None})
            continue
        choix = [" ".join(c) if isinstance(c, (tuple, list)) else str(c)
                 for c in t[1]]
        questions.append({
            "cle": cle, "choix": choix, "lettre": t[3],
            "lettre_pause": pauses.get(cle, (None, 0))[0],
            "index_reponse": reponses[i][1] if i < len(reponses) else None,
        })
    return {"questions": questions, "garde": garde, "source": src,
            "chaines": chaines}


def _mot_entier(aiguille, botte):
    """L'aiguille est-elle dans la botte, AUX FRONTIERES DE MOT ? Sans les frontieres,
    « 12 » se trouverait dans « 120 » et le contre-controle crierait pour rien."""
    return re.search(r"(?<![0-9A-Za-zÀ-ſ])" + re.escape(aiguille)
                     + r"(?![0-9A-Za-zÀ-ſ])", botte) is not None


def _normal(s):
    return re.sub(r"\s+", " ", s).strip().lower()


class Compte:
    """Les denominateurs. ⭐ Un instrument dit COMBIEN il a regarde."""

    def __init__(self):
        self.scenes = 0
        self.voix = 0
        self.questions = 0
        self.lettres = {"A": 0, "B": 0, "C": 0}
        self.valeurs = 0
        self.cartes_contre = 0
        self.cartes_trop_courtes = 0
        self.absents = []
        # ⭐⭐ LA COUVERTURE. « 40 valeurs verifiees » se lit « les 14 voix sont
        # verifiees » alors que la table n'en touchait que 6 : c'est la forme la plus
        # couteuse d'un bon instrument, 0 faute en ne lisant pas ce qu'on croit qu'il
        # lit. Donc on compte les FICHIERS couverts, pas seulement les entrees.
        self.voix_couvertes = set()
        self.voix_trouvees = set()
        self.glyphes = 0
        self.glyphes_fichiers = 0


def controles_fichiers(scenes=SCENES, voix=VOIX, compte=None):
    c = compte or Compte()

    # ⛔ UN FICHIER INCONNU CRIE. Un repli silencieux ferait compter « absent » un
    # episode present sous un autre nom -- la faute la plus chere de ce depot.
    connus_scene = {m for _, m, _, _ in EPISODES} | SOCLES
    for p in sorted(scenes.glob("der_*.py")):
        verifier("scene inconnue du manifeste", p.stem in connus_scene,
                 f"{p.name} n'est ni un episode du § 4 ni un socle : le manifeste de "
                 f"cet outil doit etre complete, sinon l'episode est compte ABSENT")
    connus_voix = {v for _, _, v, _ in EPISODES}
    for p in sorted(voix.glob("terminale-der-*.json")):
        verifier("voix inconnue du manifeste", p.stem in connus_voix,
                 f"{p.name} n'est pas une voix du § 4")

    for tag, module, base, format_ in EPISODES:
        p_scene = scenes / f"{module}.py"
        p_voix = voix / f"{base}.json"
        if not p_scene.exists() and not p_voix.exists():
            c.absents.append(tag)
            continue

        attendue = PLACE_ATTENDUE[tag]
        cles_q = ["04", "07"] if format_ == "paysage" else ["02"]

        # ── LA SCENE ────────────────────────────────────────────────────────
        sc = None
        if p_scene.exists():
            c.scenes += 1
            sc = lire_scene(p_scene, format_)
            textes = " ".join(sc["chaines"])
            for mauvais, bon in GLYPHES_INTERDITS.items():
                verifier(f"{tag} {p_scene.name} : glyphe {mauvais!r} absent des "
                         f"TEXTES ({len(sc['chaines'])} chaines)",
                         mauvais not in textes,
                         f"ecrire {bon!r} -- U+2A7D/U+2A7E sortent en carre vide, et "
                         f"ni le dry run ni l'audit ne voient un tofu")
            trouvees = {q["cle"]: q for q in sc["questions"]}
            verifier(f"{tag} : les questions attendues sont la",
                     sorted(trouvees) == cles_q,
                     f"attendu {cles_q}, trouve {sorted(trouvees)}")
            for i, cle in enumerate(cles_q):
                q = trouvees.get(cle)
                if q is None:
                    continue
                c.questions += 1
                # ⛔⛔ TROIS propositions, jamais quatre : `zip(\"ABC\", choix)` tronque
                # la quatrieme EN SILENCE, elle ne serait jamais affichee.
                verifier(f"{tag} Q{cle} : EXACTEMENT trois propositions",
                         q["choix"] is not None and len(q["choix"]) == 3,
                         f"trouve {len(q['choix']) if q['choix'] else 'illisible'} "
                         f"-- zip('ABC', choix) tronque en silence")
                if q["choix"] and len(q["choix"]) == 3:
                    verifier(f"{tag} Q{cle} : les trois cartes sont deux a deux "
                             f"differentes",
                             len({_normal(x) for x in q["choix"]}) == 3,
                             f"{q['choix']}")
                # ⭐ LA PLACE DE LA BONNE REPONSE, RECOMPTEE SUR LA SCENE
                lettre = q["lettre"]
                if lettre in c.lettres:
                    c.lettres[lettre] += 1
                verifier(f"{tag} Q{cle} : la lettre du tuple est dans ABC",
                         lettre in ("A", "B", "C"), f"trouve {lettre!r}")
                verifier(f"{tag} Q{cle} : la lettre = le tableau du § 4.5",
                         lettre == attendue[i],
                         f"la scene dit {lettre}, le § 4.5 dit {attendue[i]}")
                verifier(f"{tag} Q{cle} : q_pause annonce la MEME lettre",
                         q["lettre_pause"] == lettre,
                         f"tuple {lettre}, q_pause {q['lettre_pause']}")
                verifier(f"{tag} Q{cle} : q_reponse vise la MEME carte",
                         q["index_reponse"] == "ABC".find(lettre) if lettre else False,
                         f"lettre {lettre} = index {'ABC'.find(lettre or '?')}, "
                         f"q_reponse recoit {q['index_reponse']}")
                # ⭐ LE CONTRE-CONTROLE, SUR LES DEUX SOURCES : la bonne reponse, lue
                # dans la scene, n'est ni dans le titre ni dans l'accroche, lus eux
                # aussi dans la scene.
                bonne = (q["choix"]["ABC".find(lettre)]
                         if q["choix"] and lettre in ("A", "B", "C")
                         and len(q["choix"]) == 3 else None)
                if bonne and len(bonne.strip()) >= 2:
                    c.cartes_contre += 1
                    for g in sc["garde"]:
                        verifier(f"{tag} Q{cle} : la reponse n'est pas dans l'ecran "
                                 f"de garde",
                                 not _mot_entier(_normal(bonne), _normal(g)),
                                 f"« {bonne} » parait dans « {g} » -- regle 6 du § 3")
                elif bonne is not None:
                    c.cartes_trop_courtes += 1

        # ── LA VOIX ─────────────────────────────────────────────────────────
        if not verifier(f"{tag} : la voix {p_voix.name} est la", p_voix.exists(),
                        "une scene sans sa voix ne rend pas"
                        if p_scene.exists() else "absente"):
            continue
        c.voix += 1
        d = json.loads(p_voix.read_text(encoding="utf-8"))
        cles = CLES_PAYSAGE if format_ == "paysage" else CLES_SHORT
        verifier(f"{tag} {p_voix.name} : les cles, dans l'ordre", list(d) == cles,
                 f"attendu {cles}, trouve {list(d)}")
        texte = " ".join(d.values())
        for mauvais, bon in GLYPHES_INTERDITS.items():
            verifier(f"{tag} {p_voix.name} : glyphe {mauvais!r} absent",
                     mauvais not in texte,
                     f"ecrire {bon!r} -- il sort en carre vide, et aucun instrument "
                     f"de rendu ne le voit")
        for cle in [k for k in d if k.endswith("-question")]:
            t = d[cle]
            for L in "ABC":
                verifier(f"{tag} {p_voix.name} {cle} : carte {L}", f"{L} : " in t,
                         "q_montrer_choix cherche litteralement 'A : ', 'B : ', 'C : '")
            for L in "DEF":
                verifier(f"{tag} {p_voix.name} {cle} : pas de carte {L}",
                         f"{L} : " not in t,
                         "zip('ABC', choix) tronquerait la 4e EN SILENCE, et "
                         "q_montrer_choix ne la chercherait jamais")
            verifier(f"{tag} {p_voix.name} {cle} : finit par "
                     f"'Mets pause, et choisis !'",
                     t.rstrip().endswith("Mets pause, et choisis !"), t[-40:])
        if "09-defi" in d:
            verifier(f"{tag} {p_voix.name} 09-defi : finit par "
                     f"'Mets pause, et cherche !'",
                     d["09-defi"].rstrip().endswith("Mets pause, et cherche !"),
                     d["09-defi"][-40:])
        # La lettre annoncee par la voix = celle du § 4.5, et celle de la scene.
        col = {"04b-reponse": 0, "07b-reponse": 1, "02b-reponse": 0}
        for cle, i in col.items():
            if cle not in d or i >= len(attendue):
                continue
            m = re.match(r"\s*R[eé]ponse ([ABC])\b", d[cle])
            if not verifier(f"{tag} {p_voix.name} {cle} : annonce une lettre",
                            m is not None, d[cle][:40]):
                continue
            verifier(f"{tag} {p_voix.name} {cle} : lettre = § 4.5",
                     m.group(1) == attendue[i],
                     f"la voix dit {m.group(1)}, le § 4.5 dit {attendue[i]}")
            if sc is not None:
                q = {x["cle"]: x for x in sc["questions"]}.get(cle[:2])
                if q and q["lettre"]:
                    verifier(f"{tag} {p_voix.name} {cle} : lettre = la SCENE",
                             m.group(1) == q["lettre"],
                             f"la voix dit {m.group(1)}, la scene dit {q['lettre']}")
        # ⛔ Le contre-controle du § 4.3, sur la voix de garde : la reponse annoncee
        # par le manifeste n'est ni dans le titre ni dans l'accroche.
        if tag in TITRES:
            titre, accroche, r04, r07 = TITRES[tag]
            for ou, txt in (("titre", titre), ("accroche", accroche)):
                for quelle, rep in (("04", r04), ("07", r07)):
                    verifier(f"{tag} § 4.3 : la reponse de {quelle} n'est pas dans "
                             f"le {ou}",
                             not _mot_entier(_normal(rep), _normal(txt)),
                             f"« {rep} » parait dans « {txt} »")
            cle_garde = "00-garde" if format_ == "paysage" else "00-accroche"
            if cle_garde in d:
                for quelle, rep in (("04", r04), ("07", r07)):
                    verifier(f"{tag} § 4.3 : la reponse de {quelle} n'est pas dans la "
                             f"voix de {cle_garde}",
                             not _mot_entier(_normal(rep), _normal(d[cle_garde])),
                             f"« {rep} » parait dans « {d[cle_garde][:90]} »")

    # ── LES VALEURS ANNONCEES DANS LES VOIX ─────────────────────────────────
    c.voix_trouvees = {p.stem for p in voix.glob("terminale-der-*.json")}
    for base, cle, fragment, calcul in VALEURS_VOIX:
        p = voix / f"{base}.json"
        if not p.exists():
            continue
        d = json.loads(p.read_text(encoding="utf-8"))
        if cle not in d:
            verifier(f"valeur de voix : {base} {cle} existe", False, "clip absent")
            continue
        c.valeurs += 1
        c.voix_couvertes.add(base)
        verifier(f"voix {base} {cle} : « {fragment} » est bien ANNONCE",
                 fragment.lower() in _normal(d[cle]),
                 "le fragment a change dans la voix : soit la valeur a bouge, soit "
                 "ce controle ne porte plus sur rien")
        verifier(f"voix {base} {cle} : « {fragment} » est JUSTE", calcul(),
                 "le calcul ne donne pas ce que la voix annonce a l'eleve")
    # ⛔ Une voix presente que la table ne touche pas DOIT etre nommee, sinon le 0 de
    # la ligne de conclusion porte sur un echantillon qu'on croit plus large qu'il est.
    for base in sorted(c.voix_trouvees - c.voix_couvertes):
        verifier(f"voix {base}.json : couverte par la table des valeurs, "
                 f"ou nommee comme trou", base in VOIX_NON_COUVERTES,
                 "aucune valeur annoncee a l'eleve n'y est recalculee, et ce trou "
                 "n'est pas declare dans VOIX_NON_COUVERTES")
    return c


# ───────────────────────────────────────────────────────────────────────────
# 3 bis. LES GLYPHES : UN TOFU SE MESURE, IL NE SE LISTE PAS
#
# ⭐⭐ Mesure de la session E4/E5 (sa note : side-session-notes/
# local_329243d2-.../glyphes-un-tofu-sort-en-cinq-submobjects.md), reproduite ici :
# un TOFU n'est pas un glyphe manquant, c'est un glyphe de REMPLACEMENT que la police
# dessine comme un rectangle contenant les quatre chiffres hexadecimaux du code. Il
# rend donc PLUSIEURS submobjects, un vrai glyphe en rend UN.
#
#   ⩽ U+2A7D -> 5 submobjects : [20, 88, 52, 32, 64]  (le cadre, puis 2 A 7 D)
#   ≤ U+2264 -> 1 submobject  : [52]
#
# ⛔⛔ LE COMPTE DE POINTS NE SUFFIT PAS : le rectangle du tofu fait 20 points, et
# « ⁻ » (U+207B), qui est BON, en fait 20 aussi. Le critere sur est le NOMBRE DE
# SUBMOBJECTS. ⚠️ Et le compte des points n'est meme pas stable d'une mesure a l'autre
# (ℝ a donne 64 chez E4/E5 et 228 ici) : raison de plus de ne pas s'y fier.
# ⛔ Et on teste UN CARACTERE A LA FOIS : Text("eᵘ") rend 2 submobjects pour 2
# caracteres, ce qui a l'air bon -- mais Text("e⩽") en rendrait 6 pour 2, et on ne le
# voit qu'en comparant 6 a 2.
#
# ⭐ CE QUE CA REMPLACE : `GLYPHES_INTERDITS` est une liste de DEUX entrees tenue a la
# main, et la liste des glyphes AUTORISES vit dans un commentaire du socle. Ce controle
# ne liste rien : il interroge la police sur CHAQUE caractere que la serie ecrit
# vraiment, y compris ceux que personne n'a encore pense a autoriser.
# ⛔ Il ne va PAS dans le socle : `der_ecrans.py` et `der_ecrans_short.py` sont geles,
# quatorze episodes y sont mesures, et une correction de socle perimerait toutes leurs
# planches. Decision du chef d'orchestre, 01/12/2026. Un controle qui mesure appartient
# a un instrument.
#
# ⚠️⚠️ ET LE MEDIA_DIR EST A LUI SEUL. Construire un `Text` fait tourner Manim et
# touche le cache texte->SVG. Deux Manim dans le MEME media_dir corrompent ce cache
# (`ParseError: no element found`, et un episode sort a 5 ecrans sur 15 -- un echec
# franc qu'on prend pour un defaut du code). `media-der`, `media-der-a` et
# `media-der-b` sont pris par la serie et ses deux filles d'ecriture : celui-ci ecrit
# dans `media-der-ctrl`, et nulle part ailleurs.
# ───────────────────────────────────────────────────────────────────────────

MEDIA_CTRL = SCENES / "media-der-ctrl"


def _ids_docstrings(arbre):
    """Les docstrings, a EXCLURE : un docstring n'est pas plus rendu qu'un
    commentaire. C'est la meme raison qui fait lire les chaines et pas la source."""
    out = set()
    for n in ast.walk(arbre):
        corps = getattr(n, "body", None)
        if isinstance(n, (ast.Module, ast.ClassDef, ast.FunctionDef,
                          ast.AsyncFunctionDef)) and corps \
                and isinstance(corps[0], ast.Expr) \
                and isinstance(corps[0].value, ast.Constant) \
                and isinstance(corps[0].value.value, str):
            out.add(id(corps[0].value))
    return out


def recolter_glyphes(scenes=SCENES, voix=VOIX):
    """Tous les caracteres non-ASCII que la serie ECRIT VRAIMENT, et dans quels
    fichiers. ⛔ Les chaines litterales des scenes (hors docstrings) et les valeurs des
    voix : c'est ce qui atteint l'ecran et l'oreille, rien d'autre."""
    chars, fichiers = {}, set()
    for p in sorted(scenes.glob("der_*.py")):
        if p.stem in SOCLES:
            continue
        fichiers.add(p.name)
        arbre = ast.parse(p.read_text(encoding="utf-8"), filename=str(p))
        docs = _ids_docstrings(arbre)
        for n in ast.walk(arbre):
            if isinstance(n, ast.Constant) and isinstance(n.value, str) \
                    and id(n) not in docs:
                for c in n.value:
                    if ord(c) > 127:
                        chars.setdefault(c, set()).add(p.name)
    for p in sorted(voix.glob("terminale-der-*.json")):
        fichiers.add(p.name)
        for v in json.loads(p.read_text(encoding="utf-8")).values():
            for c in v:
                if ord(c) > 127:
                    chars.setdefault(c, set()).add(p.name)
    return chars, fichiers


def controles_glyphes(scenes=SCENES, voix=VOIX, compte=None):
    """⭐ Interroge la police, caractere par caractere. Rend (n_caracteres, n_fichiers)
    -- et ⛔ un 0 ici est une ALARME, pas un succes : un detecteur qui n'a rien
    construit n'a rien mesure."""
    chars, fichiers = recolter_glyphes(scenes, voix)
    if not verifier("glyphes : il y a des caracteres a regarder", bool(chars),
                    "aucun caractere non-ASCII recolte : le detecteur n'a RIEN "
                    "mesure, ce n'est pas un succes"):
        return 0, len(fichiers)
    try:
        MEDIA_CTRL.mkdir(parents=True, exist_ok=True)
        from manim import config
        from manim import Text
        config.media_dir = str(MEDIA_CTRL)
    except Exception as exc:                                      # noqa: BLE001
        # ⛔ PAS DE REPLI SILENCIEUX. Sans Manim, ce controle n'a rien mesure, et il
        # le DIT : un « 0 faute » obtenu en n'important rien est la faute que cette
        # serie paie en boucle.
        verifier("glyphes : Manim est importable", False,
                 f"{exc!r} -- les {len(chars)} caracteres n'ont PAS ete mesures")
        return 0, len(fichiers)
    vus = 0
    for c in sorted(chars):
        try:
            t = Text(c, font_size=48)
            n_sub = len(t.submobjects)
        except Exception as exc:                                  # noqa: BLE001
            verifier(f"glyphe U+{ord(c):04X} : construit", False, repr(exc))
            continue
        vus += 1
        verifier(f"glyphe U+{ord(c):04X} {c!r} : UN seul submobject",
                 n_sub <= 1,
                 f"{n_sub} submobjects -- c'est un TOFU (un rectangle + les chiffres "
                 f"hexa du code). Il sort en carre vide, et ni le dry run ni "
                 f"BORDS=1 ni l'audit ne le voient. Ecrit dans "
                 f"{', '.join(sorted(chars[c]))}")
    verifier("glyphes : tous les caracteres recoltes ont ete construits",
             vus == len(chars), f"{vus} construits sur {len(chars)} recoltes")
    return vus, len(fichiers)


# ───────────────────────────────────────────────────────────────────────────
# 4. L'ETALON -- un instrument dont on n'a pas vu sonner l'alarme ne mesure rien
# ───────────────────────────────────────────────────────────────────────────

def _copier(dst_scenes, dst_voix):
    """Une copie de travail des fichiers qui existent. Les absents restent absents :
    l'etalon doit s'exercer sur l'etat REEL, pas sur un etat reve."""
    import shutil
    for _, module, base, _ in EPISODES:
        for src, dst in ((SCENES / f"{module}.py", dst_scenes / f"{module}.py"),
                         (VOIX / f"{base}.json", dst_voix / f"{base}.json")):
            if src.exists():
                shutil.copy2(src, dst)
    for s in SOCLES:
        if (SCENES / f"{s}.py").exists():
            shutil.copy2(SCENES / f"{s}.py", dst_scenes / f"{s}.py")


def etalon():
    """⭐⭐ IL FABRIQUE CHAQUE FAUTE QUE L'OUTIL PRETEND VOIR, et il verifie qu'il
    sonne sur chacune -- ET QU'IL SE TAIT SUR LES FICHIERS INTACTS. Un instrument dont
    on n'a pas vu l'etalon crier n'a pas de silence qui vaille quelque chose."""
    global alarmes, n_controles
    import tempfile
    cas = []

    def injecter(nom, patch):
        """Copie l'etat reel, applique `patch(scenes, voix)`, relit tout, et exige au
        moins une alarme."""
        global alarmes, n_controles
        alarmes, n_controles = [], 0
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            (t / "s").mkdir()
            (t / "v").mkdir()
            _copier(t / "s", t / "v")
            patch(t / "s", t / "v")
            try:
                controles_fichiers(t / "s", t / "v")
            except Exception as exc:                      # noqa: BLE001
                alarmes.append(f"exception : {exc!r}")
        cas.append((nom, len(alarmes) > 0, len(alarmes)))

    # a) UNE DERIVEE FAUSSE -- la formule annoncee n'est pas la derivee
    alarmes, n_controles = [], 0
    verifier("faute injectee : (x⁵)′ = 5x³",
             formule_juste(lambda x: x ** 5, lambda x: 5 * x ** 3, (0.4, 2.0)),
             "doit sonner")
    cas.append(("une derivee fausse", len(alarmes) == 1, len(alarmes)))

    # b) UN LEURRE EGAL A LA BONNE REPONSE -- il n'est plus un leurre
    alarmes, n_controles = [], 0
    verifier("faute injectee : leurre 5x⁴ sur (x⁵)′",
             leurre_faux(lambda x: x ** 5, lambda x: 5 * x ** 4, (0.4, 1.0, 2.0)),
             "doit sonner")
    cas.append(("un leurre egal a la bonne reponse", len(alarmes) == 1, len(alarmes)))

    # c) UNE MAUVAISE PLACE DE BONNE REPONSE (le compte A/B/C du § 4.5)
    def p_place(s, v):
        p = s / "der_formules.py"
        p.write_text(p.read_text(encoding="utf-8")
                     .replace('{"fs_enonce": 32}, "B")', '{"fs_enonce": 32}, "C")', 1),
                     encoding="utf-8")
    injecter("la bonne reponse deplacee de B en C (§ 4.5)", p_place)

    # d) UNE QUATRIEME PROPOSITION -- `zip(\"ABC\", choix)` la tronquerait EN SILENCE
    def p_quatre(s, v):
        p = s / "der_formules.py"
        p.write_text(p.read_text(encoding="utf-8")
                     .replace("(\"5x⁶, on monte\", \"l'exposant\")]",
                              "(\"5x⁶, on monte\", \"l'exposant\"), "
                              "(\"x⁵/5\",)]", 1), encoding="utf-8")
        q = v / "terminale-der-formules.json"
        d = json.loads(q.read_text(encoding="utf-8"))
        d["04-question"] = d["04-question"].replace(
            "Mets pause", "D : x puissance 5 sur 5. Mets pause", 1)
        q.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    injecter("une QUATRIEME proposition (scene + voix)", p_quatre)

    # e) UN GLYPHE MORT ⩽ (U+2A7D), dans la voix ET dans la scene
    def p_glyphe(s, v):
        q = v / "terminale-der-formules.json"
        d = json.loads(q.read_text(encoding="utf-8"))
        d["06-piege"] = d["06-piege"] + " Et x ⩽ 2."
        q.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
        # ⭐ Dans une CHAINE, pas dans un commentaire : c'est la chaine qui est rendue.
        p = s / "der_formules.py"
        p.write_text(p.read_text(encoding="utf-8")
                     .replace('"La dérivée de √x vaut :"',
                              '"La dérivée de √x vaut, "'
                              '"pour x ⩾ 0 :"', 1), encoding="utf-8")
    injecter("un glyphe mort ⩽ / ⩾ (voix + scene, dans des CHAINES)",
             p_glyphe)

    # f) LA REPONSE DANS L'ECRAN DE GARDE -- le contre-controle du § 3, regle 6
    def p_titre(s, v):
        p = s / "der_formules.py"
        p.write_text(p.read_text(encoding="utf-8")
                     .replace('"à quelle vitesse, pile à cet instant ?"',
                              '"la pente vaut 5x⁴, pile à cet instant ?"', 1),
                     encoding="utf-8")
    injecter("la reponse de 04 ecrite dans l'ecran de garde", p_titre)

    # g) UNE VALEUR DE VOIX FAUSSE -- une faute de frappe que l'eleve ENTEND
    def p_valeur(s, v):
        q = v / "terminale-der-formules.json"
        d = json.loads(q.read_text(encoding="utf-8"))
        d["05-appliquer"] = d["05-appliquer"].replace(
            "6 mètres par seconde", "7 mètres par seconde", 1)
        q.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    injecter("une valeur FAUSSE dans une voix (6 → 7 m/s)", p_valeur)

    # h) LA LETTRE DE LA VOIX QUI NE SUIT PLUS LA SCENE
    def p_lettre(s, v):
        q = v / "terminale-der-formules.json"
        d = json.loads(q.read_text(encoding="utf-8"))
        d["07b-reponse"] = d["07b-reponse"].replace(
            "Réponse A", "Réponse C", 1)
        q.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    injecter("la voix annonce une autre lettre que la scene", p_lettre)

    # i) UN FICHIER DER_* INCONNU DU MANIFESTE -- ⛔ pas de repli silencieux
    def p_inconnu(s, v):
        (s / "der_mystere.py").write_text("Q04 = ([], [], {}, \"A\")\n",
                                          encoding="utf-8")
    injecter("un fichier der_* inconnu du manifeste", p_inconnu)

    # j) ⭐ UNE VALEUR FAUSSE DANS UNE VOIX JUSQUE-LA NON COUVERTE PAR LA TABLE.
    # ⛔⛔ C'est le trou n° 1 mesure par le chef : la table ne touchait que 6 des 14
    # voix, et « 40 valeurs verifiees » laissait croire qu'elle les touchait toutes.
    # Cette faute-ci est dans E7 : si elle sonne, la couverture est reelle.
    def p_non_couverte(s, v):
        q = v / "terminale-der-optimisation.json"
        d = json.loads(q.read_text(encoding="utf-8"))
        d["05-appliquer"] = d["05-appliquer"].replace(
            "c'est-à-dire 200 mètres carrés",
            "c'est-à-dire 220 mètres carrés", 1)
        q.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    injecter("une valeur fausse dans une voix jadis NON couverte (E7, 200 → 220)",
             p_non_couverte)

    # k) ⭐⭐ LE GARDE-FOU DE COUVERTURE LUI-MEME. C'est le cœur du trou n° 1 : la
    # table ne touchait que 6 voix sur 14, et rien ne le disait. On RETIRE donc de la
    # table toutes les entrees d'une voix presente, et on exige que l'outil le CRIE.
    # ⛔ Un etalon qui n'injecte la faute que dans les donnees ne teste jamais le
    # garde-fou qui porte sur l'INSTRUMENT.
    global VALEURS_VOIX
    sauve = VALEURS_VOIX
    alarmes, n_controles = [], 0
    try:
        VALEURS_VOIX = [e for e in sauve if e[0] != "terminale-der-tangente"]
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            (t / "s").mkdir()
            (t / "v").mkdir()
            _copier(t / "s", t / "v")
            controles_fichiers(t / "s", t / "v")
        vu_trou = any("couverte par la table" in a for a in alarmes)
    finally:
        VALEURS_VOIX = sauve
    cas.append(("⭐ une voix presente que la table ne couvre plus, non declaree",
                vu_trou, len(alarmes)))

    # l) ⭐⭐ UN TOFU DANS UNE SCENE, VU SANS L'AIDE D'AUCUNE LISTE. Le detecteur ne
    # connait pas « ⩽ » : il interroge la police caractere par caractere.
    alarmes, n_controles = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        (t / "s").mkdir()
        (t / "v").mkdir()
        _copier(t / "s", t / "v")
        p = t / "s" / "der_formules.py"
        p.write_text(p.read_text(encoding="utf-8")
                     .replace('"La dérivée de √x vaut :"',
                              '"La dérivée de √x vaut, x ⩽ 9 :"',
                              1), encoding="utf-8")
        vus_tofu, _ = controles_glyphes(t / "s", t / "v")
        tofu_vu = any("2A7D" in a for a in alarmes)
    cas.append((f"⭐ un TOFU ⩽ dans une scene, vu SANS liste "
                f"({vus_tofu} caracteres interroges)", tofu_vu, len(alarmes)))

    # m) ⭐ ET LE DETECTEUR DE GLYPHES SE TAIT SUR L'ETAT INTACT.
    alarmes, n_controles = [], 0
    vus_ok, fich_ok = controles_glyphes()
    cas.append((f"⭐ les glyphes de l'etat intact sont tous bons "
                f"({vus_ok} caracteres, {fich_ok} fichiers)",
                not alarmes and vus_ok > 0, len(alarmes)))

    # n) ⭐⭐ ET LE SILENCE SUR L'ETAT INTACT. Un instrument qui crie sur tout ne dit
    # rien. On rejoue le PARCOURS COMPLET sur une copie fidele, et on exige ZERO.
    alarmes, n_controles = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        (t / "s").mkdir()
        (t / "v").mkdir()
        _copier(t / "s", t / "v")
        controles_valeurs()
        c_intact = controles_fichiers(t / "s", t / "v")
        n_intact, muettes = n_controles, list(alarmes)
    cas.append((f"⭐ SILENCE sur l'etat intact ({n_intact} controles, "
                f"{c_intact.scenes} scenes, {c_intact.voix} voix)",
                not muettes, len(muettes)))

    # k) ⭐⭐ LE CODE DE SORTIE. Une alarme qui s'imprime et un code 0 laissent passer
    # la faute : un script appelant ne lit pas la sortie, il lit le code.
    alarmes, n_controles = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        (t / "s").mkdir()
        (t / "v").mkdir()
        _copier(t / "s", t / "v")
        p_valeur(t / "s", t / "v")
        controles_valeurs()
        controles_fichiers(t / "s", t / "v")
        code = 1 if alarmes else 0
    cas.append((f"le PARCOURS COMPLET rend un code non nul ({code}) sur un etat "
                f"fautif", code != 0, code))

    print(f"ETALON -- {len(cas)} cas, dont une faute par famille que l'outil "
          f"pretend voir :")
    muets = 0
    for nom, vu, n in cas:
        marque = "VU    " if vu else "MUET  "
        print(f"  {marque}  {nom}  [{n}]")
        if not vu:
            muets += 1
    print()
    if muets:
        print(f"ETALON ECHOUE : {muets} cas sur {len(cas)} non vu(s)")
        if muettes:
            print("   alarmes parasites sur l'etat intact :")
            for a in muettes[:10]:
                print(f"     - {a}")
        return 1
    print(f"ETALON : {len(cas)} cas sur {len(cas)}. Chaque faute a sonne, l'etat "
          f"intact est reste muet,")
    print("et le parcours complet rend bien un code non nul quand une faute est la.")
    return 0


def main():
    if "--etalon" in sys.argv:
        return etalon()

    controles_valeurs()
    c = controles_fichiers()
    c.glyphes, c.glyphes_fichiers = controles_glyphes()
    ecrits = 16 - len(c.absents)
    total_q = sum(c.lettres.values())

    # ⭐ LE DENOMINATEUR FAIT PARTIE DU RESULTAT. « 0 faute » sans « sur combien ? »
    # est la phrase qu'un outil de cette serie a deja prononcee en ne regardant rien.
    print(f"{n_controles} controles RECALCULES sur la serie derivation.")
    print(f"  · {n_derivees} derivees recalculees par difference centree (h = 1e-6), "
          f"formules annoncees ET leurres")
    print(f"  · {c.questions} questions examinees dans les scenes "
          f"({c.cartes_contre} bonnes reponses passees au contre-controle du titre, "
          f"{c.cartes_trop_courtes} ecartee(s) comme trop courte(s))")
    # ⭐⭐ LE DENOMINATEUR HONNETE, PAS LE FLATTEUR. « 14 voix ouvertes, 40 valeurs
    # verifiees » se lit « les 14 voix sont verifiees » : faux. La table des valeurs ne
    # touche qu'une partie des fichiers, et c'est CE chiffre-la qui compte.
    n_trouvees = len(c.voix_trouvees)
    n_couv = len(c.voix_couvertes)
    trous = sorted(c.voix_trouvees - c.voix_couvertes)
    print(f"  · {c.voix} voix ouvertes et controlees en STRUCTURE "
          f"(cles, glyphes, trois cartes, lettre)")
    print(f"  · {c.valeurs} valeurs annoncees a l'eleve RECALCULEES, "
          f"dans {n_couv}/{n_trouvees} fichiers de voix couverts par la table")
    if trous:
        print(f"    ⛔ non couverts, donc NON mesures : "
              f"{', '.join(t + '.json' for t in trous)}")
    print(f"  · {c.glyphes} caracteres non-ASCII distincts interroges un a un dans la "
          f"police (submobjects), sur {c.glyphes_fichiers} fichiers")
    print(f"  · {c.scenes} scenes lues, sur {ecrits}/16 episodes presents "
          f"({len(c.absents)} absents : {' '.join(c.absents) or 'aucun'})")
    print(f"  · place de la bonne reponse, RECOMPTEE sur les scenes : "
          f"A = {c.lettres['A']} · B = {c.lettres['B']} · C = {c.lettres['C']}, "
          f"sur {total_q} questions trouvees")
    t45 = [L for lettres in PLACE_ATTENDUE.values() for L in lettres]
    print(f"    le tableau du § 4.5, ADDITIONNE : A = {t45.count('A')} · "
          f"B = {t45.count('B')} · C = {t45.count('C')}, sur {len(t45)} places "
          f"annoncees")
    print(f"    ⛔ les deux comptes ne se comparent PAS terme a terme : "
          f"{total_q} questions ecrites contre {len(t45)} annoncees. Chaque lettre "
          f"ecrite a ete confrontee une a une a sa case du § 4.5.")

    if alarmes:
        print(f"\n{len(alarmes)} ALARME(S) :")
        for a in alarmes:
            print(f"  - {a}")
        return 1
    print("\nToutes les affirmations chiffrees LUES sont justes.")
    print("⛔ Ce que ce controleur NE voit PAS : la plausibilite d'un leurre, le fait")
    print("   qu'une FIGURE ne donne pas sa propre reponse, qu'un enonce dit ce que le")
    # ⛔ Ce nombre est CALCULE. Il a ete ecrit « dix » en dur, et il est devenu un
    # souvenir des le lendemain : un chiffre non mesure est un souvenir.
    print(f"   manifeste dit, les valeurs des {len(trous)} voix non couvertes, et les")
    print(f"   {len(c.absents)} episodes qui ne sont pas encore ecrits "
          f"({' '.join(c.absents) or 'aucun'}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
