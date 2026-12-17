# Le SOCLE des cahiers de vacances de Petite et de Moyenne section (maths).
#
# ── POURQUOI CE FICHIER EXISTE (17/12/2026) ───────────────────────────────────
# Frédéric : « il faut créer cahier de vacances moyenne section et petite section ».
# Le contenu est dans cahier_ps_vacances.py et cahier_ms_vacances.py ; ici, les jeux
# et les pages communes. Programme : BO n° 41 du 31/10/2024, repris dans
# manim/PLAN-petite-moyenne-section.md (« avant 4 ans » = PS, « à partir de 4 ans » = MS).
#
# ⭐ LES RÈGLES (en plus de celles de la GS) :
#   1. ⛔ GRANDS DESSINS (Frédéric, 16/12) : DEUX jeux par page, pas plus ; ce qu'on
#      compte remplit le cadre. Les emojis sont dessinés en grand (`gros`), pas agrandis.
#   2. L'adulte lit la consigne ; l'enfant montre, entoure, colorie, relie, trace.
#   3. PS : quantités jusqu'à 3 (4 une seule fois), réponses en POINTS de dé, chiffres
#      1, 2, 3 seulement à la fin. MS : jusqu'à 6, chiffres 1 → 6.
#   4. Jamais de + ni de =. « Disque », jamais « rond ». Pas de monnaie.
#   5. « Où il y en a le plus » : au moins le DOUBLE, sans compter.
#   6. Chaque réponse du corrigé est CALCULÉE depuis les données.

import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

import cahier_noel_ulis as N
import cahier_cp_vacances as CP
import cahier_gs_vacances as GS
from cahier_noel_ulis import (
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, JAUNE_CLAIR, MARGE, MARGO, MARGO2, NAVY, ORANGE, VERT,
    VERT_FONCE, W, carte, margo, numero_de_page, police, texte_centre,
)

RACINE = Path(__file__).resolve().parents[1]
MARRON, ROUGE_CLAIR = GS.MARRON, GS.ROUGE_CLAIR
CREME = (250, 235, 205)
VOIR, ENTOURE, TRACE, COLORIE, RELIE, ECOUTE = "👀", "forme:rond", "✏️", "🖍️", "🔗", "👂"
X0, X1 = MARGE + 60, W - MARGE - 60   # la largeur utile d'un cadre
_cache = {}


def rouge():
    return N.CORRIGE


def gros(img, e, cx, cy, taille):
    """Un emoji dessiné en 440 px puis réduit : net même à 400 px (N.emoji part de 109)."""
    e = e.rstrip("\ufe0f")
    cle = (e, round(taille))
    if cle not in _cache:
        f = ImageFont.truetype(N.EMOJI, 440)
        t = Image.new("RGBA", (1000, 1000), (0, 0, 0, 0))
        ImageDraw.Draw(t).text((500, 500), e, font=f, embedded_color=True, anchor="mm")
        t = t.crop(t.getbbox())
        k = taille / max(t.size)
        _cache[cle] = t.resize((max(1, round(t.width * k)), max(1, round(t.height * k))), Image.LANCZOS)
    t = _cache[cle]
    img.paste(t, (round(cx - t.width / 2), round(cy - t.height / 2)), t)


def couper(d, texte, f, largeur):
    """Les lignes d'un texte ; le « ? » ou le « ! » ne part jamais seul à la ligne."""
    lignes, ligne = [], ""
    for mot in texte.replace(" ?", "\u00a0?").replace(" !", "\u00a0!").replace(" :", "\u00a0:").split(" "):
        essai = f"{ligne} {mot}".strip(" ")
        if d.textlength(essai, font=f) > largeur and ligne:
            lignes.append(ligne)
            essai = mot
        ligne = essai
    return lignes + [ligne]


def places(n, x0, y0, x1, y1, maxi=500, ligne=False):
    """n places dans un cadre, la plus grande taille possible. Renvoie (points, taille)."""
    w, h = x1 - x0, y1 - y0
    mieux = None
    for r in ([1] if ligne else [1, 2, 3]):
        c = math.ceil(n / r)
        t = min(w / c, h / r)
        if mieux is None or t > mieux[0] * 1.02:
            mieux = (t, r, c)
    t, r, c = mieux
    pas_x, pas_y = min(w / c, t * 1.35), min(h / r, t * 1.2)
    pts = []
    for i in range(r):
        m = min(c, n - i * c)
        for j in range(m):
            pts.append(((x0 + x1) / 2 + (j - (m - 1) / 2) * pas_x, (y0 + y1) / 2 + (i - (r - 1) / 2) * pas_y))
    return pts, min(maxi, t * 0.84)


def boite(d, x0, y0, x1, y1, bord=GRIS_LIGNE, fond=BLANC, ep=8):
    d.rounded_rectangle([x0, y0, x1, y1], radius=46, fill=fond, outline=bord, width=ep)


def boite_rouge(d, x0, y0, x1, y1):
    d.rounded_rectangle([x0 - 16, y0 - 16, x1 + 16, y1 + 16], radius=58, outline=N.ROUGE_CORR, width=14)


def point(d, x, y, r=24, coul=NAVY):
    d.ellipse([x - r, y - r, x + r, y + r], fill=coul)


def lien(d, a, b):
    d.line([a, b], fill=N.ROUGE_CORR, width=14)


def main(d, cx, cy, h, n):
    """Une main levée, n doigts (pouce d'abord, comme on compte en France)."""
    peau, trait, ep = (255, 214, 170), (150, 90, 50), max(6, round(h * 0.02))
    w = h * 0.50
    py = cy + h * 0.06   # haut de la paume
    lw, longs = w / 4, [0.40, 0.46, 0.42, 0.33]
    for i in range(4):
        x = cx - w / 2 + i * lw
        haut = py - h * longs[i] if i < n - 1 else py - h * 0.05
        d.rounded_rectangle([x + 2, haut, x + lw - 2, py + h * 0.14], radius=lw * 0.46, fill=peau, outline=trait,
                            width=ep)
    if n >= 1:   # le pouce, écarté
        a, b = (cx - w / 2 + 20, py + h * 0.27), (cx - w * 0.95, py + h * 0.02)
        for coul, r in ((trait, h * 0.062 + ep), (peau, h * 0.062)):
            d.line([a, b], fill=coul, width=round(2 * r))
            for q in (a, b):
                d.ellipse([q[0] - r, q[1] - r, q[0] + r, q[1] + r], fill=coul)
    d.rounded_rectangle([cx - w / 2, py, cx + w / 2, cy + h * 0.5], radius=h * 0.1, fill=peau, outline=trait, width=ep)
    d.rectangle([cx - w / 2 + ep + 8, py - 3, cx + w / 2 - ep - 8, py + h * 0.1], fill=peau)
    if n >= 1:   # la paume et le pouce ne font qu'un
        d.rectangle([cx - w / 2 - 4, py + h * 0.215, cx - w / 2 + ep + 4, py + h * 0.315], fill=peau)


