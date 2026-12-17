# « Mon cahier de vacances de Grande section » (GS → CP), au graphisme du cahier du CP.
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Les cahiers PDF Noël ULIS, CP → 3e sont faits (« ils ont adoré ») ; Frédéric
# remarque qu'il manque la GRANDE SECTION, que le site couvre depuis le 15/12
# (plan : manim/PLAN-grande-section.md, BO n° 41 du 31/10/2024, colonne « à partir
# de 5 ans »). Donc : 100 % MATHS, les révisions de GS, pour un enfant de 5-6 ans
# qui NE LIT PAS encore.
#
# ⭐ LES RÈGLES DE LA GS (en plus de celles du Noël et du CP) :
#   1. L'adulte lit la consigne à voix haute ; l'enfant, lui, lit le PICTO
#      d'action à côté du numéro (page « Pour l'adulte » : 👀 compte, ⭕ entoure,
#      ✏️ écris/dessine, 🖍️ colorie, 🔗 relie, 👂 écoute l'histoire).
#   2. ⛔ AUCUN signe + ni = (ils arrivent au CP) : « 3 et 2 », des objets, des dés.
#   3. Nombres jusqu'à 10 (« voire au-delà » : un peu plus, en fin de cahier) ;
#      comptine jusqu'à 20 ici ; chiffres à tracer de 1 à 10.
#   4. « Disque », jamais « rond » ; triangles quelconques et carrés penchés ;
#      pas de solide dessiné en perspective (le BO l'écarte en maternelle).
#   5. Motifs : le motif de base montré AU MOINS deux fois (une seule suite juste).
#   6. Gros objets dessinés calmes (animaux, fruits), tailles variées ; pas de
#      monnaie (hors programme de maternelle) ; La Réunion ≈ 4 % → aucune ici.
#   7. Corrigé : chaque réponse EN ROUGE, CALCULÉE depuis les données.
#
# ── LES NOTIONS DE GS (lib/tutor-v4/knowledge/maths/gs/notions.ts) → JOURS ────
# quantite     (voir, dénombrer, constituer, associer, tracer les chiffres 1 → 10)
#                                        S1J1 S1J2 S1J4 S1J5 S2J1 S2J4 S2J5 S3J2 S3J5
# comparer     (plus, moins, autant, comparer deux nombres écrits)
#                                        S1J2 S1J4 S1J5 S2J5
# comptine     (le nombre d'après jusqu'à 20, à rebours de 10 à 1, de 2 en 2)
#                                        S3J1 S3J2 S3J5
# composition  (deux dés « et », surcompter, combien sont cachés)
#                                        S2J1 S2J5
# rang         (premier, dernier, 3e… depuis le drapeau ; la bande numérique)
#                                        S1J4 S3J1
# probleme     (ajout, retrait, manque)  S2J2 S3J3 S3J4
# partage      (groupement, partage)     S2J4 S2J5
# formes       (repasser et nommer, trier, la forme pareille)
#                                        S1J3
# grandeurs    (le plus long / le plus court, la balance)
#                                        S2J3 S2J4 S3J2 S3J4
# motifs       (continuer, évolutif, intrus)
#                                        S2J2 S2J3
# reperes      (sur, sous, à côté, entre ; suivre des flèches)
#                                        S3J1 S3J3 S3J4 S3J5
# temps        (d'abord, ensuite, enfin) S3J3
# Laissés de côté : les jours de la semaine, les mois et les durées (il faut lire
# les mots) ; les solides et la règle (avec de vrais objets, pas sur papier) ;
# inventer un motif et les motifs sonores (rien à corriger sur papier).
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_gs_vacances.py         → le cahier + le corrigé (PDF)
#   python manim/cahier_gs_vacances.py s2j3    → une seule page (PNG, contrôle)
#   python manim/cahier_gs_vacances.py s2j3c   → la même page, corrigée
#   python manim/cahier_gs_vacances.py adulte  → la page « Pour l'adulte »
# Sorties : public/cahier-vacances/gs/mon-cahier-de-vacances-gs.pdf
#           public/cahier-vacances/gs/corrige-gs.pdf

import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_noel_ulis as N  # noqa: E402
import cahier_cp_vacances as CP  # noqa: E402  (enregistre aussi « chiffres » et « plus_grand »)
from cahier_noel_ulis import (  # noqa: E402
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, JAUNE_CLAIR, MARGE, MARGO, MARGO2, NAVY, ORANGE, ROSE, VERT,
    VERT_FONCE, W, carte, case, emoji, lignes, margo, numero_de_page, police, texte_centre,
)

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "gs"
CLASSE = "gs"
GRIS = (120, 130, 150)
VIOLET = (124, 58, 237)
MARRON = (150, 100, 60)
ROUGE_CLAIR = (255, 205, 210)

# Les pictos d'ACTION (l'enfant ne lit pas : il lit le picto).
P_COMPTE, P_ENTOURE, P_ECRIS, P_COLORIE, P_RELIE, P_ECOUTE = "👀", "forme:rond", "✏️", "🖍️", "🔗", "👂"


def rouge():
    return N.CORRIGE


def options(bon, graine, mini=1, maxi=20):
    """Trois nombres à entourer : le bon et deux voisins, rangés dans l'ordre."""
    cands = [v for v in (bon - 2, bon - 1, bon + 1, bon + 2) if mini <= v <= maxi]
    autres = random.Random(graine * 31 + bon).sample(cands, 2)
    return sorted([bon] + autres)


def choix_nombres(d, x0, cy, bon, graine, pas=200, taille=110, mini=1):
    f = police("ariblk.ttf", taille)
    for i, v in enumerate(options(bon, graine, mini)):
        cx = x0 + i * pas
        d.text((cx, cy), str(v), font=f, fill=NAVY, anchor="mm")
        if rouge() and v == bon:
            N.entoure_rouge(d, cx - 85, cy - 85, cx + 85, cy + 85)


def positions_vrac(n, x0, y0, w, h, graine, cols=7, rangs=2):
    """n places « en vrac » : une grille cols × rangs, n cases tirées, un peu bougées."""
    rnd = random.Random(graine)
    assert n <= cols * rangs, f"{n} objets pour {cols * rangs} places"
    cw, ch = w / cols, h / rangs
    cases = rnd.sample(range(cols * rangs), n)
    pts = []
    for c in cases:
        r, q = divmod(c, cols)
        dx = (rnd.random() - 0.5) * cw * 0.3
        dy = (rnd.random() - 0.5) * ch * 0.25
        pts.append((x0 + (q + 0.5) * cw + dx, y0 + (r + 0.5) * ch + dy))
    return pts, min(cw, ch)


def pts_etoile(cx, cy, r):
    pts = []
    for k in range(10):
        a = -math.pi / 2 + k * math.pi / 5
        rr = r if k % 2 == 0 else r * 0.45
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return pts


def de(d, cx, cy, s, n, couleur=NAVY):
    """Une face de dé (1 à 6), points dessinés."""
    d.rounded_rectangle([cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2], radius=s * 0.18, fill=BLANC,
                        outline=couleur, width=8)
    q = s * 0.27
    pos = {1: [(0, 0)], 2: [(-1, -1), (1, 1)], 3: [(-1, -1), (0, 0), (1, 1)],
           4: [(-1, -1), (1, -1), (-1, 1), (1, 1)], 5: [(-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1)],
           6: [(-1, -1), (1, -1), (-1, 0), (1, 0), (-1, 1), (1, 1)]}[n]
    r = s * 0.085
    for px, py in pos:
        d.ellipse([cx + px * q - r, cy + py * q - r, cx + px * q + r, cy + py * q + r], fill=couleur)


def couper(d, texte, f, largeur):
    return CP._couper(d, texte, f, largeur)


