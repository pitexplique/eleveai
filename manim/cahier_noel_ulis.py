# « Mon cahier de vacances de Noël » : 6e ULIS, niveau CP-CE1.
#
# ── POURQUOI CE FICHIER EXISTE (12/12/2026) ───────────────────────────────────
# Frédéric offre à Noël un cahier aux élèves de 6e les plus faibles (certains en
# ULIS, niveau CP-CE1 : ils apprennent encore à lire et à écrire). Six semaines
# de vacances à La Réunion. BUT : l'élève a l'impression de RÉUSSIR.
#
# ⭐ LES RÈGLES :
#   1. Une page par jour, 3 activités, consignes de 3 à 6 mots, gros caractères.
#   2. Beaucoup de dessins (emoji couleur Segoe), Ti Margo sur chaque page.
#   3. Cases « J'ai réussi ! » + étoiles à colorier, tableau de réussite,
#      une médaille par semaine, un diplôme à la fin.
#   4. Écriture : la CURSIVE tracée des vidéos (`fiche_ecriture_paliers.assembler`),
#      jamais une police ; tant que b j v w x z ne sont pas tracées, aucun mot
#      à ÉCRIRE ne les contient (ni accent). À LIRE, tous les mots sont permis.
#   5. Contextes de vie variés ; La Réunion ≈ 4 % seulement (un volcan).
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_noel_ulis.py           → le cahier entier (PDF + PNG)
#   python manim/cahier_noel_ulis.py exemple   → les 2 pages exemples
#   python manim/cahier_noel_ulis.py s3j2      → une seule page (contrôle)
# Sortie : public/cahier-vacances/noel-ulis/

import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fiche_ecriture import BLEU, GRIS_LIGNE, H, MARGE, NAVY, VERT, W, police  # noqa: E402
from fiche_ecriture_paliers import (  # noqa: E402
    GRIS_REPASSE, MM, _reechantillonner, assembler, dessiner, points_de_depart, reglure,
)
from fiche_ecriture_ulis import JAUNE_BORD, JAUNE_CLAIR, ORANGE, ROSE, etoile  # noqa: E402

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "noel-ulis"
MARGO = RACINE / "public" / "cahier-vacances" / "ti-margo-cahier-sac-a-dos.png"
MARGO2 = RACINE / "public" / "cahier-vacances" / "ti-margo.png"
EMOJI = "C:/Windows/Fonts/seguiemj.ttf"
VIOLET = (124, 58, 237)
VERT_FONCE = (20, 110, 60)
ROUGE = (220, 38, 38)
BLANC = (255, 255, 255)
OR = (245, 176, 0)

COULEUR_MATIERE = {"maths": (BLEU, (232, 241, 253)), "francais": (VIOLET, (243, 237, 255))}

# ⭐ 15/12 : CORRIGE = True → chaque activité écrit ses réponses EN ROUGE (calculées
# depuis les données). Utilisé par le corrigé du cahier du CP ; False par défaut.
CORRIGE = False
ROUGE_CORR = (220, 20, 60)


def ecrit_rouge(d, cx, cy, t, w):
    """La réponse en rouge, centrée dans une case de largeur w."""
    taille = round(min(w * 0.62, 120))
    f = police("ariblk.ttf", taille)
    while d.textlength(str(t), font=f) > w * 0.9 and taille > 20:
        taille -= 3
        f = police("ariblk.ttf", taille)
    d.text((cx, cy), str(t), font=f, fill=ROUGE_CORR, anchor="mm")


def entoure_rouge(d, x0, y0, x1, y1, ep=10):
    d.ellipse([x0, y0, x1, y1], outline=ROUGE_CORR, width=ep)


# ── OUTILS DE DESSIN ──────────────────────────────────────────────────────────
_cache_emoji: dict = {}


def emoji(img, e, cx, cy, taille):
    """Un emoji couleur, CENTRÉ sur (cx, cy), dans un carré de `taille` px."""
    e = e.rstrip("\ufe0f")   # ce caractère invisible élargit le dessin : son bord gauche était coupé
    cle = (e, round(taille))
    if cle not in _cache_emoji:
        f = ImageFont.truetype(EMOJI, 109)
        tmp = Image.new("RGBA", (300, 300), (0, 0, 0, 0))
        ImageDraw.Draw(tmp).text((150, 150), e, font=f, embedded_color=True, anchor="mm")
        tmp = tmp.crop(tmp.getbbox())
        k = taille / max(tmp.size)
        _cache_emoji[cle] = tmp.resize((max(1, round(tmp.width * k)), max(1, round(tmp.height * k))),
                                       Image.LANCZOS)
    t = _cache_emoji[cle]
    img.paste(t, (round(cx - t.width / 2), round(cy - t.height / 2)), t)


def texte_centre(d, t, cx, y, f, couleur):
    d.text((cx - d.textlength(t, font=f) / 2, y), t, font=f, fill=couleur)


def case(d, x, y, w=170, h=170, couleur=NAVY):
    """La case où l'élève écrit sa réponse."""
    d.rounded_rectangle([x, y, x + w, y + h], radius=28, outline=couleur, width=7, fill=BLANC)


def margo(img, x, y, h, fichier=MARGO, miroir=False):
    m = Image.open(fichier).convert("RGBA")
    m = m.crop(m.getbbox())
    m = m.resize((int(m.width * h / m.height), h), Image.LANCZOS)
    if miroir:
        m = m.transpose(Image.FLIP_LEFT_RIGHT)
    img.paste(m, (int(x), int(y)), m)
    return m.width


def bulle(d, x0, y0, x1, y1, texte, queue_droite=True, taille=84):
    d.rounded_rectangle([x0, y0, x1, y1], radius=50, fill=(236, 252, 243), outline=VERT, width=7)
    qy = (y0 + y1) / 2
    if queue_droite:
        d.polygon([(x1 - 4, qy - 30), (x1 + 60, qy + 10), (x1 - 4, qy + 30)], fill=(236, 252, 243))
        d.line([(x1, qy - 30), (x1 + 60, qy + 10), (x1, qy + 30)], fill=VERT, width=7)
    f = police("ariblk.ttf", taille)
    while d.textlength(texte, font=f) > x1 - x0 - 80:
        f = police("ariblk.ttf", f.size - 4)
    texte_centre(d, texte, (x0 + x1) / 2, qy - f.size * 0.62, f, VERT_FONCE)


