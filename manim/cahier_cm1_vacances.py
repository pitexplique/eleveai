# « Mon cahier de vacances du CM1 » (CM1 → CM2), au graphisme des cahiers CP et 6e.
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Les cahiers PDF (Noël ULIS, CP, 6e) : « ils ont adoré ». Frédéric : « fais-moi
# tous les cahiers de vacances du CP au CM2 comme ça ». Celui-ci = le CM1.
# Le cahier imprimé n'a PAS les réponses : la dernière page (QR) envoie au corrigé
# en ligne (corrige-cm1.pdf), qui finit par la page QR du Coach.
#
# ⭐ L'ÂGE (9-10 ans) : envie de « grands ». Trois expéditions = trois semaines
# (la jungle des explorateurs, les records du sport, les chefs et les petits
# métiers), un défi par jour, un jeu de piste (la carte au trésor), des records,
# des recettes. Consignes courtes, gros caractères, pas de « bébé ».
# ⛔ La Réunion ≈ 4 % : aucun contexte réunionnais ici (les autres cahiers en ont).
# ⛔ Division : « ÷ » ; les nombres à virgule au centième ; entiers < 100 000.
#
# ── 15/12, Frédéric : « ça doit coller au programme de maths de leur classe » ──
# Cahier 100 % MATHS (le français est en pause sur le site) : chaque activité =
# une notion de lib/tutor-v4/knowledge/maths/cm1/notions.ts ; la ou les notions
# de chaque jour sont écrites en commentaire au-dessus du jour (JOURS, plus bas).
# Couverture (notion → jours) :
#   Nombres et calcul
#     nombre_entier ........ S1J1, S1J2, S1J3, S1J5, S3J5
#     suite ................ S1J1
#     tables_multiplication  S1J2 (× 7), S2J2 (× 8)
#     multiplication ....... S1J3 (posée, problème)
#     division ............. S1J3 (posée), S1J5 (reste), S2J5
#     fraction ............. S1J4 (colorier, lire, comparer), S1J5 (+ et −)
#     nombre_decimal ....... S2J1, S2J2, S2J4, S3J1 (× ÷ 10, 100)
#     calcul ............... S1J1 (mental), S3J3 (priorités)
#     probleme ............. S1J3, S1J5, S2J5, S3J2, S3J4, S3J5
#     algebre .............. S2J3 (le nombre caché)
#     proportionnalite ..... S3J1 (deux tableaux)
#   Grandeurs et mesures
#     longueur S2J2 · masse S3J3, S3J4 · contenance S3J3 · duree S2J3, S3J3
#     perimetre S3J2 · aire S3J2
#   Espace et géométrie
#     reperage S1J2 · angle S3J2 · droite S3J4 · symetrie S3J3
#     figure_plane S2J3 · solide S3J4 · algorithmique S3J5
#   Données
#     tableau S2J4 · graphique S2J4 · probabilite S2J5
# Laissées de côté : trier_classer (arbres de tri, ensembles : peu travaillés en
#   classe) ; nuages de points et courbes, patrons de solides, multiplication
#   posée d'un décimal, arrondis et encadrements (trop longs sur papier, ou
#   gardés pour le cahier du CM2).
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_cm1_vacances.py            → le cahier + le corrigé
#   python manim/cahier_cm1_vacances.py s2j3       → une page (PNG, contrôle)
#   python manim/cahier_cm1_vacances.py corr s2j3  → la même, corrigée
# Sortie : public/cahier-vacances/cm1/

import math
import re
import sys
from fractions import Fraction as F
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_noel_ulis as N  # noqa: E402
import cahier_cp_vacances as CP  # noqa: E402
import cahier_6e_vacances as S6  # noqa: E402
from cahier_noel_ulis import (  # noqa: E402
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, MARGE, MARGO, NAVY, ORANGE, ROUGE, VERT, VERT_FONCE, W,
    J, carte, case, emoji, margo, numero_de_page, police, texte_centre,
)
from cahier_6e_vacances import COULEURS, GRIS, couper, rappel  # noqa: E402

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "cm1"
NB = " "  # l'espace des milliers (insécable : « 45 307 » reste un seul mot)

N.COULEUR_MATIERE.update({
    "mesures": ((13, 148, 136), (220, 245, 241)),
    "geometrie": ((219, 39, 119), (253, 236, 245)),
    "donnees": ((22, 140, 74), (226, 250, 235)),
})
ROUGE_CORR = N.ROUGE_CORR


def corrige():
    return N.CORRIGE


# ── LES RÉPONSES, CALCULÉES (fractions exactes, jamais de flottant) ───────────
UNITES = {
    "km": F(1000), "hm": F(100), "dam": F(10), "m": F(1), "dm": F(1, 10), "cm": F(1, 100), "mm": F(1, 1000),
    "kg": F(1000), "g": F(1), "L": F(1), "dL": F(1, 10), "cL": F(1, 100), "mL": F(1, 1000),
    "h": F(3600), "min": F(60), "s": F(1),
}


def ev(q):
    """« 2,5 + 1,25 » → Fraction(15, 4). « 3/4 de 8 » → 6. « 45 // 6 » → 7."""
    s = q.replace(NB, "").replace("×", "*").replace("÷", "/").replace("−", "-").replace(",", ".")
    s = re.sub(r"(\d+)/(\d+) de (\d+)", r"(\1/\2*\3)", s)
    s = re.sub(r"\d+(?:\.\d+)?", lambda m: f"F('{m.group(0)}')", s)
    return F(eval(s, {"F": F}))  # noqa: S307 (nos propres données)


def nb(x):
    """Fraction → « 4 500 », « 3,5 », « 0,25 » ; sinon « 3/5 »."""
    x = F(x)
    signe = "−" if x < 0 else ""
    x = abs(x)
    if x.denominator == 1:
        return signe + f"{x.numerator:,}".replace(",", NB)
    dd = x.denominator
    for p in (2, 5):
        while dd % p == 0:
            dd //= p
    if dd != 1:
        return f"{signe}{x.numerator}/{x.denominator}"
    k = 0
    while (x * 10 ** k).denominator != 1:
        k += 1
    ent, dec = divmod((x * 10 ** k).numerator, 10 ** k)
    return signe + f"{ent:,}".replace(",", NB) + "," + str(dec).zfill(k)


def reponse(q, en_fraction=False):
    """La réponse de « q = ☐ », d'une égalité à trou (« 7 × ☐ = 56 ») ou d'une
    conversion (« 450 cm = ☐ m »)."""
    if "☐" not in q:
        v = ev(q)
    else:
        g, dr = (c.strip() for c in q.split("="))
        mu = [re.match(r"^([\d ,]+|☐) (\w+)$", c) for c in (g, dr)]
        if all(mu) and all(m.group(2) in UNITES for m in mu):
            (a, ua), (b, ub) = mu[0].groups(), mu[1].groups()
            v = ev(b) * UNITES[ub] / UNITES[ua] if a == "☐" else ev(a) * UNITES[ua] / UNITES[ub]
        else:
            f = lambda x: ev(g.replace("☐", f"({x})")) - ev(dr.replace("☐", f"({x})"))  # noqa: E731
            f0, f1 = f(0), f(1)
            v = -f0 / (f1 - f0)
    if en_fraction:
        # Au CM1 on garde le dénominateur commun : 7/10 − 2/10 = 5/10 (pas 1/2).
        dens = {int(m) for m in re.findall(r"/(\d+)", q)}
        if len(dens) == 1 and (v * dens.pop()).denominator == 1:
            dn = int(re.findall(r"/(\d+)", q)[0])
            return f"{v * dn}/{dn}"
        return f"{v.numerator}/{v.denominator}"
    return nb(v)


RANGS = {"unités": 0, "dizaines": 1, "centaines": 2, "milliers": 3, "dizaines de mille": 4,
         "dixièmes": -1, "centièmes": -2}


def chiffre_de(n, rang):
    return int(abs(ev(n)) / F(10) ** RANGS[rang]) % 10


