# Les pages de LANGAGE des cahiers « Maths et français » de maternelle (PS, MS, GS).
#
# ── POURQUOI CE FICHIER EXISTE (17/12/2026) ───────────────────────────────────
# Frédéric : « un cahier de vacances de PS à CM2 et 6e, non pas maths mais maths et français ».
# Le coach n'a pas de français avant le CP : on suit le programme du cycle 1 (BO n° 41 du
# 31/10/2024, version consolidée au BO n° 19 du 07/05/2026), domaine « Mobiliser le langage
# dans toutes ses dimensions », par âge. Contenu : cahier_mf_ps.py, cahier_mf_ms.py, cahier_mf_gs.py.
#
# ⭐ LES RÈGLES :
#   1. L'enfant ne lit pas : l'adulte lit la consigne et l'histoire. Les mots en gris, sous
#      les dessins, sont pour l'adulte : chaque dessin porte UN nom, sans hésiter.
#   2. ⛔ GRANDS DESSINS, deux jeux par page en PS et MS, trois au plus en GS.
#   3. ⭐ LES SONS SONT CALCULÉS : `MOTS` donne pour chaque dessin ses syllabes orales et sa
#      prononciation. Rime, premier son, nombre de syllabes en sortent ; un mauvais choix
#      arrête le programme. Pas de mot dont l'« e » final se discute dans les syllabes.
#   4. Écriture : capitales en MS, cursive des vidéos en GS (jamais b j v w x z ni accent).

import math
import random

from PIL import Image, ImageDraw

import cahier_noel_ulis as N
import cahier_cp_vacances as CP
import cahier_francais as F
import cahier_maternelle as MT
from cahier_maternelle import ECOUTE, ENTOURE, RELIE, TRACE, X0, X1, boite, couper, point
from cahier_noel_ulis import (
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, JAUNE_CLAIR, MARGE, NAVY, ORANGE, VERT, W, margo, pied, police, texte_centre,
)

VIOLET, GRIS = (124, 58, 237), (120, 130, 150)
POINTILLE = (150, 165, 190)

# ── LE DICTIONNAIRE SONORE ────────────────────────────────────────────────────
# dessin : (syllabes orales, prononciation). Un signe par son : S = ch, Z = j, 5 = in, @ = an,
# § = on, u = ou, y = u, e = é, E = è, 9 = eu, o = o (ouvert ou fermé), J = gn, j = « ill », w = « oi ».
MOTS = {
    "🍍": ("a-na-nas", "anana"), "🌳": ("arbre", "aRbR"), "🥑": ("a-vo-cat", "avoka"), "🐝": ("a-beille", "abEj"),
    "⚽": ("bal-lon", "bal§"), "🍌": ("ba-nane", "banan"), "⛵": ("ba-teau", "bato"), "👶": ("bé-bé", "bebe"),
    "🍬": ("bon-bon", "b§b§"), "🥦": ("bro-co-li", "bRokoli"), "🚌": ("bus", "bys"), "🎁": ("ca-deau", "kado"),
    "🦆": ("ca-nard", "kanaR"), "🥕": ("ca-rotte", "kaRot"), "🍄": ("cham-pi-gnon", "S@piJ§"),
    "🎩": ("cha-peau", "Sapo"), "🐱": ("chat", "Sa"), "🏰": ("châ-teau", "Sato"), "🧦": ("chau-ssette", "SosEt"),
    "🐴": ("che-val", "S9val"), "🐶": ("chien", "Sj5"), "🍫": ("cho-co-lat", "Sokola"), "🍋": ("ci-tron", "sitR§"),
    "🔑": ("clé", "kle"), "🐷": ("co-chon", "koS§"), "🐬": ("dau-phin", "dof5"), "🦷": ("dent", "d@"),
    "🐿️": ("é-cu-reuil", "ekyR9j"), "🐘": ("é-lé-phant", "elef@"), "🐌": ("es-car-got", "EskaRgo"),
    "⭐": ("é-toile", "etwal"), "🔥": ("feu", "f9"), "🌸": ("fleur", "fl9R"), "🐜": ("four-mi", "fuRmi"),
    "🍓": ("fraise", "fREz"), "🚀": ("fu-sée", "fyze"), "🎂": ("gâ-teau", "gato"), "🦔": ("hé-ri-sson", "eRis§"),
    "🦉": ("hi-bou", "ibu"), "🦘": ("kan-gou-rou", "k@guRu"), "🥝": ("ki-wi", "kiwi"), "🦙": ("la-ma", "lama"),
    "🐰": ("la-pin", "lap5"), "🛏️": ("lit", "li"), "📕": ("livre", "livR"), "🐺": ("loup", "lu"), "🌙": ("lune", "lyn"),
    "👓": ("lu-nettes", "lynEt"), "✋": ("main", "m5"), "🏠": ("mai-son", "mEz§"), "🔨": ("mar-teau", "maRto"),
    "🏍️": ("mo-to", "moto"), "🐑": ("mou-ton", "mut§"), "🥚": ("œuf", "9f"), "🐦": ("oi-seau", "wazo"),
    "🍊": ("o-range", "oR@Z"), "👂": ("o-reille", "oREj"), "🍞": ("pain", "p5"), "🐼": ("pan-da", "p@da"),
    "👖": ("pan-ta-lon", "p@tal§"), "🦋": ("pa-pi-llon", "papij§"), "🐟": ("poi-sson", "pwas§"), "🍎": ("pomme", "pom"),
    "🐔": ("poule", "pul"), "🍇": ("rai-sin", "REz5"), "🦊": ("re-nard", "R9naR"), "🦈": ("re-quin", "R9k5"),
    "🤖": ("ro-bot", "Robo"), "🥗": ("sa-lade", "salad"), "🎄": ("sa-pin", "sap5"), "🐍": ("ser-pent", "sERp@"),
    "🐵": ("singe", "s5Z"), "☀️": ("so-leil", "solEj"), "🐭": ("sou-ris", "suRi"), "🐢": ("tor-tue", "toRty"),
    "🚆": ("train", "tR5"), "🚲": ("vé-lo", "velo"), "📏": ("règle", "REgl"),
}
VOYELLES = "aeE9oiuy@§5"
for _e, (_s, _p) in MOTS.items():   # les syllabes écrites et les voyelles entendues doivent tomber d'accord
    assert len(_s.split("-")) == sum(c in VOYELLES for c in _p), (_e, _s, _p)
