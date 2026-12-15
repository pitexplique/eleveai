# « Mon cahier de vacances du CE2 » (CE2 → CM1), au graphisme du cahier du CP.
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Les cahiers de Noël, du CP et de 6e : « ils ont adoré ». Frédéric : « fais-moi
# tous les cahiers de vacances du CP au CM2 comme ça ». Modèle exact : le cahier
# du CP (`cahier_cp_vacances.py`), gabarit du Noël (`cahier_noel_ulis.py`).
# Cahier imprimé SANS réponses ; dernière page = QR vers le corrigé en ligne,
# qui finit par le QR du Coach (cahier → corrigé → Coach).
#
# ⭐ ÂGE : 8-9 ans, lecture plus fluide. Petites histoires de 2 phrases, défis et
# énigmes simples, collections, sport, animaux. Gamification du CP : un badge par
# jour, trois semaines à thème (les animaux, le sport, les énigmes).
# ⛔ Élève moyen à fragile : une idée par activité, consignes courtes, nombres
# ≤ 10 000, divisions exactes (signe « ÷ »), fractions ≤ 1.
# ⛔ La Réunion ≈ 4 % : un seul texte (le Piton de la Fournaise), sur 45 activités.
# ⛔ Toutes les réponses du corrigé sont CALCULÉES depuis les données (sommes,
# tables, conversions, périmètres, symétrique, case du quadrillage, ordre
# alphabétique…), jamais tapées à la main ; seuls les choix de lecture (phrase,
# unité) portent leur bonne réponse dans la donnée.
#
# ── LES NOTIONS DU CE2 (lib/tutor-v4/knowledge/maths/ce2/, BO 2024) ───────────
# NOMBRES (BOCE2N1)        lire/écrire ≤ 10 000 (en lettres → en chiffres),
#                          milliers/centaines/dizaines/unités, comparer, ranger,
#                          droite graduée, suites de nombres.
# CALCUL (BOCE2C1)         additions et soustractions posées avec retenues,
#                          multiplication posée par un chiffre, tables 2 → 9,
#                          × 10 et × 100, compléments à 100 et à 1 000,
#                          partages et ÷ (lien avec les tables).
# FRACTIONS (BOCE2F1)      lire, nommer, colorier une fraction ≤ 1.
# PROBLÈMES (BOCE2P1)      une étape, deux étapes, énigme « qui suis-je ? ».
# GRANDEURS (BOCE2M1)      m dm cm mm km, g kg, L dL cL, h et min (conversions,
#                          choisir l'unité) ; l'heure en h et min, une durée ;
#                          monnaie en euros ET centimes (virgule) ; périmètre.
# GÉOMÉTRIE (BOCE2G1)      angles droits, symétrie axiale sur quadrillage,
#                          repérage dans un quadrillage (case B;3).
# DONNÉES (BOCE2D1)        lire un diagramme en barres.
# Laissés de côté : les SOLIDES et les constructions au compas / à l'équerre
# (il faut manipuler et des instruments, pas une page de vacances) ; la
# programmation (« consolidation » seulement au CE2 d'après bo.ts) ; addition de
# fractions et fractions sur droite graduée (au bord du programme, trop dur pour
# un élève fragile en vacances).
# FRANÇAIS (1 activité/jour) : lire une petite histoire, homophones a/à, et/est,
# son/sont, on/ont, présent (être, avoir, 1er groupe, aller, faire), verbes et
# noms, ordre alphabétique.
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_ce2_vacances.py         → le cahier entier + le corrigé
#   python manim/cahier_ce2_vacances.py s2j3    → une seule page (PNG, contrôle)
#   python manim/cahier_ce2_vacances.py c2j3    → la même, corrigée
# Sortie : public/cahier-vacances/ce2/

import math
import sys
import unicodedata
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_noel_ulis as N  # noqa: E402
import cahier_cp_vacances as CP  # noqa: E402
from cahier_6e_vacances import barre, disque, fmt  # noqa: E402  (dessins des fractions)
from cahier_noel_ulis import (  # noqa: E402
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, JAUNE_CLAIR, MARGE, MARGO, NAVY, ORANGE, ROUGE, VERT,
    VERT_FONCE, W, carte, case, emoji, etoile, margo, medaille, numero_de_page, police, texte_centre,
)

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "ce2"
GRIS = (120, 130, 150)
VIOLET = (124, 58, 237)
ROUGE_C = N.ROUGE_CORR
COULEURS = {"r": (220, 38, 38), "b": (37, 99, 235), "v": (22, 163, 74), "j": (250, 204, 21),
            "m": (147, 51, 234), "o": (249, 115, 22), "n": NAVY, "g": (120, 72, 40)}


# ── OUTILS ────────────────────────────────────────────────────────────────────
def valeur(e):
    """« 3 × 25 − 15 » → 60 (nos propres données)."""
    e = e.replace(" ", "").replace("×", "*").replace("÷", "/").replace("−", "-")
    v = eval(e)  # noqa: S307
    assert abs(v - round(v)) < 1e-9, f"{e} n'est pas entier"
    return int(round(v))


def nb(t):
    return int(str(t).replace(" ", "").replace(" ", ""))


def ligne(d, x, cy, s, f, reps=(), dessiner=True, case_h=None):
    """Écrit « 65 + ☐ = 100 » : « ☐ » est une case, assez large pour sa réponse
    (la réponse, en rouge, n'est écrite qu'au corrigé). Renvoie la largeur."""
    x0, gap = x, f.size * 0.3
    reps = [str(r) for r in reps]
    hc = case_h or f.size * 1.5
    for tok in s.split(" "):
        if tok == "☐":
            r = reps.pop(0) if reps else ""
            w = max(hc, f.size * 0.62 * len(r) + 70)
            if dessiner:
                case(d, x, cy - hc / 2, w, hc)
                if N.CORRIGE and r:
                    rouge(d, x + w / 2, cy, r, w, hc)
        else:
            w = d.textlength(tok, font=f)
            if dessiner:
                d.text((x, cy), tok, font=f, fill=NAVY, anchor="lm")
        x += w + gap
    return x - gap - x0


def rouge(d, cx, cy, t, w, h=None):
    """La réponse en rouge dans une case w × h : même taille de chiffres partout."""
    t = str(t)
    taille = round(min((h or w) * 0.6, 110))
    f = police("ariblk.ttf", taille)
    while d.textlength(t, font=f) > w * 0.86 and taille > 20:
        taille -= 3
        f = police("ariblk.ttf", taille)
    d.text((cx, cy), t, font=f, fill=ROUGE_C, anchor="mm")


def couper(d, texte, f, largeur):
    return CP._couper(d, texte, f, largeur)


def rappel(d, texte, y, x=MARGE + 90):
    d.text((x, y), texte, font=police("arialbd.ttf", 48), fill=GRIS)


# ── LES NOMBRES EN LETTRES (jusqu'à 9 999) ────────────────────────────────────
_U = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze",
      "treize", "quatorze", "quinze", "seize"]
_D = {2: "vingt", 3: "trente", 4: "quarante", 5: "cinquante", 6: "soixante"}


def _cent(n):
    if n < 17:
        return _U[n]
    if n < 20:
        return "dix-" + _U[n - 10]
    dz, u = divmod(n, 10)
    if dz == 7:
        return "soixante et onze" if n == 71 else "soixante-" + _cent(n - 60)
    if dz == 8:
        return "quatre-vingts" if u == 0 else "quatre-vingt-" + _U[u]
    if dz == 9:
        return "quatre-vingt-" + _cent(n - 80)
    if u == 0:
        return _D[dz]
    return _D[dz] + (" et un" if u == 1 else "-" + _U[u])


def _mille(n):
    c, r = divmod(n, 100)
    if c == 0:
        return _cent(r)
    t = "cent" if c == 1 else _U[c] + " cent" + ("s" if r == 0 else "")
    return t if r == 0 else t + " " + _cent(r)