# ── LES ACTIVITÉS DE GS ───────────────────────────────────────────────────────
def act_compter(img, d, y0, a):
    """Compter une collection (en ligne ou en vrac) ; entourer le bon nombre, ou l'écrire."""
    ecrire = a.get("ecrire")
    consigne = "Compte. Écris le nombre." if ecrire else "Compte. Entoure le bon nombre."
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], consigne, P_COMPTE)
    hs = [300 if (vrac or n > 10) else 240 for _, n, vrac in a["rangees"]]
    k = (bas - haut) / sum(hs)
    x0, x1 = MARGE + 70, W - MARGE - 720
    for i, (e, n, vrac) in enumerate(a["rangees"]):
        cy = haut + k * (sum(hs[:i]) + hs[i] / 2)
        hz = hs[i] * k - 24
        d.rounded_rectangle([x0, cy - hz / 2, x1, cy + hz / 2], radius=30, fill=BLANC, outline=GRIS_LIGNE,
                            width=4)
        if vrac:
            pts, c = positions_vrac(n, x0 + 20, cy - hz / 2 + 10, x1 - x0 - 40, hz - 20, graine=n * 7 + i,
                                    cols=max(4, math.ceil(n / 2) + 1))
            for px, py in pts:
                emoji(img, e, px, py, min(125, c * 0.85))
        elif n > 10:  # une dizaine en haut, le reste dessous : « 10 et encore… »
            N.rangee(img, [e] * 10, x0 + 70, cy - hz / 4, min(105, hz / 2 - 10), 120)
            N.rangee(img, [e] * (n - 10), x0 + 70, cy + hz / 4, min(105, hz / 2 - 10), 120)
        else:
            pas = min(140, (x1 - x0 - 40) / (N.largeur_rangee(n, 1) + 0.3))
            N.rangee(img, [e] * n, x0 + pas / 2 + 20, cy, min(pas * 0.85, hz - 30), pas)
        if ecrire:
            emoji(img, "👉", W - MARGE - 450, cy, 90)
            case(d, W - MARGE - 330, cy - 90, 190, 180)
            if rouge():
                N.ecrit_rouge(d, W - MARGE - 235, cy, n, 190)
        else:
            choix_nombres(d, W - MARGE - 560, cy, n, graine=i + n)


def act_colorier(img, d, y0, a):
    """Colorier juste le bon nombre d'étoiles (constituer une collection)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Colorie juste ce nombre d'étoiles.", P_COLORIE)
    for n, cy in zip(a["nombres"], lignes(haut, bas, len(a["nombres"]))):
        cx0 = MARGE + 160
        d.ellipse([cx0 - 90, cy - 90, cx0 + 90, cy + 90], fill=ORANGE)
        d.text((cx0, cy + 4), str(n), font=police("ariblk.ttf", 110), fill=BLANC, anchor="mm")
        pas = 172
        for i in range(10):
            x = MARGE + 360 + i * pas + (i // 5) * 60
            pts = pts_etoile(x, cy + 6, 74)
            if rouge() and i < n:
                d.polygon(pts, fill=ROUGE_CLAIR, outline=N.ROUGE_CORR, width=9)
            else:
                d.polygon(pts, outline=JAUNE_BORD, width=9)


def act_comparer(img, d, y0, a):
    """Deux boîtes d'objets de tailles différentes : où y en a-t-il le plus (le moins) ?"""
    sens = a["sens"]
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"],
                      f"Entoure la boîte où il y en a le {sens}.", P_ENTOURE)
    for r, (paire, cy) in enumerate(zip(a["paires"], lignes(haut, bas, len(a["paires"])))):
        (e1, n1, t1), (e2, n2, t2) = paire
        assert n1 != n2
        hz = (bas - haut) / len(a["paires"]) - 40
        lw = (W - 2 * MARGE - 260) / 2
        bon = 0 if (n1 > n2) == (sens == "plus") else 1
        for k, (e, n, t) in enumerate(paire):
            x = MARGE + 100 + k * (lw + 60)
            d.rounded_rectangle([x, cy - hz / 2, x + lw, cy + hz / 2], radius=40, fill=BLANC, outline=MARRON,
                                width=8)
            cols = 4 if t > 1 else 5
            pts, c = positions_vrac(n, x + 20, cy - hz / 2 + 15, lw - 40, hz - 30, graine=n * 3 + k + r,
                                    cols=cols, rangs=2)
            for px, py in pts:
                emoji(img, e, px, py, c * 0.8 * min(1, t))
            if rouge() and k == bon:
                d.rounded_rectangle([x - 22, cy - hz / 2 - 22, x + lw + 22, cy + hz / 2 + 22], radius=55,
                                    outline=N.ROUGE_CORR, width=11)


def act_associer(img, d, y0, a):
    """Relier chaque collection (dé ou objets) à son nombre."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Relie chaque dessin à son nombre.", P_RELIE)
    items = a["items"]
    nombres = [n for _, n in items]
    droite = nombres[:]
    random.Random(a.get("graine", 4)).shuffle(droite)
    if droite == nombres:
        droite = droite[1:] + droite[:1]
    cys = lignes(haut, bas, len(items))
    pas = cys[1] - cys[0]
    xg = MARGE + 1000
    xd = W - MARGE - 500
    for (e, n), cy in zip(items, cys):
        if e == "de":
            de(d, MARGE + 400, cy, min(160, pas * 0.85), n)
        else:
            p = min(110, 760 / N.largeur_rangee(n, 1))
            N.rangee(img, [e] * n, MARGE + 100 + p / 2, cy, p * 0.85, p)
        d.ellipse([xg - 22, cy - 22, xg + 22, cy + 22], fill=NAVY)
    f = police("ariblk.ttf", 120)
    for n, cy in zip(droite, cys):
        d.ellipse([xd - 22, cy - 22, xd + 22, cy + 22], fill=NAVY)
        d.text((xd + 260, cy), str(n), font=f, fill=NAVY, anchor="mm")
    if rouge():
        for i, n in enumerate(nombres):
            j = droite.index(n)
            d.line([(xg, cys[i]), (xd, cys[j])], fill=N.ROUGE_CORR, width=10)


def act_des(img, d, y0, a):
    """Deux dés : « 3 et 2, ça fait… » (sans signe +) ; on surcompte depuis le plus grand."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Combien de points en tout ? Écris.", P_ECRIS)
    fe = police("comicbd.ttf", 84)
    for (n1, n2), cy in zip(a["paires"], lignes(haut, bas, len(a["paires"]))):
        s = min(190, (bas - haut) / len(a["paires"]) - 40)
        de(d, MARGE + 260, cy, s, n1, BLEU)
        d.text((MARGE + 520, cy), "et", font=fe, fill=NAVY, anchor="mm")
        de(d, MARGE + 780, cy, s, n2, ORANGE)
        d.text((MARGE + 1180, cy), "ça fait", font=fe, fill=NAVY, anchor="mm")
        emoji(img, "👉", W - MARGE - 520, cy, 90)
        case(d, W - MARGE - 400, cy - 90, 190, 180)
        if rouge():
            N.ecrit_rouge(d, W - MARGE - 305, cy, n1 + n2, 190)