# ── LES ACTIVITÉS EN PLUS (niveau CM1) ────────────────────────────────────────
def expr(d, x, cy, s, f, dessiner=True, rep=None, cw=None):
    """L'`expr` du 6e (fractions en colonne, « ☐ » = une case), mais la case
    s'élargit (cw, en px) : au CM1 on écrit « 4 500 » ou « 0,25 » dedans.
    Les réponses rouges suivent N.CORRIGE."""
    x0 = x
    gap = f.size * 0.3
    reps = list(rep or [])
    for tok in s.split(" "):
        m = S6.FRAC.match(tok)
        if m:
            ff = police(Path(f.path).name, round(f.size * 0.8))
            w = max(d.textlength(m.group(1), font=ff), d.textlength(m.group(2), font=ff)) + 24
            if dessiner:
                d.text((x + w / 2, cy - 12), m.group(1), font=ff, fill=NAVY, anchor="ms")
                d.line([(x, cy), (x + w, cy)], fill=NAVY, width=max(5, f.size // 14))
                d.text((x + w / 2, cy + 12), m.group(2), font=ff, fill=NAVY, anchor="mt")
        elif tok == "☐":
            hc = f.size * 1.55
            w = max(hc, cw or 0)
            if dessiner:
                case(d, x, cy - hc / 2, w, hc)
                if corrige() and reps:
                    S6.ecrit_rouge(d, x + w / 2, cy, reps.pop(0), w, hc)
        else:
            w = d.textlength(tok, font=f)
            if dessiner:
                d.text((x, cy), tok, font=f, fill=NAVY, anchor="lm")
        x += w + gap
    return x - gap - x0


def largeur_case(reps, f):
    """Une case assez large pour la plus longue réponse de l'activité (la même
    pour toutes : la taille ne trahit pas la réponse)."""
    n = max(len(str(r)) for r in reps)
    return f.size * max(1.55, 0.72 * n + 0.45)


def act_calc(img, d, y0, a):
    """Calculs (« 2,5 + 1,3 = ☐ »), égalités à trou (« 7 × ☐ = 56 ») ou
    conversions (« 3 m = ☐ cm »), en deux colonnes."""
    haut, bas = carte(img, d, y0, y0 + a["h"], a.get("matiere", "nombres"), a["num"], a["consigne"],
                      a.get("picto", "🧮"))
    ops = a["ops"]
    nc = a.get("cols") or 2
    rangs = math.ceil(len(ops) / nc)
    col = (W - 2 * MARGE) / nc
    s_ = [q if "☐" in q else f"{q} = ☐" for q in ops]
    reps = [reponse(q, a.get("en_fraction")) for q in ops]
    taille = 84
    while max(expr(d, 0, 0, s, police("ariblk.ttf", taille), dessiner=False,
                   cw=largeur_case(reps, police("ariblk.ttf", taille))) for s in s_) > col - 110:
        taille -= 4
    f = police("ariblk.ttf", taille)
    cw = largeur_case(reps, f)
    ys = N.lignes(haut, bas - (90 if a.get("rappel") else 0), rangs)
    for i, (s, rp) in enumerate(zip(s_, reps)):
        r, c = divmod(i, nc)
        expr(d, MARGE + 90 + c * col, ys[r], s, f, rep=[rp], cw=cw)
    if a.get("rappel"):
        rappel(d, a["rappel"], bas - 70)


def act_chiffre(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], "Je trouve le chiffre demandé.", "🔎")
    f = police("ariblk.ttf", 74)
    for (n, rang), cy in zip(a["lignes"], N.lignes(haut, bas, len(a["lignes"]))):
        x = MARGE + 90
        d.text((x, cy), "Dans", font=f, fill=NAVY, anchor="lm")
        x += d.textlength("Dans ", font=f)
        t = n
        d.rounded_rectangle([x - 14, cy - 58, x + d.textlength(t, font=f) + 14, cy + 58], radius=18,
                            fill=(255, 247, 214), outline=JAUNE_BORD, width=5)
        d.text((x, cy), t, font=f, fill=NAVY, anchor="lm")
        x += d.textlength(t, font=f) + 40
        expr(d, x, cy, f"chiffre des {rang} : ☐", police("comicbd.ttf", 74), rep=[chiffre_de(n, rang)])


def act_ranger(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], a["consigne"], a.get("picto", "📶"))
    fe = police("ariblk.ttf", 72)
    for nombres, cy in zip(a["rangees"], N.lignes(haut, bas, len(a["rangees"]))):
        n = len(nombres)
        # En haut, les étiquettes dans le désordre ; dessous, les cases et les « < ».
        pas = (W - 2 * MARGE - 160) / n
        for i, t in enumerate(nombres):
            cx = MARGE + 80 + pas * (i + 0.5)
            lt = d.textlength(t, font=fe)
            d.rounded_rectangle([cx - lt / 2 - 30, cy - 150, cx + lt / 2 + 30, cy - 40], radius=30,
                                fill=(255, 247, 214), outline=JAUNE_BORD, width=5)
            d.text((cx, cy - 95), t, font=fe, fill=NAVY, anchor="mm")
        cw, ch = 290, 130
        total = n * cw + (n - 1) * 110
        x = (W - total) / 2
        rangs_ = sorted(nombres, key=S6.valeur)
        for i in range(n):
            case(d, x, cy + 5, cw, ch)
            if corrige():
                # Même taille pour toutes les cases de la rangée (largeur au prorata).
                lmax = max(len(t) for t in nombres)
                S6.ecrit_rouge(d, x + cw / 2, cy + 5 + ch / 2, rangs_[i], cw * 0.85 * len(rangs_[i]) / lmax, ch)
            if i < n - 1:
                d.text((x + cw + 55, cy + 5 + ch / 2), "<", font=police("ariblk.ttf", 90), fill=ORANGE, anchor="mm")
            x += cw + 110


def nom_case(c, r):
    return f"{'ABCDEFGH'[c]}{r + 1}"