def en_lettres(n):
    m, r = divmod(n, 1000)
    t = "" if m == 0 else ("mille" if m == 1 else _mille(m) + " mille")
    return (t + " " + _mille(r)).strip() if r else (t or "zéro")


# ── LES ACTIVITÉS DU CE2 : NOMBRES ────────────────────────────────────────────
def act_lettres(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "J'écris le nombre en chiffres.", "🔢")
    for n_, cy in zip(a["nombres"], N.lignes(haut, bas, len(a["nombres"]))):
        t = en_lettres(n_)
        f = police("comicbd.ttf", 78)
        while d.textlength(t, font=f) > W - 2 * MARGE - 640:
            f = police("comicbd.ttf", f.size - 3)
        d.text((MARGE + 90, cy), t, font=f, fill=NAVY, anchor="lm")
        emoji(img, "👉", W - MARGE - 470, cy, 80)
        case(d, W - MARGE - 400, cy - 75, 330, 150)
        if N.CORRIGE:
            rouge(d, W - MARGE - 235, cy, fmt(n_), 330, 150)


def act_decompose(img, d, y0, a):
    """3 405 → 3 milliers, 4 centaines, 0 dizaine, 5 unités (en colonnes)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Combien de milliers, centaines, dizaines, unités ?", "🧱")
    noms = ["milliers", "centaines", "dizaines", "unités"]
    fl = police("arialbd.ttf", 46)
    xs = [MARGE + 820 + i * 300 for i in range(4)]
    for x, nm in zip(xs, noms):
        texte_centre(d, nm, x, haut - 5, fl, GRIS)
    ys = N.lignes(haut + 60, bas, len(a["nombres"]))
    fn = police("ariblk.ttf", 100)
    for n_, cy in zip(a["nombres"], ys):
        d.text((MARGE + 110, cy), fmt(n_), font=fn, fill=NAVY, anchor="lm")
        emoji(img, "👉", MARGE + 620, cy, 75)
        chiffres = f"{n_:04d}"
        for x, ch in zip(xs, chiffres):
            case(d, x - 70, cy - 70, 140, 140)
            if N.CORRIGE:
                rouge(d, x, cy, ch, 140)


def act_suite(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je trouve la règle. Je continue la suite.", "🪜")
    f = police("ariblk.ttf", 84)
    for debut, cy in zip(a["suites"], N.lignes(haut, bas, len(a["suites"]))):
        pas = debut[1] - debut[0]
        assert debut[2] - debut[1] == pas
        suite = list(debut) + [debut[-1] + pas * k for k in (1, 2, 3)]
        col = (W - 2 * MARGE - 140) / 6
        for i, v in enumerate(suite):
            cx = MARGE + 70 + col * (i + 0.5)
            if i < 3:
                d.text((cx, cy), fmt(v), font=f, fill=NAVY, anchor="mm")
            else:
                case(d, cx - col * 0.4, cy - 72, col * 0.8, 144)
                if N.CORRIGE:
                    rouge(d, cx, cy, fmt(v), col * 0.8, 144)
            if i < 5:
                d.text((cx + col / 2, cy + 10), ",", font=police("ariblk.ttf", 60), fill=GRIS, anchor="mm")


def _signe(g, dr):
    vg, vd = nb(g), nb(dr)
    return "<" if vg < vd else (">" if vg > vd else "=")


def act_comparer(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "J'écris <, > ou = dans la case.", "🐊")
    paires = a["paires"]
    rangs = math.ceil(len(paires) / 2)
    f = police("ariblk.ttf", 92)
    col = (W - 2 * MARGE) / 2
    ys = N.lignes(haut, bas - 80, rangs)
    for i, (g, dr) in enumerate(paires):
        r, c = divmod(i, 2)
        s = f"{g} ☐ {dr}"
        w = ligne(d, 0, 0, s, f, reps=[">"], dessiner=False)
        ligne(d, MARGE + c * col + (col - w) / 2, ys[r], s, f, reps=[_signe(g, dr)])
    rappel(d, "Rappel : 3 < 5 se lit « 3 est plus petit que 5 ». La pointe montre le plus petit.", bas - 60)


def act_ranger(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je range du plus petit au plus grand.", "📶")
    series = a["series"]
    hs = (bas - haut) / len(series)
    fn = police("ariblk.ttf", 80)
    for k, serie in enumerate(series):
        y = haut + k * hs
        n_ = len(serie)
        col = (W - 2 * MARGE - 160) / n_
        for i, v in enumerate(serie):
            cx = MARGE + 80 + col * (i + 0.5)
            lw = d.textlength(fmt(v), font=fn) + 70
            d.rounded_rectangle([cx - lw / 2, y + hs * 0.08, cx + lw / 2, y + hs * 0.08 + 120], radius=60,
                                fill=JAUNE_CLAIR, outline=JAUNE_BORD, width=6)
            d.text((cx, y + hs * 0.08 + 60), fmt(v), font=fn, fill=NAVY, anchor="mm")
        cyb = y + hs * 0.08 + 120 + (hs * 0.92 - 120) / 2
        for i, v in enumerate(sorted(serie)):
            cx = MARGE + 80 + col * (i + 0.5)
            case(d, cx - col * 0.36, cyb - 70, col * 0.72, 140)
            if N.CORRIGE:
                rouge(d, cx, cyb, fmt(v), col * 0.72, 140)
            if i < n_ - 1:
                d.text((cx + col / 2, cyb), "<", font=police("ariblk.ttf", 90), fill=ORANGE, anchor="mm")


def act_droite(img, d, y0, a):
    """La piste graduée : des dessins posés sur la droite, l'élève écrit le
    nombre de chacun dans la case dessous."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], "📏")
    lo, hi, pas = a["de"], a["a"], a["pas"]
    x0, x1 = MARGE + 150, W - MARGE - 190
    cy = haut + (bas - haut) * 0.5
    X = lambda v: x0 + (v - lo) / (hi - lo) * (x1 - x0)  # noqa: E731
    d.line([(x0 - 40, cy), (x1 + 70, cy)], fill=NAVY, width=9)
    d.polygon([(x1 + 100, cy), (x1 + 60, cy - 24), (x1 + 60, cy + 24)], fill=NAVY)
    cibles = dict((v, e) for v, e in a["cibles"])
    fl = police("arialbd.ttf", 58)
    for i in range(round((hi - lo) / pas) + 1):
        v = lo + i * pas
        grand = v in a["etiquettes"] or v in cibles
        hh = 46 if grand else 28
        d.line([(X(v), cy - hh), (X(v), cy + hh)], fill=NAVY, width=8 if grand else 6)
        if v in a["etiquettes"]:
            d.text((X(v), cy + 75), fmt(v), font=fl, fill=NAVY, anchor="mt")
        if v in cibles:
            emoji(img, cibles[v], X(v), cy - 140, 130)
            d.polygon([(X(v), cy - 52), (X(v) - 16, cy - 76), (X(v) + 16, cy - 76)], fill=ROUGE)
            case(d, X(v) - 130, cy + 70, 260, 140, couleur=ROUGE)
            if N.CORRIGE:
                rouge(d, X(v), cy + 140, fmt(v), 260, 140)


# ── CALCUL ────────────────────────────────────────────────────────────────────
def _resoudre(q):
    """« 65 + ☐ = 100 » → 35 ; « 7 × 8 » → 56 (la réponse est calculée)."""
    if "☐" not in q:
        return [fmt(valeur(q))]
    g, dr = q.split("=")
    sols = [k for k in range(0, 10001) if valeur(g.replace("☐", str(k))) == valeur(dr)]
    assert len(sols) == 1, q
    return [fmt(sols[0])]


