# « Mon cahier de vacances du CE1 » (CE1 → CE2), au graphisme du cahier du CP.
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Les cahiers PDF (Noël ULIS, CP, 6e) : « ils ont adoré ». Frédéric : « fais-moi
# tous les cahiers de vacances du CP au CM2 comme ça ». Celui-ci = les révisions
# du CE1, pour un élève moyen à fragile : nombres jusqu'à 1 000, additions et
# soustractions posées, doubles et moitiés, × 2 × 5 × 10, euros, heures et
# demi-heures, longueurs en cm, figures, petits problèmes ; en français : sons
# complexes (gn, ill, f/ph, j/g, z/s), accords et homophones, lecture, cursive.
#
# ⭐ Même gabarit (`cahier_noel_ulis` = N) et mêmes pages (`cahier_cp_vacances`
# = CP : couverture, tableau, médailles, diplôme, QR du corrigé, page du Coach).
# Les activités nouvelles sont ici, enregistrées dans N.ACTIVITES ; chacune écrit
# sa réponse EN ROUGE quand N.CORRIGE est vrai, CALCULÉE depuis les données.
# ⭐ Thèmes repris de l'ancien « Vers le CE2 » (l'été des jeux) : la cour, les
# jeux de société, le sport en plein air ; un badge par jour.
# ⛔ La Réunion ≈ 4 % : un seul problème (le volcan).
# ⛔ Écriture : cursive des vidéos, aucun mot à ÉCRIRE avec b j v w x z ni accent.
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_ce1_vacances.py         → le cahier + le corrigé (PDF)
#   python manim/cahier_ce1_vacances.py s2j3    → une seule page (PNG, contrôle)
#   python manim/cahier_ce1_vacances.py s2j3c   → la même page, corrigée
# Sorties : public/cahier-vacances/ce1/mon-cahier-de-vacances-ce1.pdf
#           public/cahier-vacances/ce1/corrige-ce1.pdf

import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_noel_ulis as N  # noqa: E402
import cahier_cp_vacances as CP  # noqa: E402
from cahier_noel_ulis import (  # noqa: E402
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, JAUNE_CLAIR, MARGE, MARGO, NAVY, ORANGE, ROUGE, VERT,
    VERT_FONCE, W, carte, case, emoji, lignes, lire, margo, monnaie, numero_de_page, police, relier,
    texte_centre, tracer,
)

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "ce1"
CLASSE = "ce1"
GRIS = (120, 130, 150)
VIOLET = (124, 58, 237)


def calcule(q):
    """« 245 + 132 » → 377 ; « 4 × 5 » → 20 ; « 30 − 18 » → 12."""
    return int(eval(q.replace("×", "*").replace("÷", "//").replace("−", "-")))  # noqa: S307 (nos données)


def rappel(d, texte, y, x=MARGE + 90):
    d.text((x, y), texte, font=police("arialbd.ttf", 48), fill=GRIS)


# ── LES ACTIVITÉS DU CE1 ──────────────────────────────────────────────────────
def _plaque(d, x, y, s=170):
    d.rectangle([x, y, x + s, y + s], fill=(255, 226, 190), outline=(180, 90, 20), width=4)
    for k in range(1, 10):
        d.line([(x + k * s / 10, y), (x + k * s / 10, y + s)], fill=(214, 140, 70), width=2)
        d.line([(x, y + k * s / 10), (x + s, y + k * s / 10)], fill=(214, 140, 70), width=2)


def _barre(d, x, y, s=170, w=26):
    d.rectangle([x, y, x + w, y + s], fill=(190, 225, 255), outline=(30, 90, 170), width=4)
    for k in range(1, 10):
        d.line([(x, y + k * s / 10), (x + w, y + k * s / 10)], fill=(90, 140, 210), width=2)


def _cube(d, x, y, w=34):
    d.rectangle([x, y, x + w, y + w], fill=(200, 240, 205), outline=(20, 120, 60), width=4)