def pointilles(d, pts, couleur, ep, tiret=34, trou=22):
    pts = _reechantillonner(pts, 2)
    n_t, n_p = int(tiret / 2), int((tiret + trou) / 2)
    for i in range(0, len(pts) - 1, n_p):
        seg = pts[i:i + n_t]
        if len(seg) > 1:
            d.line(seg, fill=couleur, width=ep, joint="curve")


NOMS_FORMES = {"rond": "rond", "carre": "carré", "triangle": "triangle", "rectangle": "rectangle"}


def contour_forme(kind, cx, cy, s):
    """Le chemin d'une forme, commencé en haut à gauche (là où on pose le crayon)."""
    if kind == "rond":
        return [(cx + s / 2 * math.cos(-math.pi / 2 - t * 2 * math.pi / 120),
                 cy + s / 2 * math.sin(-math.pi / 2 - t * 2 * math.pi / 120)) for t in range(121)]
    if kind == "carre":
        h = s / 2
        return [(cx - h, cy - h), (cx + h, cy - h), (cx + h, cy + h), (cx - h, cy + h), (cx - h, cy - h)]
    if kind == "rectangle":
        hx, hy = s * 0.75, s * 0.38
        return [(cx - hx, cy - hy), (cx + hx, cy - hy), (cx + hx, cy + hy), (cx - hx, cy + hy), (cx - hx, cy - hy)]
    h = s / 2
    return [(cx, cy - h), (cx + h * 1.1, cy + h * 0.8), (cx - h * 1.1, cy + h * 0.8), (cx, cy - h)]


def forme(d, kind, cx, cy, s, couleur, ep=12, pointille=False, depart=False):
    pts = contour_forme(kind, cx, cy, s)
    if pointille:
        pointilles(d, pts, couleur, ep)
    else:
        d.line(pts, fill=couleur, width=ep, joint="curve")
    if depart:
        x, y = pts[0]
        d.ellipse([x - 20, y - 20, x + 20, y + 20], fill=VERT)


def piece(d, v, cx, cy, r=92):
    """Les euros : 1 € (bord or, cœur argent), 2 € (bord argent, cœur or)."""
    argent, dore = (205, 210, 218), (236, 186, 52)
    bord, coeur = (dore, argent) if v == 1 else (argent, dore)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=bord, outline=(120, 110, 80), width=5)
    r2 = r * 0.68
    d.ellipse([cx - r2, cy - r2, cx + r2, cy + r2], fill=coeur)
    d.text((cx, cy), f"{v}€", font=police("ariblk.ttf", round(r * 0.62)), fill=NAVY, anchor="mm")
    return 2 * r


def billet(d, v, cx, cy, w=320, h=170):
    fond = {5: (196, 210, 214), 10: (245, 185, 170), 20: (176, 200, 240)}[v]
    d.rounded_rectangle([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2], radius=14, fill=fond,
                        outline=(90, 100, 110), width=5)
    d.rounded_rectangle([cx - w / 2 + 14, cy - h / 2 + 14, cx + w / 2 - 14, cy + h / 2 - 14], radius=8,
                        outline=BLANC, width=4)
    d.text((cx, cy), f"{v} €", font=police("ariblk.ttf", 84), fill=NAVY, anchor="mm")
    return w


def argent(d, v, cx, cy):
    return piece(d, v, cx, cy) if v <= 2 else billet(d, v, cx, cy)


def largeur_argent(v):
    return 184 if v <= 2 else 320


def horloge(d, cx, cy, r, heure):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=BLANC, outline=NAVY, width=12)
    f = police("arialbd.ttf", round(r * 0.2))
    for k in range(1, 13):
        a = math.radians(k * 30 - 90)
        d.text((cx + 0.78 * r * math.cos(a), cy + 0.78 * r * math.sin(a)), str(k), font=f, fill=NAVY,
               anchor="mm")
    for k in range(60):
        a = math.radians(k * 6 - 90)
        r0 = 0.93 * r if k % 5 else 0.88 * r
        d.line([(cx + r0 * math.cos(a), cy + r0 * math.sin(a)),
                (cx + 0.97 * r * math.cos(a), cy + 0.97 * r * math.sin(a))], fill=NAVY, width=3)
    # La grande aiguille sur le 12 (bleue), la petite sur l'heure (orange, épaisse).
    d.line([(cx, cy), (cx, cy - 0.64 * r)], fill=BLEU, width=10)
    a = math.radians((heure % 12) * 30 - 90)
    d.line([(cx, cy), (cx + 0.45 * r * math.cos(a), cy + 0.45 * r * math.sin(a))], fill=ORANGE, width=20)
    d.ellipse([cx - 16, cy - 16, cx + 16, cy + 16], fill=NAVY)


# ── EN-TÊTE ET BAS DE PAGE ────────────────────────────────────────────────────
def en_tete(img, d, sem, jour, bonjour, decor="🎄"):
    t = f"Semaine {sem}  ·  Jour {jour}"
    f = police("ariblk.ttf", 70)
    larg = d.textlength(t, font=f) + 110
    d.rounded_rectangle([MARGE, 130, MARGE + larg, 270], radius=70, fill=ORANGE)
    d.text((MARGE + 55, 150), t, font=f, fill=BLANC)
    emoji(img, decor, MARGE + larg + 90, 200, 120)
    wm = margo(img, W - MARGE - 330, 90, 470)
    bulle(d, MARGE, 330, W - MARGE - wm + 40, 510, bonjour)
    return 600


def bas_de_page(img, d):
    yb = H - 420
    d.rounded_rectangle([MARGE, yb, W - MARGE, yb + 250], radius=50, fill=JAUNE_CLAIR,
                        outline=JAUNE_BORD, width=7)
    d.rounded_rectangle([MARGE + 60, yb + 45, MARGE + 220, yb + 205], radius=26, outline=VERT_FONCE,
                        width=10, fill=BLANC)
    d.text((MARGE + 270, yb + 70), "J'ai réussi !", font=police("ariblk.ttf", 92), fill=VERT_FONCE)
    for k in range(3):
        etoile(d, W - MARGE - 470 + k * 175, yb + 125, 72, largeur=9)
    pied(d, "Je colorie mes étoiles !")


