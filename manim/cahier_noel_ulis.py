# « Mon cahier de vacances de Noël » : 6e ULIS, niveau CP-CE1.
#
# ── POURQUOI CE FICHIER EXISTE (12/12/2026) ───────────────────────────────────
# Frédéric offre à Noël un cahier aux élèves de 6e les plus faibles (certains en
# ULIS, niveau CP-CE1 : ils apprennent encore à lire et à écrire). Six semaines
# de vacances à La Réunion. BUT : l'élève a l'impression de RÉUSSIR.
#
# ⭐ LES RÈGLES :
#   1. Une page par jour, 3 activités, consignes de 3 à 5 mots, gros caractères.
#   2. Beaucoup de dessins (emoji couleur Segoe), Ti Margo sur chaque page.
#   3. Cases « J'ai réussi ! » + étoiles à colorier, tableau de réussite, diplôme.
#   4. Écriture : la CURSIVE tracée des vidéos (`fiche_ecriture_paliers.assembler`),
#      jamais une police ; tant que b j v w x z ne sont pas tracées, aucun mot
#      à écrire ne les contient (ni accent).
#   5. Contextes de vie variés ; La Réunion ≈ 4 % seulement.
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_noel_ulis.py exemple   → 2 pages exemples (PNG + PDF)
#   python manim/cahier_noel_ulis.py           → le cahier entier
# Sortie : public/cahier-vacances/noel-ulis/