# Les dessins sans jeu de sons : juste leur nom, pour l'adulte.
NOMS = {
    "🚗": "voiture", "🧸": "nounours", "🪑": "chaise", "🧀": "fromage", "🦴": "os", "🪥": "brosse à dents",
    "🚪": "porte", "👟": "chaussure", "☂️": "parapluie", "🌧️": "pluie", "🎸": "guitare", "🥁": "tambour",
    "🎺": "trompette", "👕": "tee-shirt", "🎈": "ballon", "🧁": "petit gâteau", "🍐": "poire", "🐸": "grenouille",
    "🥖": "baguette",
}


def nom(e):
    if isinstance(e, tuple):
        e = e[0]
    return MOTS[e][0].replace("-", "") if e in MOTS else NOMS[e]


def nb_syllabes(e):
    return len(MOTS[e][0].split("-"))


def rime(e):
    p = MOTS[e][1]
    return p[max(i for i, c in enumerate(p) if c in VOYELLES):]


def debut(e):
    """La première syllabe entendue, consonnes et voyelle : ba(llon), ca(nard)."""
    p = MOTS[e][1]
    return p[:min(i for i, c in enumerate(p) if c in VOYELLES) + 1]


SONS = {"é": "e", "ch": "S", "u": "y", "r": "R"}   # les autres sons s'écrivent comme leur lettre


def rouge():
    return N.CORRIGE


def gros(img, e, cx, cy, taille):
    """⛔ Sans le sélecteur U+FE0F : avec lui, PIL coupe le bord gauche du dessin (moto, nuage, lit)."""
    MT.gros(img, e.replace("\ufe0f", ""), cx, cy, taille)


def ensemble(t):
    """Un guillemet ne part jamais seul à la ligne."""
    return t.replace("« ", "«\u00a0").replace(" »", "\u00a0»")


def equilibrer(d, texte, f, largeur):
    """Deux lignes à peu près égales, plutôt qu'un mot tout seul sur la seconde."""
    lignes = couper(d, texte, f, largeur)
    if len(lignes) != 2:
        return lignes
    mots = " ".join(lignes).split(" ")
    return min(([" ".join(mots[:k]), " ".join(mots[k:])] for k in range(1, len(mots))),
               key=lambda c: max(d.textlength(x, font=f) for x in c))


# ── DESSINER UN « JETON » : un dessin, son ombre, une lettre, un mot ──────────
def jeton(img, d, tok, cx, cy, t, couleur=NAVY, larg=None):
    if isinstance(tok, tuple):
        tok, t = tok[0], t * tok[1]
    genre, _, c = tok.partition(":")
    if genre == "ombre":
        gros(img, c, cx, cy, t)
        s = MT._cache[(c.replace("\ufe0f", ""), round(t))]
        noir = Image.new("RGBA", s.size, (45, 55, 80, 255))
        img.paste(noir, (round(cx - s.width / 2), round(cy - s.height / 2)), s.getchannel("A"))
    elif genre in ("capitale", "script"):
        fichier = "arialbd.ttf" if genre == "capitale" else "comicbd.ttf"
        f = police(fichier, round(t * (.8 if len(c) == 1 or larg else .37)))   # les mots d'une rangée : même taille
        while larg and d.textlength(c, font=f) > larg:
            f = police(fichier, f.size - 4)
        x0, y0, x1, y1 = d.textbbox((0, 0), c, font=f)
        d.text((cx - (x0 + x1) / 2, cy - (y0 + y1) / 2), c, font=f, fill=couleur)
    elif genre == "cursive":
        g = N.assembler(c)
        il = min(t / (g["haut"] - g["bas"]), t * .5, (larg or t) / g["largeur"])
        x, y = cx - g["largeur"] * il / 2, cy + (g["haut"] + g["bas"]) / 2 * il
        MT._trait_lisse(d, g, x, y, il, couleur, max(8, il * .13))
        for px, py in g["points"]:
            point(d, x + px * il, y - py * il, max(7, il * .1), couleur)
    else:
        gros(img, tok, cx, cy, t)


def dire(d, a, bas, toks):
    """La ligne grise pour l'adulte : le nom de chaque dessin, dans l'ordre. Renvoie le nouveau bas."""
    if not a.get("dire"):
        return bas
    t, f = "Pour l'adulte : " + ", ".join(nom(e) for e in toks) + ".", police("arialbd.ttf", 46)
    while d.textlength(t, font=f) > X1 - X0:
        f = police("arialbd.ttf", f.size - 1)
    assert f.size >= 36, t
    d.text((X0, bas - 18), t, font=f, fill=GRIS, anchor="lm")
    return bas - 62


def cadre(img, d, y0, a, picto):
    return N.carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], a.get("picto") or picto)


def pinceau(d, pts, couleur, ep):
    """Un trait au bout rond, sans dents de scie."""
    for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
        m = max(1, round(math.hypot(xb - xa, yb - ya) / 3))
        for k in range(m + 1):
            point(d, xa + (xb - xa) * k / m, ya + (yb - ya) * k / m, ep / 2, couleur)


