# « Mon cahier de vacances du CP » (CP → CE1), au graphisme du cahier de Noël.
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Le cahier de Noël ULIS : « ils ont adoré ». Frédéric : « reprends le cahier de
# vacances du CP sur le même graphisme et reprends si tu veux les thèmes de
# l'ancien cahier ». L'ancien = la page web « Vers le CE1 » (CP → CE1,
# app/cahier-vacances/vers-le-ce1/data.ts) : 15 jours, 3 semaines, un badge par
# jour, les sons, les heures, les euros, les doubles, le mot du jour.
#
# ⭐ Même gabarit que le Noël (`cahier_noel_ulis.py`, importé) ; niveau un cran
# au-dessus : calculs sans objets, sons, petites phrases à lire.
# ⛔ L'ancien était « le tour de l'île » (jardin créole, manguier, lagon) : ici les
# trois semaines sont un jardin, la forêt et la montagne, la mer — de partout ;
# La Réunion ≈ 4 % (un volcan).
# ⛔ Écriture : cursive des vidéos, aucun mot à ÉCRIRE avec b j v w x z ni accent.
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_cp_vacances.py        → le cahier entier
#   python manim/cahier_cp_vacances.py s2j3   → une seule page (PNG, contrôle)
# Sortie : public/cahier-vacances/cp/mon-cahier-de-vacances-cp.pdf

import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_noel_ulis as N  # noqa: E402
from cahier_noel_ulis import (  # noqa: E402
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, MARGE, MARGO, MARGO2, NAVY, ORANGE, VERT, VERT_FONCE, W,
    J, ajouter, bulle, carte, case, compter, emoji, enlever, entoure, etoile, heure, lignes, lire, margo,
    medaille, monnaie, numero_de_page, payer, pied, police, relier, repasse, texte_centre, tracer,
)

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "cp"