def act_cdu(img, d, y0, a):
    """Les centaines (plaques), les dizaines (barres), les unités (cubes) : j'écris le nombre."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je compte. J'écris le nombre.", "🧱")
    bas_l = bas - 110
    for (c, dz, u), cy in zip(a["rangees"], lignes(haut, bas_l, len(a["rangees"]))):
        x = MARGE + 90
        for _ in range(c):
            _plaque(d, x, cy - 85)
            x += 190
        x += 30 if c else 0
        for _ in range(dz):
            _barre(d, x, cy - 85)
            x += 42
        x += 40 if dz else 0
        for i in range(u):
            r, k = divmod(i, 5)
            _cube(d, x + k * 48, cy - 70 + r * 56)
        x += 5 * 48
        assert x < W - MARGE - 420, f"{c} {dz} {u} : trop large"
        emoji(img, "👉", W - MARGE - 400, cy, 90)
        case(d, W - MARGE - 320, cy - 85, 260, 170)
        if N.CORRIGE:
            N.ecrit_rouge(d, W - MARGE - 190, cy, 100 * c + 10 * dz + u, 260)
    # La légende : une plaque = 100, une barre = 10, un cube = 1.
    yl = bas - 85
    f = police("arialbd.ttf", 50)
    x = MARGE + 120
    _plaque(d, x, yl, 60)
    d.text((x + 80, yl + 2), "= 100", font=f, fill=GRIS)
    x += 400
    _barre(d, x, yl, 60, 14)
    d.text((x + 34, yl + 2), "= 10", font=f, fill=GRIS)
    x += 330
    _cube(d, x, yl + 18, 24)
    d.text((x + 44, yl + 2), "= 1", font=f, fill=GRIS)


def act_suite(img, d, y0, a):
    """Le train des nombres : je complète les wagons vides."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je complète le train des nombres.", "🚂")
    f = police("ariblk.ttf", 84)
    for (debut, pas_, n, caches), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        pas = (W - 2 * MARGE - 140) / n
        lw = pas - 50
        for i in range(n):
            x = MARGE + 70 + i * pas
            v = debut + i * pas_
            if i in caches:
                case(d, x, cy - 75, lw, 150)
                if N.CORRIGE:
                    N.ecrit_rouge(d, x + lw / 2, cy, v, lw)
            else:
                d.rounded_rectangle([x, cy - 75, x + lw, cy + 75], radius=28, fill=(255, 241, 226),
                                    outline=ORANGE, width=6)
                d.text((x + lw / 2, cy), str(v), font=f, fill=NAVY, anchor="mm")
            if i < n - 1:
                d.line([(x + lw + 6, cy), (x + pas - 6, cy)], fill=NAVY, width=8)


def act_comparer(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "J'écris <, > ou = dans la case.", "🐊")
    paires = a["paires"]
    rangs = math.ceil(len(paires) / 2)
    f = police("ariblk.ttf", 96)
    col = (W - 2 * MARGE) / 2
    c = 150
    ys = lignes(haut, bas - 80, rangs)
    for i, (g, dr) in enumerate(paires):
        r, k = divmod(i, 2)
        cy = ys[r]
        tg, td = str(g), str(dr)
        wn = max(d.textlength(str(v), font=f) for p in paires for v in p)
        w = 2 * wn + c + 80
        x = MARGE + k * col + (col - w) / 2
        d.text((x + wn, cy), tg, font=f, fill=NAVY, anchor="rm")
        x += wn + 40
        case(d, x, cy - c / 2, c, c)
        if N.CORRIGE:
            N.ecrit_rouge(d, x + c / 2, cy, "<" if g < dr else (">" if g > dr else "="), c)
        d.text((x + c + 40, cy), td, font=f, fill=NAVY, anchor="lm")
    rappel(d, "Rappel : la pointe montre le plus petit nombre.  3 < 5", bas - 70)


def _grille(d, x0, y0, cols, rangs, c):
    for i in range(cols + 1):
        d.line([(x0 + i * c, y0), (x0 + i * c, y0 + rangs * c)], fill=(190, 205, 225), width=3)
    for j in range(rangs + 1):
        d.line([(x0, y0 + j * c), (x0 + cols * c, y0 + j * c)], fill=(190, 205, 225), width=3)


