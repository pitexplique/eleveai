# « Mon cahier de vacances de 5e » (révisions de la 5e, en route vers la 4e).
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Les cahiers PDF (Noël ULIS, CP, 6e) : « ils ont adoré ». Frédéric : « tu me
# fais les mêmes de la 5e à la 3e », « ça doit coller au programme de maths de
# leur classe », « regarde bien les notions de maths de chaque programme puis
# les envies des enfants à leur âge ! ». Donc : 100 % MATHS, les notions de
# `lib/tutor-v4/knowledge/maths/5e/` (notions.ts, bo.ts, microSkills.ts), pour
# un élève de 12-13 ans moyen à fragile.
#
# ⭐ ÂGE (12-13 ans) : ils aiment les jeux vidéo, le sport, la musique,
# réussir vite et « débloquer ». Habillage JEU VIDÉO du 6e : 4 mondes de 4
# niveaux, un succès à débloquer par niveau, un BOSS à la fin de chaque monde
# (symétrie centrale en pixel art + défi). Ton complice, jamais enfantin.
# ⭐ 15/12, les thèmes de Frédéric, UN MONDE PAR THÈME :
#   Monde 1 « Le jeu vidéo » (la mine = relatifs, PV : dégâts et soins, solde de
#   pièces à la boutique, coffre à butin = probabilité), Monde 2 « Le surf à La
#   Réunion » (location de planche à Saint-Leu = calcul littéral, la vague =
#   angles, marées, houle, volume de la planche), Monde 3 « Le basket » (points
#   par match, % de réussite aux tirs, paniers à 1, 2, 3, zones du terrain =
#   aires, taille des joueurs et du panier), Monde 4 « La musique » (tempo =
#   proportionnalité, durée des morceaux et de la playlist, streaming, top).
# ⛔ Élèves fragiles : une idée par activité, des nombres simples, un rappel en
# bas des cartes. ⛔ Chaque réponse du corrigé est CALCULÉE depuis les données
# (ou vérifiée par une assertion). ⛔ La Réunion ≈ 4 % SAUF le monde du surf,
# voulu par Frédéric (son idée passe avant la règle, pour ce thème seulement).
#
# ── LES NOTIONS DE 5e (knowledge/maths/5e : notions.ts → micro-compétences) ──────
# NOMBRES ET CALCULS
#   relatif_nombre       lire, placer sur une droite, comparer, opposé ......... N1
#   relatif_operation    additionner, soustraire, calculs enchaînés, problème . N2 N3 N16
#   puissance_simple     carré, cube, carrés de 0 à 12, 10³ ; x² dans une
#                        expression littérale ...................................... N2 N5 N16
#   divisibilite         critères par 2, 3, 5, 9, 10 ; diviseurs ................ N11
#   fraction_nombre      fractions égales, simplifier, comparer ................. N11
#   fraction_calcul      additionner, soustraire, multiplier, fraction de ....... N13 N15 N16
#   decimal_quotient     diviser par un décimal ................................. N7
#   nombre_approche      encadrer un quotient entre deux entiers (seul visible
#                        en France : troncature/arrondi masqués) ............... N7
# PROPORTIONNALITÉ
#   prop_proportionnalite  tableau (le tempo) ................................. N13
#   prop_ratio_pourcentage ratio simple, pourcentage, fréquence en % ......... N9 N10 N14
# ALGÈBRE
#   litteral_calcul      substituer, réduire, développer k(a + b) .............. N5
# GÉOMÉTRIE
#   angle_mesure         complémentaires, supplémentaires, opposés par le sommet N6
#   triangle_figure      somme des angles, inégalité triangulaire ............. N6 N8
#   sym_centrale         image d'une figure par symétrie centrale (les boss) .. N4 N8 N12 N16
#   parallelogramme      côtés, angles ; parallélogrammes particuliers ........ N10 N15
# GRANDEURS ET MESURES
#   aire_surface         triangle, parallélogramme, trapèze ................... N10
#   grandeur_conversion  durées (h, min, s), longueurs, masses, contenances ... N7 N12 N13
#   volume_solide        pavé droit, prisme, unités (cm³, dm³, L) ............. N2 N7 N15
# DONNÉES
#   stat_statistique     diagramme, total, moyenne, mode ; fréquences ......... N9 N12 N14
#   proba_experience     issues, probabilité d'un événement (fraction) ........ N4 N14
# ALGORITHMIQUE
#   algo_programmation   lire un programme Scratch avec une variable ......... N3
#   algo_construire      modifier le paramètre d'une boucle ................... N13
# LAISSÉES DE CÔTÉ (pourquoi) : polygones_reguliers (hors programme français,
#   masquée) ; troncature/arrondi (masqués en France) ; constructions au compas
#   et au rapporteur, patrons (il faut les instruments, rien à corriger) ;
#   cylindre (π : trop dur pour un élève fragile en été).
#
# ⭐ Gabarit : `cahier_noel_ulis` (N : carte, case, police…), pages communes du
# CP (QR du corrigé, page du Coach), habillage du 6e (S6 : page_niveau, en-tête
# « Monde · Niveau », symétrie centrale en pixels, Scratch, sac de billes,
# roue). Aucun de ces fichiers n'est modifié : on règle leurs variables ici.
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_5e_vacances.py        → le cahier + le corrigé (PDF)
#   python manim/cahier_5e_vacances.py 7      → le niveau 7 seul (PNG, contrôle)
#   python manim/cahier_5e_vacances.py 7c     → le même, corrigé
# Sorties : public/cahier-vacances/5e/mon-cahier-de-vacances-5e.pdf
#           public/cahier-vacances/5e/corrige-5e.pdf

import math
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
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, MARGE, MARGO, MARGO2, NAVY, ORANGE, ROUGE, VERT, VERT_FONCE, W,
    carte, case, emoji, etoile, margo, medaille, numero_de_page, pied, police, texte_centre,
)

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "5e"
GRIS = (120, 130, 150)
VIOLET = (124, 58, 237)
NBSP = " "
ROUGE_CORR = N.ROUGE_CORR

# Une couleur par domaine du programme (la carte le montre d'un coup d'œil).
N.COULEUR_MATIERE.update({
    "nombres": (BLEU, (232, 241, 253)),
    "fractions": ((234, 88, 12), (255, 241, 226)),
    "algebre": ((190, 24, 93), (253, 236, 245)),
    "geometrie": ((124, 58, 237), (243, 237, 255)),
    "grandeurs": ((13, 148, 136), (224, 247, 244)),
    "donnees": ((22, 140, 74), (226, 250, 235)),
    "algo": ((217, 119, 6), (254, 243, 220)),
    "probleme": ((2, 132, 199), (224, 244, 254)),
    "symetrie": ((124, 58, 237), (243, 237, 255)),
})
S6.SCRATCH.update({"variables": (255, 140, 26), "apparence": (153, 102, 255)})


def corrige():
    """Le corrigé est-il en cours ? (N pour nos activités, S6 pour celles du 6e)."""
    return N.CORRIGE or S6.CORRIGE


# ── NOMBRES : écrire et calculer ──────────────────────────────────────────────
def fmt(v):
    """3.5 → « 3,5 » ; −8 → « −8 » (vrai signe moins) ; 2500 → « 2 500 »."""
    v = float(v)
    if abs(v - round(v)) < 1e-9:
        s = f"{int(round(v)):,}".replace(",", NBSP)
    else:
        s = f"{v:.4f}".rstrip("0").replace(".", ",")
    return s.replace("-", "−")


def nb(t):
    """« −1 250,5 » → −1250.5"""
    return float(str(t).replace(NBSP, "").replace(" ", "").replace(",", ".").replace("−", "-"))


def calcule(q):
    """« (−4) + 9 » → « 5 » ; « 3² » → « 9 » ; « 25 % de 80 » → « 20 » ; « 3/4 de 12 » → « 9 »."""
    s = q.replace(NBSP, "").replace("−", "-")
    m = re.match(r"^(\d+) % de ([\d,]+)$", s)
    if m:
        return fmt(int(m.group(1)) * nb(m.group(2)) / 100)
    m = re.match(r"^(\d+)/(\d+) de ([\d,]+)$", s)
    if m:
        return fmt(nb(m.group(3)) * int(m.group(1)) / int(m.group(2)))
    e = s.replace("×", "*").replace("÷", "/").replace(",", ".").replace("²", "**2").replace("³", "**3")
    return fmt(eval(e))  # noqa: S307 (nos propres données)


# ── L'EXPRESSION À TROUS : « (−3) + (+5) = ☐☐ » ───────────────────────────────
# « ☐ » = case carrée, « ☐☐ » = case large (« 2 500 », « −10 »), « a/b » =
# fraction en colonne (« ☐/8 » : le numérateur à trouver).
FRAC = re.compile(r"^(−?\d+|☐)/(\d+|☐)$")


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


def rappel(d, texte, y, x=MARGE + 90):
    """Le rappel gris en bas de carte ; il rapetisse s'il est trop long."""
    f = police("arialbd.ttf", 50)
    while d.textlength(texte, font=f) > W - MARGE - 60 - x:
        f = police("arialbd.ttf", f.size - 2)
    d.text((x, y), texte, font=f, fill=GRIS)


def couper(d, texte, f, largeur):
    """Coupe en lignes ; l'espace insécable ne coupe pas (« −35 m », « vues ? »)."""
    out, ligne = [], ""
    for mot in texte.split(" "):
        essai = (ligne + " " + mot).strip(" ")
        if d.textlength(essai, font=f) > largeur and ligne:
            out.append(ligne)
            ligne = mot
        else:
            ligne = essai
    return out + [ligne]


def insecables(texte):
    """« ? » « : » collés au mot ; « 35 m », « 15 % », « −35 » ne se coupent pas."""
    texte = re.sub(r" ([?!:;%])", lambda m: NBSP + m.group(1), texte)
    return re.sub(r"(\d) (?=(h|min|€|km|m|cm|g|kg|L|cL|vues|œufs)\b)", lambda m: m.group(1) + NBSP, texte)