def choix(d, valeurs, bon, y0, y1, sorte):
    """Les réponses à entourer, en bas du cadre : points de dé (PS) ou chiffres (MS)."""
    cy, s = (y0 + y1) / 2, min(205, y1 - y0 - 40)
    for i, v in enumerate(valeurs):
        cx = W / 2 + (i - (len(valeurs) - 1) / 2) * 460
        if sorte == "des":
            GS.de(d, cx, cy, s, v)
        else:
            boite(d, cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2, bord=NAVY)
            d.text((cx, cy), str(v), font=police("ariblk.ttf", round(s * 0.7)), fill=NAVY, anchor="mm")
        if rouge() and v == bon:
            N.entoure_rouge(d, cx - s * 0.74, cy - s * 0.64, cx + s * 0.74, cy + s * 0.64, 14)


def trois(bon, maxi):
    """Trois réponses voisines, dans l'ordre, la bonne dedans."""
    debut = min(max(1, bon - 1), maxi - 2)
    assert debut <= bon <= debut + 2
    return [debut, debut + 1, debut + 2]


# ── LES JEUX ──────────────────────────────────────────────────────────────────
def act_combien(img, d, y0, a):
    """Combien de … ? Les objets en grand, trois réponses dessous."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], VOIR)
    e, n = a["objet"], a["n"]
    ym = bas - 250
    pts, t = places(n, X0 + 20, haut, X1 - 20, ym - 10)
    rnd = random.Random(n * 5 + len(a["consigne"]))
    for x, y in pts:
        if a["vrac"]:
            x, y = x + rnd.uniform(-.1, .1) * t, y + rnd.uniform(-.06, .06) * t
        gros(img, e, x, y, t)
    choix(d, trois(n, a["maxi"]), n, ym, bas, a["sorte"])


def act_cartes(img, d, y0, a):
    """Entoure la boîte où il y en a N (ou : où il y en a le plus)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], ENTOURE)
    xs, m = X0, len(a["cartes"])
    lw = (X1 - X0 - 50 * (m - 1)) / m
    ns = [n for _, n in a["cartes"]]
    cible = max(ns) if a["cible"] == "plus" else a["cible"]
    assert ns.count(cible) == 1, ns
    assert a["cible"] != "plus" or a["serre"] or max(ns) >= 2 * min(ns), ns
    for e, n in a["cartes"]:
        boite(d, xs, haut + 15, xs + lw, bas - 15, bord=MARRON)
        pts, t = places(n, xs + 25, haut + 45, xs + lw - 25, bas - 45, maxi=a["tailles"].get(e, 400))
        for x, y in pts:
            gros(img, e, x, y, t)
        if rouge() and n == cible:
            boite_rouge(d, xs, haut + 15, xs + lw, bas - 15)
        xs += lw + 50


def _ballon(d, cx, cy, t, plein):
    r, cy = t * 0.31, cy - t * 0.10
    d.line([(cx + math.sin(q / 4) * 16, cy + r * .85 + q * t * .0135) for q in range(27)], fill=NAVY, width=8,
           joint="curve")
    d.ellipse([cx - r, cy - r * 1.25, cx + r, cy + r * 0.85], fill=ROUGE_CLAIR if plein else BLANC,
              outline=N.ROUGE_CORR if plein else NAVY, width=11)


def _etoile(d, cx, cy, t, plein):
    p = GS.pts_etoile(cx, cy + t * 0.03, t * 0.44)
    d.polygon(p, fill=ROUGE_CLAIR if plein else BLANC)
    d.line(p + p[:2], fill=N.ROUGE_CORR if plein else NAVY, width=11, joint="curve")


def _fleur(d, cx, cy, t, plein):
    r, coul = t * 0.14, N.ROUGE_CORR if plein else NAVY
    for k in range(6):
        x, y = cx + math.cos(k * math.pi / 3) * r * 1.8, cy + math.sin(k * math.pi / 3) * r * 1.8
        d.ellipse([x - r, y - r, x + r, y + r], fill=ROUGE_CLAIR if plein else BLANC, outline=coul, width=10)
    d.ellipse([cx - r * 1.1, cy - r * 1.1, cx + r * 1.1, cy + r * 1.1], fill=JAUNE_CLAIR, outline=coul, width=10)


def _poisson(d, cx, cy, t, plein):
    coul, f = N.ROUGE_CORR if plein else NAVY, ROUGE_CLAIR if plein else BLANC
    q = [(cx + t * .18, cy), (cx + t * .43, cy - t * .2), (cx + t * .43, cy + t * .2)]
    d.polygon(q, fill=f)
    d.line(q + q[:2], fill=coul, width=11, joint="curve")
    d.ellipse([cx - t * .43, cy - t * .25, cx + t * .26, cy + t * .25], fill=f, outline=coul, width=11)
    d.ellipse([cx - t * .3, cy - t * .1, cx - t * .24, cy - t * .04], fill=coul)


A_COLORIER = {"ballons": _ballon, "étoiles": _etoile, "fleurs": _fleur, "poissons": _poisson}


def act_colorier(img, d, y0, a):
    """Colorie N ballons (dessins au trait, à colorier) ; le dé rappelle combien."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], COLORIE)
    GS.de(d, X0 + 170, (haut + bas) / 2, 300, a["n"], ORANGE)
    assert a["n"] < a["total"]
    pts, t = places(a["total"], X0 + 380, haut, X1, bas - 10)
    for i, (x, y) in enumerate(pts):
        A_COLORIER[a["quoi"]](d, x, y, t * 1.1, rouge() and i < a["n"])


def act_chacun(img, d, y0, a):
    """Un pour chacun : relier (il peut en rester)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], RELIE)
    (e1, n1), (e2, n2) = a["dessus"], a["dessous"]
    t = min(330, (bas - haut) / 2 - 120, (X1 - X0) / max(n1, n2) * .86)

    def xs(n):
        return [(X0 + X1) / 2 + (i - (n - 1) / 2) * (X1 - X0) / max(n1, n2) for i in range(n)]
    ya, yb = haut + t + 40, bas - t - 45
    for x in xs(n1):
        gros(img, e1, x, haut + t / 2, t)
        point(d, x, ya)
    for x in xs(n2):
        gros(img, e2, x, bas - t / 2 - 5, t)
        point(d, x, yb)
    if rouge():
        for x, x2 in zip(xs(n1), xs(n2)):
            lien(d, (x, ya), (x2, yb))