def act_calc(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a.get("consigne", "Je calcule."), "🧮")
    ops = a["ops"]
    rangs = math.ceil(len(ops) / 2)
    f = police("ariblk.ttf", 88 if max(len(q) for q in ops) <= 12 else 74)
    col = (W - 2 * MARGE) / 2
    for i, q in enumerate(ops):
        r, c = divmod(i, 2)
        cy = N.lignes(haut, bas, rangs)[r]
        s = q if "☐" in q else f"{q} = ☐"
        ligne(d, MARGE + 90 + c * col, cy, s, f, reps=_resoudre(q))


def act_table(img, d, y0, a):
    """La table de n, dans le désordre : 10 multiplications."""
    n_ = a["table"]
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], f"Défi : la table de {n_} dans le désordre !", "🔥")
    f = police("ariblk.ttf", 76)
    col = (W - 2 * MARGE) / 2
    ys = N.lignes(haut, bas, 5)
    for i, k in enumerate(a["ordre"]):
        c, r = divmod(i, 5)
        ligne(d, MARGE + 90 + c * col, ys[r], f"{n_} × {k} = ☐", f, reps=[n_ * k])


def _quadrillage(d, x0, y0, cols, rangs, c, couleur=(190, 205, 225)):
    for i in range(cols + 1):
        d.line([(x0 + i * c, y0), (x0 + i * c, y0 + rangs * c)], fill=couleur, width=3)
    for j in range(rangs + 1):
        d.line([(x0, y0 + j * c), (x0 + cols * c, y0 + j * c)], fill=couleur, width=3)


def act_pose(img, d, y0, a):
    """Additions, soustractions, multiplications posées en colonnes, sur quadrillage.
    Une petite ligne en haut pour les retenues."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je pose et je calcule.", "✏️")
    ops = a["ops"]
    zone = (W - 2 * MARGE - 100) / len(ops)
    ncols = [max(len(o.split()[0]), len(o.split()[2]), len(str(valeur(o)))) + 1 for o in ops]
    c = min(125, (bas - haut - 110) / 3.7, min(zone * 0.82 / n for n in ncols))
    f = police("ariblk.ttf", round(c * 0.72))
    for k, (o, nc) in enumerate(zip(ops, ncols)):
        n1, signe, n2 = o.split()
        res = str(valeur(o))
        x0 = MARGE + 50 + zone * k + (zone - nc * c) / 2
        yr = haut + (bas - haut - 90 - 3.6 * c) / 2  # la ligne des retenues (petite)
        yg = yr + 0.6 * c
        _quadrillage(d, x0, yr, nc, 1, c * 0.6, couleur=(225, 232, 242))
        _quadrillage(d, x0, yg, nc, 3, c)

        def chiffre(col, row, t, couleur=NAVY):
            d.text((x0 + (col + 0.5) * c, yg + (row + 0.5) * c), t, font=f, fill=couleur, anchor="mm")

        for i, ch in enumerate(reversed(n1)):
            chiffre(nc - 1 - i, 0, ch)
        for i, ch in enumerate(reversed(n2)):
            chiffre(nc - 1 - i, 1, ch)
        chiffre(0, 1, signe, ORANGE)
        d.line([(x0 + 0.15 * c, yg + 2 * c), (x0 + nc * c, yg + 2 * c)], fill=NAVY, width=9)
        if N.CORRIGE:
            for i, ch in enumerate(reversed(res)):
                chiffre(nc - 1 - i, 2, ch, ROUGE_C)
    rappel(d, "Rappel : unités sous unités. Je commence par la droite. Les retenues en haut.", bas - 55)


def act_partage(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je partage en parts égales.", "🍪")
    ys = N.lignes(haut, bas, len(a["lignes"]))
    fe = police("ariblk.ttf", 70)
    for (e, total, parts, qui, chacun), cy in zip(a["lignes"], ys):
        pas = min(92, 1400 / total)
        x = N.rangee(img, [e] * total, MARGE + 110 + pas / 2, cy - 75, pas * 0.86, pas, groupe=100)
        d.text((x + 40, cy - 75), f"pour {parts} {qui}", font=fe, fill=NAVY, anchor="lm")
        ligne(d, MARGE + 110, cy + 80, f"{chacun} ☐ .   {total} ÷ {parts} = ☐", police("ariblk.ttf", 70),
              reps=[valeur(f"{total} ÷ {parts}")] * 2)


# ── FRACTIONS ─────────────────────────────────────────────────────────────────
def _dessin_fraction(d, it, cx, cy, t, largeur, colorie=True):
    forme, k, n_ = it
    k = k if colorie else 0
    if forme in ("disque", "pizza"):
        disque(d, cx, cy, t * 0.42, n_, k, style=forme)
    else:
        barre(d, cx, cy, largeur, min(160, t * 0.5), n_, k, style=forme, couleur=(249, 115, 22))


def ecrire_fraction(d, cx, cy, num, den, taille=100, couleur=NAVY):
    f = police("ariblk.ttf", taille)
    w = max(d.textlength(str(num), font=f), d.textlength(str(den), font=f)) + 30
    d.text((cx, cy - 12), str(num), font=f, fill=couleur, anchor="ms")
    d.line([(cx - w / 2, cy), (cx + w / 2, cy)], fill=couleur, width=max(6, taille // 12))
    d.text((cx, cy + 14), str(den), font=f, fill=couleur, anchor="mt")


def act_fraction_lis(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Quelle fraction est coloriée ? Je l'écris.", "🔍")
    items = a["items"]
    pas = (W - 2 * MARGE) / len(items)
    t = min(pas * 0.55, (bas - haut) * 0.85)
    cy = (haut + bas) / 2
    for i, it in enumerate(items):
        x0 = MARGE + pas * i
        _dessin_fraction(d, it, x0 + pas * 0.36, cy, t, pas * 0.5)
        cx = x0 + pas * 0.82
        case(d, cx - 50, cy - 118, 100, 100)
        d.line([(cx - 70, cy), (cx + 70, cy)], fill=NAVY, width=8)
        case(d, cx - 50, cy + 18, 100, 100)
        if N.CORRIGE:
            N.ecrit_rouge(d, cx, cy - 68, it[1], 100)
            N.ecrit_rouge(d, cx, cy + 68, it[2], 100)


def act_fraction_colorie(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je colorie la fraction écrite dessous.", "🖍️")
    items = a["items"]
    pas = (W - 2 * MARGE) / len(items)
    t = min(pas * 0.8, (bas - haut) * 0.6)
    for i, it in enumerate(items):
        cx = MARGE + pas * (i + 0.5)
        _dessin_fraction(d, it, cx, haut + t * 0.5 + 10, t, pas * 0.75, colorie=N.CORRIGE)
        ecrire_fraction(d, cx, bas - 120, it[1], it[2], 84)


# ── GRANDEURS ─────────────────────────────────────────────────────────────────
def horloge(d, cx, cy, r, h, m):
    """L'horloge à deux aiguilles ; les minutes (5, 10…) en gris autour."""
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=BLANC, outline=NAVY, width=12)
    f = police("arialbd.ttf", round(r * 0.2))
    fm = police("arialbd.ttf", round(r * 0.13))
    for k in range(1, 13):
        a = math.radians(k * 30 - 90)
        d.text((cx + 0.76 * r * math.cos(a), cy + 0.76 * r * math.sin(a)), str(k), font=f, fill=NAVY, anchor="mm")
        d.text((cx + 1.16 * r * math.cos(a), cy + 1.16 * r * math.sin(a)), str(k * 5 % 60).zfill(2) if k == 12 else str(k * 5),
               font=fm, fill=GRIS, anchor="mm")
    for k in range(60):
        a = math.radians(k * 6 - 90)
        r0 = 0.92 * r if k % 5 else 0.86 * r
        d.line([(cx + r0 * math.cos(a), cy + r0 * math.sin(a)),
                (cx + 0.97 * r * math.cos(a), cy + 0.97 * r * math.sin(a))], fill=NAVY, width=3)
    a = math.radians(m * 6 - 90)
    d.line([(cx, cy), (cx + 0.74 * r * math.cos(a), cy + 0.74 * r * math.sin(a))], fill=BLEU, width=10)
    a = math.radians(((h % 12) + m / 60) * 30 - 90)
    d.line([(cx, cy), (cx + 0.47 * r * math.cos(a), cy + 0.47 * r * math.sin(a))], fill=ORANGE, width=20)
    d.ellipse([cx - 16, cy - 16, cx + 16, cy + 16], fill=NAVY)