# ── LES ACTIVITÉS ─────────────────────────────────────────────────────────────
def _hauteurs(a):
    cols = a.get("cols", 2)
    rangs = [a["items"][i:i + cols] for i in range(0, len(a["items"]), cols)]
    return [230 if any("/" in s for s, _ in r) else 175 for r in rangs]


def act_trous(img, d, y0, a):
    """Des expressions à compléter, en une ou deux colonnes."""
    haut, bas = carte(img, d, y0, y0 + a["h"], a.get("matiere", "nombres"), a["num"],
                      a.get("consigne", "Je calcule."), a.get("picto", "🧮"))
    cols = a.get("cols", 2)
    col = (W - 2 * MARGE) / cols
    bas_z = bas - (75 if a.get("rappel") else 0)
    hs = _hauteurs(a)
    k = (bas_z - haut) / sum(hs)
    taille = min(expr_ajustee(d, s, "ariblk.ttf", a.get("taille", 84), col - 140) for s, _ in a["items"])
    for i, (s, rep) in enumerate(a["items"]):
        r, c = divmod(i, cols)
        cy = haut + k * (sum(hs[:r]) + hs[r] / 2)
        expr(d, MARGE + 90 + c * col, cy, s, "ariblk.ttf", taille, rep=rep)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas - 62)


def act_probleme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "probleme", a["num"], a.get("consigne", "Je lis, je calcule, je réponds."),
                      a["picto"])
    ft = police("comicbd.ttf", 74)
    x0 = MARGE + 90
    morceaux = couper(d, a["texte"], ft, W - 2 * MARGE - 180)
    total = 98 * len(morceaux) + 50 + 140
    pas, vide = 98, 50
    if total > bas - haut - 30:  # carte basse : la case ne touche pas le bord
        pas, vide = 88, 20
        total = pas * len(morceaux) + vide + 140
    y = haut + max(0, (bas - haut - total) / 2)
    for l in morceaux:
        d.text((x0, y), l, font=ft, fill=NAVY)
        y += pas
    s, rep = a["reponse"]
    expr(d, x0, y + vide + 70, s, "ariblk.ttf", 80, rep=rep)


def act_droite(img, d, y0, a):
    """La droite des relatifs : des objets posés dessus, l'élève écrit leur nombre."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], a["consigne"], a.get("picto", "📏"))
    lo, hi, pas = a["de"], a["a"], a["pas"]
    x0, x1 = MARGE + 140, W - MARGE - 170
    cy = haut + (bas - haut) * 0.45
    X = lambda v: x0 + (v - lo) / (hi - lo) * (x1 - x0)  # noqa: E731
    d.line([(x0 - 40, cy), (x1 + 70, cy)], fill=NAVY, width=9)
    d.polygon([(x1 + 100, cy), (x1 + 60, cy - 24), (x1 + 60, cy + 24)], fill=NAVY)
    cibles = {round(v, 6): e for v, e in a["cibles"]}
    for v in cibles:
        assert v not in a["etiquettes"], "une cible sur une étiquette"
        assert all(abs(v - e) * (x1 - x0) / (hi - lo) > 170 for e in a["etiquettes"]), f"cible {v} trop près"
    fl = police("arialbd.ttf", 64)
    for i in range(round((hi - lo) / pas) + 1):
        v = round(lo + i * pas, 6)
        grand = v in a["etiquettes"] or v in cibles
        hh = 46 if grand else 28
        d.line([(X(v), cy - hh), (X(v), cy + hh)], fill=NAVY, width=8 if grand else 6)
        if v in a["etiquettes"]:
            d.text((X(v), cy + 75), fmt(v), font=fl, fill=NAVY, anchor="mt")
        if v in cibles:
            emoji(img, cibles[v], X(v), cy - 130, 130)
            d.polygon([(X(v), cy - 52), (X(v) - 16, cy - 76), (X(v) + 16, cy - 76)], fill=ROUGE)
            case(d, X(v) - 115, cy + 70, 230, 140, couleur=ROUGE)
            if corrige():
                S6.ecrit_rouge(d, X(v), cy + 140, fmt(v), 230, 140)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas - 62)


def act_pave(img, d, y0, a):
    """Des pavés droits en perspective, arêtes cachées en pointillés : V = ☐☐ cm³."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "grandeurs", a["num"], a["consigne"], a.get("picto", "🧊"))
    paves = a["paves"]
    pw = (W - 2 * MARGE) / len(paves)
    zone_bas = bas - 230
    fc = police("ariblk.ttf", 58)
    C30 = S6.C30
    couleurs = [((254, 215, 170), (251, 191, 120), (253, 230, 200)), ((187, 222, 251), (144, 196, 240), (214, 234, 252))]
    for i, (lx, ly, lz, emo) in enumerate(paves):
        cx = MARGE + pw * (i + 0.5)
        larg, hautr = (lx + ly) * C30, (lx + ly) * 0.5 + lz
        u = min((pw - 330) / larg, (zone_bas - haut - 60) / hautr)
        P = lambda x, y, z: S6._iso(0, 0, u, x * lx, y * ly, z * lz)  # noqa: E731
        xs = [P(x, y, z)[0] for x in (0, 1) for y in (0, 1) for z in (0, 1)]
        ys = [P(x, y, z)[1] for x in (0, 1) for y in (0, 1) for z in (0, 1)]
        ox = cx - (min(xs) + max(xs)) / 2
        oy = haut + 30 + (zone_bas - haut - 60 - (max(ys) - min(ys))) / 2 - min(ys)
        Q = lambda x, y, z: (ox + P(x, y, z)[0], oy + P(x, y, z)[1])  # noqa: E731
        dessus, droite, devant = couleurs[i % 2]
        d.polygon([Q(0, 0, 1), Q(1, 0, 1), Q(1, 1, 1), Q(0, 1, 1)], fill=dessus)
        d.polygon([Q(1, 0, 0), Q(1, 1, 0), Q(1, 1, 1), Q(1, 0, 1)], fill=droite)
        d.polygon([Q(0, 1, 0), Q(1, 1, 0), Q(1, 1, 1), Q(0, 1, 1)], fill=devant)
        for p, q in ((Q(0, 0, 0), Q(1, 0, 0)), (Q(0, 0, 0), Q(0, 1, 0)), (Q(0, 0, 0), Q(0, 0, 1))):
            N.pointilles(d, [p, q], GRIS, 6, tiret=22, trou=16)
        for p, q in S6._aretes_pave(1, 1, 1):
            d.line([Q(*p), Q(*q)], fill=NAVY, width=8)
        # Les cotes : longueur (arête avant-gauche), largeur (avant-droite), hauteur (à droite).
        m = Q(0.5, 1, 0)
        d.text((m[0] - 40, m[1] + 40), f"{fmt(lx)} cm", font=fc, fill=ORANGE, anchor="rt")
        m = Q(1, 0.5, 0)
        d.text((m[0] + 40, m[1] + 40), f"{fmt(ly)} cm", font=fc, fill=ORANGE, anchor="lt")
        m = Q(1, 0, 0.5)
        d.text((m[0] + 30, m[1]), f"{fmt(lz)} cm", font=fc, fill=ORANGE, anchor="lm")
        emoji(img, emo, cx - pw * 0.36, haut + 70, 110)
        s = "V = ☐☐ cm³"
        t = expr_ajustee(d, s, "ariblk.ttf", 76, pw - 120)
        w = expr(d, 0, 0, s, "ariblk.ttf", t, dessiner=False)
        expr(d, cx - w / 2, bas - 140, s, "ariblk.ttf", t, rep=[fmt(lx * ly * lz)])
    if a.get("rappel"):
        rappel(d, a["rappel"], bas - 62)


def act_diagramme(img, d, y0, a):
    """Un diagramme en bâtons à gauche, les questions à droite."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "donnees", a["num"], a["consigne"], a.get("picto", "📊"))
    barres = a["barres"]
    vmax = math.ceil(max(v for _, v in barres) / a["pas"]) * a["pas"]
    ax0, ax1 = MARGE + 190, MARGE + 1000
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
        if v:
            d.rectangle([bx - pas * 0.3, Y(v), bx + pas * 0.3, ay1], fill=palette[i % 6], outline=NAVY, width=4)
        d.text((bx, ay1 + 16), nom, font=police("arialbd.ttf", 46), fill=NAVY, anchor="mt")
    xq = MARGE + 1100
    ys = N.lignes(haut + 10, bas - 10, len(a["questions"]))
    t = min(expr_ajustee(d, s, "comicbd.ttf", 64, W - MARGE - 50 - xq) for s, _ in a["questions"])
    for (s, rep), cy in zip(a["questions"], ys):
        expr(d, xq, cy, s, "comicbd.ttf", t, rep=rep)


def act_tableau(img, d, y0, a):
    """Un tableau de proportionnalité ; les cases vides se calculent avec k."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"],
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
        morceaux = couper(d, a["titres"][r], fl, lab - 40)
        for j, l in enumerate(morceaux):
            d.text((x0 + 25, y + rh / 2 + (j - (len(morceaux) - 1) / 2) * 62), l, font=fl, fill=NAVY, anchor="lm")
        for i in range(n):
            x = x0 + lab + i * cw
            d.rectangle([x, y, x + cw, y + rh], fill=BLANC, outline=NAVY, width=5)
            v = lignes_[r][i]
            if v is None:
                assert lignes_[1 - r][i] is not None, "deux cases vides dans une colonne"
                v_calc = lignes_[0][i] * k if r == 1 else lignes_[1][i] / k
                case(d, x + 22, y + 18, cw - 44, rh - 36, couleur=ORANGE)
                if corrige():
                    S6.ecrit_rouge(d, x + cw / 2, y + rh / 2, fmt(v_calc), cw - 44, rh - 36)
            else:
                assert r == 0 or lignes_[0][i] is None or abs(lignes_[0][i] * k - v) < 1e-9, "pas proportionnel"
                d.text((x + cw / 2, y + rh / 2), fmt(v), font=fv, fill=NAVY, anchor="mm")
    rappel(d, a.get("rappel", "Astuce : je cherche par combien on multiplie, ou je passe par 1."), bas - 62)