def act_associer(img, d, y0, a):
    """Relier chaque dessin (main, dé, objets) aux points ou au chiffre."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], RELIE)
    g, ns = a["gauche"], a["nombres"]
    dr = ns[1:] + ns[:1]
    ph = (bas - haut) / len(ns)
    t, xg, xd = ph - 26, X0 + 1080, X1 - 600
    for i, n in enumerate(ns):
        cy = haut + ph * (i + .5)
        if g == "main":
            assert n <= 5
            main(d, X0 + 560, cy, min(t * 1.06, ph - 6), n)
        elif g == "de":
            GS.de(d, X0 + 560, cy, t * .92, n)
        else:
            pts, s = places(n, X0, cy - t / 2, xg - 60, cy + t / 2, ligne=True)
            for x, y in pts:
                gros(img, g, x, y, s)
        point(d, xg, cy)
    for i, n in enumerate(dr):
        cy = haut + ph * (i + .5)
        point(d, xd, cy)
        if a["droite"] == "de":
            GS.de(d, xd + 320, cy, t * .9, n, ORANGE)
        else:
            d.text((xd + 320, cy), str(n), font=police("ariblk.ttf", round(min(260, t * .9))), fill=NAVY, anchor="mm")
    if rouge():
        for i, n in enumerate(ns):
            lien(d, (xg, haut + ph * (i + .5)), (xd, haut + ph * (dr.index(n) + .5)))


def act_histoire(img, d, y0, a):
    """L'adulte raconte ; l'enfant entoure la réponse (ajout, réunion, retrait, caché, groupes, partage)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Écoute l'histoire. Entoure la réponse.", ECOUTE)
    ft, y = police("comicbd.ttf", 66), haut - 10
    for ligne in couper(d, a["texte"], ft, X1 - X0):
        d.text((X0 + 10, y), ligne, font=ft, fill=GS.VIOLET)
        y += 84
    ym, sorte = bas - 235, a["sorte"]
    yh, yb = y + 20, ym - 15
    cy = (yh + yb) / 2

    def poser(e, n, u, v, ligne=False):
        pts, s = places(n, u + 20, yh + 12, v - 20, yb - 12, ligne=ligne)
        for x, yy in pts:
            gros(img, e, x, yy, s)
        return pts, s
    if sorte in ("ajout", "reunion"):
        (e1, n1), (e2, n2) = a["donnees"]
        bon = n1 + n2
        lw = X1 - X0 - 190
        w1 = lw * n1 / bon
        v2 = X1 - (lw - w1)
        boite(d, X0, yh, X0 + w1, yb, bord=MARRON, fond=CREME if sorte == "ajout" else BLANC)
        boite(d, v2, yh, X1, yb, bord=MARRON if sorte == "reunion" else GRIS_LIGNE)
        xm = X0 + w1 + 95
        if sorte == "ajout":   # la flèche : on les met avec les autres
            d.line([(xm + 66, cy), (xm - 20, cy)], fill=ORANGE, width=26)
            d.polygon([(xm - 70, cy), (xm - 10, cy - 52), (xm - 10, cy + 52)], fill=ORANGE)
        else:
            d.text((xm, cy), "et", font=police("comicbd.ttf", 96), fill=NAVY, anchor="mm")
        poser(e1, n1, X0, X0 + w1)
        poser(e2, n2, v2, X1)
    elif sorte == "retrait":
        e, n, k = a["donnees"]
        bon = n - k
        pts, s = poser(e, n, X0, X1, ligne=True)
        r = s * .46
        for x, yy in pts[n - k:]:
            for q in (1, -1):
                d.line([(x - r, yy - q * r), (x + r, yy + q * r)], fill=NAVY, width=20)
    elif sorte == "cache":
        e, n, vus = a["donnees"]
        bon = n - vus
        assert bon > 0
        GS.de(d, X0 + 130, cy, 230, n, ORANGE)
        poser(e, vus, X0 + 290, X1 - 520, ligne=True)
        g, bx = min(360, yb - yh - 60), X1 - 470   # la boîte qui cache les autres
        d.rounded_rectangle([bx, cy - g / 2 + 40, bx + 440, cy + g / 2], radius=26, fill=(214, 170, 120),
                            outline=MARRON, width=12)
        d.rounded_rectangle([bx - 22, cy - g / 2 - 20, bx + 462, cy - g / 2 + 70], radius=22, fill=(230, 190, 140),
                            outline=MARRON, width=12)
        d.text((bx + 220, cy + 60), "?", font=police("ariblk.ttf", round(g * .5)), fill=BLANC, anchor="mm")
    elif sorte == "groupes":
        e, g, par = a["donnees"]
        bon = g * par
        pw = (X1 - X0) / g
        for i in range(g):
            u, v = X0 + i * pw + 20, X0 + (i + 1) * pw - 20
            boite(d, u, yh, v, yb, bord=MARRON, fond=CREME)
            poser(e, par, u, v, ligne=True)
    elif sorte == "partage":
        e, n, (q1, q2) = a["donnees"]
        assert n % 2 == 0
        bon = n // 2
        s2 = min(330, yb - yh)
        gros(img, q1, X0 + 180, cy, s2)
        gros(img, q2, X1 - 180, cy, s2)
        poser(e, n, X0 + 400, X1 - 400)
    else:
        raise ValueError(sorte)
    choix(d, trois(bon, a["maxi"]), bon, ym, bas, a["rep"])


NOMS = {"disque": "disques", "triangle": "triangles", "carre": "carrés", "rectangle": "rectangles"}