def act_heure(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Quelle heure est-il ?", "⏰")
    n_ = len(a["heures"])
    pas = (W - 2 * MARGE) / n_
    r = min(210, (bas - haut - 260) / 2.35, pas * 0.33)
    f = police("ariblk.ttf", 70)
    for i, (h, m, e) in enumerate(a["heures"]):
        cx = MARGE + pas * (i + 0.5)
        cy = haut + 1.18 * r + 10
        horloge(d, cx, cy, r, h, m)
        if e:
            emoji(img, e, cx + r + 30, cy - r * 0.95, 90)
        s = "☐ h ☐ min"
        w = ligne(d, 0, 0, s, f, reps=["00", "00"], dessiner=False, case_h=130)
        ligne(d, cx - w / 2, bas - 85, s, f, reps=[h, f"{m:02d}"], case_h=130)


FACTEURS = {"km": 1_000_000, "m": 1000, "dm": 100, "cm": 10, "mm": 1,
            "t": 1_000_000, "kg": 1000, "g": 1, "L": 100, "dL": 10, "cL": 1, "h": 60, "min": 1}


def _convertir(depart, unite):
    """« 1 m 50 cm » en cm → 150."""
    t = depart.split()
    total = sum(int(t[i]) * FACTEURS[t[i + 1]] for i in range(0, len(t), 2))
    assert total % FACTEURS[unite] == 0, depart
    return total // FACTEURS[unite]


def act_convertir(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a.get("consigne", "Je convertis."), "📐")
    ops = a["ops"]
    rangs = math.ceil(len(ops) / 2)
    col = (W - 2 * MARGE) / 2
    taille = 80
    while max(ligne(d, 0, 0, f"{dep} = ☐ {u}", police("ariblk.ttf", taille), reps=[fmt(_convertir(dep, u))],
                    dessiner=False) for dep, u in ops) > col - 130:
        taille -= 2
    f = police("ariblk.ttf", taille)
    for i, (dep, u) in enumerate(ops):
        r, c = divmod(i, 2)
        ligne(d, MARGE + 90 + c * col, N.lignes(haut, bas - 70, rangs)[r], f"{dep} = ☐ {u}", f,
              reps=[fmt(_convertir(dep, u))])
    rappel(d, a.get("rappel", "Rappel : 1 m = 100 cm ;  1 km = 1 000 m ;  1 cm = 10 mm."), bas - 55)


def act_unite(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "J'entoure la bonne unité.", "📏")
    f = police("comicbd.ttf", 80)
    for (e, phrase, choix, bon), cy in zip(a["lignes"], N.lignes(haut, bas, len(a["lignes"]))):
        emoji(img, e, MARGE + 170, cy, 140)
        d.text((MARGE + 300, cy), phrase, font=f, fill=NAVY, anchor="lm")
        x = MARGE + 400 + d.textlength(phrase, font=f)
        for ch in choix:
            lc = d.textlength(ch, font=f)
            d.text((x, cy), ch, font=f, fill=VIOLET, anchor="lm")
            if N.CORRIGE and ch == bon:
                N.entoure_rouge(d, x - 35, cy - 70, x + lc + 35, cy + 70)
            x += lc + 120


def _piece_centimes(d, v, cx, cy, r=78):
    """Les centimes : 1, 2, 5 c cuivrés ; 10, 20, 50 c dorés."""
    fond = (205, 120, 70) if v < 10 else (236, 186, 52)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=fond, outline=(120, 80, 40), width=5)
    d.text((cx, cy), f"{v} c", font=police("ariblk.ttf", round(r * 0.55)), fill=NAVY, anchor="mm")


def _euros(c):
    """750 centimes → « 7,50 »."""
    return f"{c // 100},{c % 100:02d}"


def act_monnaie(img, d, y0, a):
    """Les valeurs sont en CENTIMES : 500 = un billet de 5 €, 50 = une pièce de 50 c."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Combien d'argent ? J'écris avec une virgule.", "💶")
    for vals, cy in zip(a["rangees"], N.lignes(haut, bas, len(a["rangees"]))):
        x = MARGE + 90
        for v in vals:
            if v >= 500:
                N.billet(d, v // 100, x + 140, cy, w=280, h=160)
                x += 300
            elif v >= 100:
                N.piece(d, v // 100, x + 85, cy, r=85)
                x += 190
            else:
                _piece_centimes(d, v, x + 78, cy)
                x += 175
        case(d, W - MARGE - 470, cy - 80, 300, 160)
        d.text((W - MARGE - 100, cy), "€", font=police("ariblk.ttf", 100), fill=NAVY, anchor="mm")
        if N.CORRIGE:
            rouge(d, W - MARGE - 320, cy, _euros(sum(vals)), 300, 160)
        assert x < W - MARGE - 490, "trop de pièces"


def _cotes(fig):
    """Les sommets (en cm) et les longueurs des côtés d'une figure."""
    if fig[0] == "rectangle":
        L, l = fig[1], fig[2]
        return [(0, 0), (L, 0), (L, l), (0, l)], [L, l, L, l]
    if fig[0] == "carre":
        c = fig[1]
        return [(0, 0), (c, 0), (c, c), (0, c)], [c] * 4
    a_, b, c = fig[1], fig[2], fig[3]  # triangle : base a, puis b à droite, c à gauche
    x = (a_ ** 2 + c ** 2 - b ** 2) / (2 * a_)
    y = math.sqrt(c ** 2 - x ** 2)
    return [(0, y), (a_, y), (x, 0)], [a_, b, c]


def act_perimetre(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a.get("consigne", "Je calcule le périmètre (le tour)."), "📐")
    figs = a["figures"]
    pas = (W - 2 * MARGE) / len(figs)
    fl = police("arialbd.ttf", 54)
    k = min(min((pas - 330) / (max(p[0] for p in _cotes(f_)[0]) - min(p[0] for p in _cotes(f_)[0])),
                (bas - haut - 360) / (max(p[1] for p in _cotes(f_)[0]) - min(p[1] for p in _cotes(f_)[0])))
            for f_ in figs)
    for i, fig in enumerate(figs):
        pts, cotes = _cotes(fig)
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        cx0 = MARGE + pas * (i + 0.5) - (max(xs) + min(xs)) / 2 * k
        cy0 = haut + 70 + (bas - haut - 360 - (max(ys) - min(ys)) * k) / 2 - min(ys) * k
        P = [(cx0 + x * k, cy0 + y * k) for x, y in pts]
        d.polygon(P, fill=(255, 247, 230), outline=NAVY, width=9)
        gx, gy = sum(p[0] for p in P) / len(P), sum(p[1] for p in P) / len(P)
        for j, lg in enumerate(cotes):
            p, q = P[j], P[(j + 1) % len(P)]
            mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
            vx, vy = mx - gx, my - gy
            nrm = math.hypot(vx, vy) or 1
            d.text((mx + vx / nrm * 80, my + vy / nrm * 60), f"{lg} cm", font=fl, fill=BLEU, anchor="mm")
        s = "Le tour : ☐ cm"
        f = police("ariblk.ttf", 64)
        w = ligne(d, 0, 0, s, f, reps=["00"], dessiner=False)
        ligne(d, MARGE + pas * (i + 0.5) - w / 2, bas - 85, s, f, reps=[sum(cotes)])