def act_reperage(img, d, y0, a):
    """La carte au trésor : colonnes A, B, C…, lignes 1, 2, 3… ; « 🐒 est en case ☐ »."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"], a["consigne"], "🗺️")
    cols, rangs = a["cols"], a["rangs"]
    c = min(150, (bas - haut - 110) / rangs)
    gx, gy = MARGE + 150, haut + 90
    d.rectangle([gx, gy, gx + cols * c, gy + rangs * c], fill=(240, 250, 235))
    fl = police("ariblk.ttf", 60)
    for i in range(cols + 1):
        d.line([(gx + i * c, gy), (gx + i * c, gy + rangs * c)], fill=(120, 150, 110), width=4)
    for j in range(rangs + 1):
        d.line([(gx, gy + j * c), (gx + cols * c, gy + j * c)], fill=(120, 150, 110), width=4)
    for i in range(cols):
        d.text((gx + (i + 0.5) * c, gy - 45), "ABCDEFGH"[i], font=fl, fill=NAVY, anchor="mm")
    for j in range(rangs):
        d.text((gx - 50, gy + (j + 0.5) * c), str(j + 1), font=fl, fill=NAVY, anchor="mm")
    d.rectangle([gx, gy, gx + cols * c, gy + rangs * c], outline=NAVY, width=7)
    pos = {}
    for e, (ci, ri) in a["objets"]:
        emoji(img, e, gx + (ci + 0.5) * c, gy + (ri + 0.5) * c, c * 0.72)
        pos[e] = (ci, ri)
    x0 = gx + cols * c + 110
    fq = police("comicbd.ttf", 66)
    lignes_q = len(a["demandes"]) + 2
    ys = N.lignes(haut + 20, bas - 10, lignes_q)
    for e, cy in zip(a["demandes"], ys):
        emoji(img, e, x0 + 55, cy, 110)
        expr(d, x0 + 140, cy, "est en case ☐", fq, rep=[nom_case(*pos[e])], cw=170)
    # La croix à dessiner (le trésor).
    ci, ri = a["croix"]
    yy = ys[len(a["demandes"])] - 55
    for l in couper(d, f"Le trésor est en {nom_case(ci, ri)} : j'y dessine une croix.", fq, W - MARGE - 40 - x0):
        d.text((x0, yy), l, font=fq, fill=(180, 60, 20))
        yy += 92
    if corrige():
        cx, cy = gx + (ci + 0.5) * c, gy + (ri + 0.5) * c
        r = c * 0.33
        d.line([(cx - r, cy - r), (cx + r, cy + r)], fill=ROUGE_CORR, width=16)
        d.line([(cx - r, cy + r), (cx + r, cy - r)], fill=ROUGE_CORR, width=16)


def _cellules(motif):
    return {(x, y) for y, l in enumerate(motif) for x, ch in enumerate(l) if ch != "."}


def perimetre(cells):
    return sum((x + dx, y + dy) not in cells for x, y in cells for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))


def act_aire_perimetre(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "mesures", a["num"],
                      "Je trouve le périmètre et l'aire de chaque figure.", "📐")
    formes = [_cellules(m) for m in a["formes"]]
    larg = [max(x for x, _ in f) + 1 for f in formes]
    hautr = [max(y for _, y in f) + 1 for f in formes]
    cols = sum(larg) + 3 * (len(formes) - 1) + 2
    rangs = max(hautr) + 2
    c = min(95, (W - 2 * MARGE - 120) / cols, (bas - haut - 390) / rangs)
    gx = MARGE + (W - 2 * MARGE - cols * c) / 2
    gy = haut + 10
    for i in range(cols + 1):
        d.line([(gx + i * c, gy), (gx + i * c, gy + rangs * c)], fill=(200, 212, 228), width=3)
    for j in range(rangs + 1):
        d.line([(gx, gy + j * c), (gx + cols * c, gy + j * c)], fill=(200, 212, 228), width=3)
    teintes = [(253, 186, 116), (147, 197, 253), (134, 239, 172), (216, 180, 254)]
    ox = 1
    fe = police("ariblk.ttf", 66)
    for k, (cells, lw, hh) in enumerate(zip(formes, larg, hautr)):
        oy = 1 + max(hautr) - hh
        for (x, y) in cells:
            X, Y = gx + (ox + x) * c, gy + (oy + y) * c
            d.rectangle([X, Y, X + c, Y + c], fill=teintes[k % 4], outline=(150, 160, 175), width=2)
        for (x, y) in cells:  # le contour épais
            X, Y = gx + (ox + x) * c, gy + (oy + y) * c
            if (x, y - 1) not in cells:
                d.line([(X, Y), (X + c, Y)], fill=NAVY, width=8)
            if (x, y + 1) not in cells:
                d.line([(X, Y + c), (X + c, Y + c)], fill=NAVY, width=8)
            if (x - 1, y) not in cells:
                d.line([(X, Y), (X, Y + c)], fill=NAVY, width=8)
            if (x + 1, y) not in cells:
                d.line([(X + c, Y), (X + c, Y + c)], fill=NAVY, width=8)
        cx = gx + (ox + lw / 2) * c
        yb = gy + rangs * c + 85
        w1 = expr(d, 0, 0, "P = ☐", fe, dessiner=False)
        expr(d, cx - w1 / 2, yb, "P = ☐", fe, rep=[perimetre(cells)], cw=fe.size * 1.9)
        expr(d, cx - w1 / 2, yb + 125, "A = ☐", fe, rep=[len(cells)], cw=fe.size * 1.9)
        ox += lw + 3
    rappel(d, "P : je compte les côtés de carreaux tout autour.   A : je compte les carreaux.", bas - 60)


def act_proportion(img, d, y0, a):
    """Un tableau de proportionnalité (une recette) : les cases vides se
    calculent avec le coefficient (ligne 2 = ligne 1 × k)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], "Je complète le tableau.", a.get("picto", "🧁"))
    ft = police("comicbd.ttf", 70)
    d.text((MARGE + 90, haut + 10), a["texte"], font=ft, fill=NAVY)
    (l1, v1), (l2, v2) = a["lignes"]
    j = next(i for i in range(len(v1)) if v1[i] is not None and v2[i] is not None)
    k = F(v2[j]) / F(v1[j])
    n = len(v1)
    xl, x0, x1 = MARGE + 60, MARGE + 640, W - MARGE - 60
    cw = (x1 - x0) / n
    hr = min(160, (bas - haut - 150 - (90 if a.get("rappel") else 0)) / 2)
    y_t = haut + 130
    fl, fv = police("ariblk.ttf", 60), police("ariblk.ttf", 78)
    for r, (lab, vals) in enumerate(a["lignes"]):
        y = y_t + r * hr
        d.rectangle([xl, y, x0, y + hr], fill=(255, 247, 214) if r == 0 else (236, 252, 243),
                    outline=NAVY, width=6)
        d.text((xl + 30, y + hr / 2), lab, font=fl, fill=NAVY, anchor="lm")
        for i, v in enumerate(vals):
            X = x0 + i * cw
            d.rectangle([X, y, X + cw, y + hr], fill=BLANC, outline=NAVY, width=6)
            if v is None:
                case(d, X + cw * 0.14, y + 22, cw * 0.72, hr - 44)
                if corrige():
                    autre = F(a["lignes"][1 - r][1][i])
                    juste = autre * k if r == 1 else autre / k
                    S6.ecrit_rouge(d, X + cw / 2, y + hr / 2, nb(juste), cw * 0.6, hr - 44)
            else:
                d.text((X + cw / 2, y + hr / 2), nb(v), font=fv, fill=NAVY, anchor="mm")
    if a.get("rappel"):
        rappel(d, a["rappel"], bas - 70)


def act_angles(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"],
                      "Aigu, droit ou obtus ? J'entoure.", "📐")
    n = len(a["angles"])
    pas = (W - 2 * MARGE) / n
    L = min(pas * 0.62, (bas - haut - 200) * 0.95)
    fm = police("comicbd.ttf", 56 if n >= 4 else 64)
    for i, (deg, rot) in enumerate(a["angles"]):
        a1, a2 = math.radians(rot), math.radians(rot + deg)
        pts = [(0, 0), (L * math.cos(a1), -L * math.sin(a1)), (L * math.cos(a2), -L * math.sin(a2))]
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        cx0 = MARGE + pas * (i + 0.5) - (min(xs) + max(xs)) / 2
        cy0 = haut + 20 + (bas - haut - 170) / 2 - (min(ys) + max(ys)) / 2
        for p in pts[1:]:
            d.line([(cx0, cy0), (cx0 + p[0], cy0 + p[1])], fill=NAVY, width=11)
        r = 80
        d.arc([cx0 - r, cy0 - r, cx0 + r, cy0 + r], -(rot + deg), -rot, fill=ORANGE, width=8)
        d.ellipse([cx0 - 14, cy0 - 14, cx0 + 14, cy0 + 14], fill=NAVY)
        juste = "aigu" if deg < 90 else ("droit" if deg == 90 else "obtus")
        mots = ["aigu", "droit", "obtus"]
        largs = [d.textlength(m, font=fm) for m in mots]
        gap = 38
        x = MARGE + pas * (i + 0.5) - (sum(largs) + gap * 2) / 2
        yb = bas - 75
        for m, lm in zip(mots, largs):
            d.text((x, yb), m, font=fm, fill=VERT_FONCE, anchor="lm")
            if corrige() and m == juste:
                N.entoure_rouge(d, x - 18, yb - 48, x + lm + 18, yb + 48, ep=8)
            x += lm + gap