def act_pareille(img, d, y0, a):
    """Le modèle à gauche ; retrouver la même forme (tournée, plus petite, d'une autre couleur)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Entoure la même forme que le modèle.", ENTOURE)
    ph = (bas - haut) / len(a["rangees"])
    for r, (mod, cands) in enumerate(a["rangees"]):
        cy, s = haut + ph * (r + .5), min(280, ph * .6)
        sc = min(s, (X1 - X0 - 520) / len(cands) * .68)
        bons = [i for i, (k, _) in enumerate(cands) if GS.FAMILLE[k] == GS.FAMILLE[mod]]
        assert len(bons) == 1
        boite(d, X0, cy - ph / 2 + 14, X0 + 470, cy + ph / 2 - 14, bord=JAUNE_BORD, fond=JAUNE_CLAIR)
        d.polygon(GS._poly_forme(mod, X0 + 235, cy, s), fill=BLEU)
        pas = (X1 - X0 - 520) / len(cands)
        for i, (k, ang) in enumerate(cands):
            cx = X0 + 520 + pas * (i + .5)
            d.polygon(GS._poly_forme(k, cx, cy, sc * (.85 if i % 2 else 1), ang), fill=GS.COULEURS_FORMES[i + 1])
            if rouge() and i in bons:
                N.entoure_rouge(d, cx - pas * .47, cy - ph * .47, cx + pas * .47, cy + ph * .47, 14)


def act_formes(img, d, y0, a):
    """Colorie tous les disques (les triangles…), d'autres formes au milieu."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], f"Colorie tous les {NOMS[a['cible']]}.", COLORIE)
    pts, t = places(len(a["formes"]), X0, haut, X1, bas - 10)
    for (k, ang), (x, y) in zip(a["formes"], pts):
        bon = rouge() and GS.FAMILLE[k] == a["cible"]
        p = GS._poly_forme(k, x, y, t * .74, ang)
        d.polygon(p, fill=ROUGE_CLAIR if bon else BLANC)
        d.line(p + p[1:2], fill=N.ROUGE_CORR if bon else NAVY, width=13, joint="curve")


def act_ranger(img, d, y0, a):
    """Relier chaque forme à sa boîte (selon la forme, pas la couleur)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Relie chaque forme à sa boîte.", RELIE)
    b, f = a["boites"], a["formes"]
    s = min(260, (bas - haut) * .28)
    yf, yc = haut + s * .6, bas - s * .75
    xb = [X0 + (X1 - X0) / len(b) * (i + .5) for i in range(len(b))]
    for x, k in zip(xb, b):
        boite(d, x - 260, yc - s * .68, x + 260, yc + s * .68, bord=MARRON, fond=CREME)
        p = GS._poly_forme(k, x, yc, s * .8)
        d.line(p + p[1:2], fill=MARRON, width=12, joint="curve")
        point(d, x, yc - s * .68 - 34)
    for i, (k, ang) in enumerate(f):
        x = X0 + (X1 - X0) / len(f) * (i + .5)
        d.polygon(GS._poly_forme(k, x, yf, s * .85, ang), fill=GS.COULEURS_FORMES[(i * 2 + 1) % 6])
        point(d, x, yf + s * .6 + 30)
        if rouge():
            lien(d, (x, yf + s * .6 + 30), (xb[b.index(GS.FAMILLE[k])], yc - s * .68 - 34))


def act_longueur(img, d, y0, a):
    """Le plus long / le plus court crayon ; ou : aussi long que le modèle."""
    cons = {"long": "Entoure le crayon le plus long.", "court": "Entoure le crayon le plus court.",
            "pareil": "Entoure la barre aussi longue que la jaune."}[a["sens"]]
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], cons, ENTOURE)
    L, pareil = a["longueurs"], a["sens"] == "pareil"
    cible = {"long": max(L), "court": min(L), "pareil": a["modele"]}[a["sens"]]
    assert L.count(cible) == 1
    rangs = ([a["modele"]] if pareil else []) + L
    ph, x = (bas - haut) / len(rangs), X0 + 110
    u = (X1 - x - 90) / 10
    d.line([(x - 8, haut), (x - 8, bas)], fill=GRIS_LIGNE, width=12)
    for i, lg in enumerate(rangs):
        cy, ep = haut + ph * (i + .5), min(120, ph * .5)
        if pareil:
            d.rounded_rectangle([x, cy - ep / 2, x + lg * u, cy + ep / 2], radius=18, outline=NAVY, width=8,
                                fill=(250, 204, 21) if i == 0 else GS.COULEURS_FORMES[[0, 2, 4, 5][i - 1]])
        else:
            GS._crayon(d, x, cy, lg * u, GS.COULEURS_FORMES[i], epais=ep)
        if rouge() and lg == cible and not (pareil and i == 0):
            d.rounded_rectangle([x - 45, cy - ep / 2 - 30, x + lg * u + 45, cy + ep / 2 + 30], radius=70,
                                outline=N.ROUGE_CORR, width=14)


def act_escalier(img, d, y0, a):
    """L'escalier a perdu une marche : laquelle remettre ?"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Quelle barre manque à l'escalier ? Entoure.",
                      ENTOURE)
    n, trou, cands = a["n"], a["trou"], a["choix"]
    assert cands.count(trou) == 1 and 1 <= trou <= n
    sol, gris = bas - 30, (150, 160, 175)
    h, lb = (sol - haut - 30) / n, min(190, 960 / n)
    for i in range(1, n + 1):
        x = X0 + 30 + (i - 1) * (lb + 14)
        if i == trou:
            t = sol - i * h
            for yy in range(round(t), round(sol), 46):
                for xx in (x, x + lb):
                    d.line([(xx, yy), (xx, min(yy + 26, sol))], fill=gris, width=9)
            for xx in range(round(x), round(x + lb), 46):
                d.line([(xx, t), (min(xx + 26, x + lb), t)], fill=gris, width=9)
            d.text((x + lb / 2, sol - i * h / 2), "?", font=police("ariblk.ttf", 120), fill=gris, anchor="mm")
        else:
            d.rounded_rectangle([x, sol - i * h, x + lb, sol], radius=16, fill=GS.COULEURS_FORMES[(i - 1) % 6],
                                outline=NAVY, width=8)
    xs = X0 + 1150
    d.line([(xs, haut + 10), (xs, sol)], fill=GRIS_LIGNE, width=8)
    pas = (X1 - xs) / len(cands)
    for i, c in enumerate(cands):
        cx = xs + pas * (i + .5)
        d.rounded_rectangle([cx - lb / 2, sol - c * h, cx + lb / 2, sol], radius=16, fill=(250, 204, 21),
                            outline=NAVY, width=8)
        if rouge() and c == trou:
            d.rounded_rectangle([cx - lb / 2 - 26, sol - c * h - 26, cx + lb / 2 + 26, sol + 22], radius=40,
                                outline=N.ROUGE_CORR, width=14)