# ── GÉOMÉTRIE ─────────────────────────────────────────────────────────────────
def act_angles(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "J'entoure les angles droits.", "📐")
    n_ = len(a["angles"])
    pas = (W - 2 * MARGE) / n_
    L = min(pas * 0.5, (bas - haut - 140) * 0.7)
    cy = haut + (bas - haut - 80) / 2
    for i, (deg, rot) in enumerate(a["angles"]):
        a1, a2 = math.radians(rot), math.radians(rot + deg)
        pts = [(0, 0), (L * math.cos(a1), -L * math.sin(a1)), (L * math.cos(a2), -L * math.sin(a2))]
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        ox = MARGE + pas * (i + 0.5) - (max(xs) + min(xs)) / 2
        oy = cy - (max(ys) + min(ys)) / 2
        for p in pts[1:]:
            d.line([(ox, oy), (ox + p[0], oy + p[1])], fill=NAVY, width=11)
        d.ellipse([ox - 14, oy - 14, ox + 14, oy + 14], fill=ORANGE)
        if N.CORRIGE and deg == 90:
            u1 = (math.cos(a1), -math.sin(a1))
            u2 = (math.cos(a2), -math.sin(a2))
            s = 50
            q = [(ox + u1[0] * s, oy + u1[1] * s), (ox + (u1[0] + u2[0]) * s, oy + (u1[1] + u2[1]) * s),
                 (ox + u2[0] * s, oy + u2[1] * s)]
            d.line(q, fill=ROUGE_C, width=7)
            cxm, cym = MARGE + pas * (i + 0.5), cy
            N.entoure_rouge(d, cxm - pas * 0.46, cym - L * 0.78, cxm + pas * 0.46, cym + L * 0.78)
    rappel(d, "Astuce : le coin d'une feuille est un angle droit. Je le pose sur chaque angle.", bas - 55)


def act_symetrie(img, d, y0, a):
    """La moitié gauche est coloriée ; l'élève colorie la moitié droite, comme
    dans un miroir posé sur la ligne rouge (l'axe de symétrie)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je complète par symétrie : la ligne rouge est un miroir.", "🦋")
    motif = a["motif"]
    R, C2 = len(motif), len(motif[0])
    C = 2 * C2
    c = min(104, (bas - haut - 30) / R)
    gx, gy = MARGE + 80, haut + (bas - haut - R * c) / 2
    for r, rang in enumerate(motif):
        for k, ch in enumerate(rang):
            if ch != ".":
                cols = [k] + ([C - 1 - k] if N.CORRIGE else [])
                for kk in cols:
                    d.rectangle([gx + kk * c, gy + r * c, gx + (kk + 1) * c, gy + (r + 1) * c], fill=COULEURS[ch])
    _quadrillage(d, gx, gy, C, R, c, couleur=GRIS_LIGNE)
    d.rectangle([gx, gy, gx + C * c, gy + R * c], outline=NAVY, width=7)
    ax = gx + C2 * c
    N.pointilles(d, [(ax, gy - 40), (ax, gy + R * c + 40)], ROUGE, 11, tiret=30, trou=16)
    xa = gx + C * c + 60
    fa = police("arialbd.ttf", 58)
    ya = haut + 40
    emoji(img, "💡", xa + 50, ya + 40, 90)
    ya += 120
    for l in couper(d, "Chaque case a sa jumelle de l'autre côté de la ligne rouge, à la même distance. "
                       "Même couleur !", fa, W - MARGE - 40 - xa):
        d.text((xa, ya), l, font=fa, fill=NAVY)
        ya += 74


LETTRES = "ABCDEFGH"


def act_reperage(img, d, y0, a):
    """Un quadrillage façon bataille navale : colonnes A, B, C… ; lignes 1, 2, 3…"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], "🗺️")
    cols, rangs = a["taille"]
    c = min(150, (bas - haut - 100) / rangs)
    gx, gy = MARGE + 160, haut + 90
    fl = police("ariblk.ttf", 60)
    for i in range(cols):
        d.text((gx + (i + 0.5) * c, gy - 45), LETTRES[i], font=fl, fill=ORANGE, anchor="mm")
    for j in range(rangs):
        d.text((gx - 55, gy + (j + 0.5) * c), str(j + 1), font=fl, fill=ORANGE, anchor="mm")
    d.rectangle([gx, gy, gx + cols * c, gy + rangs * c], fill=BLANC)
    _quadrillage(d, gx, gy, cols, rangs, c, couleur=GRIS_LIGNE)
    d.rectangle([gx, gy, gx + cols * c, gy + rangs * c], outline=NAVY, width=6)
    pos = {}
    for e, col, rang in a["objets"]:
        i = LETTRES.index(col)
        pos[e] = (col, rang)
        emoji(img, e, gx + (i + 0.5) * c, gy + (rang - 0.5) * c, c * 0.72)
    xq = gx + cols * c + 90
    fq = police("comicbd.ttf", 66)
    qs = a["questions"]
    ys = N.lignes(haut + 20, bas - 20, len(qs))
    for q, cy in zip(qs, ys):
        if q[0] == "ou":
            emoji(img, q[1], xq + 50, cy, 95)
            col, rang = pos[q[1]]
            ligne(d, xq + 120, cy, "est en ☐ ☐", fq, reps=[col, rang], case_h=115)
        else:  # ("place", emoji, "D", 4)
            _, e, col, rang = q
            d.text((xq, cy), f"Je trace une croix en {col} {rang}.", font=fq, fill=NAVY, anchor="lm")
            if N.CORRIGE:
                i = LETTRES.index(col)
                x, y = gx + (i + 0.5) * c, gy + (rang - 0.5) * c
                s = c * 0.3
                d.line([(x - s, y - s), (x + s, y + s)], fill=ROUGE_C, width=14)
                d.line([(x - s, y + s), (x + s, y - s)], fill=ROUGE_C, width=14)


# ── DONNÉES ───────────────────────────────────────────────────────────────────
def act_diagramme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], "📊")
    data = a["donnees"]
    vmax = max(v for _, v in data)
    pas_g = 2
    top = math.ceil(vmax / pas_g) * pas_g
    gx0, gx1 = MARGE + 170, MARGE + 1000
    gy0, gy1 = haut + 30, bas - 110
    fl = police("arialbd.ttf", 44)
    for v in range(0, top + 1, pas_g):
        y = gy1 - v / top * (gy1 - gy0)
        d.line([(gx0, y), (gx1, y)], fill=GRIS_LIGNE, width=3)
        d.text((gx0 - 20, y), str(v), font=fl, fill=NAVY, anchor="rm")
    d.line([(gx0, gy0 - 20), (gx0, gy1)], fill=NAVY, width=6)
    d.line([(gx0, gy1), (gx1, gy1)], fill=NAVY, width=6)
    bw = (gx1 - gx0) / len(data)
    teintes = [(37, 99, 235), (249, 115, 22), (22, 163, 74), (147, 51, 234), (234, 179, 8)]
    for i, (nom, v) in enumerate(data):
        x = gx0 + bw * (i + 0.2)
        d.rectangle([x, gy1 - v / top * (gy1 - gy0), x + bw * 0.6, gy1], fill=teintes[i % 5], outline=NAVY, width=4)
        d.text((x + bw * 0.3, gy1 + 20), nom, font=police("arialbd.ttf", 50), fill=NAVY, anchor="mt")
    vals = dict(data)
    xq = gx1 + 90
    fq = police("comicbd.ttf", 64)
    for q, cy in zip(a["questions"], N.lignes(haut, bas, len(a["questions"]))):
        u = a["unite"]
        if q[0] == "val":
            t1, s, rep = None, f"{q[1]} : ☐ {u}.", vals[q[1]]
        elif q[0] == "total":
            t1, s, rep = None, f"En tout : ☐ {u}.", sum(vals.values())
        else:
            t1, s, rep = f"{q[1]} a marqué", f"☐ {u} de plus que {q[2]}.", vals[q[1]] - vals[q[2]]
        if t1:
            d.text((xq, cy - 60), t1, font=fq, fill=NAVY, anchor="lm")
            cy += 45
        ligne(d, xq, cy, s, fq, reps=[rep], case_h=110)