# ── LES JEUX ──────────────────────────────────────────────────────────────────
def act_grille(img, d, y0, a):
    """Des dessins en grand ; entourer tous ceux qui… (une famille, un son)."""
    haut, bas = cadre(img, d, y0, a, ENTOURE)
    toks, bons = a["toks"], a["bons"]
    bas = dire(d, a, bas, toks)
    pts, t = MT.places(len(toks), X0, haut, X1, bas, maxi=420)
    t *= .9
    for tok, (x, y) in zip(toks, pts):
        jeton(img, d, tok, x, y, t)
        if rouge() and tok in bons:
            N.entoure_rouge(d, x - t * .6, y - t * .57, x + t * .6, y + t * .57, 14)


def act_modele(img, d, y0, a):
    """Un modèle à gauche (cadre jaune), puis des dessins : lequel va avec ? Sans modèle : l'intrus."""
    haut, bas = cadre(img, d, y0, a, ENTOURE)
    bas = dire(d, a, bas, [e for m, c, _ in a["rangees"] for e in ([m] if m else []) + c if ":" not in e])
    ph = (bas - haut) / len(a["rangees"])
    for r, (mod, cands, bon) in enumerate(a["rangees"]):
        assert cands.count(bon) == 1, cands
        cy, u0 = haut + ph * (r + .5), X0
        if mod:
            boite(d, X0, cy - ph / 2 + 12, X0 + 470, cy + ph / 2 - 12, bord=JAUNE_BORD, fond=JAUNE_CLAIR)
            jeton(img, d, mod, X0 + 235, cy, min(380, ph * .74))
            u0 = X0 + 520
        pas = (X1 - u0) / len(cands)
        t = min(400, ph * .74, pas * .78)
        for i, c in enumerate(cands):
            x = u0 + pas * (i + .5)
            jeton(img, d, c, x, cy, t)
            if rouge() and c == bon:
                rx, ry = min(pas * .49, t * .66), min(ph * .49, t * .62)
                N.entoure_rouge(d, x - rx, cy - ry, x + rx, cy + ry, 14)
        if not mod and r:
            d.line([(X0, cy - ph / 2), (X1, cy - ph / 2)], fill=GRIS_LIGNE, width=6)


def act_relier(img, d, y0, a):
    """Relier ceux du haut à ceux du bas (ombre, rime, contraire, ce qui va ensemble)."""
    haut, bas = cadre(img, d, y0, a, RELIE)
    paires, n, perm = a["paires"], len(a["paires"]), a["perm"]
    assert sorted(perm) == list(range(n)) and any(i != p for i, p in enumerate(perm))
    bas = dire(d, a, bas, [p[0] for p in paires] + [paires[k][1] for k in perm])
    pas = (X1 - X0) / n
    t = min(360, pas * .7, (bas - haut - 210) / 2)
    xs = [X0 + pas * (i + .5) for i in range(n)]
    ya, yb = haut + t + 42, bas - t - 46
    for i, x in enumerate(xs):
        jeton(img, d, paires[i][0], x, haut + t / 2, t)
        jeton(img, d, paires[perm[i]][1], x, bas - t / 2 - 5, t)
        point(d, x, ya)
        point(d, x, yb)
    if rouge():
        for i in range(n):
            MT.lien(d, (xs[i], ya), (xs[perm.index(i)], yb))


def act_ecoute(img, d, y0, a):
    """L'adulte lit (une histoire, ou juste une question) ; l'enfant entoure le bon dessin.
    Deux questions d'une histoire : côte à côte. Sans histoire : l'une sous l'autre."""
    haut, bas = cadre(img, d, y0, a, ECOUTE)
    y, ft, fq = haut - 10, police("comicbd.ttf", 64), police("ariblk.ttf", 56)
    for ligne in couper(d, ensemble(a["texte"]), ft, X1 - X0 - 10) if a["texte"] else []:
        d.text((X0 + 5, y), ligne, font=ft, fill=NAVY)
        y += 82
    y += 14 if a["texte"] else 0
    qs, cote = a["questions"], bool(a["texte"])
    nc = len(qs) if cote else 1
    ph, lw = (bas - y) / (1 if cote else len(qs)), (X1 - X0 - 40 * (nc - 1)) / nc
    coupes = [equilibrer(d, t, fq, lw - 70) for t, *_ in qs]
    nl = max(map(len, coupes))
    for i, (texte, cands, bon) in enumerate(qs):
        assert cands.count(bon) == 1, texte
        x, yy = (X0 + i * (lw + 40), y) if cote else (X0, y + i * ph)
        boite(d, x, yy + 6, x + lw, yy + ph - 8, bord=GRIS_LIGNE, ep=6)
        for k, ligne in enumerate(coupes[i]):
            d.text((x + lw / 2, yy + 62 + (k + (nl - len(coupes[i])) / 2) * 72), ligne, font=fq, fill=VIOLET, anchor="mm")
        yh, pas = yy + 40 + nl * 72, (lw - 40) / len(cands)
        cy, t = (yh + yy + ph - 20) / 2, min(460, pas * .78, (yy + ph - 20 - yh) * .84)
        for k, c in enumerate(cands):
            cx = x + 20 + pas * (k + .5)
            jeton(img, d, c, cx, cy, t)
            if rouge() and c == bon:
                rx = min(pas * .5, t * .64)
                N.entoure_rouge(d, cx - rx, cy - t * .57, cx + rx, cy + t * .57, 14)


