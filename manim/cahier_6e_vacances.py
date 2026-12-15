# « Mon cahier de vacances de 6e » : pour les élèves de 6e en difficulté.
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Le cahier de Noël ULIS : « ils ont adoré ». Frédéric veut la même chose pour
# ses 6e « assez faibles », qui ont aimé LES NOMBRES, LES FRACTIONS, LES
# PROBABILITÉS et LA SYMÉTRIE CENTRALE, et qui « adorent le vélo, les jeux
# vidéo, comme des enfants ».
#
# ⭐ Même gabarit que le Noël (`cahier_noel_ulis.py`), habillé en JEU VIDÉO :
# 3 mondes de 5 niveaux, un « succès » à débloquer par niveau, un boss à la fin
# de chaque monde (la symétrie en PIXEL ART, comme un sprite de jeu).
# ⭐ Le vélo partout où il va de lui-même : la roue = un disque de fractions,
# la piste = la droite graduée, les km = les problèmes.
# ⛔ Élèves fragiles : une idée par activité, des nombres simples, des rappels
# en bas des cartes (« 1/4 de 8 : je partage 8 en 4 »).
# ⛔ La Réunion ≈ 4 % : un seul problème (le volcan à vélo).
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_6e_vacances.py        → le cahier entier
#   python manim/cahier_6e_vacances.py 7      → le niveau 7 seul (PNG, contrôle)
# Sortie : public/cahier-vacances/6e-maths/mon-cahier-de-vacances-6e.pdf

import math
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_noel_ulis as N  # noqa: E402
import cahier_cp_vacances as CP  # noqa: E402,F401  (enregistre l'activité « calculs »)
from cahier_noel_ulis import (  # noqa: E402
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, JAUNE_CLAIR, MARGE, MARGO, MARGO2, NAVY, ORANGE, ROUGE, VERT,
    VERT_FONCE, W, bulle, carte, case, emoji, etoile, margo, medaille, numero_de_page, pied, police,
    texte_centre,
)

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "6e-maths"

N.COULEUR_MATIERE.update({
    "nombres": (BLEU, (232, 241, 253)),
    "fractions": ((234, 88, 12), (255, 241, 226)),
    "probas": ((22, 140, 74), (226, 250, 235)),
    "symetrie": ((124, 58, 237), (243, 237, 255)),
    "probleme": ((2, 132, 199), (224, 244, 254)),
})
COULEURS = {
    "rouge": (220, 38, 38), "bleu": (37, 99, 235), "bleue": (37, 99, 235), "vert": (22, 163, 74),
    "verte": (22, 163, 74), "jaune": (250, 204, 21), "violet": (147, 51, 234), "orange": (249, 115, 22),
}
GRIS = (120, 130, 150)
FRAC = re.compile(r"^(\d+)/(\d+)$")


# ── OUTILS ────────────────────────────────────────────────────────────────────
def fmt(v):
    """3.5 → « 3,5 » ; 1000 → « 1 000 » (espace fine insécable)."""
    if abs(v - round(v)) < 1e-9:
        return f"{int(round(v)):,}".replace(",", "\u00a0")
    return f"{v:.2f}".rstrip("0").replace(".", ",")


def expr(d, x, cy, s, f, dessiner=True):
    """Écrit une expression : « 1/4 de 8 = ☐ ». Les fractions sont écrites EN
    COLONNE (le numérateur sur la barre), « ☐ » est une case à remplir.
    Renvoie la largeur."""
    x0 = x
    gap = f.size * 0.3
    for tok in s.split(" "):
        m = FRAC.match(tok)
        if m:
            ff = police(f.path.split("\\")[-1].split("/")[-1], round(f.size * 0.8))
            w = max(d.textlength(m.group(1), font=ff), d.textlength(m.group(2), font=ff)) + 24
            if dessiner:
                d.text((x + w / 2, cy - 12), m.group(1), font=ff, fill=NAVY, anchor="ms")
                d.line([(x, cy), (x + w, cy)], fill=NAVY, width=max(5, f.size // 14))
                d.text((x + w / 2, cy + 12), m.group(2), font=ff, fill=NAVY, anchor="mt")
        elif tok == "☐":
            w = f.size * 1.55
            if dessiner:
                case(d, x, cy - w / 2, w, w)
        else:
            w = d.textlength(tok, font=f)
            if dessiner:
                d.text((x, cy), tok, font=f, fill=NAVY, anchor="lm")
        x += w + gap
    return x - gap - x0


def case_fraction(d, cx, cy, c=115):
    """Deux cases l'une sur l'autre, une barre entre : la fraction à écrire."""
    case(d, cx - c / 2, cy - c - 18, c, c)
    d.line([(cx - c / 2 - 20, cy), (cx + c / 2 + 20, cy)], fill=NAVY, width=8)
    case(d, cx - c / 2, cy + 18, c, c)


def rappel(d, texte, y, x=MARGE + 90):
    d.text((x, y), texte, font=police("arialbd.ttf", 50), fill=GRIS)


def couper(d, texte, f, largeur):
    out, ligne = [], ""
    for mot in texte.split():
        essai = (ligne + " " + mot).strip()
        if d.textlength(essai, font=f) > largeur and ligne:
            out.append(ligne)
            ligne = mot
        else:
            ligne = essai
    return out + [ligne]


# ── DESSINS : roue, pizza, batterie, sac de billes, roue de loterie ───────────
def disque(d, cx, cy, r, n, k=0, style="roue", couleur=(249, 115, 22)):
    """Un disque partagé en n parts égales, k coloriées. « roue » = un pneu de
    vélo autour ; « pizza » = une croûte."""
    if style == "roue":
        d.ellipse([cx - r - 26, cy - r - 26, cx + r + 26, cy + r + 26], fill=(55, 65, 81))
    elif style == "pizza":
        d.ellipse([cx - r - 22, cy - r - 22, cx + r + 22, cy + r + 22], fill=(234, 179, 8))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=BLANC)
    for i in range(k):
        d.pieslice([cx - r, cy - r, cx + r, cy + r], -90 + 360 * i / n, -90 + 360 * (i + 1) / n, fill=couleur)
    for i in range(n):
        a = math.radians(-90 + 360 * i / n)
        d.line([(cx, cy), (cx + r * math.cos(a), cy + r * math.sin(a))], fill=NAVY, width=7)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=NAVY, width=8)
    if style == "roue":
        d.ellipse([cx - 16, cy - 16, cx + 16, cy + 16], fill=(55, 65, 81))