def act_cache(img, d, y0, a):
    """Décomposer : il y en a n en tout ; on en voit k ; combien sous la boîte ?"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Combien sont cachés sous la boîte ?", P_ECRIS)
    ft = police("comicbd.ttf", 70)
    for (e, n, k), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        assert 0 < k < n
        x = MARGE + 80
        d.text((x, cy), "En tout :", font=ft, fill=NAVY, anchor="lm")
        x += d.textlength("En tout :", font=ft) + 30
        d.ellipse([x, cy - 80, x + 160, cy + 80], fill=ORANGE)
        d.text((x + 80, cy + 4), str(n), font=police("ariblk.ttf", 100), fill=BLANC, anchor="mm")
        x += 230
        pas = 120
        N.rangee(img, [e] * k, x + pas / 2, cy, 100, pas)
        x += N.largeur_rangee(k, pas) + 40
        # La boîte qui cache les autres.
        d.rounded_rectangle([x, cy - 95, x + 300, cy + 95], radius=24, fill=(214, 170, 120), outline=MARRON,
                            width=8)
        d.line([(x, cy - 40), (x + 300, cy - 40)], fill=MARRON, width=6)
        d.text((x + 150, cy + 25), "?", font=police("ariblk.ttf", 110), fill=BLANC, anchor="mm")
        emoji(img, "👉", W - MARGE - 450, cy, 90)
        case(d, W - MARGE - 330, cy - 90, 190, 180)
        if rouge():
            N.ecrit_rouge(d, W - MARGE - 235, cy, n - k, 190)


def act_bande(img, d, y0, a):
    """La bande des nombres : écrire les nombres qui manquent (à l'endroit, à rebours, de 2 en 2)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], a.get("consigne", "Écris les nombres qui manquent."),
                      P_ECRIS)
    f = police("ariblk.ttf", 84)
    for (debut, pas_, n, trous, deco), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        x0 = MARGE + 70 + (150 if deco else 0)
        if deco:
            emoji(img, deco, MARGE + 130, cy, 130)
        cw = (W - MARGE - 60 - x0) / n
        for i in range(n):
            v = debut + i * pas_
            x = x0 + i * cw
            if i in trous:
                d.rectangle([x, cy - 80, x + cw, cy + 80], fill=BLANC, outline=NAVY, width=6)
                if rouge():
                    N.ecrit_rouge(d, x + cw / 2, cy, v, cw)
            else:
                d.rectangle([x, cy - 80, x + cw, cy + 80], fill=(255, 241, 226), outline=NAVY, width=6)
                d.text((x + cw / 2, cy), str(v), font=f if v < 10 else police("ariblk.ttf", 72), fill=NAVY,
                       anchor="mm")


ORDINAUX = {1: "premier", 2: "2e", 3: "3e", 4: "4e", 5: "5e", 6: "6e", 7: "7e", 8: "8e", 9: "9e"}


def _wagon(d, x, y, w, h, fill, outline):
    d.rounded_rectangle([x, y, x + w, y + h], radius=16, fill=fill, outline=outline, width=8)
    for cx in (x + w * 0.25, x + w * 0.75):
        d.ellipse([cx - 26, y + h - 20, cx + 26, y + h + 32], fill=NAVY)


def act_rang(img, d, y0, a):
    """Une file (animaux, ou wagons derrière la locomotive) : trouver le 3e, le dernier…"""
    train = a.get("train")
    consigne = "Colorie le wagon demandé." if train else "Entoure l'animal demandé. Pars du drapeau."
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], consigne, P_COLORIE if train else P_ENTOURE)
    for (items, cible), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        n = len(items) if not train else items
        idx = n - 1 if cible == "dernier" else cible - 1
        # L'étiquette pour l'adulte et l'enfant : « 3e », « dernier ».
        lab = "dernier" if cible == "dernier" else ORDINAUX[cible]
        fl = police("ariblk.ttf", 64 if len(lab) > 3 else 84)
        lw = max(170, d.textlength(lab, font=fl) + 60)
        d.rounded_rectangle([MARGE + 60, cy - 70, MARGE + 60 + lw, cy + 70], radius=35, fill=VIOLET)
        d.text((MARGE + 60 + lw / 2, cy), lab, font=fl, fill=BLANC, anchor="mm")
        x0 = MARGE + 60 + lw + 60
        if train:
            # La locomotive à gauche, les wagons derrière.
            lx = x0
            d.rounded_rectangle([lx, cy - 70, lx + 200, cy + 60], radius=16, fill=(80, 140, 220), outline=NAVY,
                                width=8)
            d.rectangle([lx + 110, cy - 140, lx + 200, cy - 70], fill=(80, 140, 220), outline=NAVY, width=8)
            d.rectangle([lx + 20, cy - 125, lx + 70, cy - 70], fill=NAVY)
            for cx in (lx + 50, lx + 150):
                d.ellipse([cx - 30, cy + 40, cx + 30, cy + 100], fill=NAVY)
            pas = (W - MARGE - 60 - (lx + 230)) / n
            for i in range(n):
                x = lx + 230 + i * pas
                d.line([(x - 30, cy + 20), (x, cy + 20)], fill=NAVY, width=8)
                fill = ROUGE_CLAIR if (rouge() and i == idx) else BLANC
                _wagon(d, x, cy - 70, pas - 30, 130, fill, N.ROUGE_CORR if (rouge() and i == idx) else NAVY)
        else:
            depuis = a.get("depuis", "gauche")
            pas = (W - MARGE - 60 - x0 - 140) / n
            xs = [x0 + 140 + pas * (i + 0.5) for i in range(n)]
            ordre = list(range(n)) if depuis == "gauche" else list(range(n))[::-1]
            if depuis == "gauche":
                emoji(img, "🚩", x0 + 50, cy - 20, 110)
            else:
                xs = [x0 + pas * (i + 0.5) for i in range(n)]
                emoji(img, "🚩", W - MARGE - 110, cy - 20, 110)
            for i, e in enumerate(items):
                emoji(img, e, xs[i], cy, min(140, pas * 0.82))
            if rouge():
                cx = xs[ordre[idx]]
                N.entoure_rouge(d, cx - pas * 0.48, cy - 95, cx + pas * 0.48, cy + 95)


