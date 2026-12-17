# « Mon cahier de vacances de 4e » (4e → 3e) : les révisions de la 4e, 100 % maths.
#
# ── POURQUOI CE FICHIER EXISTE (15/12/2026) ───────────────────────────────────
# Les cahiers PDF (Noël ULIS, CP, 6e) : « ils ont adoré ». Frédéric : « tu me fais
# les mêmes de la 5e à la 3e », « ça doit coller au programme de maths de leur
# classe », « regarde bien les notions de maths de chaque programme puis les
# envies des enfants à leur âge ! ». Donc : 100 % MATHS, le programme de 4e
# (lib/tutor-v4/knowledge/maths/4e : notions.ts, bo.ts, bo-objectifs.ts,
# microSkills.ts), pour un élève de 13-14 ans moyen à fragile.
#
# ⭐ L'ÂGE (13-14 ans) : « attention en 4e ils deviennent des ados » (Frédéric,
# 15/12). Ton d'ado à ado, jamais enfantin : pas de « bravo ! », pas de badges
# mignons ; Ti Margo est un complice. Habillage JEU VIDÉO sobre : 4 mondes × 4
# niveaux, un succès par niveau, un boss à la fin de chaque monde, « Niveau
# validé », « VICTOIRE ». Les 4 mondes sont SES thèmes (15/12) :
#   Monde 1 « Musique »          : playlist en Mo/Go, temps d'écoute, streaming,
#                                  casque, studio, billet de concert, revenus par écoute ;
#   Monde 2 « Jeux vidéo »       : points de vie (relatifs), carte du jeu (repère),
#                                  loot box, vaisseau (translation), mot de passe ;
#   Monde 3 « Basket »           : % de tirs, points à 1-2-3, moyenne sur 5 matchs,
#                                  gymnase (Pythagore, cosinus), MVP ;
#   Monde 4 « Surf à La Réunion » : marée à Saint-Leu, budget, surf shop, location
#                                  de planche, aileron, casier. ⛔ Son idée passe avant
#                                  la règle des ~4 % de La Réunion, pour ce monde seulement.
# ⛔ Élèves moyens à fragiles : une idée par activité, des nombres simples, un
#    rappel en bas de chaque carte, des calculs guidés pas à pas.
#
# ── LES NOTIONS DE 4e (notions.ts ; micros retenues) ET LES NIVEAUX QUI LES COUVRENT
# Nombres     relatif_operation (+ − × ÷ des relatifs) ................... N5 N13 (droite)
#             fraction_nombre (simplifier, fraction → décimal, égales) .... N3
#             fraction_calcul (+, ×, fraction d'une quantité) ............ N11 N13
#             puissance_ecriture (calculer, exposant négatif, notation
#               scientifique, 10^a × 10^b) ................................. N2 N6
#             ordre_grandeur (préfixes nano → giga, estimer) .............. N1 N6
#             divisibilite (division euclidienne, critères, diviseurs) .... N8
#             nombre_premier (reconnaître, décomposer) .................... N8
# Proportion. prop_proportionnalite (tableau, passage à l'unité) ......... N1 N15
#             prop_ratio (partager selon un ratio) ........................ N4
#             prop_pourcentages (calcul mental, coefficient, réussite) .... N2 N4 N9
#             prop_echelle (agrandissement : aires × k², échelle d'un plan) N7 N14
# Algèbre     litteral_expression (substituer, réduire) .................. N3 N9
#             litteral_distributivite (simple, double) .................... N7
#             litteral_identite_remarquable ............................... N12
#             litteral_factorisation (facteur commun, a² − b²) ............ N12
#             equation_resolution (simple, réduction, distributivité,
#               problème) ................................................. N3 N12 N16
# Géométrie   pythagore_theoreme (hypoténuse, réciproque) ................ N10 N16
#             thales_theoreme (calculer une longueur) ..................... N15
#             trigo_cosinus (cos = adjacent ÷ hypoténuse, angle) .......... N11
#             triangle_figure (somme des angles, inégalité triangulaire) .. N11
#             quadrilatere_parallelogramme (côtés, diagonales) ............ N15
#             sym_transformation (symétrie centrale, translation) ........ N6 N10
# Grandeurs   aire_perimetre + aire_surface (rectangle, parallélogramme,
#               triangle) ................................................. N10
#             volume_solide (pavé, pyramide, cylindre) .................... N14
#             grandeur_composee (vitesse, conversions m² → cm², €/écoute) . N4 N9
# Espace      reperage (droite graduée, repère du plan, latitude) ........ N5 N13 N14
#             vision_espace (sections planes, faces) ...................... N14
# Données     stat_donnee (lire un diagramme, effectif total) ............. N1
#             stat_statistique (moyenne, médiane, étendue) ................ N9
#             proba_experience (probabilité en fraction) .................. N5
#             proba_frequence (fréquence observée → probabilité) .......... N7
#             fonction_dependance (lire un graphique) ..................... N2 N13
# Algorithm.  algo_programmation (variable, si… alors… sinon) ............ N8 N16
# Laissées de côté : les notions masquées « hors programme français »
# (micros-masquees.ts : médianes et points remarquables, arcs, distance
# point-droite, théorème des milieux, tangente, inéquations) ; le repère dans
# le pavé (repere_espace) et le patron de pyramide (à tracer : rien à corriger
# en rouge) ; la rotation (difficile à imprimer sans calque).
#
# ⭐ Même gabarit (`cahier_noel_ulis` = N), mêmes pages QR (`cahier_cp_vacances`
# = CP) et outils du 6e (S6 : ecrit_rouge, couper, symétrie centrale en pixels,
# solides). Chaque activité écrit sa réponse EN ROUGE quand N.CORRIGE est vrai,
# CALCULÉE depuis les données (ev(), lin(), quad() : jamais tapée à la main).
#
# ── USAGE ─────────────────────────────────────────────────────────────────────
#   python manim/cahier_4e_vacances.py        → le cahier + le corrigé (PDF)
#   python manim/cahier_4e_vacances.py 7      → le niveau 7 seul (PNG, contrôle)
#   python manim/cahier_4e_vacances.py 7c     → le niveau 7 corrigé
#   python manim/cahier_4e_vacances.py pages  → couverture, carte, mondes, diplôme
# Sorties : public/cahier-vacances/4e/mon-cahier-de-vacances-4e.pdf
#           public/cahier-vacances/4e/corrige-4e.pdf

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
    BLANC, BLEU, GRIS_LIGNE, H, JAUNE_BORD, JAUNE_CLAIR, MARGE, MARGO, MARGO2, NAVY, ORANGE, ROUGE, VERT,
    VERT_FONCE, W, bulle, carte, case, emoji, etoile, margo, medaille, numero_de_page, pied, police,
    texte_centre,
)

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "public" / "cahier-vacances" / "4e"
CLASSE = "4e"
GRIS = (120, 130, 150)
VIOLET = (124, 58, 237)
ROUGE_CORR = N.ROUGE_CORR

N.COULEUR_MATIERE.update({
    "algebre": ((219, 39, 119), (253, 236, 245)),
    "geometrie": ((13, 148, 136), (224, 247, 244)),
    "grandeurs": ((180, 83, 9), (254, 243, 226)),
    "donnees": ((22, 140, 74), (226, 250, 235)),
    "algo": ((234, 140, 0), (255, 246, 222)),
})


def corr():
    return N.CORRIGE


# ── LES CALCULS (les réponses rouges viennent d'ici, jamais d'une saisie) ─────
def ev(s, **env):
    """Évalue l'expression AFFICHÉE, en fractions exactes : « (−3) × 4 », « 2x + 1 »
    (avec x=…), « 10^−2 », « 3/4 de 60 »."""
    e = s.replace(" ", "").replace(" de ", " * ")
    e = e.replace("−", "-").replace("×", "*").replace("÷", "/").replace("^", "**")
    e = re.sub(r"(?<=[\d)])\s*(?=[a-zA-Z(])", "*", e)  # 2x → 2*x ; 3(x → 3*(x
    e = re.sub(r"\d+(?:,\d+)?", lambda m: f"F('{m.group().replace(',', '.')}')", e)
    return F(eval(e, {"F": F}, {k: F(v) for k, v in env.items()}))  # noqa: S307 (nos données)


def lin(s, v="x"):
    """« 4x + 3 + 2x » → (6, 3)."""
    b = ev(s, **{v: 0})
    return ev(s, **{v: 1}) - b, b


def quad(s):
    """« (x + 2)(x + 3) » → (1, 5, 6)."""
    c = ev(s, x=0)
    p, m = ev(s, x=1) - c, ev(s, x=-1) - c
    return (p + m) / 2, (p - m) / 2, c


def resout(gauche, droite):
    """« 2x + 10 » = 24 → x."""
    a, b = lin(gauche)
    return (F(droite) - b) / a


def fmt(v):
    """F(3,4) → « 0,75 » ; −3 → « −3 » ; 10000 → « 10 000 »."""
    if isinstance(v, str):
        return v
    v = F(v)
    signe = "−" if v < 0 else ""
    v = abs(v)
    if v.denominator == 1:
        n = int(v)
        return signe + (f"{n:,}".replace(",", " ") if n >= 1000 else str(n))
    for k in range(1, 10):
        if (v * 10 ** k).denominator == 1:
            n = int(v * 10 ** k)
            ent, dec = divmod(n, 10 ** k)
            ent_s = f"{ent:,}".replace(",", " ") if ent >= 1000 else str(ent)
            return signe + ent_s + "," + str(dec).zfill(k)
    return signe + f"{v.numerator}/{v.denominator}"


def c(s, **env):
    """Une ligne de calcul : « s = ☐ » et sa réponse calculée."""
    return (f"{s} = ☐", [ev(s, **env)])


def cf(s):
    """« s = ☐/☐ » : la réponse en fraction (irréductible)."""
    v = ev(s)
    return (f"{s} = ☐/☐", [v.numerator, v.denominator])


def premier(n):
    return n > 1 and all(n % k for k in range(2, int(n ** 0.5) + 1))


def facteurs(n):
    out, k = [], 2
    while n > 1:
        while n % k == 0:
            out.append(k)
            n //= k
        k += 1
    return out


def diviseurs(n):
    return ", ".join(str(k) for k in range(1, n + 1) if n % k == 0)


def oui_non(b):
    return 0 if b else 1


# ── L'ÉCRITURE DES EXPRESSIONS ────────────────────────────────────────────────
# Jetons séparés par des espaces : « 3/4 » = fraction en colonne ; « AM/AB » aussi ;
# « 10^☐ » = puissance ; « ☐ » = case ; « ▭ » = case large ; « ☐/☐ » = fraction à
# écrire. Une case peut être collée à du texte : « 3(☐x ».
FRAC = re.compile(r"^(−?\d+(?:,\d+)?|[A-Z]{2}|☐)/(\d+(?:,\d+)?|[A-Z]{2}|☐)$")


def _rep(reps):
    return fmt(reps.pop(0)) if reps else None