def barre(d, cx, cy, lw, hh, n, k=0, style="batterie", couleur=(22, 163, 74)):
    """Une barre partagée en n cases, k coloriées. « batterie » = la barre de
    vie d'un jeu (un petit bouton à droite) ; « chocolat » = une tablette."""
    x0, y0 = cx - lw / 2, cy - hh / 2
    fond = (120, 72, 40) if style == "chocolat" else BLANC
    if style == "batterie":
        d.rounded_rectangle([x0 + lw, cy - hh * 0.22, x0 + lw + 26, cy + hh * 0.22], radius=8, fill=NAVY)
    d.rectangle([x0, y0, x0 + lw, y0 + hh], fill=BLANC if style != "chocolat" else (250, 240, 230))
    for i in range(k):
        d.rectangle([x0 + lw * i / n, y0, x0 + lw * (i + 1) / n, y0 + hh],
                    fill=couleur if style != "chocolat" else fond)
    for i in range(1, n):
        x = x0 + lw * i / n
        d.line([(x, y0), (x, y0 + hh)], fill=NAVY, width=7)
    d.rounded_rectangle([x0, y0, x0 + lw, y0 + hh], radius=10, outline=NAVY, width=8)


def dessin_fraction(d, it, cx, cy, taille, largeur=None):
    """taille = la hauteur disponible ; largeur = la place en largeur (pour les barres)."""
    forme, k, n = it[0], it[1], it[2]
    if forme in ("roue", "pizza", "disque"):
        disque(d, cx, cy, taille * 0.42, n, k, style=forme)
    else:
        lw = largeur or taille * 1.4
        barre(d, cx - 13, cy, lw - 26, min(170, taille * 0.5), n, k, style=forme)


def sac(d, cx, cy, billes):
    """Un sac de billes vu ouvert : les billes dedans, rangées par 3."""
    tout = [c for c, nb in billes for _ in range(nb)]
    rangs = math.ceil(len(tout) / 3)
    lw, hh = 470, 170 + 125 * rangs
    y0 = cy - hh / 2
    d.rounded_rectangle([cx - lw / 2, y0 + 60, cx + lw / 2, y0 + hh], radius=90, fill=(222, 184, 135),
                        outline=(120, 72, 40), width=9)
    d.ellipse([cx - lw / 2 + 20, y0 + 20, cx + lw / 2 - 20, y0 + 110], fill=(160, 110, 60),
              outline=(120, 72, 40), width=9)
    for i, c in enumerate(tout):
        r_, col = divmod(i, 3)
        nb_rang = min(3, len(tout) - r_ * 3)
        x = cx + (col - (nb_rang - 1) / 2) * 125
        y = y0 + 190 + r_ * 125
        d.ellipse([x - 52, y - 52, x + 52, y + 52], fill=COULEURS[c], outline=NAVY, width=6)
        d.ellipse([x - 30, y - 34, x - 10, y - 14], fill=(255, 255, 255))


