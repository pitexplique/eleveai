# « Mon cahier de vacances de 3e » : MISSION BREVET (révisions de la 3e).
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Les cahiers PDF (Noël ULIS, CP, 6e) : « ils ont adoré ». Frédéric : « tu me fais
# les mêmes de la 5e à la 3e », « ça doit coller au programme de maths de leur
# classe », « regarde bien les notions de maths de chaque programme puis les
# envies des enfants à leur âge ! ». Donc : 100 % MATHS, les révisions de 3e,
# pour un élève de 14-15 ans moyen à fragile, « prêt pour le brevet et la
# seconde ». Ton d'ado à ado, sobre, un peu d'humour ; Ti Margo en complice.
#
# ── LES NOTIONS DE 3e (lib/tutor-v4/knowledge/maths/3e/notions.ts) ────────────
# Nombres     fraction_rationnel (calculer, fraction d'une quantité) ...... J1 J6
#             entier_puissance (calcul, puissances de 10, écr. scientifique) J2 J6 J14
#             entier_racine_carree (carrés parfaits, encadrer) ............ J10
#             entier_arithmetique (premiers, décomposition, PGCD en problème) J1
#             prop_proportionnalite (tableau, %, évolutions, vitesse, débit) J2 J3 J8 J11 J14
# Algèbre     litteral_calcul (développer, réduire, substituer, factoriser,
#               identités remarquables, programme de calcul) ............ J4 J8 J12 J13
#             equation_resolution (1er degré, produit nul, x² = a, problème) J3 J6 J7 J9
# Fonctions   fonction_generalite (image, antécédent, lecture graphique) . J4 J13
#             affine_fonction (tableau, coef. directeur, ordonnée à l'origine,
#               tracer, comparer deux tarifs) ........................... J7 J9 J15
# Géométrie   triangle_figure (somme des angles, inégalité triangulaire) .. J11
#             pythagore_theoreme (hypoténuse, côté, réciproque) ........... J2 J4 J12
#             thales_theoreme (longueurs, réciproque) ..................... J5 J15
#             trigo_trigonometrie (choisir le rapport, longueur, angle) .... J7 J13
#             sym_transformation (homothétie, effet sur longueurs et aires) J10
#             volume_geometrie_espace + sections_solides (sections planes) . J14
# Grandeurs   aire_perimetre + aire_surface (cercle, disque) .............. J9
#             volume_solide (pavé, cylindre, cône, boule, unités, L) ....... J5 J12 J14
# Données     stat_statistique (moyenne, médiane, étendue) ................ J3 J11
#             proba_experience (simple, contraire, deux épreuves) ......... J5 J8 J15
# Algo        algo_programmation (Scratch : variable et boucle) ........... J10 J12
# Laissées de côté : stat_classes, aire_solides, angles_cercle, relations_metriques
# (hors du programme français, masquées sur le site) ; démonstrations rédigées
# longues (rien à corriger case par case pour un élève fragile).
#
# ⭐ Même gabarit (`cahier_noel_ulis` = N, cartes et pastilles) ; pages QR du corrigé
# et du Coach du CP (CP), retouchées pour des 3e (pas de « avec un adulte ») ;
# blocs Scratch et solides du 6e (S6). Habillage « MISSION BREVET » : 3 missions
# de 5 jours (le stage d'observation et les métiers, le festival et le scooter,
# objectif brevet en sport), une auto-évaluation à chaque page (pas d'étoiles).
# ⭐ Chaque activité écrit ses réponses EN ROUGE quand N.CORRIGE est vrai,
# CALCULÉES depuis les données (fractions exactes, petit moteur de polynômes).
# ⛔ La Réunion ≈ 4 % : un seul contexte (le trail du Grand Raid, J13).
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_3e_vacances.py       → le cahier + le corrigé (PDF)
#   python manim/cahier_3e_vacances.py 7     → le jour 7 seul (PNG, contrôle)
#   python manim/cahier_3e_vacances.py 7c    → le même, corrigé
# Sorties : public/cahier-vacances/3e/mon-cahier-de-vacances-3e.pdf
#           public/cahier-vacances/3e/corrige-3e.pdf

import math
import re
import sys
from decimal import Decimal
from fractions import Fraction as Fr
from math import gcd, isqrt
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_noel_ulis as N  # noqa: E402
import cahier_cp_vacances as CP  # noqa: E402
import cahier_6e_vacances as S6  # noqa: E402
from cahier_noel_ulis import (  # noqa: E402
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, JAUNE_CLAIR, MARGE, MARGO, MARGO2, NAVY, ORANGE, ROUGE, VERT,
    VERT_FONCE, W, bulle, carte, case, emoji, margo, medaille, numero_de_page, pied, police, texte_centre,
)

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "3e"
CLASSE = "3e"
GRIS = (110, 120, 140)
ROUGE_CORR = N.ROUGE_CORR
VIOLET = (124, 58, 237)

N.COULEUR_MATIERE.update({
    "t_nb": (BLEU, (232, 241, 253)),
    "t_alg": (VIOLET, (243, 237, 255)),
    "t_fct": ((13, 128, 120), (225, 247, 244)),
    "t_geo": ((234, 88, 12), (255, 241, 226)),
    "t_mes": ((2, 132, 199), (224, 244, 254)),
    "t_don": ((22, 140, 74), (226, 250, 235)),
    "t_algo": ((190, 24, 93), (253, 236, 245)),
})


def corrige():
    return N.CORRIGE


# ── LE CALCUL EXACT : fractions et petits polynômes en x ──────────────────────
class P:
    """Un polynôme en x à coefficients fractionnaires (assez pour la 3e)."""

    def __init__(self, c=None):
        self.c = {k: Fr(v) for k, v in (c or {}).items() if Fr(v) != 0}

    @staticmethod
    def de(v):
        return v if isinstance(v, P) else P({0: v})

    def __add__(self, o):
        o = P.de(o)
        r = dict(self.c)
        for k, v in o.c.items():
            r[k] = r.get(k, 0) + v
        return P(r)

    __radd__ = __add__

    def __neg__(self):
        return P({k: -v for k, v in self.c.items()})

    def __sub__(self, o):
        return self + (-P.de(o))

    def __rsub__(self, o):
        return P.de(o) - self

    def __mul__(self, o):
        o = P.de(o)
        r = {}
        for k, v in self.c.items():
            for k2, v2 in o.c.items():
                r[k + k2] = r.get(k + k2, 0) + v * v2
        return P(r)

    __rmul__ = __mul__

    def __truediv__(self, o):
        return P({k: v / Fr(o) for k, v in self.c.items()})

    def __pow__(self, n):
        r = P({0: 1})
        for _ in range(int(n)):
            r = r * self
        return r

    def deg(self):
        return max(self.c, default=0)

    def coef(self, k):
        return self.c.get(k, Fr(0))

    def __call__(self, x):
        return sum((v * Fr(x) ** k for k, v in self.c.items()), Fr(0))


X = P({1: 1})


def _racine(n):
    r = isqrt(int(n))
    return Fr(r) if r * r == n else math.sqrt(n)


def py(s):
    """« 3(x + 4) », « 2/3 + 1/6 », « 10^−2 », « 20 % de 45 », « √49 » → Python exact."""
    s = re.sub(r"(\d+)/(\d+)", r"(\1/\2)", s)  # 5/6 ÷ 1/3 : chaque fraction est un bloc
    s = (s.replace("−", "-").replace("×", "*").replace("÷", "/").replace("²", "^2").replace("³", "^3")
         .replace("\u00a0", "").replace("\u202f", "").replace(" ", ""))
    s = re.sub(r"(\d+(?:,\d+)?)%de", r"(\1/100)*", s)
    s = re.sub(r"√(\d+)", r"R(\1)", s)
    s = re.sub(r"\d+(?:,\d+)?", lambda m: f"Fr('{m.group().replace(',', '.')}')", s)
    s = s.replace("^", "**")
    s = re.sub(r"(\)|x)(?=[(x]|Fr|R\()", r"\1*", s)
    return s


def evalue(s):
    return eval(py(s), {"Fr": Fr, "R": _racine, "x": X})  # noqa: S307 (nos propres données)


def nb(v, arrondi=None, fraction=False):
    """Un nombre écrit à la française : 1 000 ; 0,01 ; 5/2 ; −3 ; arrondi au besoin."""
    if isinstance(v, P):
        return poly(v) if v.deg() > 0 else nb(v.coef(0), arrondi)
    if isinstance(v, float) or arrondi is not None:
        v = round(float(v), arrondi or 0)
        if arrondi in (None, 0):
            v = int(round(v))
    if isinstance(v, Fr) and v.denominator != 1:
        dd = v.denominator
        while dd % 2 == 0:
            dd //= 2
        while dd % 5 == 0:
            dd //= 5
        if dd != 1 or fraction:
            return ("−" if v < 0 else "") + f"{abs(v.numerator)}/{v.denominator}"
        v = Decimal(v.numerator) / Decimal(v.denominator)
    if isinstance(v, Fr):
        v = v.numerator
    signe = "−" if v < 0 else ""
    v = abs(v)
    if isinstance(v, (Decimal, float)) and v != int(v):
        ent, dec = f"{v:f}".rstrip("0").split(".")
        return signe + f"{int(ent):,}".replace(",", " ") + "," + dec
    return signe + f"{int(v):,}".replace(",", " ")


def poly(p):
    """Un polynôme écrit comme au tableau : x² + 7x − 3."""
    out = ""
    for k in sorted(p.c, reverse=True):
        v = p.c[k]
        a = abs(v)
        lit = {0: "", 1: "x"}.get(k, f"x{'²' if k == 2 else '³'}")
        txt = (nb(a) if (a != 1 or k == 0) else "") + lit
        if not out:
            out = ("−" if v < 0 else "") + txt
        else:
            out += (" − " if v < 0 else " + ") + txt
    return out or "0"


def _kx(k, m):
    """k x + m, les signes bien mis : « 2x − 3 »."""
    return poly(P({1: k, 0: m}))


def factorise(p):
    """Les factorisations de 3e : facteur commun, a² − b², (a ± b)²."""
    ent = [abs(v.numerator) for v in p.c.values()]
    g = 0
    for e in ent:
        g = gcd(g, e)
    xf = min(p.c)
    if (g > 1 or xf > 0) and len(p.c) > 1:
        q = P({k - xf: v / g for k, v in p.c.items()})
        return f"{g if g > 1 else ''}{'x' if xf else ''}({poly(q)})"
    a, b, c = p.coef(2), p.coef(1), p.coef(0)
    if p.deg() == 2 and b == 0 and c < 0:
        k, m = _racine(a), _racine(-c)
        return f"({_kx(k, -m)})({_kx(k, m)})"
    if p.deg() == 2:
        k, m = _racine(a), _racine(c)
        if isinstance(k, Fr) and isinstance(m, Fr) and abs(b) == 2 * k * m:
            return f"({_kx(k, m if b > 0 else -m)})²"
    raise ValueError(f"je ne sais pas factoriser {poly(p)}")


def resout(eq):
    """Les solutions d'une équation en x, rangées : 1er degré, produit nul, x² = a."""
    g, dr = eq.split("=")
    p = P.de(evalue(g)) - P.de(evalue(dr))
    if p.deg() == 1:
        return [-p.coef(0) / p.coef(1)]
    a, b, c = p.coef(2), p.coef(1), p.coef(0)
    disc = b * b - 4 * a * c
    rd = _racine(disc) if disc.denominator == 1 else None
    assert isinstance(rd, Fr), f"{eq} : solutions non rationnelles"
    return sorted({(-b - rd) / (2 * a), (-b + rd) / (2 * a)})


