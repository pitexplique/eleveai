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
# en bas des cartes (« 1/4 de 12 : je partage 12 en 4 ») ; ⛔ jamais avec les
# nombres de l'exercice (17/12 : le rappel donnait la réponse).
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
# ⭐ 15/12, « où voit-il le corrigé ? » : CORRIGE = True → chaque activité écrit
# ses réponses EN ROUGE sur la page même ; les pages corrigées vont, réduites
# 4 par feuille, à la fin du cahier (et dans corrige-6e.pdf pour le prof).
# Les réponses sont CALCULÉES depuis les données (jamais recopiées à la main),
# sauf les problèmes et les probabilités, écrites à côté de leur énoncé.
CORRIGE = False
ROUGE_CORR = (220, 20, 60)


def ecrit_rouge(d, cx, cy, t, w, h=None):
    """La réponse en rouge, centrée dans une case de largeur w."""
    h = h or w
    taille = round(min(h * 0.62, 110))
    f = police("ariblk.ttf", taille)
    while d.textlength(str(t), font=f) > w * 0.9 and taille > 20:
        taille -= 3
        f = police("ariblk.ttf", taille)
    d.text((cx, cy), str(t), font=f, fill=ROUGE_CORR, anchor="mm")


def valeur(t):
    m = FRAC.match(t)
    if m:
        return int(m.group(1)) / int(m.group(2))
    return float(t.replace("\u00a0", "").replace(",", "."))


def calcule(q):
    """« 1/4 de 8 » → 2 ; « 12 × 10 » → 120 ; « 2,5 + 0,5 » → 3."""
    m = re.match(r"^(\d+)/(\d+) de (\d+)$", q)
    if m:
        return fmt(int(m.group(3)) * int(m.group(1)) / int(m.group(2)))
    e = q.replace("×", "*").replace("÷", "/").replace("−", "-").replace(",", ".")
    return fmt(eval(e))  # noqa: S307 (nos propres données)


def fmt(v):
    """3.5 → « 3,5 » ; 1000 → « 1 000 » (espace fine insécable)."""
    if abs(v - round(v)) < 1e-9:
        return f"{int(round(v)):,}".replace(",", "\u00a0")
    return f"{v:.2f}".rstrip("0").replace(".", ",")


def expr(d, x, cy, s, f, dessiner=True, rep=None):
    """Écrit une expression : « 1/4 de 8 = ☐ ». Les fractions sont écrites EN
    COLONNE (le numérateur sur la barre), « ☐ » est une case à remplir.
    Renvoie la largeur."""
    x0 = x
    gap = f.size * 0.3
    reps = list(rep or [])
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
                if CORRIGE and reps:
                    ecrit_rouge(d, x + w / 2, cy, reps.pop(0), w)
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
    # La flèche tombe au MILIEU d'un secteur (jamais sur la limite de deux couleurs).
    a = math.radians(min((-90 + 360 / n * (k + 0.5) for k in range(n)), key=lambda v: abs(v + 50)))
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
    serre = bas - haut < 440  # carte basse : tout se resserre, rien ne touche le titre ni le bord
    cy = haut + (185 if serre else (bas - haut) * 0.45)
    hc = 120 if serre else 140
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
            emoji(img, cibles[v], X(v), cy - (122 if serre else 130), 110 if serre else 130)
            d.polygon([(X(v), cy - 52), (X(v) - 16, cy - 76), (X(v) + 16, cy - 76)], fill=ROUGE)
            case(d, X(v) - 115, cy + 65, 230, hc, couleur=ROUGE)
            if CORRIGE:
                ecrit_rouge(d, X(v), cy + 65 + hc / 2, fmt(v), 230, hc)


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
        vg, vd = valeur(g), valeur(dr)
        signe = "<" if vg < vd - 1e-9 else (">" if vg > vd + 1e-9 else "=")
        expr(d, MARGE + c * col + (col - w) / 2, ys[r], s, f, rep=[signe])
    rappel(d, "Rappel : 3 < 5 se lit « 3 est plus petit que 5 ». La pointe montre le plus petit.", bas - 70)


def act_fraction_colorie(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "fractions", a["num"],
                      a.get("consigne", "Je colorie la fraction demandée."), "🖍️")
    items = a["items"]
    pas = (W - 2 * MARGE) / len(items)
    t = min(pas * 0.8, (bas - haut) * 0.62)
    for i, it in enumerate(items):
        cx = MARGE + pas * (i + 0.5)
        dessin_fraction(d, (it[0], it[1] if CORRIGE else 0, it[2]), cx, haut + t * 0.5 + 10, t,
                        largeur=pas * 0.78)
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
        if CORRIGE:
            ecrit_rouge(d, x0 + pas * 0.82, cyy - 68, it[1], 100)
            ecrit_rouge(d, x0 + pas * 0.82, cyy + 68, it[2], 100)