def loterie(d, cx, cy, r, secteurs):
    n = len(secteurs)
    for i, c in enumerate(secteurs):
        d.pieslice([cx - r, cy - r, cx + r, cy + r], -90 + 360 * i / n, -90 + 360 * (i + 1) / n,
                   fill=COULEURS[c], outline=NAVY, width=7)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=NAVY, width=9)
    a = math.radians(-50)
    pointe = (cx + r * 0.78 * math.cos(a), cy + r * 0.78 * math.sin(a))
    d.line([(cx, cy), pointe], fill=NAVY, width=18)
    ang = math.atan2(pointe[1] - cy, pointe[0] - cx)
    d.polygon([pointe, (pointe[0] - 60 * math.cos(ang - 0.45), pointe[1] - 60 * math.sin(ang - 0.45)),
               (pointe[0] - 60 * math.cos(ang + 0.45), pointe[1] - 60 * math.sin(ang + 0.45))], fill=NAVY)
    d.ellipse([cx - 26, cy - 26, cx + 26, cy + 26], fill=NAVY)


# ── LES ACTIVITÉS ─────────────────────────────────────────────────────────────
def act_droite(img, d, y0, a):
    """La piste graduée : des vélos (ou d'autres) posés sur la droite, l'élève
    écrit le nombre de chacun dans la case dessous."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"],
                      a.get("consigne", "J'écris le nombre de chaque dessin."), "📏")
    lo, hi, pas = a["de"], a["a"], a["pas"]
    x0, x1 = MARGE + 140, W - MARGE - 170
    cy = haut + (bas - haut) * 0.45
    X = lambda v: x0 + (v - lo) / (hi - lo) * (x1 - x0)  # noqa: E731
    d.line([(x0 - 40, cy), (x1 + 70, cy)], fill=NAVY, width=9)
    d.polygon([(x1 + 100, cy), (x1 + 60, cy - 24), (x1 + 60, cy + 24)], fill=NAVY)
    cibles = {round(v, 6): e for v, e in a["cibles"]}
    n = round((hi - lo) / pas)
    fl = police("arialbd.ttf", 64)
    for i in range(n + 1):
        v = round(lo + i * pas, 6)
        grand = v in a["etiquettes"] or v in cibles
        hh = 46 if grand else 28
        d.line([(X(v), cy - hh), (X(v), cy + hh)], fill=NAVY, width=8 if grand else 6)
        if v in a["etiquettes"]:
            d.text((X(v), cy + 75), fmt(v), font=fl, fill=NAVY, anchor="mt")
        if v in cibles:
            emoji(img, cibles[v], X(v), cy - 130, 130)
            d.polygon([(X(v), cy - 52), (X(v) - 16, cy - 76), (X(v) + 16, cy - 76)], fill=ROUGE)
            case(d, X(v) - 115, cy + 70, 230, 140, couleur=ROUGE)


def act_comparer(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], "J'écris <, > ou = dans la case.", "🐊")
    paires = a["paires"]
    rangs = math.ceil(len(paires) / 2)
    f = police("ariblk.ttf", 92)
    col = (W - 2 * MARGE) / 2
    ys = N.lignes(haut, bas - 90, rangs)
    for i, (g, dr) in enumerate(paires):
        r, c = divmod(i, 2)
        s = f"{g} ☐ {dr}"
        w = expr(d, 0, 0, s, f, dessiner=False)
        expr(d, MARGE + c * col + (col - w) / 2, ys[r], s, f)
    rappel(d, "Rappel : 3 < 5 se lit « 3 est plus petit que 5 ». La pointe montre le plus petit.", bas - 70)


def act_fraction_colorie(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "fractions", a["num"],
                      a.get("consigne", "Je colorie la fraction demandée."), "🖍️")
    items = a["items"]
    pas = (W - 2 * MARGE) / len(items)
    t = min(pas * 0.8, (bas - haut) * 0.62)
    for i, it in enumerate(items):
        cx = MARGE + pas * (i + 0.5)
        dessin_fraction(d, (it[0], 0, it[2]), cx, haut + t * 0.5 + 10, t, largeur=pas * 0.78)
        expr(d, cx - 40, bas - 115, f"{it[1]}/{it[2]}", police("ariblk.ttf", 110))


def act_fraction_lis(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "fractions", a["num"],
                      "Quelle fraction est coloriée ? Je l'écris.", "🔍")
    items = a["items"]
    pas = (W - 2 * MARGE) / len(items)
    # Le dessin à gauche, la fraction à écrire à sa droite (rien ne se touche).
    t = min(pas * 0.55, (bas - haut) * 0.85)
    for i, it in enumerate(items):
        x0 = MARGE + pas * i
        cyy = (haut + bas) / 2
        dessin_fraction(d, it, x0 + pas * 0.36, cyy, t, largeur=pas * 0.58)
        case_fraction(d, x0 + pas * 0.82, cyy, c=100)


def act_fraction_de(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "fractions", a["num"], "Je calcule la fraction d'un nombre.", "🍕")
    ops = a["ops"]
    rangs = math.ceil(len(ops) / 2)
    f = police("ariblk.ttf", 92)
    col = (W - 2 * MARGE) / 2
    for i, q in enumerate(ops):
        r, c = divmod(i, 2)
        expr(d, MARGE + 90 + c * col, N.lignes(haut, bas - 90, rangs)[r], f"{q} = ☐", f)
    rappel(d, a.get("rappel", "1/4 de 8 : je partage 8 en 4 parts égales, je prends 1 part (8 ÷ 4 = 2)."),
           bas - 70)


def act_proba(img, d, y0, a):
    """Le dessin (sac de billes, roue de loterie ou dé) à gauche ; à droite les
    questions : « impossible, possible ou certain ? » ou « ☐ chances sur ☐ »."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "probas", a["num"], a["consigne"], "🎲")
    gx = MARGE + 340
    gy = (haut + bas) / 2
    if a["dessin"] == "sac":
        sac(d, gx, gy, a["billes"])
    elif a["dessin"] == "loterie":
        loterie(d, gx, gy - 20, 240, a["secteurs"])
    else:
        emoji(img, "🎲", gx, gy - 60, 300)
        texte_centre(d, "1, 2, 3, 4, 5, 6", gx, gy + 140, police("arialbd.ttf", 56), NAVY)
    # Les questions se partagent toute la hauteur de la carte.
    x = MARGE + 720
    poids = [2 if q[0] == "choix" else 1.3 for q in a["questions"]]
    unite = (bas - haut - 20) / sum(poids)
    y = haut + 10
    fq = police("comicbd.ttf", 74)
    for q, p in zip(a["questions"], poids):
        h = unite * p
        if q[0] == "choix":
            d.text((x, y + h / 2 - 105), q[1], font=fq, fill=NAVY)
            xx = x + 40
            for mot in ("impossible", "possible", "certain"):
                d.text((xx, y + h / 2 + 5), mot, font=fq, fill=(22, 120, 60))
                xx += d.textlength(mot, font=fq) + 100
        else:
            expr(d, x, y + h / 2, f"{q[1]} : ☐ chance(s) sur ☐", fq)
        y += h