def act_posees(img, d, y0, a):
    """Des additions et des soustractions posées en colonnes, sur quadrillage."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je calcule en colonnes.", "✏️")
    ops = a["ops"]
    c = min(125, (bas - haut - 110) / 3.2)
    f = police("ariblk.ttf", round(c * 0.72))
    cols = 4
    gap = 160
    total = len(ops) * cols * c + (len(ops) - 1) * gap
    x = (W - total) / 2
    yg = haut + 20

    def chiffre(cx, cy, t, couleur=NAVY):
        d.text((cx + c / 2, cy + c / 2), t, font=f, fill=couleur, anchor="mm")

    for q in ops:
        g, s, dr = q.split()
        assert max(len(g), len(dr), len(str(calcule(q)))) <= cols - 1, q
        _grille(d, x, yg, cols, 3, c)
        for i, ch in enumerate(reversed(g)):
            chiffre(x + (cols - 1 - i) * c, yg, ch)
        for i, ch in enumerate(reversed(dr)):
            chiffre(x + (cols - 1 - i) * c, yg + c, ch)
        chiffre(x, yg + c, "+" if s == "+" else "−", ORANGE)
        d.line([(x + c * 0.15, yg + 2 * c), (x + cols * c, yg + 2 * c)], fill=NAVY, width=9)
        if N.CORRIGE:
            for i, ch in enumerate(reversed(str(calcule(q)))):
                chiffre(x + (cols - 1 - i) * c, yg + 2 * c, ch, N.ROUGE_CORR)
        x += cols * c + gap
    rappel(d, "Rappel : je commence par les unités, à droite. Je n'oublie pas les retenues.", bas - 70)


def act_double_moitie(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Les doubles et les moitiés.", "⚖️")
    ops = a["ops"]
    rangs = math.ceil(len(ops) / 2)
    col = (W - 2 * MARGE) / 2
    f = police("ariblk.ttf", 72)
    while max(d.textlength(f"la moitié de {n} =", font=f) for _, n in ops) > col - 260:
        f = police("ariblk.ttf", f.size - 3)
    for i, (sorte, n) in enumerate(ops):
        r, k = divmod(i, 2)
        cy = lignes(haut, bas, rangs)[r]
        t = f"le double de {n} =" if sorte == "double" else f"la moitié de {n} ="
        x = MARGE + 70 + k * col
        d.text((x, cy), t, font=f, fill=NAVY, anchor="lm")
        xc = x + d.textlength(t, font=f) + 30
        case(d, xc, cy - 75, 160, 150)
        if N.CORRIGE:
            assert sorte == "double" or n % 2 == 0, n
            N.ecrit_rouge(d, xc + 80, cy, 2 * n if sorte == "double" else n // 2, 160)


def act_groupes(img, d, y0, a):
    """n paquets de k objets : n × k = ☐ (la multiplication qu'on voit)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"],
                      a.get("consigne", "Combien en tout ? Je calcule."), "📦")
    fc = police("ariblk.ttf", 88)
    for (n, k, e), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        t = f"{n} × {k} ="
        x_expr = W - MARGE - 90 - 170 - 30 - d.textlength(t, font=fc)
        # 5 objets en une ligne quand il y a la place ; sinon 3 + 2, comme un dé.
        par_ligne = 5 if k > 5 else (math.ceil(k / 2) if n * k > 12 else k)
        lg = math.ceil(k / par_ligne)
        dispo = x_expr - (MARGE + 80) - 60
        pas = min(78, dispo / (n * (par_ligne + 0.8)))
        x = MARGE + 80
        for _ in range(n):
            bw, bh = par_ligne * pas + 0.5 * pas, lg * pas + 0.5 * pas
            d.rounded_rectangle([x, cy - bh / 2, x + bw, cy + bh / 2], radius=22, fill=BLANC,
                                outline=(180, 90, 20), width=6)
            for i in range(k):
                r, q = divmod(i, par_ligne)
                emoji(img, e, x + 0.25 * pas + (q + 0.5) * pas, cy - bh / 2 + 0.25 * pas + (r + 0.5) * pas, pas * 0.82)
            x += bw + 0.3 * pas
        d.text((x_expr, cy), t, font=fc, fill=NAVY, anchor="lm")
        case(d, W - MARGE - 90 - 170, cy - 85, 170, 170)
        if N.CORRIGE:
            N.ecrit_rouge(d, W - MARGE - 90 - 85, cy, n * k, 170)


def horloge(d, cx, cy, r, h, m):
    """Le cadran du CE1 : la grande aiguille (bleue) montre les minutes."""
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=BLANC, outline=NAVY, width=12)
    f = police("arialbd.ttf", round(r * 0.2))
    for k in range(1, 13):
        an = math.radians(k * 30 - 90)
        d.text((cx + 0.78 * r * math.cos(an), cy + 0.78 * r * math.sin(an)), str(k), font=f, fill=NAVY,
               anchor="mm")
    for k in range(60):
        an = math.radians(k * 6 - 90)
        r0 = 0.93 * r if k % 5 else 0.88 * r
        d.line([(cx + r0 * math.cos(an), cy + r0 * math.sin(an)),
                (cx + 0.97 * r * math.cos(an), cy + 0.97 * r * math.sin(an))], fill=NAVY, width=3)
    an = math.radians(m * 6 - 90)
    d.line([(cx, cy), (cx + 0.72 * r * math.cos(an), cy + 0.72 * r * math.sin(an))], fill=BLEU, width=10)
    an = math.radians(((h % 12) + m / 60) * 30 - 90)
    d.line([(cx, cy), (cx + 0.45 * r * math.cos(an), cy + 0.45 * r * math.sin(an))], fill=ORANGE, width=20)
    d.ellipse([cx - 16, cy - 16, cx + 16, cy + 16], fill=NAVY)