# ── LES ACTIVITÉS EN PLUS (niveau CP) ─────────────────────────────────────────
def act_calculs(img, d, y0, a):
    """Des calculs sans objets, en deux colonnes, la réponse en case."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a.get("consigne", "Je calcule."), "🧮")
    ops = a["ops"]
    rangs = math.ceil(len(ops) / 2)
    # Les longs calculs (« 20 + 20 + 20 ») rapetissent pour garder leur case dans la colonne.
    fc = police("ariblk.ttf", 96 if max(len(q) for q in ops) <= 8 else 80)
    col = (W - 2 * MARGE) / 2
    hc = min(160, (bas - haut) / rangs - 22)  # les cases de deux rangées ne se touchent pas
    for i, q in enumerate(ops):
        r, c = divmod(i, 2)
        cy = lignes(haut, bas, rangs)[r]
        x = MARGE + 90 + c * col
        t = f"{q} ="
        d.text((x, cy - 58), t, font=fc, fill=NAVY)
        case(d, x + d.textlength(t, font=fc) + 40, cy - hc / 2, 160, hc)
        if N.CORRIGE:
            e = q.replace("×", "*").replace("÷", "/").replace("−", "-")
            N.ecrit_rouge(d, x + d.textlength(t, font=fc) + 120, cy, int(eval(e)), 160)  # noqa: S307


def act_plus_grand(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"],
                      a.get("consigne", "J'entoure le plus grand nombre."), "🔍")
    fc = police("ariblk.ttf", 120)
    for nombres, cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        pas = (W - 2 * MARGE - 200) / len(nombres)
        for i, n in enumerate(nombres):
            texte_centre(d, str(n), MARGE + 100 + pas * (i + 0.5), cy - 72, fc, NAVY)
            if N.CORRIGE and n == max(nombres):
                cx = MARGE + 100 + pas * (i + 0.5)
                N.entoure_rouge(d, cx - 150, cy - 95, cx + 150, cy + 95)


def act_son(img, d, y0, a):
    """« J'entoure quand j'entends [ou]. » : six dessins, leur mot dessous."""
    son = a["son"]
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"],
                      f"J'entoure quand j'entends le son « {son} ».", "👂")
    n = len(a["images"])
    pas = (W - 2 * MARGE - 80) / n
    fm = police("comicbd.ttf", 62)
    # Le bloc (dessin + mot) est centré dans la carte : le mot ne touche plus le bord.
    t = min(185, pas * 0.58, bas - haut - 115)
    cy = haut + (bas - haut - t - 100) / 2 + t / 2
    for i, (e, mot) in enumerate(a["images"]):
        cx = MARGE + 40 + pas * (i + 0.5)
        emoji(img, e, cx, cy, t)
        texte_centre(d, mot, cx, cy + t / 2 + 12, fm, NAVY)
        if N.CORRIGE and mot in BONS_SONS[son]:
            N.entoure_rouge(d, cx - pas * 0.49, cy - t / 2 - 30, cx + pas * 0.49, cy + t / 2 + 112)


def _couper(d, texte, f, largeur):
    lignes_, ligne = [], ""
    for mot in texte.split():
        essai = (ligne + " " + mot).strip()
        if d.textlength(essai, font=f) > largeur and ligne:
            lignes_.append(ligne)
            ligne = mot
        else:
            ligne = essai
    return lignes_ + [ligne]


def act_phrase(img, d, y0, a):
    """Une petite histoire à lire, une question, deux réponses à entourer."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], "Je lis. J'entoure la bonne réponse.", "📖")
    ft = police("comicbd.ttf", 84)
    x0 = MARGE + 90
    morceaux = _couper(d, a["texte"], ft, W - 2 * MARGE - 180)
    # Le bloc (texte, question, réponses) est centré dans sa carte.
    total = 112 * len(morceaux) + 15 + 130 + 125
    y = haut + max(10, (bas - haut - total) / 2)
    for l in morceaux:
        d.text((x0, y), l, font=ft, fill=NAVY)
        y += 112
    y += 15
    emoji(img, "❓", x0 + 40, y + 48, 80)
    d.text((x0 + 110, y), a["question"], font=police("comicbd.ttf", 76), fill=(124, 58, 237))
    y += 130
    fc = police("comicbd.ttf", 84)
    x = x0 + 110
    for i, choix in enumerate(a["choix"]):
        d.text((x, y), choix, font=fc, fill=NAVY)
        lc = d.textlength(choix, font=fc)
        if N.CORRIGE and i == a["bon"]:
            N.entoure_rouge(d, x - 45, y - 25, x + lc + 45, y + 125)
        x += lc + 200


N.SIGNATURE = "Signature :"  # un cahier de vacances se signe à la maison

N.ACTIVITES.update({
    "calculs": (act_calculs, lambda a: 200 + 210 * math.ceil(len(a["ops"]) / 2)),
    "plus_grand": (act_plus_grand, lambda a: 200 + 200 * len(a["rangees"])),
    "son": (act_son, lambda a: 620),
    "phrase": (act_phrase, lambda a: 640 + 112 * math.ceil(len(a["texte"]) / 40)),
})


def calculs(*ops, consigne=None):
    a = {"type": "calculs", "ops": list(ops)}
    if consigne:
        a["consigne"] = consigne
    return a


def plus_grand(*r): return {"type": "plus_grand", "rangees": [list(x) for x in r]}
def son(s, *images): return {"type": "son", "son": s, "images": list(images)}
def chiffres(*l):
    """⭐ 15/12 (« ajoute la calligraphie des nombres et chiffres ») : deux chiffres (ou
    nombres) par ligne, chacun dans sa moitié : le modèle bleu puis des copies grises
    à repasser, en partant du point vert (même tracé que les lettres)."""
    nb = any(len(x) > 1 for x in l)
    return {"type": "chiffres", "items": list(l),
            "consigne": "J'écris les nombres. Je pars du point vert." if nb
            else "J'écris les chiffres. Je pars du point vert."}


