# « Mon cahier de vacances du CE1 » (CE1 → CE2), au graphisme du cahier du CP.
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Les cahiers PDF (Noël ULIS, CP, 6e) : « ils ont adoré ». Frédéric : « fais-moi
# tous les cahiers de vacances du CP au CM2 comme ça », puis « regarde bien les
# notions classe par classe », « et leur âge », « ça doit coller au programme de
# maths de leur classe ». Donc : 100 % MATHS, les révisions du CE1, un élève de
# 7-8 ans moyen à fragile (phrases courtes, beaucoup d'objets dessinés, Ti Margo
# dans les problèmes et sur le quadrillage).
#
# ── LES NOTIONS DU CE1 (lib/tutor-v4/knowledge/maths/ce1/notions.ts, BO 2024) ─
# Nombres      nombre_entier (≤ 1 000 : c/d/u, écrire, comparer) ............ S1J1 S1J3 S1J4 S2J1 S2J4 S3J2 S3J4 S3J5
#              suite_nombre .............................................. S1J2 S2J5
# Calcul       addition_soustraction (posées) ............................ S1J2 S1J4 S3J1 S3J4
#              calcul_mental (sommes, compléments, doubles, moitiés, × 10) S1J1 S1J3 S2J2 S3J3
#              multiplication (addition répétée, tables de 2 et 5) ...... S1J5 S2J1 S2J3
#              division_partage .......................................... S2J1 S3J3
#              fraction (un demi, un tiers, un quart) .................... S2J2 S2J5
#              probleme (parties-tout, multiplicatif, rendre, 2 étapes) .. S1J3 S2J3 S2J4 S3J5
# Grandeurs    longueur (mesurer en cm) .................................. S1J5 S3J1
#              masse (g ou kg) ........................................... S3J1
#              duree (heures, demi-heures) ............................... S2J3 S3J2
#              monnaie ................................................... S2J2 S2J4
# Géométrie    reperage (quadrillage) .................................... S1J2
#              figures_planes (côtés) .................................... S1J4 S3J5
#              solides ................................................... S2J5 S3J4
# Données      donnees (lire un tableau) ................................. S1J5 S3J2
# Informatique algorithmique (déplacements codés) ........................ S2J4 S3J3
# Laissées de côté : droites_segments (tracer à la règle : rien à corriger),
# trier_classer, les ordinaux ; fractions au-delà de 1/4.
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