def act_heure(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Quelle heure est-il ?", "⏰")
    n = len(a["heures"])
    pas = (W - 2 * MARGE) / n
    r = min(190, (bas - haut - 300) / 2, pas * 0.34)
    fc = police("ariblk.ttf", 76)
    for i, (h, m, e) in enumerate(a["heures"]):
        cx = MARGE + pas * (i + 0.5)
        cy = haut + r + 10
        horloge(d, cx, cy, r, h, m)
        if e:
            emoji(img, e, cx + r + 55, cy - r * 0.6, 100)
        yb = cy + r + 45
        cw = 140
        x = cx - (2 * cw + 110) / 2
        case(d, x, yb, cw, 150)
        d.text((x + cw + 55, yb + 75), "h", font=fc, fill=NAVY, anchor="mm")
        case(d, x + cw + 110, yb, cw, 150)
        if N.CORRIGE:
            N.ecrit_rouge(d, x + cw / 2, yb + 75, h, cw)
            N.ecrit_rouge(d, x + cw + 110 + cw / 2, yb + 75, f"{m:02d}", cw)
    rappel(d, "Rappel : la petite aiguille (orange) montre l'heure, la grande (bleue) les minutes.", bas - 62)


COULEURS_CRAYON = [(220, 38, 38), (37, 99, 235), (22, 163, 74), (234, 108, 20), (147, 51, 234)]


def act_mesure(img, d, y0, a):
    """Un crayon posé sur la règle, au zéro : combien de centimètres ?"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je mesure avec la règle.", "📏")
    u = 92  # un centimètre
    x0 = MARGE + 140
    fl = police("arialbd.ttf", 44)
    fc = police("ariblk.ttf", 80)
    for i, (L, cy) in enumerate(zip(a["longueurs"], lignes(haut, bas, len(a["longueurs"])))):
        coul = COULEURS_CRAYON[(i + a.get("decal", 0)) % 5]
        yc = cy - 60
        # Le crayon : le bois au bout, la mine pointue, tout juste L cm.
        corps = x0 + (L - 1.2) * u
        d.rectangle([x0, yc - 28, corps, yc + 28], fill=coul, outline=NAVY, width=4)
        d.rectangle([x0, yc - 28, x0 + 40, yc + 28], fill=(240, 160, 170), outline=NAVY, width=4)
        d.polygon([(corps, yc - 28), (x0 + L * u, yc), (corps, yc + 28)], fill=(240, 205, 150), outline=NAVY)
        d.polygon([(x0 + (L - 0.4) * u, yc - 9), (x0 + L * u, yc), (x0 + (L - 0.4) * u, yc + 9)], fill=NAVY)
        # La règle.
        yr = cy - 20
        d.rectangle([x0 - 40, yr, x0 + 15 * u + 40, yr + 120], fill=(255, 246, 200), outline=(170, 130, 30), width=5)
        for k in range(0, 31):
            xx = x0 + k * u / 2
            d.line([(xx, yr), (xx, yr + (38 if k % 2 == 0 else 20))], fill=NAVY, width=4)
            if k % 2 == 0:
                d.text((xx, yr + 76), str(k // 2), font=fl, fill=NAVY, anchor="mm")
        xc = W - MARGE - 400
        case(d, xc, cy - 85, 170, 170)
        d.text((xc + 190, cy), "cm", font=fc, fill=NAVY, anchor="lm")
        if N.CORRIGE:
            N.ecrit_rouge(d, xc + 85, cy, L, 170)


POLYGONES = {"triangle": 3, "carre": 4, "rectangle": 4, "losange": 4, "pentagone": 5, "hexagone": 6}


def _sommets(nom, cx, cy, s):
    if nom == "carre":
        h = s * 0.42
        return [(cx - h, cy - h), (cx + h, cy - h), (cx + h, cy + h), (cx - h, cy + h)]
    if nom == "rectangle":
        return [(cx - s * 0.55, cy - s * 0.3), (cx + s * 0.55, cy - s * 0.3), (cx + s * 0.55, cy + s * 0.3),
                (cx - s * 0.55, cy + s * 0.3)]
    if nom == "losange":
        return [(cx, cy - s * 0.5), (cx + s * 0.34, cy), (cx, cy + s * 0.5), (cx - s * 0.34, cy)]
    n = POLYGONES[nom]
    return [(cx + s / 2 * math.cos(-math.pi / 2 + 2 * math.pi * k / n),
             cy + s / 2 * math.sin(-math.pi / 2 + 2 * math.pi * k / n) + (s * 0.08 if n == 3 else 0))
            for k in range(n)]


def act_cotes(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Combien de côtés ? Je compte.", "forme:triangle")
    n = len(a["formes"])
    pas = (W - 2 * MARGE - 80) / n
    s = min(250, pas * 0.6)
    cy = haut + 20 + s / 2
    fs = police("arialbd.ttf", 52)
    coul = [BLEU, ORANGE, VERT, N.ROSE, VIOLET, ROUGE]
    for i, nom in enumerate(a["formes"]):
        cx = MARGE + 40 + pas * (i + 0.5)
        pts = _sommets(nom, cx, cy, s)
        d.polygon(pts, fill=(255, 255, 255), outline=coul[i % 6], width=12)
        for x, y in pts:
            d.ellipse([x - 9, y - 9, x + 9, y + 9], fill=coul[i % 6])
        yb = cy + s / 2 + 50
        w = 140 + 20 + d.textlength("côtés", font=fs)
        x = cx - w / 2
        case(d, x, yb, 140, 140)
        d.text((x + 160, yb + 70), "côtés", font=fs, fill=NAVY, anchor="lm")
        if N.CORRIGE:
            N.ecrit_rouge(d, x + 70, yb + 70, len(pts), 140)


def act_probleme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je lis, je calcule, je réponds.", a["picto"])
    ft = police("comicbd.ttf", 76)
    x0 = MARGE + 90
    morceaux = CP._couper(d, a["texte"], ft, W - 2 * MARGE - 180)
    # Le texte en haut ; « Mon calcul » et « Réponse » collés au bas de la carte.
    y_rep = bas - 175
    y = y_rep - 160
    assert haut + 100 * len(morceaux) + 20 <= y, f"problème trop serré : {a['texte'][:30]}"
    yt = haut + max(0, (y - haut - 100 * len(morceaux) - 20) / 2)
    for l in morceaux:
        d.text((x0, yt), l, font=ft, fill=NAVY)
        yt += 100
    fa = police("ariblk.ttf", 72)
    d.text((x0, y + 75), "Mon calcul :", font=fa, fill=NAVY, anchor="lm")
    xl = x0 + d.textlength("Mon calcul :", font=fa) + 40
    d.line([(xl, y + 115), (W - MARGE - 90, y + 115)], fill=GRIS_LIGNE, width=6)
    if N.CORRIGE:
        d.text((xl + 20, y + 75), f"{a['calcul']} = {calcule(a['calcul'])}", font=fa, fill=N.ROUGE_CORR,
               anchor="lm")
    y = y_rep
    d.text((x0, y + 85), "Réponse :", font=fa, fill=NAVY, anchor="lm")
    xc = x0 + d.textlength("Réponse :", font=fa) + 40
    case(d, xc, y, 230, 170)
    d.text((xc + 260, y + 85), a["unite"], font=fa, fill=NAVY, anchor="lm")
    if N.CORRIGE:
        N.ecrit_rouge(d, xc + 115, y + 85, calcule(a["calcul"]), 230)


def act_choix(img, d, y0, a):
    """« J'entoure le bon mot » dans une phrase : Le ballon [et / est] rouge."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a.get("consigne", "J'entoure le bon mot."),
                      a.get("picto", "🧐"))
    f = police("comicbd.ttf", 84)
    for (e, avant, choix, bon, apres), cy in zip(a["lignes"], lignes(haut, bas, len(a["lignes"]))):
        x = MARGE + 90
        if e:
            emoji(img, e, x + 70, cy, 130)
            x += 190
        if avant:
            d.text((x, cy), avant, font=f, fill=NAVY, anchor="lm")
            x += d.textlength(avant, font=f) + 45
        for i, m in enumerate(choix):
            lm = d.textlength(m, font=f)
            d.rounded_rectangle([x, cy - 66, x + lm + 60, cy + 66], radius=28, fill=(255, 241, 226),
                                outline=ORANGE, width=5)
            d.text((x + 30, cy - 4), m, font=f, fill=NAVY, anchor="lm")
            if N.CORRIGE and i == bon:
                N.entoure_rouge(d, x - 24, cy - 92, x + lm + 84, cy + 92)
            x += lm + 60
            if i < len(choix) - 1:
                d.text((x + 60, cy), "/", font=f, fill=GRIS, anchor="mm")
                x += 120
        x += 45
        if apres:
            d.text((x, cy), apres, font=f, fill=NAVY, anchor="lm")
            x += d.textlength(apres, font=f)
        assert x < W - MARGE - 40, f"« {avant} … {apres} » trop long"