def act_droites(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"], "Comment sont ces deux droites ? J'entoure.",
                      "📏")
    n = len(a["paires"])
    pas = (W - 2 * MARGE) / n
    fm = police("comicbd.ttf", 54)
    mots = ["parallèles", "perpendiculaires", "ni l'un ni l'autre"]
    zone = bas - haut - 3 * 78 - 30
    for i, (r1, r2, ecart) in enumerate(a["paires"]):
        cx, cy = MARGE + pas * (i + 0.5), haut + zone / 2 + 10
        d.rounded_rectangle([cx - pas * 0.45, haut + 5, cx + pas * 0.45, haut + zone + 15], radius=30,
                            fill=BLANC, outline=GRIS_LIGNE, width=4)
        hl = min(pas * 0.38, zone * 0.42)
        for k, (rot, coul) in enumerate(((r1, BLEU), (r2, ORANGE))):
            t = math.radians(rot)
            # Les deux droites sont écartées de « ecart », la paire centrée dans son cadre.
            ox = -math.sin(math.radians(r1)) * ecart * (k - 0.5)
            oy = -math.cos(math.radians(r1)) * ecart * (k - 0.5)
            px, py = cx + ox, cy + oy
            d.line([(px - hl * math.cos(t), py + hl * math.sin(t)), (px + hl * math.cos(t), py - hl * math.sin(t))],
                   fill=coul, width=10)
        diff = (r2 - r1) % 180
        juste = mots[0] if diff == 0 else (mots[1] if diff == 90 else mots[2])
        for k, m in enumerate(mots):
            y = haut + zone + 70 + k * 78
            d.text((cx, y), m, font=fm, fill=VERT_FONCE, anchor="mm")
            if corrige() and m == juste:
                lm = d.textlength(m, font=fm)
                N.entoure_rouge(d, cx - lm / 2 - 25, y - 42, cx + lm / 2 + 25, y + 42, ep=8)


LETTRES = {"r": "rouge", "b": "bleu", "v": "vert", "j": "jaune", "m": "violet", "o": "orange"}


def act_symetrie_axe(img, d, y0, a):
    """La moitié gauche est coloriée ; l'élève colorie l'autre moitié, de l'autre
    côté de l'axe rouge (le pliage)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"],
                      "Je complète la figure par symétrie.", "🦋")
    motif = a["motif"]
    R, C2 = len(motif), len(motif[0])
    C = 2 * C2
    c = min(110, (bas - haut - 40) / R)
    gx, gy = MARGE + 80, haut + (bas - haut - R * c) / 2
    d.rectangle([gx, gy, gx + C * c, gy + R * c], fill=BLANC)
    for r, ligne in enumerate(motif):
        for k, ch in enumerate(ligne):
            if ch != ".":
                coul = COULEURS[LETTRES[ch]]
                d.rectangle([gx + k * c, gy + r * c, gx + (k + 1) * c, gy + (r + 1) * c], fill=coul)
                if corrige():
                    k2 = C - 1 - k
                    d.rectangle([gx + k2 * c, gy + r * c, gx + (k2 + 1) * c, gy + (r + 1) * c], fill=coul)
                    d.line([(gx + k2 * c + 8, gy + (r + 1) * c - 8), (gx + (k2 + 1) * c - 8, gy + r * c + 8)],
                           fill=ROUGE_CORR, width=5)
    for i in range(C + 1):
        d.line([(gx + i * c, gy), (gx + i * c, gy + R * c)], fill=GRIS_LIGNE, width=4)
    for j in range(R + 1):
        d.line([(gx, gy + j * c), (gx + C * c, gy + j * c)], fill=GRIS_LIGNE, width=4)
    d.rectangle([gx, gy, gx + C * c, gy + R * c], outline=NAVY, width=7)
    ax = gx + C2 * c
    N.pointilles(d, [(ax, gy - 40), (ax, gy + R * c + 40)], ROUGE, 10, tiret=30, trou=18)
    xa = gx + C * c + 70
    fa = police("arialbd.ttf", 58)
    ya = haut + 40
    emoji(img, "💡", xa + 50, ya + 40, 90)
    ya += 120
    for l in couper(d, a.get("astuce", "Si je plie sur l'axe rouge, les deux moitiés se superposent. "
                                     "Je compte les carreaux depuis l'axe."), fa, W - MARGE - 40 - xa):
        d.text((xa, ya), l, font=fa, fill=NAVY)
        ya += 74


def act_graphique(img, d, y0, a):
    """Un diagramme en barres à gauche, trois questions à droite."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "donnees", a["num"], "Je lis le graphique. Je réponds.", "📊")
    data = a["data"]
    vmax, pas_ = a["vmax"], a["pas"]
    gx0, gx1 = MARGE + 160, MARGE + 960
    gy0, gy1 = haut + 110, bas - 110
    d.text(((gx0 + gx1) / 2, haut + 35), a["titre"], font=police("arialbd.ttf", 52), fill=NAVY, anchor="mm")
    Y = lambda v: gy1 - (gy1 - gy0) * v / vmax  # noqa: E731
    fl = police("arialbd.ttf", 44)
    for v in range(0, vmax + 1, pas_):
        d.line([(gx0, Y(v)), (gx1, Y(v))], fill=(215, 222, 232), width=3)
        d.text((gx0 - 20, Y(v)), str(v), font=fl, fill=NAVY, anchor="rm")
    bw = (gx1 - gx0) / len(data)
    teintes = [(59, 130, 246), (249, 115, 22), (34, 197, 94), (168, 85, 247), (236, 72, 153)]
    for i, (lab, v) in enumerate(data):
        x = gx0 + bw * i
        d.rectangle([x + bw * 0.18, Y(v), x + bw * 0.82, gy1], fill=teintes[i % 5], outline=NAVY, width=4)
        d.text((x + bw / 2, gy1 + 50), lab, font=police("arialbd.ttf", 50), fill=NAVY, anchor="mm")
    d.line([(gx0, gy0 - 30), (gx0, gy1)], fill=NAVY, width=7)
    d.line([(gx0, gy1), (gx1 + 20, gy1)], fill=NAVY, width=7)
    vals = dict(data)
    x0 = gx1 + 90
    fq = police("comicbd.ttf", 54)
    blocs = []
    for texte, genre, *arg in a["questions"]:
        rep = {"val": lambda: vals[arg[0]], "max": lambda: max(vals, key=vals.get),
               "min": lambda: min(vals, key=vals.get), "ecart": lambda: vals[arg[0]] - vals[arg[1]],
               "total": lambda: sum(vals.values())}[genre]()
        blocs.append((couper(d, texte, fq, W - MARGE - 50 - x0), genre, rep))
    hb = [len(m) * 64 + 135 for m, _, _ in blocs]
    vide = (bas - haut - 10 - sum(hb)) / (len(blocs) + 1)
    y = haut + 5 + max(0, vide)
    for (morceaux, genre, rep), h_ in zip(blocs, hb):
        for l in morceaux:
            d.text((x0, y), l, font=fq, fill=NAVY)
            y += 64
        cw = 300 if genre in ("max", "min") else 190
        case(d, x0, y + 22, cw, 96)
        if corrige():
            S6.ecrit_rouge(d, x0 + cw / 2, y + 70, rep, cw * 0.9, 96)
        y += 135 + max(0, vide)


def hm(h, m):
    return f"{h} h {m:02d}"


def duree_txt(h, m):
    return f"{h} h {m} min" if h and m else (f"{h} h" if h else f"{m} min")


def act_durees(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "mesures", a["num"], "Je calcule l'heure de fin ou la durée.", "⏱️")
    ft, fq = police("comicbd.ttf", 66), police("ariblk.ttf", 70)
    for (genre, e, texte, t1, t2), cy in zip(a["lignes"], N.lignes(haut, bas, len(a["lignes"]))):
        emoji(img, e, MARGE + 150, cy, 130)
        x = MARGE + 270
        m1 = t1[0] * 60 + t1[1]
        if genre == "fin":
            phrase = texte.format(d=hm(*t1), du=duree_txt(*t2))
            q, rep = "Heure de fin : ☐ h ☐ min", divmod(m1 + t2[0] * 60 + t2[1], 60)
        else:
            phrase = texte.format(d=hm(*t1), f=hm(*t2))
            q, rep = "Durée : ☐ h ☐ min", divmod(t2[0] * 60 + t2[1] - m1, 60)
        d.text((x, cy - 68), phrase, font=ft, fill=NAVY, anchor="lm")
        expr(d, x, cy + 68, q, fq, rep=list(rep), cw=fq.size * 2)