def act_symetrie(img, d, y0, a):
    """Le boss : un sprite en pixels, le point O au centre ; l'élève colorie la
    case jumelle de chaque case (O est au milieu des deux)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "symetrie", a["num"],
                      "Je colorie le symétrique par rapport au point O.", "👾")
    sprite = a["sprite"]
    R, C2 = len(sprite), len(sprite[0])
    C = 2 * C2
    c = min(118, (bas - haut - 30) / R)
    gx, gy = MARGE + 80, haut + (bas - haut - R * c) / 2
    d.rectangle([gx, gy, gx + C * c, gy + R * c], fill=BLANC)
    for r, ligne in enumerate(sprite):
        for k, ch in enumerate(ligne):
            if ch != ".":
                col = {"r": "rouge", "b": "bleu", "v": "vert", "j": "jaune", "m": "violet", "o": "orange"}
                fill = COULEURS[col[ch]] if ch in col else NAVY
                d.rectangle([gx + k * c, gy + r * c, gx + (k + 1) * c, gy + (r + 1) * c], fill=fill)
    if a.get("exemple"):
        r, k = a["exemple"]
        ch = sprite[r][k]
        col = {"r": "rouge", "b": "bleu", "v": "vert", "j": "jaune", "m": "violet", "o": "orange"}
        r2, k2 = R - 1 - r, C - 1 - k
        d.rectangle([gx + k2 * c, gy + r2 * c, gx + (k2 + 1) * c, gy + (r2 + 1) * c], fill=COULEURS[col[ch]])
        N.pointilles(d, [(gx + (k + 0.5) * c, gy + (r + 0.5) * c), (gx + (k2 + 0.5) * c, gy + (r2 + 0.5) * c)],
                     ROUGE, 7, tiret=22, trou=16)
    for i in range(C + 1):
        d.line([(gx + i * c, gy), (gx + i * c, gy + R * c)], fill=GRIS_LIGNE, width=4)
    for j in range(R + 1):
        d.line([(gx, gy + j * c), (gx + C * c, gy + j * c)], fill=GRIS_LIGNE, width=4)
    d.rectangle([gx, gy, gx + C * c, gy + R * c], outline=NAVY, width=7)
    ox, oy = gx + C2 * c, gy + R / 2 * c
    d.ellipse([ox - 22, oy - 22, ox + 22, oy + 22], fill=ROUGE)
    d.text((ox + 26, oy + 8), "O", font=police("ariblk.ttf", 70), fill=ROUGE)
    # À droite de la grille : l'astuce.
    xa = gx + C * c + 60
    fa = police("arialbd.ttf", 60)
    ya = haut + 40
    emoji(img, "💡", xa + 50, ya + 40, 90)
    ya += 120
    texte = a.get("astuce", "Chaque case a sa jumelle de l'autre côté de O. O est au milieu des deux. "
                             "Même couleur !")
    for l in couper(d, texte, fa, W - MARGE - 40 - xa):
        d.text((xa, ya), l, font=fa, fill=NAVY)
        ya += 76
    if a.get("exemple"):
        ya += 30
        for l in couper(d, "Les pointillés rouges : un exemple déjà fait.", fa, W - MARGE - 40 - xa):
            d.text((xa, ya), l, font=fa, fill=ROUGE)
            ya += 76


def act_probleme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "probleme", a["num"], "Je lis, je calcule, je réponds.", a["picto"])
    ft = police("comicbd.ttf", 76)
    x0 = MARGE + 90
    morceaux = couper(d, a["texte"], ft, W - 2 * MARGE - 180)
    total = 100 * len(morceaux) + 60 + 150
    y = haut + max(10, (bas - haut - total) / 2)
    for l in morceaux:
        d.text((x0, y), l, font=ft, fill=NAVY)
        y += 100
    y += 60
    expr(d, x0, y + 70, f"Réponse : ☐ {a['unite']}", police("ariblk.ttf", 84))


N.ACTIVITES.update({
    "droite": (act_droite, lambda a: 580),
    "comparer": (act_comparer, lambda a: 290 + 180 * math.ceil(len(a["paires"]) / 2)),
    "fraction_colorie": (act_fraction_colorie, lambda a: 680),
    "fraction_lis": (act_fraction_lis, lambda a: 720),
    "fraction_de": (act_fraction_de, lambda a: 290 + 180 * math.ceil(len(a["ops"]) / 2)),
    "proba": (act_proba, lambda a: 230 + max(620, sum(250 if q[0] == "choix" else 160 for q in a["questions"]))),
    "symetrie": (act_symetrie, lambda a: 260 + 118 * len(a["sprite"])),
    "probleme": (act_probleme, lambda a: 520 + 100 * math.ceil(len(a["texte"]) / 44)),
})


def droite(de, a, pas, etiquettes, *cibles, consigne=None):
    x = {"type": "droite", "de": de, "a": a, "pas": pas, "etiquettes": [round(v, 6) for v in etiquettes],
         "cibles": list(cibles)}
    if consigne:
        x["consigne"] = consigne
    return x


def calculs(*ops): return {"type": "calculs", "ops": list(ops)}
def comparer(*p): return {"type": "comparer", "paires": list(p)}
def colorie(*it, consigne=None): return {"type": "fraction_colorie", "items": list(it), **({"consigne": consigne} if consigne else {})}
def lis(*it): return {"type": "fraction_lis", "items": list(it)}
def fraction_de(*ops, rappel=None): return {"type": "fraction_de", "ops": list(ops), **({"rappel": rappel} if rappel else {})}
def proba(dessin, consigne, *questions, **kw): return {"type": "proba", "dessin": dessin, "consigne": consigne, "questions": list(questions), **kw}
def symetrie(*sprite, exemple=None): return {"type": "symetrie", "sprite": list(sprite), "exemple": exemple}
def probleme(picto, texte, unite): return {"type": "probleme", "picto": picto, "texte": texte, "unite": unite}


# ── LES 15 NIVEAUX ────────────────────────────────────────────────────────────
MONDES = {1: ("La piste à vélo", "🚲"), 2: ("Le monde des jeux", "🎮"), 3: ("Le grand tour", "🏆")}


def NIV(monde, niveau, succes, *acts):
    return {"sem": monde, "jour": niveau, "succes": succes, "activites": list(acts)}


SAC = "Je tire une bille sans regarder."
JOURS = [
    # ── Monde 1 : la piste à vélo ──
    NIV(1, 1, "le cycliste",
        droite(0, 100, 10, [0, 50, 100], (30, "🚲"), (80, "🛴"),
               consigne="La course : j'écris le nombre de chaque vélo."),
        calculs("45 + 10", "63 + 20", "12 × 10", "7 × 10"),
        colorie(("roue", 1, 2), ("roue", 1, 4), ("roue", 3, 4), consigne="Je colorie la fraction de chaque roue.")),
    NIV(1, 2, "le pixel artiste",
        symetrie("......", "......", ".rr.rr", ".rrrrr", "..rrr.", "...r..", "......", "......",
                 exemple=(3, 1)),
        comparer(("12", "21"), ("305", "350"), ("99", "100"), ("1\u00a0000", "999"))),
    NIV(1, 3, "le chanceux",
        proba("sac", SAC, ("choix", "Elle est rouge :"), ("choix", "Elle est verte :"), ("chance", "Bleue"),
              billes=[("rouge", 3), ("bleue", 1)]),
        lis(("disque", 1, 3), ("batterie", 3, 5), ("disque", 2, 4)),
        calculs("25 + 25", "50 + 50", "100 − 40", "9 × 2")),
    NIV(1, 4, "le compteur de km",
        probleme("🚲", "Léa roule 12 km le matin et 9 km l'après-midi. Combien de km a-t-elle faits en tout ?", "km"),
        droite(0, 10, 1, [0, 5, 10], (2, "🚲"), (7, "🏁"), consigne="La piste : j'écris le nombre de chaque dessin."),
        fraction_de("1/2 de 10", "1/2 de 20", "1/4 de 8", "1/3 de 9")),
    NIV(1, 5, "le boss n° 1",
        symetrie("......", "..j...", ".jjj..", "jjjjj.", ".jjj..", "..j...", "......", "......"),
        proba("loterie", "Je fais tourner la roue de la fête.", ("choix", "La flèche s'arrête sur le jaune :"),
              ("choix", "Elle s'arrête sur le bleu :"), ("chance", "Vert"),
              secteurs=["vert", "jaune", "vert", "rouge"])),
    # ── Monde 2 : le monde des jeux ──
    NIV(2, 1, "le gamer",
        comparer(("2,5", "2,7"), ("4,1", "4,10"), ("10", "9,9"), ("3,05", "3,5")),
        colorie(("batterie", 2, 5), ("batterie", 3, 4), ("batterie", 5, 8),
                consigne="Je colorie la batterie de chaque manette."),
        probleme("🎮", "Au jeu, Sami a 250 points. Il gagne encore 100 points. Combien de points a-t-il ?",
                 "points")),
    NIV(2, 2, "le chasseur de fantômes",
        symetrie("......", ".mmmm.", "mmmmmm", "mbmmbm", "mmmmmm", "mmmmmm", "m.mm.m", "......"),
        calculs("250 + 100", "100 − 35", "9 × 5", "50 ÷ 2")),
    NIV(2, 3, "le lanceur de dés",
        proba("de", "Je lance un dé.", ("choix", "Je fais 3 :"), ("choix", "Je fais 7 :"),
              ("choix", "Je fais un nombre de 1 à 6 :"), ("chance", "Faire 6")),
        droite(0, 1, 0.1, [0, 0.5, 1], (0.2, "🍄"), (0.7, "⭐"), consigne="Le niveau : où sont les bonus ?"),
        lis(("batterie", 4, 6), ("disque", 5, 8), ("chocolat", 2, 3))),
    NIV(2, 4, "le stratège",
        probleme("🕹️", "Le jeu a 3 mondes. Chaque monde a 10 niveaux. Combien de niveaux en tout ?", "niveaux"),
        fraction_de("1/2 de 50", "1/4 de 100", "1/10 de 30", "3/4 de 8",
                    rappel="3/4 de 8 : je partage 8 en 4 (ça fait 2), je prends 3 parts : 3 × 2 = 6."),
        comparer(("45", "54"), ("0,5", "0,50"), ("1\u00a0200", "1\u00a0020"), ("7,9", "8"))),
    NIV(2, 5, "le boss n° 2",
        symetrie("..b...", "..b...", ".bbb..", ".bob..", "bbbbb.", "b.o.b.", "......", "......"),
        proba("sac", SAC, ("choix", "Elle est verte :"), ("choix", "Elle est rouge :"), ("chance", "Verte"),
              billes=[("verte", 4)])),
    # ── Monde 3 : le grand tour ──
    NIV(3, 1, "le voyageur",
        droite(0, 1000, 100, [0, 500, 1000], (300, "🚲"), (800, "🏠"), consigne="La route : j'écris chaque nombre."),
        colorie(("pizza", 2, 3), ("pizza", 5, 6), ("pizza", 1, 2), consigne="Je colorie la part de chaque pizza."),
        probleme("🍕", "Une pizza est coupée en 8 parts. Tom en mange 3. Combien de parts reste-t-il ?", "parts")),
    NIV(3, 2, "le jardinier",
        symetrie("......", "..v...", ".vvv..", "vvvvv.", ".vvv..", "..o...", "..o...", "......"),
        probleme("🛞", "Un vélo a 2 roues. Au club, il y a 6 vélos. Combien de roues en tout ?", "roues")),
    NIV(3, 3, "le maître des chances",
        proba("loterie", "Je fais tourner la roue du jeu.", ("chance", "Bleu"), ("chance", "Rouge"),
              ("choix", "Elle s'arrête sur le violet :"),
              secteurs=["bleu", "rouge", "bleu", "jaune", "bleu", "rouge", "bleu", "vert"]),
        comparer(("3/8", "5/8"), ("4/5", "2/5"), ("1/2", "2/4"), ("7/10", "9/10")),
        lis(("disque", 3, 4), ("batterie", 7, 10), ("disque", 2, 6))),
    NIV(3, 4, "le grimpeur",
        probleme("🌋", "À La Réunion, Noa monte au volcan à vélo : la route fait 20 km. Il a fait la moitié. "
                      "Combien de km a-t-il faits ?", "km"),
        fraction_de("1/2 de 100", "1/5 de 10", "2/3 de 9", "1/4 de 40",
                    rappel="2/3 de 9 : je partage 9 en 3 (ça fait 3), je prends 2 parts : 2 × 3 = 6."),
        calculs("1,5 + 1,5", "2,5 + 0,5", "10 × 3", "60 ÷ 3")),
    NIV(3, 5, "le boss final",
        symetrie("......", "......", "j.j.j.", "jjjjj.", "jrjbj.", "jjjjj.", "......", "......"),
        proba("sac", SAC, ("chance", "Rouge"), ("chance", "Jaune"), ("choix", "Rouge, bleue ou jaune :"),
              billes=[("rouge", 2), ("bleue", 2), ("jaune", 1)])),
]


# ── LA PAGE D'UN NIVEAU ───────────────────────────────────────────────────────
def en_tete(img, d, jour):
    niveau = (jour["sem"] - 1) * 5 + jour["jour"]
    t = f"Monde {jour['sem']}  ·  Niveau {niveau}"
    f = police("ariblk.ttf", 70)
    larg = d.textlength(t, font=f) + 110
    d.rounded_rectangle([MARGE, 130, MARGE + larg, 270], radius=70, fill=ORANGE)
    d.text((MARGE + 55, 150), t, font=f, fill=BLANC)
    emoji(img, MONDES[jour["sem"]][1], MARGE + larg + 90, 200, 120)
    wm = margo(img, W - MARGE - 330, 90, 470)
    bulle(d, MARGE, 330, W - MARGE - wm + 40, 510, f"Succès à débloquer : {jour['succes']} !", taille=76)
    return 600


def bas_de_page(img, d):
    yb = H - 420
    d.rounded_rectangle([MARGE, yb, W - MARGE, yb + 250], radius=50, fill=JAUNE_CLAIR, outline=JAUNE_BORD, width=7)
    d.rounded_rectangle([MARGE + 60, yb + 45, MARGE + 220, yb + 205], radius=26, outline=VERT_FONCE,
                        width=10, fill=BLANC)
    d.text((MARGE + 270, yb + 70), "Niveau réussi !", font=police("ariblk.ttf", 92), fill=VERT_FONCE)
    for k in range(3):
        etoile(d, W - MARGE - 470 + k * 175, yb + 125, 72, largeur=9)
    pied(d, "Je colorie mes étoiles !")


def page_niveau(jour):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    y = en_tete(img, d, jour) + 40
    y_fin, ecart = H - 470, 45
    acts = jour["activites"]
    voulu = [N.ACTIVITES[a["type"]][1](a) for a in acts]
    k = (y_fin - y - ecart * (len(acts) - 1)) / sum(voulu)
    assert k >= 0.88, f"Niveau {jour['sem']}-{jour['jour']} : trop chargé ({k:.2f})"
    k = min(k, 1.25)
    for i, a in enumerate(acts):
        a["num"] = i + 1
        a["h"] = voulu[i] * k
        N.ACTIVITES[a["type"]][0](img, d, y, a)
        y += a["h"] + ecart
    bas_de_page(img, d)
    return img


# ── LES PAGES DE FIERTÉ ───────────────────────────────────────────────────────
def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=(124, 58, 237), width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "de 6e", W / 2, 720, police("ariblk.ttf", 170), (124, 58, 237))
    for e, x, y, t in [("🚲", 430, 1150, 240), ("🎮", 2050, 1080, 220), ("🎲", 500, 1660, 190),
                       ("🍕", 1990, 1700, 200), ("👾", 450, 2170, 190), ("🏆", 2030, 2280, 200)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1450
    margo(img, (W - wm.width * hm / wm.height) / 2, 960, hm)
    d.text((MARGE + 60, 2560), "Joueur ou joueuse :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "3 mondes · 15 niveaux · 3 boss", W / 2, 2900, police("ariblk.ttf", 80), BLEU)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


def regles():
    """Page 2 : la carte des niveaux (une étoile par niveau) et la règle du jeu."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.text((MARGE, 160), "Ma carte des niveaux", font=police("ariblk.ttf", 120), fill=NAVY)
    bulle(d, MARGE, 380, W - MARGE - 380, 580, "Niveau fini : je colorie son étoile !", taille=72)
    margo(img, W - MARGE - 300, 330, 400, fichier=MARGO2)
    y0, hl = 760, 760
    for s in range(3):
        y = y0 + s * hl
        nom, e = MONDES[s + 1]
        d.rounded_rectangle([MARGE, y, W - MARGE, y + hl - 50], radius=40, fill=(248, 250, 252),
                            outline=GRIS_LIGNE, width=5)
        emoji(img, e, MARGE + 90, y + 80, 90)
        d.text((MARGE + 160, y + 40), f"Monde {s + 1} : {nom}", font=police("ariblk.ttf", 62), fill=ORANGE)
        for j in range(5):
            jour = JOURS[s * 5 + j]
            cx = MARGE + 230 + j * 330
            etoile(d, cx, y + 330, 100, largeur=9)
            texte_centre(d, f"Niveau {s * 5 + j + 1}", cx, y + 450, police("arialbd.ttf", 44), NAVY)
            fb = police("arialbd.ttf", 34)
            for k, l in enumerate(couper(d, jour["succes"], fb, 300)):
                texte_centre(d, l, cx, y + 510 + k * 42, fb, GRIS)
        emoji(img, "🏅", W - MARGE - 170, y + 330, 170)
    pied(d, "Une médaille à la fin de chaque monde")
    return img