N.ACTIVITES.update({
    "ce1_cdu": (act_cdu, lambda a: 310 + 250 * len(a["rangees"])),
    "ce1_suite": (act_suite, lambda a: 200 + 210 * len(a["rangees"])),
    "ce1_comparer": (act_comparer, lambda a: 290 + 190 * math.ceil(len(a["paires"]) / 2)),
    "ce1_posees": (act_posees, lambda a: 720),
    "ce1_double_moitie": (act_double_moitie, lambda a: 200 + 200 * math.ceil(len(a["ops"]) / 2)),
    "ce1_groupes": (act_groupes, lambda a: 200 + 260 * len(a["rangees"])),
    "ce1_heure": (act_heure, lambda a: 920),
    "ce1_mesure": (act_mesure, lambda a: 200 + 270 * len(a["longueurs"])),
    "ce1_cotes": (act_cotes, lambda a: 640),
    "ce1_probleme": (act_probleme, lambda a: 620 + 100 * math.ceil(len(a["texte"]) / 46)),
    "ce1_choix": (act_choix, lambda a: 200 + 190 * len(a["lignes"])),
})


def cdu(*r): return {"type": "ce1_cdu", "rangees": list(r)}
def suite(*r): return {"type": "ce1_suite", "rangees": list(r)}
def comparer(*p): return {"type": "ce1_comparer", "paires": list(p)}
def posees(*ops): return {"type": "ce1_posees", "ops": list(ops)}
def doubles(*ops): return {"type": "ce1_double_moitie", "ops": list(ops)}
def groupes(*r, consigne=None): return {"type": "ce1_groupes", "rangees": list(r), **({"consigne": consigne} if consigne else {})}
def heures(*h): return {"type": "ce1_heure", "heures": list(h)}
def mesure(*l, decal=0): return {"type": "ce1_mesure", "longueurs": list(l), "decal": decal}
def cotes(*f): return {"type": "ce1_cotes", "formes": list(f)}
def probleme(picto, texte, calcul, unite): return {"type": "ce1_probleme", "picto": picto, "texte": texte, "calcul": calcul, "unite": unite}
def choix(*l, consigne=None, picto=None):
    a = {"type": "ce1_choix", "lignes": list(l)}
    if consigne:
        a["consigne"] = consigne
    if picto:
        a["picto"] = picto
    return a