# ── PROBLÈMES ─────────────────────────────────────────────────────────────────
def act_probleme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a.get("consigne", "Je lis, je calcule, je réponds."),
                      a["picto"])
    ft = police("comicbd.ttf", 74)
    x0 = MARGE + 90
    morceaux = couper(d, a["texte"], ft, W - 2 * MARGE - 180)
    rep = valeur(a["op"])
    total = 98 * len(morceaux) + (170 if a.get("calcul", True) else 0) + 190
    y = haut + max(5, (bas - haut - total) / 2)
    for l in morceaux:
        d.text((x0, y), l, font=ft, fill=NAVY)
        y += 98
    fr = police("ariblk.ttf", 76)
    if a.get("calcul", True):
        y += 40
        d.text((x0, y + 60), "Mon calcul :", font=fr, fill=NAVY, anchor="lm")
        xl = x0 + d.textlength("Mon calcul :", font=fr) + 30
        N.pointilles(d, [(xl, y + 95), (W - MARGE - 90, y + 95)], GRIS_LIGNE, 6, tiret=18, trou=14)
        if N.CORRIGE:
            d.text((xl + 20, y + 60), f"{a['op']} = {fmt(rep)}", font=police("ariblk.ttf", 70), fill=ROUGE_C,
                   anchor="lm")
        y += 130
    ligne(d, x0, y + 85, f"Réponse : ☐ {a['unite']}".strip(), fr, reps=[fmt(rep)])


# ── FRANÇAIS ──────────────────────────────────────────────────────────────────
def act_trou(img, d, y0, a):
    """« Le chat [a] faim. » : la case à la place du mot entre crochets."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "✏️")
    f = police("comicbd.ttf", 80)
    mots_rep = [l.split("[")[1].split("]")[0] for l in a["lignes"]]
    wc = max(d.textlength(m, font=f) for m in mots_rep) + 80
    for l, cy in zip(a["lignes"], N.lignes(haut, bas, len(a["lignes"]))):
        avant, reste = l.split("[")
        mot, apres = reste.split("]")
        x = MARGE + 110
        if avant:
            d.text((x, cy), avant.rstrip(), font=f, fill=NAVY, anchor="lm")
            x += d.textlength(avant.rstrip(), font=f) + 25
        d.rounded_rectangle([x, cy - 62, x + wc, cy + 62], radius=24, outline=NAVY, width=6, fill=BLANC)
        if N.CORRIGE:
            d.text((x + wc / 2, cy), mot, font=f, fill=ROUGE_C, anchor="mm")
        x += wc + 25
        aide = ""
        if "(" in apres:
            apres, aide = apres.split("(")
            aide = "(" + aide
        d.text((x, cy), apres.strip(), font=f, fill=NAVY, anchor="lm")
        if aide:
            x += d.textlength(apres.strip(), font=f) + 40
            d.text((x, cy), aide, font=police("comicbd.ttf", 64), fill=VIOLET, anchor="lm")
        assert x < W - MARGE - 80, l


def act_entoure_mots(img, d, y0, a):
    """« J'entoure les verbes. » : les mots marqués d'une * sont les bons."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🔎")
    f = police("comicbd.ttf", 84)
    for l, cy in zip(a["lignes"], N.lignes(haut, bas, len(a["lignes"]))):
        x = MARGE + 110
        for m in l.split():
            bon = m.startswith("*")
            m = m.lstrip("*")
            lm = d.textlength(m, font=f)
            d.text((x, cy), m, font=f, fill=NAVY, anchor="lm")
            if N.CORRIGE and bon:
                mot = m.rstrip(".,!?")
                lmot = d.textlength(mot, font=f)
                N.entoure_rouge(d, x - 28, cy - 68, x + lmot + 28, cy + 68, ep=8)
            x += lm + d.textlength(" ", font=f) + 18
        assert x < W - MARGE, l


def _cle_alpha(m):
    return unicodedata.normalize("NFD", m).encode("ascii", "ignore").decode().lower()


def act_alphabet(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], "Je numérote dans l'ordre alphabétique.", "🔤")
    mots = a["mots"]
    rangs = sorted(mots, key=_cle_alpha)
    pas = (W - 2 * MARGE - 80) / len(mots)
    f = police("comicbd.ttf", 76)
    y = haut + (bas - haut - 420) / 2
    for i, (m, e) in enumerate(zip(mots, a["emojis"])):
        cx = MARGE + 40 + pas * (i + 0.5)
        emoji(img, e, cx, y + 60, 115)
        texte_centre(d, m, cx, y + 125, f, NAVY)
        case(d, cx - 68, y + 280, 136, 136)
        if N.CORRIGE:
            rouge(d, cx, y + 348, rangs.index(m) + 1, 136)


_MESURE = ImageDraw.Draw(Image.new("RGB", (10, 10)))


def _nb_lignes(texte, taille):
    """Le nombre de lignes réel d'un texte en Comic (pour la hauteur des cartes)."""
    return len(couper(_MESURE, texte, police("comicbd.ttf", taille), W - 2 * MARGE - 180))


N.ACTIVITES.update({
    "lettres": (act_lettres, lambda a: 200 + 180 * len(a["nombres"])),
    "decompose": (act_decompose, lambda a: 260 + 190 * len(a["nombres"])),
    "suite": (act_suite, lambda a: 200 + 190 * len(a["suites"])),
    "comparer": (act_comparer, lambda a: 290 + 180 * math.ceil(len(a["paires"]) / 2)),
    "ranger": (act_ranger, lambda a: 200 + 340 * len(a["series"])),
    "droite": (act_droite, lambda a: 640),
    "calc": (act_calc, lambda a: 200 + 185 * math.ceil(len(a["ops"]) / 2)),
    "table": (act_table, lambda a: 880),
    "pose": (act_pose, lambda a: 780),
    "partage": (act_partage, lambda a: 220 + 290 * len(a["lignes"])),
    "fraction_lis": (act_fraction_lis, lambda a: 640),
    "fraction_colorie": (act_fraction_colorie, lambda a: 700),
    "heure": (act_heure, lambda a: 900),
    "convertir": (act_convertir, lambda a: 270 + 175 * math.ceil(len(a["ops"]) / 2)),
    "unite": (act_unite, lambda a: 200 + 200 * len(a["lignes"])),
    "monnaie": (act_monnaie, lambda a: 200 + 220 * len(a["rangees"])),
    "perimetre": (act_perimetre, lambda a: 860),
    "angles": (act_angles, lambda a: 640),
    "symetrie": (act_symetrie, lambda a: 250 + 100 * len(a["motif"])),
    "reperage": (act_reperage, lambda a: 320 + 150 * a["taille"][1]),
    "diagramme": (act_diagramme, lambda a: 860),
    "probleme": (act_probleme, lambda a: (600 if a.get("calcul", True) else 430) + 98 * _nb_lignes(a["texte"], 74)),
    # la petite histoire du CP : sa hauteur réelle (2 ou 3 lignes de texte au CE2)
    "phrase": (CP.act_phrase, lambda a: 620 + 112 * _nb_lignes(a["texte"], 84)),
    "trou": (act_trou, lambda a: 200 + 150 * len(a["lignes"])),
    "entoure_mots": (act_entoure_mots, lambda a: 200 + 180 * len(a["lignes"])),
    "alphabet": (act_alphabet, lambda a: 680),
})