def act_chiffres(img, d, y0, a):
    haut_z, bas_z = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], "✏️")
    # L espace des milliers doublé : « 1 250 » se lisait presque « 1250 » (le 1 est étroit).
    gs = [N.assembler(t.replace(" ", "  ")) for t in a["items"]]
    haut = max(2, math.ceil(max(g["haut"] for g in gs) + 0.15))
    il = min(14 * N.MM, (bas_z - haut_z - 40) / haut)
    # Au moins le modèle + 1 copie grise dans chaque moitié (« 4 705 » n'en avait aucune).
    moitie = (W - 2 * MARGE - 120) / len(gs)
    il = min(il, min((moitie - 60) / (2 * (g["largeur"] + 1.6) + 0.9) for g in gs))
    y_base = haut_z + (bas_z - haut_z - haut * il) / 2 + haut * il
    x0, x1 = MARGE + 60, W - MARGE - 60
    N.reglure(d, x0, x1, y_base, il, haut, 0)
    ep = max(6, round(il * 0.10))
    moitie = (x1 - x0) / len(gs)
    for k, g in enumerate(gs):
        bx = x0 + k * moitie + il * 0.6
        pas = (g["largeur"] + 1.6) * il
        nb = int((x0 + (k + 1) * moitie - bx - il * 0.3) / pas)
        for i in range(nb):
            if i == 0:
                N.dessiner(d, g, bx, y_base, il, BLEU, ep + 2)
            else:
                N.dessiner(d, g, bx, y_base, il, N.GRIS_REPASSE, ep, pointille=True, tirets=False)
                N.points_de_depart(d, g, bx, y_base, il, tous=True)
            bx += pas
        if k:
            xs = x0 + k * moitie
            d.line([(xs, y_base - haut * il - 10), (xs, y_base + 20)], fill=GRIS_LIGNE, width=6)


N.ACTIVITES["chiffres"] = (act_chiffres, lambda a: 470)


def phrase(texte, question, *choix, bon=0): return {"type": "phrase", "texte": texte, "question": question, "choix": list(choix), "bon": bon}


# Les bonnes réponses des sons (pour le corrigé) : les mots où l'on entend le son.
BONS_SONS = {
    "ou": {"souris", "hibou", "loup"}, "on": {"ballon", "poisson", "lion"}, "ch": {"chat", "vache", "chocolat"},
    "an": {"éléphant", "gant", "orange"}, "oi": {"oiseau", "roi", "étoile"}, "in": {"lapin", "raisin", "sapin"},
    "eu": {"feu", "jeu", "bleu"}, "o": {"bateau", "vélo", "piano"}, "s": {"poisson", "soleil", "serpent"},
    "è": {"baleine", "maison", "lait"},
}


# ── LES 15 JOURS (thèmes et badges de l'ancien « Vers le CE1 ») ──────────────
SEMAINES = {1: ("Le jardin", "🌻"), 2: ("La forêt et la montagne", "🏔️"), 3: ("La mer", "🐚")}


def JD(sem, jour, badge, *acts):
    j = J(sem, jour, f"Badge du jour : {badge} !", *acts)
    j["decor"] = SEMAINES[sem][1]
    j["badge"] = badge
    return j