def act_syllabes(img, d, y0, a):
    """Frapper le mot dans ses mains ; colorier un rond par syllabe."""
    haut, bas = cadre(img, d, y0, a, "👏")
    ph = (bas - haut) / len(a["mots"])
    for i, e in enumerate(a["mots"]):
        cy, n = haut + ph * (i + .5), nb_syllabes(e)
        gros(img, e, X0 + 200, cy, min(350, ph * .82))
        d.text((X0 + 410, cy), nom(e), font=police("arialbd.ttf", 46), fill=GRIS, anchor="lm")
        nb = n if a["juste"] else a["ronds"]
        assert n <= nb
        r, pas = min(120, ph * .34), min(330, (X1 - X0 - 740) / nb)
        for k in range(nb):
            x, plein = X0 + 740 + pas * (k + .5), rouge() and k < n
            d.ellipse([x - r, cy - r, x + r, cy + r], fill=MT.ROUGE_CLAIR if plein else BLANC,
                      outline=N.ROUGE_CORR if plein else NAVY, width=12)
        if i:
            d.line([(X0, cy - ph / 2), (X1, cy - ph / 2)], fill=GRIS_LIGNE, width=6)


def act_lettres(img, d, y0, a):
    """Retrouver une lettre parmi d'autres."""
    haut, bas = cadre(img, d, y0, a, ENTOURE)
    cible, suite = a["cible"], a["lettres"]
    assert suite.count(cible) >= 2
    lw, cy = min(430, bas - haut - 40), (haut + bas) / 2
    boite(d, X0, cy - lw / 2, X0 + lw, cy + lw / 2, bord=JAUNE_BORD, fond=JAUNE_CLAIR)
    jeton(img, d, "capitale:" + cible, X0 + lw / 2, cy, lw * .85, VIOLET)
    pts, t = MT.places(len(suite), X0 + lw + 60, haut, X1, bas, maxi=330)
    for i, (c, (x, y)) in enumerate(zip(suite, pts)):
        jeton(img, d, "capitale:" + c, x, y, t * (1 if i % 2 else .86), MT.GS.COULEURS_FORMES[i * 2 % 5])
        if rouge() and c == cible:
            N.entoure_rouge(d, x - t * .55, y - t * .55, x + t * .55, y + t * .55, 13)


# Le geste de chaque capitale : les traits dans l'ordre (x, y), 1 = la hauteur de la lettre.
_rond = [(.42 - .42 * math.sin(k * math.pi / 30), .5 + .5 * math.cos(k * math.pi / 30)) for k in range(61)]
CAPITALES = {
    "I": [[(0, 1), (0, 0)]], "L": [[(0, 1), (0, 0), (.55, 0)]], "T": [[(.36, 1), (.36, 0)], [(0, 1), (.72, 1)]],
    "E": [[(0, 1), (0, 0)], [(0, 1), (.55, 1)], [(0, .5), (.46, .5)], [(0, 0), (.55, 0)]],
    "H": [[(0, 1), (0, 0)], [(.66, 1), (.66, 0)], [(0, .5), (.66, .5)]],
    "O": [_rond], "A": [[(.4, 1), (0, 0)], [(.4, 1), (.8, 0)], [(.14, .35), (.66, .35)]],
    "M": [[(0, 1), (0, 0)], [(0, 1), (.42, .3), (.84, 1), (.84, 0)]],
}


def act_capitales(img, d, y0, a):
    """Repasser de grandes lettres capitales, puis en écrire une seul."""
    haut, bas = cadre(img, d, y0, a, TRACE)
    ph, nb = (bas - haut) / len(a["lettres"]), 5
    for r, c in enumerate(a["lettres"]):
        h, traits = min(300, ph * .66), CAPITALES[c]
        yb, larg = haut + ph * (r + .5) + h / 2, max(x for t in traits for x, _ in t) * h
        for y, coul in ((yb - h, GRIS_LIGNE), (yb, NAVY)):
            d.line([(X0, y), (X1, y)], fill=coul, width=6)
        for k in range(nb):
            cx = X0 + (X1 - X0) / nb * (k + .5)
            if k == nb - 1:   # la dernière place est vide : l'enfant écrit seul
                d.rounded_rectangle([cx - 185, yb - h - 25, cx + 185, yb + 25], radius=36, fill=BLANC, outline=GRIS_LIGNE,
                                    width=7)
            for t in traits:
                pts = [(cx - larg / 2 + x * h, yb - y * h) for x, y in t]
                if k < nb - 1:
                    pinceau(d, pts, BLEU if k == 0 else (186, 198, 216), 24 if k == 0 else 20)
                elif rouge():
                    pinceau(d, pts, N.ROUGE_CORR, 20)
            if 0 < k < nb - 1:
                for t in traits:
                    point(d, cx - larg / 2 + t[0][0] * h, yb - t[0][1] * h, 17, VERT)


def act_ecritures(img, d, y0, a):
    """Relier la même lettre (ou le même mot) : en capitales, en script, en cursive."""
    haut, bas = cadre(img, d, y0, a, RELIE)
    ls, cols = a["lettres"], a["colonnes"]
    n, ph, mots = len(ls), (bas - haut) / len(ls), max(map(len, ls)) > 1
    xs = [X0 + (X1 - X0) * (k + .5) / len(cols) for k in range(len(cols))]
    t, e = min(ph * .84, 230), 350 if mots else 190
    ordres = [ls, ls[1:] + ls[:1], ls[::-1]][:len(cols)]
    for j, (genre, rang) in enumerate(zip(cols, ordres)):
        for i, c in enumerate(rang):
            cy = haut + ph * (i + .5)
            jeton(img, d, f"{genre}:{c.upper() if genre == 'capitale' else c}", xs[j], cy, t, larg=2 * e - 110)
            for cote in [-1] * (j > 0) + [1] * (j < len(cols) - 1):
                point(d, xs[j] + cote * e, cy, 20)
    if rouge():
        for j in range(len(cols) - 1):
            for c in ls:
                MT.lien(d, (xs[j] + e, haut + ph * (ordres[j].index(c) + .5)),
                        (xs[j + 1] - e, haut + ph * (ordres[j + 1].index(c) + .5)))