def act_collier(img, d, y0, a):
    """copier (PS) : le modèle, les perles vides dessous ; continuer : les dernières vides ;
    cache : une vide au milieu ; intrus : la perle qui casse la règle."""
    s = a["sorte"]
    cons = {"copier": "Colorie pour faire le même collier.", "continuer": "Continue le collier : colorie les perles.",
            "cache": "Une perle est cachée. Colorie-la.", "intrus": "Entoure la perle qui s'est trompée."}[s]
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], cons, ENTOURE if s == "intrus" else COLORIE)
    rangs = []
    for perles, x in a["rangees"]:
        if s == "copier":
            rangs += [(perles, set(), None), (perles, set(range(len(perles))), None)]
        elif s == "intrus":
            fautes = [k for k, c in enumerate(perles) if c != perles[k % x]]
            assert len(fautes) == 1 and fautes[0] >= 2 * x, (perles, fautes)
            rangs.append((perles, set(), fautes[0]))
        else:
            assert min(x) >= 4
            rangs.append((perles, set(x), None))
    ph = (bas - haut) / len(rangs)
    for i, (p, vides, faute) in enumerate(rangs):
        cy = haut + ph * (i + .5)
        r = min(150, (X1 - X0) / len(p) * .43, ph * .40)
        pas = min((X1 - X0) / len(p), r * 2.5)
        x0 = (X0 + X1) / 2 - pas * len(p) / 2
        d.line([(x0 - 10, cy), (x0 + pas * len(p) + 10, cy)], fill=GS.GRIS, width=12)
        for k, c in enumerate(p):
            GS._jeton(img, d, c, x0 + pas * (k + .5), cy, r, vide=k in vides, corr=k in vides and rouge())
        if faute is not None and rouge():
            cx = x0 + pas * (faute + .5)
            N.entoure_rouge(d, cx - r * 1.22, cy - r * 1.22, cx + r * 1.22, cy + r * 1.22, 14)


def act_position(img, d, y0, a):
    """Trois scènes : le chat dans, sur, à côté de la boîte ; sous la table ; entre les arbres…"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], ENTOURE)
    sc, e = a["scenes"], "🐱"
    assert sc.count(a["bonne"]) == 1
    if a["bonne"] == "entre":   # trois scènes l'une sous l'autre : des arbres assez grands
        ph = (bas - haut) / 3
        for i, k in enumerate(sc):
            ya, yb = haut + i * ph + 12, haut + (i + 1) * ph - 12
            boite(d, X0 + 150, ya, X1 - 150, yb)
            for j, c in enumerate({"entre": "🌳🐱🌳", "gauche": "🐱🌳🌳", "droite": "🌳🌳🐱"}[k]):
                t = (yb - ya - 40) * (1 if c == "🌳" else .8)
                gros(img, c, W / 2 + (j - 1) * 480, yb - 20 - t / 2, t)
            if rouge() and k == "entre":
                boite_rouge(d, X0 + 150, ya + 10, X1 - 150, yb - 10)
        return
    lw = (X1 - X0 - 50 * (len(sc) - 1)) / len(sc)
    for i, k in enumerate(sc):
        x = X0 + i * (lw + 50)
        boite(d, x, haut + 15, x + lw, bas - 15)
        cx, sol, t = x + lw / 2, bas - 130, 260
        d.line([(x + 30, sol), (x + lw - 30, sol)], fill=GRIS_LIGNE, width=10)
        if k in ("dans_b", "sur_b", "cote_b"):
            bx = cx if k != "cote_b" else cx - 88
            if k == "dans_b":
                gros(img, e, bx, sol - 300, t)
            d.rounded_rectangle([bx - 170, sol - 230, bx + 170, sol], radius=20, fill=(214, 170, 120), outline=MARRON,
                                width=12)
            if k == "sur_b":
                d.rectangle([bx - 190, sol - 272, bx + 190, sol - 218], fill=(230, 190, 140), outline=MARRON, width=10)
                gros(img, e, bx, sol - 272 - t / 2, t)
            elif k == "cote_b":
                gros(img, e, cx + 180, sol - 88, 172)
        elif k in ("sur", "sous", "cote"):
            bx, lt = (cx, 250) if k != "cote" else (cx - 115, 175)
            d.rectangle([bx - lt, sol - 330, bx + lt, sol - 285], fill=MARRON)
            for q in (-1, 1):
                d.rectangle([bx + q * (lt - 35) - 18, sol - 285, bx + q * (lt - 35) + 18, sol], fill=MARRON)
            ex, ey, et = {"sur": (cx, sol - 330 - t / 2, t), "sous": (cx, sol - 122, 235),
                          "cote": (cx + 190, sol - 100, 200)}[k]
            gros(img, e, ex, ey, et)
        if rouge() and k == a["bonne"]:
            boite_rouge(d, x, haut + 15, x + lw, bas - 15)


def act_chemin(img, d, y0, a):
    """Suivre le chemin avec le doigt, puis le crayon : une route large, d'un dessin à l'autre."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], TRACE)
    xa, xb, cy = X0 + 370, X1 - 370, (haut + bas) / 2
    amp = (bas - haut) / 2 - 130
    pts = [(xa + (xb - xa) * t / 300, cy - amp * math.sin(2 * math.pi * a["vagues"] * t / 300)) for t in range(301)]
    for larg, coul in ((176, MARRON), (152, (250, 240, 220))):
        for p in pts:   # des disques : pas de coin cassé dans les virages
            d.ellipse([p[0] - larg / 2, p[1] - larg / 2, p[0] + larg / 2, p[1] + larg / 2], fill=coul)
    if rouge():
        d.line(pts, fill=N.ROUGE_CORR, width=16, joint="curve")
    else:
        for q in range(0, 300, 10):
            d.line(pts[q:q + 6], fill=N.GRIS_REPASSE, width=12)
        point(d, *pts[0], 30, VERT)
    gros(img, a["de"], X0 + 130, cy, 260)
    gros(img, a["vers"], X1 - 130, cy, 260)