def _joue(prog, env):
    """Exécute nos blocs Scratch (variables et boucles) : la réponse est calculée."""
    for b in prog:
        if b[0] == "repeter":
            for _ in range(int(b[1])):
                _joue(b[2], env)
        elif b[0] == "variables" and b[1][0] == "mettre":
            env[b[1][1]] = nb(b[1][3][0])
        elif b[0] == "variables" and b[1][0] == "ajouter":
            env[b[1][3]] += nb(b[1][1][0])
    return env


def act_programme(img, d, y0, a):
    """Le programme Scratch à gauche ; à droite, la question (que vaut la variable ?)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "algo", a["num"], a["consigne"], "🐱")
    S6._programme(d, MARGE + 70, haut + 60, a["prog"])
    xq = MARGE + 1250
    fa = police("comicbd.ttf", 66)
    y = haut + 40
    for l in couper(d, a["texte"], fa, W - MARGE - 60 - xq):
        d.text((xq, y), l, font=fa, fill=NAVY)
        y += 86
    s, rep = a["question"]
    t = expr_ajustee(d, s, "ariblk.ttf", 80, W - MARGE - 60 - xq)
    expr(d, xq, max(y + 110, (haut + bas) / 2 + 60), s, "ariblk.ttf", t, rep=rep)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas - 62, x=xq)


def _arc(d, v, phi1, phi2, r, couleur=ORANGE, ep=8):
    """Un arc d'angle au sommet v, entre deux directions VISUELLES (degrés, sens direct)."""
    d.arc([v[0] - r, v[1] - r, v[0] + r, v[1] + r], -phi2, -phi1, fill=couleur, width=ep)


def _etiquette(d, v, phi1, phi2, r, t, couleur=NAVY, taille=56):
    m = math.radians((phi1 + phi2) / 2)
    d.text((v[0] + r * math.cos(m), v[1] - r * math.sin(m)), t, font=police("ariblk.ttf", taille), fill=couleur,
           anchor="mm")


def act_angles(img, d, y0, a):
    """Trois dessins : angles supplémentaires, complémentaires, opposés par le sommet."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"], a.get("consigne", "Je trouve l'angle « ? »."),
                      a.get("picto", "🛹"))
    n = len(a["items"])
    pw = (W - 2 * MARGE) / n
    zone = bas - haut - 300
    noms = {"supp": "supplémentaires", "comp": "complémentaires", "oppo": "opposés par le sommet"}
    for i, (genre, g) in enumerate(a["items"]):
        cx = MARGE + pw * (i + 0.5)
        L = min(pw * 0.42, zone * 0.62)
        if genre == "supp":
            v = (cx, haut + 30 + zone * 0.72)
            d.line([(v[0] - L, v[1]), (v[0] + L, v[1])], fill=NAVY, width=10)
            t = math.radians(g)
            d.line([v, (v[0] + L * math.cos(t), v[1] - L * math.sin(t))], fill=NAVY, width=10)
            _arc(d, v, 0, g, 110)
            _arc(d, v, g, 180, 150, couleur=ROUGE)
            _etiquette(d, v, 0, g, 200, f"{g}°")
            _etiquette(d, v, g, 180, 230, "?", ROUGE, 70)
            rep = 180 - g
        elif genre == "comp":
            v = (cx - L * 0.45, haut + 30 + zone * 0.85)
            d.line([v, (v[0] + L * 1.1, v[1])], fill=NAVY, width=10)
            d.line([v, (v[0], v[1] - L * 1.1)], fill=NAVY, width=10)
            q = 46
            d.line([(v[0] + q, v[1]), (v[0] + q, v[1] - q), (v[0], v[1] - q)], fill=NAVY, width=6)
            t = math.radians(g)
            d.line([v, (v[0] + L * 1.1 * math.cos(t), v[1] - L * 1.1 * math.sin(t))], fill=NAVY, width=10)
            _arc(d, v, 0, g, 150)
            _arc(d, v, g, 90, 200, couleur=ROUGE)
            _etiquette(d, v, 0, g, 250, f"{g}°", taille=52)
            _etiquette(d, v, g, 90, 280, "?", ROUGE, 70)
            rep = 90 - g
        else:
            v = (cx, haut + 30 + zone * 0.5)
            for phi in (0, g):
                t = math.radians(phi)
                d.line([(v[0] - L * math.cos(t), v[1] + L * math.sin(t)), (v[0] + L * math.cos(t), v[1] - L * math.sin(t))],
                       fill=NAVY, width=10)
            _arc(d, v, 0, g, 110)
            _arc(d, v, 180, 180 + g, 110, couleur=ROUGE)
            _etiquette(d, v, 0, g, 185, f"{g}°", taille=52)
            _etiquette(d, v, 180, 180 + g, 185, "?", ROUGE, 70)
            rep = g
        d.ellipse([v[0] - 12, v[1] - 12, v[0] + 12, v[1] + 12], fill=NAVY)
        fn = police("arialbd.ttf", 46)
        texte_centre(d, noms[genre], cx, bas - 270, fn, GRIS)
        s = "? = ☐☐ °"
        w = expr(d, 0, 0, s, "ariblk.ttf", 76, dessiner=False)
        expr(d, cx - w / 2, bas - 150, s, "ariblk.ttf", 76, rep=[fmt(rep)])
    rappel(d, "Supplémentaires : la somme fait 180° ; complémentaires : 90° ; opposés par le sommet : égaux.",
           bas - 62)


def act_triangles(img, d, y0, a):
    """Des triangles dont on connaît deux angles : je trouve le troisième."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"], "Je trouve le 3e angle du triangle.", "🔺")
    n = len(a["items"])
    pw = (W - 2 * MARGE) / n
    zone = bas - haut - 230
    for i, (A, B) in enumerate(a["items"]):
        C = 180 - A - B
        assert C > 0
        # Base de longueur 1 ; le sommet par les deux angles (loi des sinus).
        tA, tB = math.radians(A), math.radians(B)
        ac = math.sin(tB) / math.sin(math.radians(C))
        apex = (ac * math.cos(tA), ac * math.sin(tA))
        xs, ys = [0, 1, apex[0]], [0, 0, apex[1]]
        s_ = min((pw - 160) / (max(xs) - min(xs)), (zone - 60) / max(ys))
        cx = MARGE + pw * (i + 0.5)
        ox = cx - (min(xs) + max(xs)) / 2 * s_
        oy = haut + 30 + (zone - 60 + max(ys) * s_) / 2
        P = [(ox + x * s_, oy - y * s_) for x, y in zip(xs, ys)]
        d.polygon(P, fill=(243, 237, 255))
        d.line(P + [P[0]], fill=NAVY, width=9, joint="curve")
        hpx = max(ys) * s_
        r = min(95, s_ * 0.22, hpx * 0.4)
        # A : entre la base (0°) et le côté vers le sommet (A°) ; B : entre 180 − B et 180.
        _arc(d, P[0], 0, A, r)
        _etiquette(d, P[0], 0, A, r + 75, f"{A}°", taille=50)
        _arc(d, P[1], 180 - B, 180, r)
        _etiquette(d, P[1], 180 - B, 180, r + 75, f"{B}°", taille=50)
        phi1 = math.degrees(math.atan2(-(P[0][1] - P[2][1]), P[0][0] - P[2][0])) % 360
        phi2 = math.degrees(math.atan2(-(P[1][1] - P[2][1]), P[1][0] - P[2][0])) % 360
        lo_, hi_ = sorted((phi1, phi2))
        _arc(d, P[2], lo_, hi_, r, couleur=ROUGE)
        _etiquette(d, P[2], lo_, hi_, min(r + 70, hpx * 0.6), "?", ROUGE, 64)
        s = "? = ☐☐ °"
        w = expr(d, 0, 0, s, "ariblk.ttf", 72, dessiner=False)
        expr(d, cx - w / 2, bas - 140, s, "ariblk.ttf", 72, rep=[fmt(C)])
    rappel(d, "La somme des 3 angles d'un triangle fait toujours 180°.", bas - 62)


