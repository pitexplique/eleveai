# miniature_trigo_terminale_short.py
# LES 4 MINIATURES VERTICALES des shorts de la série « FONCTIONS SINUS ET COSINUS »,
# terminale spé (29/11/2026). Même machinerie que `miniature_short.py` (fond, badge,
# titre, signature), sans y toucher — comme `miniature_short_trigo.py`.
#
#   python manim/miniature_trigo_terminale_short.py [filtre]
#
# ⛔ POURQUOI ELLES SONT OBLIGATOIRES, ET PAS LES PAYSAGES. Mesuré dans
# `scripts/publier-youtube.mjs` : pour une vidéo paysage le filtre ne mord pas, mais
# POUR UN SHORT il mord. Un short sans miniature ne part pas.
#
# ⚠️ OÙ ELLES VONT. `miniature_short.construire()` écrit sous `manim/miniatures/` —
# PAS sous `manim/sorties/` comme son homonyme paysage. On construit donc, puis on
# RECOPIE à côté de la vidéo, exactement comme `miniature_short_trigo.py` :
# `manim/sorties/terminale/maths/analyse/<slug>/<nom>-short.png`.
# ⛔ C'est ce chemin-là que le registre déclarera. Les deux `construire` n'écrivent pas
# au même endroit : s'y fier sans vérifier est le piège de ce fichier.
#
# ⭐ LA CEINTURE EST BLANCHE (§ 7.2) : les paysages sont en verte. Une miniature qui
# annoncerait l'autre contredirait sa vidéo.
#
# ⭐⭐ CHACUNE MONTRE LE CERCLE, et c'est l'exigence de Frédéric pour toute la série
# (« il faudra bien montrer en animation les valeurs du cercle »). La couverture d'un
# short de cette série ne peut pas être du texte seul : elle montre le geste.
# ⭐ La convention de couleurs des huit épisodes tient ici aussi :
# **bleu = cosinus = horizontal**, **vert = sinus = vertical**, **ambre = l'angle**.
#
# ⛔⛔ UNE VIGNETTE NE DOIT PAS DONNER LA RÉPONSE DE SA QUESTION-PAUSE. Les quatre
# réponses des shorts :
#   S1 « une seule »   ·   S2 « [−π/2 ; π/2] »   ·   S3 « −sin x »   ·   S4 « 1 »
#
# ⚠️ ET C'EST S2 QUI A DEMANDÉ UNE DÉCISION. Son écran `01-image` montre la verticale
# en 0 et épaissit l'arc de droite — c'est-à-dire **exactement la réponse** de sa
# question (« cos x ≥ 0 sur [−π ; π] »). Le manifeste l'assume DANS la vidéo, et il a
# raison : l'image enseigne en dix secondes, la question vérifie qu'on a regardé.
# ⛔ Mais une COUVERTURE se lit AVANT la vidéo, et là ce n'est plus la même chose : ce
# serait la réponse donnée sans que rien ne soit enseigné. La miniature de S2 dessine
# donc un AUTRE cas — la frontière en 1/2, l'arc autour de I — qui montre le même geste
# sans répondre à la question. C'est la faute de E3 de la série continuité, évitée ici
# en la voyant venir.

import math
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))

from miniature import BLEU, NAVY, VERT, police  # noqa: E402
from miniature_short import ORANGE, W, construire  # noqa: E402
from miniature_short_signes import ceinture, centre  # noqa: E402

RACINE = Path(__file__).resolve().parents[1]
SORTIES = RACINE / "manim" / "sorties" / "terminale" / "maths" / "analyse"

GRIS = (150, 163, 180)
CX, CY, R = W // 2 + 30, 1090, 290       # le cercle, centré bas


def pt(a, r=1.0):
    """Le point du cercle a l'angle a (radians, sens trigonometrique)."""
    return (CX + R * r * math.cos(a), CY - R * r * math.sin(a))


def cercle_nu(d, axes=True):
    """Le cercle, ses deux axes, et le point I. Le socle des quatre accroches."""
    d.ellipse([CX - R, CY - R, CX + R, CY + R], outline=GRIS, width=7)
    if axes:
        d.line([(CX - R - 60, CY), (CX + R + 60, CY)], fill=BLEU, width=5)
        d.line([(CX, CY + R + 60), (CX, CY - R - 60)], fill=VERT, width=5)
    d.ellipse([CX + R - 11, CY - 11, CX + R + 11, CY + 11], fill=NAVY)


def point(d, a, coul=ORANGE, r=15):
    x, y = pt(a)
    d.ellipse([x - r, y - r, x + r, y + r], fill=coul)