def pied(d, droite=""):
    d.text((MARGE, H - 140), "eleveai.fr", font=police("ariblk.ttf", 46), fill=BLEU)
    if droite:
        # À droite du numéro de page (centré) : le texte rapetisse s'il le faut.
        f = police("arialbd.ttf", 44)
        while d.textlength(droite, font=f) > W - MARGE - (W / 2 + 110):
            f = police("arialbd.ttf", f.size - 2)
        d.text((W - MARGE - d.textlength(droite, font=f), H - 135), droite, font=f, fill=(120, 130, 150))


def numero_de_page(img, n, cy=H - 98):
    """⭐ 15/12, retour d'une maîtresse : il manquait les NUMÉROS DE PAGES.
    Une pastille orange, en bas au centre, le numéro en blanc, bien lisible."""
    d = ImageDraw.Draw(img)
    r = 62
    d.ellipse([W / 2 - r, cy - r, W / 2 + r, cy + r], fill=ORANGE)
    d.text((W / 2, cy + 2), str(n), font=police("ariblk.ttf", 70 if n < 10 else 60), fill=BLANC, anchor="mm")
    return img


def carte(img, d, y0, y1, matiere, numero, consigne, picto):
    """Le cadre d'une activité : pastille numérotée, picto, consigne en gros.
    Renvoie la zone de travail (haut, bas)."""
    fort, clair = COULEUR_MATIERE[matiere]
    d.rounded_rectangle([MARGE, y0, W - MARGE, y1], radius=46, fill=clair, outline=fort, width=6)
    d.ellipse([MARGE + 40, y0 + 35, MARGE + 170, y0 + 165], fill=fort)
    texte_centre(d, str(numero), MARGE + 105, y0 + 52, police("ariblk.ttf", 80), BLANC)
    if picto.startswith("forme:"):
        forme(d, picto[6:], MARGE + 250, y0 + 100, 80, ORANGE, ep=10)
    else:
        emoji(img, picto, MARGE + 250, y0 + 100, 100)
    f = police("ariblk.ttf", 76)
    while d.textlength(consigne, font=f) > W - 2 * MARGE - 380:
        f = police("ariblk.ttf", f.size - 4)
    d.text((MARGE + 330, y0 + 55), consigne, font=f, fill=NAVY)
    return y0 + 190, y1 - 25


def lignes(haut, bas, n):
    """Les centres de n rangées réparties dans la zone de travail."""
    return [haut + (bas - haut) * (k + 0.5) / n for k in range(n)]