def act_mot(img, d, y0, a):
    """Copier un mot en capitales (une lettre par case), ou écrire les lettres qui manquent."""
    haut, bas = cadre(img, d, y0, a, TRACE)
    ph, copie = (bas - haut) / len(a["mots"]), a["trous"] is None
    for r, (e, mot) in enumerate(a["mots"]):
        cy, n = haut + ph * (r + .5), len(mot)
        c = min(290, (X1 - X0 - 560) / n, (ph - 70) / 2 if copie else ph - 36)
        gros(img, e, X0 + 230, cy, min(400, ph * .84))
        x0 = X0 + 540 + (X1 - X0 - 540 - n * c) / 2
        f = police("arialbd.ttf", round(c * .72))
        vides = set(range(n)) if copie else {i for i, x in enumerate(mot) if x in a["trous"][r]}
        assert vides
        for k in range(2 if copie else 1):
            yy = cy - c - 12 + k * (c + 24) if copie else cy - c / 2
            for i, lettre in enumerate(mot):
                vide, x = i in vides and (k == 1 or not copie), x0 + i * c
                d.rectangle([x, yy, x + c, yy + c], fill=BLANC if vide else (237, 229, 254), outline=NAVY, width=8)
                if not vide or rouge():
                    d.text((x + c / 2, yy + c / 2), lettre, font=f, fill=N.ROUGE_CORR if vide else NAVY, anchor="mm")


def act_ordre(img, d, y0, a):
    """L'adulte raconte ; l'enfant numérote les trois images."""
    haut, bas = cadre(img, d, y0, a, ECOUTE)
    y, ft = haut - 10, police("comicbd.ttf", 64)
    for ligne in couper(d, ensemble(a["texte"]), ft, X1 - X0 - 10):
        d.text((X0 + 5, y), ligne, font=ft, fill=NAVY)
        y += 82
    y += 20
    lw = (X1 - X0 - 100) / 3
    assert sorted(a["perm"]) == [0, 1, 2]
    for i, p in enumerate(a["perm"]):
        x = X0 + i * (lw + 50)
        boite(d, x, y, x + lw, bas - 215)
        jeton(img, d, a["ordre"][p], x + lw / 2, (y + bas - 215) / 2, min(400, (bas - 215 - y) * .84))
        N.case(d, x + lw / 2 - 95, bas - 195, 190, 190)
        if rouge():
            N.ecrit_rouge(d, x + lw / 2, bas - 100, p + 1, 190)


def act_prenom(img, d, y0, a):
    """Le prénom : l'adulte l'écrit en capitales ; l'enfant le suit du doigt, puis écrit."""
    haut, bas = cadre(img, d, y0, a, TRACE)
    n, f = len(a["aides"]), police("arialbd.ttf", 48)
    ph = (bas - haut) / (n + 1)
    for k, aide in enumerate(["L'adulte écrit le prénom ici, en LETTRES CAPITALES :"] + a["aides"]):
        yh, yb = haut + k * ph + 70, haut + (k + 1) * ph - 14
        d.text((X0 + 10, yh - 36), aide, font=f, fill=GRIS, anchor="lm")
        boite(d, X0, yh, X1, yb, bord=JAUNE_BORD if k == 0 else NAVY, fond=JAUNE_CLAIR if k == 0 else BLANC)
        if rouge():
            jeton(img, d, "capitale:" + ("L" if "première" in aide else "LINA"), W / 2, (yh + yb) / 2,
                  min(330, (yb - yh) * .75), N.ROUGE_CORR, larg=900)
            d.text((X0 + 40, (yh + yb) / 2), "Par exemple :", font=f, fill=N.ROUGE_CORR, anchor="lm")


def _cursif(d, g, x, y, il, couleur, ep):
    for t in g["traits"]:
        pinceau(d, [(x + u * il, y - v * il) for u, v in t], couleur, ep)
    for u, v in g["points"]:
        point(d, x + u * il, y - v * il, ep * .75, couleur)


def act_cursive(img, d, y0, a):
    """La cursive des vidéos : le modèle bleu, des copies grises à repasser, puis la place d'écrire seul."""
    haut, bas = cadre(img, d, y0, a, TRACE)
    g, rangs = N.assembler(a["mot"]), a["rangs"]
    h, b = max(2, math.ceil(g["haut"] + .1)), max(0, math.ceil(-g["bas"] - .05))
    ph, places = (bas - haut) / rangs, 1 if rangs > 1 else a["copies"] + 2
    il = min(125, (ph - (50 if rangs == 1 else 24)) / (h + b), (X1 - X0 - 40) / (places * (g["largeur"] + 1)))
    for r in range(rangs):
        y = haut + ph * (r + .5) + (h - b) / 2 * il
        N.reglure(d, X0, X1, y, il, h, b)
        pas, ep = (X1 - X0 - 40) / places, il * .12
        for k in range(places):
            x = X0 + 30 + k * pas
            if k + r == 0:
                _cursif(d, g, x, y, il, BLEU, ep * 1.2)
            elif k + r < (rangs - 1 if rangs > 1 else places - 1):
                _cursif(d, g, x, y, il, (178, 192, 212), ep)
                N.points_de_depart(d, g, x, y, il, tous=True)
            elif rouge():
                _cursif(d, g, x, y, il, N.ROUGE_CORR, ep)