# ── ACTIVITÉS AJOUTÉES LE 15/12 (cahier 100 % maths) ─────────────────────────
def act_suite(img, d, y0, a):
    """« Je continue la suite » : le pas (2e − 1er) est vérifié sur toute la
    suite, les nombres suivants se calculent."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], "Je trouve la règle. Je continue la suite.", "🪜")
    lignes_ = []
    for vus, n_cases in a["lignes"]:
        v = [ev(x) for x in vus]
        pas_ = v[1] - v[0]
        assert all(v[i + 1] - v[i] == pas_ for i in range(len(v) - 1)), vus
        lignes_.append((" ; ".join(vus) + " ; " + " ; ".join(["☐"] * n_cases),
                        [nb(v[-1] + pas_ * (k + 1)) for k in range(n_cases)]))
    toutes = [r for _, reps in lignes_ for r in reps]
    taille = 80
    while max(expr(d, 0, 0, t, police("ariblk.ttf", taille), dessiner=False,
                   cw=largeur_case(toutes, police("ariblk.ttf", taille))) for t, _ in lignes_) > W - 2 * MARGE - 160:
        taille -= 4
    f = police("ariblk.ttf", taille)
    for (t, reps), cy in zip(lignes_, N.lignes(haut, bas, len(lignes_))):
        expr(d, MARGE + 90, cy, t, f, rep=reps, cw=largeur_case(toutes, f))


def _figure(d, kind, cx, cy, s):
    """Une figure plane, avec son codage en rouge (angle droit, côtés égaux)."""
    def angle_droit(p, u, v, t=30):
        a1 = (p[0] + u[0] * t, p[1] + u[1] * t)
        a3 = (p[0] + v[0] * t, p[1] + v[1] * t)
        d.line([a1, (a1[0] + v[0] * t, a1[1] + v[1] * t), a3], fill=ROUGE, width=5)

    def traits(pts):
        for p, q in zip(pts, pts[1:] + pts[:1]):
            mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
            lg = math.hypot(q[0] - p[0], q[1] - p[1])
            nx, ny = -(q[1] - p[1]) / lg * 18, (q[0] - p[0]) / lg * 18
            d.line([(mx - nx, my - ny), (mx + nx, my + ny)], fill=ROUGE, width=6)

    if kind == "cercle":
        r = s * 0.4
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=NAVY, width=8)
        d.ellipse([cx - 9, cy - 9, cx + 9, cy + 9], fill=NAVY)
        return
    if kind == "carre":
        h = s * 0.36
        pts = [(cx - h, cy + h), (cx + h, cy + h), (cx + h, cy - h), (cx - h, cy - h)]
    elif kind == "rectangle":
        hx, hy = s * 0.48, s * 0.27
        pts = [(cx - hx, cy + hy), (cx + hx, cy + hy), (cx + hx, cy - hy), (cx - hx, cy - hy)]
    elif kind == "losange":
        pts = [(cx, cy + s * 0.42), (cx + s * 0.3, cy), (cx, cy - s * 0.42), (cx - s * 0.3, cy)]
    else:  # triangle rectangle
        pts = [(cx - s * 0.36, cy + s * 0.32), (cx + s * 0.4, cy + s * 0.32), (cx - s * 0.36, cy - s * 0.38)]
    d.polygon(pts, outline=NAVY, width=8)
    if kind in ("carre", "rectangle", "triangle"):
        angle_droit(pts[0], (1, 0), (0, -1))
    if kind in ("carre", "losange"):
        traits(pts)


def act_figures(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"], "Je relie chaque figure à son nom.", "🔷")
    noms, ordre = a["noms"], a["ordre"]
    n = len(noms)
    # Les points du bas laissent la place à un nom sur deux lignes (« triangle rectangle »).
    y2 = bas - 180
    y1 = y2 - 140
    zone = y1 - 35 - haut
    col = (W - 2 * MARGE) / n
    fl = police("ariblk.ttf", 56)
    for i, k in enumerate(ordre):
        cx = MARGE + col * (i + 0.5)
        _figure(d, k, cx, haut + zone / 2, min(col * 0.8, zone))
        d.ellipse([cx - 14, y1 - 14, cx + 14, y1 + 14], fill=NAVY)
    if corrige():
        cle = {"carré": "carre", "rectangle": "rectangle", "losange": "losange", "cercle": "cercle",
               "triangle rectangle": "triangle"}
        for i, nom in enumerate(noms):
            j = ordre.index(cle[nom])
            d.line([(MARGE + col * (j + 0.5), y1), (MARGE + col * (i + 0.5), y2)],
                   fill=ROUGE_CORR, width=9)
    for i, nom in enumerate(noms):
        cx = MARGE + col * (i + 0.5)
        d.ellipse([cx - 14, y2 - 14, cx + 14, y2 + 14], fill=NAVY)
        morceaux = nom.split(" ")
        for k, m in enumerate(morceaux):
            d.text((cx, bas - 25 - (len(morceaux) - 1 - k) * 62), m, font=fl, fill=NAVY, anchor="ms")


def act_combo(img, d, y0, a):
    """Le combo du 6e, avec des cases plus larges qui ne se touchent plus."""
    n = a["table"]
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], f"Combo × {n} : je remplis la table de {n}.", "🔥")
    f = police("ariblk.ttf", 62)
    col = (W - 2 * MARGE - 100) / 3
    ys = N.lignes(haut, bas, 4)
    for i, k in enumerate(a["ordre"]):
        c, r = divmod(i, 4)
        expr(d, MARGE + 90 + c * col, ys[r], f"{n} × {k} = ☐", f, rep=[n * k], cw=140)


def act_solides(img, d, y0, a):
    """Les solides du 6e, un peu plus petits : le cube ne touche plus son point."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "fractions", a["num"], "Je relie chaque solide à son nom.", "🔗")
    noms, ordre = a["noms"], a["ordre"]
    pas = (bas - haut) / 2
    col = (W - 2 * MARGE) / len(noms)
    X = lambda i: MARGE + col * (i + 0.5)  # noqa: E731
    y1, y2 = haut + pas + 10, haut + pas + 124
    for i, k in enumerate(ordre):
        S6._solide(d, k, X(i), haut + pas * 0.42, min(col * 0.85, pas * 0.82))
    if corrige():
        cle = {"pavé": "pave"}
        for i, nom in enumerate(noms):
            d.line([(X(ordre.index(cle.get(nom, nom))), y1), (X(i), y2)], fill=N.ROUGE_CORR, width=9)
    for i, nom in enumerate(noms):
        for y in (y1, y2):
            d.ellipse([X(i) - 14, y - 14, X(i) + 14, y + 14], fill=NAVY)
        d.text((X(i), bas - 30), nom, font=police("ariblk.ttf", 66), fill=NAVY, anchor="ms")