calculs, son, phrase = CP.calculs, CP.son, CP.phrase

# Les sons du CE1 (pour le corrigé) : les mots où l'on entend le son.
CP.BONS_SONS.update({
    "gn": {"champignon", "montagne", "araignée", "cygne"},
    "ill": {"papillon", "abeille", "grenouille", "feuille"},
    "f": {"éléphant", "téléphone", "feu", "phoque"},
    "j": {"girafe", "orange", "jus", "pyjama"},
    "z": {"rose", "maison", "zèbre", "fraise"},
})


# ── LES 15 JOURS (thèmes et badges de l'ancien « Vers le CE2 ») ──────────────
SEMAINES = {1: ("Les jeux de la cour", "🪀"), 2: ("Les jeux de société", "🎲"), 3: ("Le sport dehors", "⚽")}
CP.SEMAINES = SEMAINES  # CP.JD, CP.tableau lisent ces semaines-là

JD = CP.JD
ET_EST = "J'entoure « et » ou « est »."
A_A = "J'entoure « a » ou « à »."

JOURS = [
    # ── Semaine 1 : les jeux de la cour — les nombres, + et − ──
    JD(1, 1, "le champion des billes",
       cdu((2, 3, 4), (1, 0, 6), (3, 5, 0)),
       calculs("30 + 40", "25 + 10", "48 + 2", "60 + 7"),
       son("gn", ("🍄", "champignon"), ("🐱", "chat"), ("🏔️", "montagne"), ("🌙", "lune"), ("🕷️", "araignée"),
           ("🦢", "cygne"))),
    JD(1, 2, "l'as de la marelle",
       suite((100, 10, 6, {2, 4}), (300, 100, 6, {2, 5})),
       posees("234 + 152", "341 + 427", "56 + 38"),
       tracer("la marelle", "la marelle", phrase=True)),
    JD(1, 3, "le roi de la corde",
       comparer((345, 354), (608, 680), (99, 100), (512, 215), (430, 430), (707, 770)),
       calculs("100 + 50", "200 + 300", "450 + 50", "600 + 40"),
       phrase("Lou saute à la corde dans la cour. Elle fait vingt sauts sans tomber !",
              "Que fait Lou ?", "de la corde", "du vélo")),
    JD(1, 4, "le compteur de la cour",
       posees("87 − 35", "496 − 253", "75 − 28"),
       probleme("🥐", "Le boulanger fait 45 croissants le matin et 32 croissants le soir. "
                "Combien de croissants fait-il en tout ?", "45 + 32", "croissants"),
       son("ill", ("🦋", "papillon"), ("🐟", "poisson"), ("🐝", "abeille"), ("🚗", "auto"), ("🐸", "grenouille"),
           ("🍃", "feuille"))),
    JD(1, 5, "l'architecte en herbe",
       cotes("triangle", "carre", "pentagone", "rectangle", "hexagone"),
       cdu((4, 2, 1), (2, 9, 3)),
       choix((None, "Le ballon", ["et", "est"], 1, "rouge."), (None, "Lili", ["et", "est"], 0, "Tom jouent."),
             (None, "La cour", ["et", "est"], 1, "grande."), consigne=ET_EST)),
    # ── Semaine 2 : les jeux de société — × 2 × 5 × 10, les euros, l'heure ──
    JD(2, 1, "le maître des dés",
       groupes((3, 5, "🍓"), (4, 2, "🍪"), (2, 10, "🥚")),
       calculs("2 × 3", "2 × 6", "2 × 8", "2 × 10", consigne="Je calcule. × 2, c'est le double."),
       son("f", ("🐘", "éléphant"), ("🐱", "chat"), ("📱", "téléphone"), ("🔥", "feu"), ("🦭", "phoque"),
           ("🌙", "lune"))),
    JD(2, 2, "l'as des cartes",
       calculs("5 × 2", "5 × 4", "10 × 3", "10 × 7", "5 × 6", "10 × 10"),
       monnaie((10, 5, 2), (20, 10, 1, 1), (20, 20, 5)),
       phrase("Tom et Mia jouent aux cartes. Mia gagne la partie et Tom rit.",
              "Qui gagne la partie ?", "Tom", "Mia", bon=1)),
    JD(2, 3, "le champion du plateau",
       heures((3, 0, "🎲"), (7, 30, "🥣"), (10, 30, "🧩")),
       doubles(("double", 15), ("moitié", 20), ("double", 25), ("moitié", 30)),
       tracer("il gagne", "il gagne", phrase=True)),
    JD(2, 4, "le stratège malin",
       probleme("🎲", "Un jeu de société coûte 18 €. Léa a 30 €. "
                "Combien d'euros lui reste-t-il après l'achat ?", "30 − 18", "€"),
       comparer((199, 201), (560, 506), (1000, 999), (340, 430)),
       choix(("🐱", "", ["un", "une"], 0, "chat"), ("🃏", "", ["un", "une"], 1, "carte"),
             ("🎲", "", ["un", "une"], 0, "dé"), consigne="J'entoure « un » ou « une ».", picto="🔤")),
    JD(2, 5, "le détective des nombres",
       suite((50, 5, 6, {2, 4}), (480, 10, 6, {1, 3, 5}), (990, 1, 6, {2, 4})),
       doubles(("double", 40), ("moitié", 50), ("double", 50), ("moitié", 100)),
       son("j", ("🦒", "girafe"), ("🐟", "poisson"), ("🍊", "orange"), ("🧃", "jus"), ("🐄", "vache"),
           ("🌙", "lune"))),
    # ── Semaine 3 : le sport dehors — longueurs, heures, problèmes ──
    JD(3, 1, "le coureur rapide",
       mesure(7, 12, 4),
       posees("125 + 248", "560 − 230", "368 + 29"),
       son("z", ("🌹", "rose"), ("🐍", "serpent"), ("🏠", "maison"), ("🦓", "zèbre"), ("🐟", "poisson"),
           ("🍓", "fraise"))),
    JD(3, 2, "le maître du chrono",
       heures((9, 0, "⚽"), (2, 30, "🏊"), (6, 0, "🚴")),
       probleme("⚽", "Pour le match, il y a 4 équipes de 5 joueurs. Combien de joueurs en tout ?",
                "4 × 5", "joueurs"),
       phrase("Au stade, Nora court trois tours.",
              "Combien de tours fait Nora ?", "trois", "dix")),
    JD(3, 3, "l'as du ballon",
       groupes((4, 5, "⚽"), (3, 10, "🏀"), consigne="Combien de balles ? Je calcule."),
       monnaie((20, 5, 2, 1), (10, 10, 10, 5)),
       choix((None, "Sam", ["a", "à"], 0, "un ballon neuf."), (None, "Je vais", ["a", "à"], 1, "la piscine."),
             (None, "Nina", ["a", "à"], 0, "sept ans."), consigne=A_A)),
    JD(3, 4, "le champion des scores",
       posees("452 + 236", "684 − 352", "93 − 47"),
       comparer((256, 265), (701, 699), (888, 888), (120, 102)),
       choix((None, "Les enfants", ["court", "courent"], 1, "vite."),
             (None, "Le chien", ["saute", "sautent"], 0, "haut."),
             (None, "Mes amis", ["joue", "jouent"], 1, "au foot."),
             consigne="J'entoure le bon mot.", picto="🧐")),
    JD(3, 5, "le héros du CE2",
       mesure(9, 13, decal=2),
       probleme("🌋", "Pour monter au volcan, Malik marche 250 mètres, puis encore 300 mètres. "
                "Combien de mètres a-t-il marché ?", "250 + 300", "m"),
       tracer("le sport")),
]
CP.JOURS = JOURS  # le tableau de réussite lit les badges d'ici