# ── LE GRAPHISME ──────────────────────────────────────────────────────────────
def _onde(sorte, x0, x1, cy, amp, n):
    """Une ligne de vagues, de ponts ou de boucles, de gauche à droite."""
    pts, larg, pas = [], x1 - x0, 60
    for k in range(n * pas + 1):
        u = k / pas
        if sorte == "vagues":
            pts.append((x0 + larg * u / n, cy - amp * math.sin(2 * math.pi * u)))
        elif sorte == "ponts":   # des arches : on monte, on redescend, on repart
            e = min(int(u), n - 1)
            pts.append((x0 + larg * (e + .5 - .5 * math.cos(math.pi * (u - e))) / n,
                        cy + amp - 2 * amp * abs(math.sin(math.pi * (u - e)))))
        else:   # des boucles, comme une suite de « e » : on repart en arrière tout en haut
            p = larg / (n + .7)
            pts.append((x0 + p * (u + .1) + p * .4 * math.sin(2 * math.pi * u), cy + amp * math.cos(2 * math.pi * u)))
    return pts


def _nuage(d, cx, cy):
    """Un nuage dessiné : le bas de celui de la police est coupé."""
    ronds = [(-150, 30, 80), (-60, -35, 95), (60, -20, 110), (165, 35, 75)]
    for marge, coul in ((10, GRIS), (0, (226, 236, 248))):
        for x, y, r in ronds:
            point(d, cx + x, cy + y, r + marge, coul)
        d.rounded_rectangle([cx - 225 - marge, cy + 10 - marge, cx + 235 + marge, cy + 110 + marge], radius=55, fill=coul)


def act_graphisme(img, d, y0, a):
    haut, bas = cadre(img, d, y0, a, TRACE)
    s, traces, seul = a["sorte"], [], []
    if s == "debout":   # la pluie : de haut en bas
        for k in range(3):
            _nuage(d, X0 + (X1 - X0) * (k + .5) / 3, haut + 130)
        for k in range(9):
            x = X0 + 130 + (X1 - X0 - 260) * k / 8
            traces.append([(x, haut + 290), (x, bas - 165)])
            gros(img, "🌷" if k % 2 else "🌼", x, bas - 75, 120)
    elif s == "couches":   # de gauche à droite
        for k, (g, dr) in enumerate(a["decor"]):
            cy = haut + (bas - haut) * (k + .5) / len(a["decor"])
            gros(img, g, X0 + 130, cy, 210)
            gros(img, dr, X1 - 130, cy, 210)
            traces.append([(X0 + 290, cy), (X1 - 290, cy)])
    elif s == "ronds":
        pts, t = MT.places(6, X0, haut, X1, bas)
        for i, (x, y) in enumerate(pts):
            r = t * (.5 if i % 2 else .42)
            traces.append([(x - r * math.sin(k * math.pi / 60), y - r * math.cos(k * math.pi / 60)) for k in range(121)])
    elif s == "points":
        pts, t = MT.places(8, X0, haut, X1, bas)
        for x, y in pts:
            r = t * .42
            d.ellipse([x - r, y - r, x + r, y + r], fill=BLANC, outline=ORANGE, width=14)
            if rouge():
                point(d, x, y, 34, N.ROUGE_CORR)
    elif s == "echelle":
        for k in range(3):
            x, demi = X0 + (X1 - X0) * (k + .5) / 3, 210
            for cote in (-1, 1):
                d.rounded_rectangle([x + cote * demi - 20, haut + 10, x + cote * demi + 20, bas - 10], radius=18,
                                    fill=MT.MARRON)
            for j in range(5):
                yy = haut + 10 + (bas - haut - 20) * (j + .5) / 5
                traces.append([(x - demi + 40, yy), (x + demi - 47, yy)])
    else:   # vagues, ponts, boucles : on repasse, puis on continue seul sur la dernière ligne
        nl = len(a["decor"])
        ph = (bas - haut) / nl
        for k, e in enumerate(a["decor"]):
            cy = haut + ph * (k + .5)
            gros(img, e, X0 + 120, cy, min(230, ph * .72))
            pts = _onde(s, X0 + 300, X1 - 20, cy, min(105, ph * .3), a["n"])
            if s != "vagues":
                yb = max(y for _, y in pts)
                d.line([(X0 + 280, yb), (X1, yb)], fill=GRIS_LIGNE, width=6)
            if k == nl - 1:
                coupe = round(len(pts) * 2 / a["n"])
                seul, pts = pts[coupe:], pts[:coupe + 1]
            traces.append(pts)
    for pts in traces:
        if rouge():
            pinceau(d, pts, N.ROUGE_CORR, 15)
        else:
            N.pointilles(d, pts, POINTILLE, 15)
            point(d, *pts[0], 24, VERT)
    if rouge() and seul:
        pinceau(d, seul, N.ROUGE_CORR, 15)


# La hauteur voulue d'un jeu : (deux jeux par page, trois jeux par page).
HAUTEURS = {
    "grille": (1050, 580), "modele": (1050, 760), "relier": (1000, 800), "ecoute": (1120, 1010), "syllabes": (1050, 760),
    "lettres": (950, 700), "capitales": (1100, 900), "ecritures": (950, 760), "mot": (950, 760), "ordre": (1150, 1050),
    "prenom": (1100, 900), "graphisme": (1100, 800), "cursive": (800, 600),
}
for _t, _h in HAUTEURS.items():
    N.ACTIVITES["l_" + _t] = (globals()["act_" + _t], lambda a, h=_h: a["haut"] or h[a["trois"]])


def _l(t, consigne, haut=None, **k):
    return {"type": "l_" + t, "consigne": consigne, "haut": haut, "trois": False, **k}


# ── ÉCRIRE LE CONTENU ─────────────────────────────────────────────────────────
def famille(consigne, bons, autres, graine=1):
    """Entourer tous ceux d'une famille (les animaux, ce qui se mange…)."""
    bons, autres = bons.split(), autres.split()
    toks = bons + autres
    assert len(set(toks)) == len(toks)
    random.Random(graine).shuffle(toks)
    return _l("grille", consigne, toks=toks, bons=set(bons), dire=True)