def act_jour_nuit(img, d, y0, a):
    """Entoure les images où il fait nuit (ou jour)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], f"Entoure les images où il fait {a['cible']}.",
                      ENTOURE)
    lw = (X1 - X0 - 150) / 4
    y1, y2 = haut + 40, bas - 40
    for i, (quand, e) in enumerate(a["images"]):
        x, nuit = X0 + i * (lw + 50), quand == "nuit"
        d.rounded_rectangle([x, y1, x + lw, y2], radius=46, fill=(28, 38, 84) if nuit else (190, 228, 255),
                            outline=NAVY, width=8)
        d.rounded_rectangle([x + 8, y2 - 170, x + lw - 8, y2 - 8], radius=40,
                            fill=(30, 90, 60) if nuit else (130, 205, 120))
        if nuit:
            gros(img, "🌙", x + lw - 125, y1 + 125, 150)
            for sx, sy in ((90, 90), (190, 210), (70, 300), (300, 320)):
                d.polygon(GS.pts_etoile(x + sx, y1 + sy, 24), fill=(255, 230, 120))
        else:
            gros(img, "☀️", x + lw - 135, y1 + 135, 200)
        gros(img, e, x + lw / 2, y2 - 220, 310)
        if rouge() and quand == a["cible"]:
            boite_rouge(d, x, y1, x + lw, y2)


def act_apres(img, d, y0, a):
    """Avant / après : une image, puis deux : qu'est-ce qui vient juste après ?"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Qu'est-ce qui vient après ? Entoure.", ENTOURE)
    ph = (bas - haut) / len(a["rangees"])
    for r, (avant, cands, bon) in enumerate(a["rangees"]):
        assert bon in cands
        cy, t = haut + ph * (r + .5), min(340, ph * .72)
        ya, yb = cy - ph / 2 + 20, cy + ph / 2 - 20
        boite(d, X0, ya, X0 + 560, yb, bord=JAUNE_BORD, fond=JAUNE_CLAIR)
        gros(img, avant, X0 + 280, cy, t)
        d.line([(X0 + 610, cy), (X0 + 730, cy)], fill=ORANGE, width=26)
        d.polygon([(X0 + 790, cy), (X0 + 720, cy - 55), (X0 + 720, cy + 55)], fill=ORANGE)
        for i, e in enumerate(cands):
            u = X0 + 840 + i * 580
            boite(d, u, ya, u + 520, yb)
            gros(img, e, u + 260, cy, t)
            if rouge() and e == bon:
                boite_rouge(d, u, ya, u + 520, yb)


def act_ordre(img, d, y0, a):
    """Trois images dans le désordre : écrire 1, 2, 3."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Écris 1, 2, 3 : au début, ensuite, à la fin.",
                      TRACE)
    lw = (X1 - X0 - 100) / 3
    assert sorted(a["perm"]) == [0, 1, 2]
    for i, p in enumerate(a["perm"]):
        x = X0 + i * (lw + 50)
        boite(d, x, haut + 15, x + lw, bas - 255)
        gros(img, a["ordre"][p], x + lw / 2, (haut + bas - 240) / 2, min(430, bas - haut - 360))
        N.case(d, x + lw / 2 - 105, bas - 230, 210, 210)
        if rouge():
            N.ecrit_rouge(d, x + lw / 2, bas - 125, p + 1, 200)


def act_completer(img, d, y0, a):
    """Dessiner ce qui manque pour en avoir N."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], TRACE)
    n, deja, cy = a["n"], a["deja"], (haut + bas) / 2
    assert deja < n
    GS.de(d, X0 + 170, cy, 300, n, ORANGE)
    u = X0 + 400
    d.ellipse([u, haut + 10, X1, bas - 10], fill=BLANC, outline=MARRON, width=14)
    pts, t = places(n, u + 190, haut + 140, X1 - 190, bas - 140)
    for i, (x, y) in enumerate(pts):
        r = t / 2.4
        if i < deja:
            d.ellipse([x - r, y - r, x + r, y + r], fill=ORANGE, outline=NAVY, width=9)
        elif rouge():
            d.ellipse([x - r, y - r, x + r, y + r], fill=ROUGE_CLAIR, outline=N.ROUGE_CORR, width=13)


def act_file(img, d, y0, a):
    """La file : le premier, le dernier, le quatrième… en partant du drapeau."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a["consigne"], ENTOURE)
    ph = (bas - haut) / len(a["rangees"])
    for r, (items, cible) in enumerate(a["rangees"]):
        cy, yy = haut + ph * (r + .5), haut + ph * (r + .5) + 50
        idx = len(items) - 1 if cible == "dernier" else cible - 1
        lab = {"dernier": "le dernier", 1: "le premier", 3: "le troisième", 4: "le quatrième"}[cible]
        f = police("ariblk.ttf", 62)
        w = d.textlength(lab, font=f) + 80
        d.rounded_rectangle([X0, cy - ph / 2 + 8, X0 + w, cy - ph / 2 + 108], radius=50, fill=GS.VIOLET)
        d.text((X0 + w / 2, cy - ph / 2 + 58), lab, font=f, fill=BLANC, anchor="mm")
        gros(img, "🚩", X0 + 110, yy + 20, 190)
        pas = (X1 - X0 - 260) / len(items)
        t = min(300, pas * .86, ph - 170)
        d.line([(X0 + 60, yy + t / 2 + 20), (X1, yy + t / 2 + 20)], fill=GRIS_LIGNE, width=10)
        for i, e in enumerate(items):
            x = X0 + 260 + pas * (i + .5)
            gros(img, e, x, yy, t)
            if rouge() and i == idx:
                N.entoure_rouge(d, x - t * .62, yy - t * .6, x + t * .62, yy + t * .6, 14)


def act_bande(img, d, y0, a):
    """La bande des nombres de 1 à 6, des cases à remplir."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Écris les nombres qui manquent.", TRACE)
    ph = (bas - haut) / len(a["trous"])
    for r, trous in enumerate(a["trous"]):
        cy, c = haut + ph * (r + .5), min((X1 - X0) / 6, ph - 40)
        f = police("ariblk.ttf", round(c * .6))
        for i in range(6):
            x, vide = (X0 + X1) / 2 + (i - 3) * c, i + 1 in trous
            d.rectangle([x, cy - c / 2, x + c, cy + c / 2], fill=BLANC if vide else (255, 241, 226), outline=NAVY,
                        width=10)
            if not vide or rouge():
                d.text((x + c / 2, cy), str(i + 1), font=f, fill=N.ROUGE_CORR if vide else NAVY, anchor="mm")