def act_probleme(img, d, y0, a):
    """Une histoire lue par l'adulte, un dessin, trois nombres à entourer."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Écoute l'histoire. Entoure la réponse.", P_ECOUTE)
    ft = police("comicbd.ttf", 66)
    y = haut
    for l in couper(d, a["texte"], ft, W - 2 * MARGE - 160):
        d.text((MARGE + 80, y), l, font=ft, fill=VIOLET)
        y += 86
    zh, zb = y + 20, bas - 20
    cy = (zh + zb) / 2
    t = a["sorte"]
    x0, x1 = MARGE + 80, W - MARGE - 720
    if t == "ajout":
        e, n1, n2 = a["donnees"]
        bon = n1 + n2
        # Le panier (n1) et les n2 qu'on y met, avec une grosse flèche.
        pw = N.largeur_rangee(n1, 150) + 60
        d.rounded_rectangle([x0, cy - 120, x0 + pw, cy + 120], radius=30, fill=(245, 222, 179), outline=MARRON,
                            width=8)
        N.rangee(img, [e] * n1, x0 + 105, cy, 130, 150)
        xa = x0 + pw + 40
        d.line([(xa + 200, cy), (xa + 20, cy)], fill=ORANGE, width=18)
        d.polygon([(xa, cy), (xa + 50, cy - 35), (xa + 50, cy + 35)], fill=ORANGE)
        N.rangee(img, [e] * n2, xa + 300, cy, 130, 150)
    elif t == "retrait":
        e, n, k = a["donnees"]
        bon = n - k
        pas = min(165, (x1 - x0) / (N.largeur_rangee(n, 1) + 0.3))
        N.rangee(img, [e] * n, x0 + pas / 2, cy, pas * 0.85, pas)
        for i in range(n - k, n):
            cx = x0 + pas / 2 + i * pas + (i // 5) * pas * 0.45
            r = pas * 0.36
            d.line([(cx - r, cy - r), (cx + r, cy + r)], fill=NAVY, width=12)
            d.line([(cx - r, cy + r), (cx + r, cy - r)], fill=NAVY, width=12)
    elif t == "groupement":
        e, assiettes, par = a["donnees"]
        bon = assiettes * par
        pas = (x1 - x0) / assiettes
        for i in range(assiettes):
            cx = x0 + pas * (i + 0.5)
            d.ellipse([cx - pas * 0.46, cy - 120, cx + pas * 0.46, cy + 120], fill=BLANC, outline=GRIS_LIGNE, width=8)
            d.ellipse([cx - pas * 0.33, cy - 85, cx + pas * 0.33, cy + 85], outline=GRIS_LIGNE, width=4)
            for j in range(par):
                emoji(img, e, cx + (j - (par - 1) / 2) * 120, cy, 115)
    elif t == "partage":
        e, n, enfants = a["donnees"]
        assert n % len(enfants) == 0
        bon = n // len(enfants)
        # Les objets puis les enfants tiennent à gauche des nombres (le visage touchait le « 4 »).
        pas = min(140, (x1 - x0 - 50 - 155 * len(enfants)) / N.largeur_rangee(n, 1))
        N.rangee(img, [e] * n, x0 + pas / 2, cy, pas * 0.88, pas)
        xe = x0 + N.largeur_rangee(n, pas) + 50 + 77
        for i, en in enumerate(enfants):
            emoji(img, en, xe + i * 155, cy, 140)
    elif t == "manque":
        e1, n1, e2, n2 = a["donnees"]
        assert n2 < n1
        bon = n1 - n2
        pas = 175
        for j, (e, n) in enumerate(((e1, n1), (e2, n2))):
            for i in range(n):
                emoji(img, e, x0 + pas * (i + 0.5), cy + (j - 0.5) * 165, 140)
    else:
        raise ValueError(t)
    a["reponse"] = bon
    choix_nombres(d, W - MARGE - 560, cy, bon, graine=len(a["texte"]), mini=0 if t == "retrait" else 1)


def _poly_forme(kind, cx, cy, s, angle=0, etire=1.0):
    """Les sommets d'une forme (ou le cercle) ; carrés penchés, triangles quelconques."""
    h = s / 2
    if kind == "disque":
        return [(cx + h * math.cos(t * math.pi / 30), cy + h * math.sin(t * math.pi / 30)) for t in range(61)]
    base = {
        "carre": [(-h, -h), (h, -h), (h, h), (-h, h)],
        "rectangle": [(-h * 1.35, -h * 0.6), (h * 1.35, -h * 0.6), (h * 1.35, h * 0.6), (-h * 1.35, h * 0.6)],
        "triangle": [(0, -h), (h * 1.05, h * 0.8), (-h * 1.05, h * 0.8)],
        "tri_rect": [(-h * 0.8, -h), (h * 0.9, h * 0.8), (-h * 0.8, h * 0.8)],
        "tri_quelc": [(h * 0.5, -h), (h * 1.1, h * 0.75), (-h * 1.15, h * 0.5)],
    }[kind]
    a = math.radians(angle)
    pts = [(x * etire * math.cos(a) - y * math.sin(a), x * etire * math.sin(a) + y * math.cos(a)) for x, y in base]
    pts.append(pts[0])
    return [(cx + x, cy + y) for x, y in pts]


FAMILLE = {"disque": "disque", "carre": "carre", "rectangle": "rectangle", "triangle": "triangle",
           "tri_rect": "triangle", "tri_quelc": "triangle"}
NOMS_GS = {"disque": "disque", "carre": "carré", "rectangle": "rectangle", "triangle": "triangle"}
COULEURS_FORMES = [BLEU, ORANGE, VERT, ROSE, VIOLET, (220, 38, 38)]


def act_formes_entoure(img, d, y0, a):
    cible = a["cible"]
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], f"Entoure tous les {NOMS_GS[cible]}s.", P_ENTOURE)
    rangs = [a["formes"][:6], a["formes"][6:]]
    pas = (W - 2 * MARGE - 160) / 6
    for r, (rang, cy) in enumerate(zip(rangs, lignes(haut, bas, 2))):
        for i, (k, ang, s) in enumerate(rang):
            cx = MARGE + 80 + pas * (i + 0.5)
            d.line(_poly_forme(k, cx, cy, s, ang), fill=COULEURS_FORMES[(i + 2 * r) % 6], width=13, joint="curve")
            if rouge() and FAMILLE[k] == cible:
                N.entoure_rouge(d, cx - pas * 0.47, cy - 120, cx + pas * 0.47, cy + 120)