# ── LES PAGES DE FIERTÉ (couverture, médailles, diplôme : celles du CP, au CE1) ─
SAIS_FAIRE = {
    1: [("🧱", "Je lis les nombres jusqu'à 1 000."), ("✏️", "Je calcule en colonnes.")],
    2: [("✖️", "Je calcule × 2, × 5, × 10."), ("⏰", "Je lis l'heure et la demie.")],
    3: [("📏", "Je mesure en centimètres."), ("📖", "Je lis et je résous un problème !")],
}


def couverture():
    """La couverture du CP (même mise en page), au CE1 : les dessins des jeux et du sport."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=VERT, width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "du CE1", W / 2, 720, police("ariblk.ttf", 170), VERT_FONCE)
    for e, x, y, t in [("🪀", 420, 1150, 220), ("🎲", 2050, 1080, 200), ("🧩", 520, 1650, 190),
                       ("⚽", 1980, 1700, 210), ("✏️", 470, 2150, 170), ("📏", 2030, 2280, 190)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1450
    margo(img, (W - wm.width * hm / wm.height) / 2, 960, hm)
    d.text((MARGE + 60, 2560), "Ce cahier appartient à :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "En route vers le CE2 !  3 semaines · 15 jours", W / 2, 2900, police("ariblk.ttf", 72), BLEU)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


def fin_de_semaine(s):
    N.SAIS_FAIRE = SAIS_FAIRE
    return N.fin_de_semaine(s)


def diplome():
    img = N.diplome()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, 600, W - MARGE, 760], fill=BLANC)
    texte_centre(d, "du cahier de vacances du CE1", W / 2, 620, police("ariblk.ttf", 92), NAVY)
    d.rectangle([MARGE, 2285, W - MARGE, 2428], fill=BLANC)
    texte_centre(d, "Je suis prêt, je suis prête pour le CE2 !", W / 2, 2300, police("ariblk.ttf", 84), VERT_FONCE)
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
    pages.append(enregistrer(CP.page_qr_corrige(CLASSE, len(pages) + 1), "99-qr-corrige"))
    # Le corrigé : un PDF À PART, en ligne (numéroté 1, 2, 3…), qui finit par le Coach.
    corr = [enregistrer(f, f"zz-corrige-{i + 1}") for i, f in enumerate(CP.planches_corrige(faits, 1))]
    corr.append(enregistrer(CP.page_coach(CLASSE, len(corr) + 1), "zz-coach"))
    corr[0].save(SORTIE / f"corrige-{CLASSE}.pdf", "PDF", resolution=200, quality=80, save_all=True,
                 append_images=corr[1:])
    nom = SORTIE / f"mon-cahier-de-vacances-{CLASSE}.pdf"
    pages[0].save(nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(nom, len(pages), "pages ;", f"corrigé {len(corr)} pages")


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    if arg:
        corrige = arg.endswith("c")
        s, jj = arg.rstrip("c")[1:].split("j")
        N.CORRIGE = corrige
        enregistrer(N.page_jour(next(x for x in JOURS if x["sem"] == int(s) and x["jour"] == int(jj))), arg)
        N.CORRIGE = False
    else:
        cahier()