SAIS_FAIRE = {
    1: [("🚲", "Je place les nombres sur une droite."), ("🍕", "Je colorie et je lis une fraction."),
        ("👾", "Je fais le symétrique d'un dessin.")],
    2: [("🔢", "Je compare les nombres à virgule."), ("🎲", "Impossible, possible ou certain ?"),
        ("🔋", "Je calcule 3/4 de 8.")],
    3: [("🎯", "Je compte mes chances."), ("🍕", "Je compare des fractions."), ("🏆", "J'ai battu le boss final !")],
}


def fin_de_monde(s):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    texte_centre(d, "Bravo !", W / 2, 180, police("ariblk.ttf", 220), ORANGE)
    texte_centre(d, f"Monde {s} terminé !", W / 2, 470, police("ariblk.ttf", 130), NAVY)
    medaille(d, W / 2 - 250, 1380, 380, f"Monde {s}")
    margo(img, W - MARGE - 560, 860, 960, fichier=MARGO2)
    texte_centre(d, "Je colorie ma médaille !", W / 2, 1840, police("ariblk.ttf", 90), VERT_FONCE)
    d.text((MARGE, 2030), "Ce que je sais faire :", font=police("ariblk.ttf", 90), fill=NAVY)
    for k, (e, t) in enumerate(SAIS_FAIRE[s]):
        y = 2200 + k * 270
        d.rounded_rectangle([MARGE, y, W - MARGE, y + 220], radius=50, fill=(236, 252, 243), outline=VERT, width=7)
        emoji(img, e, MARGE + 140, y + 110, 130)
        f = police("ariblk.ttf", 80)
        while d.textlength(t, font=f) > W - 2 * MARGE - 270 - 260:
            f = police("ariblk.ttf", f.size - 4)
        d.text((MARGE + 270, y + 110 - f.size * 0.6), t, font=f, fill=VERT_FONCE)
        d.rounded_rectangle([W - MARGE - 200, y + 40, W - MARGE - 60, y + 180], radius=24,
                            outline=VERT_FONCE, width=10, fill=BLANC)
    pied(d, "Je montre ma page à quelqu'un que j'aime !")
    return img