def act_tableau(img, d, y0, a):
    """Un tableau de données ; les réponses se calculent sur le tableau."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "donnees", a["num"], "Je lis le tableau. Je réponds.", "📋")
    cols, lignes_ = a["colonnes"], a["lignes"]
    d.text((W / 2, haut + 28), a["titre"], font=police("arialbd.ttf", 54), fill=NAVY, anchor="mm")
    hr = min(105, (bas - haut - 85 - 135 * len(a["questions"])) / (1 + len(lignes_)))
    ty = haut + 75
    xl, lw = MARGE + 80, 480
    x0, x1 = xl + lw, W - MARGE - 80
    cw = (x1 - x0) / len(cols)
    fh, fv = police("ariblk.ttf", 54), police("ariblk.ttf", 64)
    d.rectangle([xl, ty, x0, ty + hr], fill=BLANC, outline=NAVY, width=5)
    for j, c in enumerate(cols):
        d.rectangle([x0 + j * cw, ty, x0 + (j + 1) * cw, ty + hr], fill=(255, 247, 214), outline=NAVY, width=5)
        d.text((x0 + (j + 0.5) * cw, ty + hr / 2), c, font=fh, fill=NAVY, anchor="mm")
    for i, (lab, vals) in enumerate(lignes_):
        y = ty + (i + 1) * hr
        d.rectangle([xl, y, x0, y + hr], fill=(236, 252, 243), outline=NAVY, width=5)
        d.text((xl + 30, y + hr / 2), lab, font=fh, fill=NAVY, anchor="lm")
        for j, v in enumerate(vals):
            d.rectangle([x0 + j * cw, y, x0 + (j + 1) * cw, y + hr], fill=BLANC, outline=NAVY, width=5)
            d.text((x0 + (j + 0.5) * cw, y + hr / 2), nb(v), font=fv, fill=NAVY, anchor="mm")
    t = dict(lignes_)
    ic = {c: j for j, c in enumerate(cols)}
    fq = police("comicbd.ttf", 62)
    yq0 = ty + hr * (1 + len(lignes_)) + 15
    for (texte, genre, *arg), cy in zip(a["questions"], N.lignes(yq0, bas, len(a["questions"]))):
        rep = {"val": lambda: t[arg[0]][ic[arg[1]]], "total": lambda: sum(t[arg[0]]),
               "max": lambda: max(t, key=lambda k: t[k][ic[arg[0]]]),
               "colonne": lambda: sum(v[ic[arg[0]]] for v in t.values())}[genre]()
        d.text((MARGE + 90, cy), texte, font=fq, fill=NAVY, anchor="lm")
        xc = MARGE + 90 + d.textlength(texte, font=fq) + 30
        lc = 320 if genre == "max" else 220
        case(d, xc, cy - 52, lc, 104)
        if corrige():
            S6.ecrit_rouge(d, xc + lc / 2, cy, nb(rep) if not isinstance(rep, str) else rep, lc * 0.9, 104)


N.ACTIVITES.update({
    "calc": (act_calc, lambda a: 200 + 190 * math.ceil(len(a["ops"]) / (a.get("cols") or 2))
             + (90 if a.get("rappel") else 0)),
    "chiffre": (act_chiffre, lambda a: 200 + 165 * len(a["lignes"])),
    "ranger": (act_ranger, lambda a: 200 + 330 * len(a["rangees"])),
    "reperage": (act_reperage, lambda a: 360 + 125 * a["rangs"]),
    "aire_perimetre": (act_aire_perimetre, lambda a: 980),
    "proportion": (act_proportion, lambda a: 700 + (80 if a.get("rappel") else 0)),
    "angles": (act_angles, lambda a: 760),
    "droites": (act_droites, lambda a: 820),
    "symetrie_axe": (act_symetrie_axe, lambda a: 240 + 100 * len(a["motif"])),
    "graphique": (act_graphique, lambda a: 1000),
    "durees": (act_durees, lambda a: 200 + 310 * len(a["lignes"])),
    "suite": (act_suite, lambda a: 200 + 175 * len(a["lignes"])),
    "combo": (act_combo, lambda a: 780),
    "solides": (act_solides, lambda a: 760),
    "figures": (act_figures, lambda a: 860),
    "tableau_donnees": (act_tableau, lambda a: 260 + 100 * (1 + len(a["lignes"])) + 140 * len(a["questions"])),
})


def calc(consigne, *ops, picto="🧮", matiere="nombres", rappel=None, en_fraction=False, cols=2):
    return {"type": "calc", "consigne": consigne, "ops": list(ops), "picto": picto, "matiere": matiere,
            "rappel": rappel, "en_fraction": en_fraction, "cols": cols}


def chiffre(*l): return {"type": "chiffre", "lignes": list(l)}
def ranger(consigne, *r, picto="📶"): return {"type": "ranger", "consigne": consigne, "rangees": [list(x) for x in r], "picto": picto}
def reperage(consigne, objets, demandes, croix, cols=6, rangs=5): return {"type": "reperage", "consigne": consigne, "objets": objets, "demandes": demandes, "croix": croix, "cols": cols, "rangs": rangs}
def aire_perimetre(*formes): return {"type": "aire_perimetre", "formes": list(formes)}
def proportion(texte, l1, l2, picto="🧁", rappel=None): return {"type": "proportion", "texte": texte, "lignes": [l1, l2], "picto": picto, "rappel": rappel}
def angles(*a): return {"type": "angles", "angles": list(a)}
def droites(*p): return {"type": "droites", "paires": list(p)}
def symetrie_axe(*motif, astuce=None): return {"type": "symetrie_axe", "motif": list(motif), **({"astuce": astuce} if astuce else {})}
def graphique(titre, data, vmax, pas, *questions): return {"type": "graphique", "titre": titre, "data": data, "vmax": vmax, "pas": pas, "questions": list(questions)}
def durees(*l): return {"type": "durees", "lignes": list(l)}
def suite(*l): return {"type": "suite", "lignes": list(l)}
def figures(noms, ordre): return {"type": "figures", "noms": noms, "ordre": ordre}
def tableau_donnees(titre, colonnes, lignes, *questions): return {"type": "tableau_donnees", "titre": titre, "colonnes": colonnes, "lignes": lignes, "questions": list(questions)}


def act_probleme(img, d, y0, a):
    """Le problème du 6e, avec une case large (« 0,25 », « 1 700 »)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "probleme", a["num"], "Je lis, je calcule, je réponds.", a["picto"])
    ft = police("comicbd.ttf", 76)
    x0 = MARGE + 90
    morceaux = couper(d, a["texte"], ft, W - 2 * MARGE - 180)
    total = 100 * len(morceaux) + 60 + 150
    y = haut + max(10, (bas - haut - total) / 2)
    for l in morceaux:
        d.text((x0, y), l, font=ft, fill=NAVY)
        y += 100
    y += 60
    f = police("ariblk.ttf", 84)
    expr(d, x0, y + 70, f"Réponse : ☐ {a['unite']}", f, rep=[a["rep"]], cw=f.size * 3.6)


N.ACTIVITES["probleme_cm1"] = (act_probleme, lambda a: 520 + 100 * math.ceil(len(a["texte"]) / 44))


def probleme(picto, texte, unite, op):
    """La réponse est CALCULÉE depuis l'opération (jamais tapée)."""
    return {"type": "probleme_cm1", "picto": picto, "texte": texte, "unite": unite, "rep": reponse(op)}


def roue(consigne, secteurs, *qs):
    """La roue de loterie du 6e ; « impossible / possible / certain » et les
    chances sont comptés sur les secteurs."""
    n = len(secteurs)
    out = []
    for q in qs:
        k = sum(s == q[2] for s in secteurs)
        if q[0] == "choix":
            out.append(("choix", q[1], "impossible" if k == 0 else ("certain" if k == n else "possible")))
        else:
            out.append(("chance", q[1], (k, n)))
    return S6.proba("loterie", consigne, *out, secteurs=list(secteurs))


def scratch(consigne, depart, *prog):
    return S6.scratch(consigne, depart, *prog)


def nbt(n):
    return f"{n:,}".replace(",", NB)


# ── LES 15 JOURS : trois expéditions ─────────────────────────────────────────
SEMAINES = {1: ("L'expédition dans la jungle", "🧭"), 2: ("Les records du sport", "🏆"),
            3: ("Les chefs et les petits métiers", "🍳")}


def JD(sem, jour, badge, *acts):
    j = J(sem, jour, f"Défi du jour : {badge} !", *acts)
    j["decor"] = SEMAINES[sem][1]
    j["badge"] = badge
    return j


AV, TD = S6.AV, S6.TD