# ── LES ACTIVITÉS ─────────────────────────────────────────────────────────────
def rangee(img, items, x, cy, taille, pas, groupe=5):
    """Des objets en rangée, par paquets de 5 (on les voit sans compter)."""
    for i, e in enumerate(items):
        emoji(img, e, x + i * pas + (i // groupe) * pas * 0.45, cy, taille)
    n = len(items)
    return x + n * pas + ((n - 1) // groupe) * pas * 0.45


def largeur_rangee(n, pas):
    return n * pas + ((n - 1) // 5) * pas * 0.45


def act_compter(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Compte. Écris le nombre.", "👀")
    hs = [330 if n > 10 else 230 for _, n in a["rangees"]]
    k = (bas - haut) / sum(hs)
    cys = [haut + k * (sum(hs[:i]) + hs[i] / 2) for i in range(len(hs))]
    for (e, n), cy in zip(a["rangees"], cys):
        if n <= 10:
            rangee(img, [e] * n, MARGE + 130, cy, 130, 145)
        else:
            # Une dizaine en haut, le reste en dessous : on voit « 10 et encore… ».
            rangee(img, [e] * 10, MARGE + 130, cy - 70, 105, 118)
            rangee(img, [e] * (n - 10), MARGE + 130, cy + 70, 105, 118)
        emoji(img, "👉", W - MARGE - 400, cy, 90)
        hc = min(180, min(hs) * k - 22)  # les cases de deux rangées ne se touchent pas
        case(d, W - MARGE - 290, cy - hc / 2, 180, hc)
        if CORRIGE:
            ecrit_rouge(d, W - MARGE - 200, cy, n, 180)


def _objets_calcul(img, d, e, n1, n2, cy, signe):
    """n1 objets, signe, n2 objets — dans la place laissée par le calcul. Au-delà de 10
    objets, chaque groupe passe sur deux rangées de 5 (17/12 : « 9 + 3 » était minuscule)."""
    if n1 + n2 > 10:
        x0, x1 = MARGE + 80, W - MARGE - 760
        pas = min(130, (x1 - x0 - 260) / (min(n1, 5) + min(n2, 5)))

        def bloc(n, x):
            for i in range(n):
                emoji(img, e, x + pas / 2 + (i % 5) * pas, cy + (0 if n <= 5 else (i // 5 - 0.5) * pas), pas * 0.88)
            return x + min(n, 5) * pas
        x = bloc(n1, x0)
        texte_centre(d, signe, x + 75, cy - 75, police("ariblk.ttf", 110), ORANGE)
        bloc(n2, x + 150)
        return
    _objets_calcul_ligne(img, d, e, n1, n2, cy, signe)


def _objets_calcul_ligne(img, d, e, n1, n2, cy, signe):
    """n1 objets, signe, n2 objets — dans la place laissée par le calcul."""
    x0, x1 = MARGE + 80, W - MARGE - 760
    pas = min(130, (x1 - x0 - 260) / (largeur_rangee(n1, 1) + largeur_rangee(n2, 1) + 0.5))
    taille = pas * 0.85
    x = rangee(img, [e] * n1, x0 + pas / 2, cy, taille, pas)
    texte_centre(d, signe, x + 55, cy - 75, police("ariblk.ttf", 110), ORANGE)
    rangee(img, [e] * n2, x + 150 + pas / 2, cy, taille, pas)


def act_ajouter(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Compte tout. Écris le nombre.", "➕")
    fc = police("ariblk.ttf", 90)
    for (e, n1, n2), cy in zip(a["calculs"], lignes(haut, bas, len(a["calculs"]))):
        _objets_calcul(img, d, e, n1, n2, cy, "+")
        d.text((W - MARGE - 690, cy - 55), f"{n1} + {n2} =", font=fc, fill=NAVY)
        case(d, W - MARGE - 260, cy - 85, 170, 170)
        if CORRIGE:
            ecrit_rouge(d, W - MARGE - 175, cy, n1 + n2, 170)


def act_enlever(img, d, y0, a):
    """On en a n, on en enlève k (barrés en rouge) : combien il en reste ?"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "J'en enlève. Combien en reste-t-il ?", "➖")
    fc = police("ariblk.ttf", 90)
    for (e, n, k), cy in zip(a["calculs"], lignes(haut, bas, len(a["calculs"]))):
        x0 = MARGE + 100
        pas = min(150, (W - MARGE - 760 - x0) / (largeur_rangee(n, 1) + 0.5))
        rangee(img, [e] * n, x0 + pas / 2, cy, pas * 0.8, pas)
        for i in range(n - k, n):
            cx = x0 + pas / 2 + i * pas + (i // 5) * pas * 0.45
            r = pas * 0.36
            d.line([(cx - r, cy - r), (cx + r, cy + r)], fill=ROUGE, width=14)
            d.line([(cx - r, cy + r), (cx + r, cy - r)], fill=ROUGE, width=14)
        d.text((W - MARGE - 690, cy - 55), f"{n} − {k} =", font=fc, fill=NAVY)
        case(d, W - MARGE - 260, cy - 85, 170, 170)
        if CORRIGE:
            ecrit_rouge(d, W - MARGE - 175, cy, n - k, 170)


def act_tracer(img, d, y0, a):
    """Le modèle cursif bleu, puis des modèles gris à repasser, puis (option)
    de la place pour écrire seul."""
    consigne = a.get("consigne", "Je repasse en partant du point vert.")
    haut_z, bas_z = carte(img, d, y0, y0 + a["h"], a.get("matiere", "francais"), a["num"], consigne, "✏️")
    n = len(a["lignes"])
    place = (bas_z - haut_z) / n
    for k, mot in enumerate(a["lignes"]):
        g = assembler(mot)
        haut = max(2, math.ceil(g["haut"] + 0.15))
        bas = math.ceil(-g["bas"] + 0.1) if g["bas"] < -0.05 else 0
        # ⭐ La ligne prend la place qu'il y a : un « l » est 3 fois plus haut qu'un « a ».
        il = min(round(a.get("mm", 10) * MM), (place - 40) / (haut + bas))
        # Au moins le modèle bleu + un modèle gris sur la ligne (« maman », la phrase).
        copies = 1 if a.get("phrase") else 2
        il = min(il, (W - 2 * MARGE - 120) / (copies * (g["largeur"] + 1.3) + 0.8))
        y_base = haut_z + k * place + (place - (haut + bas) * il) / 2 + haut * il
        x0, x1 = MARGE + 60, W - MARGE - 60
        reglure(d, x0, x1, y_base, il, haut, bas)
        ep = max(6, round(il * 0.10))
        bx = x0 + il * 0.7
        pas = (g["largeur"] + 1.3) * il
        nb = min(a.get("nb", 6), int((x1 - bx) / pas))
        assert nb >= copies, f"« {mot} » trop long pour la ligne"
        gris = 0 if a.get("phrase") else a.get("gris", nb - 1)
        for i in range(1 + gris):
            if i == 0 and not (a.get("phrase") and k > 0):
                dessiner(d, g, bx, y_base, il, BLEU, ep + 2)
            else:
                dessiner(d, g, bx, y_base, il, GRIS_REPASSE, ep, pointille=True, tirets=False)
                points_de_depart(d, g, bx, y_base, il, tous=True)
            bx += pas


def act_relier(img, d, y0, a):
    """« Je relie le mot à son dessin. »"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], "Je relie le mot à son dessin.", "🔗")
    paires = a["paires"]
    droite = paires[:]
    random.Random(a.get("graine", 3)).shuffle(droite)
    if droite == paires:
        droite = droite[1:] + droite[:1]
    cys = lignes(haut, bas, len(paires))
    pas = cys[1] - cys[0]
    fs = police("comicbd.ttf", 100)
    for (mot, _), cy in zip(paires, cys):
        d.text((MARGE + 120, cy - 70), mot, font=fs, fill=NAVY)
        d.ellipse([MARGE + 860, cy - 22, MARGE + 904, cy + 22], fill=NAVY)
    for (_, e), cy in zip(droite, cys):
        d.ellipse([W - MARGE - 700, cy - 22, W - MARGE - 656, cy + 22], fill=NAVY)
        emoji(img, e, W - MARGE - 400, cy, min(170, pas * 0.85))
    if CORRIGE:
        for i, p in enumerate(paires):
            j = droite.index(p)
            d.line([(MARGE + 882, cys[i]), (W - MARGE - 678, cys[j])], fill=ROUGE_CORR, width=10)


# Le bon mot de chaque dessin du cahier de Noël (corrigé). ⚠️ Par dessin, pas par page :
# « lune » est la réponse d'une ligne et un leurre dans la ligne d'à côté.
BON_MOT = {"🐱": "chat", "🍎": "pomme", "🚗": "voiture", "🐶": "chien", "🌙": "lune", "⚽": "ballon", "🐔": "poule",
           "🐢": "tortue", "🌋": "volcan", "🎁": "cadeau", "🎄": "sapin", "⭐": "étoile"}


def act_lire(img, d, y0, a):
    """« J'entoure le bon mot. » : un dessin, trois mots."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], "Je lis. J'entoure le bon mot.", "📖")
    fs = police("comicbd.ttf", 96)
    for (e, mots), cy in zip(a["lignes"], lignes(haut, bas, len(a["lignes"]))):
        emoji(img, e, MARGE + 220, cy, 165)
        emoji(img, "👉", MARGE + 430, cy, 80)
        x = MARGE + 560
        for m in mots:
            d.text((x, cy - 72), m, font=fs, fill=NAVY)
            lm = d.textlength(m, font=fs)
            if CORRIGE and (m in a["bons"] if "bons" in a else m == BON_MOT[e]):
                entoure_rouge(d, x - 40, cy - 85, x + lm + 40, cy + 75)
            x += lm + 150


def act_formes_entoure(img, d, y0, a):
    cible = a["cible"]
    consigne = a.get("consigne", f"J'entoure les {NOMS_FORMES[cible]}s.")
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], consigne, f"forme:{cible}")
    couleurs = [BLEU, ORANGE, VERT, ROSE, VIOLET, ROUGE]
    rangs = [a["formes"][:6], a["formes"][6:]]
    for r, (rang, cy) in enumerate(zip(rangs, lignes(haut, bas, 2))):
        pas = (W - 2 * MARGE - 160) / 6
        for i, k in enumerate(rang):
            s = 150 if (i + r) % 3 else 125
            forme(d, k, MARGE + 80 + pas * (i + 0.5), cy, s, couleurs[(i + 2 * r) % 6], ep=13)
            if CORRIGE and k == cible:
                cx = MARGE + 80 + pas * (i + 0.5)
                entoure_rouge(d, cx - s * 0.85, cy - s * 0.8, cx + s * 0.85, cy + s * 0.8)


def act_formes_repasse(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je repasse les formes. Je dis leur nom.", "✏️")
    n = len(a["formes"])
    pas = (W - 2 * MARGE - 100) / n
    fs = police("comicbd.ttf", 76)
    # Le bloc (forme + son nom) est centré dans la carte : le nom ne touche plus le bord.
    s = min(290, (bas - haut) - 170, pas * 0.6)
    cy = haut + max(20, (bas - haut - s - 140) / 2) + s / 2
    for i, k in enumerate(a["formes"]):
        cx = MARGE + 50 + pas * (i + 0.5)
        forme(d, k, cx, cy, s, GRIS_REPASSE, ep=14, pointille=True, depart=True)
        if CORRIGE:
            forme(d, k, cx, cy, s, ROUGE_CORR, ep=12)
        texte_centre(d, NOMS_FORMES[k], cx, cy + s / 2 + 30, fs, NAVY)


def act_monnaie(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Combien d'euros ? J'écris le total.", "💶")
    for vals, cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        x = MARGE + 110
        for v in vals:
            w = largeur_argent(v)
            argent(d, v, x + w / 2, cy)
            x += w + 30
        emoji(img, "👉", W - MARGE - 470, cy, 90)
        case(d, W - MARGE - 360, cy - 85, 170, 170)
        d.text((W - MARGE - 170, cy - 60), "€", font=police("ariblk.ttf", 100), fill=NAVY)
        if CORRIGE:
            ecrit_rouge(d, W - MARGE - 275, cy, sum(vals), 170)


def act_payer(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "J'entoure les pièces pour payer.", "🛒")
    for (e, prix), cy in zip(a["lignes"], lignes(haut, bas, len(a["lignes"]))):
        emoji(img, e, MARGE + 200, cy, 150)
        # L'étiquette du prix.
        tx = MARGE + 320
        d.rounded_rectangle([tx, cy - 60, tx + 230, cy + 60], radius=20, fill=JAUNE_CLAIR,
                            outline=JAUNE_BORD, width=6)
        d.text((tx + 115, cy), f"{prix} €", font=police("ariblk.ttf", 72), fill=NAVY, anchor="mm")
        for i in range(6):
            piece(d, 1, tx + 370 + i * 210, cy, r=90)
        if CORRIGE:  # les « prix » premières pièces
            d.rounded_rectangle([tx + 255, cy - 115, tx + 370 + (prix - 1) * 210 + 115, cy + 115], radius=110,
                                outline=ROUGE_CORR, width=10)


def act_heure(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Quelle heure est-il ?", "⏰")
    n = len(a["heures"])
    pas = (W - 2 * MARGE) / n
    r = min(200, (bas - haut - 220) / 2, pas * 0.36)
    fc = police("ariblk.ttf", 80)
    for i, (h, e) in enumerate(a["heures"]):
        cx = MARGE + pas * (i + 0.5)
        cy = haut + r + 10
        horloge(d, cx, cy, r, h)
        if e:
            emoji(img, e, cx + r + 60, cy - r * 0.55, 100)
        yb = cy + r + 40
        d.text((cx - 290, yb + 25), "Il est", font=fc, fill=NAVY)
        case(d, cx - 10, yb, 170, 170)
        d.text((cx + 185, yb + 25), "h", font=fc, fill=NAVY)
        if CORRIGE:
            ecrit_rouge(d, cx + 75, yb + 85, h, 170)


ACTIVITES = {
    "compter": (act_compter, lambda a: 200 + sum(330 if n > 10 else 230 for _, n in a["rangees"])),
    "ajouter": (act_ajouter, lambda a: 200 + 260 * len(a["calculs"])),
    "enlever": (act_enlever, lambda a: 200 + 260 * len(a["calculs"])),
    "tracer": (act_tracer, lambda a: 220 + a.get("h_ligne", 380) * len(a["lignes"])),
    "relier": (act_relier, lambda a: 220 + 180 * len(a["paires"])),
    "lire": (act_lire, lambda a: 200 + 220 * len(a["lignes"])),
    "formes_entoure": (act_formes_entoure, lambda a: 660),
    "formes_repasse": (act_formes_repasse, lambda a: 640),
    "monnaie": (act_monnaie, lambda a: 200 + 230 * len(a["rangees"])),
    "payer": (act_payer, lambda a: 200 + 220 * len(a["lignes"])),
    "heure": (act_heure, lambda a: 880),
}


def page_jour(jour):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    y = en_tete(img, d, jour["sem"], jour["jour"], jour["bonjour"], jour.get("decor", "🎄")) + 40
    y_fin = H - 470
    ecart = 45
    acts = jour["activites"]
    voulu = [ACTIVITES[a["type"]][1](a) for a in acts]
    k = (y_fin - y - ecart * (len(acts) - 1)) / sum(voulu)
    assert k >= 0.85, f"S{jour['sem']} J{jour['jour']} : trop chargé ({k:.2f})"
    k = min(k, 1.3)
    for i, a in enumerate(acts):
        a["num"] = i + 1
        a["h"] = voulu[i] * k
        ACTIVITES[a["type"]][0](img, d, y, a)
        y += a["h"] + ecart
    bas_de_page(img, d)
    if CORRIGE:  # le tampon à la place des étoiles
        yb = H - 420
        d.rectangle([W - MARGE - 600, yb + 30, W - MARGE - 30, yb + 220], fill=JAUNE_CLAIR)
        f = police("ariblk.ttf", 84)
        t = "CORRIGÉ"
        x = W - MARGE - 70 - d.textlength(t, font=f)
        d.rounded_rectangle([x - 30, yb + 69, x + d.textlength(t, font=f) + 30, yb + 181], radius=20,
                            fill=BLANC, outline=ROUGE_CORR, width=9)
        d.text((x, yb + 125), t, font=f, fill=ROUGE_CORR, anchor="lm")
    return img


# ── LES PAGES DE FIERTÉ ───────────────────────────────────────────────────────
def medaille(d, cx, cy, r, texte):
    # Les deux rubans, puis le disque.
    d.polygon([(cx - r * 0.6, cy - r * 1.6), (cx - r * 0.05, cy - r * 1.6), (cx + r * 0.25, cy - r * 0.7),
               (cx - r * 0.3, cy - r * 0.7)], fill=(37, 99, 175))
    d.polygon([(cx + r * 0.05, cy - r * 1.6), (cx + r * 0.6, cy - r * 1.6), (cx + r * 0.3, cy - r * 0.7),
               (cx - r * 0.25, cy - r * 0.7)], fill=ROUGE)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=BLANC, outline=JAUNE_BORD, width=14)
    d.ellipse([cx - r * 0.82, cy - r * 0.82, cx + r * 0.82, cy + r * 0.82], outline=JAUNE_BORD, width=6)
    etoile(d, cx, cy - r * 0.18, r * 0.4, largeur=10)
    f = police("ariblk.ttf", round(r * 0.17))
    texte_centre(d, texte, cx, cy + r * 0.3, f, NAVY)


def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=VERT, width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "de Noël", W / 2, 720, police("ariblk.ttf", 170), VERT_FONCE)
    for e, x, y, t in [("🎄", 420, 1150, 260), ("🎁", 2050, 1080, 220), ("⭐", 520, 1650, 150),
                       ("🌴", 1980, 1700, 240), ("🖍️", 470, 2150, 170), ("☀️", 2030, 2280, 190)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1450
    margo(img, (W - wm.width * hm / wm.height) / 2, 960, hm)
    d.text((MARGE + 60, 2560), "Ce cahier appartient à :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "6 semaines · 24 jours · 1 diplôme !", W / 2, 2900, police("ariblk.ttf", 78), BLEU)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


def tableau():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.text((MARGE, 160), "Mon tableau de réussite", font=police("ariblk.ttf", 120), fill=NAVY)
    bulle(d, MARGE, 380, W - MARGE - 380, 580, "Chaque jour fini : je colorie son étoile !", taille=72)
    margo(img, W - MARGE - 300, 330, 400, fichier=MARGO2)
    y0, hl = 760, 400
    for s in range(6):
        y = y0 + s * hl
        d.rounded_rectangle([MARGE, y, W - MARGE, y + hl - 40], radius=40, fill=(248, 250, 252),
                            outline=GRIS_LIGNE, width=5)
        d.text((MARGE + 40, y + 40), f"Semaine {s + 1}", font=police("ariblk.ttf", 62), fill=ORANGE)
        for j in range(4):
            cx = MARGE + 330 + j * 330
            etoile(d, cx, y + 200, 82, largeur=9)
            texte_centre(d, f"Jour {j + 1}", cx, y + 290, police("arialbd.ttf", 42), NAVY)
        cx = W - MARGE - 260
        d.ellipse([cx - 130, y + 95, cx + 130, y + 335], outline=JAUNE_BORD, width=10)
        emoji(img, "🏅", cx, y + 215, 150)
    pied(d, "Ma médaille à la fin de chaque semaine")
    return img


SAIS_FAIRE = {
    1: [("👀", "Je sais compter jusqu'à 10."), ("✏️", "J'écris a, i et l.")],
    2: [("➕", "Je sais ajouter."), ("✏️", "J'écris o et u.")],
    3: [("🔺", "Je connais les formes."), ("✏️", "J'écris m, ma, mo.")],
    4: [("💶", "Je compte les euros."), ("✏️", "J'écris papa et maman.")],
    5: [("⏰", "Je lis l'heure."), ("✏️", "J'écris chat et pomme.")],
    6: [("🎉", "Je compte jusqu'à 20."), ("✏️", "J'écris une phrase !")],
}


def fin_de_semaine(s):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    texte_centre(d, "Bravo !", W / 2, 180, police("ariblk.ttf", 220), ORANGE)
    texte_centre(d, f"Semaine {s} finie !", W / 2, 470, police("ariblk.ttf", 130), NAVY)
    medaille(d, W / 2 - 250, 1430, 400, f"Semaine {s}")
    margo(img, W - MARGE - 560, 900, 1000, fichier=MARGO2)
    texte_centre(d, "Je colorie ma médaille !", W / 2, 1930, police("ariblk.ttf", 90), VERT_FONCE)
    d.text((MARGE, 2150), "Ce que je sais faire :", font=police("ariblk.ttf", 90), fill=NAVY)
    for k, (e, t) in enumerate(SAIS_FAIRE[s]):
        y = 2330 + k * 300
        d.rounded_rectangle([MARGE, y, W - MARGE, y + 240], radius=50, fill=(236, 252, 243),
                            outline=VERT, width=7)
        emoji(img, e, MARGE + 140, y + 120, 140)
        f = police("ariblk.ttf", 84)
        while d.textlength(t, font=f) > W - 2 * MARGE - 270 - 260:
            f = police("ariblk.ttf", f.size - 4)
        d.text((MARGE + 270, y + 120 - f.size * 0.6), t, font=f, fill=VERT_FONCE)
        d.rounded_rectangle([W - MARGE - 210, y + 45, W - MARGE - 60, y + 195], radius=24,
                            outline=VERT_FONCE, width=10, fill=BLANC)
    pied(d, "Je montre ma page à quelqu'un que j'aime !")
    return img


# Noël se signe à l'école ; les cahiers de vacances, à la maison : cahier_cp_vacances
# remplace ce texte par « Signature : » (17/12).
SIGNATURE = "Signature du prof :"


def diplome():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rectangle([90, 90, W - 90, H - 90], outline=JAUNE_BORD, width=30)
    d.rectangle([150, 150, W - 150, H - 150], outline=ORANGE, width=8)
    for x, y in [(330, 330), (W - 330, 330), (330, H - 330), (W - 330, H - 330)]:
        etoile(d, x, y, 90, largeur=10)
    texte_centre(d, "DIPLÔME", W / 2, 300, police("ariblk.ttf", 250), ORANGE)
    texte_centre(d, "du cahier de vacances de Noël", W / 2, 620, police("ariblk.ttf", 92), NAVY)
    medaille(d, W / 2, 1360, 300, "Bravo !")
    texte_centre(d, "Ce diplôme est donné à :", W / 2, 1780, police("ariblk.ttf", 90), NAVY)
    d.line([(MARGE + 200, 2050), (W - MARGE - 200, 2050)], fill=NAVY, width=8)
    texte_centre(d, "J'ai fini mon cahier.", W / 2, 2160, police("ariblk.ttf", 100), VERT_FONCE)
    texte_centre(d, "J'ai travaillé pendant 6 semaines.", W / 2, 2300, police("ariblk.ttf", 90), VERT_FONCE)
    texte_centre(d, "Je suis fier, je suis fière de moi !", W / 2, 2430, police("ariblk.ttf", 90), ORANGE)
    margo(img, MARGE + 230, 2580, 640, fichier=MARGO2)
    d.text((W / 2 - 100, 2700), SIGNATURE, font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 - 100, 2950), (W - MARGE - 80, 2950)], fill=NAVY, width=5)
    d.text((W / 2 - 100, 3020), "Date :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 + 120, 3085), (W - 470, 3085)], fill=NAVY, width=5)  # s'arrête avant l'étoile
    return img


# ── LE CONTENU : 6 SEMAINES × 4 JOURS ─────────────────────────────────────────
# Maths : S1 compter ≤ 10 · S2 ajouter · S3 formes + ≤ 15 · S4 monnaie
#         S5 l'heure · S6 la fête : ≤ 20, enlever, tout revoir.
# Français : lettres a i l o u m, syllabes, mots, une phrase ; lire et relier.
def J(sem, jour, bonjour, *activites):
    return {"sem": sem, "jour": jour, "bonjour": bonjour, "activites": list(activites)}


def compter(*r): return {"type": "compter", "rangees": list(r)}
def ajouter(*c): return {"type": "ajouter", "calculs": list(c)}
def enlever(*c): return {"type": "enlever", "calculs": list(c)}
def tracer(*l, **kw): return {"type": "tracer", "lignes": list(l), **kw}
def relier(*p, graine=3): return {"type": "relier", "paires": list(p), "graine": graine}
def lire(*l): return {"type": "lire", "lignes": list(l)}
def entoure(cible, formes): return {"type": "formes_entoure", "cible": cible, "formes": formes.split()}
def repasse(formes): return {"type": "formes_repasse", "formes": formes.split()}
def monnaie(*r): return {"type": "monnaie", "rangees": [list(x) for x in r]}
def payer(*l): return {"type": "payer", "lignes": list(l)}
def heure(*h): return {"type": "heure", "heures": list(h)}


SEUL = "Je repasse, puis j'écris seul."

JOURS = [
    # ── Semaine 1 : compter jusqu'à 10 ; a, i, l ──
    J(1, 1, "Bonjour ! Tu vas y arriver !",
      compter(("🍎", 3), ("⚽", 5), ("🐟", 4)),
      ajouter(("🍓", 2, 1), ("🚗", 3, 2)),
      tracer("a", nb=7)),
    J(1, 2, "Super ! On continue ensemble !",
      compter(("🌟", 6), ("🐞", 2), ("🎈", 7)),
      relier(("chat", "🐱"), ("lune", "🌙"), ("moto", "🏍️")),
      tracer("i", nb=7)),
    J(1, 3, "Tu comptes très bien !",
      compter(("🐶", 8), ("🍌", 5), ("🥁", 3)),
      ajouter(("🧁", 4, 1), ("✏️", 2, 2)),
      tracer("l", nb=7)),
    J(1, 4, "Dernier jour de la semaine !",
      compter(("🦋", 9), ("🍪", 10), ("🏀", 6)),
      lire(("🐱", ["chat", "lune", "moto"]), ("🍎", ["lit", "pomme", "vélo"]),
           ("🚗", ["sapin", "chat", "voiture"])),
      tracer("la")),
    # ── Semaine 2 : ajouter ; o, u ──
    J(2, 1, "Bon retour ! On ajoute !",
      ajouter(("🍊", 3, 3), ("🐤", 4, 2), ("🌸", 5, 1)),
      compter(("🐠", 7), ("🎸", 4)),
      tracer("o", nb=7)),
    J(2, 2, "Tu es un champion !",
      ajouter(("⚽", 5, 2), ("🍇", 3, 4)),
      relier(("lit", "🛏️"), ("pomme", "🍎"), ("robot", "🤖"), graine=5),
      tracer("u", nb=7)),
    J(2, 3, "Encore un bel effort !",
      ajouter(("🚲", 4, 4), ("🧸", 6, 2), ("🍉", 5, 3)),
      compter(("🌳", 9), ("🐝", 10)),
      tracer("lu")),
    J(2, 4, "Tu as presque fini la semaine !",
      ajouter(("🎁", 5, 5), ("🐢", 7, 2)),
      lire(("🐶", ["lune", "chien", "table"]), ("🌙", ["lune", "moto", "chat"]),
           ("⚽", ["pomme", "lit", "ballon"])),
      tracer("lo")),
    # ── Semaine 3 : les formes, compter jusqu'à 15 ; m ──
    J(3, 1, "Aujourd'hui : les formes !",
      repasse("rond carre triangle"),
      entoure("rond", "rond carre rond triangle carre rond triangle rond carre triangle rond carre"),
      tracer("m", nb=6)),
    J(3, 2, "Regarde bien les formes !",
      entoure("carre", "triangle carre rond carre triangle rond carre rond triangle carre rond triangle"),
      compter(("🍓", 12), ("🐟", 11)),
      tracer("ma", "mi")),
    J(3, 3, "Tu deviens très fort !",
      entoure("triangle", "rond triangle carre triangle rond carre triangle carre rond triangle carre rond"),
      ajouter(("🍊", 6, 4), ("🐣", 8, 1)),
      tracer("mo", "mu")),
    J(3, 4, "Bravo pour tes efforts !",
      repasse("rectangle rond triangle carre"),
      compter(("⭐", 13), ("🎈", 15)),
      tracer("ami")),
    # ── Semaine 4 : la monnaie ; des mots ──
    J(4, 1, "On joue au marchand !",
      monnaie((1, 1, 1), (1, 1, 1, 1, 1), (1, 1)),
      ajouter(("🥚", 3, 2), ("🍐", 4, 3)),
      tracer("papa")),
    J(4, 2, "Les pièces de 2 euros !",
      monnaie((2,), (2, 1), (2, 2)),
      relier(("bébé", "👶"), ("lait", "🥛"), ("sapin", "🎄"), graine=2),
      tracer("maman")),
    J(4, 3, "Le billet de 5 euros !",
      monnaie((5,), (5, 1), (5, 2)),
      payer(("🍦", 3), ("🥐", 2), ("🧃", 4)),
      tracer("lune")),
    J(4, 4, "Tu sais payer, bravo !",
      payer(("🍎", 1), ("📒", 5), ("🎈", 3)),
      monnaie((5, 5), (10,)),
      tracer("moto")),
    # ── Semaine 5 : l'heure ; lire et écrire des mots ──
    J(5, 1, "Aujourd'hui : l'heure !",
      heure((3, None), (6, None), (9, None)),
      compter(("🍋", 7), ("🐸", 9)),
      tracer("chat")),
    J(5, 2, "La petite aiguille montre l'heure !",
      heure((1, None), (5, None), (10, None)),
      lire(("🐔", ["poule", "pomme", "moto"]), ("🐢", ["lune", "tortue", "lit"]),
           ("🌋", ["chat", "robot", "volcan"])),
      tracer("rat")),
    J(5, 3, "Tu lis l'heure comme un grand !",
      heure((8, "🥣"), (12, "🍝"), (4, "🍪")),
      ajouter(("🎨", 6, 3), ("🐬", 7, 3)),
      tracer("lit")),
    J(5, 4, "Encore une semaine réussie !",
      heure((2, "⚽"), (7, "🛁"), (11, "📚")),
      relier(("pomme", "🍎"), ("poule", "🐔"), ("tortue", "🐢"), graine=4),
      tracer("pomme")),
    # ── Semaine 6 : la fête ! jusqu'à 20, enlever ; une phrase ──
    J(6, 1, "Dernière semaine : la fête !",
      compter(("🎀", 16), ("⭐", 18)),
      enlever(("🍪", 5, 2), ("🎈", 4, 1)),
      tracer("le chat", nb=3)),
    J(6, 2, "Tu es presque au diplôme !",
      enlever(("🐟", 6, 3), ("🍓", 7, 2)),
      ajouter(("🎁", 8, 2), ("🍬", 9, 3)),
      tracer("dort")),
    J(6, 3, "Plus que deux jours !",
      compter(("🌸", 20), ("🍋", 17)),
      enlever(("🍩", 8, 4)),
      tracer("le chat dort", "le chat dort", phrase=True)),
    J(6, 4, "Le dernier jour ! Bravo !",
      lire(("🎁", ["cadeau", "lune", "pomme"]), ("🎄", ["moto", "sapin", "chat"]),
           ("⭐", ["lit", "robot", "étoile"])),
      monnaie((2, 2, 1), (5, 1, 1)),
      tracer("merci")),
]


# ── SORTIES ───────────────────────────────────────────────────────────────────
def enregistrer(img, base):
    SORTIE.mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png"
                                                     if (SORTIE / "pages").exists() else SORTIE / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def pdf(pages, nom):
    pages[0].save(SORTIE / nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(SORTIE / nom, len(pages), "pages")


def cahier():
    # ⭐ 17/12/2026 : le corrigé en ligne et la feuille du QR, comme les autres cahiers.
    # Les planches et les pages QR viennent du cahier du CP, qui importe CE module : on
    # passe donc par le module importé (`M`), le seul dont le CP change `CORRIGE`.
    import cahier_noel_ulis as M
    import cahier_cp_vacances as CP
    M.SIGNATURE = SIGNATURE   # le CP l'a changée pour les cahiers signés à la maison
    M._cahier(CP)


def _cahier(CP):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    # La couverture compte pour la page 1, sans numéro dessiné (comme un livre).
    pages = [enregistrer(couverture(), "00-couverture"),
             enregistrer(numero_de_page(tableau(), 2), "01-tableau")]
    faits = []
    for j in JOURS:
        faits.append((len(pages) + 1, j))
        pages.append(enregistrer(numero_de_page(page_jour(j), len(pages) + 1), f"s{j['sem']}-j{j['jour']}"))
        if j["jour"] == 4:
            pages.append(enregistrer(numero_de_page(fin_de_semaine(j["sem"]), len(pages) + 1),
                                     f"s{j['sem']}-medaille"))
    # Le diplôme : dans son cadre, au-dessus de la double bordure.
    pages.append(enregistrer(numero_de_page(diplome(), len(pages) + 1, cy=H - 250), "99-diplome"))
    CP.ajouter_feuille_qr(pages, "noel", enregistrer)
    pdf(pages, "mon-cahier-de-noel.pdf")
    corr = [enregistrer(f, f"zz-corrige-{i + 1}") for i, f in enumerate(CP.planches_corrige(faits, 1))]
    corr.append(enregistrer(CP.page_coach("noel", len(corr) + 1), "zz-coach"))
    pdf(corr, "corrige-noel.pdf")


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    if arg == "exemple":
        pdf([enregistrer(page_jour(j), f"exemple-s{j['sem']}-j{j['jour']}") for j in JOURS[:2]], "exemple.pdf")
    elif arg in ("couverture", "tableau", "diplome"):
        (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
        enregistrer({"couverture": couverture, "tableau": tableau, "diplome": diplome}[arg](), arg)
    elif arg.startswith("m"):
        (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
        enregistrer(fin_de_semaine(int(arg[1:])), f"s{arg[1:]}-medaille")
    elif arg:
        (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
        s, jj = arg[1:].split("j")
        enregistrer(page_jour(next(x for x in JOURS if x["sem"] == int(s) and x["jour"] == int(jj))), arg)
    else:
        cahier()