def expr(d, x, cy, s, taille, rep=None, dessiner=True, nom="ariblk.ttf", couleur=NAVY):
    """Écrit l'expression ; renvoie sa largeur. Les réponses `rep` (dans l'ordre
    des cases) s'écrivent en rouge quand le corrigé est allumé."""
    f = police(nom, taille)
    reps = list(rep or [])
    x0 = x
    gap = taille * 0.28
    cote = taille * 1.45

    fr_ = police("ariblk.ttf", round(taille * 0.85))

    def larg_case(w, k=1.0):
        """La case s'élargit pour la réponse attendue (vide ou corrigée : même taille)."""
        if reps:
            w = max(w, d.textlength(fmt(reps[0]), font=fr_) * k + 44)
        return w

    def boite(xx, w, h, yc):
        if dessiner:
            case(d, xx, yc - h / 2, w, h)
            r = _rep(reps)
            if corr() and r is not None:
                S6.ecrit_rouge(d, xx + w / 2, yc, r, w, h)
        else:
            _rep(reps)

    for tok in s.split(" "):
        if not tok:
            continue
        if "^" in tok:
            base, ex = tok.split("^", 1)
            wb = d.textlength(base, font=f)
            if dessiner:
                d.text((x, cy), base, font=f, fill=couleur, anchor="lm")
            x += wb + 4
            fe = police(nom, round(taille * 0.62))
            ye = cy - taille * 0.42
            if ex == "☐":
                cc = taille * 0.95
                cw_ = larg_case(cc, 0.8)
                boite(x, cw_, cc, ye)
                cc = cw_
                x += cc
            else:
                if dessiner:
                    d.text((x, ye), ex, font=fe, fill=couleur, anchor="lm")
                x += d.textlength(ex, font=fe)
        elif FRAC.match(tok):
            m = FRAC.match(tok)
            ff = police(nom, round(taille * 0.78))
            cc = max(taille * 1.1, 76)
            larg_ = []
            k_ = 0
            for g in m.groups():
                if g == "☐":
                    larg_.append(max(cc, d.textlength(fmt(reps[k_]), font=fr_) * 0.8 + 40) if len(reps) > k_ else cc)
                    k_ += 1
                else:
                    larg_.append(d.textlength(g, font=ff))
            w = max(larg_) + 30
            for g, lg_, haut_ in zip(m.groups(), larg_, (True, False)):
                if g == "☐":
                    boite(x + (w - lg_) / 2, lg_, cc, cy - 14 - cc / 2 if haut_ else cy + 14 + cc / 2)
                elif dessiner:
                    d.text((x + w / 2, cy - 12 if haut_ else cy + 12), g, font=ff, fill=couleur,
                           anchor="ms" if haut_ else "mt")
            if dessiner:
                d.line([(x, cy), (x + w, cy)], fill=couleur, width=max(5, taille // 14))
            x += w
        else:
            for p in re.split(r"(☐|▭)", tok):
                if p == "☐":
                    cw_ = larg_case(cote)
                    boite(x + 2, cw_, cote, cy)
                    x += cw_ + 4
                elif p == "▭":
                    cw_ = larg_case(cote * 3.2)
                    boite(x + 2, cw_, cote, cy)
                    x += cw_ + 4
                elif p:
                    if dessiner:
                        d.text((x, cy), p, font=f, fill=couleur, anchor="lm")
                    x += d.textlength(p, font=f)
        x += gap
    return x - gap - x0


def expr_largeur(d, s, taille, nom="ariblk.ttf"):
    return expr(d, 0, 0, s, taille, dessiner=False, nom=nom)


def taille_pour(d, s, taille, largeur, nom="ariblk.ttf"):
    while expr_largeur(d, s, taille, nom) > largeur and taille > 36:
        taille -= 3
    return taille


def haute(s):
    """Une ligne qui contient une fraction en colonne est plus haute."""
    return any(FRAC.match(t) for t in s.split(" "))


def couper(d, texte, f, largeur):
    return S6.couper(d, texte, f, largeur)


def rappel(d, texte, y, x=MARGE + 70):
    f = police("arialbd.ttf", 46)
    while d.textlength(texte, font=f) > W - 2 * MARGE - 120 and f.size > 32:
        f = police("arialbd.ttf", f.size - 2)
    d.text((x, y), texte, font=f, fill=GRIS)


def pilule(d, x, cy, t, f, bon=False):
    """Une réponse à entourer ; renvoie sa largeur."""
    w = d.textlength(t, font=f) + 70
    h = f.size * 1.6
    d.rounded_rectangle([x, cy - h / 2, x + w, cy + h / 2], radius=h / 2, fill=BLANC, outline=NAVY, width=5)
    d.text((x + w / 2, cy), t, font=f, fill=NAVY, anchor="mm")
    if bon and corr():
        d.rounded_rectangle([x - 14, cy - h / 2 - 14, x + w + 14, cy + h / 2 + 14], radius=h / 2 + 14,
                            outline=ROUGE_CORR, width=10)
    return w


def taille_une_ligne(d, q, options, largeur, taille=60):
    """La taille (≤ 60, ≥ 50) à laquelle la question tient sur une ligne."""
    fp = police("ariblk.ttf", taille - 8)
    wo = sum(d.textlength(o, font=fp) + 70 for o in options) + 34 * (len(options) - 1)
    while taille > 50 and d.textlength(q, font=police("comicbd.ttf", taille)) > largeur - wo - 60:
        taille -= 2
    return taille


def ligne_choix(d, x, cy, largeur, q, options, bon, taille=60):
    """« question   (a)  (b)  (c) » sur une ligne : la question à gauche, les
    réponses à entourer à droite."""
    fp = police("ariblk.ttf", taille - 8)
    wo = sum(d.textlength(o, font=fp) + 70 for o in options) + 34 * (len(options) - 1)
    fq = police("comicbd.ttf", taille)
    lignes_q = couper(d, q, fq, largeur - wo - 60)
    while len(lignes_q) > 1 and fq.size > 50:  # une seule ligne si possible
        fq = police("comicbd.ttf", fq.size - 2)
        lignes_q = couper(d, q, fq, largeur - wo - 60)
    if len(lignes_q) > 1:
        fq = police("comicbd.ttf", taille)
        lignes_q = couper(d, q, fq, largeur - wo - 60)
    while len(lignes_q) > 2 and fq.size > 40:
        fq = police("comicbd.ttf", fq.size - 3)
        lignes_q = couper(d, q, fq, largeur - wo - 60)
    yq = cy - (len(lignes_q) - 1) * fq.size * 0.62
    for l in lignes_q:
        d.text((x, yq), l, font=fq, fill=NAVY, anchor="lm")
        yq += fq.size * 1.24
    xo = x + largeur - wo
    for i, o in enumerate(options):
        xo += pilule(d, xo, cy, o, fp, bon=(i == bon)) + 34


# ── ACTIVITÉ « trous » : des lignes de calcul à compléter ─────────────────────
def act_trous(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], a["matiere"], a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    x0 = MARGE + 80
    larg = W - 2 * MARGE - 160
    if a.get("intro"):
        fi = police("comicbd.ttf", 64)
        for l in couper(d, a["intro"], fi, larg):
            d.text((x0, haut + 10), l, font=fi, fill=VERT_FONCE)
            haut += 88
        haut += 10
    items = a["items"]
    cols = a["cols"]
    rangs = math.ceil(len(items) / cols)
    poids = [max(1.7 if haute(s) else 1 for s, _ in items[r * cols:(r + 1) * cols]) for r in range(rangs)]
    unite = (bas - haut) / sum(poids)
    col = larg / cols
    taille = min(taille_pour(d, s, 80, col - 50) for s, _ in items)
    # Les cases d'une ligne ne touchent pas celles de la ligne d'après.
    taille = min(taille, int(unite * 0.9 / 1.45))
    if max(poids) > 1:
        taille = min(taille, int((unite * 1.7 / 2 - 24) / 1.1))
    y = haut
    for r in range(rangs):
        cy = y + unite * poids[r] / 2
        for k, (s, reps) in enumerate(items[r * cols:(r + 1) * cols]):
            expr(d, x0 + k * col, cy, s, taille, rep=reps)
        y += unite * poids[r]


def h_trous(a):
    rangs = [a["items"][r * a["cols"]:(r + 1) * a["cols"]] for r in range(math.ceil(len(a["items"]) / a["cols"]))]
    return (200 + sum(290 if any(haute(s) for s, _ in rg) else 170 for rg in rangs)
            + (90 * math.ceil(len(a["intro"]) / 58) + 10 if a.get("intro") else 0) + (80 if a.get("rappel") else 0))


# ── ACTIVITÉ « choix » : j'entoure la bonne réponse ───────────────────────────
def act_choix(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], a["matiere"], a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    x0 = MARGE + 80
    larg = W - 2 * MARGE - 160
    ys = N.lignes(haut, bas, len(a["items"]))
    t_unif = min(taille_une_ligne(d, it[0], it[1], larg - (190 if len(it) > 3 else 0)) for it in a["items"])
    for it, cy in zip(a["items"], ys):
        q, options, bon = it[:3]
        dx = 0
        if len(it) > 3:  # un petit dessin à gauche (solide ou emoji)
            if it[3] in ("cube", "pave", "cylindre", "pyramide", "boule", "cone"):
                _solide(d, it[3], x0 + 80, cy, min(150, (bas - haut) / len(a["items"]) * 0.95))
            else:
                emoji(img, it[3], x0 + 80, cy, min(120, (bas - haut) / len(a["items"]) * 0.8))
            dx = 190
        ligne_choix(d, x0 + dx, cy, larg - dx, q, options, bon, taille=t_unif)


def h_choix(a):
    return 200 + 165 * len(a["items"]) + (80 if a.get("rappel") else 0)


def _solide(d, kind, cx, cy, s):
    if kind == "cone":
        r, h = s * 0.32, s * 0.62
        d.ellipse([cx - r, cy + h / 2 - r * 0.33, cx + r, cy + h / 2 + r * 0.33], outline=NAVY, width=7)
        d.line([(cx - r, cy + h / 2), (cx, cy - h / 2), (cx + r, cy + h / 2)], fill=NAVY, width=7)
    else:
        S6._solide(d, kind, cx, cy, s)


# ── ACTIVITÉ « tableau » (proportionnalité, fréquences) ──────────────────────
def act_tableau(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], a["matiere"], a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    x0 = MARGE + 70
    if a.get("intro"):
        fi = police("comicbd.ttf", 64)
        d.text((x0 + 10, haut + 10), a["intro"], font=fi, fill=VERT_FONCE)
        haut += 100
    extra = a.get("questions", [])
    rh = min(150, (bas - haut - 30 - 150 * len(extra)) / len(a["lignes"]))
    lab = a.get("lab", 560)
    larg = W - 2 * MARGE - 140
    n = len(a["lignes"][0][1])
    cw = (larg - lab) / n
    y = haut + 10
    fl = police("ariblk.ttf", 52)
    fv = police("ariblk.ttf", 66)
    for r, (titre, vals) in enumerate(a["lignes"]):
        d.rectangle([x0, y, x0 + lab, y + rh], fill=(241, 245, 249), outline=NAVY, width=5)
        morceaux = couper(d, titre, fl, lab - 40)
        yt = y + rh / 2 - (len(morceaux) - 1) * 30
        for m in morceaux:
            d.text((x0 + 20, yt), m, font=fl, fill=NAVY, anchor="lm")
            yt += 60
        for k, v in enumerate(vals):
            x = x0 + lab + k * cw
            cache = (r, k) in a["caches"]
            d.rectangle([x, y, x + cw, y + rh], fill=(255, 251, 220) if cache else BLANC, outline=NAVY, width=5)
            if not cache:
                d.text((x + cw / 2, y + rh / 2), fmt(v), font=fv, fill=NAVY, anchor="mm")
            elif corr():
                S6.ecrit_rouge(d, x + cw / 2, y + rh / 2, fmt(v), cw - 40, rh - 8)
        y += rh
    y += 30
    ys = N.lignes(y, bas, len(extra)) if extra else []
    for q, cy in zip(extra, ys):
        if isinstance(q, dict):
            ligne_choix(d, x0 + 10, cy, larg - 10, q["q"], q["options"], q["bon"])
        else:
            expr(d, x0 + 10, cy, q[0], taille_pour(d, q[0], 70, larg), rep=q[1])


def h_tableau(a):
    return (200 + 150 * len(a["lignes"]) + 40 + 150 * len(a.get("questions", []))
            + (100 if a.get("intro") else 0) + (80 if a.get("rappel") else 0))


# ── ACTIVITÉ « fig » : un dessin à gauche, des lignes à compléter à droite ────
def act_fig(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], a["matiere"], a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    xg = MARGE + 40
    lg = a.get("larg_dessin", 860)
    DESSINS[a["dessin"]](img, d, (xg, haut, xg + lg, bas), a["p"])
    xl = xg + lg + 50
    larg = W - MARGE - 50 - xl
    poids = [1.3 if isinstance(q, dict) else (1.8 if haute(q[0]) else 1) for q in a["lignes"]]
    unite = (bas - haut) / sum(poids)
    tl = min([taille_pour(d, q[0], 72, larg) for q in a["lignes"] if not isinstance(q, dict)] or [72])
    if any(not isinstance(q, dict) and "☐/☐" in q[0] for q in a["lignes"]):  # deux fractions à écrire ne se touchent pas
        tl = min(tl, int((unite * 1.8 / 2 - 26) / 1.1))
    y = haut
    for q, p in zip(a["lignes"], poids):
        cy = y + unite * p / 2
        if isinstance(q, dict):
            ligne_choix(d, xl, cy, larg, q["q"], q["options"], q["bon"], taille=56)
        else:
            expr(d, xl, cy, q[0], tl, rep=q[1])
        y += unite * p


def h_fig(a):
    lignes_h = sum(200 if isinstance(q, dict) else (280 if haute(q[0]) else 160) for q in a["lignes"])
    return 200 + max(a.get("h_dessin", 600), lignes_h) + (80 if a.get("rappel") else 0)


def _texte_dans(d, x0, x1, y, lignes_txt, taille=46, couleur=NAVY):
    f = police("arialbd.ttf", taille)
    for t in lignes_txt:
        texte_centre(d, t, (x0 + x1) / 2, y, f, couleur)
        y += taille * 1.3


def _lettre(d, p, t, dx, dy, couleur=NAVY):
    d.text((p[0] + dx, p[1] + dy), t, font=police("ariblk.ttf", 60), fill=couleur, anchor="mm")


def _angle_droit(d, p, u, v, t=42):
    """Le petit carré de l'angle droit en p, côtés dirigés par u et v (unitaires)."""
    a = (p[0] + u[0] * t, p[1] + u[1] * t)
    b = (p[0] + u[0] * t + v[0] * t, p[1] + u[1] * t + v[1] * t)
    cc = (p[0] + v[0] * t, p[1] + v[1] * t)
    d.line([a, b, cc], fill=NAVY, width=5)


def _arc_angle(d, v, p1, p2, r=70, couleur=ORANGE, texte=None, dist=None):
    a1 = math.degrees(math.atan2(p1[1] - v[1], p1[0] - v[0])) % 360
    a2 = math.degrees(math.atan2(p2[1] - v[1], p2[0] - v[0])) % 360
    if (a2 - a1) % 360 > 180:
        a1, a2 = a2, a1
    d.arc([v[0] - r, v[1] - r, v[0] + r, v[1] + r], a1, a2, fill=couleur, width=8)
    if texte:
        m = math.radians(a1 + ((a2 - a1) % 360) / 2)
        dd = dist or r + 62
        d.text((v[0] + dd * math.cos(m), v[1] + dd * math.sin(m)), texte, font=police("ariblk.ttf", 50),
               fill=couleur, anchor="mm")


def d_rectangle(img, d, box, p):
    """Triangle rectangle en A : AB horizontal, AC vertical, BC l'hypoténuse."""
    x0, y0, x1, y1 = box
    pad = 120
    s = min((x1 - x0 - 2 * pad) / p["ab"], (y1 - y0 - 2 * pad) / p["ac"])
    w, h = p["ab"] * s, p["ac"] * s
    A = ((x0 + x1) / 2 - w / 2, (y0 + y1) / 2 + h / 2)
    B, C = (A[0] + w, A[1]), (A[0], A[1] - h)
    d.polygon([A, B, C], fill=(240, 253, 250))
    d.line([A, B, C, A], fill=NAVY, width=8, joint="curve")
    if p.get("droit", True):
        _angle_droit(d, A, (1, 0), (0, -1))
    if p.get("angle_B"):
        _arc_angle(d, B, A, C, r=90, texte=None)
    _lettre(d, A, "A", -40, 30)
    _lettre(d, B, "B", 40, 30)
    _lettre(d, C, "C", -40, -30)
    fl = police("ariblk.ttf", 52)
    lab = p["labels"]
    if "AB" in lab:
        d.text(((A[0] + B[0]) / 2, A[1] + 50), lab["AB"], font=fl, fill=ORANGE if lab["AB"] == "?" else NAVY, anchor="mm")
    if "AC" in lab:
        d.text((A[0] - 25, (A[1] + C[1]) / 2), lab["AC"], font=fl, fill=ORANGE if lab["AC"] == "?" else NAVY, anchor="rm")
    if "BC" in lab:
        d.text(((B[0] + C[0]) / 2 + 30, (B[1] + C[1]) / 2 - 30), lab["BC"], font=fl,
               fill=ORANGE if lab["BC"] == "?" else NAVY, anchor="ld")


def d_thales(img, d, box, p):
    x0, y0, x1, y1 = box
    yb = y1 - 120 - 60 * len(p["donnees"])
    A = ((x0 + x1) / 2 - 60, y0 + 70)
    B, C = (x0 + 70, yb), (x1 - 50, yb)
    r = p["r"]
    M = (A[0] + r * (B[0] - A[0]), A[1] + r * (B[1] - A[1]))
    Nn = (A[0] + r * (C[0] - A[0]), A[1] + r * (C[1] - A[1]))
    d.polygon([A, B, C], fill=(240, 253, 250))
    d.line([A, B, C, A], fill=NAVY, width=8, joint="curve")
    d.line([M, Nn], fill=BLEU, width=9)
    for P_, t, dx, dy in [(A, "A", 0, -40), (B, "B", -30, 35), (C, "C", 30, 35), (M, "M", -40, -32), (Nn, "N", 40, -32)]:
        d.ellipse([P_[0] - 9, P_[1] - 9, P_[0] + 9, P_[1] + 9], fill=NAVY)
        _lettre(d, P_, t, dx, dy)
    _texte_dans(d, x0, x1, yb + 80, p["donnees"])


def d_para(img, d, box, p):
    x0, y0, x1, y1 = box
    yb = y1 - 110 - 58 * len(p["donnees"])
    dec = 150
    A, B = (x0 + 70, yb), (x1 - 70 - dec, yb)
    D, C = (A[0] + dec, y0 + 60), (B[0] + dec, y0 + 60)
    O = ((A[0] + C[0]) / 2, (A[1] + C[1]) / 2)
    d.polygon([A, B, C, D], fill=(240, 253, 250))
    N.pointilles(d, [A, C], GRIS, 6, tiret=24, trou=16)
    N.pointilles(d, [B, D], GRIS, 6, tiret=24, trou=16)
    d.line([A, B, C, D, A], fill=NAVY, width=8, joint="curve")
    d.ellipse([O[0] - 10, O[1] - 10, O[0] + 10, O[1] + 10], fill=ROUGE)
    for P_, t, dx, dy in [(A, "A", -30, 35), (B, "B", 30, 35), (C, "C", 30, -35), (D, "D", -30, -35), (O, "O", 0, -45)]:
        _lettre(d, P_, t, dx, dy, ROUGE if t == "O" else NAVY)
    _texte_dans(d, x0, x1, yb + 70, p["donnees"])


def d_triangle_angles(img, d, box, p):
    x0, y0, x1, y1 = box
    A, B = (x0 + 80, y1 - 62), (x1 - 60, y1 - 62)
    # C placé pour que les angles dessinés soient les VRAIS : si c'est trop haut, on
    # réduit tout le triangle (⛔ jamais l'écraser : 50° se lisait 37°).
    a, b = math.radians(p["A"]), math.radians(p["B"])
    haut_par_base = math.tan(a) * math.tan(b) / (math.tan(a) + math.tan(b))
    base = min(B[0] - A[0], (A[1] - y0 - 70) / haut_par_base)
    mil = (A[0] + B[0]) / 2
    A, B = (mil - base / 2, A[1]), (mil + base / 2, B[1])
    t = base * math.tan(b) / (math.tan(a) + math.tan(b))
    C = (A[0] + t, A[1] - t * math.tan(a))
    d.polygon([A, B, C], fill=(240, 253, 250))
    d.line([A, B, C, A], fill=NAVY, width=8, joint="curve")
    _arc_angle(d, A, B, C, texte=f"{p['A']}°", couleur=NAVY)
    _arc_angle(d, B, A, C, texte=f"{p['B']}°", couleur=NAVY)
    _arc_angle(d, C, A, B, texte="?", couleur=ORANGE)
    _lettre(d, A, "A", -40, 20)
    _lettre(d, B, "B", 40, 20)
    _lettre(d, C, "C", 0, -45)


def d_barres(img, d, box, p):
    x0, y0, x1, y1 = box
    gx0, gx1, gy0, gy1 = x0 + 120, x1 - 10, y0 + 70, y1 - 80
    vmax, pas = p["max"], p["pas"]
    Y = lambda v: gy1 - v / vmax * (gy1 - gy0)  # noqa: E731
    fl = police("arialbd.ttf", 38)
    d.text((x0 + 10, y0 + 5), p["unite"], font=police("arialbd.ttf", 40), fill=GRIS)
    v = 0
    while v <= vmax + 1e-9:
        d.line([(gx0, Y(v)), (gx1, Y(v))], fill=(200, 210, 225), width=3)
        if v % p["etiq"] == 0:
            d.text((gx0 - 14, Y(v)), fmt(v), font=fl, fill=NAVY, anchor="rm")
        v += pas
    n = len(p["barres"])
    bw = (gx1 - gx0) / n
    for i, (nom, val) in enumerate(p["barres"]):
        bx = gx0 + i * bw
        d.rectangle([bx + bw * 0.18, Y(val), bx + bw * 0.82, gy1], fill=(96, 165, 250), outline=NAVY, width=4)
        d.text((bx + bw / 2, gy1 + 16), nom, font=police("arialbd.ttf", 42), fill=NAVY, anchor="mt")
    d.line([(gx0, gy0 - 20), (gx0, gy1), (gx1, gy1)], fill=NAVY, width=6)


def d_graphe(img, d, box, p):
    x0, y0, x1, y1 = box
    gx0, gx1, gy0, gy1 = x0 + 120, x1 - 30, y0 + 100, y1 - 105
    xm, ym = p["xmax"], p["ymax"]
    X = lambda v: gx0 + v / xm * (gx1 - gx0)  # noqa: E731
    Y = lambda v: gy1 - v / ym * (gy1 - gy0)  # noqa: E731
    fl = police("arialbd.ttf", 38)
    for k in range(0, xm + 1):
        d.line([(X(k), gy0), (X(k), gy1)], fill=(200, 210, 225), width=3)
        d.text((X(k), gy1 + 14), str(k), font=fl, fill=NAVY, anchor="mt")
    for v in range(0, ym + 1, p["pas_y"]):
        d.line([(gx0, Y(v)), (gx1, Y(v))], fill=(200, 210, 225), width=3)
        if v % p["etiq_y"] == 0:
            d.text((gx0 - 14, Y(v)), str(v), font=fl, fill=NAVY, anchor="rm")
    d.line([(gx0, gy0 - 30), (gx0, gy1), (gx1 + 20, gy1)], fill=NAVY, width=6)
    d.text((x0 + 5, y0), p["y"], font=police("arialbd.ttf", 40), fill=GRIS)
    d.text((gx1 + 10, gy1 + 80), p["x"], font=police("arialbd.ttf", 40), fill=GRIS, anchor="rm")
    pts = [(X(a), Y(b)) for a, b in p["points"]]
    d.line(pts, fill=BLEU, width=10, joint="curve")
    for q in pts:
        d.ellipse([q[0] - 12, q[1] - 12, q[0] + 12, q[1] + 12], fill=BLEU)


def interp(points, x):
    for (a, b), (c_, e) in zip(points, points[1:]):
        if a <= x <= c_:
            return F(b) + (F(e) - b) * (F(x) - a) / (c_ - a)
    raise ValueError(x)


def antecedent(points, y):
    for (a, b), (c_, e) in zip(points, points[1:]):
        if min(b, e) <= y <= max(b, e) and b != e:
            return F(a) + (F(y) - b) * (c_ - a) / (F(e) - b)
    raise ValueError(y)


def d_tuiles(img, d, box, p):
    x0, y0, x1, y1 = box
    emoji(img, p["emoji"], (x0 + x1) / 2, y0 + 80, 130)
    _texte_dans(d, x0, x1, y0 + 170, couper(d, p["titre"], police("arialbd.ttf", 46), x1 - x0 - 40))
    n = len(p["valeurs"])
    tw = min(150, (x1 - x0 - 30) / n - 20)
    xx = (x0 + x1) / 2 - (n * (tw + 20) - 20) / 2
    cy = y0 + 330 + (y1 - y0 - 330) / 2 - 20
    for v in p["valeurs"]:
        d.rounded_rectangle([xx, cy - tw * 0.6, xx + tw, cy + tw * 0.6], radius=24, fill=(255, 247, 237),
                            outline=ORANGE, width=6)
        d.text((xx + tw / 2, cy), fmt(v), font=police("ariblk.ttf", round(tw * 0.42)), fill=NAVY, anchor="mm")
        xx += tw + 20


def d_sac(img, d, box, p):
    x0, y0, x1, y1 = box
    # Le sac est dessiné à part puis réduit : la légende tient DESSOUS, hors du sac.
    place = y1 - y0 - (70 if p.get("legende") else 0)
    tmp = Image.new("RGB", (500, 190 + 125 * math.ceil(sum(n for _, n in p["billes"]) / 3)), N.COULEUR_MATIERE["donnees"][1])
    S6.sac(ImageDraw.Draw(tmp), 250, tmp.height / 2, p["billes"])
    k = min(1, place / tmp.height)
    tmp = tmp.resize((round(tmp.width * k), round(tmp.height * k)), Image.LANCZOS)
    img.paste(tmp, (round((x0 + x1 - tmp.width) / 2), round(y0 + (place - tmp.height) / 2)))
    if p.get("legende"):
        _texte_dans(d, x0, x1, y1 - 62, [p["legende"]], taille=42, couleur=NAVY)


def d_emoji(img, d, box, p):
    x0, y0, x1, y1 = box
    emoji(img, p["emoji"], (x0 + x1) / 2, (y0 + y1) / 2 - 40, min(380, y1 - y0 - 140))
    if p.get("legende"):
        _texte_dans(d, x0, x1, y1 - 80, [p["legende"]], taille=44, couleur=GRIS)


DESSINS = {"rectangle": d_rectangle, "thales": d_thales, "para": d_para, "angles": d_triangle_angles,
           "barres": d_barres, "graphe": d_graphe, "tuiles": d_tuiles, "sac": d_sac, "emoji": d_emoji}


# ── ACTIVITÉ « figures » : aires et volumes, trois figures côte à côte ───────
def act_figures(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], a["matiere"], a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    n = len(a["figures"])
    col = (W - 2 * MARGE) / n
    fl = police("arialbd.ttf", 46)
    nmax = max(len(fg["q"]) for fg in a["figures"])
    for i, fg in enumerate(a["figures"]):
        cx = MARGE + col * (i + 0.5)
        nq = len(fg["q"])
        yq = bas - 115 * nq
        zone = (cx - col * 0.42, haut + 70, cx + col * 0.42, bas - 115 * nmax - 20)
        _figure(img, d, fg, zone, fl)
        for k, (t, v) in enumerate(fg["q"]):
            s = t.replace("☐", "☐", 1)
            tl = taille_pour(d, s, 62, col - 60)
            expr(d, cx - expr_largeur(d, s, tl) / 2, yq + 57 + k * 115, s, tl, rep=[v])


def _figure(img, d, fg, zone, fl):
    x0, y0, x1, y1 = zone
    k = fg["forme"]
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    if k in ("rect", "para", "tri"):
        lw, lh = fg["dessin"]
        s = min((x1 - x0 - 120) / lw, (y1 - y0 - 120) / lh)
        w, h = lw * s, lh * s
        xa, ya = cx - w / 2, cy + h / 2
        if k == "rect":
            pts = [(xa, ya), (xa + w, ya), (xa + w, ya - h), (xa, ya - h)]
        elif k == "para":
            dec = w * 0.25
            pts = [(xa, ya), (xa + w - dec, ya), (xa + w, ya - h), (xa + dec, ya - h)]
        else:
            pts = [(xa, ya), (xa + w, ya), (xa + w * 0.35, ya - h)]
        d.polygon(pts, fill=(255, 247, 237))
        d.line(pts + [pts[0]], fill=NAVY, width=7, joint="curve")
        bas_t = fg["cotes"]
        d.text(((pts[0][0] + pts[1][0]) / 2, ya + 16), bas_t[0], font=fl, fill=NAVY, anchor="mt")
        if k == "rect":
            d.text((xa + w + 14, ya - h / 2), bas_t[1], font=fl, fill=NAVY, anchor="lm")
        else:
            hx = pts[-1][0] if k == "para" else pts[2][0]
            N.pointilles(d, [(hx, ya - h), (hx, ya)], ROUGE, 6, tiret=18, trou=12)
            _angle_droit(d, (hx, ya), (1, 0), (0, -1), t=26)
            if k == "tri":
                d.text((hx + 12, ya - h * 0.25), bas_t[1], font=fl, fill=ROUGE, anchor="lm")
            else:
                d.text((hx + 12, ya - h / 2), bas_t[1], font=fl, fill=ROUGE, anchor="lm")
            if len(bas_t) > 2:  # les côtés obliques (pour le périmètre)
                p1, p2 = (pts[0], pts[-1]) if k == "para" else (pts[0], pts[2])
                d.text(((p1[0] + p2[0]) / 2 - 16, (p1[1] + p2[1]) / 2), bas_t[2], font=fl, fill=NAVY, anchor="rm")
                if k == "tri" and len(bas_t) > 3:
                    d.text(((pts[1][0] + pts[2][0]) / 2 + 16, (pts[1][1] + pts[2][1]) / 2), bas_t[3], font=fl,
                           fill=NAVY, anchor="lm")
    else:
        _solide(d, k, cx, cy - 22, min(x1 - x0, y1 - y0) * 0.8)
        _texte_dans(d, x0, x1, y1 - 50, fg["cotes"], taille=44)
    texte_centre(d, fg["nom"], cx, y0 - 62, police("ariblk.ttf", 46), VERT_FONCE)


def h_figures(a):
    return 200 + 500 + 115 * max(len(f["q"]) for f in a["figures"]) + (80 if a.get("rappel") else 0)


# ── ACTIVITÉ « repère » : lire et placer des points ───────────────────────────
def act_repere(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    m = a["m"]
    cc = min(80, (bas - haut - 30) / (2 * m))
    gx, gy = MARGE + 90, haut + (bas - haut - 2 * m * cc) / 2
    ox, oy = gx + m * cc, gy + m * cc
    for i in range(2 * m + 1):
        d.line([(gx + i * cc, gy), (gx + i * cc, gy + 2 * m * cc)], fill=(200, 210, 225), width=3)
        d.line([(gx, gy + i * cc), (gx + 2 * m * cc, gy + i * cc)], fill=(200, 210, 225), width=3)
    d.line([(gx - 10, oy), (gx + 2 * m * cc + 30, oy)], fill=NAVY, width=6)
    d.line([(ox, gy + 2 * m * cc + 10), (ox, gy - 30)], fill=NAVY, width=6)
    fl = police("arialbd.ttf", 34)
    for v in range(-m, m + 1):
        if v:
            d.text((ox + v * cc, oy + 8), fmt(v), font=fl, fill=GRIS, anchor="mt")
            d.text((ox - 8, oy - v * cc), fmt(v), font=fl, fill=GRIS, anchor="rm")
    d.text((ox - 8, oy + 8), "0", font=fl, fill=GRIS, anchor="rt")
    P = lambda x, y: (ox + x * cc, oy - y * cc)  # noqa: E731
    for nom, x, y, e in a["lire"]:
        q = P(x, y)
        emoji(img, e, q[0], q[1], cc * 0.95)
        d.text((q[0] + cc * 0.45, q[1] - cc * 0.45), nom, font=police("ariblk.ttf", 46), fill=NAVY, anchor="lb")
    if corr():
        for nom, x, y in a["placer"]:
            q = P(x, y)
            d.ellipse([q[0] - 14, q[1] - 14, q[0] + 14, q[1] + 14], fill=ROUGE_CORR)
            d.text((q[0] + 16, q[1] - 14), nom, font=police("ariblk.ttf", 46), fill=ROUGE_CORR, anchor="lb")
    xl = gx + 2 * m * cc + 110
    larg = W - MARGE - 50 - xl
    lignes_ = [(f"{nom}( ☐ ; ☐ )", [x, y]) for nom, x, y, _ in a["lire"]]
    rangs = math.ceil(len(lignes_) / 2)
    ys = N.lignes(haut, bas, rangs + 1)
    for i, (s, reps) in enumerate(lignes_):
        expr(d, xl + (i % 2) * larg / 2, ys[i // 2], s, 66, rep=reps)
    fq = police("ariblk.ttf", 60)
    t = "Je place :  " + "    ".join(f"{nom}({fmt(x)} ; {fmt(y)})" for nom, x, y in a["placer"])
    d.text((xl, ys[-1]), t, font=fq, fill=VERT_FONCE, anchor="lm")


def h_repere(a):
    return 200 + 2 * a["m"] * 85 + 60 + (80 if a.get("rappel") else 0)


# ── ACTIVITÉ « droite graduée » (relatifs, décimaux, fractions) ──────────────
def act_droite(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "nombres", a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    lo, hi, pas = F(a["de"]), F(a["a"]), F(a["pas"])
    x0, x1 = MARGE + 120, W - MARGE - 150
    cy = haut + min(150, (bas - haut) * 0.3)
    X = lambda v: x0 + (v - lo) / (hi - lo) * (x1 - x0)  # noqa: E731
    d.line([(x0 - 40, cy), (x1 + 60, cy)], fill=NAVY, width=8)
    d.polygon([(x1 + 95, cy), (x1 + 55, cy - 24), (x1 + 55, cy + 24)], fill=NAVY)
    n = int((hi - lo) / pas)
    fl = police("arialbd.ttf", 52)
    for i in range(n + 1):
        v = lo + i * pas
        grand = v.denominator == 1
        hh = 36 if grand else 20
        d.line([(X(v), cy - hh), (X(v), cy + hh)], fill=NAVY, width=7 if grand else 5)
        if grand:
            d.text((X(v), cy + 50), fmt(v), font=fl, fill=NAVY, anchor="mt")
    for nom, v in a["lire"]:
        v = F(v)
        d.ellipse([X(v) - 14, cy - 14, X(v) + 14, cy + 14], fill=BLEU)
        d.text((X(v), cy - 50), nom, font=police("ariblk.ttf", 60), fill=BLEU, anchor="ms")
    if corr():
        for nom, v in a["placer"]:
            v = F(v)
            d.ellipse([X(v) - 14, cy - 14, X(v) + 14, cy + 14], fill=ROUGE_CORR)
            d.text((X(v), cy - 50), nom, font=police("ariblk.ttf", 60), fill=ROUGE_CORR, anchor="ms")
    col = (W - 2 * MARGE - 160) / len(a["lire"])
    ylig = max(bas - 175, cy + 175)
    for k, (nom, v) in enumerate(a["lire"]):
        expr(d, MARGE + 80 + k * col, ylig, f"{nom} = ☐", 70, rep=[F(v)])
    fq = police("comicbd.ttf", 62)
    t = "Je place : " + "    ".join(f"{nom}({lab})" for (nom, _), lab in zip(a["placer"], a["placer_txt"]))
    d.text((MARGE + 80, bas - 45), t, font=fq, fill=VERT_FONCE, anchor="lm")


def h_droite(a):
    return 200 + 600 + (80 if a.get("rappel") else 0)


# ── ACTIVITÉ « translation » sur quadrillage ─────────────────────────────────
def act_translation(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "geometrie", a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    cols, rangs = a["cols"], a["rangs"]
    cc = min(110, (W - 2 * MARGE - 140) / cols, (bas - haut - 30) / rangs)
    gx = MARGE + (W - 2 * MARGE - cols * cc) / 2
    gy = haut + (bas - haut - rangs * cc) / 2
    d.rectangle([gx, gy, gx + cols * cc, gy + rangs * cc], fill=BLANC)
    dx, dy = a["vecteur"]
    for (x, y), coul in a["sprite"].items():
        d.rectangle([gx + x * cc, gy + y * cc, gx + (x + 1) * cc, gy + (y + 1) * cc], fill=S6.COULEURS[coul])
        if corr():
            d.rectangle([gx + (x + dx) * cc, gy + (y + dy) * cc, gx + (x + dx + 1) * cc, gy + (y + dy + 1) * cc],
                        fill=S6.COULEURS[coul])
    for i in range(cols + 1):
        d.line([(gx + i * cc, gy), (gx + i * cc, gy + rangs * cc)], fill=GRIS_LIGNE, width=4)
    for j in range(rangs + 1):
        d.line([(gx, gy + j * cc), (gx + cols * cc, gy + j * cc)], fill=GRIS_LIGNE, width=4)
    d.rectangle([gx, gy, gx + cols * cc, gy + rangs * cc], outline=NAVY, width=6)
    if corr():
        xs = [x for x, _ in a["sprite"]]
        ys_ = [y for _, y in a["sprite"]]
        d.rectangle([gx + (min(xs) + dx) * cc - 6, gy + (min(ys_) + dy) * cc - 6,
                     gx + (max(xs) + dx + 1) * cc + 6, gy + (max(ys_) + dy + 1) * cc + 6], outline=ROUGE_CORR, width=9)
    (ax, ay) = a["depart"]
    p0 = (gx + ax * cc, gy + ay * cc)
    p1 = (gx + (ax + dx) * cc, gy + (ay + dy) * cc)
    d.line([p0, p1], fill=ROUGE, width=12)
    ang = math.atan2(p1[1] - p0[1], p1[0] - p0[0])
    d.polygon([p1, (p1[0] - 50 * math.cos(ang - 0.45), p1[1] - 50 * math.sin(ang - 0.45)),
               (p1[0] - 50 * math.cos(ang + 0.45), p1[1] - 50 * math.sin(ang + 0.45))], fill=ROUGE)
    d.ellipse([p0[0] - 14, p0[1] - 14, p0[0] + 14, p0[1] + 14], fill=ROUGE)


def h_translation(a):
    return 220 + 110 * a["rangs"] + (80 if a.get("rappel") else 0)


# ── ACTIVITÉ « programme » : blocs façon Scratch, variable et si… sinon ──────
SCR = {"evenement": (255, 191, 0), "capteur": (92, 177, 214), "variable": (255, 140, 26),
       "controle": (255, 171, 25), "apparence": (153, 102, 255)}


def _blocs_haut(prog):
    """La hauteur du programme, en hauteurs de bloc."""
    t = 0
    for b in prog:
        t += (1.08 + _blocs_haut(b[2]) + 0.78 + _blocs_haut(b[3]) + 0.65) if b[0] == "si" else 1.08
    return t


def _un_bloc(d, x, y, parts, coul, s, chapeau=False):
    f = police("arialbd.ttf", round(s * 0.5))
    fonce = tuple(max(0, v - 45) for v in coul)
    w = 40
    for p in parts:
        w += (d.textlength(p[0], font=f) + 50 if isinstance(p, tuple) else d.textlength(p, font=f)) + 16
    if chapeau:
        d.ellipse([x, y - s * 0.36, x + s * 2.3, y + s * 0.55], fill=coul, outline=fonce, width=4)
    d.rounded_rectangle([x, y, x + w, y + s], radius=12, fill=coul, outline=fonce, width=4)
    if chapeau:
        d.rectangle([x + 4, y + 4, x + s * 2.25, y + s * 0.4], fill=coul)
    xx = x + 24
    for p in parts:
        if isinstance(p, tuple):
            lw = d.textlength(p[0], font=f) + 50
            d.rounded_rectangle([xx, y + s * 0.16, xx + lw, y + s * 0.84], radius=s * 0.34, fill=BLANC)
            d.text((xx + lw / 2, y + s / 2), p[0], font=f, fill=(70, 70, 80), anchor="mm")
            xx += lw + 16
        elif p == "drapeau":
            d.line([(xx + 8, y + s * 0.2), (xx + 8, y + s * 0.82)], fill=(30, 110, 40), width=7)
            d.polygon([(xx + 10, y + s * 0.22), (xx + 60, y + s * 0.36), (xx + 10, y + s * 0.52)], fill=(34, 170, 60))
            xx += 70
        else:
            d.text((xx, y + s / 2), p, font=f, fill=BLANC, anchor="lm")
            xx += d.textlength(p, font=f) + 16
    return w


def _dessine_prog(d, x, y, prog, s):
    for b in prog:
        if b[0] == "si":
            coul = SCR["controle"]
            fonce = tuple(max(0, v - 45) for v in coul)
            _un_bloc(d, x, y, ["si", (b[1],), "alors"], coul, s)
            y1 = _dessine_prog(d, x + s * 0.5, y + s + 8, b[2], s)
            d.rectangle([x, y + s - 6, x + s * 0.5, y1 + 4], fill=coul)
            d.rounded_rectangle([x, y1, x + s * 3, y1 + s * 0.7], radius=10, fill=coul, outline=fonce, width=4)
            d.text((x + 24, y1 + s * 0.35), "sinon", font=police("arialbd.ttf", round(s * 0.5)), fill=BLANC,
                   anchor="lm")
            y2 = _dessine_prog(d, x + s * 0.5, y1 + s * 0.7 + 8, b[3], s)
            d.rectangle([x, y1 + s * 0.7 - 4, x + s * 0.5, y2 + 4], fill=coul)
            d.rounded_rectangle([x, y2, x + s * 3, y2 + s * 0.55], radius=10, fill=coul, outline=fonce, width=4)
            d.line([(x + 2, y + s), (x + 2, y2 + s * 0.3)], fill=fonce, width=4)
            y = y2 + s * 0.55 + 10
        else:
            genre, parts = b
            _un_bloc(d, x, y, parts, SCR[genre], s, chapeau=(genre == "evenement"))
            y += s + 8
    return y


def joue(prog, reponse):
    """Exécute le programme pour une réponse : renvoie (variable, ce qui est dit)."""
    env = {"réponse": F(reponse)}
    dit = None
    for b in prog:
        if b[0] == "variable" and b[1][0] == "mettre":
            env[b[1][1][0]] = ev_env(b[1][3][0], env)
        elif b[0] == "si":
            cond = b[1].replace("=", "==") if "<" not in b[1] and ">" not in b[1] else b[1]
            branche = b[2] if ev_bool(cond, env) else b[3]
            for g, parts in branche:
                t = parts[1][0]
                dit = t.strip("« »") if t.startswith("«") else fmt(ev_env(t, env))
    return env, dit


def ev_env(s, env):
    noms = sorted(env, key=len, reverse=True)
    e = s
    for k in noms:
        e = e.replace(k, f"({fmt(env[k])})")
    return ev(e.replace("(−", "(0 − "))


def ev_bool(s, env):
    for op in ("==", ">", "<"):
        if op in s:
            g, dr = s.split(op)
            vg, vd = ev_env(g.strip(), env), ev_env(dr.strip(), env)
            return {"==": vg == vd, ">": vg > vd, "<": vg < vd}[op]
    raise ValueError(s)


def act_programme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "algo", a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    yq = bas - (110 if a.get("question") else 0)
    s = min(104, (yq - haut - 40) / (_blocs_haut(a["prog"]) + 0.45))
    _dessine_prog(d, MARGE + 60, haut + s * 0.45, a["prog"], s)
    # Le tableau des essais, à droite.
    xt = W - MARGE - 60 - a.get("larg_tab", 760)
    lt = a.get("larg_tab", 760)
    var = a["variable"]
    titres = ["Je tape", var, "Il dit"]
    cws = [lt * 0.25, lt * 0.3, lt * 0.45]
    n = len(a["essais"]) + 1
    rh = min(130, (yq - haut - 20) / n)
    ytab = haut + (yq - haut - n * rh) / 2
    ft = police("ariblk.ttf", 38)
    fv = police("ariblk.ttf", 60)
    for r in range(n):
        x = xt
        for k in range(3):
            fill = (241, 245, 249) if r == 0 else (BLANC if k == 0 else (255, 251, 220))
            d.rectangle([x, ytab + r * rh, x + cws[k], ytab + (r + 1) * rh], fill=fill, outline=NAVY, width=5)
            cxx, cyy = x + cws[k] / 2, ytab + r * rh + rh / 2
            if r == 0:
                d.text((cxx, cyy), titres[k], font=ft, fill=NAVY, anchor="mm")
            else:
                e = a["essais"][r - 1]
                env, dit = joue(a["prog"], e)
                if k == 0:
                    d.text((cxx, cyy), fmt(e), font=fv, fill=NAVY, anchor="mm")
                elif corr():
                    S6.ecrit_rouge(d, cxx, cyy, fmt(env[var]) if k == 1 else dit, cws[k] - 30, rh - 30)
            x += cws[k]
    if a.get("question"):
        q, rep = a["question"]
        expr(d, MARGE + 60, bas - 50, q, taille_pour(d, q, 66, W - 2 * MARGE - 120, "comicbd.ttf"), rep=rep,
             nom="comicbd.ttf")


def h_programme(a):
    return 200 + 104 * (_blocs_haut(a["prog"]) + 0.45) + 40 + (110 if a.get("question") else 0) + (80 if a.get("rappel") else 0)


def premier_qui_donne(prog, voulu, de=0, a=100):
    """La réponse à taper pour que le lutin dise `voulu` (cherchée, pas devinée)."""
    for k in range(de, a + 1):
        if joue(prog, k)[1] == voulu:
            return k
    raise ValueError(voulu)


# ── ACTIVITÉ « problème » ─────────────────────────────────────────────────────
def act_probleme(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], a.get("matiere", "probleme"), a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        bas -= 80
        rappel(d, a["rappel"], bas + 10)
    ft = police("comicbd.ttf", 66)
    x0 = MARGE + 80
    larg = W - 2 * MARGE - 160
    morceaux = couper(d, a["texte"], ft, larg)
    y = haut + 10
    for l in morceaux:
        d.text((x0, y), l, font=ft, fill=NAVY)
        y += 86
    ys = N.lignes(y + 10, bas, len(a["lignes"]))
    for (s, reps), cy in zip(a["lignes"], ys):
        expr(d, x0, cy, s, taille_pour(d, s, 72, larg), rep=reps)


def h_probleme(a):
    return 200 + 90 * math.ceil(len(a["texte"]) / 52) + 30 + 175 * len(a["lignes"]) + (80 if a.get("rappel") else 0)


N.ACTIVITES.update({
    "q4_trous": (act_trous, h_trous),
    "q4_choix": (act_choix, h_choix),
    "q4_tableau": (act_tableau, h_tableau),
    "q4_fig": (act_fig, h_fig),
    "q4_figures": (act_figures, h_figures),
    "q4_repere": (act_repere, h_repere),
    "q4_droite": (act_droite, h_droite),
    "q4_translation": (act_translation, h_translation),
    "q4_programme": (act_programme, h_programme),
    "q4_probleme": (act_probleme, h_probleme),
})


# ── LES CONSTRUCTEURS ─────────────────────────────────────────────────────────
def trous(matiere, picto, consigne, *items, cols=2, intro=None, rappel=None):
    return {"type": "q4_trous", "matiere": matiere, "picto": picto, "consigne": consigne, "items": list(items),
            "cols": cols, "intro": intro, "rappel": rappel}


def choix(matiere, picto, consigne, *items, rappel=None):
    return {"type": "q4_choix", "matiere": matiere, "picto": picto, "consigne": consigne, "items": list(items),
            "rappel": rappel}


def tableau(matiere, picto, consigne, lignes_, caches, questions=(), intro=None, rappel=None, lab=560):
    return {"type": "q4_tableau", "matiere": matiere, "picto": picto, "consigne": consigne, "lignes": lignes_,
            "caches": set(caches), "questions": list(questions), "intro": intro, "rappel": rappel, "lab": lab}


def fig(matiere, picto, consigne, dessin, p, *lignes_, rappel=None, h_dessin=600, larg_dessin=860):
    return {"type": "q4_fig", "matiere": matiere, "picto": picto, "consigne": consigne, "dessin": dessin, "p": p,
            "lignes": list(lignes_), "rappel": rappel, "h_dessin": h_dessin, "larg_dessin": larg_dessin}


def figures(matiere, picto, consigne, *f, rappel=None):
    return {"type": "q4_figures", "matiere": matiere, "picto": picto, "consigne": consigne, "figures": list(f),
            "rappel": rappel}


def Q(q, options, bon):
    """Une question à choix dans une figure ou un tableau."""
    return {"q": q, "options": options, "bon": bon}


def probleme(picto, texte, *lignes_, consigne="Je lis, je calcule, je réponds.", matiere="probleme", rappel=None):
    return {"type": "q4_probleme", "picto": picto, "texte": texte, "lignes": list(lignes_), "consigne": consigne,
            "matiere": matiere, "rappel": rappel}


# Pour les blocs : DRAPEAU, DEMANDER(q), METTRE(var, expr), SI(cond, alors, sinon), DIRE(t).
DRAPEAU = ("evenement", ["quand", "drapeau", "est cliqué"])
def DEMANDER(q): return ("capteur", ["demander", (q,), "et attendre"])
def METTRE(v, e): return ("variable", ["mettre", (v,), "à", (e,)])
def DIRE(t): return ("apparence", ["dire", (t,)])
def SI(cond, alors, sinon): return ("si", cond, [alors], [sinon])


def programme(consigne, variable, essais, *prog, question=None, rappel=None, picto="🐱"):
    return {"type": "q4_programme", "consigne": consigne, "variable": variable, "essais": list(essais),
            "prog": list(prog), "question": question, "rappel": rappel, "picto": picto}


# ── LES 16 NIVEAUX (4 mondes × 4) ─────────────────────────────────────────────
MONDES = {1: ("Musique", "🎧"), 2: ("Jeux vidéo", "🎮"), 3: ("Basket", "🏀"), 4: ("Surf à La Réunion", "🏄")}
NPM = 4          # niveaux par monde ; le dernier de chaque monde est le boss
NB_MONDES = len(MONDES)


def NIV(monde, niveau, succes, *acts):
    return {"sem": monde, "jour": niveau, "succes": succes, "activites": list(acts)}


def numero(jour):
    return (jour["sem"] - 1) * NPM + jour["jour"]


# Les données des activités (les réponses rouges en sont CALCULÉES).
ECOUTE = [("Lun", 60), ("Mar", 90), ("Mer", 120), ("Jeu", 45), ("Ven", 105), ("Sam", 150), ("Dim", 180)]
BATTERIE = [(0, 100), (2, 80), (4, 60), (6, 30), (8, 10)]
MAREE = [(0, 20), (2, 50), (4, 80), (6, 70), (8, 30)]          # hauteur d'eau à Saint-Leu (cm)
PO = {"o": 0, "ko": 3, "Mo": 6, "Go": 9}


def conv(q, de, vers):
    return F(q) * F(10) ** (PO[de] - PO[vers])


def pct(p, n):
    return F(p) * n / 100


POINTS = [12, 16, 13, 18, 16]                 # mes points sur 5 matchs de basket
STUDIO = "10 + 2x"
STUDIO_PRIX = 24
BILLET, PREVENTE = 120, 30
GAIN, RATIO = 150, (2, 3)
ECOUTE_EUR = F(4, 1000)                       # ce que rapporte une écoute (€)
TIRS, PANIERS = 20, 12
LOOT = [("rouge", 2), ("bleue", 4), ("jaune", 3)]
PIECE = [(10, 7), (100, 56), (1000, 498)]
PROG_HACK = [DRAPEAU, DEMANDER("Ton code ?"), METTRE("résultat", "réponse × 3 − 4"),
             SI("résultat > 20", DIRE("« Accès OK »"), DIRE("« Refusé »"))]
PROG_CASIER = [DRAPEAU, DEMANDER("Un nombre ?"), METTRE("code", "(réponse + 3) × 2"),
               SI("code = 20", DIRE("« Ouvert ! »"), DIRE("code"))]
CODE_FINAL = [("2x + 3", 11), ("3x − 4", 2), ("4(x − 1)", 20)]


OPTS_398 = [fmt(800), fmt(8000), fmt(80000)]


def nb_billes(coul):
    return sum(n for c_, n in LOOT if c_ == coul)


TOTAL_LOOT = sum(n for _, n in LOOT)
HAUTE = max(MAREE, key=lambda p: p[1])


JOURS = [
    # ── Monde 1 : musique ──
    # ordre_grandeur (préfixes) ; stat_donnee (diagramme) ; prop_proportionnalite (tableau)
    NIV(1, 1, "le mélomane",
        trous("grandeurs", "💾", "ko, Mo, Go : la mémoire de ma playlist.",
              ("1 ko = ☐ octets", [conv(1, "ko", "o")]), ("1 Go = ☐ Mo", [conv(1, "Go", "Mo")]),
              ("4 000 Mo = ☐ Go", [conv(4000, "Mo", "Go")]), ("1 Go = 10^☐ octets", [PO["Go"]]),
              rappel="Rappel : kilo = mille, méga = un million, giga = un milliard."),
        fig("donnees", "📊", "Mon temps d'écoute de la semaine.", "barres",
            {"barres": ECOUTE, "max": 180, "pas": 15, "etiq": 30, "unite": "minutes"},
            ("Le jour record : ▭", [max(ECOUTE, key=lambda b: b[1])[0]]),
            ("Total : ☐ min", [sum(v for _, v in ECOUTE)]),
            ("Plus de 100 min : ☐ jours", [sum(1 for _, v in ECOUTE if v > 100)]),
            rappel="Rappel : je lis le haut de chaque barre sur l'axe de gauche (une ligne = 15 min).",
            h_dessin=640, larg_dessin=1150),
        tableau("grandeurs", "🎧", "En streaming, 1 min de son = 2 Mo.",
                [("Durée (min)", [1, 5, 10, 30, 50]), ("Taille (Mo)", [2 * k for k in (1, 5, 10, 30, 50)])],
                caches=[(1, 1), (1, 2), (1, 3), (0, 4)],
                rappel="Rappel : je multiplie par 2 pour descendre, je divise par 2 pour monter.")),
    # prop_pourcentages (calcul mental) ; fonction_dependance (graphique) ; puissance_ecriture
    NIV(1, 2, "le DJ",
        trous("grandeurs", "🔊", "Les pourcentages de tête.",
              ("10 % de 80 = ☐", [pct(10, 80)]), ("20 % de 80 = ☐", [pct(20, 80)]),
              ("50 % de 30 = ☐", [pct(50, 30)]), ("25 % de 60 = ☐", [pct(25, 60)]),
              ("5 % de 200 = ☐", [pct(5, 200)]), ("200 % de 7 = ☐", [pct(200, 7)]),
              rappel="Rappel : 10 % = je divise par 10 ; 20 % = deux fois 10 % ; 50 % = la moitié."),
        fig("donnees", "📉", "La batterie de mon casque sur la journée.", "graphe",
            {"points": BATTERIE, "xmax": 8, "ymax": 100, "pas_y": 10, "etiq_y": 20, "x": "heures",
             "y": "batterie (%)"},
            ("Au bout de 4 h : ☐ %", [interp(BATTERIE, 4)]),
            ("Elle est à 30 % au bout de ☐ h", [antecedent(BATTERIE, 30)]),
            ("De 4 h à 6 h, elle perd ☐ points", [interp(BATTERIE, 4) - interp(BATTERIE, 6)]),
            rappel="Rappel : je pars de l'axe du bas, je monte jusqu'à la courbe, je lis à gauche.",
            h_dessin=700, larg_dessin=1050),
        trous("nombres", "⚡", "Je calcule les puissances.",
              c("2^3"), c("10^4"), c("(−2)^2"), c("−2^2"), c("10^−2"), c("5^0"),
              rappel="Rappel : 2³ = 2 × 2 × 2 ; 10 puissance −2 = 1 ÷ 100 ; −2² = −(2 × 2).")),
    # litteral_expression (substituer, réduire) ; equation_resolution ; fraction_nombre
    NIV(1, 3, "le producteur",
        trous("algebre", "🎙️", "Je calcule et je réduis.",
              (f"x = 3 : {STUDIO} = ☐", [ev(STUDIO, x=3)]), (f"x = 7 : {STUDIO} = ☐", [ev(STUDIO, x=7)]),
              ("3x + 5x = ☐x", list(lin("3x + 5x")[:1])), ("7a − 2a = ☐a", list(lin("7a − 2a", "a")[:1])),
              ("4x + 3 + 2x = ☐x + ☐", list(lin("4x + 3 + 2x"))),
              intro=f"Le studio : 10 € + 2 € de l'heure. Prix : {STUDIO}",
              rappel="Rappel : 2x = 2 × x. Je regroupe les x ensemble, les nombres ensemble."),
        trous("algebre", "🧩", "Je résous les équations.",
              ("x + 7 = 15 → x = ☐", [resout("x + 7", 15)]), ("3x = 24 → x = ☐", [resout("3x", 24)]),
              ("5x − 3 = 12 → x = ☐", [resout("5x − 3", 12)]),
              (f"{STUDIO} = {STUDIO_PRIX} → 2x = ☐ → x = ☐",
               [STUDIO_PRIX - lin(STUDIO)[1], resout(STUDIO, STUDIO_PRIX)]),
              cols=1, rappel="Rappel : j'enlève (ou j'ajoute) la même chose des deux côtés, puis je divise."),
        trous("fractions", "🎼", "Je simplifie au maximum, j'écris autrement.",
              cf("12/18"), cf("15/20"), c("3/4"), ("2/5 = ☐/10", [F(2, 5) * 10]),
              rappel="Rappel : simplifier, c'est diviser en haut et en bas par le même nombre.")),
    # Boss : prop_pourcentages (coefficient) ; prop_ratio ; grandeurs (revenus par écoute)
    NIV(1, 4, "la tête d'affiche",
        trous("grandeurs", "🎤", f"Le billet de concert à {BILLET} € : −{PREVENTE} % en prévente.",
              (f"30 % de {BILLET} = ☐ €", [pct(PREVENTE, BILLET)]),
              ("Prix en prévente : ☐ €", [BILLET - pct(PREVENTE, BILLET)]),
              ("Baisser de 30 % = × ☐", [1 - F(PREVENTE, 100)]), ("Augmenter de 10 % = × ☐", [1 + F(10, 100)]),
              rappel="Rappel : baisser de 20 %, il reste 80 %, donc × 0,8."),
        trous("probleme", "🎸", "Je partage selon un ratio.",
              ("Nombre de parts : ☐", [sum(RATIO)]), ("Une part : ☐ €", [F(GAIN, sum(RATIO))]),
              ("Léa : ☐ €", [F(GAIN, sum(RATIO)) * RATIO[0]]), ("Sam : ☐ €", [F(GAIN, sum(RATIO)) * RATIO[1]]),
              intro=f"Le duo Léa et Sam gagne {GAIN} €, ratio {RATIO[0]} : {RATIO[1]}.",
              rappel="Rappel : ratio 2 : 3 → 2 parts pour Léa, 3 parts pour Sam."),
        trous("grandeurs", "💸", "Une écoute rapporte 0,004 € à l'artiste.",
              ("1 000 écoutes = ☐ €", [ECOUTE_EUR * 1000]),
              ("1 million d'écoutes = ☐ €", [ECOUTE_EUR * 10 ** 6]),
              ("Pour gagner 100 € : ☐ écoutes", [100 / ECOUTE_EUR]),
              cols=1, rappel="Rappel : 100 × 0,004 = 0,4. Pour 100 €, je divise : 100 ÷ 0,004.")),

    # ── Monde 2 : jeux vidéo ──
    # relatif_operation (points de vie) ; reperage (repère du plan) ; proba_experience
    NIV(2, 1, "le gamer",
        trous("nombres", "❤️", "Points de vie : je calcule avec les relatifs.",
              c("(−3) + 5"), c("(−8) + 3"), c("7 − (−2)"), c("(−6) − 4"), c("(−4) × (−5)"), c("12 ÷ (−3)"),
              rappel="Rappel : 7 − (−2) = 7 + 2. Moins par moins donne plus."),
        {"type": "q4_repere", "consigne": "La carte du jeu : où sont les joueurs ?", "picto": "📍", "m": 4,
         "lire": [("A", 3, 2, "🎮"), ("B", -3, 1, "👾"), ("C", -2, -3, "🧟"), ("D", 2, -4, "🏁")],
         "placer": [("E", 1, 3), ("F", -4, -1)],
         "rappel": "Rappel : d'abord l'abscisse (→), puis l'ordonnée (↑)."},
        fig("donnees", "🎁", "La loot box : je tire un objet au hasard.", "sac",
            {"billes": LOOT, "legende": "jaune = légendaire"},
            ("P(jaune) = ☐/☐", [nb_billes("jaune"), TOTAL_LOOT]),
            ("P(pas rouge) = ☐/☐", [TOTAL_LOOT - nb_billes("rouge"), TOTAL_LOOT]),
            Q("Tirer une verte est :", ["impossible", "possible", "certain"], 0 if nb_billes("verte") == 0 else 1),
            rappel="Rappel : probabilité = cas favorables ÷ cas possibles.", h_dessin=720, larg_dessin=700)),
    # puissance_ecriture (notation scientifique) ; ordre_grandeur ; sym_transformation (translation)
    NIV(2, 2, "le speedrunner",
        trous("nombres", "🚀", "La notation scientifique.",
              ("45 000 = 4,5 × 10^☐", [4]), ("300 000 000 = 3 × 10^☐", [8]), ("0,002 = 2 × 10^☐", [-3]),
              c("6 × 10^3"), ("10^3 × 10^2 = 10^☐", [3 + 2]),
              cols=2, rappel="Rappel : 10 puissance 4 = 10 000 (4 zéros) ; 10 puissance −3 = 0,001."),
        choix("nombres", "🔭", "Les ordres de grandeur : j'entoure.",
              ("Un virus mesure environ", ["100 nm", "100 m", "100 km"], 0),
              ("398 × 21 ≈", OPTS_398, OPTS_398.index(fmt(400 * 20))),
              ("Nombre d'habitants sur Terre :", ["8 millions", "8 milliards"], 1),
              ("1 nanomètre (nm) =", ["un milliardième de m", "mille m"], 0),
              rappel="Rappel : milli = un millième ; micro = un millionième ; nano = 1 000 fois plus petit que micro."),
        {"type": "q4_translation", "consigne": "Je fais glisser le vaisseau en suivant la flèche.", "picto": "🕹️",
         "cols": 16, "rangs": 6, "vecteur": (9, 1), "depart": (1, 5),
         "sprite": {(1, 2): "violet", (2, 1): "violet", (2, 2): "violet", (2, 3): "violet", (3, 2): "jaune",
                    (4, 2): "violet", (3, 1): "rouge", (3, 3): "rouge"},
         "rappel": "Rappel : chaque carreau du vaisseau avance comme la flèche (9 à droite, 1 en bas)."}),
    # prop_echelle (agrandissement) ; proba_frequence ; litteral_distributivite
    NIV(2, 3, "le stratège",
        trous("grandeurs", "🖼️", "J'agrandis ma capture d'écran : rapport 2.",
              ("Nouvelle image : ☐ cm sur ☐ cm", [10 * 2, 15 * 2]),
              ("Aire : ☐ cm² avant, ☐ cm² après", [10 * 15, (10 * 2) * (15 * 2)]),
              ("L'aire est multipliée par ☐", [F((10 * 2) * (15 * 2), 10 * 15)]),
              cols=1, intro="Ma capture fait 10 cm sur 15 cm. Je l'imprime × 2.",
              rappel="Rappel : longueurs × 3 → aires × 3 × 3 = × 9."),
        tableau("donnees", "🪙", "Le jeu lance une pièce : la fréquence de pile.",
                [("Lancers", [n for n, _ in PIECE]), ("Pile", [p for _, p in PIECE]),
                 ("Fréquence", [F(p, n) for n, p in PIECE])],
                caches=[(2, 0), (2, 1), (2, 2)],
                questions=[Q("Plus je lance, plus elle s'approche de :", ["0,2", "0,5", "0,9"],
                             ["0,2", "0,5", "0,9"].index(fmt(F(1, 2))))],
                rappel="Rappel : fréquence = nombre de pile ÷ nombre de lancers.", lab=440),
        trous("algebre", "🧮", "Je développe.",
              ("3(x + 4) = ☐x + ☐", list(lin("3(x + 4)"))),
              ("5(2x − 1) = ☐x − ☐", [lin("5(2x − 1)")[0], -lin("5(2x − 1)")[1]]),
              ("(x + 2)(x + 3) = x^2 + ☐x + ☐", list(quad("(x + 2)(x + 3)")[1:])),
              ("(x + 1)(x + 4) = x^2 + ☐x + ☐", list(quad("(x + 1)(x + 4)")[1:])),
              cols=1, rappel="Rappel : 3(x + 4) = 3 × x + 3 × 4. Chaque terme multiplie chaque terme.")),
    # Boss : divisibilite ; nombre_premier ; algo_programmation
    NIV(2, 4, "le hacker",
        choix("nombres", "🔐", "Vrai ou faux ? J'entoure.",
              ("471 est divisible par 3.", ["vrai", "faux"], oui_non(471 % 3 == 0)),
              ("2 035 est divisible par 2.", ["vrai", "faux"], oui_non(2035 % 2 == 0)),
              ("23 est un nombre premier.", ["vrai", "faux"], oui_non(premier(23))),
              ("91 est un nombre premier.", ["vrai", "faux"], oui_non(premier(91))),
              rappel="Rappel : divisible par 3 si la somme des chiffres l'est. Premier : 2 diviseurs, 1 et lui."),
        trous("nombres", "🔢", "Je divise, je décompose en facteurs premiers.",
              ("47 = 6 × ☐ + ☐", list(divmod(47, 6))), ("100 = 7 × ☐ + ☐", list(divmod(100, 7))),
              ("60 = 2 × 2 × ☐ × ☐", facteurs(60)[2:]), ("42 = 2 × ☐ × ☐", facteurs(42)[1:]),
              ("Diviseurs de 18 : ▭", [diviseurs(18)]),
              rappel="Rappel : 50 ÷ 8 → 8 × 6 = 48, il reste 2."),
        programme("Le mot de passe : je joue le programme.", "résultat", [5, 8, 10], *PROG_HACK,
                  rappel="Rappel : > veut dire « plus grand que ». 20 > 20 est faux !", picto="💻")),

    # ── Monde 3 : basket ──
    # prop_pourcentages (réussite) + litteral_expression (points) ; stat_statistique ; grandeur_composee
    NIV(3, 1, "le shooteur",
        trous("grandeurs", "🏀", "Mes tirs et mes points.",
              (f"{PANIERS} tirs réussis sur {TIRS} = ☐ %", [F(PANIERS, TIRS) * 100]),
              ("9 lancers francs sur 10 = ☐ %", [F(9, 10) * 100]),
              ("60 % de réussite sur 30 tirs = ☐ paniers", [pct(60, 30)]),
              ("2 paniers à 3 pts, 5 à 2 pts, 4 lancers francs = ☐ pts", [2 * 3 + 5 * 2 + 4 * 1]),
              cols=1, rappel="Rappel : 7 sur 20 = 7 ÷ 20 = 0,35 = 35 %."),
        fig("donnees", "📋", "Mes points sur 5 matchs.", "tuiles",
            {"emoji": "⛹️", "titre": "Points marqués à chaque match", "valeurs": POINTS},
            ("Moyenne : ☐ pts", [F(sum(POINTS), len(POINTS))]),
            ("Médiane : ☐ pts", [sorted(POINTS)[len(POINTS) // 2]]),
            ("Étendue : ☐ pts", [max(POINTS) - min(POINTS)]),
            rappel="Rappel : médiane = je range dans l'ordre, je prends celle du milieu.",
            h_dessin=600, larg_dessin=1000),
        trous("grandeurs", "⏱️", "Vitesses et unités.",
              ("100 m en 10 s : ☐ m/s", [F(100, 10)]), ("60 km en 2 h : ☐ km/h", [F(60, 2)]),
              ("1 m² = ☐ cm²", [100 * 100]), ("2 h 30 min = ☐ min", [2 * 60 + 30]),
              intro="vitesse = distance ÷ durée",
              rappel="Rappel : 1 m = 100 cm, donc 1 m² = 100 × 100 cm².")),
    # pythagore_theoreme ; aire_perimetre + aire_surface ; sym_transformation (symétrie centrale)
    NIV(3, 2, "le meneur",
        fig("geometrie", "📐", "Je traverse le gymnase en diagonale.", "rectangle",
            {"ab": 4, "ac": 3, "labels": {"AB": "40 m", "AC": "30 m", "BC": "?"}},
            ("BC^2 = AB^2 + AC^2", []),
            ("BC^2 = 40^2 + 30^2 = ☐", [ev("40^2 + 30^2")]),
            ("BC = ☐ m", [int(math.isqrt(int(ev("40^2 + 30^2"))))]),
            rappel="Rappel : Pythagore, le carré du grand côté = la somme des carrés des deux autres.",
            h_dessin=500, larg_dessin=900),
        figures("grandeurs", "📏", "Périmètres et aires.",
                {"nom": "Rectangle", "forme": "rect", "dessin": (8, 5), "cotes": ["8 cm", "5 cm"],
                 "q": [("P = ☐ cm", 2 * (8 + 5)), ("A = ☐ cm²", 8 * 5)]},
                {"nom": "Parallélogramme", "forme": "para", "dessin": (6, 4), "cotes": ["6 cm", "4 cm"],
                 "q": [("A = ☐ cm²", 6 * 4)]},
                {"nom": "Triangle", "forme": "tri", "dessin": (6, 4), "cotes": ["6 cm", "4 cm"],
                 "q": [("A = ☐ cm²", F(6 * 4, 2))]},
                rappel="Rappel : parallélogramme = base × hauteur ; triangle = base × hauteur ÷ 2."),
        S6.symetrie("b....", "bb...", "bbbbj", "rrrrr")),
    # trigo_cosinus ; triangle_figure (angles, inégalité triangulaire) ; fraction_calcul
    NIV(3, 3, "le pivot",
        fig("geometrie", "🏟️", "La rampe d'accès du gymnase : le cosinus.", "rectangle",
            {"ab": 4, "ac": 3, "angle_B": True, "labels": {"AB": "4 m", "BC": "5 m"}},
            ("cos B = côté adjacent ÷ hypoténuse", []),
            ("cos B = ☐/☐ = ☐", [4, 5, F(4, 5)]),
            ("Angle B ≈ ☐ °", [round(math.degrees(math.acos(4 / 5)))]),
            rappel="Rappel : l'hypoténuse est en face de l'angle droit. À la calculatrice : touche Arccos.",
            h_dessin=560, larg_dessin=820),
        fig("geometrie", "📐", "Le triangle : angles et longueurs.", "angles", {"A": 50, "B": 60},
            ("Angle C = ☐ °", [180 - 50 - 60]),
            Q("3, 4 et 9 cm : constructible ?", ["oui", "non"], oui_non(3 + 4 > 9)),
            Q("5, 6 et 8 cm : constructible ?", ["oui", "non"], oui_non(5 + 6 > 8)),
            rappel="Rappel : les 3 angles font 180°. Le grand côté < la somme des deux autres.",
            h_dessin=560, larg_dessin=820),
        trous("fractions", "🍕", "Je calcule avec les fractions.",
              cf("1/4 + 2/4"), cf("1/2 + 1/4"), cf("2/3 + 1/6"), cf("2/3 × 3/5"),
              rappel="Rappel : pour +, même dénominateur ; pour ×, haut × haut, bas × bas. Je simplifie à la fin.")),
    # Boss : litteral_identite_remarquable ; litteral_factorisation ; equation_resolution (problème)
    NIV(3, 4, "le MVP",
        trous("algebre", "🏆", "Les identités remarquables.",
              ("(3 + 2)^2 = ☐   mais   3^2 + 2^2 = ☐", [ev("(3 + 2)^2"), ev("3^2 + 2^2")]),
              ("(x + 3)^2 = x^2 + ☐x + ☐", list(quad("(x + 3)^2")[1:])),
              ("(x − 5)^2 = x^2 − ☐x + ☐", [-quad("(x − 5)^2")[1], quad("(x − 5)^2")[2]]),
              ("(x + 4)(x − 4) = x^2 − ☐", [-quad("(x + 4)(x − 4)")[2]]),
              cols=1, rappel="Rappel : (a + b)² n'est pas a² + b² : il manque 2ab !"),
        trous("algebre", "💼", "Je factorise.",
              ("6x + 9 = 3(☐x + ☐)", [v / 3 for v in lin("6x + 9")]),
              ("10x − 15 = 5(☐x − ☐)", [lin("10x − 15")[0] / 5, -lin("10x − 15")[1] / 5]),
              ("x^2 + 5x = x(x + ☐)", [quad("x^2 + 5x")[1]]),
              ("x^2 − 9 = (x − 3)(x + ☐)", [ev("9") / 3]),
              cols=1, rappel="Rappel : je cherche le facteur commun. a² − b² = (a − b)(a + b)."),
        probleme("🥇", "Au match, Inès marque 3 fois plus de points que Tom. Ensemble, ils marquent 84 points. "
                      "Tom marque x points.",
                 ("x + 3x = 84, donc ☐x = 84 et x = ☐", [lin("x + 3x")[0], resout("x + 3x", 84)]),
                 ("Tom : ☐ points, Inès : ☐ points", [resout("x + 3x", 84), 3 * resout("x + 3x", 84)]),
                 consigne="Je mets en équation.", matiere="algebre")),

    # ── Monde 4 : surf à La Réunion ──
    # fonction_dependance (la marée) ; reperage (droite graduée) ; fraction_calcul (budget)
    NIV(4, 1, "le rider",
        fig("donnees", "🌊", "La marée à Saint-Leu.", "graphe",
            {"points": MAREE, "xmax": 8, "ymax": 100, "pas_y": 20, "etiq_y": 20, "x": "heures",
             "y": "hauteur d'eau (cm)"},
            ("À 6 h : ☐ cm", [interp(MAREE, 6)]),
            ("La mer est la plus haute à ☐ h", [HAUTE[0]]),
            ("De 4 h à 8 h, elle baisse de ☐ cm", [interp(MAREE, 4) - interp(MAREE, 8)]),
            rappel="Rappel : je pars de l'axe du bas, je monte jusqu'à la courbe, je lis à gauche.",
            h_dessin=620, larg_dessin=1050),
        {"type": "q4_droite", "consigne": "Les bouées sur la droite graduée.", "picto": "🛟",
         "de": -2, "a": 2, "pas": F(1, 4), "lire": [("A", F(-3, 2)), ("B", F(1, 4)), ("C", F(7, 4))],
         "placer": [("D", F(-3, 4)), ("E", F(1, 2))], "placer_txt": ["−0,75", "1/2"],
         "rappel": "Rappel : une unité est coupée en 4 : chaque petit trait vaut 0,25."},
        trous("fractions", "💰", "Mon budget surf.",
              c("1/4 de 60"), c("1/3 de 60"), ("Il me reste ☐ €", [60 - ev("1/4 de 60") - ev("1/3 de 60")]),
              cf("1/4 + 1/3"),
              intro="J'ai 60 €. 1/4 pour la location, 1/3 pour le bus.",
              rappel="Rappel : 1/4 de 60 = 60 ÷ 4. Pour 1/4 + 1/3, je passe en douzièmes.")),
    # volume_solide ; vision_espace (sections, faces) + reperage (latitude) ; prop_echelle (plan)
    NIV(4, 2, "le shaper",
        figures("grandeurs", "📦", "Je calcule les volumes.",
                {"nom": "Pavé", "forme": "pave", "cotes": ["5 × 4 × 3 cm"], "q": [("V = ☐ cm³", 5 * 4 * 3)]},
                {"nom": "Pyramide", "forme": "pyramide", "cotes": ["B = 30 cm², h = 4 cm"],
                 "q": [("V = ☐ cm³", F(30 * 4, 3))]},
                {"nom": "Cylindre", "forme": "cylindre", "cotes": ["r = 2 cm, h = 5 cm"],
                 "q": [("V ≈ ☐ cm³", round(3.14 * 2 * 2 * 5))]},
                rappel="Rappel : pyramide = base × hauteur ÷ 3 ; cylindre = 3,14 × r × r × h (à l'unité près)."),
        choix("geometrie", "🧊", "J'entoure la bonne réponse.",
              ("Pavé coupé parallèlement à une face :", ["rectangle", "triangle"], 0, "pave"),
              ("Cylindre coupé parallèlement à la base :", ["carré", "cercle"], 1, "cylindre"),
              ("Pyramide à base carrée : nombre de faces", ["4", "5", "6"], ["4", "5", "6"].index(str(1 + 4)),
               "pyramide"),
              ("Saint-Leu (latitude 21° S) est … de l'équateur", ["au nord", "au sud"], 1, "🌍"),
              rappel="Rappel : la section d'un solide coupé, c'est la forme de la « tranche »."),
        trous("grandeurs", "🗺️", "Le plan du surf shop : échelle 1/100.",
              ("4 cm sur le plan = ☐ m en vrai", [F(4 * 100, 100)]), ("7,5 cm sur le plan = ☐ m", [F(75, 10)]),
              ("Un comptoir de 3 m = ☐ cm sur le plan", [F(300, 100)]),
              ("Carte au 1/25 000 : 4 cm = ☐ km", [F(4 * 25000, 100000)]),
              cols=1, rappel="Rappel : 1/100 → 1 cm sur le plan = 100 cm = 1 m en vrai.")),
    # thales_theoreme ; quadrilatere_parallelogramme ; prop_proportionnalite (passage à l'unité)
    NIV(4, 3, "le local",
        fig("geometrie", "🔍", "Thalès : (MN) et (BC) sont parallèles.", "thales",
            {"r": F(3, 6), "donnees": ["AM = 3 cm   AB = 6 cm", "AN = 4 cm   MN = 5 cm"]},
            ("AM/AB = AN/AC = MN/BC", []),
            ("AC = ☐ cm", [F(4) * 6 / 3]), ("BC = ☐ cm", [F(5) * 6 / 3]),
            rappel="Rappel : le petit triangle est une réduction du grand (ici, tout est divisé par 2).",
            h_dessin=640, larg_dessin=900),
        fig("geometrie", "🏷️", "Le logo du surf shop : un parallélogramme.", "para",
            {"donnees": ["AB = 7 cm   BC = 4 cm", "AO = 5 cm"]},
            ("CD = ☐ cm", [7]), ("AD = ☐ cm", [4]), ("AC = ☐ cm", [2 * 5]),
            Q("Les diagonales se coupent en leur :", ["milieu", "sommet"], 0),
            rappel="Rappel : côtés opposés de même longueur ; AO = OC et BO = OD.",
            h_dessin=600, larg_dessin=900),
        tableau("grandeurs", "🏄", "Location de planche : 3 h payées 27 €.",
                [("Heures", [3, 1, 5, 8]), ("Prix (€)", [27, F(27, 3), 5 * F(27, 3), 8 * F(27, 3)])],
                caches=[(1, 1), (1, 2), (0, 3)],
                rappel="Rappel : je passe par 1 h : je divise le prix par le nombre d'heures.")),
    # Boss final : pythagore (réciproque) ; algo_programmation ; equation_resolution (avec distributivité)
    NIV(4, 4, "le roi du spot",
        fig("geometrie", "🏄", "L'aileron de la planche : triangle rectangle ?", "rectangle",
            {"ab": 8, "ac": 6, "droit": False, "labels": {"AB": "8 cm", "AC": "6 cm", "BC": "10 cm"}},
            ("10^2 = ☐ et 6^2 + 8^2 = ☐", [ev("10^2"), ev("6^2 + 8^2")]),
            Q("Le triangle est rectangle ?", ["oui", "non"], oui_non(ev("10^2") == ev("6^2 + 8^2"))),
            Q("Et 4 cm, 5 cm, 7 cm ?", ["oui", "non"], oui_non(ev("7^2") == ev("4^2 + 5^2"))),
            rappel="Rappel : si le grand côté² = la somme des deux autres², le triangle est rectangle.",
            h_dessin=600, larg_dessin=820),
        programme("Le casier à planches : je joue le programme.", "code", [4, 7, 10], *PROG_CASIER,
                  question=("Le nombre qui ouvre le casier : ☐", [premier_qui_donne(PROG_CASIER, "Ouvert !")])),
        trous("algebre", "🔓", "Le code final : 3 équations, 3 chiffres.",
              *[(f"{g} = {dr} → x = ☐", [resout(g, dr)]) for g, dr in CODE_FINAL],
              ("Le code : ▭", ["".join(fmt(resout(g, dr)) for g, dr in CODE_FINAL)]),
              cols=2, rappel="Rappel : 4(x − 1) = 4x − 4. Je développe d'abord.")),
]


# ── LA PAGE D'UN NIVEAU ───────────────────────────────────────────────────────
def en_tete(img, d, jour):
    t = f"Monde {jour['sem']}  ·  Niveau {numero(jour)}"
    f = police("ariblk.ttf", 70)
    larg = d.textlength(t, font=f) + 110
    d.rounded_rectangle([MARGE, 130, MARGE + larg, 270], radius=70, fill=ORANGE)
    d.text((MARGE + 55, 150), t, font=f, fill=BLANC)
    emoji(img, MONDES[jour["sem"]][1], MARGE + larg + 90, 200, 120)
    if jour["jour"] == NPM:
        emoji(img, "💀", MARGE + larg + 230, 200, 110)
    wm = margo(img, W - MARGE - 330, 90, 470)
    t_b = (f"BOSS. Succès à débloquer : {jour['succes']}" if jour["jour"] == NPM
           else f"Succès à débloquer : {jour['succes']}")
    bulle(d, MARGE, 330, W - MARGE - wm + 40, 510, t_b, taille=76)
    return 600


def bas_de_page(img, d):
    yb = H - 420
    d.rounded_rectangle([MARGE, yb, W - MARGE, yb + 250], radius=50, fill=JAUNE_CLAIR, outline=JAUNE_BORD, width=7)
    d.rounded_rectangle([MARGE + 60, yb + 45, MARGE + 220, yb + 205], radius=26, outline=VERT_FONCE,
                        width=10, fill=BLANC)
    d.text((MARGE + 270, yb + 70), "Niveau validé", font=police("ariblk.ttf", 92), fill=VERT_FONCE)
    for k in range(3):
        etoile(d, W - MARGE - 470 + k * 175, yb + 125, 72, largeur=9)
    pied(d, "Mon score : 1 à 3 étoiles")
    if corr():
        f = police("ariblk.ttf", 84)
        t = "CORRIGÉ"
        d.rectangle([W - MARGE - 600, yb + 30, W - MARGE - 30, yb + 220], fill=JAUNE_CLAIR)
        x = W - MARGE - 70 - d.textlength(t, font=f)
        d.rounded_rectangle([x - 30, yb + 69, x + d.textlength(t, font=f) + 30, yb + 181], radius=20, fill=BLANC,
                            outline=ROUGE_CORR, width=9)
        d.text((x, yb + 125), t, font=f, fill=ROUGE_CORR, anchor="lm")


def page_niveau(jour):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    y = en_tete(img, d, jour) + 40
    y_fin, ecart = H - 470, 45
    acts = jour["activites"]
    voulu = [N.ACTIVITES[a["type"]][1](a) for a in acts]
    k = (y_fin - y - ecart * (len(acts) - 1)) / sum(voulu)
    assert k >= 0.75, f"Niveau {jour['sem']}-{jour['jour']} : trop chargé ({k:.2f})"
    k = min(k, 1.2)
    for i, a in enumerate(acts):
        a["num"] = i + 1
        a["h"] = voulu[i] * k
        N.ACTIVITES[a["type"]][0](img, d, y, a)
        y += a["h"] + ecart
    bas_de_page(img, d)
    return img


def corrige_allume(oui):
    N.CORRIGE = S6.CORRIGE = oui


def planches_corrige(faits, premier_numero):
    """Les pages des niveaux, réponses en rouge, 4 par feuille (comme CP.planches_corrige,
    avec la page « niveau » du jeu au lieu de la page « jour »)."""
    corrige_allume(True)
    try:
        petites = [numero_de_page(page_niveau(j), n).resize((1110, 1570), Image.LANCZOS) for n, j in faits]
    finally:
        corrige_allume(False)
    feuilles = []
    for k in range(0, len(petites), 4):
        img = Image.new("RGB", (W, H), BLANC)
        d = ImageDraw.Draw(img)
        texte_centre(d, "Les corrigés", W / 2, 50, police("ariblk.ttf", 80), ROUGE_CORR)
        for i, p in enumerate(petites[k:k + 4]):
            x, y = 85 + (i % 2) * 1200, 165 + (i // 2) * 1595
            img.paste(p, (x, y))
            d.rectangle([x, y, x + 1110, y + 1570], outline=GRIS_LIGNE, width=4)
        numero_de_page(img, premier_numero + len(feuilles))  # la pastille entière, sous les vignettes
        feuilles.append(img)
    return feuilles


# ── LES PAGES DE FIERTÉ ───────────────────────────────────────────────────────
def couverture():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([MARGE - 40, 140, W - MARGE + 40, H - 260], radius=80, outline=(219, 39, 119), width=14)
    texte_centre(d, "Mon cahier", W / 2, 300, police("ariblk.ttf", 190), ORANGE)
    texte_centre(d, "de vacances", W / 2, 520, police("ariblk.ttf", 170), NAVY)
    texte_centre(d, "de 4e", W / 2, 720, police("ariblk.ttf", 170), (219, 39, 119))
    for e, x, y, t in [("🎧", 430, 1150, 230), ("🎮", 2050, 1080, 210), ("🏀", 480, 1660, 190),
                       ("🏄", 1990, 1700, 200), ("🎵", 450, 2170, 190), ("🌊", 2030, 2280, 200)]:
        emoji(img, e, x, y, t)
    wm = Image.open(MARGO).convert("RGBA")
    wm = wm.crop(wm.getbbox())
    hm = 1450
    margo(img, (W - wm.width * hm / wm.height) / 2, 960, hm)
    d.text((MARGE + 60, 2560), "Joueur ou joueuse :", font=police("ariblk.ttf", 80), fill=NAVY)
    d.line([(MARGE + 60, 2800), (W - MARGE - 60, 2800)], fill=NAVY, width=7)
    texte_centre(d, f"{NB_MONDES} mondes · {len(JOURS)} niveaux · {NB_MONDES} boss", W / 2, 2900, police("ariblk.ttf", 76), BLEU)
    d.text((MARGE, H - 200), "eleveai.fr", font=police("ariblk.ttf", 56), fill=BLEU)
    t = "avec Ti Margo"
    f = police("ariblk.ttf", 56)
    d.text((W - MARGE - d.textlength(t, font=f), H - 200), t, font=f, fill=VERT_FONCE)
    return img


def carte_des_niveaux():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.text((MARGE, 160), "Ma carte des niveaux", font=police("ariblk.ttf", 120), fill=NAVY)
    bulle(d, MARGE, 380, W - MARGE - 380, 580, "Un niveau par jour. Objectif : 3 étoiles partout.", taille=70)
    margo(img, W - MARGE - 300, 330, 400, fichier=MARGO2)
    fr = police("comicbd.ttf", 58)
    d.text((MARGE, 640), "Les réponses ? Le QR de la dernière page ouvre le corrigé.", font=fr, fill=GRIS)
    y0, hl = 760, 620
    for s in range(NB_MONDES):
        y = y0 + s * hl
        nom, e = MONDES[s + 1]
        d.rounded_rectangle([MARGE, y, W - MARGE, y + hl - 50], radius=40, fill=(248, 250, 252),
                            outline=GRIS_LIGNE, width=5)
        emoji(img, e, MARGE + 90, y + 80, 90)
        d.text((MARGE + 160, y + 40), f"Monde {s + 1} : {nom}", font=police("ariblk.ttf", 62), fill=ORANGE)
        for j, jour in enumerate(JOURS[s * NPM:(s + 1) * NPM]):
            cx = MARGE + 262 + j * 525
            etoile(d, cx, y + 250, 90, largeur=9)
            if j == NPM - 1:
                emoji(img, "💀", cx, y + 260, 58)
            texte_centre(d, f"Niveau {numero(jour)}", cx, y + 375, police("arialbd.ttf", 48), NAVY)
            fb = police("arialbd.ttf", 40)
            for k, l in enumerate(couper(d, jour["succes"], fb, 420)):
                texte_centre(d, l, cx, y + 440 + k * 48, fb, GRIS)
    pied(d, "Un trophée à la fin de chaque monde")
    return img


SAIS_FAIRE = {
    1: [("📊", "Lire un diagramme, un graphique."), ("⚡", "Calculer une puissance."),
        ("🧩", "Résoudre une équation."), ("🎤", "Pourcentages et ratios.")],
    2: [("❤️", "Calculer avec les relatifs."), ("🚀", "La notation scientifique."),
        ("🧮", "Développer une expression."), ("🔐", "Diviseurs et nombres premiers.")],
    3: [("🏀", "Moyenne, médiane, étendue."), ("📐", "Pythagore et le cosinus."),
        ("🍕", "Calculer avec les fractions."), ("🏆", "Factoriser, identités remarquables.")],
    4: [("🌊", "Lire la marée sur un graphique."), ("🔍", "Utiliser Thalès."),
        ("📦", "Calculer un volume."), ("🔓", "Ouvrir le casier final.")],
}


def fin_de_monde(s):
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    texte_centre(d, "Monde terminé", W / 2, 180, police("ariblk.ttf", 170), ORANGE)
    texte_centre(d, f"{MONDES[s][0]} : boss battu.", W / 2, 440, police("ariblk.ttf", 120), NAVY)
    medaille(d, W / 2 - 250, 1380, 380, f"Monde {s}")
    margo(img, W - MARGE - 560, 860, 960, fichier=MARGO2)
    texte_centre(d, "Trophée débloqué.", W / 2, 1840, police("ariblk.ttf", 90), VERT_FONCE)
    d.text((MARGE, 2030), "Ce que je maîtrise :", font=police("ariblk.ttf", 90), fill=NAVY)
    for k, (e, t) in enumerate(SAIS_FAIRE[s]):
        y = 2200 + k * 270
        d.rounded_rectangle([MARGE, y, W - MARGE, y + 220], radius=50, fill=(236, 252, 243), outline=VERT, width=7)
        emoji(img, e, MARGE + 140, y + 110, 130)
        f = police("ariblk.ttf", 80)
        while d.textlength(t, font=f) > W - 2 * MARGE - 270 - 260:
            f = police("ariblk.ttf", f.size - 4)
        d.text((MARGE + 270, y + 110 - f.size * 0.6), t, font=f, fill=VERT_FONCE)
        d.rounded_rectangle([W - MARGE - 200, y + 40, W - MARGE - 60, y + 180], radius=24,
                            outline=VERT_FONCE, width=10, fill=BLANC)
    pied(d, "Je coche, honnêtement")
    return img


def diplome():
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    d.rectangle([90, 90, W - 90, H - 90], outline=JAUNE_BORD, width=30)
    d.rectangle([150, 150, W - 150, H - 150], outline=ORANGE, width=8)
    for x, y in [(330, 330), (W - 330, 330), (330, H - 330), (W - 330, H - 330)]:
        etoile(d, x, y, 90, largeur=10)
    texte_centre(d, "VICTOIRE", W / 2, 300, police("ariblk.ttf", 250), ORANGE)
    texte_centre(d, f"Jeu terminé : {len(JOURS)} niveaux sur {len(JOURS)}. Respect.", W / 2, 620, police("ariblk.ttf", 88), NAVY)
    medaille(d, W / 2, 1360, 300, "4e validée")
    texte_centre(d, "Joueur ou joueuse :", W / 2, 1780, police("ariblk.ttf", 90), NAVY)
    d.line([(MARGE + 200, 2050), (W - MARGE - 200, 2050)], fill=NAVY, width=8)
    texte_centre(d, "J'ai révisé toute ma 4e :", W / 2, 2160, police("ariblk.ttf", 92), VERT_FONCE)
    texte_centre(d, "relatifs, puissances, équations, Pythagore, Thalès…", W / 2, 2300, police("ariblk.ttf", 64),
                 VERT_FONCE)
    texte_centre(d, "La 3e peut venir.", W / 2, 2420, police("ariblk.ttf", 92), ORANGE)
    margo(img, MARGE + 230, 2580, 640, fichier=MARGO2)
    d.text((W / 2 - 100, 2660), "Signature :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 - 100, 2860), (W - MARGE - 120, 2860)], fill=NAVY, width=5)
    d.text((W / 2 - 100, 2930), "Date :", font=police("arialbd.ttf", 64), fill=NAVY)
    d.line([(W / 2 + 120, 2990), (W - MARGE - 120, 2990)], fill=NAVY, width=5)
    return img


# ── SORTIES ───────────────────────────────────────────────────────────────────
def enregistrer(img, base):
    (SORTIE / "pages").mkdir(parents=True, exist_ok=True)
    img.resize((W // 3, H // 3), Image.LANCZOS).save(SORTIE / "pages" / f"{base}.png")
    return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)


def cahier():
    pages = [enregistrer(couverture(), "00-couverture"), enregistrer(numero_de_page(carte_des_niveaux(), 2), "01-carte")]
    faits = []
    for j in JOURS:
        n = numero(j)
        faits.append((len(pages) + 1, j))
        pages.append(enregistrer(numero_de_page(page_niveau(j), len(pages) + 1), f"niveau-{n:02d}"))
        if j["jour"] == NPM:
            pages.append(enregistrer(numero_de_page(fin_de_monde(j["sem"]), len(pages) + 1), f"monde-{j['sem']}"))
    pages.append(enregistrer(numero_de_page(diplome(), len(pages) + 1, cy=H - 250), "99-diplome"))
    CP.ajouter_feuille_qr(pages, CLASSE, enregistrer, grand=True)
    corr_ = [enregistrer(f, f"zz-corrige-{i + 1}") for i, f in enumerate(planches_corrige(faits, 1))]
    corr_.append(enregistrer(CP.page_coach(CLASSE, len(corr_) + 1), "zz-coach"))
    corr_[0].save(SORTIE / f"corrige-{CLASSE}.pdf", "PDF", resolution=200, quality=80, save_all=True,
                  append_images=corr_[1:])
    nom = SORTIE / f"mon-cahier-de-vacances-{CLASSE}.pdf"
    pages[0].save(nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pages[1:])
    print(nom, len(pages), "pages ;", SORTIE / f"corrige-{CLASSE}.pdf", len(corr_), "pages")


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    if arg == "pages":
        enregistrer(couverture(), "00-couverture")
        enregistrer(numero_de_page(carte_des_niveaux(), 2), "01-carte")
        enregistrer(fin_de_monde(1), "monde-1")
        enregistrer(diplome(), "99-diplome")
    elif arg:
        corrige_allume(arg.endswith("c"))
        n = int(arg.rstrip("c"))
        enregistrer(numero_de_page(page_niveau(JOURS[n - 1]), n), f"test-{arg}")
        corrige_allume(False)
    else:
        cahier()