JOURS = [
    # ── Semaine 1 : le jardin ──
    JD(1, 1, "le compteur",
       compter(("🌸", 7), ("🐞", 9), ("🦋", 6)),
       calculs("3 + 2", "4 + 4", "5 + 1", "2 + 6"),
       son("ou", ("🐭", "souris"), ("🌹", "rose"), ("🦉", "hibou"), ("🐱", "chat"), ("🐺", "loup"), ("🍎", "pomme")),
       chiffres("1", "2")),
    JD(1, 2, "l'as des sons",
       plus_grand((12, 21, 9), (15, 5, 10), (8, 18, 11)),
       son("on", ("🎈", "ballon"), ("🌳", "arbre"), ("🐟", "poisson"), ("🐝", "abeille"), ("🦁", "lion"), ("🍎", "pomme")),
       tracer("maman")),
    JD(1, 3, "le calculateur",
       calculs("9 + 9", "7 + 6", "8 + 5", "6 + 6"),
       son("ch", ("🐱", "chat"), ("🐟", "poisson"), ("🐄", "vache"), ("🌙", "lune"), ("🍫", "chocolat"), ("🏠", "maison")),
       phrase("Le chat dort sous le pommier. Il fait chaud.", "Où dort le chat ?", "sous le pommier", "dans la mer"),
       chiffres("3", "4")),
    JD(1, 4, "le géomètre",
       repasse("rond carre triangle rectangle"),
       entoure("triangle", "rond triangle carre triangle rond carre triangle carre rond triangle carre rond"),
       son("an", ("🐘", "éléphant"), ("🐱", "chat"), ("🧤", "gant"), ("🌙", "lune"), ("🍊", "orange"), ("🚗", "auto"))),
    JD(1, 5, "le lecteur",
       compter(("🐝", 12)),
       enlever(("🍎", 10, 2), ("🎈", 9, 4)),
       phrase("Léo a un ballon rouge. Il joue avec son chien dans le jardin.", "Avec qui joue Léo ?",
              "son chat", "son chien", bon=1),
       chiffres("5", "6")),
    # ── Semaine 2 : la forêt et la montagne ──
    JD(2, 1, "le grimpeur",
       calculs("20 + 5", "30 + 7", "40 + 6", "50 + 9"),
       compter(("🌲", 8), ("🍄", 14)),
       son("oi", ("🐦", "oiseau"), ("🐸", "grenouille"), ("👑", "roi"), ("🍎", "pomme"), ("⭐", "étoile"), ("🌙", "lune")),
       chiffres("7", "8")),
    JD(2, 2, "le malin",
       calculs("8 + 7", "6 + 9", "7 + 8", "9 + 5"),
       son("in", ("🐇", "lapin"), ("🦊", "renard"), ("🍇", "raisin"), ("🐮", "vache"), ("🌲", "sapin"), ("⚽", "ballon")),
       tracer("un oiseau", "un oiseau", phrase=True)),
    JD(2, 3, "l'horloger",
       heure((8, "🥣"), (12, "🍝"), (3, "⚽")),
       calculs("25 + 5", "34 + 6", "12 + 8", "15 + 5"),
       son("eu", ("🔥", "feu"), ("🐱", "chat"), ("🎲", "jeu"), ("🚌", "bus"), ("🔵", "bleu"), ("🌲", "sapin")),
       chiffres("9", "0")),
    JD(2, 4, "le marchand",
       monnaie((1, 1, 1, 1, 1), (2, 2, 1), (5, 5)),
       payer(("🍦", 3), ("🥐", 2), ("🧃", 4)),
       tracer("la montagne")),
    JD(2, 5, "le champion",
       plus_grand((30, 13, 23), (19, 91, 60)),
       enlever(("🍐", 8, 3), ("⚽", 7, 5)),
       phrase("Zoé monte sur la montagne. En haut, elle voit un grand lac.", "Que voit Zoé ?",
              "un lac", "un avion"),
       chiffres("10", "12")),
    # ── Semaine 3 : la mer ──
    JD(3, 1, "le plongeur",
       compter(("🐟", 11), ("🐚", 15)),
       calculs("40 + 20", "50 + 30", "60 + 10", "10 + 10"),
       son("o", ("⛵", "bateau"), ("🐱", "chat"), ("🚲", "vélo"), ("🌙", "lune"), ("🎹", "piano"), ("🐝", "abeille")),
       chiffres("15", "20")),
    JD(3, 2, "le pêcheur",
       calculs("7 + 7", "8 + 8", "9 + 9", "6 + 6", consigne="Je calcule les doubles."),
       relier(("bateau", "⛵"), ("poisson", "🐟"), ("crabe", "🦀"), graine=6),
       tracer("la mer")),
    JD(3, 3, "le partageur",
       compter(("⭐", 13), ("🦀", 8)),
       calculs("10 − 5", "14 − 7", "12 − 6", "8 − 4", consigne="Je calcule les moitiés."),
       son("s", ("🐟", "poisson"), ("🌹", "rose"), ("☀️", "soleil"), ("🦓", "zèbre"), ("🐍", "serpent"), ("🏺", "vase")),
       chiffres("13", "31")),
    JD(3, 4, "le savant",
       calculs("30 + 30", "25 + 25", "40 + 40", "20 + 20", consigne="Je calcule les doubles."),
       son("è", ("🐋", "baleine"), ("🐱", "chat"), ("🏠", "maison"), ("🌙", "lune"), ("🥛", "lait"), ("🍚", "riz")),
       phrase("Une grande baleine passe au loin dans la mer. Lina lui fait coucou.",
              "Qui passe dans la mer ?", "un chat", "une baleine", bon=1),
       chiffres("50", "100")),
    JD(3, 5, "le héros du CE1",
       calculs("10 + 10 + 10", "50 + 50", "20 + 20 + 20", "5 + 5 + 5"),
       dict(lire(("🌋", ["volcan", "lune", "robot"]), ("🐠", ["chat", "poisson", "pomme"]),
                 ("🏖️", ["plage", "moto", "lit"])), bons={"volcan", "poisson", "plage"}),
       tracer("en route", "en route", phrase=True)),
]