def act_formes_repasse(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Repasse les formes. Dis leur nom.", P_ECRIS)
    n = len(a["formes"])
    pas = (W - 2 * MARGE - 100) / n
    fs = police("comicbd.ttf", 76)
    s = min(290, (bas - haut) - 170, pas * 0.6)
    cy = haut + max(20, (bas - haut - s - 140) / 2) + s / 2
    conv = {"disque": "rond", "carre": "carre", "triangle": "triangle", "rectangle": "rectangle"}
    for i, k in enumerate(a["formes"]):
        cx = MARGE + 50 + pas * (i + 0.5)
        N.forme(d, conv[k], cx, cy, s, N.GRIS_REPASSE, ep=14, pointille=True, depart=True)
        if rouge():
            N.forme(d, conv[k], cx, cy, s, N.ROUGE_CORR, ep=12)
        texte_centre(d, NOMS_GS[k], cx, cy + s / 2 + 30, fs, NAVY)


def act_pareille(img, d, y0, a):
    """Le modèle, puis quatre formes : laquelle est la même forme (tournée, plus grande) ?"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Entoure la même forme que le modèle.", P_ENTOURE)
    for (modele, cands), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        bons = [i for i, c in enumerate(cands) if c[0] == modele[0]]
        assert len(bons) == 1, (modele, cands)
        d.rounded_rectangle([MARGE + 70, cy - 125, MARGE + 400, cy + 125], radius=30, fill=JAUNE_CLAIR,
                            outline=JAUNE_BORD, width=7)
        d.line(_poly_forme(modele[0], MARGE + 235, cy, 150, modele[1]), fill=NAVY, width=12, joint="curve")
        emoji(img, "👉", MARGE + 500, cy, 90)
        pas = (W - MARGE - 60 - (MARGE + 580)) / len(cands)
        for i, (k, ang, s, et) in enumerate(cands):
            cx = MARGE + 580 + pas * (i + 0.5)
            d.line(_poly_forme(k, cx, cy, s, ang, et), fill=COULEURS_FORMES[i + 1], width=12, joint="curve")
            if rouge() and i in bons:
                N.entoure_rouge(d, cx - pas * 0.46, cy - 130, cx + pas * 0.46, cy + 130)


def _crayon(d, x, cy, long_, couleur, epais=56):
    """Un crayon couché, la gomme à gauche (tous partent du même trait)."""
    d.rounded_rectangle([x, cy - epais / 2, x + 50, cy + epais / 2], radius=10, fill=(244, 160, 180))
    d.rectangle([x + 50, cy - epais / 2, x + 70, cy + epais / 2], fill=(190, 190, 200))
    d.rectangle([x + 70, cy - epais / 2, x + long_ - 110, cy + epais / 2], fill=couleur)
    d.polygon([(x + long_ - 110, cy - epais / 2), (x + long_, cy), (x + long_ - 110, cy + epais / 2)],
              fill=(240, 210, 170))
    d.polygon([(x + long_ - 38, cy - 13), (x + long_, cy), (x + long_ - 38, cy + 13)], fill=NAVY)


def act_longueur(img, d, y0, a):
    sens = a["sens"]
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], f"Entoure le crayon le plus {sens}.", P_ENTOURE)
    longs = a["longueurs"]
    assert len(set(longs)) == len(longs)
    bon = longs.index(max(longs) if sens == "long" else min(longs))
    x = MARGE + 200
    d.line([(x - 4, haut), (x - 4, bas)], fill=GRIS_LIGNE, width=8)
    couls = [BLEU, VERT, ORANGE, VIOLET, (220, 38, 38)]
    for i, (lg, cy) in enumerate(zip(longs, lignes(haut, bas, len(longs)))):
        L = lg * 150
        _crayon(d, x, cy, L, couls[i % 5])
        if rouge() and i == bon:
            N.entoure_rouge(d, x - 60, cy - 70, x + L + 60, cy + 70)


def _balance(img, d, cx, cy, eg, ed, lourd, taille=(130, 130)):
    """Une balance Roberval : le plateau le plus lourd descend. Renvoie les centres des objets."""
    sol = cy + 190
    d.rounded_rectangle([cx - 120, sol - 30, cx + 120, sol], radius=12, fill=MARRON)
    d.line([(cx, sol - 30), (cx, cy - 40)], fill=MARRON, width=22)
    ang = {"g": -12, "d": 12, "=": 0}[lourd]
    a = math.radians(ang)
    L = 175
    pg = (cx - L * math.cos(a), cy - 40 - L * math.sin(a))
    pd = (cx + L * math.cos(a), cy - 40 + L * math.sin(a))
    d.line([pg, pd], fill=NAVY, width=18)
    d.ellipse([cx - 22, cy - 62, cx + 22, cy - 18], fill=ORANGE)
    centres = []
    for (px, py), e, t in ((pg, eg, taille[0]), (pd, ed, taille[1])):
        yp = py + 80
        d.line([(px, py), (px - 70, yp)], fill=GRIS, width=5)
        d.line([(px, py), (px + 70, yp)], fill=GRIS, width=5)
        d.chord([px - 95, yp - 30, px + 95, yp + 40], 0, 180, fill=(200, 205, 215), outline=NAVY, width=6)
        emoji(img, e, px, yp - t / 2 - 4, t)
        centres.append((px, yp - t / 2 - 4, t))
    return centres


def act_balance(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Entoure le plus lourd.", P_ENTOURE)
    n = len(a["pesees"])
    pas = (W - 2 * MARGE) / n
    cy = (haut + bas) / 2 + 10
    for i, p in enumerate(a["pesees"]):
        eg, ed, lourd = p[:3]
        taille = p[3] if len(p) > 3 else (130, 130)
        cx = MARGE + pas * (i + 0.5)
        centres = _balance(img, d, cx, cy, eg, ed, lourd, taille)
        if rouge():
            px, py, t = centres[0 if lourd == "g" else 1]
            r = max(90, t * 0.62)
            N.entoure_rouge(d, px - r, py - r, px + r, py + r)


COULEURS_PERLES = {"rouge": (230, 57, 70), "bleu": (37, 99, 235), "jaune": (250, 204, 21), "vert": (34, 160, 80)}


def _jeton(img, d, tok, cx, cy, r, vide=False, corr=False):
    if tok in COULEURS_PERLES:
        if vide and not corr:
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=BLANC, outline=NAVY, width=7)
        else:
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=COULEURS_PERLES[tok],
                      outline=N.ROUGE_CORR if corr else NAVY, width=12 if corr else 6)
    elif tok in FAMILLE:
        if vide and not corr:
            d.rounded_rectangle([cx - r, cy - r, cx + r, cy + r], radius=18, outline=GRIS_LIGNE, width=5)
        else:
            d.line(_poly_forme(tok, cx, cy, r * 1.5), fill=N.ROUGE_CORR if corr else BLEU, width=11, joint="curve")
    else:
        emoji(img, tok, cx, cy, r * 1.8)


def act_motif(img, d, y0, a):
    """Continuer un motif (couleurs à colorier ou formes à dessiner) : la base est vue 2 fois au moins."""
    perles = all(t in COULEURS_PERLES for row, _ in a["rangees"] for t in row)
    consigne = "Continue le collier : colorie les perles." if perles else "Continue : dessine la suite."
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], consigne, P_COLORIE if perles else P_ECRIS)
    for (suite, nvides), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        n = len(suite)
        pas = (W - 2 * MARGE - 160) / n
        r = min(62, pas * 0.4)
        x0 = MARGE + 80
        if perles:
            d.line([(x0, cy), (x0 + pas * n, cy)], fill=GRIS, width=6)
        for i, tok in enumerate(suite):
            vide = i >= n - nvides
            _jeton(img, d, tok, x0 + pas * (i + 0.5), cy, r, vide=vide, corr=vide and rouge())


def act_intrus(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Entoure celui qui n'est pas à sa place.",
                      P_ENTOURE)
    for (suite, periode), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        base = suite[:periode]
        fautes = [i for i, t in enumerate(suite) if t != base[i % periode]]
        assert len(fautes) == 1 and fautes[0] >= 2 * periode, (suite, fautes)
        n = len(suite)
        pas = (W - 2 * MARGE - 160) / n
        x0 = MARGE + 80
        for i, tok in enumerate(suite):
            _jeton(img, d, tok, x0 + pas * (i + 0.5), cy, min(62, pas * 0.4))
        if rouge():
            cx = x0 + pas * (fautes[0] + 0.5)
            N.entoure_rouge(d, cx - pas * 0.5, cy - 90, cx + pas * 0.5, cy + 90)


MOTS_POSITION = {"sur": "sur", "sous": "sous", "a_cote": "à côté de", "entre": "entre"}


def act_position(img, d, y0, a):
    """Trois petites scènes : entourer celle où l'animal est SUR / SOUS / À CÔTÉ de la table, ENTRE…"""
    cible, e = a["cible"], a["animal"]
    objet = "la table" if a.get("objet", "table") == "table" else "les deux arbres"
    consigne = f"Entoure : le chat est {MOTS_POSITION[cible]} {objet}."
    if e != "🐱":
        consigne = consigne.replace("le chat", "le chien")
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], consigne, P_ENTOURE)
    n = len(a["scenes"])
    pas = (W - 2 * MARGE - 80) / n
    cy = (haut + bas) / 2
    sol = cy + 150
    for i, sc in enumerate(a["scenes"]):
        cx = MARGE + 40 + pas * (i + 0.5)
        d.line([(cx - pas * 0.45, sol), (cx + pas * 0.45, sol)], fill=GRIS_LIGNE, width=6)
        if a.get("objet", "table") == "table":
            yt = cy - 30
            d.rectangle([cx - 170, yt, cx + 110, yt + 26], fill=MARRON)
            d.rectangle([cx - 150, yt + 26, cx - 128, sol], fill=MARRON)
            d.rectangle([cx + 68, yt + 26, cx + 90, sol], fill=MARRON)
            pos = {"sur": (cx - 30, yt - 62), "sous": (cx - 30, sol - 66), "a_cote": (cx + 200, sol - 66)}[sc]
            emoji(img, e, *pos, 120)
        else:  # une file : 🌳 🐱 🌳, le chat entre ou à un bout
            seq = sc
            for j, t in enumerate(seq):
                emoji(img, t, cx + (j - 1) * 185, sol - 90 if t != e else sol - 66, 170 if t != e else 120)
        if rouge() and sc == a["bonne"]:
            N.entoure_rouge(d, cx - pas * 0.48, cy - 170, cx + pas * 0.48, sol + 50)


FLECHES = {"→": (1, 0), "←": (-1, 0), "↑": (0, -1), "↓": (0, 1)}


def _fleche(d, cx, cy, sens, t=34, couleur=BLEU):
    dx, dy = FLECHES[sens]
    cx, cy = cx - dx * 12, cy - dy * 12  # la pointe dépasse de 24 : on recentre l'ensemble dans sa case
    x1, y1 = cx + dx * t, cy + dy * t
    d.line([(cx - dx * t, cy - dy * t), (x1, y1)], fill=couleur, width=14)
    px, py = -dy, dx
    d.polygon([(x1 + dx * 24, y1 + dy * 24), (x1 - dx * 8 + px * 28, y1 - dy * 8 + py * 28),
               (x1 - dx * 8 - px * 28, y1 - dy * 8 - py * 28)], fill=couleur)