# ── L'ÉCRITURE DES EXPRESSIONS : fractions en colonne, puissances, cases ──────
FRAC = re.compile(r"^(−?[\dA-Zx,]+)/([\dA-Zx,]+)$")  # « m/s » reste en ligne
POW = re.compile(r"^(.+)\^(−?\d+|☐)$")
BOITES = {"☐": 1.45, "▭": 2.8, "▬": 4.6}


def expr(d, x, cy, s, f, reps=None, dessiner=True):
    """Écrit « 2/3 + 1/6 = ☐ » : les fractions EN COLONNE, « a^n » en exposant,
    ☐ ▭ ▬ = des cases (petite, moyenne, large). Les réponses rouges remplissent
    les cases dans l'ordre (en mode corrigé). Renvoie la largeur."""
    x0 = x
    gap = f.size * 0.3
    reps = [r if isinstance(r, str) else nb(r) for r in (reps or [])]
    nom = Path(f.path).name

    def boite(xx, cyy, w, hh):
        if dessiner:
            case(d, xx, cyy - hh / 2, w, hh)
            if corrige() and reps:
                S6.ecrit_rouge(d, xx + w / 2, cyy, reps.pop(0), w, hh)

    for tok in s.split(" "):
        m, mp = FRAC.match(tok), POW.match(tok)
        if tok in BOITES:
            w = f.size * BOITES[tok]
            boite(x, cy, w, f.size * 1.45)
        elif m:
            ff = police(nom, round(f.size * 0.78))
            w = max(d.textlength(m.group(1), font=ff), d.textlength(m.group(2), font=ff)) + 24
            if dessiner:
                d.text((x + w / 2, cy - 10), m.group(1), font=ff, fill=NAVY, anchor="ms")
                d.line([(x, cy), (x + w, cy)], fill=NAVY, width=max(5, f.size // 14))
                d.text((x + w / 2, cy + 10), m.group(2), font=ff, fill=NAVY, anchor="mt")
        elif mp:
            base, ex = mp.group(1), mp.group(2)
            wb = d.textlength(base, font=f)
            fe = police(nom, round(f.size * 0.6))
            if dessiner:
                d.text((x, cy), base, font=f, fill=NAVY, anchor="lm")
            if ex == "☐":
                c = f.size * 0.8
                boite(x + wb + 8, cy - f.size * 0.4, c, c)
                w = wb + 8 + c
            else:
                if dessiner:
                    d.text((x + wb + 3, cy - f.size * 0.06), ex, font=fe, fill=NAVY, anchor="ls")
                w = wb + 3 + d.textlength(ex, font=fe)
        else:
            w = d.textlength(tok, font=f)
            if dessiner:
                d.text((x, cy), tok, font=f, fill=NAVY, anchor="lm")
        x += w + gap
    return x - gap - x0


def couper(d, texte, f, largeur):
    return S6.couper(d, texte, f, largeur)


def rappel(d, texte, y, x=MARGE + 70, largeur=W - 2 * MARGE - 140):
    f = police("arialbd.ttf", 48)
    while d.textlength(texte, font=f) > largeur and f.size > 34:
        f = police("arialbd.ttf", f.size - 2)
    d.text((x, y), texte, font=f, fill=GRIS)


def entoure(d, x0, y0, x1, y1):
    if corrige():
        d.ellipse([x0, y0, x1, y1], outline=ROUGE_CORR, width=9)


def choix(d, x, cy, options, bon, f, couleur=(22, 120, 60)):
    """Des mots à entourer ; en corrigé, le bon est entouré en rouge."""
    for o in options:
        lo = d.textlength(o, font=f)
        d.text((x, cy), o, font=f, fill=couleur, anchor="lm")
        if o == bon:
            entoure(d, x - 30, cy - f.size * 0.85, x + lo + 30, cy + f.size * 0.85)
        x += lo + 90
    return x


# ── LES LIGNES À REMPLIR (calculs, équations, %, racines, QCM…) ───────────────
# Chaque ligne = (texte avec ses cases, [réponses CALCULÉES]) ; ou un QCM.
def _boite_pour(t):
    return "☐" if len(t) <= 2 else ("▭" if len(t) <= 8 else "▬")


def c(q, arrondi=None, fraction=False):
    """« q = ☐ » ; la réponse = q calculé (fraction=True : on la garde en fraction)."""
    r = nb(evalue(q), arrondi, fraction)
    return (f"{q} {'≈' if arrondi is not None else '='} {_boite_pour(r)}", [r])


def dev(q):
    r = poly(P.de(evalue(q)))
    return (f"{q} = {_boite_pour(r)}", [r])


def fact(q):
    r = factorise(P.de(evalue(q)))
    return (f"{q} = {_boite_pour(r)}", [r])


def eq(e):
    s = resout(e)
    if len(s) == 1:
        return (f"{e}   donc   x = ☐", [nb(s[0])])
    return (f"{e}   donc   x = ☐   ou   x = ☐", [nb(v) for v in s])


def sub(q, v):
    r = nb(P.de(evalue(q))(v))
    return (f"Si x = {nb(v)} :   {q} = {_boite_pour(r)}", [r])


def sci(n):
    v = Decimal(n.replace(" ", "").replace(" ", "").replace(",", "."))
    e = v.adjusted()
    m = v.scaleb(-e).normalize()
    return (f"{n} = ☐ × 10^☐", [nb(Fr(str(m))), nb(e)])


def enc(n):
    r = isqrt(n)
    return (f"☐ < √{n} < ☐", [r, r + 1])


def angle3(a, b):
    return (f"Angles {a}° et {b}° :   le 3e angle = ☐ °", [180 - a - b])


def evo(prix, pct):
    r = nb(Fr(prix) * (1 + Fr(pct) / 100))
    signe = "+" if pct > 0 else "−"
    return (f"{prix} € avec {signe}{abs(pct)} %  :   ☐ €", [r])


def coef_evo(pct):
    signe = "+" if pct > 0 else "−"
    return (f"{signe}{abs(pct)} %  c'est  × ☐", [nb(1 + Fr(pct) / 100)])


def qcm(texte, options, bon, solide=None):
    return ("qcm", texte, options, bon if isinstance(bon, str) else options[bon], solide)


def act_lignes(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], a["mat"], a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
    items, cols = a["items"], a.get("cols", 1)
    rangs = math.ceil(len(items) / cols)
    ys = N.lignes(haut, bas, rangs)
    colw = (W - 2 * MARGE - 140) / cols
    tq = 62  # la taille commune des QCM de la carte
    for it in items:
        if it[0] == "qcm":
            _, texte, options, _b, solide = it
            dispo = colw - (180 if solide else 0)
            while tq > 40 and (d.textlength(texte, font=police("arialbd.ttf", tq)) + 40
                               + sum(d.textlength(o, font=police("ariblk.ttf", tq - 2)) + 90 for o in options)) > dispo:
                tq -= 2
    for i, it in enumerate(items):
        r, k = divmod(i, cols)
        x = MARGE + 70 + k * colw
        cy = ys[r]
        if it[0] == "qcm":
            _, texte, options, bon, solide = it
            if solide:
                S6._solide(d, solide, x + 75, cy, 150)
                x += 180
            f = police("arialbd.ttf", tq)
            ft = police("ariblk.ttf", tq - 2)
            d.text((x, cy), texte, font=f, fill=NAVY, anchor="lm")
            choix(d, x + d.textlength(texte, font=f) + 50, cy, options, bon, ft)
            continue
        s, reps = it
        taille = a.get("taille", 80)
        f = police("ariblk.ttf", taille)
        while expr(d, 0, 0, s, f, dessiner=False) > colw - 80 and taille > 44:
            taille -= 3
            f = police("ariblk.ttf", taille)
        expr(d, x, cy, s, f, reps=reps)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def lignes(mat, picto, consigne, *items, cols=1, rappel=None, taille=80):
    return {"type": "lignes", "mat": mat, "picto": picto, "consigne": consigne, "items": list(items),
            "cols": cols, "rappel": rappel, "taille": taille}


# ── LES PROBLÈMES : le texte se fabrique avec les données, la réponse se calcule ─
def act_probleme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], a["mat"], a["num"], a["titre"], a["picto"])
    if a.get("rappel"):
        bas -= 80
    ft = police("arialbd.ttf", 64)
    x0 = MARGE + 70
    larg = W - 2 * MARGE - 140
    morceaux = couper(d, a["texte"], ft, larg)
    hq = 160
    total = 84 * len(morceaux) + 30 + hq * len(a["questions"])
    y = haut + max(0, (bas - haut - total) / 2)
    for l in morceaux:
        d.text((x0, y), l, font=ft, fill=NAVY)
        y += 84
    y += 30 + hq / 2
    fq = police("ariblk.ttf", 66)
    for q in a["questions"]:
        if q[0] == "choix":
            _, label, options, fn = q
            d.text((x0, y), label, font=fq, fill=NAVY, anchor="lm")
            choix(d, x0 + d.textlength(label, font=fq) + 60, y, options, fn(**a["data"]), fq)
        else:
            label, fn, unite = q[:3]
            arr = q[3] if len(q) > 3 else None
            r = nb(fn(**a["data"]), fraction=True) if arr == "frac" else nb(fn(**a["data"]), arr)
            expr(d, x0, y, f"{label} {_boite_pour(r)} {unite}".strip(), fq, reps=[r])
        y += hq
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def probleme(mat, picto, titre, texte, data, *questions, rappel=None):
    t = texte.format(**{k: (nb(v) if isinstance(v, (int, Fr)) else v) for k, v in data.items()})
    return {"type": "probleme", "mat": mat, "picto": picto, "titre": titre, "texte": t, "data": data,
            "questions": list(questions), "rappel": rappel, "_txt": t}


# ── LES TABLEAUX : proportionnalité, valeurs d'une fonction ───────────────────
def act_tableau(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], a["mat"], a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
    (l1, v1), (l2, v2) = a["lignes"]
    n = len(v1)
    fl = police("ariblk.ttf", 56)
    wl = max(d.textlength(l1, font=fl), d.textlength(l2, font=fl)) + 60
    x0 = MARGE + 70
    wc = min(260, (W - 2 * MARGE - 140 - wl) / n)
    hc = min(190, (bas - haut - 40) / 2)
    yt = haut + (bas - haut - 2 * hc) / 2
    # Les valeurs manquantes : la fonction (poly) ou le coefficient de proportionnalité.
    if a["calc"] == "prop":
        k = next(Fr(y) / Fr(x) for x, y in zip(v1, v2) if x is not None and y is not None)
        f1 = lambda y: Fr(y) / k  # noqa: E731
        f2 = lambda x: Fr(x) * k  # noqa: E731
    else:
        p = P.de(evalue(a["calc"]))
        f2 = p
        f1 = None
    fv = police("ariblk.ttf", 66)
    for r, (lab, vals) in enumerate(a["lignes"]):
        y = yt + r * hc
        d.rectangle([x0, y, x0 + wl, y + hc], fill=(255, 255, 255), outline=NAVY, width=5)
        d.text((x0 + 30, y + hc / 2), lab, font=fl, fill=NAVY, anchor="lm")
        for j, v in enumerate(vals):
            xx = x0 + wl + j * wc
            d.rectangle([xx, y, xx + wc, y + hc], fill=BLANC, outline=NAVY, width=5)
            if v is not None:
                d.text((xx + wc / 2, y + hc / 2), nb(Fr(str(v))), font=fv, fill=NAVY, anchor="mm")
            else:
                case(d, xx + 25, y + 22, wc - 50, hc - 44)
                if corrige():
                    rep = f2(v1[j]) if r == 1 else f1(v2[j])
                    S6.ecrit_rouge(d, xx + wc / 2, y + hc / 2, nb(rep), wc - 50, hc - 44)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def tableau(mat, picto, consigne, l1, l2, calc, rappel=None):
    return {"type": "tableau", "mat": mat, "picto": picto, "consigne": consigne, "lignes": [l1, l2],
            "calc": calc, "rappel": rappel}