# ── LES PAGES DE FIERTÉ (3 semaines) ──────────────────────────────────────────
def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=VERT, width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "du CP", W / 2, 720, police("ariblk.ttf", 170), VERT_FONCE)
    for e, x, y, t in [("☀️", 420, 1150, 240), ("🐚", 2050, 1080, 200), ("🌻", 520, 1650, 190),
                       ("🏔️", 1980, 1700, 230), ("🖍️", 470, 2150, 170), ("🐠", 2030, 2280, 190)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1450
    margo(img, (W - wm.width * hm / wm.height) / 2, 960, hm)
    d.text((MARGE + 60, 2560), "Ce cahier appartient à :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "En route vers le CE1 !  3 semaines · 15 jours", W / 2, 2900, police("ariblk.ttf", 72), BLEU)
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
    y0, hl = 760, 760
    for s in range(3):
        y = y0 + s * hl
        nom, e = SEMAINES[s + 1]
        d.rounded_rectangle([MARGE, y, W - MARGE, y + hl - 50], radius=40, fill=(248, 250, 252),
                            outline=GRIS_LIGNE, width=5)
        emoji(img, e, MARGE + 90, y + 80, 90)
        d.text((MARGE + 160, y + 40), f"Semaine {s + 1} : {nom}", font=police("ariblk.ttf", 62), fill=ORANGE)
        for j in range(5):
            jour = JOURS[s * 5 + j]
            cx = MARGE + 230 + j * 330
            etoile(d, cx, y + 330, 100, largeur=9)
            texte_centre(d, f"Jour {j + 1}", cx, y + 450, police("arialbd.ttf", 44), NAVY)
            fb = police("arialbd.ttf", 34)
            for k, l in enumerate(_couper(d, jour["badge"], fb, 300)):
                texte_centre(d, l, cx, y + 510 + k * 42, fb, (120, 130, 150))
        emoji(img, "🏅", W - MARGE - 170, y + 330, 170)
    pied(d, "Ma médaille à la fin de chaque semaine")
    return img


SAIS_FAIRE = {
    1: [("👀", "Je compte et je calcule."), ("👂", "J'entends ou, on, ch, an.")],
    2: [("⏰", "Je lis l'heure, je compte les euros."), ("👂", "J'entends oi, in, eu.")],
    3: [("➕", "Je connais les doubles."), ("📖", "Je lis de petites histoires !")],
}


def fin_de_semaine(s):
    N.SAIS_FAIRE = SAIS_FAIRE
    return N.fin_de_semaine(s)


def diplome():
    img = N.diplome()
    d = ImageDraw.Draw(img)
    # Le sous-titre et la phrase du bas changent : « du cahier de vacances du CP ».
    d.rectangle([MARGE, 600, W - MARGE, 760], fill=BLANC)
    texte_centre(d, "du cahier de vacances du CP", W / 2, 620, police("ariblk.ttf", 92), NAVY)
    d.rectangle([MARGE, 2285, W - MARGE, 2428], fill=BLANC)
    texte_centre(d, "Je suis prêt, je suis prête pour le CE1 !", W / 2, 2300, police("ariblk.ttf", 84), VERT_FONCE)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def enregistrer(img, base):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def page_qr_corrige(classe, numero):
    """⭐ 15/12 (« le QR code doit renvoyer vers le corrigé ») : le cahier imprimé n'a PAS
    les réponses ; la dernière page envoie au corrigé EN LIGNE, qui finit lui-même par
    la page du Coach : cahier → corrigé → Coach."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    texte_centre(d, "Feuille à part, à détacher", W / 2, 130, police("arialbd.ttf", 60), (120, 130, 150))
    texte_centre(d, "Les corrigés", W / 2, 230, police("ariblk.ttf", 150), NAVY)
    margo(img, W / 2 - 300, 430, 720)
    f = police("comicbd.ttf", 92)
    y = 1260
    for t, c in [("Tu as fini une page ?", NAVY), ("Vérifie tes réponses avec un adulte :", NAVY), ("", NAVY),
                 ("les corrigés sont en ligne,", VERT_FONCE), ("page par page, en rouge.", VERT_FONCE)]:
        if t:
            texte_centre(d, t, W / 2, y, f, c)
        y += 125
    qr = Image.open(RACINE / "manim" / "cahier_assets" / f"qr-corrige-{classe}.png").convert("RGB").resize((820, 820))
    x0, y0 = (W - 900) // 2, 2000
    d.rounded_rectangle([x0, y0, x0 + 900, y0 + 900], radius=50, fill=BLANC, outline=VERT_FONCE, width=12)
    img.paste(qr, (x0 + 40, y0 + 40))
    texte_centre(d, "Je scanne avec un adulte", W / 2, y0 + 940, police("ariblk.ttf", 84), NAVY)
    texte_centre(d, "ou je vais sur eleveai.fr/cahier-vacances", W / 2, y0 + 1060, police("ariblk.ttf", 76), ORANGE)
    numero_de_page(img, numero, cy=H - 120)
    return img


def page_libre(numero, grand=False):
    """La page qui précède la feuille du QR (le dos du diplôme) : un cadre pour dessiner,
    ou un quadrillage pour le collège."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    texte_centre(d, "Mes notes" if grand else "Je dessine mes vacances", W / 2, 200, police("ariblk.ttf", 120), NAVY)
    x0, y0, x1, y1 = MARGE, 460, W - MARGE, H - 330
    if grand:
        for k in range(1, 28):
            x = x0 + (x1 - x0) * k / 28
            d.line([(x, y0), (x, y1)], fill=(214, 222, 232), width=3)
        for k in range(1, 36):
            y = y0 + (y1 - y0) * k / 36
            d.line([(x0, y), (x1, y)], fill=(214, 222, 232), width=3)
    d.rounded_rectangle([x0, y0, x1, y1], radius=20 if grand else 60, outline=VERT, width=12)
    numero_de_page(img, numero, cy=H - 120)
    return img


def ajouter_feuille_qr(pages, classe, enregistrer_, page_qr=None, grand=False):
    """⛔ 17/12, Frédéric : « le QR code avec corrigés doit être sur une page à part ».
    En recto verso, une page PAIRE s'imprime au dos de la précédente : le QR se
    retrouvait derrière le diplôme. Il tombe donc toujours sur une page IMPAIRE, la
    dernière : une feuille à lui seul, que l'adulte détache."""
    if len(pages) % 2:
        pages.append(enregistrer_(page_libre(len(pages) + 1, grand), "99-libre"))
    n = len(pages) + 1
    assert n % 2 == 1
    pages.append(enregistrer_(page_qr(n) if page_qr else page_qr_corrige(classe, n), "99-qr-corrige"))


def page_coach(classe, numero):
    """⭐ 15/12 : la dernière page du corrigé, en ligne aussi : « Une erreur ? Le Coach
    t'entraîne. » — le pont du cahier gratuit vers le Coach (QR avec utm)."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    texte_centre(d, "Et maintenant ?", W / 2, 230, police("ariblk.ttf", 150), NAVY)
    margo(img, W / 2 - 300, 430, 720)
    lignes_txt = [("Tu t'es trompé ? C'est normal :", NAVY),
                  ("c'est comme ça qu'on apprend !", NAVY),
                  ("", NAVY),
                  ("Le Coach d'EleveAI t'entraîne", VERT_FONCE),
                  ("une question à la fois, avec des dessins,", VERT_FONCE),
                  ("et il t'explique quand tu te trompes.", VERT_FONCE)]
    f = police("comicbd.ttf", 92)
    y = 1260
    for t, c in lignes_txt:
        if t:
            texte_centre(d, t, W / 2, y, f, c)
        y += 125
    qr = Image.open(RACINE / "manim" / "cahier_assets" / f"qr-coach-{classe}.png").convert("RGB").resize((820, 820))
    x0, y0 = (W - 900) // 2, 2080
    d.rounded_rectangle([x0, y0, x0 + 900, y0 + 900], radius=50, fill=BLANC, outline=VERT_FONCE, width=12)
    img.paste(qr, (x0 + 40, y0 + 40))
    texte_centre(d, "Je scanne avec un adulte", W / 2, y0 + 940, police("ariblk.ttf", 84), NAVY)
    texte_centre(d, "ou je tape : eleveai.fr/coach", W / 2, y0 + 1060, police("ariblk.ttf", 84), ORANGE)
    numero_de_page(img, numero, cy=H - 120)
    return img


def planches_corrige(faits, premier_numero):
    """Les pages des jours, réponses en rouge, 4 par feuille."""
    N.CORRIGE = True
    try:
        petites = [numero_de_page(N.page_jour(j), n).resize((1100, 1556), Image.LANCZOS) for n, j in faits]
    finally:
        N.CORRIGE = False
    feuilles = []
    for k in range(0, len(petites), 4):
        img = Image.new("RGB", (W, H), BLANC)
        d = ImageDraw.Draw(img)
        texte_centre(d, "Les corrigés", W / 2, 50, police("ariblk.ttf", 80), N.ROUGE_CORR)
        for i, p in enumerate(petites[k:k + 4]):
            x, y = 110 + (i % 2) * 1160, 165 + (i // 2) * 1590
            img.paste(p, (x, y))
            d.rectangle([x, y, x + 1100, y + 1556], outline=GRIS_LIGNE, width=4)
        numero_de_page(img, premier_numero + len(feuilles), cy=H - 105)
        feuilles.append(img)
    return feuilles


def cahier():
    pages = [enregistrer(couverture(), "00-couverture"),
             enregistrer(numero_de_page(tableau(), 2), "01-tableau")]
    faits = []
    for j in JOURS:
        faits.append((len(pages) + 1, j))
        pages.append(enregistrer(numero_de_page(N.page_jour(j), len(pages) + 1), f"s{j['sem']}-j{j['jour']}"))
        if j["jour"] == 5:
            pages.append(enregistrer(numero_de_page(fin_de_semaine(j["sem"]), len(pages) + 1),
                                     f"s{j['sem']}-medaille"))
    pages.append(enregistrer(numero_de_page(diplome(), len(pages) + 1, cy=H - 250), "99-diplome"))
    ajouter_feuille_qr(pages, "cp", enregistrer)
    # Le corrigé : un PDF À PART, en ligne (numéroté 1, 2, 3…), qui finit par le Coach.
    corr = [enregistrer(f, f"zz-corrige-{i + 1}") for i, f in enumerate(planches_corrige(faits, 1))]
    corr.append(enregistrer(page_coach("cp", len(corr) + 1), "zz-coach"))
    corr[0].save(SORTIE / "corrige-cp.pdf", "PDF", resolution=200, quality=80, save_all=True,
                 append_images=corr[1:])
    nom = SORTIE / "mon-cahier-de-vacances-cp.pdf"
    pages[0].save(nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(nom, len(pages), "pages")


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    if arg:
        s, jj = arg[1:].split("j")
        enregistrer(N.page_jour(next(x for x in JOURS if x["sem"] == int(s) and x["jour"] == int(jj))), arg)
    else:
        cahier()