def arc(d, a0, a1, coul, ep=18):
    """Un arc epais, de a0 a a1 (radians), dessine point par point.

    ⚠️ `ImageDraw.arc` compte les angles en degres, dans le sens HORAIRE et depuis
    3 heures : s'y tromper dessine l'arc complementaire, et ca ne se voit que sur
    l'image. On trace donc a la main, dans la convention des maths."""
    n = max(8, int(abs(a1 - a0) * 60))
    pts = [pt(a0 + (a1 - a0) * i / n) for i in range(n + 1)]
    d.line(pts, fill=coul, width=ep, joint="curve")


def fleche(d, x0, y0, x1, y1, coul, ep=12, pointe=40):
    a = math.atan2(y1 - y0, x1 - x0)
    xb, yb = x1 - pointe * math.cos(a), y1 - pointe * math.sin(a)
    d.line([(x0, y0), (xb, yb)], fill=coul, width=ep)
    n = pointe * 0.62
    d.polygon([(x1, y1),
               (xb + n * math.sin(a), yb - n * math.cos(a)),
               (xb - n * math.sin(a), yb + n * math.cos(a))], fill=coul)


def etiquette(d, x, y, txt, coul, taille=52):
    centre(d, x, y, txt, police("arialbd.ttf", taille), coul)


def bandeau_ceinture(d):
    """La ceinture BLANCHE, en haut a gauche de la zone d'accroche."""
    ceinture(d, 150, 640)
    centre(d, 150, 752, "ceinture", police("arialbd.ttf", 34), NAVY)
    centre(d, 150, 790, "blanche", police("arialbd.ttf", 34), NAVY)


# ── S1 ──────────────────────────────────────────────────────────────────────
def acc_droite(d):
    """Une horizontale traverse le cercle, et DEUX points s'allument.

    ⭐ C'est `01-image` du short. ⚠️ Il montre deux points alors que la reponse de la
    question est « une seule » : c'est VOULU et c'est ecrit au manifeste — l'image
    installe le reflexe « il y en a toujours deux », et l'intervalle de la question le
    casse. La couverture pousse donc vers le LEURRE, jamais vers la reponse."""
    bandeau_ceinture(d)
    cercle_nu(d)
    y = CY - R * 0.5                                   # la droite y = 1/2
    d.line([(CX - R - 70, y), (CX + R + 70, y)], fill=ORANGE, width=8)
    etiquette(d, CX - R - 135, y - 34, "1/2", ORANGE, 56)
    for a in (math.pi / 6, 5 * math.pi / 6):
        point(d, a, VERT, 19)


# ── S2 ──────────────────────────────────────────────────────────────────────
def acc_arc(d):
    """La frontiere, et l'arc du bon cote qui s'epaissit.

    ⛔ PAS le cas de la question. La question du short est `cos x ≥ 0`, dont la reponse
    est l'arc de droite tout entier — le dessiner serait repondre en couverture. On
    dessine `cos x ≥ 1/2` : meme geste, arc plus court, et aucune carte n'est reftuee."""
    bandeau_ceinture(d)
    cercle_nu(d)
    x = CX + R * 0.5                                   # la frontiere x = 1/2
    d.line([(x, CY - R - 70), (x, CY + R + 70)], fill=ORANGE, width=8)
    # ⛔ L'ETIQUETTE VA EN HAUT, PAS EN BAS. Posee sous le cercle (CY + R + 36) elle
    # tombait DERRIERE Ti-Margo, qui occupe tout le coin bas-droit : le texte etait
    # ecrit, present dans le PNG, et illisible. Rien ne le disait — c'est la famille du
    # « un SVG coupe ce qui depasse », et elle ne se voit qu'en REGARDANT l'image.
    etiquette(d, x + 62, CY - R - 128, "1/2", ORANGE, 56)
    arc(d, -math.pi / 3, math.pi / 3, VERT, 22)        # l'arc, du bon cote


# ── S3 ──────────────────────────────────────────────────────────────────────
def acc_ombre(d):
    """M monte, et son ombre horizontale RECULE vers le centre.

    ⭐ Le bleu est l'ombre du cosinus, par la convention de la serie. La fleche dit le
    sens, et c'est tout le contenu du short. ⛔ On n'ecrit nulle part « −sin x », qui
    est la reponse de la question."""
    bandeau_ceinture(d)
    cercle_nu(d)
    a = 1.15                                           # M, bien remonte
    x, y = pt(a)
    arc(d, 0.0, a, ORANGE, 14)
    point(d, a, ORANGE, 19)
    d.line([(x, y), (x, CY)], fill=GRIS, width=5)      # la projection
    d.line([(CX, CY), (x, CY)], fill=BLEU, width=18)   # l'ombre, ce qui reste
    fleche(d, CX + R * 0.80, CY + 78, CX + 24, CY + 78, BLEU, 11, 36)
    etiquette(d, CX + R * 0.46, CY + 118, "elle recule", BLEU, 46)