def son(s, dessins, partout=False):
    """Le mot commence par le son (ou : on entend le son quelque part). Calculé depuis MOTS."""
    toks, p = dessins.split(), SONS.get(s, s)
    bons = {e for e in toks if (p in MOTS[e][1] if partout else MOTS[e][1][0] == p)}
    assert 3 <= len(bons) <= len(toks) - 2, (s, bons)
    consigne = f"Entoure quand tu entends « {s} »." if partout else f"Entoure si le mot commence par « {s} »."
    return _l("grille", consigne, toks=toks, bons=bons, dire=True, picto=ECOUTE)


def pareil(consigne, *r):
    return _l("modele", consigne, rangees=[(m, c.split(), b) for m, c, b in r], dire=False)


def ombres(consigne, *r):
    """Le dessin, puis trois ombres."""
    return _l("modele", consigne, rangees=[(m, ["ombre:" + e for e in c.split()], "ombre:" + m) for m, c in r], dire=False)


def _seul(rangs, trait, consigne):
    """« ⛵ 🎂 🐰 🌙 » : le modèle, puis des dessins dont UN SEUL partage le trait (rime, début)."""
    sortie = []
    for x in rangs:
        m, *c = x.split()
        bons = [e for e in c if trait(e) == trait(m)]
        assert len(bons) == 1, (m, bons)
        sortie.append((m, c, bons[0]))
    return _l("modele", consigne, rangees=sortie, dire=True, picto=ECOUTE)


def rimes(*r): return _seul(r, rime, "Entoure celui qui rime avec le premier.")
def meme_debut(*r): return _seul(r, debut, "Entoure celui qui commence pareil.")


def intrus(*r):
    return _l("modele", "Entoure celui qui ne va pas avec les autres.", rangees=[(None, x.split(), b) for x, b in r], dire=True)


def intrus_rime(*r):
    rangs = []
    for x in r:
        c = x.split()
        seuls = [e for e in c if [rime(o) for o in c].count(rime(e)) == 1]
        assert len(seuls) == 1 and len({rime(e) for e in c}) == 2, c
        rangs.append((None, c, seuls[0]))
    return _l("modele", "Entoure celui qui ne rime pas.", rangees=rangs, dire=True, picto=ECOUTE)


def premiere_lettre(*r):
    """(dessin, lettres proposées) : la bonne est la première lettre du nom."""
    rangs = []
    for e, c in r:
        bon = nom(e)[0].upper()
        assert c.count(bon) == 1, (e, c)
        rangs.append((e, ["capitale:" + x for x in c], "capitale:" + bon))
    return _l("modele", "Entoure la première lettre du mot.", rangees=rangs, dire=True)


def relier(consigne, perm, *paires, noms=True):
    return _l("relier", consigne, paires=[tuple(p.split()) for p in paires], perm=list(perm), dire=noms)


def relier_ombres(perm, dessins):
    return _l("relier", "Relie chaque dessin à son ombre.", paires=[(e, "ombre:" + e) for e in dessins.split()],
              perm=list(perm), dire=False)


def relier_rimes(perm, *paires):
    p = [tuple(x.split()) for x in paires]
    assert all(rime(a) == rime(b) for a, b in p) and len({rime(a) for a, _ in p}) == len(p), p
    return _l("relier", "Relie ceux qui riment.", paires=p, perm=list(perm), dire=True, picto=ECOUTE)


def q(question, choix, bon): return (question, choix if isinstance(choix, list) else choix.split(), bon)
def histoire(texte, *qs): return _l("ecoute", "Écoute l'histoire, puis réponds.", texte=texte, questions=list(qs))
def questions(*qs, consigne="Écoute. Entoure le bon dessin."):
    return _l("ecoute", consigne, texte="", questions=list(qs))
def syllabes(mots, juste=False, ronds=4, consigne="Frappe le mot. Colorie un rond par syllabe."):
    return _l("syllabes", consigne, mots=mots.split(), juste=juste, ronds=ronds)
def lettres(cible, suite): return _l("lettres", f"Entoure toutes les lettres {cible}.", cible=cible, lettres=list(suite))
def capitales(ls): return _l("capitales", "Repasse les lettres, puis écris seul.", lettres=list(ls))
def ecritures(*ls, colonnes=("capitale", "script", "cursive"), consigne="Relie la même lettre dans les trois écritures."):
    return _l("ecritures", consigne, lettres=list(ls), colonnes=colonnes)
def copier(*m): return _l("mot", "Écris le même mot, une lettre par case.", mots=list(m), trous=None)
def trous(consigne, *m): return _l("mot", consigne, mots=[(e, w) for e, w, _ in m], trous=[t for *_, t in m])
def ordre(texte, o, perm): return _l("ordre", "Écoute, puis écris 1, 2, 3 sous les images.", texte=texte, ordre=o, perm=perm)
def prenom(consigne, *aides): return _l("prenom", consigne, aides=list(aides))
def graphisme(sorte, consigne, *decor, n=4): return _l("graphisme", consigne, sorte=sorte, decor=list(decor), n=n)


def cursive(mot, copies=1, rangs=1, haut=None):
    return _l("cursive", "Repasse, puis écris seul.", haut, mot=mot, copies=copies, rangs=rangs)


# ── LES PAGES COMMUNES ET LE CAHIER ───────────────────────────────────────────
def page_langage(j):
    for a in j["activites"]:
        a["trois"] = len(j["activites"]) > 2
    img = N.page_jour(j)
    ImageDraw.Draw(img).text((1905, 200), "Je parle, j'écoute, j'écris", font=police("arialbd.ttf", 46), fill=VIOLET,
                             anchor="rm")
    return img