def lettres(*n): return {"type": "lettres", "nombres": list(n)}
def decompose(*n): return {"type": "decompose", "nombres": list(n)}
def suite(*s): return {"type": "suite", "suites": list(s)}
def comparer(*p): return {"type": "comparer", "paires": list(p)}
def ranger(*s): return {"type": "ranger", "series": list(s)}
def droite(de, a, pas, etiq, *cibles, consigne): return {"type": "droite", "de": de, "a": a, "pas": pas, "etiquettes": etiq, "cibles": list(cibles), "consigne": consigne}
def calc(*ops, consigne=None): return {"type": "calc", "ops": list(ops), **({"consigne": consigne} if consigne else {})}
def table(n, *ordre): return {"type": "table", "table": n, "ordre": list(ordre)}
def pose(*ops): return {"type": "pose", "ops": list(ops)}
def partage(*l): return {"type": "partage", "lignes": list(l)}
def lis(*it): return {"type": "fraction_lis", "items": list(it)}
def colorie(*it): return {"type": "fraction_colorie", "items": list(it)}
def heure(*h): return {"type": "heure", "heures": list(h)}
def convertir(*ops, **kw): return {"type": "convertir", "ops": list(ops), **kw}
def unite(*l): return {"type": "unite", "lignes": list(l)}
def monnaie(*r): return {"type": "monnaie", "rangees": [list(x) for x in r]}
def perimetre(*f, **kw): return {"type": "perimetre", "figures": list(f), **kw}
def angles(*a): return {"type": "angles", "angles": list(a)}
def symetrie(*m): return {"type": "symetrie", "motif": list(m)}
def reperage(consigne, taille, objets, *q): return {"type": "reperage", "consigne": consigne, "taille": taille, "objets": objets, "questions": list(q)}
def diagramme(consigne, unite_, donnees, *q): return {"type": "diagramme", "consigne": consigne, "unite": unite_, "donnees": donnees, "questions": list(q)}
def probleme(picto, texte, unite_, op, **kw): return {"type": "probleme", "picto": picto, "texte": texte, "unite": unite_, "op": op, **kw}
def trou(consigne, *l): return {"type": "trou", "consigne": consigne, "lignes": list(l)}
def entoure_mots(consigne, *l): return {"type": "entoure_mots", "consigne": consigne, "lignes": list(l)}
def alphabet(mots, emojis): return {"type": "alphabet", "mots": mots, "emojis": emojis}
phrase = CP.phrase


# ── LES 15 JOURS ──────────────────────────────────────────────────────────────
SEMAINES = {1: ("Les animaux", "🐾"), 2: ("Le sport", "⚽"), 3: ("Les énigmes", "🧩")}
CP.SEMAINES = SEMAINES  # CP.JD et CP.tableau lisent les semaines du module CP
JD = CP.JD
M = " "  # l'espace des milliers

JOURS = [
    # ── Semaine 1 : les animaux ──
    JD(1, 1, "le dresseur de nombres",
       lettres(1250, 3408, 7090),
       calc("4 × 5", "3 × 7", "5 × 8", "2 × 9", "4 × 6", "3 × 9", consigne="Je calcule. Je pense aux tables."),
       phrase("Le guépard court très vite. Il peut courir plus vite qu'une voiture en ville !",
              "Qui court très vite ?", "le guépard", "la voiture", "le lion")),
    JD(1, 2, "le roi des retenues",
       pose("356 + 478", "605 − 247", "1248 + 2375"),
       suite((250, 300, 350), (1000, 2000, 3000), (90, 85, 80)),
       trou("Je complète avec a ou à.", "Le chat [a] faim.", "Il court [à] la cuisine.",
            "Le chien [a] un gros os.", "Il joue [à] la balle.")),
    JD(1, 3, "le soigneur",
       decompose(3405, 7062, 9830),
       probleme("🐘", "Au zoo, l'éléphant mange 48 kg de foin le matin et 36 kg le soir. "
                     "Combien de kilos mange-t-il dans la journée ?", "kg", "48 + 36"),
       alphabet(["zèbre", "lion", "girafe", "panda", "koala"], ["🦓", "🦁", "🦒", "🐼", "🐨"])),
    JD(1, 4, "l'horloger du zoo",
       heure((7, 30, "🥣"), (10, 15, "🐧"), (3, 45, "🦒")),
       comparer((f"2{M}340", f"2{M}430"), (f"5{M}008", f"5{M}080"), (f"9{M}999", f"10{M}000"),
                (f"6{M}150", f"6{M}105")),
       trou("Je complète avec et ou est.", "Le hibou [est] dans l'arbre.", "Le lapin [et] la tortue jouent.",
            "La tortue [est] très lente.", "Le lapin court [et] saute.")),
    JD(1, 5, "le champion des tables",
       table(6, 3, 7, 1, 9, 5, 10, 2, 8, 4, 6),
       lis(("disque", 1, 4), ("barre", 2, 3), ("disque", 3, 8)),
       phrase("Le dauphin ne dort jamais tout entier. Une moitié de son cerveau se repose, l'autre surveille.",
              "Comment dort le dauphin ?", "à moitié", "sur le sable")),
    # ── Semaine 2 : le sport ──
    JD(2, 1, "le buteur",
       diagramme("Les buts du tournoi : je lis le diagramme.", "buts",
                 [("Léa", 6), ("Sami", 9), ("Noé", 4), ("Inès", 7)],
                 ("val", "Sami"), ("total",), ("ecart", "Sami", "Noé")),
       calc("23 × 10", "45 × 10", "7 × 100", "12 × 100", "80 × 10", "30 × 100",
            consigne="Je multiplie par 10, par 100."),
       trou("Je conjugue au présent.", "Tu [marques] un but. (marquer)", "Nous [jouons] au basket. (jouer)",
            "Vous [êtes] une équipe. (être)", "Ils [ont] des maillots bleus. (avoir)")),
    JD(2, 2, "le coureur",
       droite(0, 10000, 1000, [0, 5000, 10000], (3000, "🏃"), (8000, "🚴"),
              consigne="La course de 10 km : j'écris les mètres de chacun."),
       convertir(("1 m", "cm"), ("3 m", "cm"), ("2 km", "m"), ("1 m 50 cm", "cm"), ("4 cm", "mm"),
                 ("1 km 200 m", "m"), consigne="Je convertis les longueurs."),
       entoure_mots("J'entoure les verbes.", "Le coureur *saute la haie.", "Les filles *nagent dans la piscine.",
                    "Tom *lance le ballon très loin.")),
    JD(2, 3, "l'arbitre",
       angles((90, 10), (60, 0), (90, 205), (130, 25), (45, 100)),
       perimetre(("rectangle", 9, 5), ("triangle", 6, 5, 4), ("carre", 4),
                 consigne="Je calcule le tour de chaque terrain (le périmètre)."),
       phrase("Pendant le match, l'arbitre siffle une faute. Le joueur reçoit un carton jaune.",
              "Quelle couleur a le carton ?", "rouge", "jaune", "vert", bon=1)),
    JD(2, 4, "le marathonien",
       pose("736 − 458", "214 × 3", "128 × 4"),
       probleme("🏃", "Lina court un marathon. Elle court pendant 3 heures et 20 minutes. "
                     "Combien de minutes court-elle en tout ? (1 h = 60 min)", "min", "3 × 60 + 20"),
       trou("Je complète avec son ou sont.", "Le nageur met [son] bonnet.", "Les joueurs [sont] prêts.",
            "Elle range [son] vélo.", "Les ballons [sont] dans le sac.")),
    JD(2, 5, "le capitaine",
       monnaie((500, 200, 50, 20), (1000, 100, 100, 50, 10), (200, 200, 20, 20, 5)),
       partage(("⚽", 20, 4, "équipes", "Chaque équipe a"), ("🍪", 18, 3, "amis", "Chacun a")),
       alphabet(["tennis", "basket", "judo", "football", "rugby"], ["🎾", "🏀", "🥋", "⚽", "🏉"])),
    # ── Semaine 3 : les énigmes ──
    JD(3, 1, "le collectionneur",
       ranger([2450, 2045, 2504, 2405], [7300, 3700, 7030, 3070]),
       colorie(("disque", 3, 4), ("barre", 2, 5), ("disque", 5, 6)),
       entoure_mots("J'entoure les noms.", "Ma *sœur range ses *cartes dans un *album.",
                    "Le petit *chien rapporte la *balle.")),
    JD(3, 2, "le détective",
       probleme("🕵️", "Je suis un nombre. J'ai 4 milliers, 6 centaines, 0 dizaine et 3 unités. "
                      "Qui suis-je ?", "", "4 × 1000 + 6 × 100 + 0 × 10 + 3", calcul=False,
                consigne="Énigme : qui suis-je ?"),
       reperage("La carte du trésor : je lis les cases.", (6, 4),
                [("🔑", "B", 2), ("💎", "E", 4), ("🦜", "D", 1)],
                ("ou", "🔑"), ("ou", "💎"), ("ou", "🦜"), ("place", "❌", "F", 2)),
       phrase("Zoé a perdu sa clé. Elle la retrouve sous le tapis, à côté de la porte.",
              "Où est la clé ?", "sous le tapis", "dans la boîte")),
    JD(3, 3, "le magicien des fractions",
       lis(("barre", 3, 4), ("disque", 2, 6), ("barre", 5, 10)),
       convertir(("2 kg", "g"), ("1 kg 500 g", "g"), ("1 L", "cL"), ("3 L", "dL"), ("2 h", "min"),
                 ("1 h 15 min", "min"), consigne="Je convertis.",
                 rappel="Rappel : 1 kg = 1 000 g ;  1 L = 10 dL = 100 cL ;  1 h = 60 min."),
       trou("Je complète avec on ou ont.", "Les magiciens [ont] des chapeaux.", "Ce soir, [on] va au spectacle.",
            "Ils [ont] un lapin blanc.", "À la fin, [on] applaudit fort.")),
    JD(3, 4, "l'architecte",
       symetrie("....", "..mm", ".mmm", "mmjm", ".mmm", "..mm", "...."),
       unite(("🦒", "Une girafe mesure 5", ["cm", "m", "km"], "m"),
             ("🐜", "Une fourmi mesure 4", ["mm", "m", "km"], "mm"),
             ("🍉", "Une pastèque pèse 3", ["g", "kg", "t"], "kg")),
       trou("Je conjugue au présent.", "Les maçons [posent] les briques. (poser)",
            "L'architecte [dessine] le plan. (dessiner)", "Vous [allez] au chantier. (aller)",
            "Ils [font] une maquette. (faire)")),
    JD(3, 5, "le héros du CM1",
       calc("7 × 8", "9 × 6", "36 ÷ 4", "45 ÷ 5", "65 + ☐ = 100", f"250 + ☐ = 1{M}000",
            consigne="Le grand défi du calcul !"),
       probleme("🧩", "Pour sa collection, Malo a 3 albums de 25 cartes. Il donne 15 cartes à sa sœur. "
                     "Combien de cartes lui reste-t-il ?", "cartes", "3 × 25 − 15"),
       phrase("Le Piton de la Fournaise est un volcan de La Réunion. Sa lave coule parfois jusqu'à la mer.",
              "Où coule la lave ?", "jusqu'à la mer", "dans la neige")),
]
CP.JOURS = JOURS