# ── S4 ──────────────────────────────────────────────────────────────────────
def acc_roue(d):
    """LA ROUE : sin, cos, −sin, −cos aux quatre points cardinaux.

    ⭐⭐ Deriver = +π/2, primitiver = −π/2. C'est la trouvaille de la serie, et elle
    tient dans une image. ⛔ Aucun nombre : la question du short repond « 1 »."""
    bandeau_ceinture(d)
    cercle_nu(d, axes=False)
    noms = [(0.0, "sin"), (math.pi / 2, "cos"), (math.pi, "−sin"), (-math.pi / 2, "−cos")]
    for a, nom in noms:
        point(d, a, NAVY, 13)
        x, y = pt(a, 1.0)
        dx, dy = math.cos(a), -math.sin(a)
        etiquette(d, x + dx * 96, y + dy * 72 - 26, nom, BLEU if "cos" in nom else VERT, 54)
    # ⭐ La fleche du quart de tour : de `sin` vers `−cos`, c'est-a-dire PRIMITIVER.
    arc(d, -0.30, -math.pi / 2 + 0.30, ORANGE, 14)
    x1, y1 = pt(-math.pi / 2 + 0.30, 1.0)
    fleche(d, *pt(-math.pi / 2 + 0.46, 1.0), x1, y1, ORANGE, 12, 40)


SHORTS = {
    "eleveai-maths-terminale-trigo-equation-cos-short": {
        "slug": "trigo-equation-cos",
        "badge": "MATHS · TLE SPÉ",
        "taille": 82,
        "titre": ["UNE DROITE,", "LE CERCLE RÉPOND"],
        "sous": "et l'intervalle trie à la fin",
        "accroche": acc_droite,
        "dossier": "terminale/trigo",
    },
    "eleveai-maths-terminale-trigo-inequation-cos-short": {
        "slug": "trigo-inequation-cos",
        "badge": "MATHS · TLE SPÉ",
        "taille": 82,
        "titre": ["UN ARC,", "PAS UN POINT"],
        "sous": "on épaissit du bon côté, et on lit",
        "accroche": acc_arc,
        "dossier": "terminale/trigo",
    },
    "eleveai-maths-terminale-trigo-etude-fonction-short": {
        "slug": "trigo-etude-fonction",
        "badge": "MATHS · TLE SPÉ",
        "taille": 82,
        "titre": ["LE MOINS,", "TU PEUX LE VOIR"],
        "sous": "l'ombre recule quand l'angle grandit",
        "accroche": acc_ombre,
        "dossier": "terminale/trigo",
    },
    "eleveai-maths-terminale-trigo-primitives-short": {
        "slug": "trigo-primitives",
        "badge": "MATHS · TLE SPÉ",
        "taille": 82,
        "titre": ["PRIMITIVER,", "C'EST RECULER"],
        "sous": "un quart de tour, pas quatre règles",
        "accroche": acc_roue,
        "dossier": "terminale/trigo",
    },
}


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    filtre = sys.argv[1] if len(sys.argv) > 1 else ""
    sonde = ImageDraw.Draw(Image.new("RGB", (W, 10)))
    faites = 0
    for nom, spec in SHORTS.items():
        if filtre and filtre not in nom:
            continue
        dossier = SORTIES / spec["slug"]
        mp4 = dossier / f"{nom}.mp4"
        # ⛔ Pas de miniature sans sa video : le nom du PNG doit etre celui que le
        # registre declare.
        if not mp4.exists():
            print(f"⛔ {nom} : MP4 absent, miniature non faite")
            continue
        # ⚠️ Un titre trop long serait RETRECI EN SILENCE : on le mesure avant.
        ft = police("ariblk.ttf", spec["taille"])
        for t in spec["titre"]:
            l = sonde.textlength(t, font=ft)
            if l > W - 80:
                print(f"⚠️ {nom} : titre large — « {t} » ({l:.0f} px / {W - 80})")
        construire(nom, spec)
        source = RACINE / "manim" / "miniatures" / spec["dossier"] / f"{nom}.png"
        shutil.copy(source, dossier / f"{nom}.png")
        print(dossier / f"{nom}.png")
        faites += 1
    print(f"\n{faites} miniature(s) de short faite(s) sur {len(SHORTS)}")


if __name__ == "__main__":
    main()