def act_aires(img, d, y0, a):
    """Triangle, parallélogramme, trapèze : les mesures sont écrites, je calcule l'aire."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "grandeurs", a["num"], a["consigne"], a.get("picto", "📐"))
    n = len(a["figures"])
    pw = (W - 2 * MARGE) / n
    u = a.get("unite", "cm")
    zone = bas - haut - 360  # le nom en haut (60), la cote du bas (70), « A = ☐☐ » et le rappel (230)
    fc = police("ariblk.ttf", 52)
    for i, fig in enumerate(a["figures"]):
        genre = fig[0]
        cx = MARGE + pw * (i + 0.5)
        if genre == "triangle":
            b, h = fig[1], fig[2]
            pts, base, top = [(0, 0), (b, 0), (b * 0.3, h)], b, None
            aire, pied_h = b * h / 2, (b * 0.3, 0)
        elif genre == "parallelogramme":
            b, h = fig[1], fig[2]
            dec = h * 0.55
            pts, base, top = [(0, 0), (b, 0), (b + dec, h), (dec, h)], b, None
            aire, pied_h = b * h, (dec, 0)
        else:
            B, b, h = fig[1], fig[2], fig[3]
            dec = (B - b) / 2
            pts, base, top = [(0, 0), (B, 0), (dec + b, h), (dec, h)], B, b
            aire, pied_h = (B + b) * h / 2, (dec, 0)
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        k = min((pw - 200) / (max(xs) - min(xs)), (zone - 40) / max(ys))
        ox = cx - (min(xs) + max(xs)) / 2 * k
        oy = haut + 60 + (zone + max(ys) * k) / 2
        P = [(ox + x * k, oy - y * k) for x, y in pts]
        d.polygon(P, fill=(204, 251, 241))
        d.line(P + [P[0]], fill=NAVY, width=8, joint="curve")
        # La hauteur en pointillés, avec son angle droit.
        hp = (ox + pied_h[0] * k, oy)
        sommet = (hp[0], oy - (fig[2] if genre != "trapeze" else fig[3]) * k)
        N.pointilles(d, [sommet, hp], ROUGE, 6, tiret=20, trou=14)
        q = 30
        d.line([(hp[0] + q, hp[1]), (hp[0] + q, hp[1] - q), (hp[0], hp[1] - q)], fill=ROUGE, width=5)
        hval = fig[2] if genre != "trapeze" else fig[3]
        d.text((hp[0] + 18, hp[1] - 0.32 * (hp[1] - sommet[1])), f"{fmt(hval)} {u}", font=fc, fill=ROUGE, anchor="lm")
        d.text((ox + base * k / 2, oy + 16), f"{fmt(base)} {u}", font=fc, fill=ORANGE, anchor="mt")
        if top is not None:
            d.text(((P[2][0] + P[3][0]) / 2, P[2][1] - 14), f"{fmt(top)} {u}", font=fc, fill=ORANGE, anchor="mb")
        texte_centre(d, {"triangle": "triangle", "parallelogramme": "parallélogramme", "trapeze": "trapèze"}[genre],
                     cx, haut + 5, police("arialbd.ttf", 46), GRIS)
        s = f"A = ☐☐ {u}²"
        t = expr_ajustee(d, s, "ariblk.ttf", 72, pw - 60)
        w = expr(d, 0, 0, s, "ariblk.ttf", t, dessiner=False)
        expr(d, cx - w / 2, bas - 160, s, "ariblk.ttf", t, rep=[fmt(aire)])
    rappel(d, a.get("rappel", "Triangle : b × h ÷ 2 ; parallélogramme : b × h ; trapèze : (B + b) × h ÷ 2."), bas - 62)


def act_parallelo(img, d, y0, a):
    """ABCD parallélogramme : AB, AD et l'angle A connus ; je complète le reste."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"], "ABCD est un parallélogramme : je complète.",
                      a.get("picto", "🔷"))
    ab, ad, ang = a["ab"], a["ad"], a["angle"]
    t = math.radians(ang)
    pts = [(0, 0), (ab, 0), (ab + ad * math.cos(t), ad * math.sin(t)), (ad * math.cos(t), ad * math.sin(t))]
    zw, zh = 1050, bas - haut - 240
    k = min((zw - 160) / (ab + ad * math.cos(t)), zh / (ad * math.sin(t)))
    ox = MARGE + 80 + (zw - (ab + ad * math.cos(t)) * k) / 2
    oy = haut + 70 + (zh + ad * math.sin(t) * k) / 2
    P = [(ox + x * k, oy - y * k) for x, y in pts]
    d.polygon(P, fill=(243, 237, 255))
    d.line(P + [P[0]], fill=NAVY, width=9, joint="curve")
    fl = police("ariblk.ttf", 64)
    for p, nom, dx, dy in zip(P, "ABCD", (-40, 40, 40, -40), (40, 40, -40, -40)):
        d.text((p[0] + dx, p[1] + dy), nom, font=fl, fill=NAVY, anchor="mm")
    fc = police("ariblk.ttf", 54)
    d.text(((P[0][0] + P[1][0]) / 2, P[0][1] + 20), f"{fmt(ab)} cm", font=fc, fill=ORANGE, anchor="mt")
    d.text(((P[0][0] + P[3][0]) / 2 - 30, (P[0][1] + P[3][1]) / 2), f"{fmt(ad)} cm", font=fc, fill=ORANGE, anchor="rm")
    _arc(d, P[0], 0, ang, 80)
    _etiquette(d, P[0], 0, ang, 140, f"{ang}°", ORANGE, 48)
    xq = MARGE + 1200
    items = [("CD = ☐☐ cm", [fmt(ab)]), ("BC = ☐☐ cm", [fmt(ad)]),
             ("angle C = ☐☐ °", [fmt(ang)]), ("angle B = ☐☐ °", [fmt(180 - ang)])]
    ys = N.lignes(haut, bas - 80, len(items))
    tq = min(expr_ajustee(d, s, "ariblk.ttf", 66, W - MARGE - 60 - xq) for s, _ in items)
    for (s, rep), cy in zip(items, ys):
        expr(d, xq, cy, s, "ariblk.ttf", tq, rep=rep)
    rappel(d, "Côtés opposés de même longueur ; angles opposés égaux ; deux angles voisins : 180°.", bas - 62)


FIGURES = {  # sommets (repère du dessin, y vers le haut), angles droits, côtés codés égaux
    "carré": ([(-0.7, -0.7), (0.7, -0.7), (0.7, 0.7), (-0.7, 0.7)], [0, 1, 2, 3], [0, 1, 2, 3]),
    "rectangle": ([(-0.95, -0.5), (0.95, -0.5), (0.95, 0.5), (-0.95, 0.5)], [0, 1, 2, 3], []),
    "losange": ([(0, -0.95), (0.6, 0), (0, 0.95), (-0.6, 0)], [], [0, 1, 2, 3]),
    "parallélogramme": ([(-0.95, -0.5), (0.45, -0.5), (0.95, 0.5), (-0.45, 0.5)], [], []),
}


def act_figure_nom(img, d, y0, a):
    """Une figure codée (angles droits, côtés égaux), trois noms : j'entoure le bon."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"], a["consigne"], a.get("picto", "🔷"))
    n = len(a["figures"])
    pw = (W - 2 * MARGE) / n
    for i, (nom, options) in enumerate(a["figures"]):
        assert nom in options
        pts0, droits, egaux = FIGURES[nom]
        cx = MARGE + pw * (i + 0.5)
        zone = bas - haut - 3 * 66 - 30
        s_ = min(pw * 0.40, zone / 2 * 0.92)
        cy = haut + 10 + zone / 2
        P = [(cx + x * s_, cy - y * s_) for x, y in pts0]
        d.polygon(P, fill=(243, 237, 255))
        d.line(P + [P[0]], fill=NAVY, width=8, joint="curve")
        m = len(P)
        for k in droits:
            v, u1, u2 = P[k], P[(k + 1) % m], P[k - 1]
            e1 = ((u1[0] - v[0]) / math.dist(v, u1), (u1[1] - v[1]) / math.dist(v, u1))
            e2 = ((u2[0] - v[0]) / math.dist(v, u2), (u2[1] - v[1]) / math.dist(v, u2))
            q = 34
            d.line([(v[0] + q * e1[0], v[1] + q * e1[1]), (v[0] + q * (e1[0] + e2[0]), v[1] + q * (e1[1] + e2[1])),
                    (v[0] + q * e2[0], v[1] + q * e2[1])], fill=ORANGE, width=6)
        # Le parallélogramme : un trait sur deux côtés opposés, deux traits sur les autres.
        codes = [(k, 1) for k in egaux] or ([(0, 1), (2, 1), (1, 2), (3, 2)] if nom == "parallélogramme" else [])
        for k, nt in codes:
            p1, p2 = P[k], P[(k + 1) % m]
            mx, my = (p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2
            l_ = math.dist(p1, p2)
            nx, ny = -(p2[1] - p1[1]) / l_, (p2[0] - p1[0]) / l_
            tx, ty = (p2[0] - p1[0]) / l_, (p2[1] - p1[1]) / l_
            for e in ((0,) if nt == 1 else (-10, 10)):
                d.line([(mx + e * tx - 24 * nx, my + e * ty - 24 * ny), (mx + e * tx + 24 * nx, my + e * ty + 24 * ny)],
                       fill=ORANGE, width=8)
        f = police("arialbd.ttf", 52)
        while max(d.textlength(o, font=f) for o in options) > pw - 70:
            f = police("arialbd.ttf", f.size - 3)
        for j, o in enumerate(options):
            yo = bas - 3 * 66 + j * 66 + 22
            d.text((cx, yo), o, font=f, fill=VERT_FONCE, anchor="mm")
            if corrige() and o == nom:
                lw = d.textlength(o, font=f) / 2 + 22
                N.entoure_rouge(d, cx - lw, yo - 38, cx + lw, yo + 38, ep=7)


def act_entoure_nombres(img, d, y0, a):
    """Des rangées de nombres : j'entoure ceux qui vont (divisibles par 3…)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], a["consigne"], a.get("picto", "🔍"))
    fc = police("ariblk.ttf", 96)
    bas_z = bas - (75 if a.get("rappel") else 0)
    for rang, cy in zip(a["rangees"], N.lignes(haut, bas_z, len(a["rangees"]))):
        pas = (W - 2 * MARGE - 160) / len(rang)
        for i, n in enumerate(rang):
            cx = MARGE + 80 + pas * (i + 0.5)
            d.text((cx, cy), n, font=fc, fill=NAVY, anchor="mm")
            if corrige() and n in a["bons"]:
                lw = d.textlength(n, font=fc) / 2 + 40
                N.entoure_rouge(d, cx - lw, cy - 80, cx + lw, cy + 80, ep=9)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas - 62)


def act_oui_non(img, d, y0, a):
    """Une affirmation par ligne : j'entoure oui ou non."""
    haut, bas = carte(img, d, y0, y0 + a["h"], a.get("matiere", "geometrie"), a["num"], a["consigne"],
                      a.get("picto", "✅"))
    bas_z = bas - (75 if a.get("rappel") else 0)
    f = police("comicbd.ttf", 74)
    fo = police("ariblk.ttf", 66)
    for (t, bon), cy in zip(a["items"], N.lignes(haut, bas_z, len(a["items"]))):
        d.text((MARGE + 90, cy), t, font=f, fill=NAVY, anchor="lm")
        xo = W - MARGE - 560
        for mot, val in (("oui", True), ("non", False)):
            lw = d.textlength(mot, font=fo) + 70
            d.rounded_rectangle([xo, cy - 55, xo + lw, cy + 55], radius=45, fill=BLANC, outline=VIOLET, width=5)
            d.text((xo + lw / 2, cy), mot, font=fo, fill=VIOLET, anchor="mm")
            if corrige() and val == bon:
                N.entoure_rouge(d, xo - 20, cy - 78, xo + lw + 20, cy + 78, ep=9)
            xo += lw + 70
    if a.get("rappel"):
        rappel(d, a["rappel"], bas - 62)