# ── LES PAGES DE FIERTÉ ───────────────────────────────────────────────────────
def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=VERT, width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "du CE2", W / 2, 720, police("ariblk.ttf", 170), VERT_FONCE)
    for e, x, y, t in [("🦁", 420, 1150, 230), ("⚽", 2050, 1080, 200), ("🧩", 520, 1650, 190),
                       ("🏆", 1980, 1700, 220), ("✏️", 470, 2150, 170), ("🦋", 2030, 2280, 190)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1450
    margo(img, (W - wm.width * hm / wm.height) / 2, 960, hm)
    d.text((MARGE + 60, 2560), "Ce cahier appartient à :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "En route vers le CM1 !  3 semaines · 15 jours", W / 2, 2900, police("ariblk.ttf", 72), BLEU)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


SAIS_FAIRE = {
    1: [("🔢", "Je lis les nombres jusqu'à 10 000."), ("✏️", "Je choisis a ou à, et ou est.")],
    2: [("⚽", "Je lis un diagramme, je mesure."), ("✏️", "Je conjugue au présent.")],
    3: [("🧩", "Je résous des énigmes !"), ("🍕", "Je lis et je colorie les fractions.")],
}


def fin_de_semaine(s):
    N.SAIS_FAIRE = SAIS_FAIRE
    return N.fin_de_semaine(s)


def diplome():
    img = N.diplome()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, 600, W - MARGE, 760], fill=BLANC)
    texte_centre(d, "du cahier de vacances du CE2", W / 2, 620, police("ariblk.ttf", 92), NAVY)
    d.rectangle([MARGE, 2285, W - MARGE, 2428], fill=BLANC)
    texte_centre(d, "Je suis prêt, je suis prête pour le CM1 !", W / 2, 2300, police("ariblk.ttf", 84), VERT_FONCE)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def enregistrer(img, base):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def cahier():
    pages = [enregistrer(couverture(), "00-couverture"),
             enregistrer(numero_de_page(CP.tableau(), 2), "01-tableau")]
    faits = []
    for j in JOURS:
        faits.append((len(pages) + 1, j))
        pages.append(enregistrer(numero_de_page(N.page_jour(j), len(pages) + 1), f"s{j['sem']}-j{j['jour']}"))
        if j["jour"] == 5:
            pages.append(enregistrer(numero_de_page(fin_de_semaine(j["sem"]), len(pages) + 1),
                                     f"s{j['sem']}-medaille"))
    pages.append(enregistrer(numero_de_page(diplome(), len(pages) + 1, cy=H - 250), "99-diplome"))
    pages.append(enregistrer(CP.page_qr_corrige("ce2", len(pages) + 1), "99-qr-corrige"))
    # Le corrigé : un PDF À PART, en ligne (numéroté 1, 2, 3…), qui finit par le Coach.
    corr = [enregistrer(f, f"zz-corrige-{i + 1}") for i, f in enumerate(CP.planches_corrige(faits, 1))]
    corr.append(enregistrer(CP.page_coach("ce2", len(corr) + 1), "zz-coach"))
    corr[0].save(SORTIE / "corrige-ce2.pdf", "PDF", resolution=200, quality=80, save_all=True,
                 append_images=corr[1:])
    nom = SORTIE / "mon-cahier-de-vacances-ce2.pdf"
    pages[0].save(nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(nom, len(pages), "pages ;", SORTIE / "corrige-ce2.pdf", len(corr), "pages")


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    if arg in ("couverture", "tableau", "diplome", "m1", "m2", "m3"):
        f = {"couverture": couverture, "tableau": CP.tableau, "diplome": diplome}.get(arg)
        enregistrer(f() if f else fin_de_semaine(int(arg[1])), "test-" + arg)
    elif arg:
        N.CORRIGE = arg[0] == "c"
        s, jj = arg[1:].split("j")
        img = N.page_jour(next(x for x in JOURS if x["sem"] == int(s) and x["jour"] == int(jj)))
        (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
        img.resize((W // 2, H // 2), Image.LANCZOS).save(SORTIE / "pages" / f"test-{arg}.png")
    else:
        cahier()