def diplome():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rectangle([90, 90, W - 90, H - 90], outline=JAUNE_BORD, width=30)
    d.rectangle([150, 150, W - 150, H - 150], outline=ORANGE, width=8)
    for x, y in [(330, 330), (W - 330, 330), (330, H - 330), (W - 330, H - 330)]:
        etoile(d, x, y, 90, largeur=10)
    texte_centre(d, "DIPLÔME", W / 2, 300, police("ariblk.ttf", 250), ORANGE)
    texte_centre(d, "Jeu terminé : 15 niveaux sur 15 !", W / 2, 620, police("ariblk.ttf", 88), NAVY)
    medaille(d, W / 2, 1360, 300, "Bravo !")
    texte_centre(d, "Ce diplôme est donné à :", W / 2, 1780, police("ariblk.ttf", 90), NAVY)
    d.line([(MARGE + 200, 2050), (W - MARGE - 200, 2050)], fill=NAVY, width=8)
    texte_centre(d, "J'ai fini mon cahier de 6e.", W / 2, 2160, police("ariblk.ttf", 96), VERT_FONCE)
    texte_centre(d, "Nombres, fractions, chances, symétrie :", W / 2, 2300, police("ariblk.ttf", 80), VERT_FONCE)
    texte_centre(d, "je suis fier, je suis fière de moi !", W / 2, 2420, police("ariblk.ttf", 86), ORANGE)
    margo(img, MARGE + 230, 2580, 640, fichier=MARGO2)
    d.text((W / 2 - 100, 2700), "Signature du prof :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 - 100, 2920), (W - MARGE - 120, 2920)], fill=NAVY, width=5)
    d.text((W / 2 - 100, 3020), "Date :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 + 120, 3080), (W - MARGE - 120, 3080)], fill=NAVY, width=5)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def enregistrer(img, base):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def cahier():
    pages = [enregistrer(couverture(), "00-couverture"), enregistrer(numero_de_page(regles(), 2), "01-carte")]
    for j in JOURS:
        n = (j["sem"] - 1) * 5 + j["jour"]
        pages.append(enregistrer(numero_de_page(page_niveau(j), len(pages) + 1), f"niveau-{n:02d}"))
        if j["jour"] == 5:
            pages.append(enregistrer(numero_de_page(fin_de_monde(j["sem"]), len(pages) + 1), f"monde-{j['sem']}"))
    pages.append(enregistrer(numero_de_page(diplome(), len(pages) + 1, cy=H - 250), "99-diplome"))
    nom = SORTIE / "mon-cahier-de-vacances-6e.pdf"
    pages[0].save(nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(nom, len(pages), "pages")


if __name__ == "__main__":
    if len(sys.argv) > 1:
        n = int(sys.argv[1])
        enregistrer(page_niveau(JOURS[n - 1]), f"niveau-{n:02d}")
    else:
        cahier()