JOURS = [
    # ── Semaine 1 : l'expédition dans la jungle ──
    # Nombres entiers (valeur des chiffres) · Calcul mental (+ 9, + 99, × 5, ÷) · Suites de nombres
    JD(1, 1, "l'explorateur",
       chiffre((nbt(45307), "centaines"), (nbt(82150), "milliers"), (nbt(39064), "dizaines"),
               (nbt(70418), "dizaines de mille")),
       calc("Je calcule dans ma tête.", "48 + 9", "125 + 99", "72 − 19", "25 × 4", "14 × 5", "240 ÷ 4",
            rappel="+ 9 : j'ajoute 10, puis j'enlève 1.   + 99 : j'ajoute 100, puis j'enlève 1."),
       suite((["120", "135", "150", "165"], 3), (["2,5", "3", "3,5", "4"], 3), ([nbt(5000), nbt(4750), nbt(4500)], 3))),
    # Repérage sur quadrillage · Tables de multiplication (× 7) · Nombres entiers (décomposer)
    JD(1, 2, "le cartographe",
       reperage("La carte au trésor : je repère les cases.",
                [("🐒", (1, 1)), ("🗝️", (4, 3)), ("🐍", (3, 0)), ("⛺", (0, 4)), ("💎", (5, 2))],
                ["🐒", "🗝️", "💎"], (2, 2)),
       S6.combo(7, 3, 6, 9, 2, 8, 5, 10, 7, 4, 1),
       calc("J'écris le nombre.", f"40{NB}000 + 5{NB}000 + 300 + 7", f"70{NB}000 + 800 + 1",
            f"9{NB}000 + 60 + 2", picto="🔢", cols=1,
            rappel="Attention aux zéros : 6 000 + 40 + 5 = 6 045.")),
    # Nombres entiers (comparer) · Multiplication et division posées · Multiplication dans un problème
    JD(1, 3, "le pisteur",
       S6.comparer((nbt(12450), nbt(12405)), (nbt(9999), nbt(10000)), (nbt(70300), nbt(70030)),
                   (nbt(38000), nbt(37999))),
       S6.posees((214, 3), (156, 4)),
       probleme("🍚", "Chaque jour, l'expédition mange 125 g de riz par personne. Ils sont 8. "
                      "Combien de grammes de riz faut-il par jour ?", "g", "8 × 125")),
    # Fractions (colorier, lire, comparer, > 1, 1/2 = 2/4)
    JD(1, 4, "le botaniste",
       S6.colorie(("disque", 3, 8), ("chocolat", 5, 6), ("pizza", 2, 3), consigne="Je colorie la fraction demandée."),
       S6.comparer(("3/8", "5/8"), ("7/4", "1"), ("1/2", "2/4"), ("9/10", "6/10")),
       S6.lis(("disque", 3, 4), ("chocolat", 7, 10), ("pizza", 5, 6))),
    # Division (reste, dans un problème) · Entiers sur une droite graduée · Fractions (+ et −, même dénominateur)
    JD(1, 5, "le chef d'expédition",
       probleme("🍌", "Les explorateurs ont 45 bananes. Ils les rangent par sacs de 6. "
                      "Combien de sacs pleins peuvent-ils faire ?", "sacs", "45 // 6"),
       S6.droite(0, 2000, 100, [0, 1000, 2000], (600, "⛺"), (1700, "🏁"),
                 consigne="Le sentier (en mètres) : j'écris chaque nombre."),
       calc("J'ajoute et j'enlève des fractions.", "2/5 + 1/5", "3/8 + 4/8", "7/10 − 2/10", "5/4 − 2/4",
            picto="🍕", matiere="fractions", en_fraction=True,
            rappel="Même dénominateur : je compte les parts. 1/7 + 3/7 = 4/7.")),
    # ── Semaine 2 : les records du sport ──
    # Décimaux (droite graduée, ranger, comparer)
    JD(2, 1, "le sprinteur",
       S6.droite(2, 3, 0.1, [2, 2.5, 3], (2.3, "👟"), (2.8, "🏅"),
                 consigne="Le saut en longueur (en m) : j'écris chaque saut."),
       ranger("Les temps de la course (en s) : je range.", ["12,5", "12,05", "12,51", "12,1"],
              ["14,7", "14,07", "14,75", "14,5"], picto="⏱️"),
       S6.comparer(("2,5", "2,47"), ("3,1", "3,10"), ("0,8", "0,75"), ("10,2", "9,99"))),
    # Décimaux (+ et −) · Longueurs (convertir) · Tables (× 8)
    JD(2, 2, "le sauteur",
       calc("Je calcule avec les nombres à virgule.", "2,5 + 1,3", "4,75 − 1,5", "3,6 + 0,4", "10 − 2,5",
            "1,25 + 1,25", "5,8 − 0,9", picto="🤸"),
       calc("Je convertis les longueurs.", "3 m = ☐ cm", "2 km = ☐ m", "450 cm = ☐ m", "5 cm = ☐ mm",
            f"1{NB}500 m = ☐ km", "80 mm = ☐ cm", picto="📏", matiere="mesures",
            rappel=f"1 km = 1{NB}000 m     1 m = 100 cm     1 cm = 10 mm"),
       S6.combo(8, 4, 7, 2, 9, 5, 1, 8, 3, 10, 6)),
    # Durées (heure de fin, durée) · Algèbre (le nombre caché) · Figures planes
    JD(2, 3, "le chronométreur",
       durees(("fin", "⚽", "Le match commence à {d}. Il dure {du}.", (14, 30), (1, 45)),
              ("duree", "🚴", "La course part à {d} et arrive à {f}.", (9, 15), (11, 40)),
              ("fin", "🏊", "L'entraînement commence à {d}. Il dure {du}.", (17, 50), (0, 40))),
       calc("Je trouve le nombre caché.", "7 × ☐ = 56", "☐ + 2,5 = 10", "100 − ☐ = 45", "☐ ÷ 4 = 9",
            picto="🕵️"),
       figures(["carré", "rectangle", "losange", "triangle rectangle", "cercle"],
               ["losange", "cercle", "triangle", "carre", "rectangle"])),
    # Graphiques (diagramme en barres) · Fractions décimales → décimaux · Tableaux de données
    JD(2, 4, "le statisticien",
       graphique("Les longueurs nagées", [("Léo", 12), ("Inès", 18), ("Sami", 8), ("Jade", 14)], 20, 2,
                 ("Combien de longueurs pour Jade ?", "val", "Jade"),
                 ("Qui en a nagé le moins ?", "min"),
                 ("Combien Inès en a-t-elle nagé de plus que Léo ?", "ecart", "Inès", "Léo")),
       calc("J'écris le nombre à virgule (3/10 = 0,3).", "27/100", "9/10", "125/100", "8/10 + 5/100",
            picto="🔟"),
       tableau_donnees("Les médailles du tournoi", ["Or", "Argent", "Bronze"],
                       [("Les Aigles", [3, 5, 2]), ("Les Requins", [6, 1, 4]), ("Les Lions", [2, 4, 7])],
                       ("Quelle équipe a le plus de médailles d'or ?", "max", "Or"),
                       ("Combien de médailles en tout pour les Aigles ?", "total", "Les Aigles"))),
    # Problème décimal · Probabilités (la roue) · Division (sens, tables)
    JD(2, 5, "le champion",
       probleme("🏅", "Lina saute 2,35 m au premier essai et 2,6 m au deuxième. "
                      "De combien de mètres a-t-elle progressé ?", "m", "2,6 − 2,35"),
       roue("Je fais tourner la roue : j'entoure le bon mot.", ["bleu", "rouge", "bleu", "jaune", "bleu", "vert"],
            ("choix", "La flèche s'arrête sur le rouge :", "rouge"), ("choix", "Elle s'arrête sur le violet :", "violet"),
            ("chance", "Bleu", "bleu")),
       calc("Je divise : je pense aux tables.", "63 ÷ 7", "72 ÷ 8", "84 ÷ 4", "96 ÷ 3", picto="➗",
            rappel="48 ÷ 4 : 40 ÷ 4 = 10 et 8 ÷ 4 = 2, donc 12.")),
    # ── Semaine 3 : les chefs et les petits métiers ──
    # Proportionnalité (fois plus, fois moins) · × et ÷ par 10, 100
    JD(3, 1, "le pâtissier",
       proportion("Les crêpes : pour 4 personnes, il faut 200 g de farine.",
                  ("Personnes", [4, 8, 2, 12]), ("Farine (g)", [200, None, None, None]),
                  rappel="2 fois plus de personnes → 2 fois plus de farine."),
       calc("Je multiplie et je divise par 10, 100.", "3,5 × 10", "45 × 100", "2,75 × 100", "60 ÷ 10",
            "0,8 × 10", "350 ÷ 100", picto="🔟", rappel="× 10 : chaque chiffre prend une valeur 10 fois plus grande."),
       proportion("Chez le boulanger : 2 croissants coûtent 3 €.",
                  ("Croissants", [2, 4, 6, 10]), ("Prix (€)", [3, None, None, None]), picto="🥐")),
    # Périmètre et aire (quadrillage) · Angles · Aire d'un rectangle (problème)
    JD(3, 2, "le carreleur",
       aire_perimetre(["####", "####"], ["#...", "#...", "####"], [".#.", "###", ".#."]),
       angles((50, 20), (90, 30), (130, 5), (90, 0)),
       probleme("🧱", "La terrasse est un rectangle de 6 m sur 4 m. Le carreleur la couvre de "
                      "carreaux carrés de 1 m de côté. Combien de carreaux faut-il ?", "carreaux", "6 × 4")),
    # Symétrie axiale · Masses, contenances, durées (convertir) · Calcul (priorités)
    JD(3, 3, "le jardinier",
       symetrie_axe(".....", "..rr.", ".rrrr", ".rrjj", "...vv", "....v", "....v",
                    astuce="Le parterre de fleurs : si je plie sur l'axe rouge, les deux moitiés se "
                           "superposent. Je compte les carreaux depuis l'axe."),
       calc("Je convertis les masses, les contenances, les durées.", "2 kg = ☐ g", f"3{NB}500 g = ☐ kg",
            "3 L = ☐ cL", "250 cL = ☐ L", "2 h = ☐ min", "180 s = ☐ min", picto="⚖️", matiere="mesures",
            rappel=f"1 kg = 1{NB}000 g    1 L = 100 cL    1 h = 60 min    1 min = 60 s"),
       calc("Je calcule : × avant + et −.", "3 + 4 × 5", "20 − 3 × 4", "(8 + 2) × 6", "50 − 10 × 2",
            rappel="Les parenthèses d'abord, puis ×, puis + et −.")),
    # Droites (parallèles, perpendiculaires) · Solides · Masses (problème)
    JD(3, 4, "l'architecte",
       droites((15, 15, 110), (10, 100, 0), (60, 125, 0)),
       S6.solides(["cube", "pavé", "cylindre", "pyramide", "boule"], ["pyramide", "boule", "cube", "cylindre", "pave"]),
       probleme("🏗️", "Un sac de ciment pèse 25 kg. Le maçon en charge 4 dans sa brouette. "
                      "Quelle masse porte la brouette ?", "kg", "4 × 25")),
    # Algorithmique (programme de déplacement) · Problème à deux étapes · Nombres entiers (ranger)
    JD(3, 5, "le grand chef",
       scratch("Le robot livreur : je trace son chemin.", (1, 1), S6.DRAPEAU, AV(4), TD, AV(3), TD, AV(2)),
       probleme("🥐", "Le boulanger fait 6 plaques de 24 croissants. Il en vend 130. "
                      "Combien lui en reste-t-il ?", "croissants", "6 × 24 − 130"),
       ranger("Les commandes de farine (en g) : je range.", [nbt(45302), nbt(45230), nbt(4532), nbt(54023)],
              picto="🧾")),
]