def _mille(v):
    """1000 → « 1 000 » (l'espace des milliers, comme partout dans le cahier)."""
    return f"{v:,}".replace(",", " ")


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
        tg, td = _mille(g), _mille(dr)
        wn = max(d.textlength(_mille(v), font=f) for p in paires for v in p)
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
    d.line([(cx, cy), (cx + 0.64 * r * math.cos(an), cy + 0.64 * r * math.sin(an))], fill=BLEU, width=10)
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
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je lis la longueur sur la règle dessinée.", "📏")
    # 17/12 : un VRAI centimètre (page de 21 cm = W px). Imprimé « taille réelle », la règle
    # de l'élève donne la même longueur ; « ajuster à la page » réduit un peu, d'où la consigne.
    u = W / 21
    gradue = 13  # la règle s'arrête à 13 cm : la case de la réponse tient à côté
    assert max(a["longueurs"]) <= gradue
    x0 = MARGE + 80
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
        d.rectangle([x0 - 40, yr, x0 + gradue * u + 40, yr + 120], fill=(255, 246, 200), outline=(170, 130, 30), width=5)
        for k in range(0, 2 * gradue + 1):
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
    d.line([(xl, y + 115), (W - MARGE - 400, y + 115)], fill=GRIS_LIGNE, width=6)
    # ⭐ CE1 (7-8 ans) : Ti Margo fait le problème avec l'élève.
    margo(img, W - MARGE - 340, bas - 330, 320, fichier=N.MARGO2)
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
    haut, bas = carte(img, d, y0, y0 + a["h"], a.get("matiere", "maths"), a["num"], a.get("consigne", "J'entoure le bon mot."),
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


def _fraction(d, cx, cy, num, den, f, couleur=NAVY):
    """Une fraction écrite en colonne : le numérateur sur la barre."""
    w = max(d.textlength(str(num), font=f), d.textlength(str(den), font=f)) + 24
    d.text((cx, cy - 10), str(num), font=f, fill=couleur, anchor="ms")
    d.line([(cx - w / 2, cy), (cx + w / 2, cy)], fill=couleur, width=7)
    d.text((cx, cy + 10), str(den), font=f, fill=couleur, anchor="mt")
    return w


def act_fraction(img, d, y0, a):
    """Une pizza ou une tablette partagée en parts égales, une part coloriée :
    j'entoure la bonne fraction (un demi, un tiers, un quart)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Quelle part est coloriée ? J'entoure.", "🍕")
    n = len(a["items"])
    pas = (W - 2 * MARGE) / n
    s = min(270, bas - haut - 330)
    cy = haut + 20 + s / 2
    ff = police("ariblk.ttf", 66)
    for i, (sorte, den) in enumerate(a["items"]):
        cx = MARGE + pas * (i + 0.5)
        if sorte == "pizza":
            d.ellipse([cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2], fill=(255, 236, 200), outline=(180, 90, 20), width=8)
            d.pieslice([cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2], -90, -90 + 360 / den, fill=(249, 115, 22),
                       outline=(180, 90, 20), width=8)
            for k in range(den):
                an = math.radians(-90 + 360 * k / den)
                d.line([(cx, cy), (cx + s / 2 * math.cos(an), cy + s / 2 * math.sin(an))], fill=(180, 90, 20), width=8)
        else:  # la tablette de chocolat, partagée en bandes
            lw, lh = s * 1.25, s * 0.62
            x0 = cx - lw / 2
            for k in range(den):
                d.rectangle([x0 + k * lw / den, cy - lh / 2, x0 + (k + 1) * lw / den, cy + lh / 2],
                            fill=(120, 70, 40) if k == 0 else (235, 215, 195), outline=(80, 45, 20), width=7)
        # Les trois réponses possibles.
        choix_ = [2, 3, 4]
        yb = cy + s / 2 + 115
        for j, c in enumerate(choix_):
            fx = cx + (j - 1) * 170
            _fraction(d, fx, yb, 1, c, ff)
            if N.CORRIGE and c == den:
                N.entoure_rouge(d, fx - 70, yb - 95, fx + 70, yb + 95)
    rappel(d, "Rappel : 1/2 = un demi, 1/3 = un tiers, 1/4 = un quart.", bas - 62)


def act_partage(img, d, y0, a):
    """n objets partagés entre k enfants : chacun en a ☐ (et il en reste ☐ s'il le faut)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je partage. Chacun en a autant.", "🤝")
    fc = police("ariblk.ttf", 70)
    for (n, k, e), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        # En haut : les objets ; en bas : les enfants et la question.
        pas = min(110, (W - 2 * MARGE - 200) / (N.largeur_rangee(n, 1) + 0.5))
        N.rangee(img, [e] * n, MARGE + 100 + pas / 2, cy - 75, pas * 0.85, pas)
        x = MARGE + 100
        for i in range(k):
            emoji(img, ["🧒", "👧", "👦", "🧑", "👱"][i % 5], x + 50, cy + 75, 95)
            x += 110
        t = f"{k} enfants. Chacun a"
        x += 30
        d.text((x, cy + 75), t, font=fc, fill=NAVY, anchor="lm")
        xc = x + d.textlength(t, font=fc) + 30
        case(d, xc, cy + 5, 150, 140)
        if N.CORRIGE:
            assert n % k == 0, (n, k)
            N.ecrit_rouge(d, xc + 75, cy + 75, n // k, 150)


LETTRES = "ABCDEF"
FLECHES = {"→": (1, 0), "←": (-1, 0), "↑": (0, 1), "↓": (0, -1)}


def _fleche(d, cx, cy, sens, t=46, couleur=BLEU):
    dx, dy = FLECHES[sens]
    dy = -dy  # à l'écran, « ↑ » monte
    cx, cy = cx - dx * 11, cy - dy * 11  # la pointe dépasse de 22 : on recentre dans la case
    x1, y1 = cx + dx * t, cy + dy * t
    x0, y0 = cx - dx * t, cy - dy * t
    d.line([(x0, y0), (x1, y1)], fill=couleur, width=14)
    px, py = -dy, dx
    d.polygon([(x1 + dx * 22, y1 + dy * 22), (x1 - dx * 10 + px * 28, y1 - dy * 10 + py * 28),
               (x1 - dx * 10 - px * 28, y1 - dy * 10 - py * 28)], fill=couleur)


def _case_code(col, lig):
    return f"{LETTRES[col]}{lig}"


def act_quadrillage(img, d, y0, a):
    """Le quadrillage A B C… / 1 2 3… : « où est le 🐞 ? » ou bien Ti Margo
    suit les flèches : « où arrive-t-il ? ». Les lignes sont numérotées du bas."""
    chemin = a.get("chemin")
    consigne = "Ti Margo suit les flèches. Où arrive-t-il ?" if chemin else "Où est le dessin ? J'écris sa case."
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], consigne, "🤖" if chemin else "🗺️")
    nc, nl = a.get("taille", (5, 4))
    c = min(150, (bas - haut - 110) / nl)
    gx, gy = MARGE + 170, haut + 20
    fl = police("ariblk.ttf", 56)
    for i in range(nc + 1):
        d.line([(gx + i * c, gy), (gx + i * c, gy + nl * c)], fill=NAVY, width=5)
    for j in range(nl + 1):
        d.line([(gx, gy + j * c), (gx + nc * c, gy + j * c)], fill=NAVY, width=5)
    for i in range(nc):
        d.text((gx + (i + 0.5) * c, gy + nl * c + 50), LETTRES[i], font=fl, fill=ORANGE, anchor="mm")
    for j in range(nl):
        d.text((gx - 55, gy + (nl - j - 0.5) * c), str(j + 1), font=fl, fill=ORANGE, anchor="mm")

    def centre(code):
        col, lig = LETTRES.index(code[0]), int(code[1:])
        return gx + (col + 0.5) * c, gy + (nl - lig + 0.5) * c

    for code, e in a.get("objets", {}).items():
        emoji(img, e, *centre(code), c * 0.72)
    xr = gx + nc * c + 150
    if chemin:
        depart, fleches = chemin
        mx, my = centre(depart)
        m = Image.open(N.MARGO2).convert("RGBA")
        m = m.crop(m.getbbox())
        hm = c * 0.95
        m = m.resize((int(m.width * hm / m.height), int(hm)), Image.LANCZOS)
        img.paste(m, (int(mx - m.width / 2), int(my - hm / 2)), m)
        # Les flèches à suivre, dans des cases, sur deux lignes au plus.
        fp = police("arialbd.ttf", 48)
        d.text((xr, gy + 10), "Le chemin :", font=fp, fill=GRIS)
        for k, s in enumerate(fleches):
            r, q = divmod(k, 5)
            bx, by = xr + q * 125, gy + 90 + r * 125
            d.rounded_rectangle([bx, by, bx + 110, by + 110], radius=18, fill=BLANC, outline=GRIS_LIGNE, width=4)
            _fleche(d, bx + 55, by + 55, s, 26)
        col, lig = LETTRES.index(depart[0]), int(depart[1:])
        for s in fleches:
            col += FLECHES[s][0]
            lig += FLECHES[s][1]
            assert 0 <= col < nc and 1 <= lig <= nl, f"chemin hors du quadrillage : {chemin}"
        reponses = [(None, _case_code(col, lig))]
        yq = gy + 90 + 125 * math.ceil(len(fleches) / 5) + 60
    else:
        reponses = [(e, code) for code, e in a["objets"].items() if e in a["questions"]]
        yq = gy + 10
    fq = police("ariblk.ttf", 70)
    for k, (e, code) in enumerate(reponses):
        y = yq + k * 190
        x = xr
        if e:
            emoji(img, e, x + 60, y + 75, 110)
            x += 140
            t = "est en"
        else:
            t = "Il arrive en"
        d.text((x, y + 75), t, font=fq, fill=NAVY, anchor="lm")
        xc = x + d.textlength(t, font=fq) + 30
        case(d, xc, y, 190, 150)
        if N.CORRIGE:
            N.ecrit_rouge(d, xc + 95, y + 75, code, 190)


def act_donnees(img, d, y0, a):
    """Un tableau : chaque ⚽ = un but. Combien pour chacun ? J'entoure le gagnant."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], "📊")
    fl = police("ariblk.ttf", 66)
    fn = police("arialbd.ttf", 50)
    e = a["emoji"]
    lignes_ = a["lignes"]
    x0, x1 = MARGE + 90, W - MARGE - 90
    xn, xc = x0 + 300, x1 - 320
    hl = min(170, (bas - haut - 90) / len(lignes_))
    y = haut + 10
    d.rounded_rectangle([x0, y, x1, y + 80], radius=16, fill=(255, 241, 226), outline=ORANGE, width=4)
    d.text((x0 + 150, y + 40), "Prénom", font=fn, fill=NAVY, anchor="mm")
    d.text(((xn + xc) / 2, y + 40), a["titre"], font=fn, fill=NAVY, anchor="mm")
    d.text(((xc + x1) / 2, y + 40), "Combien ?", font=fn, fill=NAVY, anchor="mm")
    y += 80
    maxi = max(n for _, n in lignes_)
    assert sum(1 for _, n in lignes_ if n == maxi) == 1, "un seul gagnant"
    for nom, n in lignes_:
        d.rectangle([x0, y, x1, y + hl], outline=GRIS_LIGNE, width=4)
        d.line([(xn, y), (xn, y + hl)], fill=GRIS_LIGNE, width=4)
        d.line([(xc, y), (xc, y + hl)], fill=GRIS_LIGNE, width=4)
        d.text((x0 + 150, y + hl / 2), nom, font=fl, fill=NAVY, anchor="mm")
        if N.CORRIGE and n == maxi:
            lw = d.textlength(nom, font=fl)
            N.entoure_rouge(d, x0 + 150 - lw / 2 - 40, y + 8, x0 + 150 + lw / 2 + 40, y + hl - 8)
        N.rangee(img, [e] * n, xn + 40 + 45, y + hl / 2, min(80, hl * 0.6), 95)
        case(d, xc + 90, y + (hl - 130) / 2, 140, 130)
        if N.CORRIGE:
            N.ecrit_rouge(d, xc + 160, y + hl / 2, n, 140)
        y += hl


def _pave(img, cx, cy, t):
    """Une boîte nettement ALLONGÉE (l'emoji 📦 est un cube : deux réponses possibles pour « cube »)."""
    d = ImageDraw.Draw(img)
    lg, h, p = t * 1.45, t * 0.48, t * 0.3  # longueur, hauteur, fuite
    x0, y0 = cx - (lg + p) / 2, cy - (h - p) / 2
    x1, y1 = x0 + lg, y0 + h
    bord = (120, 70, 20)
    d.polygon([(x0, y0), (x0 + p, y0 - p), (x1 + p, y0 - p), (x1, y0)], fill=(246, 205, 140), outline=bord, width=5)
    d.polygon([(x1, y0), (x1 + p, y0 - p), (x1 + p, y1 - p), (x1, y1)], fill=(205, 140, 70), outline=bord, width=5)
    d.rectangle([x0, y0, x1, y1], fill=(230, 170, 95), outline=bord, width=5)


def act_relier_maths(img, d, y0, a):
    """« Je relie » (solides…) : le relier du cahier de Noël, dans une carte de maths."""
    fort, emoji_noel = N.COULEUR_MATIERE["francais"], N.emoji
    N.COULEUR_MATIERE["francais"] = N.COULEUR_MATIERE["maths"]
    N.emoji = lambda im, e, cx, cy, t: _pave(im, cx, cy, t) if e == "pave" else emoji_noel(im, e, cx, cy, t)
    try:
        N.act_relier(img, d, y0, a)
    finally:
        N.COULEUR_MATIERE["francais"], N.emoji = fort, emoji_noel
    d2 = ImageDraw.Draw(img)
    # La consigne du Noël parle de « mot » et de « dessin » : on la remplace.
    d2.rectangle([MARGE + 320, y0 + 40, W - MARGE - 20, y0 + 165], fill=N.COULEUR_MATIERE["maths"][1])
    f = police("ariblk.ttf", 76)
    d2.text((MARGE + 330, y0 + 55), a["consigne"], font=f, fill=NAVY)


def _resoudre(q):
    """« 40 + ? = 100 » → 60 (on essaie tous les nombres de 0 à 1 000)."""
    g, dr = q.split("=")
    for x in range(1001):
        if calcule(g.replace("?", str(x))) == calcule(dr.replace("?", str(x))):
            return x
    raise ValueError(q)


def act_trous(img, d, y0, a):
    """Le nombre qui manque : 40 + ☐ = 100."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a.get("consigne", "Je trouve le nombre qui manque."), "🔎")
    ops = a["ops"]
    rangs = math.ceil(len(ops) / 2)
    col = (W - 2 * MARGE) / 2
    f = police("ariblk.ttf", 84)
    for i, q in enumerate(ops):
        r, k = divmod(i, 2)
        cy = lignes(haut, bas, rangs)[r]
        x = MARGE + 80 + k * col
        for tok in q.split():
            if tok == "?":
                case(d, x, cy - 75, 160, 150)
                if N.CORRIGE:
                    N.ecrit_rouge(d, x + 80, cy, _resoudre(q), 160)
                x += 160 + 25
            else:
                d.text((x, cy), tok, font=f, fill=NAVY, anchor="lm")
                x += d.textlength(tok, font=f) + 25
        assert x < MARGE + (k + 1) * col, q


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
    "ce1_fraction": (act_fraction, lambda a: 830),
    "ce1_partage": (act_partage, lambda a: 200 + 330 * len(a["rangees"])),
    "ce1_quadrillage": (act_quadrillage, lambda a: 250 + 150 * a.get("taille", (5, 4))[1] + 80),
    "ce1_donnees": (act_donnees, lambda a: 310 + 160 * len(a["lignes"])),
    "ce1_relier": (act_relier_maths, lambda a: 220 + 190 * len(a["paires"])),
    "ce1_trous": (act_trous, lambda a: 200 + 200 * math.ceil(len(a["ops"]) / 2)),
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


calculs, chiffres = CP.calculs, CP.chiffres


def trous(*ops, consigne=None): return {"type": "ce1_trous", "ops": list(ops), **({"consigne": consigne} if consigne else {})}
def fractions(*it): return {"type": "ce1_fraction", "items": list(it)}
def partage(*r): return {"type": "ce1_partage", "rangees": list(r)}
def quadrillage(objets, questions=(), chemin=None): return {"type": "ce1_quadrillage", "objets": objets, "questions": list(questions), "chemin": chemin}
def donnees(titre, e, *l, consigne="Je compte. J'entoure qui en a le plus."): return {"type": "ce1_donnees", "titre": titre, "emoji": e, "lignes": list(l), "consigne": consigne}
def solides(*p, graine=3): return {"type": "ce1_relier", "paires": list(p), "graine": graine, "consigne": "Je relie le solide à son nom."}


MASSES = "J'entoure la bonne unité : g ou kg."


# ── LES 15 JOURS (thèmes et badges de l'ancien « Vers le CE2 ») ──────────────
# 100 % maths (« ça doit coller au programme de maths de leur classe ») ; au-dessus
# de chaque jour, les notions de notions.ts visées.
SEMAINES = {1: ("Les jeux de la cour", "🪀"), 2: ("Les jeux de société", "🎲"), 3: ("Le sport dehors", "⚽")}
CP.SEMAINES = SEMAINES  # CP.JD, CP.tableau lisent ces semaines-là

JD = CP.JD

JOURS = [
    # ── Semaine 1 : les jeux de la cour — les nombres, + et − ──
    # nombre_entier (centaines, dizaines, unités) · écrire les nombres · calcul_mental
    JD(1, 1, "le champion des billes",
       cdu((2, 3, 4), (1, 0, 6), (3, 5, 0)),
       chiffres("125", "308"),
       calculs("30 + 40", "25 + 10", "48 + 2", "60 + 7")),
    # suite_nombre · addition_soustraction (addition posée) · reperage
    JD(1, 2, "l'as de la marelle",
       suite((100, 10, 6, {2, 4}), (300, 100, 6, {2, 5})),
       posees("234 + 152", "341 + 427", "56 + 38"),
       quadrillage({"B3": "🐞", "D1": "⚽", "E4": "🪀", "A2": "🍎"}, ("🐞", "⚽", "🪀"))),
    # nombre_entier (comparer) · calcul_mental (compléments) · probleme (parties-tout)
    JD(1, 3, "le roi de la corde",
       comparer((345, 354), (608, 680), (99, 100), (512, 215), (430, 430), (707, 770)),
       trous("40 + ? = 100", "70 + ? = 100", "35 + ? = 40", "? + 20 = 50"),
       probleme("🔵", "Ti Margo a 45 billes. Il gagne 32 billes. Combien de billes a-t-il maintenant ?",
                "45 + 32", "billes")),
    # addition_soustraction (soustraction posée) · écrire les nombres · figures_planes
    JD(1, 4, "le compteur de la cour",
       posees("87 − 35", "496 − 253", "75 − 28"),
       chiffres("470", "999"),
       cotes("triangle", "carre", "pentagone", "rectangle", "hexagone")),
    # multiplication (addition répétée) · donnees (tableau) · longueur (mesurer en cm)
    JD(1, 5, "l'architecte en herbe",
       groupes((3, 5, "🍓"), (4, 2, "🍪")),
       donnees("Les billes gagnées", "🔵", ("Léo", 5), ("Mia", 7), ("Sam", 3)),
       mesure(7, 12)),
    # ── Semaine 2 : les jeux de société — × et ÷, fractions, euros, heures ──
    # multiplication (tables de 2 et de 5) · division_partage · écrire les nombres
    JD(2, 1, "le maître des dés",
       calculs("2 × 7", "5 × 3", "2 × 9", "5 × 5", "5 × 8", "2 × 4", consigne="Les tables de 2 et de 5."),
       partage((12, 3, "🍬"), (10, 2, "🍪")),
       chiffres("560", "702")),
    # fraction (demi, tiers, quart) · monnaie · calcul_mental (doubles et moitiés)
    JD(2, 2, "l'as des cartes",
       fractions(("pizza", 2), ("tablette", 4), ("pizza", 3)),
       monnaie((10, 5, 2), (20, 10, 1, 1), (20, 20, 5)),
       doubles(("double", 15), ("moitié", 20), ("double", 25), ("moitié", 30))),
    # duree (heures et demies) · multiplication · probleme (multiplicatif)
    JD(2, 3, "le champion du plateau",
       heures((3, 0, "🎲"), (7, 30, "🥣"), (10, 30, "🧩")),
       groupes((2, 10, "🥚"), (3, 5, "🎲")),
       probleme("🎲", "Un jeu a 4 dés. Combien de dés dans 5 jeux ?", "5 × 4", "dés")),
    # monnaie + probleme (rendre) · algorithmique (déplacements codés) · nombre_entier (comparer)
    JD(2, 4, "le stratège malin",
       probleme("💶", "Ti Margo a 50 €. Il achète un jeu à 35 €. Combien d'euros lui reste-t-il ?",
                "50 − 35", "€"),
       quadrillage({"D3": "🎲", "B4": "🧩", "E1": "🃏"}, chemin=("A1", "→→↑↑→")),
       comparer((199, 201), (560, 506), (1000, 999), (340, 430))),
    # fraction · suite_nombre · solides
    JD(2, 5, "le détective des nombres",
       fractions(("tablette", 3), ("pizza", 4), ("tablette", 2)),
       suite((50, 5, 6, {2, 4}), (480, 10, 6, {1, 3, 5}), (990, 1, 6, {2, 4})),
       solides(("cube", "🎲"), ("boule", "⚽"), ("cylindre", "🥫"))),
    # ── Semaine 3 : le sport dehors — mesures, problèmes, géométrie ──
    # longueur · addition_soustraction posées · masse (g ou kg)
    JD(3, 1, "le coureur rapide",
       mesure(9, 4, 11),
       posees("125 + 248", "560 − 230", "368 + 29"),
       choix(("🍎", "Une pomme : 150", ["g", "kg"], 0, ""), ("🍉", "Une pastèque : 3", ["g", "kg"], 1, ""),
             ("🐶", "Un chien : 12", ["g", "kg"], 1, ""), consigne=MASSES, picto="⚖️")),
    # duree · donnees · écrire les nombres
    JD(3, 2, "le maître du chrono",
       heures((9, 0, "⚽"), (2, 30, "🏊"), (6, 0, "🚴")),
       donnees("Les buts du match", "⚽", ("Nora", 4), ("Tom", 6), ("Lina", 2)),
       chiffres("215", "640")),
    # algorithmique · calcul_mental (× 10) · division_partage
    JD(3, 3, "l'as du ballon",
       quadrillage({"B1": "⚽", "D2": "🏀", "A4": "🥅"}, chemin=("E4", "←←↓↓↓←")),
       calculs("10 × 4", "10 × 8", "23 × 10", "45 × 10", consigne="Je multiplie par 10."),
       partage((15, 5, "🍎"), (8, 4, "🥤"))),
    # addition_soustraction posées · solides · écrire les nombres
    JD(3, 4, "le champion des scores",
       posees("452 + 236", "684 − 352", "93 − 47"),
       solides(("cube", "🎲"), ("boule", "🏀"), ("cylindre", "🥫"), ("pavé", "pave"), graine=5),
       chiffres("845", "1 000")),
    # figures_planes · probleme (deux étapes) · écrire les nombres
    JD(3, 5, "le héros du CE2",
       cotes("losange", "triangle", "hexagone", "carre", "pentagone"),
       probleme("🏃", "Ti Margo court 300 m le matin. Il court 250 m le soir. Puis il marche 100 m. "
                "Combien de mètres en tout ?", "300 + 250 + 100", "m"),
       chiffres("367", "913")),
]
CP.JOURS = JOURS  # le tableau de réussite lit les badges d'ici


# ── LES PAGES DE FIERTÉ (couverture, médailles, diplôme : celles du CP, au CE1) ─
SAIS_FAIRE = {
    1: [("🧱", "Je lis les nombres jusqu'à 1 000."), ("✏️", "Je calcule en colonnes.")],
    2: [("✖️", "Je connais les tables de 2 et de 5."), ("🍕", "Je connais un demi, un tiers, un quart.")],
    3: [("📏", "Je mesure en centimètres."), ("🏃", "Je résous un problème !")],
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
    CP.ajouter_feuille_qr(pages, CLASSE, enregistrer)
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