# ── LES FIGURES : triangles (Pythagore, trigo), Thalès ────────────────────────
def _caler(pts, box):
    """Met des points (repère maths, y vers le haut) dans la boîte en gardant les proportions."""
    x0, y0, x1, y1 = box
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    k = min((x1 - x0) / (max(xs) - min(xs)), (y1 - y0) / (max(ys) - min(ys)))
    ox = x0 + ((x1 - x0) - (max(xs) - min(xs)) * k) / 2
    oy = y0 + ((y1 - y0) - (max(ys) - min(ys)) * k) / 2
    return [(ox + (p[0] - min(xs)) * k, oy + (max(ys) - p[1]) * k) for p in pts]


def _dehors(p, g, dist):
    dx, dy = p[0] - g[0], p[1] - g[1]
    n = math.hypot(dx, dy) or 1
    return p[0] + dx / n * dist, p[1] + dy / n * dist


def figure(d, pts, noms, box, cotes=None, droit=None, angle=None, traits=None):
    """pts en repère maths ; noms des sommets ; cotes = {(i, j): texte} ;
    droit = indice de l'angle droit ; angle = (indice, texte) ; traits = segments en plus."""
    q = _caler(pts, box)
    g = (sum(p[0] for p in q) / len(q), sum(p[1] for p in q) / len(q))
    for i, j in (traits or [(0, 1), (1, 2), (2, 0)]):
        d.line([q[i], q[j]], fill=NAVY, width=8)
    fn = police("ariblk.ttf", 62)
    for p, nom in zip(q, noms):
        if nom:
            d.text(_dehors(p, g, 52), nom, font=fn, fill=NAVY, anchor="mm")
    if droit is not None:
        p = q[droit]
        voisins = [q[k] for k in range(3) if k != droit]
        u = [((v[0] - p[0]) / math.dist(v, p) * 50, (v[1] - p[1]) / math.dist(v, p) * 50) for v in voisins]
        d.line([(p[0] + u[0][0], p[1] + u[0][1]), (p[0] + u[0][0] + u[1][0], p[1] + u[0][1] + u[1][1]),
                (p[0] + u[1][0], p[1] + u[1][1])], fill=NAVY, width=6)
    if angle:
        i, t = angle
        p = q[i]
        voisins = [q[k] for k in range(3) if k != i]
        a1 = [math.degrees(math.atan2(v[1] - p[1], v[0] - p[0])) for v in voisins]
        lo, hi = sorted(a1)
        if hi - lo > 180:
            lo, hi = hi, lo + 360
        d.arc([p[0] - 110, p[1] - 110, p[0] + 110, p[1] + 110], lo, hi, fill=ORANGE, width=9)
        m = math.radians((lo + hi) / 2)
        d.text((p[0] + 175 * math.cos(m), p[1] + 175 * math.sin(m)), t, font=police("ariblk.ttf", 54),
               fill=ORANGE, anchor="mm")
    fc = police("ariblk.ttf", 54)
    for (i, j), t in (cotes or {}).items():
        mi = ((q[i][0] + q[j][0]) / 2, (q[i][1] + q[j][1]) / 2)
        pos = _dehors(mi, g, 60 + d.textlength(t, font=fc) * 0.28)
        couleur = ROUGE if "?" in t else BLEU
        d.text(pos, t, font=fc, fill=couleur, anchor="mm")
    return q