# ── LES PAGES DE FIERTÉ ───────────────────────────────────────────────────────
def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=(13, 148, 136), width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "du CM1", W / 2, 720, police("ariblk.ttf", 170), (13, 148, 136))
    for e, x, y, t in [("🧭", 430, 1150, 230), ("🏆", 2050, 1080, 220), ("🗺️", 500, 1660, 200),
                       ("🧁", 1990, 1700, 190), ("⚽", 460, 2170, 170), ("📐", 2030, 2280, 190)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm_ = 1450
    margo(img, (W - wm.width * hm_ / wm.height) / 2, 960, hm_)
    d.text((MARGE + 60, 2560), "Explorateur ou exploratrice :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, "En route vers le CM2 !  3 expéditions · 15 défis", W / 2, 2900, police("ariblk.ttf", 70), BLEU)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


def tableau():
    """Le tableau de réussite du CP, avec nos semaines et nos défis."""
    anciens = CP.JOURS, CP.SEMAINES
    CP.JOURS, CP.SEMAINES = JOURS, SEMAINES
    try:
        return CP.tableau()
    finally:
        CP.JOURS, CP.SEMAINES = anciens


SAIS_FAIRE = {
    1: [("🔢", "Je lis et je compare les grands nombres."), ("✏️", "Je pose une multiplication, une division."),
        ("🍕", "Je colorie et je compare des fractions.")],
    2: [("🏃", "Je range les nombres à virgule."), ("⏱️", "Je calcule une durée."), ("📊", "Je lis un graphique.")],
    3: [("🧁", "Je complète un tableau de recette."), ("📐", "Aire, périmètre, angles, symétrie."),
        ("➗", "Je calcule avec les priorités.")],
}


def fin_de_semaine(s):
    N.SAIS_FAIRE = SAIS_FAIRE
    img = N.fin_de_semaine(s)
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, 460, W - MARGE, 640], fill=BLANC)
    texte_centre(d, f"Expédition {s} réussie !", W / 2, 470, police("ariblk.ttf", 120), NAVY)
    return img


def diplome():
    img = N.diplome()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, 600, W - MARGE, 760], fill=BLANC)
    texte_centre(d, "du cahier de vacances du CM1", W / 2, 620, police("ariblk.ttf", 92), NAVY)
    d.rectangle([MARGE, 2285, W - MARGE, 2428], fill=BLANC)
    texte_centre(d, "Je suis prêt, je suis prête pour le CM2 !", W / 2, 2300, police("ariblk.ttf", 84), VERT_FONCE)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def enregistrer(img, base):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def planches_corrige(faits, premier):
    """Le corrigé du CP (4 pages par feuille) ; les activités prises au 6e lisent
    leur propre drapeau CORRIGE : on lève les deux."""
    S6.CORRIGE = True
    try:
        return CP.planches_corrige(faits, premier)
    finally:
        S6.CORRIGE = False


def cahier():
    pages = [enregistrer(couverture(), "00-couverture"), enregistrer(numero_de_page(tableau(), 2), "01-tableau")]
    faits = []
    for j in JOURS:
        faits.append((len(pages) + 1, j))
        pages.append(enregistrer(numero_de_page(N.page_jour(j), len(pages) + 1), f"s{j['sem']}-j{j['jour']}"))
        if j["jour"] == 5:
            pages.append(enregistrer(numero_de_page(fin_de_semaine(j["sem"]), len(pages) + 1), f"s{j['sem']}-medaille"))
    pages.append(enregistrer(numero_de_page(diplome(), len(pages) + 1, cy=H - 250), "99-diplome"))
    CP.ajouter_feuille_qr(pages, "cm1", enregistrer)
    corr = [enregistrer(f, f"zz-corrige-{i + 1}") for i, f in enumerate(planches_corrige(faits, 1))]
    corr.append(enregistrer(CP.page_coach("cm1", len(corr) + 1), "zz-coach"))
    corr[0].save(SORTIE / "corrige-cm1.pdf", "PDF", resolution=200, quality=80, save_all=True, append_images=corr[1:])
    nom = SORTIE / "mon-cahier-de-vacances-cm1.pdf"
    pages[0].save(nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(nom, len(pages), "pages ;", SORTIE / "corrige-cm1.pdf", len(corr), "pages")


def une_page(arg, corr=False):
    s, jj = arg[1:].split("j")
    j = next(x for x in JOURS if x["sem"] == int(s) and x["jour"] == int(jj))
    N.CORRIGE = S6.CORRIGE = corr
    try:
        enregistrer(N.page_jour(j), ("corr-" if corr else "") + arg)
    finally:
        N.CORRIGE = S6.CORRIGE = False


if __name__ == "__main__":
    args = sys.argv[1:]
    if not args:
        cahier()
    elif args[0] == "corr":
        une_page(args[1], corr=True)
    elif args[0] in ("couverture", "tableau", "diplome"):
        enregistrer({"couverture": couverture, "tableau": tableau, "diplome": diplome}[args[0]](), args[0])
    elif args[0].startswith("m"):
        enregistrer(fin_de_semaine(int(args[0][1:])), f"s{args[0][1:]}-medaille")
    else:
        une_page(args[0])