def cest_moi():
    """Page 4 : le prénom, le portrait. Elle évite une page vide avant le premier jour."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.text((MARGE, 170), "C'est moi !", font=police("ariblk.ttf", 150), fill=ORANGE)
    margo(img, W - MARGE - 330, 110, 430, fichier=N.MARGO2)
    f = police("comicbd.ttf", 66)
    d.text((MARGE, 590), "Je dis mon prénom. L'adulte l'écrit.", font=f, fill=VIOLET)
    boite(d, MARGE, 700, W - MARGE, 1060, bord=JAUNE_BORD, fond=JAUNE_CLAIR)
    d.text((MARGE, 1120), "Je dessine mon visage : les yeux, le nez, la bouche.", font=f, fill=VIOLET)
    boite(d, MARGE, 1230, W - MARGE, 2620, bord=VERT)
    cx, cy = W / 2, 1960
    N.pointilles(d, [(cx - 460 * math.sin(k * math.pi / 60), cy - 540 * math.cos(k * math.pi / 60)) for k in range(121)],
                 POINTILLE, 14)
    d.text((MARGE, 2680), "Je dis ce que j'aime. L'adulte l'écrit.", font=f, fill=VIOLET)
    for k in range(3):
        d.line([(MARGE, 2880 + k * 170), (W - MARGE, 2880 + k * 170)], fill=GRIS_LIGNE, width=6)
    pied(d, "Bonjour, Ti Margo !")
    return img


def page_mots(numero, titre="Mes mots préférés"):
    """Au dos de la médaille : l'enfant dit un mot, l'adulte l'écrit, l'enfant le dessine."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    texte_centre(d, titre, W / 2, 180, police("ariblk.ttf", 120), NAVY)
    texte_centre(d, "Je dis un mot que j'aime. L'adulte l'écrit. Je le dessine.", W / 2, 370, police("comicbd.ttf", 66), VIOLET)
    lw, hh = (W - 2 * MARGE - 70) / 2, 1370
    for k in range(4):
        x, y = MARGE + (k % 2) * (lw + 70), 530 + (k // 2) * (hh + 50)
        boite(d, x, y, x + lw, y + hh, bord=VIOLET)
        d.line([(x + 80, y + hh - 110), (x + lw - 80, y + hh - 110)], fill=NAVY, width=6)
    return N.numero_de_page(img, numero)


def fin_de_semaine(s):
    """La médaille, avec QUATRE réussites (deux en maths, deux en langage)."""
    toutes = N.SAIS_FAIRE
    N.SAIS_FAIRE = {s: []}
    img = N.fin_de_semaine(s)
    N.SAIS_FAIRE = toutes
    d = ImageDraw.Draw(img)
    assert len(toutes[s]) == 4
    d.rectangle([MARGE - 20, 2100, W - MARGE, 2300], fill=BLANC)
    d.text((MARGE, 2110), "Ce que je sais faire :", font=police("ariblk.ttf", 84), fill=NAVY)
    for k, (e, t) in enumerate(toutes[s]):
        y, (fort, clair) = 2260 + k * 262, N.COULEUR_MATIERE["maths" if k < 2 else "francais"]
        d.rounded_rectangle([MARGE, y, W - MARGE, y + 225], radius=50, fill=clair, outline=fort, width=7)
        gros(img, e, MARGE + 140, y + 112, 140)
        f = police("ariblk.ttf", 80)
        while d.textlength(t, font=f) > W - 2 * MARGE - 530:
            f = police("ariblk.ttf", f.size - 3)
        d.text((MARGE + 270, y + 112), t, font=f, fill=fort, anchor="lm")
        d.rounded_rectangle([W - MARGE - 205, y + 40, W - MARGE - 60, y + 185], radius=24, outline=fort, width=10, fill=BLANC)
    return img


_coach = CP.page_coach


def page_coach(classe, numero):
    """La dernière page du corrigé : le coach de maternelle est en maths, à /maternelle."""
    img = _coach(classe, numero)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 1630, W, 1755], fill=BLANC)
    texte_centre(d, "En maths, le Coach d'EleveAI t'entraîne", W / 2, 1635, police("comicbd.ttf", 92), N.VERT_FONCE)
    d.rectangle([0, 3125, W, 3265], fill=BLANC)
    texte_centre(d, "ou je tape : eleveai.fr/maternelle", W / 2, 3140, police("ariblk.ttf", 84), ORANGE)
    return img


def lancer(c, langage, couverture, arg=""):
    """c = le cahier de maths de la classe, adapté ; langage = les 15 jours ; arg = « s2j3 », « s2j3c » ou rien."""
    CP.JOURS, CP.SEMAINES, N.SAIS_FAIRE = c["jours"], c["semaines"], c["sais_faire"]
    assert [(m["sem"], m["jour"]) for m in c["jours"]] == [(j["sem"], j["jour"]) for j in langage]

    def page(f, j):
        def g(corrige):
            N.CORRIGE = corrige
            try:
                return f(j)
            finally:
                N.CORRIGE = False
        return g
    if arg:
        s, j = arg.rstrip("c")[1:].split("j")
        dossier = F.RACINE / "public" / "cahier-vacances" / c["cle"] / "pages-mf"
        dossier.mkdir(parents=True, exist_ok=True)
        jour = next(x for x in langage if (x["sem"], x["jour"]) == (int(s), int(j)))
        page(page_langage, jour)(arg.endswith("c")).resize((W // 3, H // 3)).save(dossier / f"essai-{arg}.png")
        return
    c = {**c, "conseils": [ensemble(t) for t in c["conseils"]]}
    couv = couverture()
    F.etiquette(ImageDraw.Draw(couv))
    F.page_mots, CP.page_coach = page_mots, page_coach   # les versions pour un enfant qui ne lit pas
    F.assembler(c["cle"], c["cle"], [couv, MT.page_adulte(c), CP.tableau(), cest_moi()],
                [(m["sem"], m["jour"], page(N.page_jour, m), page(page_langage, j)) for m, j in zip(c["jours"], langage)],
                fin_de_semaine, MT.diplome(c))