def act_chemin(img, d, y0, a):
    """La coccinelle suit les flèches, case par case : qu'est-ce qu'elle trouve ?"""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "La coccinelle suit les flèches. Entoure.",
                      P_ENTOURE)
    nc, nl = a.get("taille", (5, 4))
    c = min(170, (bas - haut - 40) / nl)
    gx, gy = MARGE + 90, haut + 20
    for i in range(nc + 1):
        d.line([(gx + i * c, gy), (gx + i * c, gy + nl * c)], fill=NAVY, width=5)
    for j in range(nl + 1):
        d.line([(gx, gy + j * c), (gx + nc * c, gy + j * c)], fill=NAVY, width=5)

    def centre(col, lig):
        return gx + (col + 0.5) * c, gy + (lig + 0.5) * c

    (col, lig), fleches = a["depart"], a["fleches"]
    emoji(img, "🐞", *centre(col, lig), c * 0.7)
    d.rounded_rectangle([gx + col * c + 6, gy + lig * c + 6, gx + (col + 1) * c - 6, gy + (lig + 1) * c - 6],
                        radius=14, outline=VERT, width=8)
    for (oc, ol), e in a["objets"].items():
        emoji(img, e, *centre(oc, ol), c * 0.66)
    chemin = [centre(col, lig)]
    for s in fleches:
        col += FLECHES[s][0]
        lig += FLECHES[s][1]
        assert 0 <= col < nc and 0 <= lig < nl, "chemin hors du quadrillage"
        chemin.append(centre(col, lig))
    assert (col, lig) in a["objets"], "la coccinelle n'arrive sur aucun dessin"
    # Les flèches à suivre, dans des cases, à droite.
    xr = gx + nc * c + 110
    for k, s in enumerate(fleches):
        r, q = divmod(k, 4)
        bx, by = xr + q * 140, gy + 30 + r * 140
        d.rounded_rectangle([bx, by, bx + 120, by + 120], radius=18, fill=BLANC, outline=GRIS_LIGNE, width=5)
        _fleche(d, bx + 60, by + 60, s, 28)
    if rouge():
        N.pointilles(d, chemin, N.ROUGE_CORR, 10)
        cx, cy = chemin[-1]
        N.entoure_rouge(d, cx - c * 0.48, cy - c * 0.48, cx + c * 0.48, cy + c * 0.48)