import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fiche_ecriture import BLEU, GRIS_LIGNE, H, MARGE, NAVY, VERT, W, police  # noqa: E402
from fiche_ecriture_paliers import (  # noqa: E402
    GRIS_REPASSE, MM, assembler, dessiner, points_de_depart, reglure,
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

COULEUR_MATIERE = {"maths": (BLEU, (232, 241, 253)), "francais": (VIOLET, (243, 237, 255))}


# ── OUTILS DE DESSIN ──────────────────────────────────────────────────────────
_cache_emoji: dict = {}


def emoji(img, e, cx, cy, taille):
    """Un emoji couleur, CENTRÉ sur (cx, cy), dans un carré de `taille` px."""
    cle = (e, taille)
    if cle not in _cache_emoji:
        f = ImageFont.truetype(EMOJI, 109)
        tmp = Image.new("RGBA", (260, 260), (0, 0, 0, 0))
        dt = ImageDraw.Draw(tmp)
        dt.text((130, 130), e, font=f, embedded_color=True, anchor="mm")
        bb = tmp.getbbox()
        tmp = tmp.crop(bb)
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


def bulle(d, x0, y0, x1, y1, texte, queue_droite=True):
    d.rounded_rectangle([x0, y0, x1, y1], radius=50, fill=(236, 252, 243), outline=VERT, width=7)
    qy = (y0 + y1) / 2
    if queue_droite:
        d.polygon([(x1 - 4, qy - 30), (x1 + 60, qy + 10), (x1 - 4, qy + 30)], fill=(236, 252, 243))
        d.line([(x1, qy - 30), (x1 + 60, qy + 10), (x1, qy + 30)], fill=VERT, width=7)
    f = police("ariblk.ttf", 84)
    while d.textlength(texte, font=f) > x1 - x0 - 80:
        f = police("ariblk.ttf", f.size - 4)
    texte_centre(d, texte, (x0 + x1) / 2, qy - f.size * 0.62, f, VERT_FONCE)


# ── EN-TÊTE ET BAS DE PAGE ────────────────────────────────────────────────────
def en_tete(img, d, sem, jour, bonjour):
    t = f"Semaine {sem}  ·  Jour {jour}"
    f = police("ariblk.ttf", 70)
    larg = d.textlength(t, font=f) + 110
    d.rounded_rectangle([MARGE, 130, MARGE + larg, 270], radius=70, fill=ORANGE)
    d.text((MARGE + 55, 150), t, font=f, fill=BLANC)
    emoji(img, "🎄", MARGE + larg + 90, 200, 120)
    hm = 470
    wm = margo(img, W - MARGE - 330, 90, hm)
    bulle(d, MARGE, 330, W - MARGE - wm + 40, 510, bonjour)
    return 600


def bas_de_page(img, d):
    yb = H - 420
    d.rounded_rectangle([MARGE, yb, W - MARGE, yb + 250], radius=50, fill=JAUNE_CLAIR,
                        outline=JAUNE_BORD, width=7)
    # La grande case à cocher.
    d.rounded_rectangle([MARGE + 60, yb + 45, MARGE + 220, yb + 205], radius=26, outline=VERT_FONCE,
                        width=10, fill=BLANC)
    d.text((MARGE + 270, yb + 70), "J'ai réussi !", font=police("ariblk.ttf", 92), fill=VERT_FONCE)
    for k in range(3):
        etoile(d, W - MARGE - 470 + k * 175, yb + 125, 72, largeur=9)
    d.text((MARGE, H - 140), "eleveai.fr", font=police("ariblk.ttf", 46), fill=BLEU)
    t = "Je colorie mes étoiles !"
    f = police("arialbd.ttf", 44)
    d.text((W - MARGE - d.textlength(t, font=f), H - 135), t, font=f, fill=(120, 130, 150))


def carte(img, d, y0, y1, matiere, numero, consigne, picto):
    """Le cadre d'une activité : pastille numérotée, picto, consigne en gros."""
    fort, clair = COULEUR_MATIERE[matiere]
    d.rounded_rectangle([MARGE, y0, W - MARGE, y1], radius=46, fill=clair, outline=fort, width=6)
    d.ellipse([MARGE + 40, y0 + 35, MARGE + 170, y0 + 165], fill=fort)
    texte_centre(d, str(numero), MARGE + 105, y0 + 52, police("ariblk.ttf", 80), BLANC)
    emoji(img, picto, MARGE + 250, y0 + 100, 100)
    f = police("ariblk.ttf", 76)
    while d.textlength(consigne, font=f) > W - 2 * MARGE - 380:
        f = police("ariblk.ttf", f.size - 4)
    d.text((MARGE + 330, y0 + 55), consigne, font=f, fill=NAVY)
    return y0 + 200  # haut de la zone de travail


# ── LES ACTIVITÉS ─────────────────────────────────────────────────────────────
def rangee(img, items, x, cy, taille, pas, groupe=5):
    """Des objets en rangée, par paquets de 5 (on les voit sans compter)."""
    for i, e in enumerate(items):
        emoji(img, e, x + i * pas + (i // groupe) * pas * 0.45, cy, taille)
    n = len(items)
    return x + n * pas + ((n - 1) // groupe) * pas * 0.45


def act_compter(img, d, y, a):
    """« Compte. Écris le nombre. » : 3 rangées d'objets + une case."""
    y = carte(img, d, y, y + a["h"], "maths", a["num"], "Compte. Écris le nombre.", "👀")
    for k, (e, n) in enumerate(a["rangees"]):
        cy = y + 110 + k * 230
        rangee(img, [e] * n, MARGE + 130, cy, 135, 150)
        emoji(img, "👉", W - MARGE - 400, cy, 90)
        case(d, W - MARGE - 290, cy - 90, 180, 180)


def act_ajouter(img, d, y, a):
    """« J'ajoute. » : les objets PUIS l'écriture chiffrée, la réponse en case."""
    y = carte(img, d, y, y + a["h"], "maths", a["num"], "Compte tout. Écris le nombre.", "➕")
    fp = police("ariblk.ttf", 110)
    for k, (e, x1, x2) in enumerate(a["calculs"]):
        cy = y + 115 + k * 300
        x = rangee(img, [e] * x1, MARGE + 110, cy, 120, 130)
        texte_centre(d, "+", x + 60, cy - 75, fp, ORANGE)
        x = rangee(img, [e] * x2, x + 190, cy, 120, 130)
        # Sous les objets, le calcul en chiffres, déjà écrit : l'élève n'a que la réponse.
        t = f"{x1} + {x2} ="
        fc = police("ariblk.ttf", 90)
        d.text((W - MARGE - 680, cy - 55), t, font=fc, fill=NAVY)
        case(d, W - MARGE - 260, cy - 85, 170, 170)


def act_tracer(img, d, y, a):
    """« Je repasse. » : le modèle cursif bleu, puis des modèles gris à repasser."""
    y = carte(img, d, y, y + a["h"], "francais", a["num"], a.get("consigne", "Je repasse en partant du point vert."), "✏️")
    y_bas_carte = y - 200 + a["h"] - 40
    n = len(a["lignes"])
    for k, mot in enumerate(a["lignes"]):
        g = assembler(mot)
        haut = max(2, math.ceil(g["haut"] + 0.15))
        bas = math.ceil(-g["bas"] + 0.1) if g["bas"] < -0.05 else 0
        # ⭐ La ligne prend la place qu'il y a : un « l » est 3 fois plus haut qu'un « a ».
        place = (y_bas_carte - y) / n
        il = min(round(a.get("mm", 10) * MM), (place - 50) / (haut + bas))
        y_base = y + k * place + 30 + haut * il
        x0, x1 = MARGE + 60, W - MARGE - 60
        reglure(d, x0, x1, y_base, il, haut, bas)
        ep = max(6, round(il * 0.10))
        bx = x0 + il * 0.7
        pas = (g["largeur"] + 1.3) * il
        nb = min(a.get("nb", 6), int((x1 - bx) / pas))
        for i in range(nb):
            if i == 0:
                dessiner(d, g, bx, y_base, il, BLEU, ep + 2)
            else:
                dessiner(d, g, bx, y_base, il, GRIS_REPASSE, ep, pointille=True, tirets=False)
                points_de_depart(d, g, bx, y_base, il, tous=True)
            bx += pas


def act_relier(img, d, y, a):
    """« Je relie le mot à son dessin. » Mots en script ET en cursive."""
    y = carte(img, d, y, y + a["h"], "francais", a["num"], "Je relie le mot à son dessin.", "🔗")
    paires = a["paires"]
    droite = paires[:]
    random.Random(a["graine"]).shuffle(droite)
    if droite == paires:
        droite = droite[1:] + droite[:1]
    pas = (a["h"] - 260) / len(paires)
    fs = police("comicbd.ttf", 100)
    for k, (mot, e) in enumerate(paires):
        cy = y + 30 + pas * (k + 0.5)
        d.text((MARGE + 120, cy - 70), mot, font=fs, fill=NAVY)
        d.ellipse([MARGE + 860, cy - 22, MARGE + 904, cy + 22], fill=NAVY)
    for k, (_, e) in enumerate(droite):
        cy = y + 30 + pas * (k + 0.5)
        d.ellipse([W - MARGE - 700, cy - 22, W - MARGE - 656, cy + 22], fill=NAVY)
        emoji(img, e, W - MARGE - 400, cy, min(180, pas * 0.82))


ACTIVITES = {"compter": act_compter, "ajouter": act_ajouter, "tracer": act_tracer, "relier": act_relier}


def page_jour(jour):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    y = en_tete(img, d, jour["sem"], jour["jour"], jour["bonjour"])
    y += 40
    y_fin = H - 470
    hauteurs = [a["h"] for a in jour["activites"]]
    ecart = (y_fin - y - sum(hauteurs)) / max(1, len(hauteurs) - 1)
    assert ecart >= 20, f"S{jour['sem']} J{jour['jour']} : ça ne tient pas ({ecart:.0f})"
    ecart = min(ecart, 80)
    for k, a in enumerate(jour["activites"]):
        a["num"] = k + 1
        ACTIVITES[a["type"]](img, d, y, a)
        y += a["h"] + ecart
    bas_de_page(img, d)
    return img


# ── LES DEUX PAGES EXEMPLES ───────────────────────────────────────────────────
EXEMPLES = [
    {"sem": 1, "jour": 1, "bonjour": "Bonjour ! Tu vas y arriver !", "activites": [
        {"type": "compter", "h": 900, "rangees": [("🍎", 3), ("⚽", 5), ("🐟", 4)]},
        {"type": "ajouter", "h": 800, "calculs": [("🍓", 2, 1), ("🚗", 3, 2)]},
        {"type": "tracer", "h": 640, "lignes": ["a"], "nb": 7},
    ]},
    {"sem": 1, "jour": 2, "bonjour": "Super ! On continue ensemble !", "activites": [
        {"type": "compter", "h": 900, "rangees": [("🌟", 6), ("🐞", 2), ("🎈", 7)]},
        {"type": "relier", "h": 820, "graine": 3, "paires": [("chat", "🐱"), ("lune", "🌙"), ("moto", "🏍️")]},
        {"type": "tracer", "h": 620, "lignes": ["la"], "nb": 6},
    ]},
]


def enregistrer(img, base):
    SORTIE.mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / f"{base}.png")
    return img


def pdf(pages, nom):
    pages = [p.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS) for p in pages]
    pages[0].save(SORTIE / nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(SORTIE / nom)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "exemple":
        pages = [enregistrer(page_jour(j), f"exemple-s{j['sem']}-j{j['jour']}") for j in EXEMPLES]
        pdf(pages, "exemple.pdf")
