# « Mon cahier de vacances du CM2 » (CM2 → 6e), au graphisme du cahier de Noël.
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Les cahiers de Noël (ULIS), du CP et de 6e : « ils ont adoré ». Frédéric :
# « fais-moi tous les cahiers de vacances du CP au CM2 comme ça ». Le cahier
# imprimé n'a PAS les réponses : la dernière page (QR) envoie au corrigé en
# ligne, qui finit par la page QR du Coach (cahier → corrigé → Coach).
#
# ⭐ ÂGE : 10-11 ans, presque des collégiens. Ton complice, jamais enfantin :
# trois MISSIONS (agent secret, grand tournoi, expédition vers la 6e), un
# « succès à débloquer » par jour, des codes secrets à décoder, des enquêtes.
# ⭐ Même gabarit que le Noël (`cahier_noel_ulis.py` = N) ; tableau, médailles,
# corrigé et pages QR = ceux du CP (`cahier_cp_vacances.py` = CP) ; quelques
# activités du 6e (fractions coloriées, probabilités, Scratch, solides).
# ⛔ Chaque réponse du corrigé est CALCULÉE depuis les données (maths) ; en
# français, la bonne réponse est donnée avec l'item.
# ⛔ La Réunion ≈ 4 % : aucun contexte réunionnais imposé ici (sport, jeux
# vidéo, espions, montagne, cuisine, rentrée).
#
# ── LES NOTIONS DU CM2 (lib/tutor-v4/knowledge/maths/cm2/, BO 17/04/2025) ──────
# NOMBRES ET CALCULS
#   ✅ entiers : comparer de grands nombres (jusqu'au million)       S1J1
#   ✅ décimaux : droite graduée, fractions décimales ↔ décimaux,      S1J2 S2J4
#      comparer, arrondir à l'unité                                    S3J2
#   ✅ ×/÷ par 10, 100, 1 000 (décimaux)                              S1J3
#   ✅ multiplication posée (× 2 chiffres), division posée            S1J3
#   ✅ calcul mental, calculs décimaux (codes secrets)                 S1J1 S2J3 S3J5
#   ✅ fractions : lire (dessins), supérieures à 1 (entier + fraction, S1J4 S2J2
#      encadrer), additionner (dénominateurs multiples), × entier,     S3J4
#      fraction d'une quantité                                         S3J1
#   ✅ problèmes à une et plusieurs étapes                             S1J5 S2J5 S3J1 S3J5
# PROPORTIONNALITÉ
#   ✅ tableaux de proportionnalité                                    S2J1 S3J3
#   ✅ pourcentages simples (10, 25, 50, 75 %)                         S2J3
#   ✅ échelle simple                                                  S3J1
# GRANDEURS ET MESURES
#   ✅ conversions longueurs, masses, contenances                      S2J1
#   ✅ durées (h, min, s)                                              S2J5
#   ✅ périmètre et aire (rectangle, figure sur quadrillage)          S2J4
# ESPACE ET GÉOMÉTRIE
#   ✅ angles aigu, droit, obtus                                       S2J2
#   ✅ symétrie axiale (compléter une figure)                          S1J5
#   ✅ solides usuels                                                  S3J4
#   ✅ algorithmique (programme Scratch, déplacements)                 S3J2
# DONNÉES
#   ✅ lire un diagramme en bâtons                                     S1J4
#   ✅ probabilités simples (impossible, possible, certain ; chances)  S3J3
# LAISSÉES DE CÔTÉ (pourquoi) : mesurer au rapporteur et construire au compas
#   (il faut les instruments, pas un cahier d'été) ; patrons ; priorités
#   opératoires et divisions décimales (trop dures pour un élève fragile en été) ;
#   « prix, intérêts, factures » (marginal au CM2) ; repérage par coordonnées
#   (remplacé par le code Scratch).
#
# FRANÇAIS (1 activité par jour) : homophones a/à, et/est, son/sont, ou/où,
# on/ont ; conjugaison (imparfait, futur, présent) ; verbe et sujet ; accords ;
# synonymes et contraires ; lecture-compréhension.
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_cm2_vacances.py        → le cahier + le corrigé
#   python manim/cahier_cm2_vacances.py s2j3   → une seule page (PNG, contrôle)
#   python manim/cahier_cm2_vacances.py s2j3c  → la même, corrigée
# Sortie : public/cahier-vacances/cm2/

import math
import random
import re
import sys
from fractions import Fraction
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_noel_ulis as N  # noqa: E402
import cahier_cp_vacances as CP  # noqa: E402
import cahier_6e_vacances as S6  # noqa: E402
from cahier_noel_ulis import (  # noqa: E402
    BLANC, BLEU, GRIS_LIGNE, H, MARGE, MARGO, NAVY, ORANGE, ROUGE, VERT, VERT_FONCE, W,
    carte, case, emoji, numero_de_page, police, texte_centre,
)

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "cm2"
CP.SORTIE = SORTIE  # CP.enregistrer écrit dans notre dossier
GRIS = (120, 130, 150)
VIOLET = (124, 58, 237)
NBSP = " "


def corrige():
    """Le corrigé est-il en cours ? (N pour nos activités et le CP, S6 pour celles du 6e)."""
    return N.CORRIGE


# ── NOMBRES : calculer et écrire ──────────────────────────────────────────────
def fmt(v):
    """3.5 → « 3,5 » ; 0.005 → « 0,005 » ; 1250 → « 1 250 »."""
    v = float(v)
    if abs(v - round(v)) < 1e-9:
        return f"{int(round(v)):,}".replace(",", NBSP)
    return f"{v:.4f}".rstrip("0").replace(".", ",")


def nb(t):
    """« 1 250,5 » → 1250.5"""
    return float(str(t).replace(NBSP, "").replace(" ", "").replace(",", "."))


def calcule(q):
    """« 250 × 4 » → « 1 000 » ; « 25 % de 80 » → « 20 » ; « 3/4 de 12 » → « 9 »."""
    s = q.replace(NBSP, "")
    m = re.match(r"^(\d+) % de ([\d,]+)$", s)
    if m:
        return fmt(int(m.group(1)) * nb(m.group(2)) / 100)
    m = re.match(r"^(\d+)/(\d+) de ([\d,]+)$", s)
    if m:
        return fmt(nb(m.group(3)) * int(m.group(1)) / int(m.group(2)))
    e = s.replace("×", "*").replace("÷", "/").replace("−", "-").replace(",", ".")
    return fmt(eval(e))  # noqa: S307 (nos propres données)


# ── L'EXPRESSION À TROUS : « 3/4 de 12 = ☐☐ » ─────────────────────────────────
# « ☐ » = petite case carrée, « ☐☐ » = case large (pour « 1 250 » ou « 0,45 »),
# « a/b » = fraction en colonne (« ☐/10 » : le numérateur à trouver).
FRAC = re.compile(r"^(\d+|☐)/(\d+|☐)$")