def act_balance(img, d, y0, a):
    """Le plateau le plus lourd descend."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Entoure le plus lourd.", ENTOURE)
    pw = (X1 - X0) / len(a["pesees"])
    for i, (eg, ed, lourd) in enumerate(a["pesees"]):
        cx, sol = X0 + pw * (i + .5), bas - 20
        cy = haut + 130 + max(0, sol - haut - 760) / 2
        d.rounded_rectangle([cx - 190, sol - 46, cx + 190, sol], radius=18, fill=MARRON)
        d.line([(cx, sol - 40), (cx, cy)], fill=MARRON, width=36)
        s = 1 if lourd == "d" else -1
        pg, pd = (cx - 300, cy - 85 * s), (cx + 300, cy + 85 * s)
        d.line([pg, pd], fill=NAVY, width=28)
        point(d, cx, cy, 36, ORANGE)
        for (px, py), e, cote in ((pg, eg, "g"), (pd, ed, "d")):
            yp = py + 330
            for q in (-1, 1):
                d.line([(px, py), (px + q * 145, yp)], fill=GS.GRIS, width=8)
            d.chord([px - 170, yp - 55, px + 170, yp + 60], 0, 180, fill=(200, 205, 215), outline=NAVY, width=10)
            gros(img, e, px, yp - 98, 190)
            if rouge() and cote == lourd:
                N.entoure_rouge(d, px - 135, yp - 222, px + 135, yp + 14, 14)


def _trait_lisse(d, g, bx, by, il, couleur, ep):
    """Le chiffre au pinceau rond : en grand, `N.dessiner` laissait des bords en dents de scie."""
    for t in g["traits"]:
        pts = [(bx + x * il, by - y * il) for x, y in t]
        for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
            m = max(1, round(math.hypot(xb - xa, yb - ya) / 3))
            for q in range(m + 1):
                point(d, xa + (xb - xa) * q / m, ya + (yb - ya) * q / m, ep / 2, couleur)


def act_tracer(img, d, y0, a):
    """Repasser de GRANDS chiffres : une ligne par chiffre, le modèle bleu puis des copies grises."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Repasse les chiffres. Pars du point vert.", TRACE)
    ph = (bas - haut) / len(a["chiffres"])
    for r, t in enumerate(a["chiffres"]):
        g = N.assembler(t)
        il = min(17 * N.MM, (ph - 50) / 2.2)
        y = haut + ph * (r + .5) + il
        N.reglure(d, X0, X1, y, il, 2, 0)
        pas, ep = (g["largeur"] + 1.25) * il, round(il * .10)
        for k in range(int((X1 - X0 - il * .3) / pas)):
            x = X0 + il * .6 + k * pas
            if k == 0:
                _trait_lisse(d, g, x, y, il, BLEU, ep + 3)
            else:
                _trait_lisse(d, g, x, y, il, (178, 192, 212), ep)
                N.points_de_depart(d, g, x, y, il, tous=True)


G = 1120   # la hauteur voulue d'un jeu : deux par page remplissent la feuille
N.ACTIVITES.update({f"m_{k}": (f, lambda a: a.get("haut", G)) for k, f in {
    "combien": act_combien, "cartes": act_cartes, "colorier": act_colorier, "chacun": act_chacun,
    "associer": act_associer, "histoire": act_histoire, "pareille": act_pareille, "formes": act_formes,
    "ranger": act_ranger, "longueur": act_longueur, "escalier": act_escalier, "collier": act_collier,
    "position": act_position, "chemin": act_chemin, "jour_nuit": act_jour_nuit, "apres": act_apres,
    "ordre": act_ordre, "completer": act_completer, "file": act_file, "bande": act_bande, "balance": act_balance,
    "tracer": act_tracer,
}.items()})
EN_LETTRES = {1: "un", 2: "deux", 3: "trois", 4: "quatre", 5: "cinq", 6: "six"}


def _a(t, **k): return {"type": "m_" + t, **k}
def combien(q, e, n, sorte="des", maxi=4, vrac=False):
    return _a("combien", consigne=f"Combien de {q} ? Entoure.", objet=e, n=n, sorte=sorte, maxi=maxi, vrac=vrac)
def cartes(consigne, cible, *c, tailles=None, serre=False):
    return _a("cartes", consigne=consigne, cible=cible, cartes=list(c), tailles=tailles or {}, serre=serre)
def colorier(n, quoi, total):
    return _a("colorier", n=n, quoi=quoi, total=total, consigne=f"Colorie {EN_LETTRES[n]} {quoi}.")
def chacun(consigne, dessus, dessous): return _a("chacun", consigne=consigne, dessus=dessus, dessous=dessous)
def associer(gauche, nombres, droite="de", consigne="Relie ceux qui vont ensemble."):
    return _a("associer", gauche=gauche, nombres=list(nombres), droite=droite, consigne=consigne)
def histoire(sorte, texte, *donnees, rep="des", maxi=4):
    return _a("histoire", sorte=sorte, texte=texte, donnees=donnees, rep=rep, maxi=maxi)
def pareille(*r): return _a("pareille", rangees=list(r))
def formes(cible, *f): return _a("formes", cible=cible, formes=list(f))
def ranger(boites, *f): return _a("ranger", boites=boites.split(), formes=list(f))
def longueur(sens, *lg, modele=None): return _a("longueur", sens=sens, longueurs=list(lg), modele=modele)
def escalier(n, trou, *c): return _a("escalier", n=n, trou=trou, choix=list(c))
def collier(sorte, *r): return _a("collier", sorte=sorte, rangees=list(r))
def position(consigne, bonne, *sc): return _a("position", consigne=consigne, bonne=bonne, scenes=list(sc))
def chemin(consigne, de, vers, vagues): return _a("chemin", consigne=consigne, de=de, vers=vers, vagues=vagues)
def jour_nuit(cible, *im): return _a("jour_nuit", cible=cible, images=list(im))
def apres(*r): return _a("apres", rangees=list(r))
def ordre(o, perm): return _a("ordre", ordre=o, perm=perm)
def completer(consigne, n, deja): return _a("completer", consigne=consigne, n=n, deja=deja)
def file(consigne, *r): return _a("file", consigne=consigne, rangees=list(r))
def bande(*t): return _a("bande", trous=list(t))
def tracer(*c): return _a("tracer", chiffres=list(c))
def balance(*p): return _a("balance", pesees=list(p))