def act_proba(img, d, y0, a):
    """Le dessin (sac de billes, roue) à gauche ; à droite les probabilités en fraction."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "donnees", a["num"], a["consigne"], "🎲")
    gx, gy = MARGE + 340, (haut + bas) / 2 - 20
    if a["dessin"] == "sac":
        S6.sac(d, gx, gy, a["billes"])
    else:
        S6.loterie(d, gx, gy, min(250, (bas - haut) / 2 - 40), a["secteurs"])
    xq = MARGE + 760
    bas_z = bas - (75 if a.get("rappel") else 0)
    ys = N.lignes(haut, bas_z, len(a["questions"]))
    t = min(expr_ajustee(d, s, "ariblk.ttf", 72, W - MARGE - 60 - xq) for s, _ in a["questions"])
    for (s, rep), cy in zip(a["questions"], ys):
        expr(d, xq, cy, s, "ariblk.ttf", t, rep=rep)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas - 62, x=xq - 40)


def act_code(img, d, y0, a):
    """Le code secret : chaque calcul donne un nombre, la clé donne sa lettre."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"],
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


N.ACTIVITES.update({
    "trous5": (act_trous, lambda a: 200 + sum(_hauteurs(a)) + (80 if a.get("rappel") else 0)),
    "probleme5": (act_probleme, lambda a: 480 + 98 * math.ceil(len(a["texte"]) / 46)),
    "droite5": (act_droite, lambda a: 600 + (80 if a.get("rappel") else 0)),
    "pave5": (act_pave, lambda a: 860 + (80 if a.get("rappel") else 0)),
    "diagramme5": (act_diagramme, lambda a: 860),
    "tableau5": (act_tableau, lambda a: 640),
    "programme5": (act_programme, lambda a: 300 + max(S6._hauteur_prog(a["prog"]) + 60, 480)),
    "angles5": (act_angles, lambda a: 900),
    "triangles5": (act_triangles, lambda a: 820),
    "aires5": (act_aires, lambda a: 980),
    "parallelo5": (act_parallelo, lambda a: 800),
    "figure_nom5": (act_figure_nom, lambda a: 820),
    "entoure5": (act_entoure_nombres, lambda a: 200 + 190 * len(a["rangees"]) + (80 if a.get("rappel") else 0)),
    "oui_non5": (act_oui_non, lambda a: 210 + 165 * len(a["items"]) + (80 if a.get("rappel") else 0)),
    "proba5": (act_proba, lambda a: 200 + 250 * len(a["questions"]) + (80 if a.get("rappel") else 0)),
    "code5": (act_code, lambda a: 880),
})


# ── LES CONSTRUCTEURS (les réponses sont calculées ICI, depuis les données) ────
def trous(*items, **kw): return {"type": "trous5", "items": list(items), **kw}


def calc(*ops, **kw):
    return trous(*[(f"{q} = ☐☐", [calcule(q)]) for q in ops], **kw)


def compare(g, dr):
    vg, vd = (Fraction(g) if "/" in g else nb(g)), (Fraction(dr) if "/" in dr else nb(dr))
    return f"{g} ☐ {dr}", ["<" if vg < vd else (">" if vg > vd else "=")]


def oppose(v):
    return f"L'opposé de {v} = ☐☐", [fmt(-nb(v))]


def simplifie(n, dn, den=None, num=None):
    """« 12/18 = ☐/3 » (den donné) ou « 8/24 = 1/☐ » (num donné) : la case manquante, calculée."""
    f = Fraction(n, dn)
    if den is not None:
        assert (f * den).denominator == 1
        return f"{n}/{dn} = ☐/{den}", [str(f * den)]
    assert (num / f).denominator == 1
    return f"{n}/{dn} = {num}/☐", [str(num / f)]


def op_frac(g, signe, dr, den=None):
    """« 1/2 + 1/4 = ☐/4 » ; den=None → « ☐/☐ » (le résultat irréductible)."""
    a_, b_ = Fraction(g), Fraction(dr)
    r = {"+": a_ + b_, "−": a_ - b_, "×": a_ * b_}[signe]
    if den is None:
        return f"{g} {signe} {dr} = ☐/☐", [str(r.numerator), str(r.denominator)]
    assert (r * den).denominator == 1
    return f"{g} {signe} {dr} = ☐/{den}", [str(r * den)]


def _remplace(e, var, val):
    """« 3n + 2 », n = 4 → « 3*(4)+2 » (le nombre collé à la lettre = un produit)."""
    s = e.replace(" ", "").replace("−", "-").replace("²", "**2")
    s = re.sub(rf"(\d){var}", rf"\1*{var}", s)
    return s.replace(var, f"({val})")


def substitue(e, var, val):
    return f"Si {var} = {fmt(val)} : {e} = ☐☐", [fmt(eval(_remplace(e, var, val)))]  # noqa: S307


def reduit(e, var):
    """« 3x + 5x = ☐ x » : le coefficient, c'est la valeur pour x = 1."""
    return f"{e} = ☐ {var}", [fmt(eval(_remplace(e, var, 1)))]  # noqa: S307


def developpe(k, var, signe, c, cases=1):
    """« 3(x + 4) = 3x + ☐☐ » ; cases=2 : « 5(a + 2) = ☐ a + ☐☐ »."""
    s = f"{k}({var} {signe} {c})"
    if cases == 1:
        return f"{s} = {k}{var} {signe} ☐☐", [fmt(k * c)]
    return f"{s} = ☐ {var} {signe} ☐☐", [fmt(k), fmt(k * c)]


UNITES = {"km": 1000, "m": 1, "cm": 0.01, "mm": 0.001, "kg": 1000, "g": 1,
          "L": 1, "dL": 0.1, "cL": 0.01, "mL": 0.001, "dm³": 1, "cm³": 0.001}


def conv(qte, unite, nom=""):
    v, u = qte.rsplit(" ", 1)
    return f"{nom + ' : ' if nom else ''}{qte} = ☐☐ {unite}", [fmt(nb(v) * UNITES[u] / UNITES[unite])]