def act_figure(img, d, y0, a):
    """La figure à gauche, les lignes de calcul (cases) à droite."""
    haut, bas = carte(img, d, y0, y0 + a["h"], a["mat"], a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
    xf = MARGE + 60 + a.get("largeur_fig", 820)
    figure(d, a["pts"], a["noms"], (MARGE + 230, haut + 80, xf - 110, bas - 110), **a["fig"])
    if a.get("donnees"):
        fd = police("arialbd.ttf", 54)
        while d.textlength(a["donnees"], font=fd) > W - MARGE - 60 - xf and fd.size > 42:
            fd = police("arialbd.ttf", fd.size - 2)
        yy = haut + 10
        for l in couper(d, a["donnees"], fd, W - MARGE - 60 - xf):
            d.text((xf, yy), l, font=fd, fill=GRIS)
            yy += 66
        haut = yy + 10
    ys = N.lignes(haut, bas, len(a["items"]))
    for it, cy in zip(a["items"], ys):
        if it[0] == "qcm":
            _, texte, options, bon, _s = it
            fq = police("arialbd.ttf", 56)
            fo = police("ariblk.ttf", 60)
            larg_o = sum(d.textlength(o, font=fo) + 90 for o in options)
            if d.textlength(texte, font=fq) + 50 + larg_o < W - MARGE - 60 - xf:
                d.text((xf, cy), texte, font=fq, fill=NAVY, anchor="lm")
                choix(d, xf + d.textlength(texte, font=fq) + 50, cy, options, bon, fo)
                continue
            while d.textlength(texte, font=fq) > W - MARGE - 60 - xf and fq.size > 36:
                fq = police("arialbd.ttf", fq.size - 2)
            d.text((xf, cy - 45), texte, font=fq, fill=NAVY, anchor="lm")
            choix(d, xf + 30, cy + 45, options, bon, fo)
            continue
        s, reps = it
        taille = 70
        f = police("ariblk.ttf", taille)
        while expr(d, 0, 0, s, f, dessiner=False) > W - MARGE - 60 - xf and taille > 40:
            taille -= 3
            f = police("ariblk.ttf", taille)
        expr(d, xf, cy, s, f, reps=reps)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def fig_act(mat, picto, consigne, pts, noms, fig, *items, rappel=None, donnees=None, largeur_fig=820):
    return {"type": "figure", "mat": mat, "picto": picto, "consigne": consigne, "pts": pts, "noms": noms,
            "fig": fig, "items": list(items), "rappel": rappel, "donnees": donnees, "largeur_fig": largeur_fig}


# ── LE REPÈRE : lire une courbe, une droite ; tracer une droite affine ────────
def act_repere(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "t_fct", a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
    (xmin, xmax), (ymin, ymax) = a["fenetre"]
    c = min((bas - haut - 90) / (ymax - ymin), 1000 / (xmax - xmin))
    gx = MARGE + 90
    gy = haut + 10 + (bas - haut - 60 - (ymax - ymin) * c) / 2
    X_ = lambda x: gx + (x - xmin) * c  # noqa: E731
    Y_ = lambda y: gy + (ymax - y) * c  # noqa: E731
    d.rectangle([gx, gy, X_(xmax), Y_(ymin)], fill=BLANC)
    for i in range(xmin, xmax + 1):
        d.line([(X_(i), gy), (X_(i), Y_(ymin))], fill=(200, 212, 230), width=3)
    for j in range(ymin, ymax + 1):
        d.line([(gx, Y_(j)), (X_(xmax), Y_(j))], fill=(200, 212, 230), width=3)
    d.line([(gx, Y_(0)), (X_(xmax), Y_(0))], fill=NAVY, width=6)
    d.line([(X_(0), gy), (X_(0), Y_(ymin))], fill=NAVY, width=6)
    fg = police("arialbd.ttf", 38)
    for i in range(xmin, xmax + 1):
        if i:
            d.text((X_(i), Y_(0) + 8), nb(i), font=fg, fill=NAVY, anchor="mt")
    for j in range(ymin, ymax + 1):
        if j:
            d.text((X_(0) - 10, Y_(j)), nb(j), font=fg, fill=NAVY, anchor="rm")
    d.text((X_(0) - 10, Y_(0) + 8), "0", font=fg, fill=NAVY, anchor="rt")

    f = a.get("f")
    pts = a.get("points")
    if pts:
        courbe = [(X_(x), Y_(y)) for x, y in pts]
    else:
        p = P.de(evalue(f))
        xs = [xmin + k * (xmax - xmin) / 200 for k in range(201)]
        courbe = [(X_(x), Y_(float(p(Fr(x).limit_denominator(1000))))) for x in xs
                  if ymin - 0.05 <= float(p(Fr(x).limit_denominator(1000))) <= ymax + 0.05]
    if not a.get("tracer"):
        d.line(courbe, fill=BLEU, width=9, joint="curve")
    elif corrige():
        d.line(courbe, fill=ROUGE_CORR, width=9)
        for xv in a["tracer"]:
            yv = float(P.de(evalue(f))(xv))
            d.ellipse([X_(xv) - 16, Y_(yv) - 16, X_(xv) + 16, Y_(yv) + 16], fill=ROUGE_CORR)
    if a.get("nom"):
        xn, yn = a["nom_pos"]
        d.text((X_(xn), Y_(yn)), a["nom"], font=police("ariblk.ttf", 56), fill=BLEU if not a.get("tracer") else ROUGE,
               anchor="mm")
    # Les questions, à droite.
    xq = X_(xmax) + 70
    ys = N.lignes(haut, bas, len(a["items"]))
    for (s, reps), cy in zip(a["items"], ys):
        taille = 68
        fq = police("ariblk.ttf", taille)
        while expr(d, 0, 0, s, fq, dessiner=False) > W - MARGE - 50 - xq and taille > 38:
            taille -= 3
            fq = police("ariblk.ttf", taille)
        expr(d, xq, cy, s, fq, reps=reps)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def antecedents(a, y):
    """Les antécédents de y : par le calcul (f polynôme) ou sur la ligne brisée."""
    if a.get("points"):
        out = []
        pts = a["points"]
        for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
            if y1 == y2 == y:
                raise ValueError("palier : infinité d'antécédents")
            if min(y1, y2) <= y <= max(y1, y2) and y1 != y2:
                out.append(Fr(x1) + (Fr(y) - y1) * (x2 - x1) / (y2 - y1))
        return sorted(set(out))
    return resout(f"{a['f']} = {y}")


def image(a, x):
    if a.get("points"):
        for (x1, y1), (x2, y2) in zip(a["points"], a["points"][1:]):
            if x1 <= x <= x2:
                return Fr(y1) + (Fr(x) - x1) * (y2 - y1) / (x2 - x1)
    return P.de(evalue(a["f"]))(x)


def repere(consigne, picto, fenetre, *questions, f=None, points=None, tracer=None, nom=None, nom_pos=None,
           rappel=None, nomf="f", unite=92):
    """questions : ("image", x) ; ("ante", y) ; ("ordo",) ; ("coef",) ; ("max",) ; (texte, [réponses])."""
    a = {"type": "repere", "consigne": consigne, "picto": picto, "fenetre": fenetre, "f": f, "points": points,
         "tracer": tracer, "nom": nom, "nom_pos": nom_pos, "rappel": rappel, "unite": unite}
    items = []
    for q in questions:
        if q[0] == "image":
            r = nb(image(a, q[1]))
            items.append((f"{nomf}({nb(q[1])}) = {_boite_pour(r)}", [r]))
        elif q[0] == "ante":
            s = [nb(v) for v in antecedents(a, q[1])]
            items.append((f"Antécédent(s) de {nb(q[1])} :   " + "   et   ".join(["☐"] * len(s)), s))
        elif q[0] == "ordo":
            items.append(("Ordonnée à l'origine : ☐", [nb(P.de(evalue(f)).coef(0))]))
        elif q[0] == "coef":
            items.append(("Coefficient directeur : ☐", [nb(P.de(evalue(f)).coef(1))]))
        elif q[0] == "max":
            xm = max(points, key=lambda p: p[1])[0]
            items.append((q[1] + " ☐", [nb(xm)]))
        else:
            items.append(q)
    a["items"] = items
    return a


# ── L'HOMOTHÉTIE sur quadrillage ──────────────────────────────────────────────
def act_homothetie(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "t_geo", a["num"], a["consigne"], "🎬")
    cols, rangs = a["grille"]
    ox, oy = a["O"]
    cpx = min((bas - haut - 40) / rangs, 1150 / cols)
    gx, gy = MARGE + 70, haut + (bas - haut - rangs * cpx) / 2
    S6._quadrillage(d, gx, gy, cols, rangs, cpx)
    d.rectangle([gx, gy, gx + cols * cpx, gy + rangs * cpx], outline=NAVY, width=5)
    P_ = lambda p: (gx + (ox + p[0]) * cpx, gy + (oy - p[1]) * cpx)  # noqa: E731
    fig = a["figure"]
    d.polygon([P_(p) for p in fig], fill=(191, 219, 254), outline=BLEU)
    d.line([P_(p) for p in fig + fig[:1]], fill=BLEU, width=8)
    k = a["k"]
    if corrige():
        im = [(p[0] * k, p[1] * k) for p in fig]
        d.line([P_(p) for p in im + im[:1]], fill=ROUGE_CORR, width=9)
        for p in fig:  # les rayons depuis O
            N.pointilles(d, [P_((0, 0)), P_((p[0] * k, p[1] * k))], (240, 150, 150), 4, tiret=16, trou=12)
    o = P_((0, 0))
    d.ellipse([o[0] - 18, o[1] - 18, o[0] + 18, o[1] + 18], fill=ROUGE)
    d.text((o[0] + 10, o[1] + 14), "O", font=police("ariblk.ttf", 60), fill=ROUGE, anchor="lt")
    xq = gx + cols * cpx + 70
    f = police("arialbd.ttf", 56)
    yy = haut + 20
    for l in couper(d, a["texte"], f, W - MARGE - 50 - xq):
        d.text((xq, yy), l, font=f, fill=NAVY)
        yy += 70
    ys = N.lignes(yy + 20, bas, 2)
    fq = police("ariblk.ttf", 60)
    expr(d, xq, ys[0], "Longueurs × ☐", fq, reps=[nb(abs(Fr(k)))])
    expr(d, xq, ys[1], "Aires × ☐", fq, reps=[nb(Fr(k) ** 2)])


def homothetie(consigne, texte, grille, O, figure_, k):
    return {"type": "homothetie", "consigne": consigne, "texte": texte, "grille": grille, "O": O,
            "figure": figure_, "k": k}


# ── STATISTIQUES : la série, puis moyenne, médiane, étendue ───────────────────
def act_stats(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "t_don", a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
    vals = [Fr(str(v).replace(",", ".")) for v in a["valeurs"]]
    n = len(vals)
    fl = police("ariblk.ttf", 52)
    (l1, etiq), l2 = a["lignes"]
    wl = max(d.textlength(l1, font=fl), d.textlength(l2, font=fl)) + 50
    x0 = MARGE + 70
    wc = (W - 2 * MARGE - 140 - wl) / n
    hc = 120
    yt = haut + 10
    for r, (lab, row) in enumerate([(l1, etiq), (l2, [nb(v) for v in vals])]):
        y = yt + r * hc
        d.rectangle([x0, y, x0 + wl, y + hc], fill=BLANC, outline=NAVY, width=5)
        d.text((x0 + 25, y + hc / 2), lab, font=fl, fill=NAVY, anchor="lm")
        for j, v in enumerate(row):
            xx = x0 + wl + j * wc
            d.rectangle([xx, y, xx + wc, y + hc], fill=BLANC if r else (241, 245, 249), outline=NAVY, width=5)
            d.text((xx + wc / 2, y + hc / 2), str(v), font=police("ariblk.ttf", 56), fill=NAVY, anchor="mm")
    tri = sorted(vals)
    med = tri[n // 2] if n % 2 else (tri[n // 2 - 1] + tri[n // 2]) / 2
    moy = sum(vals) / n
    reps = [("Moyenne = ☐", nb(moy)), ("Médiane = ☐", nb(med)), ("Étendue = ☐", nb(tri[-1] - tri[0]))]
    cy = (yt + 2 * hc + bas) / 2
    fq = police("ariblk.ttf", 60)
    colw = (W - 2 * MARGE - 140) / 3
    for k, (s, r) in enumerate(reps):
        u = a.get("unite", "")
        expr(d, x0 + k * colw, cy, s.replace("☐", "▭") + (" " + u if u else ""), fq, reps=[r])
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def stats(consigne, picto, ligne1, ligne2, valeurs, unite="", rappel=None):
    return {"type": "stats", "consigne": consigne, "picto": picto, "lignes": [ligne1, ligne2], "valeurs": valeurs,
            "unite": unite, "rappel": rappel}


# ── PROBABILITÉS : l'univers (issues équiprobables), P calculées en comptant ──
def act_probas(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "t_don", a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
    x0 = MARGE + 70
    ft = police("arialbd.ttf", 58)
    yy = haut + 5
    for l in couper(d, a["texte"], ft, W - 2 * MARGE - 140):
        d.text((x0, yy), l, font=ft, fill=NAVY)
        yy += 74
    if a.get("billes"):
        bx = x0 + 40
        for coul, nbr in a["billes"]:
            for _ in range(nbr):
                d.ellipse([bx, yy + 10, bx + 80, yy + 90], fill=coul, outline=NAVY, width=5)
                bx += 100
            bx += 40
        yy += 110
    U = a["univers"]
    ys = N.lignes(yy, bas, math.ceil(len(a["questions"]) / 2))
    colw = (W - 2 * MARGE - 140) / 2
    fq = police("ariblk.ttf", 64)
    for i, (lab, pred) in enumerate(a["questions"]):
        r, k = divmod(i, 2)
        p = nb(Fr(sum(1 for u in U if pred(u)), len(U)), fraction=True)
        expr(d, x0 + k * colw, ys[r], f"P({lab}) = {_boite_pour(p)}", fq, reps=[p])
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def probas(consigne, picto, texte, univers, *questions, billes=None, rappel=None):
    return {"type": "probas", "consigne": consigne, "picto": picto, "texte": texte, "univers": list(univers),
            "questions": list(questions), "billes": billes, "rappel": rappel}


# ── ALGORITHMIQUE : programme de calcul, Scratch avec une variable ────────────
def act_programme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "t_algo", a["num"], a["consigne"], "🧮")
    if a.get("rappel"):
        bas -= 80
    x0 = MARGE + 70
    fe = police("arialbd.ttf", 52)
    lw = 800
    hh = 110 * len(a["etapes"]) + 60
    yb = haut + (bas - haut - hh) / 2
    d.rounded_rectangle([x0, yb, x0 + lw, yb + hh], radius=40, fill=BLANC, outline=(190, 24, 93), width=6)
    for k, (texte, _) in enumerate(a["etapes"]):
        y = yb + 40 + 110 * k
        d.ellipse([x0 + 30, y + 8, x0 + 92, y + 70], fill=(190, 24, 93))
        d.text((x0 + 61, y + 39), str(k + 1), font=police("ariblk.ttf", 42), fill=BLANC, anchor="mm")
        d.text((x0 + 120, y + 39), texte, font=fe, fill=NAVY, anchor="lm")

    def joue(v):
        for _, op in a["etapes"]:
            if op:
                v = evalue(op.replace("n", "(" + (poly(v) if isinstance(v, P) else nb(v)) + ")"))
        return v

    items = []
    for dep in a["departs"]:
        r = nb(joue(Fr(dep)))
        items.append((f"Départ {nb(dep)} → résultat ☐", [r]))
    px = P.de(joue(X))
    items.append((f"Départ x → résultat {_boite_pour(poly(px))}", [poly(px)]))
    if px.deg() == 1 and px.coef(0) == 0:
        items.append(("Le résultat = ☐ × le départ", [nb(px.coef(1))]))
    xq = x0 + lw + 70
    ys = N.lignes(haut, bas, len(items))
    for (s, reps), cy in zip(items, ys):
        taille = 64
        fq = police("ariblk.ttf", taille)
        while expr(d, 0, 0, s, fq, dessiner=False) > W - MARGE - 50 - xq and taille > 40:
            taille -= 3
            fq = police("ariblk.ttf", taille)
        expr(d, xq, cy, s, fq, reps=reps)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def programme(consigne, etapes, *departs, rappel=None):
    return {"type": "programme", "consigne": consigne, "etapes": etapes, "departs": list(departs), "rappel": rappel}


S6.SCRATCH.update({"variables": (255, 140, 26), "apparence": (153, 102, 255)})


def _vers_scratch(prog):
    out = []
    for b in prog:
        if b[0] == "drapeau":
            out.append(("evenement", ["quand", "drapeau", "est cliqué"]))
        elif b[0] == "mettre":
            out.append(("variables", ["mettre", (b[1],), "à", (b[2],)]))
        elif b[0] == "ajouter":
            out.append(("variables", ["ajouter", (str(b[2]),), "à", (b[1],)]))
        elif b[0] == "repeter":
            out.append(("repeter", b[1], _vers_scratch(b[2])))
        elif b[0] == "dire":
            out.append(("apparence", ["dire", (b[1],)]))
    return out


def _execute(prog, env=None):
    env = {} if env is None else env
    for b in prog:
        if b[0] == "mettre":
            env[b[1]] = evalue(b[2].replace(b[1], f"({nb(env.get(b[1], 0))})")) if b[1] in b[2] else evalue(b[2])
        elif b[0] == "ajouter":
            env[b[1]] = env.get(b[1], 0) + b[2]
        elif b[0] == "repeter":
            for _ in range(b[1]):
                _execute(b[2], env)
    return env


ECHELLE_SCRATCH = 0.82


def act_scratch(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "t_algo", a["num"], a["consigne"], "🐱")
    # Les blocs du 6e sont grands : on les dessine à part, puis on les réduit.
    prog = _vers_scratch(a["prog"])
    tmp = Image.new("RGB", (1500, S6._hauteur_prog(prog) + 200), N.COULEUR_MATIERE["t_algo"][1])
    S6._programme(ImageDraw.Draw(tmp), 20, 70, prog)
    k = min(ECHELLE_SCRATCH, (bas - haut - 30) / tmp.height)
    tmp = tmp.resize((round(tmp.width * k), round(tmp.height * k)), Image.LANCZOS)
    img.paste(tmp, (MARGE + 60, round(haut + (bas - haut - tmp.height) / 2)))
    xq = MARGE + 1180
    ys = N.lignes(haut, bas, len(a["questions"]))
    for (texte, variante), cy in zip(a["questions"], ys):
        prog = a["prog"] if variante is None else variante
        r = nb(_execute(prog)[a["var"]])
        f = police("arialbd.ttf", 56)
        lignes_t = couper(d, texte, f, W - MARGE - 60 - xq)
        y = cy - 40 * len(lignes_t) - 40
        for l in lignes_t:
            d.text((xq, y), l, font=f, fill=NAVY)
            y += 70
        expr(d, xq, y + 70, f"{a['var']} = {_boite_pour(r)}", police("ariblk.ttf", 66), reps=[r])


def scratch(consigne, var, prog, *questions):
    return {"type": "scratch", "consigne": consigne, "var": var, "prog": prog, "questions": list(questions)}


# ── LES FORMULES : aires et volumes, un petit dessin par ligne ────────────────
def _cone(d, cx, cy, s):
    r, h = s * 0.3, s * 0.62
    d.line([(cx - r, cy - h / 2 + 10), (cx, cy + h / 2), (cx + r, cy - h / 2 + 10)], fill=NAVY, width=8)
    d.ellipse([cx - r, cy - h / 2 - r * 0.3 + 10, cx + r, cy - h / 2 + r * 0.3 + 10], outline=NAVY, width=8)


def _dessin(d, kind, cx, cy, s):
    if kind == "cone":
        _cone(d, cx, cy, s)
    elif kind in ("cercle", "disque"):
        r = s * 0.36
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=NAVY, width=8,
                  fill=(191, 219, 254) if kind == "disque" else None)
        d.line([(cx, cy), (cx + r, cy)], fill=ORANGE, width=7)
        d.ellipse([cx - 9, cy - 9, cx + 9, cy + 9], fill=NAVY)
    elif kind:
        S6._solide(d, kind, cx, cy, s)


def act_formules(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "t_mes", a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
    ys = N.lignes(haut, bas, len(a["lignes"]))
    hl = (bas - haut) / len(a["lignes"])
    for (kind, texte, formule, fn, unite, arr), cy in zip(a["lignes"], ys):
        x = MARGE + 70
        if kind:
            _dessin(d, kind, x + 85, cy, min(190, hl * 0.95))
            x += 210
        ft = police("arialbd.ttf", 54)
        d.text((x, cy - 52), texte, font=ft, fill=NAVY, anchor="lm")
        r = nb(fn(), arr)
        lab = formule + (" ≈" if arr is not None else " =")
        expr(d, x, cy + 58, f"{lab} {_boite_pour(r)} {unite}", police("ariblk.ttf", 60), reps=[r])
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def formule(kind, texte, formule_, fn, unite, arrondi=None):
    return (kind, texte, formule_, fn, unite, arrondi)


def formules(consigne, picto, *l, rappel=None):
    return {"type": "formules", "consigne": consigne, "picto": picto, "lignes": list(l), "rappel": rappel}


# ── ARITHMÉTIQUE : entourer les premiers, décomposer ─────────────────────────
def premier(n):
    return n > 1 and all(n % k for k in range(2, isqrt(n) + 1))


def decompose(n):
    out, k = [], 2
    while n > 1:
        while n % k == 0:
            out.append(str(k))
            n //= k
        k += 1
    return " × ".join(out)


def act_arith(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "t_nb", a["num"], a["consigne"], "🔍")
    if a.get("rappel"):
        bas -= 80
    ys = N.lignes(haut, bas, 1 + len(a["decomposer"]))
    f = police("ariblk.ttf", 80)
    pas = (W - 2 * MARGE - 140) / len(a["nombres"])
    for i, n in enumerate(a["nombres"]):
        cx = MARGE + 70 + pas * (i + 0.5)
        d.text((cx, ys[0]), str(n), font=f, fill=NAVY, anchor="mm")
        if premier(n):
            entoure(d, cx - 95, ys[0] - 75, cx + 95, ys[0] + 75)
    for n, cy in zip(a["decomposer"], ys[1:]):
        expr(d, MARGE + 70, cy, f"{n} = ▬", police("ariblk.ttf", 76), reps=[decompose(n)])
    if a.get("rappel"):
        rappel(d, a["rappel"], bas + 15)


def arith(nombres, *decomposer, rappel=None):
    return {"type": "arith", "nombres": list(nombres), "decomposer": list(decomposer), "rappel": rappel,
            "consigne": "J'entoure les nombres premiers. Je décompose."}


N.ACTIVITES.update({
    "lignes": (act_lignes, lambda a: 210 + (200 if any("/" in str(i[0]) for i in a["items"]) else 170) * math.ceil(len(a["items"]) / a["cols"]) + (80 if a["rappel"] else 0)),
    "probleme": (act_probleme, lambda a: 290 + 84 * math.ceil(len(a["_txt"]) / 52) + 175 * len(a["questions"])
                 + (80 if a["rappel"] else 0)),
    "tableau": (act_tableau, lambda a: 640 + (80 if a["rappel"] else 0)),
    "figure": (act_figure, lambda a: 340 + 140 * len(a["items"]) + (80 if a["rappel"] else 0)
               + (66 * math.ceil(len(a["donnees"]) / 32) if a["donnees"] else 0)),
    "repere": (act_repere, lambda a: 280 + a["unite"] * (a["fenetre"][1][1] - a["fenetre"][1][0]) + (80 if a["rappel"] else 0)),
    "homothetie": (act_homothetie, lambda a: 280 + 80 * a["grille"][1]),
    "stats": (act_stats, lambda a: 620 + (80 if a["rappel"] else 0)),
    "probas": (act_probas, lambda a: 300 + 74 * math.ceil(len(a["texte"]) / 55) + (110 if a["billes"] else 0)
               + 160 * math.ceil(len(a["questions"]) / 2) + (80 if a["rappel"] else 0)),
    "programme": (act_programme, lambda a: max(330 + 110 * len(a["etapes"]), 260 + 140 * (len(a["departs"]) + 2))
                  + (80 if a["rappel"] else 0)),
    "scratch": (act_scratch, lambda a: 260 + ECHELLE_SCRATCH * (S6._hauteur_prog(_vers_scratch(a["prog"])) + 200)),
    "formules": (act_formules, lambda a: 210 + 260 * len(a["lignes"]) + (80 if a["rappel"] else 0)),
    "arith": (act_arith, lambda a: 220 + 170 * (1 + len(a["decomposer"])) + (80 if a["rappel"] else 0)),
})


# ── LES 15 JOURS ──────────────────────────────────────────────────────────────
MISSIONS = {1: ("Le stage", "🔧", "stage d'observation : les métiers, du fournil au chantier"),
            2: ("Le festival", "🎸", "concerts, scooter, soldes : les maths du quotidien"),
            3: ("Objectif brevet", "🎓", "le sport et les derniers réglages avant la seconde")}


def JOUR(mission, jour, objectif, *acts):
    return {"sem": mission, "jour": jour, "objectif": objectif, "activites": list(acts)}


PI = math.pi
PIECE = [(p, de) for p in "PF" for de in range(1, 7)]
CARTES = [(v, coul) for v in ["7", "8", "9", "10", "V", "D", "R", "As"] for coul in ["♥", "♦", "♣", "♠"]]
RECT = [(0, 0), (4, 0), (0, 3)]  # un triangle rectangle « posé », l'angle droit en bas à gauche

JOURS = [
    # ══ Mission 1 : le stage (les métiers) ══
    # J1 — fraction_rationnel (calculer) ; entier_arithmetique (premiers, décomposition, PGCD)
    JOUR(1, 1, "Stage à la boulangerie. Réveil 4 h : courage.",
         lignes("t_nb", "🥐", "Je calcule. Résultat simplifié.",
                c("2/3 + 1/6"), c("3/4 − 1/2", fraction=True), c("2/3 × 3/4", fraction=True),
                c("5/6 ÷ 1/3", fraction=True), cols=2,
                rappel="Rappel : + et − : même dénominateur d'abord. Diviser par 1/3 = multiplier par 3."),
         arith([2, 9, 13, 21, 29, 51, 57, 61], 84, 60,
               rappel="Rappel : un nombre premier a exactement deux diviseurs : 1 et lui-même."),
         probleme("t_nb", "🥖", "Le problème du boulanger",
                  "Le boulanger a {a} croissants et {b} pains au chocolat. Il fait des sachets tous pareils, "
                  "le plus possible, sans rien laisser.", {"a": 84, "b": 60},
                  ("Nombre de sachets :", lambda a, b: gcd(a, b), ""),
                  ("Croissants par sachet :", lambda a, b: a // gcd(a, b), ""),
                  rappel="Astuce : le nombre de sachets divise 84 ET 60 (regarde tes décompositions).")),
    # J2 — pythagore_theoreme (hypoténuse) ; entier_puissance ; prop_proportionnalite (tableau)
    JOUR(1, 2, "Stage au garage. Les mains dans le moteur, la tête dans les calculs.",
         fig_act("t_geo", "📐", "Je calcule BC avec Pythagore.", RECT, ["A", "C", "B"],
                 {"cotes": {(0, 1): "8 cm", (0, 2): "6 cm", (1, 2): "?"}, "droit": 0},
                 ("BC² = AB² + AC²", []),
                 ("BC² = 6² + 8² = ☐", [nb(6 ** 2 + 8 ** 2)]),
                 ("BC = √ ☐ = ☐ cm", [nb(6 ** 2 + 8 ** 2), nb(_racine(6 ** 2 + 8 ** 2))]),
                 rappel="Rappel : l'hypoténuse est en face de l'angle droit, c'est le plus grand côté."),
         lignes("t_nb", "⚡", "Je calcule les puissances.",
                c("2^3"), c("10^4"), c("10^−2"), c("5^2 × 2"), c("(−3)^2"), c("2^5"), cols=2,
                rappel="Rappel : 2 puissance 3 = 2 × 2 × 2 ;  10 puissance −2 = 1 ÷ 100 = 0,01."),
         tableau("t_nb", "🛢️", "L'huile moteur : le prix est proportionnel.",
                 ("Litres", [2, 5, None, 10]), ("Prix (€)", [17, None, 68, None]), "prop",
                 rappel="Rappel : 1 litre coûte 17 ÷ 2 = 8,5 €. Je multiplie (ou je divise) par 8,5.")),
    # J3 — equation_resolution (1er degré) ; stat_statistique ; prop_pourcentage
    JOUR(1, 3, "Stage au salon de coiffure. On coupe… et on calcule.",
         lignes("t_alg", "✂️", "Je résous les équations.",
                eq("3x + 5 = 20"), eq("2x − 7 = 9"), eq("5x + 2 = 3x + 10"), eq("4(x − 1) = 12"),
                rappel="Rappel : je fais la même opération des deux côtés du « = »."),
         stats("Les clients du salon, cette semaine.", "📊",
               ("Jour", ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"]), "Clients", [12, 18, 15, 21, 9, 33],
               rappel="Rappel : médiane = je range les valeurs, je prends celle du milieu (ou la moyenne des deux)."),
         probleme("t_nb", "🏷️", "Les soldes du salon",
                  "Un lisseur coûte {prix} €. Il est soldé à −{p} %.", {"prix": 60, "p": 25},
                  ("Remise :", lambda prix, p: Fr(prix * p, 100), "€"),
                  ("Nouveau prix :", lambda prix, p: prix - Fr(prix * p, 100), "€"),
                  rappel="Rappel : 25 % de 60 = 60 × 25 ÷ 100.")),
    # J4 — pythagore_theoreme (côté) ; litteral_calcul (développer, réduire) ; fonction_generalite
    JOUR(1, 4, "Stage chez une électricienne. Ça grimpe à l'échelle.",
         fig_act("t_geo", "🪜", "L'échelle de 5 m : à quelle hauteur ?",
                 [(0, 0), (3, 0), (0, 4)], ["M", "P", "H"],
                 {"cotes": {(0, 1): "3 m", (1, 2): "5 m", (0, 2): "?"}, "droit": 0},
                 ("MH² = PH² − MP²", []),
                 ("MH² = 5² − 3² = ☐", [nb(5 ** 2 - 3 ** 2)]),
                 ("MH = ☐ m", [nb(_racine(5 ** 2 - 3 ** 2))]),
                 rappel="Rappel : pour un côté de l'angle droit, je SOUSTRAIS : hypoténuse² − autre côté²."),
         lignes("t_alg", "🔌", "Je développe et je réduis.",
                dev("3(x + 4)"), dev("5(2x − 1)"), dev("2x + 3x − 4 + 9"), dev("x(x + 2)"), cols=2,
                rappel="Rappel : k(a + b) = ka + kb. Les x avec les x, les nombres avec les nombres."),
         repere("Je lis sur la courbe de f.", "📈", ((-3, 3), (-3, 5)),
                ("image", 0), ("image", 2), ("ante", -1), f="x² − 2", nom="f", nom_pos=(2.75, 3.2),
                rappel="Image : je pars de x, je monte à la courbe. Antécédent : je pars de y.")),
    # J5 — thales_theoreme ; volume_solide (pavé, cylindre, litres) ; proba_experience (simple, contraire)
    JOUR(1, 5, "Dernier jour de stage : le chantier. Casque obligatoire.",
         fig_act("t_geo", "🏠", "La charpente : (MN) // (BC). Je calcule AC et BC.",
                 [(0, 6), (-4, 0), (4, 0), (-1.6, 3.6), (1.6, 3.6)], ["A", "B", "C", "M", "N"],
                 {"traits": [(0, 1), (0, 2), (1, 2), (3, 4)]},
                 ("AM/AB = AN/AC = MN/BC", []),
                 ("4/10 = 6/AC = 8/BC", []),
                 ("AC = ☐ m", [nb(Fr(6 * 10, 4))]),
                 ("BC = ☐ m", [nb(Fr(8 * 10, 4))]),
                 donnees="AM = 4 m ; AB = 10 m ; AN = 6 m ; MN = 8 m.",
                 rappel="Rappel : produit en croix. AC = 6 × 10 ÷ 4.", largeur_fig=760),
         formules("Le béton et le bidon.", "🧱",
                  formule("pave", "Dalle : 4 m × 3 m × 0,2 m.", "V = L × l × h", lambda: Fr(4) * 3 * Fr("0.2"), "m³"),
                  formule("cylindre", "Bidon : rayon 10 cm, hauteur 30 cm.", "V = π × r² × h",
                          lambda: PI * 10 ** 2 * 30, "cm³", 0),
                  rappel="Calculatrice : touche π. J'arrondis à l'unité."),
         probas("Je calcule des probabilités.", "🔌",
                "Une boîte de 10 fusibles : 3 sont grillés. J'en prends un au hasard.",
                ["grillé"] * 3 + ["bon"] * 7,
                ("grillé", lambda u: u == "grillé"), ("pas grillé", lambda u: u != "grillé"),
                billes=[((220, 38, 38), 3), ((22, 163, 74), 7)],
                rappel="Rouge = grillé. P(contraire) = 1 − P.")),
    # ══ Mission 2 : le festival ══
    # J6 — equation_probleme ; fraction_rationnel (fraction d'une quantité) ; entier_puissance (écr. scientifique)
    JOUR(2, 1, "Festival d'été : 3 jours, 6 scènes, zéro sommeil.",
         probleme("t_alg", "🎟️", "Le prix du billet",
                  "Lina achète {n} billets au même prix et paie {navette} € de navette. Elle paie {total} € en tout. "
                  "On pose x = le prix d'un billet : {n}x + {navette} = {total}.",
                  {"n": 3, "navette": 12, "total": 87},
                  ("x =", lambda n, navette, total: resout(f"{n}x + {navette} = {total}")[0], "€"),
                  rappel="Rappel : j'enlève 12 des deux côtés, puis je divise par 3."),
         probleme("t_nb", "🚆", "Comment viennent les festivaliers ?",
                  "Il y a {t} festivaliers : 3/8 viennent en train, 1/4 en bus, les autres à pied ou en scooter.",
                  {"t": 2400},
                  ("En train :", lambda t: Fr(3, 8) * t, "personnes"),
                  ("En bus :", lambda t: Fr(1, 4) * t, "personnes"),
                  ("Fraction des autres :", lambda t: 1 - Fr(3, 8) - Fr(1, 4), "", "frac")),
         lignes("t_nb", "📱", "Notation scientifique (les vues du clip).",
                sci("2 300 000"), sci("45 000"), sci("0,0005"),
                rappel="Rappel : a × 10 puissance n, avec 1 ≤ a < 10.")),
    # J7 — trigo (longueur) ; affine (tableau de valeurs) ; affine_probleme (comparer deux tarifs)
    JOUR(2, 2, "Montage de la scène, puis on loue un scooter.",
         fig_act("t_geo", "🎤", "La rampe de la scène fait 5 m. Quelle hauteur h ?",
                 [(0, 0), (5 * math.cos(math.radians(20)), 0), (5 * math.cos(math.radians(20)), 5 * math.sin(math.radians(20)))],
                 ["A", "B", "C"],
                 {"cotes": {(0, 2): "5 m", (1, 2): "h ?"}, "droit": 1, "angle": (0, "20°")},
                 qcm("h : opposé ; 5 m : hypoténuse.", ["cos", "sin", "tan"], "sin"),
                 ("h = 5 × sin(20°) ≈ ☐ m", [nb(5 * math.sin(math.radians(20)), 1)]),
                 rappel="SOH CAH TOA. Calculatrice en mode degrés. J'arrondis au dixième.", largeur_fig=900),
         tableau("t_fct", "🛵", "Scooter, loueur A : f(x) = 2x + 15 (prix en € pour x km).",
                 ("x (km)", [0, 5, 10, 20]), ("f(x) (€)", [None, None, None, None]), "2x + 15",
                 rappel="Rappel : f(5) = 2 × 5 + 15."),
         probleme("t_fct", "⚖️", "Loueur A ou loueur B ?",
                  "Loueur A : {fixe} € + {a} € par km. Loueur B : {b} € par km, sans frais fixes.",
                  {"fixe": 15, "a": 2, "b": 3},
                  ("Même prix pour :", lambda fixe, a, b: resout(f"{fixe} + {a}x = {b}x")[0], "km"),
                  ("choix", "Pour 20 km, le moins cher :", ["A", "B"],
                   lambda fixe, a, b: "A" if fixe + a * 20 < b * 20 else "B"),
                  rappel="Rappel : je résous 15 + 2x = 3x.")),
    # J8 — prop_evolution (%) ; litteral (identités remarquables, factoriser) ; proba deux épreuves
    JOUR(2, 3, "Le stand de merch : les soldes, et la tombola.",
         lignes("t_nb", "👟", "Les prix bougent : je calcule.",
                evo(80, -30), evo(25, 20), coef_evo(-30), c("20 % de 45"), cols=2, taille=68,
                rappel="Rappel : −30 % = × 0,7 ;  +20 % = × 1,2."),
         lignes("t_alg", "🧩", "Je développe (1 à 3), puis je factorise (4 et 5).",
                dev("(x + 5)²"), dev("(x − 3)²"), dev("(x + 4)(x − 4)"), fact("x² − 25"), fact("4x + 12"),
                rappel="(a + b)² = a² + 2ab + b²   (a − b)² = a² − 2ab + b²   (a + b)(a − b) = a² − b²"),
         probas("La tombola : je lance une pièce, puis un dé.", "🪙",
                "12 issues possibles : (Pile, 1), (Pile, 2) … (Face, 6). Toutes ont la même chance.",
                PIECE,
                ("Pile et 6", lambda u: u == ("P", 6)), ("Face", lambda u: u[0] == "F"),
                ("un nombre pair", lambda u: u[1] % 2 == 0), ("Pile et pair", lambda u: u[0] == "P" and u[1] % 2 == 0))),
    # J9 — affine (lire coef. directeur, ordonnée) ; aire_perimetre (cercle, disque) ; équations (produit nul, x² = a)
    JOUR(2, 4, "Le permis AM : 8 h de formation, et des roues bien rondes.",
         repere("La droite représente f(x) = 0,5x + 1.", "📏", ((-2, 5), (-1, 4)),
                ("ordo",), ("coef",), ("image", 4), f="1/2x + 1", nom="(d)", nom_pos=(4.4, 2.5),
                rappel="Coefficient directeur : 1 carreau vers la droite → on monte de combien ?"),
         formules("La roue du scooter : rayon 20 cm.", "🛞",
                  formule("cercle", "Longueur d'un tour de roue :", "L = 2 × π × r", lambda: 2 * PI * 20, "cm", 1),
                  formule("disque", "Aire du disque de la roue :", "A = π × r²", lambda: PI * 20 ** 2, "cm²", 0),
                  rappel="Calculatrice : touche π. Tour au dixième, aire à l'unité."),
         lignes("t_alg", "🔑", "Je résous.",
                eq("(x − 2)(x + 5) = 0"), eq("x² = 49"), eq("x² − 9 = 0"),
                rappel="Produit nul : un des facteurs est nul. x² = 49 : deux solutions, 7 et son opposé.")),
    # J10 — sym_transformation (homothétie) ; algo (Scratch, variable) ; entier_racine_carree
    JOUR(2, 5, "Le grand concert. Écran géant, lumières… et un peu de code.",
         homothetie("L'écran géant : j'agrandis le logo.",
                    "Je trace l'image du logo par l'homothétie de centre O et de rapport 2.",
                    (11, 7), (1, 4), [(1, 0), (3, 0), (3, 1), (2, 1), (2, 2), (1, 2)], 2),
         scratch("Le compteur de la billetterie. Je lis le programme.", "score",
                 [("drapeau",), ("mettre", "score", "10"), ("repeter", 3, [("ajouter", "score", 5)]),
                  ("mettre", "score", "score × 2"), ("dire", "score")],
                 ("Ce que dit le lutin à la fin :", None),
                 ("Et si on répète 5 fois ?",
                  [("mettre", "score", "10"), ("repeter", 5, [("ajouter", "score", 5)]), ("mettre", "score", "score × 2")])),
         lignes("t_nb", "🔢", "Racines carrées : je calcule, j'encadre.",
                c("√49"), c("√144"), c("√81 + √16"), enc(30), enc(50), c("√25 × √4"), cols=2,
                rappel="Rappel : √49 = 7 car 7² = 49. Pour √30 : 25 < 30 < 36.")),
    # ══ Mission 3 : objectif brevet (le sport) ══
    # J11 — stat_statistique ; prop_vitesse ; triangle_figure (angles, inégalité triangulaire)
    JOUR(3, 1, "Athlé : le 100 m. Le chrono ne ment jamais.",
         stats("Les chronos de Yanis au 100 m.", "⏱️",
               ("Course", ["1", "2", "3", "4", "5"]), "Temps (s)", ["12,5", "13,1", "12,8", "14", "13,6"], unite="s",
               rappel="Rappel : moyenne = somme ÷ nombre de valeurs ; étendue = max − min."),
         probleme("t_nb", "🏃", "La vitesse du sprinteur",
                  "Un sprinteur court {d} m en {t} s.", {"d": 100, "t": 10},
                  ("Vitesse :", lambda d, t: Fr(d, t), "m/s"),
                  ("Vitesse :", lambda d, t: Fr(d, t) * 3600 / 1000, "km/h"),
                  rappel="Rappel : v = d ÷ t. Pour passer des m/s aux km/h : × 3 600 ÷ 1 000 = × 3,6."),
         lignes("t_geo", "🔺", "Les triangles.",
                angle3(50, 70), angle3(90, 35),
                qcm("3 cm, 4 cm et 8 cm : triangle possible ?", ["oui", "non"], "oui" if 8 < 3 + 4 else "non"),
                qcm("5 cm, 6 cm et 9 cm : triangle possible ?", ["oui", "non"], "oui" if 9 < 5 + 6 else "non"),
                rappel="Rappel : somme des angles = 180°. Le plus grand côté < la somme des deux autres.")),
    # J12 — pythagore réciproque ; programme de calcul (littéral) ; volume_solide (boule, cône)
    JOUR(3, 2, "Basket et glace à la pause. Les deux se calculent.",
         lignes("t_geo", "🏀", "Le terrain est-il rectangle ? Pythagore à l'envers.",
                ("Côtés 9, 12, 15 :   15² = ☐", [nb(15 ** 2)]), ("Côtés 6, 7, 9 :   9² = ☐", [nb(9 ** 2)]),
                ("9² + 12² = ☐", [nb(9 ** 2 + 12 ** 2)]), ("6² + 7² = ☐", [nb(6 ** 2 + 7 ** 2)]),
                qcm("Rectangle ?", ["oui", "non"], "oui" if 15 ** 2 == 9 ** 2 + 12 ** 2 else "non"),
                qcm("Rectangle ?", ["oui", "non"], "oui" if 9 ** 2 == 6 ** 2 + 7 ** 2 else "non"),
                cols=2, taille=70,
                rappel="Si le plus grand côté² = la somme des deux autres², le triangle est rectangle."),
         programme("Le programme de calcul du coach.",
                   [("Je choisis un nombre n", None), ("J'ajoute 3", "n + 3"), ("Je multiplie par 2", "n × 2"),
                    ("Je soustrais 6", "n − 6")], 5, -1,
                   rappel="Avec x : (x + 3) × 2 − 6, je développe et je réduis."),
         formules("Le ballon et le cornet.", "🍦",
                  formule("boule", "Ballon : rayon 12 cm.", "V = 4/3 × π × r³", lambda: Fr(4, 3) * PI * 12 ** 3, "cm³", 0),
                  formule("cone", "Cornet : rayon 3 cm, hauteur 10 cm.", "V = 1/3 × π × r² × h",
                          lambda: PI * 3 ** 2 * 10 / 3, "cm³", 0),
                  rappel="Calculatrice : touche π. J'arrondis à l'unité.")),
    # J13 — trigo (angle) ; fonction_generalite (lecture d'une courbe) ; litteral (substituer)
    JOUR(3, 3, "Le trail du Grand Raid, à La Réunion. Ça monte.",
         fig_act("t_geo", "⛰️", "La pente du sentier : je calcule l'angle.",
                 [(10, 0), (0, 0), (0, 3)], ["D", "E", "S"],
                 {"cotes": {(0, 1): "1 000 m", (1, 2): "300 m"}, "droit": 1, "angle": (0, "?")},
                 qcm("On connaît l'opposé et l'adjacent :", ["cos", "sin", "tan"], "tan"),
                 ("tan(angle) = 300 ÷ 1 000 = ☐", [nb(Fr(300, 1000))]),
                 ("angle ≈ ☐ °", [nb(math.degrees(math.atan(300 / 1000)), 0)]),
                 rappel="Calculatrice : touches « 2nde » puis « tan » (Arctan), en mode degrés.", largeur_fig=900),
         repere("Le profil : f(x) = altitude (centaines de m) après x heures.", "🥾", ((0, 4), (0, 6)),
                ("image", 2), ("ante", 4), ("max", "L'altitude est la plus haute à x ="),
                points=[(0, 1), (1, 3), (2, 5), (3, 4), (4, 2)],
                rappel="x = heures de course ; y = altitude en centaines de mètres."),
         lignes("t_alg", "🧮", "Je remplace x par le nombre donné.",
                sub("2x² − 5", 3), sub("3x − 7", -2), sub("x² + 4x", 4), sub("(x + 1)(x − 1)", 5),
                rappel="Rappel : 2x² = 2 × x × x. Avec x = −2 : 3 × (−2) = −6.")),
    # J14 — volume_solide (pavé, m³ → L, débit) ; sections_solides ; entier_puissance (calcul)
    JOUR(3, 4, "Piscine ! On plonge… après les calculs.",
         formules("La piscine : 10 m × 4 m × 1,5 m.", "🏊",
                  formule("pave", "Volume d'eau :", "V = L × l × h", lambda: Fr(10) * 4 * Fr("1.5"), "m³"),
                  formule(None, "1 m³ = 1 000 L. En litres :", "V", lambda: Fr(10) * 4 * Fr("1.5") * 1000, "L"),
                  formule(None, "La pompe vide 20 m³ par heure. Durée :", "t", lambda: Fr(10) * 4 * Fr("1.5") / 20, "h"),
                  rappel="Rappel : durée = volume ÷ débit."),
         lignes("t_geo", "🔪", "Je coupe le solide par un plan : quelle section ?",
                qcm("Pavé, parallèle à une face :", ["rectangle", "triangle", "disque"], "rectangle", "pave"),
                qcm("Cylindre, parallèle à la base :", ["rectangle", "disque", "triangle"], "disque", "cylindre"),
                qcm("Boule, un plan quelconque :", ["carré", "disque", "triangle"], "disque", "boule"),
                ("Boule de rayon 5 cm coupée à 3 cm du centre : rayon = ☐ cm", [nb(_racine(5 ** 2 - 3 ** 2))]),
                rappel="Le rayon de la section : Pythagore, √(5² − 3²)."),
         lignes("t_nb", "⚡", "Puissances de 10 : je calcule.",
                c("10^3 × 10^2"), c("10^5 ÷ 10^2"), c("2^3 × 2^2"), c("3 × 10^2 + 4 × 10"), cols=2, taille=72,
                rappel="Rappel : je multiplie → j'ajoute les exposants ; je divise → je les soustrais.")),
    # J15 — thales réciproque ; affine (tracer) ; proba (simple, contraire)
    JOUR(3, 5, "Le boss final : un vrai sujet de brevet. Tu es prêt.",
         fig_act("t_geo", "📐", "(MN) et (BC) sont-elles parallèles ?",
                 [(0, 6), (-4, 0), (4, 0), (-1.33, 4), (1.33, 4)], ["A", "B", "C", "M", "N"],
                 {"traits": [(0, 1), (0, 2), (1, 2), (3, 4)]},
                 ("AM/AB = ☐", [nb(Fr(3, 9))]),
                 ("AN/AC = ☐", [nb(Fr(4, 12))]),
                 qcm("Parallèles ?", ["oui", "non"], "oui" if Fr(3, 9) == Fr(4, 12) else "non"),
                 donnees="AM = 3 cm ; AB = 9 cm ; AN = 4 cm ; AC = 12 cm.",
                 rappel="Réciproque de Thalès : si AM/AB = AN/AC (bien alignés), alors (MN) // (BC).", largeur_fig=760),
         repere("Je trace la droite de f(x) = 2x − 1.", "✏️", ((-2, 3), (-3, 4)),
                ("image", 0), ("image", 2),
                ("Je place les 2 points, je trace la droite.", []),
                f="2x − 1", tracer=[0, 2], nom=None, unite=108,
                rappel="2 images = 2 points ; je les relie à la règle, en dépassant."),
         probas("Je tire une carte au hasard dans un jeu de 32.", "🃏",
                "32 cartes : 4 couleurs (♥ ♦ ♣ ♠), 8 valeurs (du 7 à l'As).",
                CARTES,
                ("un As", lambda u: u[0] == "As"), ("un cœur", lambda u: u[1] == "♥"),
                ("pas un As", lambda u: u[0] != "As"), ("un Roi de ♠", lambda u: u == ("R", "♠")))),
]


# ── LA PAGE D'UN JOUR ─────────────────────────────────────────────────────────
def en_tete(img, d, jour):
    t = f"Mission {jour['sem']}  ·  Jour {(jour['sem'] - 1) * 5 + jour['jour']}"
    f = police("ariblk.ttf", 70)
    larg = d.textlength(t, font=f) + 110
    d.rounded_rectangle([MARGE, 130, MARGE + larg, 270], radius=70, fill=NAVY)
    d.text((MARGE + 55, 150), t, font=f, fill=BLANC)
    emoji(img, MISSIONS[jour["sem"]][1], MARGE + larg + 90, 200, 120)
    wm = margo(img, W - MARGE - 330, 90, 470)
    bulle(d, MARGE, 330, W - MARGE - wm + 40, 510, jour["objectif"], taille=64)
    return 600


def bas_de_page(img, d):
    """Pas d'étoiles à colorier en 3e : une auto-évaluation, comme au lycée."""
    yb = H - 420
    d.rounded_rectangle([MARGE, yb, W - MARGE, yb + 250], radius=50, fill=JAUNE_CLAIR, outline=JAUNE_BORD, width=7)
    d.rounded_rectangle([MARGE + 60, yb + 45, MARGE + 220, yb + 205], radius=26, outline=VERT_FONCE, width=10,
                        fill=BLANC)
    d.text((MARGE + 270, yb + 70), "Jour validé", font=police("ariblk.ttf", 84), fill=VERT_FONCE)
    f = police("ariblk.ttf", 52)
    x = W - MARGE - 60
    for mot in reversed(["pas encore", "presque", "au top"]):
        x -= d.textlength(mot, font=f)
        d.text((x, yb + 160), mot, font=f, fill=NAVY, anchor="lm")
        x -= 60
    d.text((x + 60, yb + 75), "Je maîtrise (j'entoure) :", font=police("arialbd.ttf", 46), fill=GRIS, anchor="lm")
    pied(d, "J'entoure où j'en suis.")


def page_jour(jour):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    y = en_tete(img, d, jour) + 40
    y_fin, ecart = H - 470, 45
    acts = jour["activites"]
    voulu = [N.ACTIVITES[a["type"]][1](a) for a in acts]
    k = (y_fin - y - ecart * (len(acts) - 1)) / sum(voulu)
    assert k >= 0.8, f"Jour {jour['sem']}-{jour['jour']} : trop chargé ({k:.2f})"
    k = min(k, 1.2)
    for i, a in enumerate(acts):
        a["num"] = i + 1
        a["h"] = voulu[i] * k
        N.ACTIVITES[a["type"]][0](img, d, y, a)
        y += a["h"] + ecart
    bas_de_page(img, d)
    if corrige():
        yb = H - 420
        d.rectangle([W - MARGE - 1000, yb + 30, W - MARGE - 30, yb + 220], fill=JAUNE_CLAIR)
        f = police("ariblk.ttf", 84)
        t = "CORRIGÉ"
        x = W - MARGE - 70 - d.textlength(t, font=f)
        d.rounded_rectangle([x - 30, yb + 69, x + d.textlength(t, font=f) + 30, yb + 181], radius=20, fill=BLANC,
                            outline=ROUGE_CORR, width=9)
        d.text((x, yb + 125), t, font=f, fill=ROUGE_CORR, anchor="lm")
    return img


def numero(j):
    return (j["sem"] - 1) * 5 + j["jour"]


# ── LES AUTRES PAGES ──────────────────────────────────────────────────────────
def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=NAVY, width=14)
    texte_centre(d, "Mon cahier de vacances", W / 2, 290, police("ariblk.ttf", 150), NAVY)
    texte_centre(d, "de 3e", W / 2, 480, police("ariblk.ttf", 170), ORANGE)
    f = police("ariblk.ttf", 96)
    t = "MISSION BREVET"
    lt = d.textlength(t, font=f)
    d.rounded_rectangle([W / 2 - lt / 2 - 60, 740, W / 2 + lt / 2 + 60, 900], radius=80, fill=NAVY)
    texte_centre(d, t, W / 2, 762, f, BLANC)
    for e, x, y, tl in [("🔧", 450, 1180, 200), ("🎸", 2030, 1130, 210), ("🛵", 460, 1700, 200),
                        ("📐", 2010, 1720, 190), ("⚽", 470, 2200, 180), ("🎓", 2020, 2250, 210)]:
        emoji(img, e, x, y, tl)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1380
    margo(img, (W - wm.width * hm / wm.height) / 2, 1000, hm)
    d.text((MARGE + 60, 2560), "Nom :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "3 missions · 15 jours · 45 défis", W / 2, 2880, police("ariblk.ttf", 76), BLEU)
    texte_centre(d, "Prêt pour le brevet et la seconde", W / 2, 2990, police("ariblk.ttf", 66), VERT_FONCE)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


def plan():
    """Page 2 : le plan des 3 missions, une case par jour, et le mode d'emploi."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.text((MARGE, 150), "Le plan de mission", font=police("ariblk.ttf", 120), fill=NAVY)
    bulle(d, MARGE, 360, W - MARGE - 380, 560, "Une page par jour, 30 min. Jour fini : je coche.", taille=60)
    margo(img, W - MARGE - 300, 310, 400, fichier=MARGO2)
    y = 700
    hl = 760
    for s in range(1, 4):
        nom, e, sous = MISSIONS[s]
        d.rounded_rectangle([MARGE, y, W - MARGE, y + hl - 50], radius=40, fill=(248, 250, 252), outline=GRIS_LIGNE,
                            width=5)
        emoji(img, e, MARGE + 90, y + 85, 90)
        d.text((MARGE + 160, y + 40), f"Mission {s} : {nom}", font=police("ariblk.ttf", 66), fill=ORANGE)
        d.text((MARGE + 160, y + 130), sous, font=police("arialbd.ttf", 46), fill=GRIS)
        for k, j in enumerate(JOURS[(s - 1) * 5:s * 5]):
            yy = y + 215 + k * 94
            d.rounded_rectangle([MARGE + 60, yy, MARGE + 130, yy + 70], radius=14, outline=VERT_FONCE, width=7,
                                fill=BLANC)
            fj = police("ariblk.ttf", 46)
            d.text((MARGE + 170, yy + 35), f"Jour {numero(j)}", font=fj, fill=NAVY, anchor="lm")
            theme = AU_PROGRAMME[numero(j)]
            ft = police("arialbd.ttf", 42)
            while d.textlength(theme, font=ft) > W - 2 * MARGE - 470:
                ft = police("arialbd.ttf", ft.size - 2)
            d.text((MARGE + 400, yy + 35), theme, font=ft, fill=NAVY, anchor="lm")
        y += hl
    f = police("arialbd.ttf", 46)
    texte_centre(d, "Calculatrice permise (π, trigo). Les corrigés : dernière page (QR).", W / 2, H - 330, f, GRIS)
    pied(d, "Mission brevet")
    return img


AU_PROGRAMME = {
    1: "Fractions · Nombres premiers · PGCD", 2: "Pythagore · Puissances · Proportionnalité",
    3: "Équations · Statistiques · Pourcentages", 4: "Pythagore · Développer · Lire une courbe",
    5: "Thalès · Volumes · Probabilités", 6: "Équation-problème · Fractions · Notation scientifique",
    7: "Trigonométrie · Fonction affine · Comparer deux tarifs", 8: "Évolutions en % · Identités remarquables · Probas",
    9: "Droite affine · Cercle et disque · Produit nul, x² = a", 10: "Homothétie · Scratch · Racines carrées",
    11: "Statistiques · Vitesse · Triangles", 12: "Réciproque de Pythagore · Programme de calcul · Volumes",
    13: "Trigo : un angle · Lire une courbe · Remplacer x", 14: "Volumes et débit · Sections de solides · Puissances",
    15: "Réciproque de Thalès · Tracer une droite · Probabilités",
}


SAIS_FAIRE = {
    1: [("🍰", "Je calcule avec les fractions."), ("🔍", "Nombres premiers, décomposition."),
        ("📐", "Pythagore et Thalès : je calcule une longueur."), ("⚖️", "J'écris et je résous une équation.")],
    2: [("📉", "Je calcule une hausse, une baisse en %."), ("🧩", "Identités remarquables, factoriser."),
        ("📈", "Fonction affine : coefficient et ordonnée."), ("🎬", "L'homothétie et ses effets.")],
    3: [("📊", "Moyenne, médiane, étendue."), ("📏", "Trigonométrie : longueur et angle."),
        ("🧊", "Volumes, sections de solides."), ("🎲", "Probabilités : P et P du contraire.")],
}


def fin_de_mission(s):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    texte_centre(d, f"Mission {s}", W / 2, 180, police("ariblk.ttf", 200), ORANGE)
    texte_centre(d, "validée.", W / 2, 440, police("ariblk.ttf", 150), NAVY)
    medaille(d, W / 2 - 300, 1360, 360, f"Mission {s}")
    margo(img, W - MARGE - 560, 860, 960, fichier=MARGO2)
    d.text((MARGE, 2010), "Ce que je maîtrise :", font=police("ariblk.ttf", 90), fill=NAVY)
    for k, (e, t) in enumerate(SAIS_FAIRE[s]):
        y = 2190 + k * 260
        d.rounded_rectangle([MARGE, y, W - MARGE, y + 215], radius=50, fill=(236, 252, 243), outline=VERT, width=7)
        emoji(img, e, MARGE + 130, y + 108, 120)
        f = police("ariblk.ttf", 72)
        while d.textlength(t, font=f) > W - 2 * MARGE - 260 - 260:
            f = police("ariblk.ttf", f.size - 4)
        d.text((MARGE + 250, y + 108), t, font=f, fill=VERT_FONCE, anchor="lm")
        d.rounded_rectangle([W - MARGE - 200, y + 38, W - MARGE - 60, y + 178], radius=24, outline=VERT_FONCE,
                            width=10, fill=BLANC)
    pied(d, "Une case pas cochée ? Le Coach t'entraîne.")
    return img


def diplome():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rectangle([90, 90, W - 90, H - 90], outline=NAVY, width=30)
    d.rectangle([150, 150, W - 150, H - 150], outline=ORANGE, width=8)
    texte_centre(d, "CERTIFICAT", W / 2, 300, police("ariblk.ttf", 230), NAVY)
    texte_centre(d, "Mission brevet : 15 jours sur 15", W / 2, 610, police("ariblk.ttf", 92), ORANGE)
    medaille(d, W / 2, 1360, 300, "3e")
    texte_centre(d, "Ce certificat est remis à :", W / 2, 1780, police("ariblk.ttf", 90), NAVY)
    d.line([(MARGE + 200, 2050), (W - MARGE - 200, 2050)], fill=NAVY, width=8)
    texte_centre(d, "Fractions, équations, fonctions, Pythagore,", W / 2, 2150, police("ariblk.ttf", 70), VERT_FONCE)
    texte_centre(d, "Thalès, trigo, volumes, stats, probas :", W / 2, 2250, police("ariblk.ttf", 70), VERT_FONCE)
    texte_centre(d, "prêt, prête pour le brevet et la seconde.", W / 2, 2380, police("ariblk.ttf", 80), ORANGE)
    margo(img, MARGE + 230, 2580, 640, fichier=MARGO2)
    d.text((W / 2 - 100, 2700), "Signature :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 - 100, 2920), (W - MARGE - 120, 2920)], fill=NAVY, width=5)
    d.text((W / 2 - 100, 3020), "Date :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 + 120, 3080), (W - MARGE - 120, 3080)], fill=NAVY, width=5)
    return img


def _retouche(img, y, h, texte, f, couleur):
    """Les pages QR du CP disent « avec un adulte » : en 3e, on parle d'ado à ado."""
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, y - 5, W - MARGE, y + h], fill=BLANC)
    texte_centre(d, texte, W / 2, y, f, couleur)


def page_qr_corrige(n):
    img = CP.page_qr_corrige(CLASSE, n)
    _retouche(img, 1260, 120, "Une page finie ?", police("comicbd.ttf", 92), NAVY)
    _retouche(img, 1385, 140, "Je vérifie mes réponses moi-même :", police("comicbd.ttf", 92), NAVY)
    _retouche(img, 2940, 110, "Je scanne", police("ariblk.ttf", 84), NAVY)
    return img


def page_coach(n):
    img = CP.page_coach(CLASSE, n)
    _retouche(img, 3020, 110, "Je scanne", police("ariblk.ttf", 84), NAVY)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def enregistrer(img, base):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def planches_corrige(faits, premier_numero):
    N.CORRIGE = True
    try:
        petites = [numero_de_page(page_jour(j), n).resize((1150, 1627), Image.LANCZOS) for n, j in faits]
    finally:
        N.CORRIGE = False
    feuilles = []
    for k in range(0, len(petites), 4):
        img = Image.new("RGB", (W, H), BLANC)
        d = ImageDraw.Draw(img)
        texte_centre(d, "Les corrigés", W / 2, 50, police("ariblk.ttf", 80), ROUGE_CORR)
        for i, p in enumerate(petites[k:k + 4]):
            x, y = 60 + (i % 2) * 1210, 170 + (i // 2) * 1660
            img.paste(p, (x, y))
            d.rectangle([x, y, x + 1150, y + 1627], outline=GRIS_LIGNE, width=4)
        numero_de_page(img, premier_numero + len(feuilles), cy=H - 50)
        feuilles.append(img)
    return feuilles


def cahier():
    pages = [enregistrer(couverture(), "00-couverture"), enregistrer(numero_de_page(plan(), 2), "01-plan")]
    faits = []
    for j in JOURS:
        faits.append((len(pages) + 1, j))
        pages.append(enregistrer(numero_de_page(page_jour(j), len(pages) + 1), f"jour-{numero(j):02d}"))
        if j["jour"] == 5:
            pages.append(enregistrer(numero_de_page(fin_de_mission(j["sem"]), len(pages) + 1), f"mission-{j['sem']}"))
    pages.append(enregistrer(numero_de_page(diplome(), len(pages) + 1, cy=H - 250), "99-certificat"))
    pages.append(enregistrer(page_qr_corrige(len(pages) + 1), "99-qr-corrige"))
    corr = [enregistrer(f, f"zz-corrige-{i + 1}") for i, f in enumerate(planches_corrige(faits, 1))]
    corr.append(enregistrer(page_coach(len(corr) + 1), "zz-coach"))
    corr[0].save(SORTIE / f"corrige-{CLASSE}.pdf", "PDF", resolution=200, quality=80, save_all=True,
                 append_images=corr[1:])
    nom = SORTIE / f"mon-cahier-de-vacances-{CLASSE}.pdf"
    pages[0].save(nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(nom, len(pages), "pages ; corrigé", len(corr), "pages")


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    if arg in ("couverture", "plan", "fin1", "fin2", "fin3", "certificat", "qr", "coach"):
        p = {"couverture": couverture, "plan": plan, "certificat": diplome, "fin1": lambda: fin_de_mission(1),
             "fin2": lambda: fin_de_mission(2), "fin3": lambda: fin_de_mission(3),
             "qr": lambda: page_qr_corrige(22), "coach": lambda: page_coach(5)}[arg]()
        enregistrer(p, "test-" + arg)
    elif arg:
        N.CORRIGE = arg.endswith("c")
        j = JOURS[int(arg.rstrip("c")) - 1]
        enregistrer(numero_de_page(page_jour(j), 2 + int(arg.rstrip("c"))), f"test-jour-{arg}")
        N.CORRIGE = False
    else:
        cahier()