def act_fraction_de(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "fractions", a["num"], "Je calcule la fraction d'un nombre.", "🍕")
    ops = a["ops"]
    rangs = math.ceil(len(ops) / 2)
    f = police("ariblk.ttf", 92)
    col = (W - 2 * MARGE) / 2
    for i, q in enumerate(ops):
        r, c = divmod(i, 2)
        expr(d, MARGE + 90 + c * col, N.lignes(haut, bas - 90, rangs)[r], f"{q} = ☐", f, rep=[calcule(q)])
    rappel(d, a.get("rappel", "1/4 de 12 : je partage 12 en 4 parts égales, je prends 1 part (12 ÷ 4 = 3)."),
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
                lm = d.textlength(mot, font=fq)
                if CORRIGE and mot == q[2]:
                    d.ellipse([xx - 30, y + h / 2 + 2, xx + lm + 30, y + h / 2 + 122], outline=ROUGE_CORR, width=9)
                xx += lm + 100
        else:
            expr(d, x, y + h / 2, f"{q[1]} : ☐ chance(s) sur ☐", fq, rep=list(q[2]))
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
    if CORRIGE:
        col = {"r": "rouge", "b": "bleu", "v": "vert", "j": "jaune", "m": "violet", "o": "orange"}
        for r, ligne in enumerate(sprite):
            for k, ch in enumerate(ligne):
                if ch != ".":
                    r2, k2 = R - 1 - r, C - 1 - k
                    d.rectangle([gx + k2 * c, gy + r2 * c, gx + (k2 + 1) * c, gy + (r2 + 1) * c],
                                fill=COULEURS[col[ch]] if ch in col else NAVY)
    if a.get("exemple"):
        r, k = a["exemple"]
        ch = sprite[r][k]
        col = {"r": "rouge", "b": "bleu", "v": "vert", "j": "jaune", "m": "violet", "o": "orange"}
        r2, k2 = R - 1 - r, C - 1 - k
        d.rectangle([gx + k2 * c, gy + r2 * c, gx + (k2 + 1) * c, gy + (r2 + 1) * c], fill=COULEURS[col[ch]])
        bouts = [(gx + (k + 0.5) * c, gy + (r + 0.5) * c), (gx + (k2 + 0.5) * c, gy + (r2 + 0.5) * c)]
        if ch == "r":  # rouge sur rouge : un liseré blanc sous les pointillés
            d.line(bouts, fill=BLANC, width=19)
        N.pointilles(d, bouts, ROUGE, 7, tiret=22, trou=16)
    for i in range(C + 1):
        d.line([(gx + i * c, gy), (gx + i * c, gy + R * c)], fill=GRIS_LIGNE, width=4)
    for j in range(R + 1):
        d.line([(gx, gy + j * c), (gx + C * c, gy + j * c)], fill=GRIS_LIGNE, width=4)
    d.rectangle([gx, gy, gx + C * c, gy + R * c], outline=NAVY, width=7)
    ox, oy = gx + C2 * c, gy + R / 2 * c
    d.ellipse([ox - 29, oy - 29, ox + 29, oy + 29], fill=BLANC)
    d.ellipse([ox - 22, oy - 22, ox + 22, oy + 22], fill=ROUGE)
    d.text((ox + 26, oy + 8), "O", font=police("ariblk.ttf", 70), fill=ROUGE, stroke_width=8, stroke_fill=BLANC)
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
    expr(d, x0, y + 70, f"Réponse : ☐ {a['unite']}", police("ariblk.ttf", 84), rep=[a["rep"]])


def act_calculs(img, d, y0, a):
    CP.act_calculs(img, d, y0, a)
    if not CORRIGE:
        return
    # Même géométrie que CP.act_calculs, pour retrouver les cases.
    haut, bas = y0 + 190, y0 + a["h"] - 25
    ops = a["ops"]
    rangs = math.ceil(len(ops) / 2)
    fc = police("ariblk.ttf", 96 if max(len(q) for q in ops) <= 8 else 80)
    col = (W - 2 * MARGE) / 2
    for i, q in enumerate(ops):
        r, c_ = divmod(i, 2)
        cy = N.lignes(haut, bas, rangs)[r]
        x = MARGE + 90 + c_ * col + d.textlength(f"{q} =", font=fc) + 40
        ecrit_rouge(d, x + 80, cy, calcule(q), 160)


N.ACTIVITES.update({
    "calculs": (act_calculs, lambda a: 200 + 210 * math.ceil(len(a["ops"]) / 2)),
    "droite": (act_droite, lambda a: a.get("hauteur", 580)),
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
def probleme(picto, texte, unite, rep): return {"type": "probleme", "picto": picto, "texte": texte, "unite": unite, "rep": rep}


# ── LES 15 NIVEAUX ────────────────────────────────────────────────────────────
MONDES = {1: ("La piste à vélo", "🚲"), 2: ("Le monde des jeux", "🎮"), 3: ("Le grand tour", "🏆")}


def NIV(monde, niveau, succes, *acts):
    return {"sem": monde, "jour": niveau, "succes": succes, "activites": list(acts)}


SAC = "Je tire une bille sans regarder."
JOURS = [
    # ── Monde 1 : la piste à vélo ──
    NIV(1, 1, "le cycliste",
        droite(0, 100, 10, [0, 50, 100], (30, "🚲"), (80, "🛴"),
               consigne="La course : j'écris le nombre de chaque dessin."),
        calculs("45 + 10", "63 + 20", "12 × 10", "7 × 10"),
        colorie(("roue", 1, 2), ("roue", 1, 4), ("roue", 3, 4), consigne="Je colorie la fraction de chaque roue.")),
    NIV(1, 2, "le pixel artiste",
        symetrie("......", "......", ".rr.rr", ".rrrrr", "..rrr.", "...r..", "......", "......",
                 exemple=(3, 1)),
        comparer(("12", "21"), ("305", "350"), ("99", "100"), ("1\u00a0000", "999"))),
    NIV(1, 3, "le chanceux",
        proba("sac", SAC, ("choix", "Elle est rouge :", "possible"), ("choix", "Elle est verte :", "impossible"), ("chance", "Bleue", (1, 4)),
              billes=[("rouge", 3), ("bleue", 1)]),
        lis(("disque", 1, 3), ("batterie", 3, 5), ("disque", 2, 4)),
        calculs("25 + 25", "50 + 50", "100 − 40", "9 × 2")),
    NIV(1, 4, "le compteur de km",
        probleme("🚲", "Léa roule 12 km le matin et 9 km l'après-midi. Combien de km a-t-elle faits en tout ?", "km", 21),
        droite(0, 10, 1, [0, 5, 10], (2, "🚲"), (7, "🏁"), consigne="La piste : j'écris le nombre de chaque dessin."),
        fraction_de("1/2 de 10", "1/2 de 20", "1/4 de 8", "1/3 de 9")),
    NIV(1, 5, "le boss n° 1",
        symetrie("......", "..j...", ".jjj..", "jjjjj.", ".jjj..", "..j...", "......", "......"),
        proba("loterie", "Je fais tourner la roue de la fête.", ("choix", "La flèche s'arrête sur le jaune :", "possible"),
              ("choix", "Elle s'arrête sur le bleu :", "impossible"), ("chance", "Vert", (2, 4)),
              secteurs=["vert", "jaune", "vert", "rouge"])),
    # ── Monde 2 : le monde des jeux ──
    NIV(2, 1, "le gamer",
        comparer(("2,5", "2,7"), ("4,1", "4,10"), ("10", "9,9"), ("3,05", "3,5")),
        colorie(("batterie", 2, 5), ("batterie", 3, 4), ("batterie", 5, 8),
                consigne="Je colorie la batterie de chaque manette."),
        probleme("🎮", "Au jeu, Sami a 250 points. Il gagne encore 100 points. Combien de points a-t-il ?",
                 "points", 350)),
    NIV(2, 2, "le chasseur de fantômes",
        symetrie("......", ".mmmm.", "mmmmmm", "mbmmbm", "mmmmmm", "mmmmmm", "m.mm.m", "......"),
        calculs("250 + 100", "100 − 35", "9 × 5", "50 ÷ 2")),
    NIV(2, 3, "le lanceur de dés",
        proba("de", "Je lance un dé.", ("choix", "Je fais 3 :", "possible"), ("choix", "Je fais 7 :", "impossible"),
              ("choix", "Je fais un nombre de 1 à 6 :", "certain"), ("chance", "Faire 6", (1, 6))),
        {**droite(0, 1, 0.1, [0, 0.5, 1], (0.2, "🍄"), (0.7, "⭐"), consigne="Le niveau : où sont les bonus ?"),
         "hauteur": 670},
        lis(("batterie", 4, 6), ("disque", 5, 8), ("chocolat", 2, 3))),
    NIV(2, 4, "le stratège",
        probleme("🕹️", "Le jeu a 3 mondes. Chaque monde a 10 niveaux. Combien de niveaux en tout ?", "niveaux", 30),
        fraction_de("1/2 de 50", "1/4 de 100", "1/10 de 30", "3/4 de 8",
                    rappel="3/4 de 20 : je partage 20 en 4 (ça fait 5), je prends 3 parts : 3 × 5 = 15."),
        comparer(("45", "54"), ("0,5", "0,50"), ("1\u00a0200", "1\u00a0020"), ("7,9", "8"))),
    NIV(2, 5, "le boss n° 2",
        symetrie("..b...", "..b...", ".bbb..", ".bob..", "bbbbb.", "b.o.b.", "......", "......"),
        proba("sac", SAC, ("choix", "Elle est verte :", "certain"), ("choix", "Elle est rouge :", "impossible"), ("chance", "Verte", (4, 4)),
              billes=[("verte", 4)])),
    # ── Monde 3 : le grand tour ──
    NIV(3, 1, "le voyageur",
        droite(0, 1000, 100, [0, 500, 1000], (300, "🚲"), (800, "🏠"), consigne="La route : j'écris chaque nombre."),
        colorie(("pizza", 2, 3), ("pizza", 5, 6), ("pizza", 1, 2), consigne="Je colorie la part de chaque pizza."),
        probleme("🍕", "Une pizza est coupée en 8 parts. Tom en mange 3. Combien de parts reste-t-il ?", "parts", 5)),
    NIV(3, 2, "le jardinier",
        symetrie("......", "..v...", ".vvv..", "vvvvv.", ".vvv..", "..o...", "..o...", "......"),
        probleme("🛞", "Un vélo a 2 roues. Au club, il y a 6 vélos. Combien de roues en tout ?", "roues", 12)),
    NIV(3, 3, "le maître des chances",
        proba("loterie", "Je fais tourner la roue du jeu.", ("chance", "Bleu", (4, 8)), ("chance", "Rouge", (2, 8)),
              ("choix", "Elle s'arrête sur le violet :", "impossible"),
              secteurs=["bleu", "rouge", "bleu", "jaune", "bleu", "rouge", "bleu", "vert"]),
        comparer(("3/8", "5/8"), ("4/5", "2/5"), ("1/2", "2/4"), ("7/10", "9/10")),
        lis(("disque", 3, 4), ("batterie", 7, 10), ("disque", 2, 6))),
    NIV(3, 4, "le grimpeur",
        probleme("🌋", "À La Réunion, Noa monte au volcan à vélo : la route fait 20 km. Il a fait la moitié. "
                      "Combien de km a-t-il faits ?", "km", 10),
        fraction_de("1/2 de 100", "1/5 de 10", "2/3 de 9", "1/4 de 40",
                    rappel="2/3 de 12 : je partage 12 en 3 (ça fait 4), je prends 2 parts : 2 × 4 = 8."),
        calculs("1,5 + 1,5", "2,5 + 0,5", "10 × 3", "60 ÷ 3")),
    NIV(3, 5, "le boss final",
        symetrie("......", "......", "j.j.j.", "jjjjj.", "jrjbj.", "jjjjj.", "......", "......"),
        proba("sac", SAC, ("chance", "Rouge", (2, 5)), ("chance", "Jaune", (1, 5)), ("choix", "Rouge, bleue ou jaune :", "certain"),
              billes=[("rouge", 2), ("bleue", 2), ("jaune", 1)])),
]


# ── LES NIVEAUX SECRETS (15/12, « oui ajoute les trois » + « et dessin en 3D ? ») ──
# Deux par monde : 1 = tables et divisions ; 2 = Scratch et la 3D (des blocs).
def act_combo(img, d, y0, a):
    """La table de n, comme un combo de jeu : 10 multiplications à remplir."""
    n = a["table"]
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"],
                      f"Combo × {n} : je remplis la table de {n}.", "🔥")
    f = police("ariblk.ttf", 70)
    col = (W - 2 * MARGE - 100) / 3
    ys = N.lignes(haut, bas, 4)
    for i, k in enumerate(a["ordre"]):
        c, r = divmod(i, 4)
        expr(d, MARGE + 90 + c * col, ys[r], f"{n} × {k} = ☐", f, rep=[n * k])


def act_partage(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"],
                      "Je partage en parts égales. J'entoure les paquets.", "🍪")
    ys = N.lignes(haut, bas, len(a["lignes"]))
    fe = police("ariblk.ttf", 70)
    for (e, total, qui, nb), cy in zip(a["lignes"], ys):
        x = N.rangee(img, [e] * total, MARGE + 110, cy - 70, 82, 98)
        if CORRIGE:  # les paquets entourés : un par joueur
            part = total // nb
            X = lambda i: MARGE + 110 + i * 98 + (i // 5) * 98 * 0.45  # noqa: E731 (mêmes places que N.rangee)
            for g in range(nb):
                d.rounded_rectangle([X(g * part) - 46, cy - 122, X((g + 1) * part - 1) + 46, cy - 18], radius=30,
                                    outline=ROUGE_CORR, width=8)
        t = f"pour {nb} {qui}"
        d.text((x + 60, cy - 70), t, font=fe, fill=NAVY, anchor="lm")
        expr(d, MARGE + 110, cy + 75, f"Chacun a ☐ .  {total} ÷ {nb} = ☐", police("ariblk.ttf", 70),
             rep=[total // nb, total // nb])


def _quadrillage(d, x0, y0, cols, rangs, c):
    for i in range(cols + 1):
        d.line([(x0 + i * c, y0), (x0 + i * c, y0 + rangs * c)], fill=(190, 205, 225), width=3)
    for j in range(rangs + 1):
        d.line([(x0, y0 + j * c), (x0 + cols * c, y0 + j * c)], fill=(190, 205, 225), width=3)


def act_posees(img, d, y0, a):
    """Une multiplication posée et une division posée (la potence), sur quadrillage."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], "Je pose et je calcule.", "✏️")
    c = min(105, (bas - haut - 90) / 5)
    f = police("ariblk.ttf", round(c * 0.7))
    yg = haut + 10

    def chiffre(x, y, t, couleur=NAVY):
        d.text((x + c / 2, y + c / 2), t, font=f, fill=couleur, anchor="mm")

    # La multiplication : 5 colonnes, le nombre en haut, « × b » dessous, le trait, la réponse.
    m1, m2 = a["mult"]
    xm = MARGE + 200
    _quadrillage(d, xm, yg, 5, 5, c)
    for i, ch in enumerate(reversed(str(m1))):
        chiffre(xm + (4 - i) * c, yg + c, ch)
    chiffre(xm + 4 * c, yg + 2 * c, str(m2))
    chiffre(xm + 1 * c, yg + 2 * c, "×")
    d.line([(xm + c * 0.6, yg + 3 * c), (xm + 5 * c, yg + 3 * c)], fill=NAVY, width=8)
    # La division : le dividende, la potence, le diviseur, le quotient en dessous.
    dd, dv = a["div"]
    xd = MARGE + 1150
    _quadrillage(d, xd, yg, 7, 5, c)
    for i, ch in enumerate(str(dd)):
        chiffre(xd + i * c, yg, ch)
    xp = xd + 3 * c
    d.line([(xp, yg), (xp, yg + 3 * c)], fill=NAVY, width=8)
    d.line([(xp, yg + c), (xp + 3 * c, yg + c)], fill=NAVY, width=8)
    chiffre(xp, yg, str(dv))
    if CORRIGE:
        for i, ch in enumerate(reversed(str(m1 * m2))):
            chiffre(xm + (4 - i) * c, yg + 3 * c, ch, ROUGE_CORR)
        for i, ch in enumerate(str(dd // dv)):
            chiffre(xp + i * c, yg + c, ch, ROUGE_CORR)
    rappel(d, "Rappel : je commence par les unités. Pour diviser, je pense à la table.", bas - 70)


SCRATCH = {"evenement": (255, 191, 0), "mouvement": (76, 151, 255), "controle": (255, 171, 25),
           "stylo": (15, 189, 140)}


def _bloc(d, x, y, parts, coul, chapeau=False):
    """Un bloc Scratch : texte blanc, les nombres dans un ovale blanc. Renvoie (largeur, hauteur)."""
    f = police("arialbd.ttf", 62)
    h = 124
    w = 50
    for p in parts:
        w += (d.textlength(p[0], font=f) + 60 if isinstance(p, tuple) else d.textlength(p, font=f)) + 18
    w = max(w + 20, 360)
    fonce = tuple(max(0, v - 45) for v in coul)
    if chapeau:
        d.ellipse([x, y - 46, x + 300, y + 70], fill=coul, outline=fonce, width=4)
    d.rounded_rectangle([x, y, x + w, y + h], radius=14, fill=coul, outline=fonce, width=4)
    if chapeau:
        d.rectangle([x + 4, y + 4, x + 295, y + 46], fill=coul)
    else:
        d.rectangle([x + 40, y - 10, x + 100, y + 4], fill=coul)
    xx = x + 30
    for p in parts:
        if isinstance(p, tuple):
            lw = d.textlength(p[0], font=f) + 60
            d.rounded_rectangle([xx, y + 20, xx + lw, y + h - 20], radius=40, fill=BLANC)
            d.text((xx + lw / 2, y + h / 2), p[0], font=f, fill=(80, 80, 90), anchor="mm")
            xx += lw + 18
        elif p == "drapeau":
            d.line([(xx + 10, y + 24), (xx + 10, y + 102)], fill=(30, 110, 40), width=8)
            d.polygon([(xx + 12, y + 26), (xx + 72, y + 42), (xx + 12, y + 64)], fill=(34, 170, 60))
            xx += 80
        else:
            d.text((xx, y + h / 2), p, font=f, fill=BLANC, anchor="lm")
            xx += d.textlength(p, font=f) + 18
    return w, h


def _programme(d, x, y, prog):
    """Empile les blocs ; ("repeter", n, [blocs]) fait le bloc en C orange."""
    for b in prog:
        if b[0] == "repeter":
            coul = SCRATCH["controle"]
            fonce = tuple(max(0, v - 45) for v in coul)
            w, h = _bloc(d, x, y, ["répéter", (str(b[1]),), "fois"], coul)
            yi = _programme(d, x + 56, y + h + 8, b[2])
            d.rectangle([x, y + h - 6, x + 56, yi + 6], fill=coul, outline=None)
            d.line([(x, y + h), (x, yi + 56)], fill=fonce, width=4)
            d.rounded_rectangle([x, yi, x + 340, yi + 58], radius=12, fill=coul, outline=fonce, width=4)
            d.rectangle([x + 3, yi - 4, x + 56, yi + 10], fill=coul)
            y = yi + 58 + 10
        else:
            genre, parts = b
            w, h = _bloc(d, x, y, parts, SCRATCH[genre], chapeau=(genre == "evenement"))
            y += h + 8
    return y


def _hauteur_prog(prog):
    return sum(58 + 10 + 140 + _hauteur_prog(b[2]) if b[0] == "repeter" else 132 for b in prog)


def act_scratch(img, d, y0, a):
    """À gauche le programme en blocs Scratch ; à droite le quadrillage où
    l'élève trace le chemin (le crayon part du point vert, vers la flèche)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "symetrie", a["num"], a["consigne"], "🐱")
    yq = bas - (130 if a.get("question") else 0)
    yp = haut + 70
    _programme(d, MARGE + 60, yp, a["prog"])
    cols, rangs = 7, 6
    c = min(125, (yq - haut - 100) / rangs)
    gx = W - MARGE - 50 - cols * c
    gy = haut + (yq - haut - rangs * c) / 2
    _quadrillage(d, gx, gy, cols, rangs, c)
    d.rectangle([gx, gy, gx + cols * c, gy + rangs * c], outline=NAVY, width=6)
    i, j = a["depart"]
    px, py = gx + i * c, gy + j * c
    d.ellipse([px - 20, py - 20, px + 20, py + 20], fill=(22, 163, 74))
    d.line([(px + 22, py), (px + c * 0.8, py)], fill=ROUGE, width=9)
    d.polygon([(px + c * 0.8 + 26, py), (px + c * 0.8, py - 18), (px + c * 0.8, py + 18)], fill=ROUGE)
    d.text((px - 10, py - 28), "départ", font=police("arialbd.ttf", 44), fill=(22, 120, 60), anchor="ls")
    rappel(d, "avancer de 1 = 1 carreau", gy + rangs * c + 16, x=gx)
    if CORRIGE:
        etat = {"x": i, "y": j, "dx": 1, "dy": 0}

        def joue(prog):
            for b in prog:
                if b[0] == "repeter":
                    for _ in range(b[1]):
                        joue(b[2])
                elif b[0] == "mouvement" and b[1][0] == "avancer de":
                    n_ = int(b[1][1][0])
                    x2, y2 = etat["x"] + etat["dx"] * n_, etat["y"] + etat["dy"] * n_
                    d.line([(gx + etat["x"] * c, gy + etat["y"] * c), (gx + x2 * c, gy + y2 * c)],
                           fill=ROUGE_CORR, width=14)
                    etat["x"], etat["y"] = x2, y2
                elif b[0] == "mouvement":
                    etat["dx"], etat["dy"] = -etat["dy"], etat["dx"]

        joue(a["prog"])
    if a.get("question"):
        lq = expr(d, MARGE + 60, bas - 55, a["question"], police("comicbd.ttf", 70), rep=a.get("rep_q"))
        if CORRIGE and a.get("mot_q"):
            d.text((MARGE + 60 + lq + 40, bas - 55), "→ " + a["mot_q"], font=police("ariblk.ttf", 70),
                   fill=ROUGE_CORR, anchor="lm")


# ── LA 3D : des blocs (vue en perspective) ─────────────────────────────────────
C30, S30 = math.cos(math.radians(30)), 0.5


def _iso(ox, oy, a, x, y, z):
    return (ox + (x - y) * a * C30, oy + (x + y) * a * S30 - z * a)


def blocs(d, ox, oy, a, cubes):
    """Des cubes empilés : dessus vert (herbe), côtés en terre. ⛔ Aucun cube caché
    (élèves fragiles : tout ce qui compte se voit)."""
    s = set(cubes)
    for (x, y, z) in s:
        assert not {(x + 1, y, z), (x, y + 1, z), (x, y, z + 1)} <= s, "un cube est caché"
    for (x, y, z) in sorted(s, key=lambda p: (p[0] + p[1], p[2])):
        P = lambda dx, dy, dz: _iso(ox, oy, a, x + dx, y + dy, z + dz)  # noqa: E731
        d.polygon([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)], fill=(110, 190, 70), outline=NAVY, width=5)
        d.polygon([P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)], fill=(150, 100, 60), outline=NAVY, width=5)
        d.polygon([P(0, 1, 0), P(1, 1, 0), P(1, 1, 1), P(0, 1, 1)], fill=(185, 130, 85), outline=NAVY, width=5)


def _boite(cubes, a):
    pts = [_iso(0, 0, a, x + dx, y + dy, z + dz) for (x, y, z) in cubes for dx in (0, 1) for dy in (0, 1)
           for dz in (0, 1)]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    return min(xs), max(xs), min(ys), max(ys)


def act_cubes(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "fractions", a["num"], "Je compte les cubes.", "🧊")
    tas = a["tas"]
    pas = (W - 2 * MARGE) / len(tas)
    for i, cubes in enumerate(tas):
        cx = MARGE + pas * (i + 0.5)
        ar = 95
        x0, x1, y_0, y1 = _boite(cubes, ar)
        while (x1 - x0) > pas * 0.8 or (y1 - y_0) > (bas - haut - 200):
            ar -= 5
            x0, x1, y_0, y1 = _boite(cubes, ar)
        ox = cx - (x0 + x1) / 2
        oy = haut + 20 + (bas - haut - 200 - (y1 - y_0)) / 2 - y_0
        blocs(d, ox, oy, ar, cubes)
        expr(d, cx - 150, bas - 80, "☐ cubes", police("ariblk.ttf", 66), rep=[len(set(cubes))])


def _aretes_pave(lx, ly, lz):
    V = lambda x, y, z: (x * lx, y * ly, z * lz)  # noqa: E731
    return [  # les 9 arêtes vues : 4 du dessus, 3 verticales devant, 2 du bas
        (V(0, 0, 1), V(1, 0, 1)), (V(1, 0, 1), V(1, 1, 1)), (V(1, 1, 1), V(0, 1, 1)), (V(0, 1, 1), V(0, 0, 1)),
        (V(1, 0, 0), V(1, 0, 1)), (V(1, 1, 0), V(1, 1, 1)), (V(0, 1, 0), V(0, 1, 1)),
        (V(1, 0, 0), V(1, 1, 0)), (V(0, 1, 0), V(1, 1, 0)),
    ]


def act_iso(img, d, y0, a):
    """Papier pointé : le modèle à gauche ; à droite le même, à terminer."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "fractions", a["num"],
                      "Je termine le dessin sur les points.", "📐")
    ar = min(170, (bas - haut - 140) / 3.2)
    pas_u, pas_v = ar * C30, ar / 2
    nu = int((W - 2 * MARGE - 120) / pas_u)
    nv = int((bas - haut - 40) / pas_v)
    x0, y_0 = MARGE + 60, haut + 20
    for u in range(nu + 1):
        for v in range(nv + 1):
            if (u + v) % 2 == 0:
                x, y = x0 + u * pas_u, y_0 + v * pas_v
                d.ellipse([x - 8, y - 8, x + 8, y + 8], fill=(120, 130, 150))
    for k, (dims, debut) in enumerate(a["solides"]):
        # Origine sur un point du réseau.
        lx, ly, lz = dims
        u0 = round(k * nu / len(a["solides"]) + (nu / len(a["solides"]) - (lx + ly)) / 2 + ly)
        # Le milieu vertical de la figure au milieu de la carte, sur un point du réseau.
        v0 = round((nv / 2) + lz - (lx + ly) / 2)
        if (u0 + v0) % 2:
            v0 += 1
        ox, oy = x0 + u0 * pas_u, y_0 + v0 * pas_v
        aretes = _aretes_pave(*dims)
        for n_, (p, q) in enumerate(aretes):
            if debut == "tout" or n_ >= 4:  # à terminer : le dessus manque
                d.line([_iso(ox, oy, ar, *p), _iso(ox, oy, ar, *q)], fill=NAVY, width=10)
            elif CORRIGE:
                d.line([_iso(ox, oy, ar, *p), _iso(ox, oy, ar, *q)], fill=ROUGE_CORR, width=10)
        lab = "le modèle" if debut == "tout" else "je termine"
        fl = police("ariblk.ttf", 52)
        xl = ox + (lx - ly) / 2 * ar * C30
        d.rounded_rectangle([xl - d.textlength(lab, font=fl) / 2 - 20, haut - 6,
                             xl + d.textlength(lab, font=fl) / 2 + 20, haut + 62], radius=20, fill=BLANC)
        d.text((xl, haut + 28), lab, font=fl, fill=ORANGE if debut != "tout" else GRIS, anchor="mm")


def _solide(d, kind, cx, cy, s):
    col, ep = NAVY, 8
    if kind in ("cube", "pave"):
        lx, ly, lz = (1, 1, 1) if kind == "cube" else (1.5, 0.65, 0.75)
        a_ = s * (0.48 if kind == "cube" else 0.42)
        ox = cx - (lx - ly) / 2 * a_ * C30
        oy = cy - ((lx + ly) / 2 - lz) * a_ / 2
        for p, q in _aretes_pave(lx, ly, lz):
            d.line([_iso(ox, oy, a_, *p), _iso(ox, oy, a_, *q)], fill=col, width=ep)
    elif kind == "cylindre":
        r, h = s * 0.32, s * 0.6
        d.ellipse([cx - r, cy - h / 2 - r * 0.35, cx + r, cy - h / 2 + r * 0.35], outline=col, width=ep)
        d.arc([cx - r, cy + h / 2 - r * 0.35, cx + r, cy + h / 2 + r * 0.35], 0, 180, fill=col, width=ep)
        d.line([(cx - r, cy - h / 2), (cx - r, cy + h / 2)], fill=col, width=ep)
        d.line([(cx + r, cy - h / 2), (cx + r, cy + h / 2)], fill=col, width=ep)
    elif kind == "pyramide":
        som = (cx, cy - s * 0.42)
        base = [(cx - s * 0.38, cy + s * 0.22), (cx + s * 0.1, cy + s * 0.36), (cx + s * 0.4, cy + s * 0.16)]
        d.line([base[0], base[1], base[2]], fill=col, width=ep)
        for b in base:
            d.line([som, b], fill=col, width=ep)
    elif kind == "boule":
        r = s * 0.36
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col, width=ep)
        d.arc([cx - r, cy - r * 0.3, cx + r, cy + r * 0.3], 0, 180, fill=col, width=5)


def act_solides(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "fractions", a["num"], "Je relie chaque solide à son nom.", "🔗")
    noms = a["noms"]
    ordre = a["ordre"]
    n = len(noms)
    pas = (bas - haut) / 2
    fl = police("ariblk.ttf", 66)
    col = (W - 2 * MARGE) / n
    for i, k in enumerate(ordre):  # les dessins en haut
        cx = MARGE + col * (i + 0.5)
        _solide(d, k, cx, haut + pas * 0.45, min(col * 0.85, pas * 0.9))
        d.ellipse([cx - 14, haut + pas - 20, cx + 14, haut + pas + 8], fill=NAVY)
    if CORRIGE:
        cle = {"cube": "cube", "pavé": "pave", "cylindre": "cylindre", "pyramide": "pyramide", "boule": "boule"}
        for i, nom in enumerate(noms):
            j = ordre.index(cle[nom])
            d.line([(MARGE + col * (j + 0.5), haut + pas - 6), (MARGE + col * (i + 0.5), haut + pas + 124)],
                   fill=ROUGE_CORR, width=9)
    for i, nom in enumerate(noms):  # les noms en bas
        cx = MARGE + col * (i + 0.5)
        d.ellipse([cx - 14, haut + pas + 110, cx + 14, haut + pas + 138], fill=NAVY)
        d.text((cx, bas - 30), nom, font=fl, fill=NAVY, anchor="ms")


N.ACTIVITES.update({
    "combo": (act_combo, lambda a: 780),
    "partage": (act_partage, lambda a: 220 + 280 * len(a["lignes"])),
    "posees": (act_posees, lambda a: 820),
    "scratch": (act_scratch, lambda a: 300 + max(_hauteur_prog(a["prog"]) + 80, 860) + (130 if a.get("question") else 0)),
    "cubes": (act_cubes, lambda a: 760),
    "iso": (act_iso, lambda a: 760),
    "solides": (act_solides, lambda a: 760),
})


def combo(n, *ordre): return {"type": "combo", "table": n, "ordre": list(ordre) or list(range(1, 11))}
def partage(*l): return {"type": "partage", "lignes": list(l)}
def posees(mult, div): return {"type": "posees", "mult": mult, "div": div}
def scratch(consigne, depart, *prog, question=None, rep_q=None, mot_q=None): return {"type": "scratch", "consigne": consigne, "depart": depart, "prog": list(prog), "question": question, "rep_q": rep_q, "mot_q": mot_q}
def cubes(*tas): return {"type": "cubes", "tas": [list(t) for t in tas]}
def iso(*solides): return {"type": "iso", "solides": list(solides)}
def solides(noms, ordre): return {"type": "solides", "noms": noms, "ordre": ordre}


def colonne(*hauteurs):
    """Une rangée de colonnes de cubes (le long de x) : (3, 2, 1) = un escalier."""
    return [(x, 0, z) for x, h in enumerate(hauteurs) for z in range(h)]


DRAPEAU = ("evenement", ["quand", "drapeau", "est cliqué"])
STYLO = ("stylo", ["stylo en position d'écriture"])
def AV(n): return ("mouvement", ["avancer de", (str(n),), "cases"])
TD = ("mouvement", ["tourner à droite de", ("90",), "°"])

SECRETS = {
    1: [NIV(1, "s1", "le roi des tables ×3",
            combo(3),
            partage(("🍪", 12, "joueurs", 3), ("🍬", 10, "amis", 2)),
            probleme("🚲", "Sur la piste, un tour fait 3 km. Léo fait 4 tours. Combien de km ?", "km", 12)),
        NIV(1, "s2", "le codeur",
            scratch("Je trace le chemin du programme.", (1, 1), DRAPEAU, STYLO, AV(3), TD, AV(2), TD, AV(3)),
            cubes(colonne(3), colonne(1, 1, 1, 1), colonne(3, 2, 1)))],
    2: [NIV(2, "s1", "le roi des tables ×4",
            combo(4, 2, 5, 1, 8, 3, 10, 6, 4, 9, 7),
            posees((24, 3), (48, 4)),
            probleme("🎮", "Un jeu coûte 4 € par mois. Combien pour 6 mois ?", "€", 24)),
        NIV(2, "s2", "le programmeur",
            scratch("Je trace le chemin du programme.", (2, 1), DRAPEAU, STYLO, ("repeter", 4, [AV(2), TD]),
                    question="La figure est un : carré  triangle  rond (j'entoure)", mot_q="carré"),
            iso(((1, 1, 1), "tout"), ((1, 1, 1), "moitie"), ((2, 1, 1), "moitie")))],
    3: [NIV(3, "s1", "le roi des tables ×5",
            combo(5, 3, 7, 10, 2, 6, 9, 1, 5, 8, 4),
            posees((36, 2), (84, 4)),
            probleme("🍬", "24 bonbons pour 4 joueurs, autant pour chacun. Combien chacun ?", "bonbons", 6)),
        NIV(3, "s2", "le chasseur de bugs",
            scratch("Je veux un carré. Je trace : il y a un bug !", (2, 1), DRAPEAU, STYLO,
                    ("repeter", 3, [AV(3), TD]), question="Je corrige : répéter ☐ fois", rep_q=[4]),
            solides(["cube", "pavé", "cylindre", "pyramide", "boule"], ["cylindre", "cube", "boule", "pave", "pyramide"]))],
}


# ── LA PAGE D'UN NIVEAU ───────────────────────────────────────────────────────
def en_tete(img, d, jour):
    if str(jour["jour"]).startswith("s"):
        t = f"Monde {jour['sem']}  ·  Niveau secret {jour['jour'][1]}"
    else:
        t = f"Monde {jour['sem']}  ·  Niveau {(jour['sem'] - 1) * 5 + jour['jour']}"
    f = police("ariblk.ttf", 70)
    larg = d.textlength(t, font=f) + 110
    d.rounded_rectangle([MARGE, 130, MARGE + larg, 270], radius=70, fill=ORANGE)
    d.text((MARGE + 55, 150), t, font=f, fill=BLANC)
    emoji(img, "🔓" if str(jour["jour"]).startswith("s") else MONDES[jour["sem"]][1], MARGE + larg + 90, 200, 120)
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
    if CORRIGE:
        f = police("ariblk.ttf", 84)
        t = "CORRIGÉ"
        # Le tampon prend la place des étoiles, dans la bande « Niveau réussi ! ».
        yb = H - 420
        d.rectangle([W - MARGE - 600, yb + 30, W - MARGE - 30, yb + 220], fill=JAUNE_CLAIR)
        x = W - MARGE - 70 - d.textlength(t, font=f)
        d.rounded_rectangle([x - 30, yb + 69, x + d.textlength(t, font=f) + 30, yb + 181], radius=20, fill=BLANC,
                            outline=ROUGE_CORR, width=9)
        d.text((x, yb + 125), t, font=f, fill=ROUGE_CORR, anchor="lm")
    return img


def planches_corrige(pages_niveaux, premier_numero):
    """Les pages corrigées, 4 par feuille (réduites), avec un titre."""
    global CORRIGE
    CORRIGE = True
    feuilles = []
    try:
        petites = [numero_de_page(page_niveau(j), n).resize((1110, 1570), Image.LANCZOS) for n, j in pages_niveaux]
    finally:
        CORRIGE = False
    for k in range(0, len(petites), 4):
        img = Image.new("RGB", (W, H), BLANC)
        d = ImageDraw.Draw(img)
        texte_centre(d, "Les corrigés", W / 2, 50, police("ariblk.ttf", 80), ROUGE_CORR)
        for i, p in enumerate(petites[k:k + 4]):
            x, y = 85 + (i % 2) * 1200, 165 + (i // 2) * 1595
            img.paste(p, (x, y))
            d.rectangle([x, y, x + 1110, y + 1570], outline=GRIS_LIGNE, width=4)
        numero_de_page(img, premier_numero + len(feuilles))  # la pastille entière, sous les vignettes
        feuilles.append(img)
    return feuilles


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
    texte_centre(d, "3 mondes · 15 niveaux · 6 niveaux secrets", W / 2, 2900, police("ariblk.ttf", 76), BLEU)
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
        suite = JOURS[s * 5:s * 5 + 4] + SECRETS[s + 1] + [JOURS[s * 5 + 4]]
        for j, jour in enumerate(suite):
            cx = MARGE + 170 + j * 252
            secret = str(jour["jour"]).startswith("s")
            etoile(d, cx, y + 320, 88, largeur=9)
            if secret:
                emoji(img, "🔒", cx, y + 330, 54)
            nom = f"Secret {jour['jour'][1]}" if secret else f"Niveau {s * 5 + jour['jour']}"
            texte_centre(d, nom, cx, y + 430, police("arialbd.ttf", 42), (124, 58, 237) if secret else NAVY)
            fb = police("arialbd.ttf", 32)
            for k, l in enumerate(couper(d, jour["succes"], fb, 236)):
                texte_centre(d, l, cx, y + 488 + k * 40, fb, GRIS)
        emoji(img, "🏅", W - MARGE - 170, y + 330, 170)
    pied(d, "Une médaille à la fin de chaque monde")
    return img


SAIS_FAIRE = {
    1: [("🚲", "Je place les nombres sur une droite."), ("🍕", "Je colorie et je lis une fraction."),
        ("👾", "Je fais le symétrique d'un dessin."), ("🐱", "Je lis un programme Scratch.")],
    2: [("🔢", "Je compare les nombres à virgule."), ("🎲", "Impossible, possible ou certain ?"),
        ("🔋", "Je calcule 3/4 de 8."), ("✏️", "Je pose une multiplication, une division.")],
    3: [("🎯", "Je compte mes chances."), ("🍕", "Je compare des fractions."), ("🧊", "Je reconnais les solides."), ("🏆", "J'ai battu le boss final !")],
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
    texte_centre(d, "Jeu terminé : 21 niveaux sur 21 !", W / 2, 620, police("ariblk.ttf", 88), NAVY)
    medaille(d, W / 2, 1360, 300, "Bravo !")
    texte_centre(d, "Ce diplôme est donné à :", W / 2, 1780, police("ariblk.ttf", 90), NAVY)
    d.line([(MARGE + 200, 2050), (W - MARGE - 200, 2050)], fill=NAVY, width=8)
    texte_centre(d, "J'ai fini mon cahier de 6e.", W / 2, 2160, police("ariblk.ttf", 96), VERT_FONCE)
    texte_centre(d, "Nombres, fractions, chances, symétrie, Scratch :", W / 2, 2300, police("ariblk.ttf", 72), VERT_FONCE)
    texte_centre(d, "je suis fier, je suis fière de moi !", W / 2, 2420, police("ariblk.ttf", 86), ORANGE)
    margo(img, MARGE + 230, 2580, 640, fichier=MARGO2)
    d.text((W / 2 - 100, 2660), "Signature :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 - 100, 2860), (W - MARGE - 120, 2860)], fill=NAVY, width=5)
    d.text((W / 2 - 100, 2930), "Date :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 + 120, 2990), (W - MARGE - 120, 2990)], fill=NAVY, width=5)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def enregistrer(img, base):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def cahier():
    pages = [enregistrer(couverture(), "00-couverture"), enregistrer(numero_de_page(regles(), 2), "01-carte")]
    faits = []  # (numéro de page, niveau) pour les corrigés
    for j in JOURS:
        n = (j["sem"] - 1) * 5 + j["jour"]
        if j["jour"] == 5:
            for k, sj in enumerate(SECRETS[j["sem"]]):
                faits.append((len(pages) + 1, sj))
                pages.append(enregistrer(numero_de_page(page_niveau(sj), len(pages) + 1),
                                         f"niveau-{n - 1:02d}-secret-{k + 1}"))
        faits.append((len(pages) + 1, j))
        pages.append(enregistrer(numero_de_page(page_niveau(j), len(pages) + 1), f"niveau-{n:02d}"))
        if j["jour"] == 5:
            pages.append(enregistrer(numero_de_page(fin_de_monde(j["sem"]), len(pages) + 1), f"monde-{j['sem']}"))
    pages.append(enregistrer(numero_de_page(diplome(), len(pages) + 1, cy=H - 250), "99-diplome"))
    CP.ajouter_feuille_qr(pages, "6e", enregistrer)
    # Le corrigé : un PDF À PART, en ligne, qui finit par le Coach (cahier → corrigé → Coach).
    corr = [enregistrer(f, f"zz-corrige-{i + 1}") for i, f in enumerate(planches_corrige(faits, 1))]
    corr.append(enregistrer(CP.page_coach("6e", len(corr) + 1), "zz-coach"))
    corr[0].save(SORTIE / "corrige-6e.pdf", "PDF", resolution=200, quality=80, save_all=True,
                 append_images=corr[1:])
    nom = SORTIE / "mon-cahier-de-vacances-6e.pdf"
    pages[0].save(nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(nom, len(pages), "pages")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1].startswith("s"):
        m, k = int(sys.argv[1][1]), int(sys.argv[1][2])
        enregistrer(page_niveau(SECRETS[m][k - 1]), f"secret-{m}-{k}")
    elif len(sys.argv) > 1:
        n = int(sys.argv[1])
        enregistrer(page_niveau(JOURS[n - 1]), f"niveau-{n:02d}")
    else:
        cahier()