def act_ordre(img, d, y0, a):
    """D'abord, ensuite, enfin : écrire 1, 2, 3 sous les images."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Écris 1, 2, 3 : d'abord, ensuite, enfin.", P_ECRIS)
    for (ordre, perm), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        montre = [ordre[p] for p in perm]
        pas = (W - 2 * MARGE - 80) / 3
        for i, e in enumerate(montre):
            cx = MARGE + 40 + pas * (i + 0.5)
            d.rounded_rectangle([cx - 290, cy - 100, cx + 290, cy + 100], radius=30, fill=BLANC, outline=GRIS_LIGNE,
                                width=5)
            emoji(img, e, cx - 90, cy, 155)
            case(d, cx + 90, cy - 75, 150, 150)
            if rouge():
                N.ecrit_rouge(d, cx + 165, cy, ordre.index(e) + 1, 150)


def act_autant(img, d, y0, a):
    """Dessiner autant de ronds que d'objets (constituer une collection)."""
    quoi = a.get("quoi") or "d'objets"
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], f"Dessine autant de billes que {quoi}.", P_ECRIS)
    for (e, n), cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        pas = min(140, 1100 / N.largeur_rangee(n, 1))
        N.rangee(img, [e] * n, MARGE + 80 + pas / 2, cy, pas * 0.85, pas)
        emoji(img, "👉", MARGE + 1330, cy, 90)
        x0, x1 = MARGE + 1420, W - MARGE - 60
        d.rounded_rectangle([x0, cy - 100, x1, cy + 100], radius=30, fill=BLANC, outline=NAVY, width=7)
        if rouge():
            p = min(75, (x1 - x0 - 60) / (N.largeur_rangee(n, 1)))
            for i in range(n):
                cx = x0 + 30 + p / 2 + i * p + (i // 5) * p * 0.45
                d.ellipse([cx - p * 0.32, cy - p * 0.32, cx + p * 0.32, cy + p * 0.32], fill=N.ROUGE_CORR)


N.ACTIVITES.update({
    "gs_compter": (act_compter, lambda a: 200 + sum(300 if (v or n > 10) else 240 for _, n, v in a["rangees"])),
    "gs_colorier": (act_colorier, lambda a: 200 + 250 * len(a["nombres"])),
    "gs_comparer": (act_comparer, lambda a: 200 + 420 * len(a["paires"])),
    "gs_associer": (act_associer, lambda a: 220 + 200 * len(a["items"])),
    "gs_des": (act_des, lambda a: 200 + 260 * len(a["paires"])),
    "gs_cache": (act_cache, lambda a: 200 + 260 * len(a["rangees"])),
    "gs_bande": (act_bande, lambda a: 200 + 230 * len(a["rangees"])),
    "gs_rang": (act_rang, lambda a: 200 + 250 * len(a["rangees"])),
    "gs_probleme": (act_probleme, lambda a: 760),
    "gs_formes_entoure": (act_formes_entoure, lambda a: 660),
    "gs_formes_repasse": (act_formes_repasse, lambda a: 640),
    "gs_pareille": (act_pareille, lambda a: 200 + 300 * len(a["rangees"])),
    "gs_longueur": (act_longueur, lambda a: 200 + 150 * len(a["longueurs"])),
    "gs_balance": (act_balance, lambda a: 620),
    "gs_motif": (act_motif, lambda a: 200 + 220 * len(a["rangees"])),
    "gs_intrus": (act_intrus, lambda a: 200 + 220 * len(a["rangees"])),
    "gs_position": (act_position, lambda a: 560),
    "gs_chemin": (act_chemin, lambda a: 900),
    "gs_ordre": (act_ordre, lambda a: 200 + 270 * len(a["rangees"])),
    "gs_autant": (act_autant, lambda a: 200 + 260 * len(a["rangees"])),
})


def compter(*r, ecrire=False): return {"type": "gs_compter", "rangees": list(r), "ecrire": ecrire}
def colorier(*n): return {"type": "gs_colorier", "nombres": list(n)}
def comparer(sens, *p): return {"type": "gs_comparer", "sens": sens, "paires": list(p)}
def associer(*it, graine=4): return {"type": "gs_associer", "items": list(it), "graine": graine}
def des(*p): return {"type": "gs_des", "paires": list(p)}
def cache(*r): return {"type": "gs_cache", "rangees": list(r)}
def bande(*r, consigne=None): return {"type": "gs_bande", "rangees": list(r), **({"consigne": consigne} if consigne else {})}
def rang(*r, depuis="gauche"): return {"type": "gs_rang", "rangees": list(r), "depuis": depuis}
def train(*r): return {"type": "gs_rang", "rangees": list(r), "train": True}
def probleme(sorte, texte, *donnees): return {"type": "gs_probleme", "sorte": sorte, "texte": texte, "donnees": donnees}
def formes(cible, *f): return {"type": "gs_formes_entoure", "cible": cible, "formes": list(f)}
def repasse(f): return {"type": "gs_formes_repasse", "formes": f.split()}
def pareille(*r): return {"type": "gs_pareille", "rangees": list(r)}
def longueur(sens, *l): return {"type": "gs_longueur", "sens": sens, "longueurs": list(l)}
def balance(*p): return {"type": "gs_balance", "pesees": list(p)}
def motif(*r): return {"type": "gs_motif", "rangees": list(r)}
def intrus(*r): return {"type": "gs_intrus", "rangees": list(r)}
def position(cible, scenes, animal="🐱", objet="table"):
    return {"type": "gs_position", "cible": cible, "bonne": cible if objet == "table" else scenes[0],
            "scenes": scenes, "animal": animal, "objet": objet}
def chemin(depart, fleches, objets): return {"type": "gs_chemin", "depart": depart, "fleches": list(fleches), "objets": objets}
def ordre(*r): return {"type": "gs_ordre", "rangees": list(r)}
def autant(*r, quoi=None): return {"type": "gs_autant", "rangees": list(r), "quoi": quoi}


def chiffres(*l):
    a = CP.chiffres(*l)
    a["consigne"] = "Écris les chiffres. Pars du point vert." if all(len(x) == 1 for x in l)         else "Écris les nombres. Pars du point vert."
    return a
def act_plus_grand(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Entoure le plus grand nombre.", P_ENTOURE)
    fc = police("ariblk.ttf", 130)
    for nombres, cy in zip(a["rangees"], lignes(haut, bas, len(a["rangees"]))):
        pas = (W - 2 * MARGE - 200) / len(nombres)
        for i, n in enumerate(nombres):
            cx = MARGE + 100 + pas * (i + 0.5)
            d.text((cx, cy), str(n), font=fc, fill=NAVY, anchor="mm")
            if rouge() and n == max(nombres):
                N.entoure_rouge(d, cx - 120, cy - 110, cx + 120, cy + 110)


N.ACTIVITES["gs_plus_grand"] = (act_plus_grand, lambda a: 200 + 200 * len(a["rangees"]))


def plus_grand(*r): return {"type": "gs_plus_grand", "rangees": [list(x) for x in r]}


def suite_motif(base, n):
    return [base[i % len(base)] for i in range(n)]


# ── LES 15 JOURS : la ferme, le jardin et le marché, le voyage ────────────────
SEMAINES = {1: ("À la ferme", "🐔"), 2: ("Le jardin et le marché", "🍓"), 3: ("En voyage", "🚂")}
CP.SEMAINES = SEMAINES  # CP.JD et CP.tableau lisent ces semaines-là
JD = CP.JD

# Les scènes « entre » : (gauche, milieu, droite) ; la PREMIÈRE est la bonne.
ARBRE = "🌳"

JOURS = [
    # ── Semaine 1 : à la ferme — compter, comparer, formes, rang ──
    # quantite (dénombrer en ligne et en vrac, constituer, tracer 1 et 2)
    JD(1, 1, "le compteur de la ferme",
       compter(("🐔", 4, False), ("🐑", 6, True), ("🐷", 3, True)),
       colorier(5, 3),
       chiffres("1", "2")),
    # quantite (voir d'un coup d'œil, associer) · comparer (plus, tailles différentes) · tracer 3 et 4
    JD(1, 2, "l'œil de lynx",
       associer(("de", 3), ("de", 5), ("de", 2), ("de", 4)),
       comparer("plus", (("🐘", 3, 1.25), ("🐜", 5, 0.75))),
       chiffres("3", "4")),
    # formes (repasser et nommer, trier avec des carrés penchés et triangles quelconques, la même forme)
    JD(1, 3, "le géomètre",
       repasse("disque carre triangle rectangle"),
       formes("triangle",
              ("triangle", 0, 150), ("carre", 20, 140), ("tri_quelc", 0, 150), ("disque", 0, 140),
              ("rectangle", 0, 110), ("tri_rect", 15, 150),
              ("carre", 0, 120), ("triangle", 180, 140), ("disque", 0, 110), ("tri_quelc", 40, 140),
              ("rectangle", 30, 100), ("carre", 45, 120)),
       pareille((("carre", 0), [("rectangle", 0, 140, 1), ("carre", 30, 170, 1), ("disque", 0, 150, 1),
                                ("triangle", 0, 160, 1)]),
                (("tri_quelc", 0), [("carre", 15, 140, 1), ("disque", 0, 160, 1), ("rectangle", 70, 120, 1),
                                    ("tri_quelc", 120, 190, 1)]))),
    # comparer (autant : dessiner autant) · comparer deux nombres écrits · rang (3e, dernier)
    JD(1, 4, "le berger",
       autant(("🐑", 4), ("🐴", 7), quoi="d'animaux"),
       plus_grand((3, 7, 5), (9, 6, 8)),
       rang((["🐔", "🐷", "🐮", "🐑", "🐴", "🦆"], 3), (["🐮", "🦆", "🐔", "🐑", "🐷", "🐴", "🐔"], "dernier"))),
    # quantite (dénombrer jusqu'à 10 et écrire) · comparer (le moins) · tracer 5 et 6
    JD(1, 5, "le fermier malin",
       compter(("🥚", 8, True), ("🌽", 10, False), ("🦆", 7, True), ecrire=True),
       comparer("moins", (("🐥", 6, 0.8), ("🐄", 4, 1.2))),
       chiffres("5", "6")),
    # ── Semaine 2 : le jardin et le marché — composer, problèmes, motifs, longueurs ──
    # composition (deux dés « et », surcompter ; combien sont cachés) · tracer 7 et 8
    JD(2, 1, "le jardinier",
       des((3, 2), (4, 4), (5, 1)),
       cache(("🍎", 6, 4), ("🥕", 5, 2)),
       chiffres("7", "8")),
    # probleme (ajout, retrait) · motifs (continuer un collier)
    JD(2, 2, "le marchand de fruits",
       probleme("ajout", "Dans le panier, il y a 3 pommes. La marchande en met encore 2. "
                "Combien de pommes y a-t-il maintenant dans le panier ?", "🍎", 3, 2),
       probleme("retrait", "7 oiseaux mangent des graines. 3 oiseaux s'envolent (ils sont barrés). "
                "Combien d'oiseaux reste-t-il ?", "🐦", 7, 3),
       motif((suite_motif(["rouge", "bleu", "bleu"], 11), 2), (suite_motif(["jaune", "vert"], 10), 3))),
    # motifs (évolutif, avec des formes ; l'intrus) · grandeurs (le plus long)
    JD(2, 3, "le roi des colliers",
       motif((["carre", "disque", "carre", "carre", "disque", "disque", "carre", "carre", "carre",
               "disque", "disque", "disque"], 3),
             (suite_motif(["triangle", "disque", "disque"], 11), 2)),
       intrus((["🍓", "🍌", "🍓", "🍌", "🍓", "🍌", "🍌", "🍌", "🍓", "🍌"], 2),
              (["🥕", "🥕", "🍅", "🥕", "🥕", "🍅", "🥕", "🍅", "🍅"], 3)),
       longueur("long", 7, 9, 5, 8)),
    # partage (groupement : 3 assiettes de 2) · grandeurs (le plus court) · tracer 9 et 10
    JD(2, 4, "le cuisinier",
       probleme("groupement", "Il y a 3 assiettes. Dans chaque assiette, 2 gâteaux. "
                "Combien de gâteaux en tout ?", "🧁", 3, 2),
       longueur("court", 8, 6, 10, 4),
       chiffres("9", "10")),
    # composition (surcompter avec les dés) · partage (partager pareil) · quantite (constituer)
    JD(2, 5, "le champion du marché",
       des((5, 3), (6, 2), (4, 3)),
       probleme("partage", "Léa et Tom se partagent 8 fraises. Chacun en a autant. "
                "Combien de fraises pour chacun ?", "🍓", 8, ["👧", "👦"]),
       autant(("🍐", 8))),
    # ── Semaine 3 : en voyage — rang, comptine, balance, repérage, temps ──
    # rang (le 4e wagon, le dernier) · comptine (le nombre d'après, la bande) · reperes (sur, sous, à côté)
    JD(3, 1, "le chef de gare",
       train((6, 4), (7, "dernier")),
       bande((1, 1, 10, {2, 5, 8}, None), (8, 1, 10, {1, 4, 7, 9}, None)),
       position("sous", ["sur", "sous", "a_cote"])),
    # comptine (à rebours, de 10 à 1) · grandeurs (la balance) · quantite (constituer)
    JD(3, 2, "le pilote de fusée",
       bande((10, -1, 10, {2, 5, 7, 9}, "🚀"), (11, 1, 10, {2, 4, 6, 9}, None)),
       balance(("🍉", "🍓", "g"), ("🪶", "📚", "d"), ("🥥", "🍒", "g")),
       colorier(9, 6)),
    # reperes (suivre des flèches) · temps (d'abord, ensuite, enfin) · probleme (manque)
    JD(3, 3, "l'explorateur",
       chemin((0, 0), "→→↓↓→", {(3, 2): "🍎", (1, 3): "🌸", (4, 0): "⭐", (2, 1): "🐟"}),
       ordre((["🥚", "🐣", "🐔"], (2, 0, 1)), (["🌱", "🌷", "💐"], (1, 2, 0))),
       probleme("manque", "Il y a 5 enfants dans le bus. Il n'y a que 3 casquettes. "
                "Combien de casquettes manque-t-il ?", "🧒", 5, "🧢", 3)),
    # grandeurs (gros ne veut pas dire lourd) · reperes (entre) · probleme (retrait)
    JD(3, 4, "le voyageur",
       balance(("🎈", "🔨", "d", (170, 100)), ("🧸", "🧱", "d", (150, 100)), ("🍍", "🪶", "g")),
       position("entre", [(ARBRE, "🐶", ARBRE), ("🐶", ARBRE, ARBRE), (ARBRE, ARBRE, "🐶")], animal="🐶",
                objet="arbres"),
       probleme("retrait", "Dans l'aquarium, il y a 9 poissons. Le soigneur en sort 4 "
                "(ils sont barrés). Combien en reste-t-il ?", "🐟", 9, 4)),
    # quantite (« voire au-delà » : 12 et 15) · comptine (de 2 en 2) · reperes (flèches)
    JD(3, 5, "le héros du CP",
       compter(("⭐", 12, True), ("🐚", 15, False)),
       bande((2, 2, 10, {2, 4, 6, 8}, None), consigne="Compte de 2 en 2. Écris les nombres."),
       chemin((4, 3), "↑↑←←←↑", {(1, 0): "🏖️", (3, 1): "⛵", (0, 2): "🐚", (2, 3): "🦀"})),
]
CP.JOURS = JOURS  # le tableau de réussite lit les badges d'ici


# ── LES PAGES DE FIERTÉ ───────────────────────────────────────────────────────
SAIS_FAIRE = {
    1: [("👀", "Je compte jusqu'à 10."), ("🔺", "Je connais les formes.")],
    2: [("🎲", "Je compte les points des dés."), ("🔴", "Je continue un collier.")],
    3: [("🚂", "Je trouve le 4e wagon."), ("⚖️", "Je sais lire une balance.")],
}


def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=VERT, width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "de Grande section", W / 2, 730, police("ariblk.ttf", 150), VERT_FONCE)
    for e, x, y, t in [("🐔", 420, 1150, 220), ("🍓", 2050, 1080, 190), ("🎲", 520, 1650, 180),
                       ("🚂", 1980, 1700, 210), ("🖍️", 470, 2150, 170), ("🐞", 2030, 2280, 180)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1450
    margo(img, (W - wm.width * hm / wm.height) / 2, 960, hm)
    d.text((MARGE + 60, 2560), "Ce cahier appartient à :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "En route vers le CP !  3 semaines · 15 jours", W / 2, 2900, police("ariblk.ttf", 72), BLEU)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


def page_adulte():
    """Pour l'adulte : l'enfant ne lit pas, on lui lit la consigne ; les pictos d'action."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.text((MARGE, 170), "Pour l'adulte", font=police("ariblk.ttf", 130), fill=NAVY)
    margo(img, W - MARGE - 330, 110, 430, fichier=MARGO2)
    f = police("comicbd.ttf", 66)
    conseils = [
        "Votre enfant ne lit pas encore : lisez-lui la consigne à voix haute. Il montre, entoure, colorie.",
        "Une page par jour, un quart d'heure, quand il est en forme. On peut s'arrêter avant la fin.",
        "Comptez avec de vrais objets : pâtes, cailloux, jouets. On touche chaque objet une seule fois.",
        "Il se trompe ? On recompte ensemble : « un, et encore un, ça fait deux… ».",
        "Pas de signe + ni = : ils arrivent au CP. On dit « 3 et 2, ça fait 5 ».",
    ]
    y = 620
    for t in conseils:
        etoile_x = MARGE + 40
        N.etoile(d, etoile_x, y + 42, 34, largeur=7)
        for l in couper(d, t, f, W - 2 * MARGE - 140):
            d.text((MARGE + 110, y), l, font=f, fill=NAVY)
            y += 86
        y += 40
    y += 30
    d.text((MARGE, y), "Les pictos lui disent quoi faire :", font=police("ariblk.ttf", 80), fill=ORANGE)
    y += 150
    pictos = [(P_COMPTE, "Je regarde, je compte."), (P_ENTOURE, "J'entoure."), (P_ECRIS, "J'écris, je dessine."),
              (P_COLORIE, "Je colorie."), (P_RELIE, "Je relie."), (P_ECOUTE, "J'écoute l'histoire.")]
    fp = police("ariblk.ttf", 62)
    col = (W - 2 * MARGE) / 2
    for k, (p, t) in enumerate(pictos):
        r, c = divmod(k, 2)
        x, yy = MARGE + c * col, y + r * 220
        d.rounded_rectangle([x, yy, x + col - 40, yy + 180], radius=40, fill=(232, 241, 253), outline=BLEU, width=5)
        if p.startswith("forme:"):
            N.forme(d, p[6:], x + 110, yy + 90, 100, ORANGE, ep=11)
        else:
            emoji(img, p, x + 110, yy + 90, 120)
        d.text((x + 200, yy + 90), t, font=fp, fill=NAVY, anchor="lm")
    y += 3 * 220 + 40
    fl = police("comicbd.ttf", 62)
    for t in ["Les corrigés sont en ligne : QR code en dernière page.",
              "Une erreur ? Le Coach d'EleveAI entraîne votre enfant,", "avec la voix et des dessins."]:
        for l in couper(d, t, fl, W - 2 * MARGE):
            texte_centre(d, l, W / 2, y, fl, VERT_FONCE)
            y += 84
    N.pied(d, "Bonnes vacances !")
    return img


def fin_de_semaine(s):
    N.SAIS_FAIRE = SAIS_FAIRE
    return N.fin_de_semaine(s)


def diplome():
    img = N.diplome()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, 600, W - MARGE, 760], fill=BLANC)
    texte_centre(d, "du cahier de vacances de Grande section", W / 2, 630, police("ariblk.ttf", 80), NAVY)
    d.rectangle([MARGE, 2285, W - MARGE, 2428], fill=BLANC)
    texte_centre(d, "Je suis prêt, je suis prête pour le CP !", W / 2, 2300, police("ariblk.ttf", 84), VERT_FONCE)
    # Un cahier de vacances se signe à la maison : « Signature », pas « du prof ».
    d.rectangle([W / 2 - 110, 2690, W - MARGE - 60, 2790], fill=BLANC)
    d.text((W / 2 - 100, 2700), "Signature :", font=police("arialbd.ttf", 64), fill=NAVY)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def enregistrer(img, base):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def cahier():
    pages = [enregistrer(couverture(), "00-couverture"),
             enregistrer(numero_de_page(page_adulte(), 2), "01-adulte"),
             enregistrer(numero_de_page(CP.tableau(), 3), "02-tableau")]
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
    if arg == "adulte":
        enregistrer(page_adulte(), "01-adulte")
    elif arg in ("couverture", "tableau", "diplome"):
        enregistrer({"couverture": couverture, "tableau": CP.tableau, "diplome": diplome}[arg](), arg)
    elif arg.startswith("m"):
        enregistrer(fin_de_semaine(int(arg[1:])), f"s{arg[1:]}-medaille")
    elif arg:
        corrige = arg.endswith("c")
        s, jj = arg.rstrip("c")[1:].split("j")
        N.CORRIGE = corrige
        enregistrer(N.page_jour(next(x for x in JOURS if x["sem"] == int(s) and x["jour"] == int(jj))), arg)
        N.CORRIGE = False
    else:
        cahier()