def expr(d, x, cy, s, nom, taille, dessiner=True, rep=None, couleur=NAVY):
    f = police(nom, taille)
    reps = list(rep or [])
    gap = taille * 0.28
    x0 = x

    def boite(xb, yb, w, h):
        if dessiner:
            case(d, xb, yb, w, h)
            if corrige() and reps:
                S6.ecrit_rouge(d, xb + w / 2, yb + h / 2, reps.pop(0), w, h)

    for tok in s.split(" "):
        m = FRAC.match(tok)
        if m:
            ff = police(nom, round(taille * 0.8))
            c = taille * 1.2
            larg = [c if p == "☐" else d.textlength(p, font=ff) for p in m.groups()]
            w = max(larg) + 24
            if dessiner:
                d.line([(x, cy), (x + w, cy)], fill=couleur, width=max(5, taille // 14))
            for p, haut in zip(m.groups(), (True, False)):
                if p == "☐":
                    boite(x + (w - c) / 2, cy - 12 - c if haut else cy + 12, c, c)
                elif dessiner:
                    d.text((x + w / 2, cy - 12 if haut else cy + 12), p, font=ff, fill=couleur,
                           anchor="ms" if haut else "mt")
        elif tok in ("☐", "☐☐"):
            h = taille * 1.55
            w = h if tok == "☐" else taille * 3.3
            boite(x, cy - h / 2, w, h)
        else:
            w = d.textlength(tok, font=f)
            if dessiner:
                d.text((x, cy), tok, font=f, fill=couleur, anchor="lm")
        x += w + gap
    return x - gap - x0


def expr_ajustee(d, s, nom, taille, largeur):
    """La taille de police pour que l'expression tienne dans la largeur."""
    while expr(d, 0, 0, s, nom, taille, dessiner=False) > largeur and taille > 40:
        taille -= 4
    return taille


# ── LES ACTIVITÉS DU CM2 ──────────────────────────────────────────────────────
def _hauteur_rangs(a):
    cols = a.get("cols", 2)
    rangs = [a["items"][i:i + cols] for i in range(0, len(a["items"]), cols)]
    return [230 if any("/" in s for s, _ in r) else 175 for r in rangs]


def act_trous(img, d, y0, a):
    """Des expressions à compléter, en une ou deux colonnes ; les réponses
    (calculées à la construction) vont en rouge dans le corrigé."""
    haut, bas = carte(img, d, y0, y0 + a["h"], a.get("matiere", "maths"), a["num"],
                      a.get("consigne", "Je calcule."), a.get("picto", "🧮"))
    cols = a.get("cols", 2)
    col = (W - 2 * MARGE) / cols
    bas_z = bas - (75 if a.get("rappel") else 0)
    hs = _hauteur_rangs(a)
    k = (bas_z - haut) / sum(hs)
    taille = min(expr_ajustee(d, s, "ariblk.ttf", a.get("taille", 84), col - 140) for s, _ in a["items"])
    for i, (s, rep) in enumerate(a["items"]):
        r, c = divmod(i, cols)
        cy = haut + k * (sum(hs[:r]) + hs[r] / 2)
        expr(d, MARGE + 90 + c * col, cy, s, "ariblk.ttf", taille, rep=rep)
    if a.get("rappel"):
        S6.rappel(d, a["rappel"], bas - 62)


def act_code(img, d, y0, a):
    """Le code secret : chaque calcul donne un nombre, la clé donne sa lettre."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"],
                      a.get("consigne", "Je calcule, puis je décode le mot secret."), "🔐")
    cle = sorted(a["cle"].items(), key=lambda p: nb(p[0]))
    n = len(cle)
    cw = min(200, (W - 2 * MARGE - 140) / n)
    x0 = (W - n * cw) / 2
    fk = police("ariblk.ttf", 54)
    yk = haut + 5
    for i, (v, lettre) in enumerate(cle):
        x = x0 + i * cw
        d.rectangle([x, yk, x + cw, yk + 100], fill=(232, 241, 253), outline=NAVY, width=5)
        d.rectangle([x, yk + 100, x + cw, yk + 200], fill=BLANC, outline=NAVY, width=5)
        f = fk
        while d.textlength(v, font=f) > cw - 16:
            f = police("ariblk.ttf", f.size - 4)
        d.text((x + cw / 2, yk + 50), v, font=f, fill=NAVY, anchor="mm")
        d.text((x + cw / 2, yk + 150), lettre, font=police("ariblk.ttf", 64), fill=VIOLET, anchor="mm")
    calculs = a["calculs"]
    m = len(calculs)
    colw = (W - 2 * MARGE - 80) / m
    c = min(140, colw - 40)
    yb = bas - 12 - c
    cy = yk + 200 + (yb - yk - 200) * 0.36
    lettres = ""
    t = min(expr_ajustee(d, q, "ariblk.ttf", 62, colw - 24) for q in calculs)
    for i, q in enumerate(calculs):
        cx = MARGE + 40 + colw * (i + 0.5)
        w = expr(d, 0, 0, q, "ariblk.ttf", t, dessiner=False)
        expr(d, cx - w / 2, cy, q, "ariblk.ttf", t)
        r = calcule(q)
        assert r in a["cle"], f"code secret : {q} = {r}, absent de la clé"
        lettres += a["cle"][r]
        d.text((cx, (cy + 45 + yb) / 2), "↓", font=police("seguisym.ttf", 64), fill=GRIS, anchor="mm")
        case(d, cx - c / 2, yb, c, c, couleur=VIOLET)
        if corrige():
            S6.ecrit_rouge(d, cx, yb + c / 2, a["cle"][r], c)
    assert lettres == a["mot"], f"code secret : {lettres} ≠ {a['mot']}"


def act_posees(img, d, y0, a):
    """Une multiplication par un nombre à 2 chiffres et une division, posées."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je pose et je calcule.", "✏️")
    c = min(100, (bas - haut - 90) / 6)
    f = police("ariblk.ttf", round(c * 0.68))
    yg = haut + 5

    def chiffres(xd, col_droite, rang, nombre, couleur=NAVY):
        for i, ch in enumerate(reversed(str(nombre))):
            d.text((xd + (col_droite - i + 0.5) * c, yg + (rang + 0.5) * c), ch, font=f, fill=couleur,
                   anchor="mm")

    m1, m2 = a["mult"]
    xm = MARGE + 120
    S6._quadrillage(d, xm, yg, 7, 6, c)
    chiffres(xm, 6, 0, m1)
    chiffres(xm, 6, 1, m2)
    d.text((xm + 1.5 * c, yg + 1.5 * c), "×", font=f, fill=NAVY, anchor="mm")
    d.line([(xm + c, yg + 2 * c), (xm + 7 * c, yg + 2 * c)], fill=NAVY, width=8)
    d.text((xm + 0.5 * c, yg + 3.5 * c), "+", font=f, fill=NAVY, anchor="mm")
    d.line([(xm + c * 0.2, yg + 4 * c), (xm + 7 * c, yg + 4 * c)], fill=NAVY, width=8)
    dd, dv = a["div"]
    assert dd % dv == 0, "division exacte seulement"
    xd = MARGE + 1180
    S6._quadrillage(d, xd, yg, 8, 6, c)
    for i, ch in enumerate(str(dd)):
        d.text((xd + (i + 0.5) * c, yg + 0.5 * c), ch, font=f, fill=NAVY, anchor="mm")
    xp = xd + 4 * c
    d.line([(xp, yg), (xp, yg + 4 * c)], fill=NAVY, width=8)
    d.line([(xp, yg + c), (xp + 4 * c, yg + c)], fill=NAVY, width=8)
    d.text((xp + 0.5 * c, yg + 0.5 * c), str(dv), font=f, fill=NAVY, anchor="mm")
    if corrige():
        R = N.ROUGE_CORR
        chiffres(xm, 6, 2, m1 * (m2 % 10), R)
        chiffres(xm, 6, 3, m1 * (m2 // 10) * 10, R)
        chiffres(xm, 6, 4, m1 * m2, R)
        for i, ch in enumerate(str(dd // dv)):
            d.text((xp + (i + 0.5) * c, yg + 1.5 * c), ch, font=f, fill=R, anchor="mm")
    S6.rappel(d, "Je vérifie : la division avec une multiplication (quotient × diviseur).", bas - 62)


def act_tableau(img, d, y0, a):
    """Un tableau de proportionnalité ; les cases vides se calculent avec k."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"],
                      a.get("consigne", "C'est proportionnel : je complète le tableau."), a.get("picto", "📊"))
    k = a["k"]
    lignes_ = [a["haut"], a["bas"]]
    n = len(a["haut"])
    lab = 640
    x0 = MARGE + 60
    cw = (W - 2 * MARGE - 120 - lab) / n
    rh = min(175, (bas - haut - 110) / 2)
    yt = haut + 10
    fl = police("arialbd.ttf", 54)
    fv = police("ariblk.ttf", 76)
    for r in range(2):
        y = yt + r * rh
        d.rectangle([x0, y, x0 + lab, y + rh], fill=(255, 241, 226), outline=NAVY, width=5)
        morceaux = S6.couper(d, a["titres"][r], fl, lab - 40)
        for j, l in enumerate(morceaux):
            d.text((x0 + 25, y + rh / 2 + (j - (len(morceaux) - 1) / 2) * 62), l, font=fl, fill=NAVY, anchor="lm")
        for i in range(n):
            x = x0 + lab + i * cw
            d.rectangle([x, y, x + cw, y + rh], fill=BLANC, outline=NAVY, width=5)
            v = lignes_[r][i]
            if v is None:
                v_calc = lignes_[0][i] * k if r == 1 else lignes_[1][i] / k
                assert lignes_[1 - r][i] is not None, "deux cases vides dans une colonne"
                case(d, x + 22, y + 18, cw - 44, rh - 36, couleur=ORANGE)
                if corrige():
                    S6.ecrit_rouge(d, x + cw / 2, y + rh / 2, fmt(v_calc), cw - 44, rh - 36)
            else:
                assert r == 0 or lignes_[0][i] is None or abs(lignes_[0][i] * k - v) < 1e-9, "pas proportionnel"
                d.text((x + cw / 2, y + rh / 2), fmt(v), font=fv, fill=NAVY, anchor="mm")
    S6.rappel(d, a.get("rappel", "Astuce : je cherche par combien on multiplie, ou je passe par 1."), bas - 62)


def _perimetre_cases(cells):
    s = set(cells)
    voisins = sum(1 for (x, y) in s for (dx, dy) in ((1, 0), (0, 1)) if (x + dx, y + dy) in s)
    return 4 * len(s) - 2 * voisins


def act_figures(img, d, y0, a):
    """Deux figures côte à côte : je calcule le périmètre et l'aire."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"],
                      "Je calcule le périmètre et l'aire.", "📐")
    pw = (W - 2 * MARGE) / len(a["figures"])
    fig_bas = bas - 250
    for i, fig in enumerate(a["figures"]):
        px = MARGE + i * pw
        cx = px + pw / 2
        if fig[0] == "grille":
            cells = fig[1]
            wc = max(x for x, _ in cells) + 1
            hc = max(y for _, y in cells) + 1
            c = min(95, (pw - 120) / (wc + 2), (fig_bas - haut - 70) / (hc + 2))
            gx, gy = cx - (wc + 2) * c / 2, haut + 10
            for (x, y) in cells:
                d.rectangle([gx + (x + 1) * c, gy + (y + 1) * c, gx + (x + 2) * c, gy + (y + 2) * c],
                            fill=(254, 215, 170))
            S6._quadrillage(d, gx, gy, wc + 2, hc + 2, c)
            s = set(cells)
            for (x, y) in cells:
                X, Y = gx + (x + 1) * c, gy + (y + 1) * c
                for (dx, dy), seg in (((0, -1), [(X, Y), (X + c, Y)]), ((0, 1), [(X, Y + c), (X + c, Y + c)]),
                                      ((-1, 0), [(X, Y), (X, Y + c)]), ((1, 0), [(X + c, Y), (X + c, Y + c)])):
                    if (x + dx, y + dy) not in s:
                        d.line(seg, fill=NAVY, width=8)
            d.text((cx, gy + (hc + 2) * c + 12), "1 carreau = 1 cm de côté", font=police("arialbd.ttf", 44),
                   fill=GRIS, anchor="mt")
            per, aire = _perimetre_cases(cells), len(cells)
        else:
            L, l = fig[1], fig[2]
            k = min((pw - 260) / L, (fig_bas - haut - 120) / l)
            rx, ry = cx - L * k / 2 - 30, haut + 30 + (fig_bas - haut - 100 - l * k) / 2
            d.rectangle([rx, ry, rx + L * k, ry + l * k], fill=(219, 234, 254), outline=NAVY, width=8)
            for (qx, qy, sx, sy) in ((rx, ry, 1, 1), (rx + L * k, ry, -1, 1), (rx, ry + l * k, 1, -1),
                                     (rx + L * k, ry + l * k, -1, -1)):
                d.line([(qx + sx * 36, qy), (qx + sx * 36, qy + sy * 36), (qx, qy + sy * 36)], fill=NAVY, width=4)
            fc = police("ariblk.ttf", 60)
            d.text((rx + L * k / 2, ry + l * k + 18), f"{fmt(L)} cm", font=fc, fill=ORANGE, anchor="mt")
            d.text((rx + L * k + 20, ry + l * k / 2), f"{fmt(l)} cm", font=fc, fill=ORANGE, anchor="lm")
            emoji(img, fig[3], rx + L * k / 2, ry + l * k / 2, min(150, l * k * 0.7))
            per, aire = 2 * (L + l), L * l
        for j, (s_, rep) in enumerate((("Périmètre = ☐☐ cm", fmt(per)), ("Aire = ☐☐ cm²", fmt(aire)))):
            t = expr_ajustee(d, s_, "ariblk.ttf", 64, pw - 100)
            expr(d, px + 70, bas - 185 + j * 125, s_, "ariblk.ttf", t, rep=[rep])


def act_symetrie(img, d, y0, a):
    """Le badge à compléter : la moitié gauche est dessinée, l'axe est rouge."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"],
                      a.get("consigne", "Je complète le dessin par symétrie (l'axe est rouge)."), "🪞")
    sprite = a["sprite"]
    R, C2 = len(sprite), len(sprite[0])
    C = 2 * C2
    c = min(105, (bas - haut - 30) / R)
    gx, gy = MARGE + 80, haut + (bas - haut - R * c) / 2
    coul = {"r": "rouge", "b": "bleu", "v": "vert", "j": "jaune", "m": "violet", "o": "orange"}

    def pixel(k, r, ch):
        fill = S6.COULEURS[coul[ch]] if ch in coul else NAVY
        d.rectangle([gx + k * c, gy + r * c, gx + (k + 1) * c, gy + (r + 1) * c], fill=fill)

    for r, ligne in enumerate(sprite):
        for k, ch in enumerate(ligne):
            if ch != ".":
                pixel(k, r, ch)
                if corrige():
                    pixel(C - 1 - k, r, ch)
    for i in range(C + 1):
        d.line([(gx + i * c, gy), (gx + i * c, gy + R * c)], fill=GRIS_LIGNE, width=4)
    for j in range(R + 1):
        d.line([(gx, gy + j * c), (gx + C * c, gy + j * c)], fill=GRIS_LIGNE, width=4)
    d.rectangle([gx, gy, gx + C * c, gy + R * c], outline=NAVY, width=7)
    N.pointilles(d, [(gx + C2 * c, gy - 30), (gx + C2 * c, gy + R * c + 30)], ROUGE, 12, tiret=30, trou=16)
    xa = gx + C * c + 70
    fa = police("arialbd.ttf", 58)
    ya = haut + 30
    emoji(img, "💡", xa + 50, ya + 45, 90)
    ya += 130
    for l in S6.couper(d, a.get("astuce", "Chaque carreau a son jumeau de l'autre côté de l'axe, à la même "
                                           "distance, sur la même ligne."), fa, W - MARGE - 50 - xa):
        d.text((xa, ya), l, font=fa, fill=NAVY)
        ya += 74


def act_diagramme(img, d, y0, a):
    """Un diagramme en bâtons à gauche, les questions à droite."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], "📊")
    barres = a["barres"]
    vmax = math.ceil(max(v for _, v in barres) / a["pas"]) * a["pas"]
    ax0, ax1 = MARGE + 190, MARGE + 1060
    ay0, ay1 = haut + 60, bas - 100
    Y = lambda v: ay1 - v / vmax * (ay1 - ay0)  # noqa: E731
    fg = police("arialbd.ttf", 44)
    for v in range(0, vmax + 1, a["pas"]):
        d.line([(ax0, Y(v)), (ax1, Y(v))], fill=GRIS_LIGNE, width=3)
        d.text((ax0 - 18, Y(v)), str(v), font=fg, fill=NAVY, anchor="rm")
    d.line([(ax0, ay0 - 30), (ax0, ay1)], fill=NAVY, width=6)
    d.line([(ax0, ay1), (ax1 + 20, ay1)], fill=NAVY, width=6)
    d.text((ax0 - 10, ay0 - 50), a["unite"], font=police("arialbd.ttf", 42), fill=GRIS, anchor="lb")
    pas = (ax1 - ax0) / len(barres)
    palette = [BLEU, ORANGE, VERT, VIOLET, (220, 38, 38), (2, 132, 199)]
    for i, (nom, v) in enumerate(barres):
        bx = ax0 + pas * (i + 0.5)
        d.rectangle([bx - pas * 0.3, Y(v), bx + pas * 0.3, ay1], fill=palette[i % 6], outline=NAVY, width=4)
        d.text((bx, ay1 + 16), nom, font=police("arialbd.ttf", 48), fill=NAVY, anchor="mt")
    xq = MARGE + 1160
    ys = N.lignes(haut + 20, bas - 20, len(a["questions"]))
    t = min(expr_ajustee(d, s, "comicbd.ttf", 64, W - MARGE - 50 - xq) for s, _ in a["questions"])
    for (s, rep), cy in zip(a["questions"], ys):
        expr(d, xq, cy, s, "comicbd.ttf", t, rep=rep)


def act_angles(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"],
                      "Aigu, droit ou obtus ? J'entoure le bon mot.", "📐")
    n = len(a["angles"])
    pw = (W - 2 * MARGE) / n
    mots = ("aigu", "droit", "obtus")
    fm = police("arialbd.ttf", 58)
    while d.textlength("  ".join(mots), font=fm) + 120 > pw:
        fm = police("arialbd.ttf", fm.size - 3)
    for i, deg in enumerate(a["angles"]):
        cx = MARGE + pw * (i + 0.5)
        th = math.radians(deg)
        L = min(pw * 0.62, (bas - haut - 170) / max(0.5, math.sin(th)) * 0.85)
        xmin = min(0, L * math.cos(th))
        vx = cx - (xmin + L) / 2
        vy = haut + 20 + L * math.sin(th) + (bas - haut - 170 - L * math.sin(th)) / 2
        d.line([(vx, vy), (vx + L, vy)], fill=NAVY, width=10)
        d.line([(vx, vy), (vx + L * math.cos(th), vy - L * math.sin(th))], fill=NAVY, width=10)
        if deg == 90:
            q = 60
            d.line([(vx + q, vy), (vx + q, vy - q), (vx, vy - q)], fill=ORANGE, width=7)
        else:
            r = 95
            d.arc([vx - r, vy - r, vx + r, vy + r], -deg, 0, fill=ORANGE, width=8)
        d.ellipse([vx - 12, vy - 12, vx + 12, vy + 12], fill=NAVY)
        bon = "aigu" if deg < 90 else ("droit" if deg == 90 else "obtus")
        total = sum(d.textlength(m, font=fm) for m in mots) + 2 * 45
        x = cx - total / 2
        ym = bas - 70
        for m in mots:
            lm = d.textlength(m, font=fm)
            d.text((x, ym), m, font=fm, fill=VERT_FONCE, anchor="lm")
            if corrige() and m == bon:
                N.entoure_rouge(d, x - 22, ym - 48, x + lm + 22, ym + 48, ep=8)
            x += lm + 45


# ── FRANÇAIS ──────────────────────────────────────────────────────────────────
def act_choix(img, d, y0, a):
    """Une phrase à trou, deux ou trois mots : j'entoure celui qui convient."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], a.get("picto", "✍️"))
    ys = N.lignes(haut, bas, len(a["items"]))
    blanc = 190

    def tient(taille, phrase, options):
        f, fo = police("comicbd.ttf", taille), police("ariblk.ttf", taille - 6)
        zone = sum(d.textlength(o, font=fo) + 60 for o in options) + 30 * (len(options) - 1)
        lp = sum(d.textlength(p, font=f) for p in phrase.split("___")) + blanc
        return lp + zone + 160 <= W - 2 * MARGE - 90

    taille = 70
    while taille > 46 and not all(tient(taille, p, o) for p, o, _ in a["items"]):
        taille -= 4
    f, fo = police("comicbd.ttf", taille), police("ariblk.ttf", taille - 6)
    for (phrase, options, bon), cy in zip(a["items"], ys):
        lo = [d.textlength(o, font=fo) + 60 for o in options]
        zone = sum(lo) + 30 * (len(options) - 1)
        p1, p2 = phrase.split("___")
        x = MARGE + 80
        d.text((x, cy), p1, font=f, fill=NAVY, anchor="lm")
        x += d.textlength(p1, font=f) + 10
        N.pointilles(d, [(x, cy + 30), (x + blanc - 20, cy + 30)], GRIS, 6, tiret=18, trou=12)
        x += blanc
        d.text((x, cy), p2, font=f, fill=NAVY, anchor="lm")
        xo = W - MARGE - 50 - zone
        for i, o in enumerate(options):
            d.rounded_rectangle([xo, cy - 52, xo + lo[i], cy + 52], radius=40, fill=BLANC, outline=VIOLET, width=5)
            d.text((xo + lo[i] / 2, cy), o, font=fo, fill=VIOLET, anchor="mm")
            if corrige() and i == bon:
                N.entoure_rouge(d, xo - 20, cy - 75, xo + lo[i] + 20, cy + 75, ep=9)
            xo += lo[i] + 30


def act_entoure(img, d, y0, a):
    """J'entoure un mot (ou un groupe de mots) dans chaque phrase."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], a.get("picto", "🔎"))
    ys = N.lignes(haut, bas, len(a["items"]))
    for (phrase, cibles), cy in zip(a["items"], ys):
        mots = phrase.split(" ")
        taille = 80
        while True:
            f = police("comicbd.ttf", taille)
            esp = d.textlength(" ", font=f) * 1.6
            total = sum(d.textlength(m, font=f) for m in mots) + esp * (len(mots) - 1)
            if total <= W - 2 * MARGE - 200 or taille <= 46:
                break
            taille -= 4
        x = MARGE + 100
        boites = []
        for m in mots:
            lm = d.textlength(m, font=f)
            d.text((x, cy), m, font=f, fill=NAVY, anchor="lm")
            boites.append((x, x + d.textlength(m.rstrip(".,!?;:»"), font=f)))
            x += lm + esp
        if corrige():
            propres = [m.strip(".,!?;:«»") for m in mots]
            for cible in cibles:
                cm = cible.split(" ")
                for i in range(len(mots) - len(cm) + 1):
                    if propres[i:i + len(cm)] == cm:
                        N.entoure_rouge(d, boites[i][0] - 25, cy - 62, boites[i + len(cm) - 1][1] + 25, cy + 62, ep=8)
                        break
                else:
                    raise AssertionError(f"« {cible} » absent de « {phrase} »")


def act_relier_mots(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🔗")
    paires = a["paires"]
    droite = paires[:]
    random.Random(a.get("graine", 3)).shuffle(droite)
    if droite == paires:
        droite = droite[1:] + droite[:1]
    cys = N.lignes(haut, bas, len(paires))
    fs = police("comicbd.ttf", 84)
    for (g, _), cy in zip(paires, cys):
        d.text((MARGE + 120, cy), g, font=fs, fill=NAVY, anchor="lm")
        d.ellipse([MARGE + 800, cy - 22, MARGE + 844, cy + 22], fill=NAVY)
    for (_, dr), cy in zip(droite, cys):
        d.ellipse([W - MARGE - 800, cy - 22, W - MARGE - 756, cy + 22], fill=NAVY)
        d.text((W - MARGE - 680, cy), dr, font=fs, fill=NAVY, anchor="lm")
    if corrige():
        for i, p in enumerate(paires):
            j = droite.index(p)
            d.line([(MARGE + 822, cys[i]), (W - MARGE - 778, cys[j])], fill=N.ROUGE_CORR, width=10)


N.ACTIVITES.update({
    "trous": (act_trous, lambda a: 200 + sum(_hauteur_rangs(a)) + (80 if a.get("rappel") else 0)),
    "code": (act_code, lambda a: 880),
    "posees2": (act_posees, lambda a: 880),
    "tableau": (act_tableau, lambda a: 640),
    "figures": (act_figures, lambda a: 900),
    "symetrie_axe": (act_symetrie, lambda a: 240 + 100 * len(a["sprite"])),
    "diagramme": (act_diagramme, lambda a: 860),
    "angles": (act_angles, lambda a: 640),
    "choix": (act_choix, lambda a: 210 + 165 * len(a["items"])),
    "entoure": (act_entoure, lambda a: 210 + 165 * len(a["items"])),
    "relier_mots": (act_relier_mots, lambda a: 220 + 165 * len(a["paires"])),
})


# ── LES CONSTRUCTEURS (les réponses sont calculées ICI, depuis les données) ────
def trous(*items, **kw): return {"type": "trous", "items": list(items), **kw}


def calc(*ops, **kw):
    return trous(*[(f"{q} = ☐☐", [calcule(q)]) for q in ops], **kw)


def compare(g, dr):
    vg, vd = nb(g), nb(dr)
    return f"{g} ☐ {dr}", ["<" if vg < vd - 1e-9 else (">" if vg > vd + 1e-9 else "=")]


def compare_frac(g, dr):
    vg, vd = Fraction(g), Fraction(dr)
    return f"{g} ☐ {dr}", ["<" if vg < vd else (">" if vg > vd else "=")]


UNITES = {"km": 1000, "hm": 100, "dam": 10, "m": 1, "dm": 0.1, "cm": 0.01, "mm": 0.001,
          "t": 1e6, "kg": 1000, "g": 1, "mg": 0.001,
          "hL": 100, "L": 1, "dL": 0.1, "cL": 0.01, "mL": 0.001}


def conv(qte, unite):
    v, u = qte.rsplit(" ", 1)
    return f"{qte} = ☐☐ {unite}", [fmt(nb(v) * UNITES[u] / UNITES[unite])]


def vers_fraction(dec, den):
    """« 0,25 = ☐/100 » → 25"""
    return f"{dec} = ☐/{den}", [fmt(round(nb(dec) * den, 6))]


def vers_decimal(fr):
    """« 37/100 = ☐☐ » → 0,37"""
    return f"{fr} = ☐☐", [fmt(Fraction(fr))]


def mixte(n, dn):
    """« 7/4 = 1 + ☐/4 » → 3"""
    return f"{n}/{dn} = {n // dn} + ☐/{dn}", [str(n % dn)]


def entier_de(n, dn):
    """« 9/2 = ☐ + 1/2 » → 4"""
    return f"{n}/{dn} = ☐ + {n % dn}/{dn}", [str(n // dn)]


def encadre(n, dn):
    return f"☐ < {n}/{dn} < ☐", [str(n // dn), str(n // dn + 1)]


def op_frac(g, signe, dr):
    """« 3/8 + 2/8 = ☐/8 », « 3 × 2/5 = ☐/5 » : le résultat sur le plus grand dénominateur."""
    a_, b_ = Fraction(g), Fraction(dr)
    r = {"+": a_ + b_, "−": a_ - b_, "×": a_ * b_}[signe]
    den = max(int(t.split("/")[1]) for t in (g, dr) if "/" in t)
    num = r * den
    assert num.denominator == 1
    return f"{g} {signe} {dr} = ☐/{den}", [str(num.numerator)]


def duree_en_min(h, m=0):
    t = f"{h} h" + (f" {m} min" if m else "")
    return f"{t} = ☐☐ min", [str(60 * h + m)]


def min_en_h(m):
    return f"{m} min = ☐ h ☐ min", [str(m // 60), str(m % 60)]


def arrondi(v):
    return f"{v} → ☐☐", [fmt(math.floor(nb(v) + 0.5))]


def code(mot, cle, *calculs): return {"type": "code", "mot": mot, "cle": cle, "calculs": list(calculs)}
def posees(mult, div): return {"type": "posees2", "mult": mult, "div": div}
def tableau_prop(titres, k, haut, bas, **kw): return {"type": "tableau", "titres": titres, "k": k, "haut": haut, "bas": bas, **kw}
def figures(*f): return {"type": "figures", "figures": list(f)}
def symetrie(*sprite, **kw): return {"type": "symetrie_axe", "sprite": list(sprite), **kw}
def angles(*a): return {"type": "angles", "angles": list(a)}
def choix(consigne, *items, **kw): return {"type": "choix", "consigne": consigne, "items": list(items), **kw}
def entoure(consigne, *items, **kw): return {"type": "entoure", "consigne": consigne, "items": list(items), **kw}
def relier(consigne, *paires, graine=3): return {"type": "relier_mots", "consigne": consigne, "paires": list(paires), "graine": graine}


def diagramme(consigne, unite, pas, barres, *questions):
    """questions : (texte avec ☐☐, fonction des valeurs → réponse)."""
    v = dict(barres)
    return {"type": "diagramme", "consigne": consigne, "unite": unite, "pas": pas, "barres": barres,
            "questions": [(s, [fmt(f(v))]) for s, f in questions]}


def probleme(picto, texte, unite, rep):
    """Un problème : la réponse est une EXPRESSION Python calculée ici."""
    r = fmt(rep)
    if unite == "€" and "," in r:  # 6,5 € s'écrit 6,50 €
        r = f"{rep:.2f}".replace(".", ",")
    return trous((f"Réponse : ☐☐ {unite}", [r]), cols=1, consigne="Je lis, je calcule, je réponds.",
                 picto=picto, matiere="probleme", texte=texte)


def couper(d, texte, f, largeur):
    """Comme S6.couper, mais l'espace insécable ne coupe pas (« parcourt-il ? »)."""
    out, ligne = [], ""
    for mot in texte.split(" "):
        essai = (ligne + " " + mot).strip(" ")
        if d.textlength(essai, font=f) > largeur and ligne:
            out.append(ligne)
            ligne = mot
        else:
            ligne = essai
    return out + [ligne]


def act_probleme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "probleme", a["num"], a["consigne"], a["picto"])
    ft = police("comicbd.ttf", 74)
    x0 = MARGE + 90
    morceaux = couper(d, a["texte"], ft, W - 2 * MARGE - 180)
    total = 98 * len(morceaux) + 50 + 140
    y = haut + max(5, (bas - haut - total) / 2)
    for l in morceaux:
        d.text((x0, y), l, font=ft, fill=NAVY)
        y += 98
    s, rep = a["items"][0]
    expr(d, x0, y + 50 + 70, s, "ariblk.ttf", 80, rep=rep)


N.ACTIVITES["probleme_cm2"] = (act_probleme, lambda a: 520 + 98 * math.ceil(len(a["texte"]) / 44))


def pb(picto, texte, unite, rep):
    texte = re.sub(r" ([?!:;])", lambda m: NBSP + m.group(1), texte)
    a = probleme(picto, texte, unite, rep)
    a["type"] = "probleme_cm2"
    return a


def phrase(texte, question, *choix_, bon=0): return CP.phrase(texte, question, *choix_, bon=bon)


def chance(billes, couleur):
    """« Bleue : ☐ chance(s) sur ☐ », calculé depuis le sac."""
    total = sum(n for _, n in billes)
    return ("chance", couleur.capitalize(), (dict(billes).get(couleur, 0), total))


# ── LES 15 JOURS : 3 missions de 5 jours ──────────────────────────────────────
SEMAINES = {1: ("Agent secret", "🕵️"), 2: ("Le grand tournoi", "🏆"), 3: ("Expédition 6e", "🚀")}


def JD(sem, jour, succes, *acts):
    j = N.J(sem, jour, f"Succès à débloquer : {succes} !", *acts)
    j["decor"] = SEMAINES[sem][1]
    j["badge"] = succes
    return j


N.COULEUR_MATIERE.setdefault("probleme", ((2, 132, 199), (224, 244, 254)))

BARRES_MSG = [("lun", 12), ("mar", 8), ("mer", 15), ("jeu", 6), ("ven", 10)]
BARRES_BUTS = [("Lina", 9), ("Sami", 14), ("Noé", 7), ("Inès", 12)]
SAC_EXPE = [("rouge", 3), ("bleue", 2)]

JOURS = [
    # ── Mission 1 : agent secret ──
    JD(1, 1, "l'agent en formation",
       code("SECRET", {"1 000": "S", "9": "E", "100": "C", "72": "R", "25": "T", "48": "A", "15": "O",
                       "60": "N", "7": "I", "120": "P"},
            "250 × 4", "81 ÷ 9", "25 × 4", "8 × 9", "45 ÷ 5", "100 ÷ 4"),
       trous(compare("1 250 000", "1 205 000"), compare("99 999", "100 000"),
             compare("4 030 500", "4 300 050"), compare("807 000", "870 000"),
             cols=1, consigne="J'écris <, > ou = entre les deux nombres.", picto="🐊", taille=80),
       choix("Je choisis : a ou à ? et ou est ?",
             ("L'agent ___ trouvé un message.", ["a", "à"], 0),
             ("Il part ___ Londres ce soir.", ["a", "à"], 1),
             ("Le code ___ très difficile.", ["et", "est"], 1),
             ("Elle prend sa loupe ___ son carnet.", ["et", "est"], 0))),
    JD(1, 2, "le décodeur",
       S6.droite(2, 3, 0.1, [2, 2.5, 3], (2.3, "🔑"), (2.8, "💎"),
                 consigne="Le coffre-fort : j'écris le nombre de chaque objet."),
       trous(vers_fraction("0,7", 10), vers_fraction("0,25", 100), vers_decimal("3/10"),
             vers_decimal("45/100"), vers_fraction("1,6", 10), vers_decimal("7/100"),
             consigne="Fractions décimales et nombres à virgule.", picto="🔢"),
       entoure("J'entoure le verbe conjugué.",
               ("L'espion ouvre la porte en silence.", ["ouvre"]),
               ("Nous cherchons un indice dans le parc.", ["cherchons"]),
               ("Les agents partiront demain matin.", ["partiront"]),
               ("Tu écris un message codé.", ["écris"]))),
    JD(1, 3, "le calculateur",
       posees((234, 26), (756, 4)),
       calc("3,5 × 10", "0,42 × 100", "27 ÷ 10", "6,8 ÷ 100", "1,25 × 1 000", "450 ÷ 100",
            consigne="× et ÷ par 10, 100, 1 000.", rappel="× 10 : chaque chiffre devient 10 fois plus grand."),
       phrase("Mila reçoit un message : « Rendez-vous à midi sous le grand chêne ». Elle arrive à midi pile. "
              "Sous le chêne, une boîte l'attend.",
              "Où est la boîte ?", "sous le chêne", "dans le parc", "à la gare")),
    JD(1, 4, "l'enquêteur",
       diagramme("Messages interceptés : je lis le diagramme.", "messages", 2, BARRES_MSG,
                 ("Mercredi : ☐☐ messages", lambda v: v["mer"]),
                 ("Le lundi et le jeudi : ☐☐", lambda v: v["lun"] + v["jeu"]),
                 ("Toute la semaine : ☐☐", lambda v: sum(v.values())),
                 ("Mercredi − mardi = ☐☐", lambda v: v["mer"] - v["mar"])),
       S6.lis(("disque", 3, 8), ("batterie", 2, 5), ("disque", 5, 6)),
       choix("Hier ou demain ? J'entoure le bon verbe.",
             ("Hier, l'agent ___ une piste.", ["suivait", "suivra"], 0),
             ("Demain, nous ___ le code.", ["trouvions", "trouverons"], 1),
             ("L'an dernier, tu ___ à Paris.", ["vivais", "vivras"], 0),
             ("Bientôt, ils ___ la vérité.", ["savaient", "sauront"], 1))),
    JD(1, 5, "l'agent confirmé",
       symetrie("....bb", "...bbb", "..bboo", "..bbbb", "...bbb", "....bb", "......",
                consigne="Le badge secret : je le complète par symétrie."),
       pb("🏃", "Pour s'entraîner, un agent fait 3 tours d'un parc. Un tour mesure 1,2 km. "
               "Quelle distance parcourt-il ?", "km", 3 * 1.2),
       relier("Je relie les mots qui veulent dire la même chose.",
              ("caché", "secret"), ("commencer", "débuter"), ("content", "joyeux"), ("regarder", "observer"),
              graine=4)),
    # ── Mission 2 : le grand tournoi ──
    JD(2, 1, "le sélectionné",
       tableau_prop(("Nombre de joueurs", "Eau (en litres)"), 1.5, [1, 2, 4, None], [1.5, None, None, 15],
                    picto="💧"),
       trous(conv("1,5 km", "m"), conv("350 cm", "m"), conv("2 kg", "g"), conv("1 500 g", "kg"),
             conv("1 L", "cL"), conv("45 mm", "cm"), consigne="Je convertis.", picto="📏"),
       phrase("Le match de basket commence à 15 h. L'équipe de Jade perd à la mi-temps, "
              "mais elle gagne à la fin grâce à un panier de Tom.",
              "Qui gagne le match ?", "l'équipe de Jade", "l'autre équipe")),
    JD(2, 2, "le stratège",
       trous(mixte(7, 4), mixte(11, 5), entier_de(9, 2), encadre(17, 5),
             consigne="Les fractions plus grandes que 1.", picto="🍕",
             rappel="7/4 = 4/4 + 3/4 = 1 + 3/4 (4 quarts font 1)."),
       angles(50, 90, 140, 25),
       entoure("J'entoure le sujet du verbe.",
               ("Le gardien plonge vers le ballon.", ["Le gardien"]),
               ("Mes amis jouent au tennis.", ["Mes amis"]),
               ("Chaque matin, Lou court au stade.", ["Lou"]),
               ("Nous gagnons la finale !", ["Nous"]))),
    JD(2, 3, "le gamer",
       code("BONUS", {"4": "B", "9,5": "O", "0,8": "N", "12": "U", "3": "S", "6": "A", "1,5": "E", "20": "X"},
            "2,5 + 1,5", "10 − 0,5", "0,4 × 2", "1,2 × 10", "6 ÷ 2"),
       calc("50 % de 40", "10 % de 300", "25 % de 60", "75 % de 200",
            consigne="Les pourcentages du jeu.", rappel="50 % = la moitié ; 25 % = le quart ; 10 % = le dixième."),
       choix("Je choisis le bon mot.",
             ("___ est le ballon ?", ["Ou", "Où"], 1),
             ("Tu préfères le foot ___ le basket ?", ["ou", "où"], 0),
             ("Le joueur range ___ maillot.", ["son", "sont"], 0),
             ("Les arbitres ___ en retard.", ["son", "sont"], 1))),
    JD(2, 4, "le buteur",
       figures(("grille", [(0, 0), (1, 0), (0, 1), (1, 1), (0, 2), (1, 2), (2, 2), (3, 2)]),
               ("cotes", 8, 5, "⚽")),
       trous(compare("2,5", "2,45"), compare("0,8", "0,80"), compare("3,09", "3,1"), compare("12,7", "12,07"),
             consigne="J'écris <, > ou =.", picto="🐊"),
       relier("Je relie chaque mot à son contraire.",
              ("gagner", "perdre"), ("rapide", "lent"), ("allumer", "éteindre"), ("monter", "descendre"),
              graine=11)),
    JD(2, 5, "le champion du tournoi",
       trous(duree_en_min(1, 30), duree_en_min(3, 15), min_en_h(200), min_en_h(90),
             consigne="Les durées du tournoi.", picto="⏱️", rappel="1 h = 60 min."),
       pb("🎟️", "Un ticket coûte 4,50 €. Léo en achète 3 et paie avec un billet de 20 €. "
                "Combien lui rend-on ?", "€", 20 - 3 * 4.5),
       phrase("Après la finale, les deux équipes se serrent la main. Le capitaine reçoit la coupe "
              "et la montre au public.",
              "Que fait le capitaine ?", "il montre la coupe", "il pleure")),
    # ── Mission 3 : expédition 6e ──
    JD(3, 1, "l'explorateur",
       pb("🗺️", "Sur la carte, 1 cm représente 5 km. Le camp est à 7 cm du lac sur la carte. "
                "Quelle est la vraie distance ?", "km", 7 * 5),
       calc("3/4 de 20", "2/5 de 30", "1/3 de 60", "7/10 de 50",
            consigne="La fraction d'une quantité.", picto="🎒",
            rappel="2/5 de 30 : je partage 30 en 5 (ça fait 6), je prends 2 parts : 12."),
       choix("J'accorde : j'entoure le bon mot.",
             ("Des montagnes ___ nous attendent.", ["enneigé", "enneigées"], 1),
             ("Après la marche, Zoé est ___.", ["fatiguée", "fatigué"], 0),
             ("Les explorateurs ___ le camp.", ["quitte", "quittent"], 1),
             ("Nous ___ le sommet au loin.", ["voyons", "voient"], 0))),
    JD(3, 2, "le cartographe",
       S6.scratch("Le drone : je trace le chemin du programme.", (1, 1), S6.DRAPEAU,
                  ("repeter", 2, [S6.AV(4), S6.TD, S6.AV(2), S6.TD])),
       trous(arrondi("7,6"), arrondi("12,3"), arrondi("4,49"), arrondi("19,82"),
             consigne="J'arrondis à l'unité.", picto="🎯", rappel="7,6 est plus près de 8 que de 7."),
       choix("Passé ou futur ? J'entoure le bon verbe.",
             ("Hier, Léo ___ la carte.", ["a dessiné", "dessinera"], 0),
             ("Demain, tu ___ ta boussole.", ["as pris", "prendras"], 1),
             ("Hier soir, nous ___ au camp.", ["sommes arrivés", "arrivons"], 0))),
    JD(3, 3, "le chef d'expédition",
       tableau_prop(("Nombre de personnes", "Farine (en g)"), 62.5, [4, 8, 2, 6], [250, None, None, None],
                    consigne="La pâte à crêpes : je complète le tableau.", picto="🥞",
                    rappel="Astuce : pour 2 personnes, c'est la moitié de pour 4."),
       S6.proba("sac", S6.SAC, ("choix", "Elle est rouge :", "possible"), ("choix", "Elle est verte :", "impossible"),
                chance(SAC_EXPE, "bleue"), billes=SAC_EXPE),
       entoure("J'entoure les noms communs.",
               ("Le guide prépare la tente.", ["guide", "tente"]),
               ("Un aigle survole la vallée.", ["aigle", "vallée"]),
               ("Ma sœur range sa lampe.", ["sœur", "lampe"]))),
    JD(3, 4, "le savant",
       S6.solides(["cube", "pavé", "cylindre", "pyramide", "boule"], ["pyramide", "boule", "cube", "cylindre", "pave"]),
       trous(op_frac("3/8", "+", "2/8"), op_frac("7/10", "−", "4/10"), op_frac("1/2", "+", "3/4"),
             op_frac("3", "×", "2/5"), consigne="Je calcule avec les fractions.", picto="🧪"),
       phrase("Au collège, Adam découvre son emploi du temps. Le lundi, il a maths à 8 h, puis "
              "sciences. Il a hâte de faire des expériences.",
              "Quelle matière a-t-il à 8 h ?", "les maths", "les sciences")),
    JD(3, 5, "prêt pour la 6e",
       code("COLLEGE", {"6": "C", "1": "O", "12": "L", "2,5": "E", "30": "G", "8": "A", "100": "S", "0,5": "U"},
            "3/4 de 8", "0,25 × 4", "4 × 3", "48 ÷ 4", "1,5 + 1", "60 ÷ 2", "5 ÷ 2"),
       pb("🎒", "Pour la rentrée, Sami achète 4 cahiers à 1,25 € et une trousse à 6 €. "
                "Combien paie-t-il en tout ?", "€", 4 * 1.25 + 6),
       choix("Dernier défi : j'entoure le bon mot.",
             ("Les élèves ___ leur cartable.", ["on", "ont"], 1),
             ("En 6e, ___ change de salle.", ["on", "ont"], 0),
             ("L'an prochain, je ___ au collège.", ["serai", "serais"], 0),
             ("Mon frère ___ déjà en 5e.", ["et", "est"], 1))),
]


# ── LES PAGES DE FIERTÉ ───────────────────────────────────────────────────────
def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=BLEU, width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "du CM2", W / 2, 720, police("ariblk.ttf", 170), BLEU)
    for e, x, y, t in [("🕵️", 430, 1150, 230), ("🔐", 2050, 1080, 200), ("⚽", 500, 1660, 180),
                       ("🎮", 1990, 1700, 200), ("🧭", 450, 2170, 190), ("🚀", 2030, 2280, 200)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1450
    N.margo(img, (W - wm.width * hm / wm.height) / 2, 960, hm)
    d.text((MARGE + 60, 2560), "Nom de code de l'agent :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "Mission 6e : 3 missions · 15 jours", W / 2, 2900, police("ariblk.ttf", 76), BLEU)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


def tableau():
    CP.JOURS, CP.SEMAINES = JOURS, {s: (f"mission {nom}", e) for s, (nom, e) in SEMAINES.items()}
    return CP.tableau()


SAIS_FAIRE = {
    1: [("🔢", "Je compare les grands nombres."), ("✏️", "Je pose une multiplication."),
        ("📊", "Je lis un diagramme.")],
    2: [("💧", "Je complète un tableau proportionnel."), ("📐", "Périmètre, aire, angles."),
        ("⏱️", "Je convertis les durées.")],
    3: [("🍕", "Je calcule avec les fractions."), ("🎲", "Impossible, possible, certain ?"),
        ("🎒", "Je suis prêt, prête pour la 6e !")],
}


def fin_de_semaine(s):
    N.SAIS_FAIRE = SAIS_FAIRE
    return N.fin_de_semaine(s)


def diplome():
    img = N.diplome()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, 600, W - MARGE, 760], fill=BLANC)
    texte_centre(d, "du cahier de vacances du CM2", W / 2, 620, police("ariblk.ttf", 92), NAVY)
    d.rectangle([MARGE, 2140, W - MARGE, 2428], fill=BLANC)
    texte_centre(d, "Mission accomplie : 15 jours sur 15 !", W / 2, 2160, police("ariblk.ttf", 92), VERT_FONCE)
    texte_centre(d, "Prêt, prête pour la 6e !", W / 2, 2300, police("ariblk.ttf", 90), VERT_FONCE)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def planches_corrige(faits, premier):
    """CP.planches_corrige allume N.CORRIGE ; les activités du 6e lisent S6.CORRIGE."""
    S6.CORRIGE = True
    try:
        return CP.planches_corrige(faits, premier)
    finally:
        S6.CORRIGE = False


def cahier():
    enr = CP.enregistrer
    pages = [enr(couverture(), "00-couverture"), enr(numero_de_page(tableau(), 2), "01-tableau")]
    faits = []
    for j in JOURS:
        faits.append((len(pages) + 1, j))
        pages.append(enr(numero_de_page(N.page_jour(j), len(pages) + 1), f"s{j['sem']}-j{j['jour']}"))
        if j["jour"] == 5:
            pages.append(enr(numero_de_page(fin_de_semaine(j["sem"]), len(pages) + 1), f"s{j['sem']}-medaille"))
    pages.append(enr(numero_de_page(diplome(), len(pages) + 1, cy=H - 250), "99-diplome"))
    pages.append(enr(CP.page_qr_corrige("cm2", len(pages) + 1), "99-qr-corrige"))
    corr = [enr(f, f"zz-corrige-{i + 1}") for i, f in enumerate(planches_corrige(faits, 1))]
    corr.append(enr(CP.page_coach("cm2", len(corr) + 1), "zz-coach"))
    corr[0].save(SORTIE / "corrige-cm2.pdf", "PDF", resolution=200, quality=80, save_all=True,
                 append_images=corr[1:])
    nom = SORTIE / "mon-cahier-de-vacances-cm2.pdf"
    pages[0].save(nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(nom, len(pages), "pages ;", SORTIE / "corrige-cm2.pdf", len(corr), "pages")


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    if arg:
        corr = arg.endswith("c")
        s, jj = arg.rstrip("c")[1:].split("j")
        j = next(x for x in JOURS if x["sem"] == int(s) and x["jour"] == int(jj))
        N.CORRIGE = S6.CORRIGE = corr
        CP.enregistrer(N.page_jour(j), arg)
    else:
        cahier()