# ── LES PAGES COMMUNES ET LE PDF ──────────────────────────────────────────────
def couverture(c):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=VERT, width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, f"de {c['nom']}", W / 2, 730, police("ariblk.ttf", 140), VERT_FONCE)
    for e, (x, y, t) in zip(c["decor"], [(430, 1150, 280), (2050, 1080, 260), (460, 1680, 250), (2030, 1700, 270),
                                         (460, 2190, 240), (2030, 2270, 240)]):
        gros(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    margo(img, (W - wm.width * 1450 / wm.height) / 2, 960, 1450)
    d.text((MARGE + 60, 2560), "Ce cahier appartient à :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, f"{c['age']}  ·  3 semaines  ·  15 jours", W / 2, 2900, police("ariblk.ttf", 72), BLEU)
    f = police("ariblk.ttf", 56)
    d.text((MARGE, H - 200), "eleveai.fr", font=f, fill=BLEU)
    d.text((W - MARGE, H - 200), "avec Ti Margo", font=f, fill=VERT_FONCE, anchor="ra")
    return img


def page_adulte(c):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.text((MARGE, 170), "Pour l'adulte", font=police("ariblk.ttf", 130), fill=NAVY)
    margo(img, W - MARGE - 330, 110, 430, fichier=MARGO2)
    f, y = police("comicbd.ttf", 66), 620
    for t in c["conseils"]:
        N.etoile(d, MARGE + 40, y + 42, 34, largeur=7)
        for ligne in couper(d, t, f, W - 2 * MARGE - 140):
            d.text((MARGE + 110, y), ligne, font=f, fill=NAVY)
            y += 86
        y += 36
    y += 20
    d.text((MARGE, y), "Les pictos lui disent quoi faire :", font=police("ariblk.ttf", 80), fill=ORANGE)
    y += 150
    col = (W - 2 * MARGE) / 2
    for k, (p, t) in enumerate([(VOIR, "Je regarde, je compte."), (ENTOURE, "J'entoure."),
                                (TRACE, "Je trace, je dessine."), (COLORIE, "Je colorie."), (RELIE, "Je relie."),
                                (ECOUTE, "J'écoute l'histoire.")]):
        r, q = divmod(k, 2)
        x, yy = MARGE + q * col, y + r * 220
        d.rounded_rectangle([x, yy, x + col - 40, yy + 180], radius=40, fill=(232, 241, 253), outline=BLEU, width=5)
        if p.startswith("forme:"):
            N.forme(d, p[6:], x + 110, yy + 90, 100, ORANGE, ep=11)
        else:
            gros(img, p, x + 110, yy + 90, 120)
        d.text((x + 200, yy + 90), t, font=police("ariblk.ttf", 62), fill=NAVY, anchor="lm")
    y += 3 * 220 + 30
    fl = police("comicbd.ttf", 62)
    for ligne in couper(d, "Les corrigés sont en ligne. Le QR code est tout seul sur la dernière feuille, que vous pouvez détacher.", fl,
                           W - 2 * MARGE):
        texte_centre(d, ligne, W / 2, y, fl, VERT_FONCE)
        y += 84
    assert y < H - 190, y
    N.pied(d, "Bonnes vacances !")
    return img


def diplome(c):
    img = N.diplome()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, 600, W - MARGE, 760], fill=BLANC)
    texte_centre(d, f"du cahier de vacances de {c['nom']}", W / 2, 630, police("ariblk.ttf", 80), NAVY)
    d.rectangle([MARGE, 2285, W - MARGE, 2428], fill=BLANC)
    texte_centre(d, c["pret"], W / 2, 2305, police("ariblk.ttf", 68), VERT_FONCE)
    d.rectangle([W / 2 - 110, 2690, W - MARGE - 60, 2790], fill=BLANC)
    d.text((W / 2 - 100, 2700), "Signature :", font=police("arialbd.ttf", 64), fill=NAVY)
    return img


def enregistrer(c, img, base):
    dossier = RACINE / "public" / "cahier-vacances" / c["cle"] / "pages"
    dossier.mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(dossier / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def lancer(c, arg=""):
    """c = le cahier (cle, nom, jours, semaines, sais_faire…) ; arg = « s2j3 », « s2j3c » ou rien."""
    CP.JOURS, CP.SEMAINES, N.SAIS_FAIRE = c["jours"], c["semaines"], c["sais_faire"]

    def enr(img, base):
        return enregistrer(c, img, base)
    if arg:
        s, j = arg.rstrip("c")[1:].split("j")
        N.CORRIGE = arg.endswith("c")
        enr(N.page_jour(next(x for x in c["jours"] if (x["sem"], x["jour"]) == (int(s), int(j)))), arg)
        return
    pages = [enr(couverture(c), "00-couverture"), enr(numero_de_page(page_adulte(c), 2), "01-adulte"),
             enr(numero_de_page(CP.tableau(), 3), "02-tableau")]
    faits = []
    for j in c["jours"]:
        faits.append((len(pages) + 1, j))
        pages.append(enr(numero_de_page(N.page_jour(j), len(pages) + 1), f"s{j['sem']}-j{j['jour']}"))
        if j["jour"] == 5:
            pages.append(enr(numero_de_page(N.fin_de_semaine(j["sem"]), len(pages) + 1), f"s{j['sem']}-medaille"))
    pages.append(enr(numero_de_page(diplome(c), len(pages) + 1, cy=H - 250), "99-diplome"))
    CP.ajouter_feuille_qr(pages, c["cle"], enr)
    corr = [enr(f, f"zz-corrige-{i + 1}") for i, f in enumerate(CP.planches_corrige(faits, 1))]
    coach = CP.page_coach(c["cle"], len(corr) + 1)   # le QR mène à /maternelle : l'adresse écrite aussi
    d = ImageDraw.Draw(coach)
    d.rectangle([0, 3125, W, 3265], fill=BLANC)
    texte_centre(d, "ou je tape : eleveai.fr/maternelle", W / 2, 3140, police("ariblk.ttf", 84), ORANGE)
    corr.append(enr(coach, "zz-coach"))
    for nom, pp in ((f"corrige-{c['cle']}.pdf", corr), (f"mon-cahier-de-vacances-{c['cle']}.pdf", pages)):
        pp[0].save(RACINE / "public" / "cahier-vacances" / c["cle"] / nom, "PDF", resolution=200, quality=80,
                   save_all=True, append_images=pp[1:])
        print(nom, len(pp), "pages")