def min_en_h(m):
    return f"{m} min = ☐ h ☐ min", [str(m // 60), str(m % 60)]


def h_en_min(h, m=0):
    t = f"{fmt(h)} h" + (f" {m} min" if m else "")
    return f"{t} = ☐☐ min", [fmt(60 * h + m)]


def encadre(a_, b_):
    q = a_ / b_
    return f"☐ < {a_} ÷ {b_} < ☐", [fmt(math.floor(q)), fmt(math.floor(q) + 1)]


def droite(de, a, pas, etiquettes, *cibles, consigne, **kw):
    return {"type": "droite5", "de": de, "a": a, "pas": pas, "etiquettes": list(etiquettes),
            "cibles": list(cibles), "consigne": consigne, **kw}


def paves(consigne, *p, **kw): return {"type": "pave5", "consigne": consigne, "paves": list(p), **kw}


def diagramme(consigne, unite, pas, barres, *questions, **kw):
    """questions : (texte avec ☐☐, fonction des valeurs → réponse)."""
    v = [x for _, x in barres]
    return {"type": "diagramme5", "consigne": consigne, "unite": unite, "pas": pas, "barres": barres,
            "questions": [(s, [fmt(f(v))]) for s, f in questions], **kw}


def tableau_prop(titres, k, haut, bas, **kw):
    return {"type": "tableau5", "titres": titres, "k": k, "haut": haut, "bas": bas, **kw}


def pb(picto, texte, reponse, reps):
    return {"type": "probleme5", "picto": picto, "texte": insecables(texte), "reponse": (reponse, reps)}


def pb1(picto, texte, unite, valeur):
    """Un problème à une réponse ; la valeur est une EXPRESSION Python calculée ici."""
    return pb(picto, texte, f"Réponse : ☐☐ {unite}", [fmt(valeur)])


def angles(*items, **kw): return {"type": "angles5", "items": list(items), **kw}
def triangles(*items): return {"type": "triangles5", "items": list(items)}
def aires(consigne, *figures, **kw): return {"type": "aires5", "consigne": consigne, "figures": list(figures), **kw}
def parallelo(ab, ad, angle, **kw): return {"type": "parallelo5", "ab": ab, "ad": ad, "angle": angle, **kw}
def figure_nom(consigne, *f, **kw): return {"type": "figure_nom5", "consigne": consigne, "figures": list(f), **kw}
def code(mot, cle, *calculs, **kw): return {"type": "code5", "mot": mot, "cle": cle, "calculs": list(calculs), **kw}


def entoure_nb(consigne, test, *rangees, **kw):
    rangees = [list(r) for r in rangees]
    return {"type": "entoure5", "consigne": consigne, "rangees": rangees,
            "bons": {n for r in rangees for n in r if test(nb(n))}, **kw}


def oui_non(consigne, *items, **kw): return {"type": "oui_non5", "consigne": consigne, "items": list(items), **kw}


def constructible(a_, b_, c_):
    """« 3 cm, 4 cm, 9 cm » → non : le plus grand côté < la somme des deux autres ?"""
    cotes = sorted((a_, b_, c_))
    assert cotes[2] != cotes[0] + cotes[1], "triangle aplati : à éviter (ambigu pour l'élève)"
    return f"{a_} cm, {b_} cm, {c_} cm", cotes[2] < cotes[0] + cotes[1]


def proba(dessin, consigne, *questions, **kw):
    return {"type": "proba5", "dessin": dessin, "consigne": consigne, "questions": list(questions), **kw}


def p_couleur(secteurs, couleur, nom=None):
    """« P(bleu) = ☐/☐ » : cas favorables / cas possibles (non simplifiée)."""
    tout = [c for c, k in secteurs for _ in range(k)] if isinstance(secteurs[0], tuple) else secteurs
    return f"P({nom or couleur}) = ☐/☐", [str(tout.count(couleur)), str(len(tout))]


# Les blocs Scratch (les mêmes que le 6e, plus les variables).
def MET(var, v): return ("variables", ["mettre", var, "à", (fmt(v),)])
def AJ(var, v): return ("variables", ["ajouter", (fmt(v),), "à", var])
def DIRE(var): return ("apparence", ["dire", var])
def REP(n, *blocs): return ("repeter", n, list(blocs))


def programme(consigne, texte, var, *prog, **kw):
    """La question : que vaut la variable à la fin ? (calculé en exécutant les blocs)."""
    fin = _joue(list(prog), {})[var]
    return {"type": "programme5", "consigne": consigne, "texte": texte, "prog": list(prog),
            "question": (f"{var} = ☐☐", [fmt(fin)]), **kw}


def programme_boucle(consigne, texte, var, depart, pas, but):
    """« répéter ? fois » : combien de tours pour arriver au but ? (calculé, vérifié)."""
    n = (but - depart) / pas
    assert n == int(n) and n > 0
    prog = [S6.DRAPEAU, MET(var, depart), REP("?", AJ(var, pas))]
    assert _joue([MET(var, depart), REP(int(n), AJ(var, pas))], {})[var] == but
    return {"type": "programme5", "consigne": consigne, "texte": texte, "prog": prog,
            "question": ("? = ☐☐ fois", [fmt(n)])}


# ── LES 16 NIVEAUX : 4 mondes de 4 niveaux, un boss au 4e ─────────────────────
# ⭐ 15/12, idées de Frédéric : « surf à La Réunion », « basket », « musique et jeux
# vidéo aussi », un monde par thème. ⛔ La règle des 4 % de La Réunion cède ici,
# pour le monde du surf SEULEMENT (Saint-Leu, la houle, les marées) ; les trois
# autres mondes gardent des contextes variés.
MONDES = {1: ("Le jeu vidéo", "🎮"), 2: ("Le surf à La Réunion", "🏄"), 3: ("Le basket", "🏀"),
          4: ("La musique", "🎧")}
NIV_PAR_MONDE = 4
S6.MONDES = MONDES


def en_tete(img, d, jour):
    """L'en-tête du 6e (S6.en_tete), avec 4 niveaux par monde au lieu de 5."""
    t = f"Monde {jour['sem']}  ·  Niveau {numero(jour)}"
    f = police("ariblk.ttf", 70)
    larg = d.textlength(t, font=f) + 110
    d.rounded_rectangle([MARGE, 130, MARGE + larg, 270], radius=70, fill=ORANGE)
    d.text((MARGE + 55, 150), t, font=f, fill=BLANC)
    emoji(img, MONDES[jour["sem"]][1], MARGE + larg + 90, 200, 120)
    wm = margo(img, W - MARGE - 330, 90, 470)
    N.bulle(d, MARGE, 330, W - MARGE - wm + 40, 510, f"Succès à débloquer : {jour['succes']} !", taille=76)
    return 600


S6.en_tete = en_tete  # S6.page_niveau appelle son en_tete : on lui passe le nôtre


def numero(jour):
    return (jour["sem"] - 1) * NIV_PAR_MONDE + jour["jour"]


def NIV(monde, niveau, succes, *acts):
    return {"sem": monde, "jour": niveau, "succes": succes, "activites": list(acts)}


def symetrie(*sprite, **kw):
    """Le boss : la symétrie centrale du 6e (S6), un sprite en pixels autour de O."""
    return {"type": "symetrie", "sprite": list(sprite), "exemple": kw.get("exemple"),
            **({"astuce": kw["astuce"]} if "astuce" in kw else {})}


def maree(h1, m1, h2, m2):
    t = (h2 * 60 + m2) - (h1 * 60 + m1)
    return (f"Marée basse {h1} h {m1:02d}, haute {h2} h {m2:02d} : durée ☐ h ☐ min", [str(t // 60), str(t % 60)])


BUTIN = [("rouge", 2), ("verte", 3), ("jaune", 1)]
POINTS = [("M1", 12), ("M2", 8), ("M3", 15), ("M4", 8), ("M5", 10), ("M6", 13)]
ROUE = ["bleu", "jaune", "bleu", "rouge", "vert", "bleu", "jaune", "rouge"]
TOP = [("rap", 8), ("pop", 6), ("électro", 4), ("rock", 2)]

JOURS = [
    # ══ Monde 1 : le jeu vidéo (la mine, les PV, les pièces, le butin) ══
    # relatif_nombre : lire et placer sur une droite (relatif_placer) · comparer (relatif_comparer)
    # · opposé (relatif_oppose)
    NIV(1, 1, "le mineur",
        droite(-10, 10, 1, [-10, -5, 0, 5, 10], (-7, "💎"), (-2, "⛏️"), (3, "🌳"), (8, "☁️"),
               consigne="La mine (0 = la surface) : j'écris l'altitude de chaque objet.", picto="⛏️",
               rappel="Sous la surface, les nombres sont négatifs : −4, c'est 4 blocs plus bas."),
        trous(compare("−5", "3"), compare("−7", "−2"), compare("0", "−4"), compare("−12", "−21"),
              consigne="J'écris < ou > entre les deux altitudes.", picto="🐊",
              rappel="Le plus bas est le plus petit : −9 < −4."),
        trous(oppose("8"), oppose("−3"), oppose("−15"), oppose("2,5"),
              consigne="L'opposé : le même nombre de l'autre côté de 0.", picto="🔁",
              rappel="6 et −6 sont opposés : même distance à 0.")),
    # puissance_simple : carré, cube, 10³ · volume_solide : volume du pavé droit
    # · relatif_operation : additionner des relatifs (les PV : dégâts et soins)
    NIV(1, 2, "le bâtisseur",
        calc("5²", "3³", "10³", "7²", "2³", "12²", consigne="Carrés et cubes.", picto="🧱",
             rappel="5² = 5 × 5 (et pas 5 × 2 !) ; 2³ = 2 × 2 × 2."),
        paves("Le coffre et la tour : je calcule le volume.", (4, 3, 2, "🧰"), (3, 3, 5, "🏰"),
              rappel="Volume du pavé = longueur × largeur × hauteur."),
        calc("(−3) + (+5)", "(−4) + (−6)", "(+7) + (−9)", "(−8) + (+8)",
             consigne="Les PV du héros : dégâts (−) et soins (+).", picto="❤️",
             rappel="(−4) + (+7) : je perds 4, je regagne 7 : en tout, + 3.")),
    # relatif_operation : soustraire des relatifs, problème (le solde de pièces)
    # · algo_programmation : lire un programme avec une variable (algo_prevoir_expression)
    NIV(1, 3, "l'aventurier",
        calc("(+3) − (+8)", "(−2) − (+5)", "(+4) − (−6)", "(−7) − (−7)",
             consigne="Je soustrais des relatifs.", picto="🦇",
             rappel="Soustraire, c'est ajouter l'opposé : (+4) − (−6) = (+4) + (+6)."),
        pb1("🪙", "Tu as 250 pièces. Tu achètes une épée à 180 pièces, puis un bouclier à 95 pièces "
                 "(le jeu te fait crédit). Quel est ton solde ?", "pièces", 250 - 180 - 95),
        programme("Le programme du jeu : je le lis.", "Le héros perd 3 d'énergie à chaque piège. "
                  "Que vaut l'énergie à la fin ?", "énergie",
                  S6.DRAPEAU, MET("énergie", 20), REP(5, AJ("énergie", -3)))),
    # sym_centrale : image d'une figure par symétrie centrale (le boss)
    # · proba_experience : issues et probabilité d'un événement (le butin)
    NIV(1, 4, "le boss n° 1 : le golem",
        symetrie("......", ".vvvv.", ".vrvr.", ".vvvv.", "..vv..", ".vvvv.", ".v..v.", "......", exemple=(2, 2)),
        proba("sac", "Le coffre à butin : je tire une gemme sans regarder.",
              p_couleur(BUTIN, "rouge"), p_couleur(BUTIN, "jaune"), p_couleur(BUTIN, "bleue"), billes=BUTIN,
              rappel="P = cas favorables / cas possibles.")),
    # ══ Monde 2 : le surf à La Réunion ══
    # litteral_calcul : substituer une valeur (et x² : puissance_simple_litteral)
    # · réduire (litteral_reduire) · développer k(a + b) (litteral_distributivite)
    NIV(2, 1, "le loueur de planches",
        trous(substitue("3n + 2", "n", 4), substitue("3n + 2", "n", 10), substitue("5x − 3", "x", 2),
              substitue("x² + 1", "x", 5), matiere="algebre", picto="🏄",
              consigne="Je remplace la lettre par le nombre.",
              rappel="À Saint-Leu, la planche se loue 3n + 2 euros pour n heures : 3n = 3 × n."),
        trous(reduit("3x + 5x", "x"), reduit("7a − 2a", "a"), reduit("x + x + x", "x"), reduit("4y + y", "y"),
              matiere="algebre", picto="🧮", consigne="Je réduis.", rappel="4x + 6x : 4 fois x plus 6 fois x = 10 fois x."),
        trous(developpe(3, "x", "+", 4), developpe(2, "y", "−", 6), developpe(5, "a", "+", 2, cases=2),
              developpe(4, "t", "+", 10, cases=2),
              matiere="algebre", picto="🔓", consigne="Je développe.", rappel="3(x + 4) = 3 × x + 3 × 4.")),
    # angle_mesure : complémentaires, supplémentaires, opposés par le sommet (angle_paires)
    # · triangle_figure : somme des angles d'un triangle
    NIV(2, 2, "le surfeur",
        angles(("supp", 125), ("comp", 35), ("oppo", 40), picto="🌊",
               consigne="La vague et la planche : je trouve l'angle « ? »."),
        triangles((70, 50), (90, 35), (50, 60)),
        trous(("Le supplémentaire de 70° = ☐☐ °", [fmt(180 - 70)]), ("Le complémentaire de 20° = ☐☐ °", [fmt(90 - 20)]),
              cols=1, matiere="geometrie", picto="🧠", consigne="De tête, sans dessin.")),
    # grandeur_conversion : durées (les marées, conversion_duree), longueurs, masses, volume de la planche
    # (volume_unite) · decimal_quotient : diviser par un décimal · nombre_approche : encadrer un quotient
    NIV(2, 3, "le maître des marées",
        trous(maree(6, 40, 12, 55), min_en_h(135), h_en_min(1.5), cols=1,
              matiere="grandeurs", picto="🌊", consigne="Les marées et les sessions de surf.",
              rappel="1 h = 60 min ; 2,5 h = 2 h 30 min."),
        trous(conv("2,1 m", "cm", "Planche"), conv("1,8 m", "cm", "Houle"), conv("30 L", "dm³", "Planche"),
              conv("1\u00a0200 g", "kg", "Combinaison"), cols=1, matiere="grandeurs", picto="📏", consigne="Je convertis."),
        trous(("12 ÷ 0,5 = ☐☐", [calcule("12 ÷ 0,5")]), ("4,5 ÷ 1,5 = ☐☐", [calcule("4,5 ÷ 1,5")]),
              ("6 ÷ 0,2 = ☐☐", [calcule("6 ÷ 0,2")]), encadre(22, 7),
              picto="➗", consigne="Je divise. Le dernier : entre deux entiers qui se suivent.",
              rappel="8 ÷ 0,4 = 80 ÷ 4 : je multiplie les deux nombres par 10.")),
    # sym_centrale : le boss · triangle_figure : triangle constructible (inégalité triangulaire)
    NIV(2, 4, "le boss n° 2 : la vague de Saint-Leu",
        symetrie("......", "..bbb.", ".bb.b.", ".b....", "bbb...", "bbbbb.", "jjjjj.", "......", exemple=(1, 2)),
        oui_non("La maquette de la voile du kite : je peux la construire ?", constructible(3, 4, 5),
                constructible(2, 3, 7), constructible(6, 6, 6), constructible(4, 9, 4), picto="🔺",
                rappel="Le plus grand côté doit être plus petit que la somme des deux autres.")),
    # ══ Monde 3 : le basket ══
    # stat_statistique : diagramme, total, moyenne, mode · prop_ratio_pourcentage : pourcentage de
    # réussite (stat_effectif_frequence) · problème : points à 1, 2 et 3
    NIV(3, 1, "le shooteur",
        diagramme("Les points d'Inès sur 6 matchs.", "points", 2, POINTS,
                  ("Total des points : ☐☐", lambda v: sum(v)),
                  ("Moyenne par match : ☐☐", lambda v: sum(v) / len(v)),
                  ("Mode (le plus fréquent) : ☐☐", lambda v: max(set(v), key=v.count)),
                  ("Meilleur match : ☐☐ points", lambda v: max(v))),
        trous(*[(f"{r} tirs réussis sur {t} = ☐☐ %", [fmt(r / t * 100)]) for r, t in ((8, 10), (15, 20), (12, 25))],
              ("25 % de 40 tirs = ☐☐ tirs", [calcule("25 % de 40")]), cols=1,
              consigne="Le pourcentage de réussite aux tirs.", picto="🎯", matiere="donnees",
              rappel="7 sur 20 = 7/20 = 35/100 = 35 %."),
        pb1("🏀", "Inès marque 5 paniers à 2 points, 3 paniers à 3 points et 4 lancers francs à 1 point. "
                 "Combien de points marque-t-elle ?", "points", 5 * 2 + 3 * 3 + 4 * 1)),
    # aire_surface : triangle, parallélogramme, trapèze (les zones du terrain) · parallelogramme : côtés
    # et angles (para_cotes_angles) · prop_ratio_pourcentage : ratio (prop_rapport)
    NIV(3, 2, "l'architecte du terrain",
        aires("Les zones peintes du terrain : je calcule l'aire.", ("triangle", 8, 5), ("parallelogramme", 7, 4),
              ("trapeze", 10, 6, 4), unite="m"),
        parallelo(8, 5, 60),
        pb1("👟", "Au club de basket, filles et garçons sont dans le ratio 2 : 3. Le club compte 15 joueurs. "
                 "Combien de filles ?", "filles", 15 * 2 / (2 + 3))),
    # divisibilite : critères par 3 (former des équipes) · fraction_nombre : simplifier (tirs réussis
    # sur tirs tentés) · fraction_nombre : comparer (qui tire le mieux ?)
    NIV(3, 3, "le statisticien de la saison",
        entoure_nb("Équipes de 3 : j'entoure les nombres divisibles par 3.", lambda v: v % 3 == 0,
                   ("12", "25", "27", "40", "51", "100"), ("111", "205", "234", "302", "333", "1\u00a0000"),
                   picto="🔍", rappel="Divisible par 3 : la somme des chiffres est dans la table de 3."),
        trous(simplifie(12, 18, den=3), simplifie(15, 20, den=4), simplifie(8, 24, num=1), simplifie(30, 45, num=2),
              consigne="Tirs réussis sur tirs tentés : je simplifie.", picto="📈",
              rappel="12/18 : je divise en haut et en bas par le même nombre (ici 6)."),
        trous(compare("3/4", "5/8"), compare("2/3", "4/6"), compare("7/10", "4/5"), compare("1/2", "7/12"),
              consigne="Qui tire le mieux ? J'écris <, > ou =.", picto="⚖️", matiere="fractions",
              rappel="Même dénominateur d'abord : 3/4 = 6/8.")),
    # sym_centrale : le boss · grandeur_conversion : la taille des joueurs, le panier
    # · stat_statistique : moyenne de deux tailles
    NIV(3, 4, "le boss n° 3 : le MVP",
        symetrie("......", ".ooo..", "ooroo.", "orrro.", "ooroo.", ".ooo..", "......", "......"),
        trous(conv("1,98 m", "cm", "Le pivot"), conv("185 cm", "m", "Le meneur"),
              conv("3,05 m", "cm", "Le panier"),
              ("Moyenne de 180 cm et 190 cm = ☐☐ cm", [fmt((180 + 190) / 2)]), cols=1,
              matiere="grandeurs", picto="📏", consigne="La taille des joueurs et du panier.",
              rappel="1 m = 100 cm ; la moyenne de deux nombres : leur somme ÷ 2.")),
    # ══ Monde 4 : la musique ══
    # prop_proportionnalite : tableau (le tempo) · grandeur_conversion : durées des morceaux
    # · fraction_calcul : fraction d'une quantité · algo_construire : modifier une boucle (algo_parametre)
    NIV(4, 1, "le DJ",
        tableau_prop(("Durée (en min)", "Battements"), 120, [1, 2, 3, None], [120, None, None, 600],
                     consigne="Le tempo : c'est proportionnel, je complète.", picto="🥁",
                     rappel="Tempo 120 : 120 battements par minute."),
        trous(("3 min 20 s = ☐☐ s", [fmt(3 * 60 + 20)]), ("250 s = ☐ min ☐ s", [str(250 // 60), str(250 % 60)]),
              ("3/4 de 60 min = ☐☐ min", [calcule("3/4 de 60")]), ("1/3 de 90 min = ☐☐ min", [calcule("1/3 de 90")]),
              matiere="grandeurs", picto="⏱️", consigne="La durée des morceaux et de la playlist.",
              rappel="1 min = 60 s ; 3/4 de 60 : 60 ÷ 4 × 3."),
        programme_boucle("Le séquenceur : je complète.", "Il ajoute 4 temps à chaque tour. "
                         "Combien de tours pour 32 temps ?", "temps", 0, 4, 32)),
    # proba_experience : probabilité (la lecture aléatoire) · stat_statistique : fréquences en %
    # (le top des styles) · prop_ratio_pourcentage : pourcentage (les écoutes)
    NIV(4, 2, "le streamer",
        proba("loterie", "La lecture aléatoire : une couleur = un style.",
              p_couleur(ROUE, "bleu"), p_couleur(ROUE, "rouge"), p_couleur(ROUE, "violet"), secteurs=ROUE,
              rappel="P = cas favorables / cas possibles."),
        trous(*[(f"{nom} : {n} sur 20 = ☐☐ %", [fmt(n / 20 * 100)]) for nom, n in TOP],
              consigne="Le top de la classe (20 votes) : les fréquences en %.", picto="📊", matiere="donnees",
              rappel="9 sur 20 = 9/20 = 45/100 = 45 %."),
        pb1("🎵", "Le morceau a 2\u00a0000 écoutes en streaming. 15 % viennent d'une playlist. "
                 "Combien d'écoutes viennent de la playlist ?", "écoutes", 2000 * 15 / 100)),
    # fraction_calcul : additionner, soustraire, multiplier (les durées des notes) · parallelogramme :
    # parallélogrammes particuliers (para_particuliers) · volume_solide : prisme et unités (l'enceinte)
    NIV(4, 3, "l'ingé son",
        trous(op_frac("1/2", "+", "1/4", 4), op_frac("2/3", "+", "1/6", 6), op_frac("3/4", "−", "1/8", 8),
              op_frac("2/3", "×", "4/5"), consigne="Je calcule avec les fractions.", picto="🎼", matiere="fractions",
              rappel="Pour multiplier : haut × haut, bas × bas."),
        figure_nom("Les écrans : j'entoure le nom le plus précis.",
                   ("carré", ["losange", "carré", "rectangle"]), ("losange", ["losange", "rectangle", "carré"]),
                   ("rectangle", ["carré", "parallélogramme", "rectangle"]),
                   ("parallélogramme", ["rectangle", "parallélogramme", "losange"]), picto="🎬"),
        trous(("Prisme : base 12 cm², hauteur 5 cm : V = ☐☐ cm³", [fmt(12 * 5)]),
              conv("1 L", "cm³"), conv("2 dm³", "L"), conv("250 cm³", "L"),
              cols=1, matiere="grandeurs", picto="🔊", consigne="L'enceinte : volumes et litres.",
              rappel="V du prisme = aire de la base × hauteur ; 3 L = 3 dm³ = 3 000 cm³.")),
    # sym_centrale : le boss final · révisions (code secret) : calculs enchaînés de relatifs (relatif_calcul),
    # carré, fraction d'un nombre, quotient
    NIV(4, 4, "le boss final : la star du concert",
        symetrie("......", "...mm.", "...m..", "...m..", ".mmm..", "mmmm..", ".mm...", "......"),
        code("ETOILE", {"5": "E", "9": "T", "3": "O", "−8": "I", "−3": "L", "−5": "A", "8": "S", "0": "U",
                        "4": "N", "1": "R"},
             "−4 + 7 + 2", "3²", "1/4 de 12", "(−2) − 6", "5 − 9 + 1", "15 ÷ 3",
             consigne="Le mot secret de la star : je calcule, puis je décode.")),
]


# ── LES PAGES DE FIERTÉ ───────────────────────────────────────────────────────
def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=(190, 24, 93), width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "de 5e", W / 2, 720, police("ariblk.ttf", 170), (190, 24, 93))
    for e, x, y, t in [("⛏️", 430, 1150, 230), ("🏄", 2050, 1080, 210), ("🏀", 500, 1660, 180),
                       ("🎧", 1990, 1700, 200), ("🌊", 450, 2170, 190), ("🎮", 2030, 2280, 200)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1450
    margo(img, (W - wm.width * hm / wm.height) / 2, 960, hm)
    d.text((MARGE + 60, 2560), "Joueur ou joueuse :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "4 mondes · 16 niveaux · 4 boss · en route vers la 4e", W / 2, 2900, police("ariblk.ttf", 70), BLEU)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


def carte_des_niveaux():
    """Page 2 : une étoile par niveau, le boss en dernier, une médaille par monde."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.text((MARGE, 160), "Ma carte des niveaux", font=police("ariblk.ttf", 120), fill=NAVY)
    N.bulle(d, MARGE, 380, W - MARGE - 380, 580, "Niveau fini : je colorie son étoile !", taille=72)
    margo(img, W - MARGE - 300, 310, 380, fichier=MARGO2)
    y0, hl = 720, 610
    for s in range(4):
        y = y0 + s * hl
        nom, e = MONDES[s + 1]
        d.rounded_rectangle([MARGE, y, W - MARGE, y + hl - 50], radius=40, fill=(248, 250, 252),
                            outline=GRIS_LIGNE, width=5)
        emoji(img, e, MARGE + 90, y + 75, 85)
        d.text((MARGE + 160, y + 38), f"Monde {s + 1} : {nom}", font=police("ariblk.ttf", 60), fill=ORANGE)
        for j, jour in enumerate(JOURS[s * NIV_PAR_MONDE:(s + 1) * NIV_PAR_MONDE]):
            cx = MARGE + 260 + j * 440
            boss = jour["jour"] == NIV_PAR_MONDE
            etoile(d, cx, y + 245, 115 if boss else 100, largeur=10)
            texte_centre(d, "BOSS" if boss else f"Niveau {numero(jour)}", cx, y + 380,
                         police("arialbd.ttf", 50), (190, 24, 93) if boss else NAVY)
            fb = police("arialbd.ttf", 40)
            succes = jour["succes"].split(" : ")[-1]
            for k, l in enumerate(couper(d, succes, fb, 400)):
                texte_centre(d, l, cx, y + 450 + k * 46, fb, GRIS)
        emoji(img, "🏅", W - MARGE - 130, y + 280, 170)
    pied(d, "Une médaille à la fin de chaque monde")
    return img


SAIS_FAIRE = {
    1: [("🌡️", "Je place et je compare les relatifs."), ("❤️", "J'additionne et je soustrais des relatifs."),
        ("🧊", "Carré, cube, volume d'un pavé."), ("💎", "Symétrie centrale et probabilité.")],
    2: [("🔤", "Je calcule avec des lettres."), ("📐", "Je trouve un angle, je teste un triangle."),
        ("🌊", "Je convertis durées et mesures."), ("➗", "Je divise par un décimal.")],
    3: [("📊", "Moyenne, mode, pourcentage."), ("📐", "Aires et parallélogramme."),
        ("🔍", "Divisibilité, fractions simplifiées."), ("🏀", "J'ai battu le MVP !")],
    4: [("🥁", "Je complète un tableau proportionnel."), ("🎼", "Je calcule avec les fractions."),
        ("🎲", "Je calcule une probabilité."), ("🏆", "J'ai battu le boss final !")],
}


def fin_de_monde(s):
    S6.SAIS_FAIRE = SAIS_FAIRE
    return S6.fin_de_monde(s)


def diplome():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rectangle([90, 90, W - 90, H - 90], outline=JAUNE_BORD, width=30)
    d.rectangle([150, 150, W - 150, H - 150], outline=ORANGE, width=8)
    for x, y in [(330, 330), (W - 330, 330), (330, H - 330), (W - 330, H - 330)]:
        etoile(d, x, y, 90, largeur=10)
    texte_centre(d, "DIPLÔME", W / 2, 300, police("ariblk.ttf", 250), ORANGE)
    texte_centre(d, "Jeu terminé : 16 niveaux, 4 boss battus !", W / 2, 620, police("ariblk.ttf", 84), NAVY)
    medaille(d, W / 2, 1360, 300, "Bravo !")
    texte_centre(d, "Ce diplôme est donné à :", W / 2, 1780, police("ariblk.ttf", 90), NAVY)
    d.line([(MARGE + 200, 2050), (W - MARGE - 200, 2050)], fill=NAVY, width=8)
    texte_centre(d, "J'ai fini mon cahier de 5e.", W / 2, 2160, police("ariblk.ttf", 96), VERT_FONCE)
    texte_centre(d, "Relatifs, fractions, angles, calcul littéral :", W / 2, 2300, police("ariblk.ttf", 72),
                 VERT_FONCE)
    texte_centre(d, "je suis prêt, prête pour la 4e !", W / 2, 2420, police("ariblk.ttf", 86), ORANGE)
    margo(img, MARGE + 230, 2580, 640, fichier=MARGO2)
    d.text((W / 2 - 100, 2660), "Signature :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 - 100, 2860), (W - MARGE - 120, 2860)], fill=NAVY, width=5)
    d.text((W / 2 - 100, 2930), "Date :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 + 120, 2990), (W - MARGE - 120, 2990)], fill=NAVY, width=5)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def page(jour, corr=False):
    """Une page de niveau (la mise en page du 6e) ; corr=True : réponses en rouge + tampon."""
    N.CORRIGE = S6.CORRIGE = corr
    try:
        return S6.page_niveau(jour)
    finally:
        N.CORRIGE = S6.CORRIGE = False


def planches_corrige(faits, premier_numero):
    """Les pages corrigées, 4 par feuille (réduites), avec un titre. Générateur : une
    feuille à la fois (RAM serrée : jamais plus de 4 petites pages en mémoire)."""
    for k in range(0, len(faits), 4):
        img = Image.new("RGB", (W, H), BLANC)
        d = ImageDraw.Draw(img)
        texte_centre(d, "Les corrigés", W / 2, 50, police("ariblk.ttf", 80), ROUGE_CORR)
        for i, (n, j) in enumerate(faits[k:k + 4]):
            p = numero_de_page(page(j, True), n).resize((1110, 1570), Image.LANCZOS)
            x, y = 85 + (i % 2) * 1200, 165 + (i // 2) * 1595
            img.paste(p, (x, y))
            d.rectangle([x, y, x + 1110, y + 1570], outline=GRIS_LIGNE, width=4)
        numero_de_page(img, premier_numero + k // 4)  # la pastille entière, sous les vignettes
        yield img


def enregistrer(img, base):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


class Pdf:
    """⛔ RAM serrée (serveur HD en rendu) : chaque page part tout de suite dans un PDF
    d'une page, puis pypdf les assemble ; aucune liste de pages en mémoire."""

    def __init__(self, nom):
        import tempfile
        self.nom, self.dossier, self.n = nom, Path(tempfile.mkdtemp(prefix="cahier5e-")), 0

    def ajoute(self, img, base):
        self.n += 1
        enregistrer(img, base).save(self.dossier / f"{self.n:03d}.pdf", "PDF", resolution=200, quality=80)

    def ferme(self):
        import shutil
        from pypdf import PdfWriter
        w = PdfWriter()
        for k in range(1, self.n + 1):
            w.append(str(self.dossier / f"{k:03d}.pdf"))
        with open(self.nom, "wb") as f:
            w.write(f)
        shutil.rmtree(self.dossier, ignore_errors=True)
        print(self.nom, self.n, "pages")


def cahier():
    livre = Pdf(SORTIE / "mon-cahier-de-vacances-5e.pdf")
    livre.ajoute(couverture(), "00-couverture")
    livre.ajoute(numero_de_page(carte_des_niveaux(), 2), "01-carte")
    faits = []
    for j in JOURS:
        n = numero(j)
        faits.append((livre.n + 1, j))
        livre.ajoute(numero_de_page(page(j), livre.n + 1), f"niveau-{n:02d}")
        if j["jour"] == NIV_PAR_MONDE:
            livre.ajoute(numero_de_page(fin_de_monde(j["sem"]), livre.n + 1), f"monde-{j['sem']}")
    livre.ajoute(numero_de_page(diplome(), livre.n + 1, cy=H - 250), "99-diplome")
    # Le QR sur une feuille à lui seul : page impaire (voir CP.ajouter_feuille_qr).
    if livre.n % 2:
        livre.ajoute(CP.page_libre(livre.n + 1, grand=True), "99-libre")
    livre.ajoute(CP.page_qr_corrige("5e", livre.n + 1), "99-qr-corrige")
    livre.ferme()
    # Le corrigé : un PDF À PART, en ligne, qui finit par le Coach (cahier → corrigé → Coach).
    corr = Pdf(SORTIE / "corrige-5e.pdf")
    for i, f in enumerate(planches_corrige(faits, 1)):
        corr.ajoute(f, f"zz-corrige-{i + 1}")
    corr.ajoute(CP.page_coach("5e", corr.n + 1), "zz-coach")
    corr.ferme()


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    if arg in ("couverture", "carte", "diplome", "monde1", "monde2", "monde3", "monde4"):
        f = {"couverture": couverture, "carte": carte_des_niveaux, "diplome": diplome}.get(arg)
        enregistrer(f() if f else fin_de_monde(int(arg[-1])), arg)
    elif arg:
        corr = arg.endswith("c")
        n = int(arg.rstrip("c"))
        enregistrer(page(JOURS[n - 1], corr), f"niveau-{n:02d}" + ("-c" if corr else ""))
    else:
        cahier()
