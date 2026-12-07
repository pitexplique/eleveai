# -*- coding: utf-8 -*-
# Les POSTERS et VIGNETTES de la serie « LIMITES DE FONCTIONS » (Tle spe), 06/12/2026.
#
# ⭐⭐ POURQUOI UN OUTIL ET PAS `scripts/vignettes-videos.py` TEL QUEL :
# le script du depot prend l'image a 1 s quand il n'y a pas de poster a cote. Mesure le
# 26/11 sur les shorts de terminale : 1 s tombe en pleine ECRITURE de l'accroche, la
# phrase est coupee et les deux tiers de l'image sont vides -- et la luminance moyenne ne
# le voit pas (fond sombre : 5 a 22, comme des shorts deja en ligne).
# Cf memoire `vignettes-shorts-et-reponse-avant-question`.
#
# ⭐⭐ ET POURQUOI AUCUN INSTANT N'EST CODE EN DUR : mesure le 06/12 sur les posters DEJA
# EN LIGNE, en comparant chaque PNG a toutes les images de SON mp4 (ecart 0,00/255) :
#   der-tangente 16,0 s · der-formules 14,5 s · ln-limite 7,0 s · der-tangente-short 7,5 s
#   trigo-primitives et tvi-appliquer : AUCUNE image des 40 premieres secondes.
# ⭐ La convention de la maison est donc : une image PRISE DANS LA VIDEO (jamais
# redessinee), a un instant CHOISI A L'OEIL. L'outil propose, il ne tranche pas.
#
# ⛔ La fenetre des shorts s'arrete a 10 s expres : apres, l'ecran question est plus
# rempli, il gagnerait a tout score d'encre, et la vignette donnerait la reponse.
#
#   python -X utf8 manim/poste2/vignettes-limites.py --planche e1
#   python -X utf8 manim/poste2/vignettes-limites.py --poser e1 16.0
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw

RACINE = Path(__file__).resolve().parent.parent.parent
SORTIES = RACINE / "manim" / "sorties" / "terminale" / "maths" / "analyse"

TAB = {
    "e1": ("lim-reference", ""),       "s1": ("lim-reference", "-short"),
    "e2": ("lim-operations", ""),      "s2": ("lim-operations", "-short"),
    "e3": ("lim-infini", ""),          "s3": ("lim-infini", "-short"),
    "e4": ("lim-point", ""),           "s4": ("lim-point", "-short"),
    "e5": ("lim-asymptote", ""),       "s5": ("lim-asymptote", "-short"),
    "e6": ("lim-defi", ""),            "s6": ("lim-defi", "-short"),
}


def chemins(cle):
    dossier, suf = TAB[cle]
    base = SORTIES / dossier / f"eleveai-maths-terminale-{dossier}{suf}"
    return base.with_suffix(".mp4"), base.with_suffix(".png"), Path(str(base) + ".vignette.webp")


def fenetre(cle, debut=None):
    # shorts : [2 ; 10] s, pas de 0,5 s.  paysages : 12 images de 2 s a partir de `debut`.
    if cle.startswith("s"):
        return [round(2 + 0.5 * i, 1) for i in range(17)]
    return [float((4 if debut is None else debut) + 2 * i) for i in range(12)]


def image(mp4, t, sortie):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", str(mp4),
                    "-frames:v", "1", str(sortie)], check=True)


def planche(cle, debut=None):
    mp4, _, _ = chemins(cle)
    if not mp4.exists():
        sys.exit(f"ECHEC : {mp4} absent")
    ts = fenetre(cle, debut)
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        vues = []
        for t in ts:
            c = d / f"{t}.png"
            image(mp4, t, c)
            im = Image.open(c).convert("RGB")
            larg = 230 if cle.startswith("s") else 420
            im.thumbnail((larg, larg * 3), Image.LANCZOS)
            cadre = Image.new("RGB", (im.width, im.height + 26), (18, 18, 22))
            cadre.paste(im, (0, 26))
            ImageDraw.Draw(cadre).text((6, 6), f"{t:g} s", fill=(255, 220, 90))
            vues.append(cadre)
        cols = 4 if cle.startswith("e") else 6
        lignes = (len(vues) + cols - 1) // cols
        w, h = vues[0].size
        out = Image.new("RGB", (cols * (w + 4), lignes * (h + 4)), (8, 8, 10))
        for i, v in enumerate(vues):
            out.paste(v, ((i % cols) * (w + 4), (i // cols) * (h + 4)))
        suf = "" if debut is None else f"-{debut:g}"
        cible = RACINE / "manim" / "poste2" / f"planche-vignette-{cle}{suf}.png"
        out.save(cible)
        print(f"planche {cle} : {cible}  ({len(vues)} images, {ts[0]:g} a {ts[-1]:g} s)")


def poser(cle, t):
    mp4, png, webp = chemins(cle)
    image(mp4, t, png)
    im = Image.open(png)
    attendu = (1080, 1920) if cle.startswith("s") else (1920, 1080)
    if im.size != attendu:
        sys.exit(f"ECHEC : poster {im.size}, attendu {attendu}")
    v = im.convert("RGB")
    larg = 270 if v.height > v.width else 480
    v.thumbnail((larg, larg * 2), Image.LANCZOS)
    v.save(webp, "WEBP", quality=78, method=6)
    print(f"{cle} a {t} s -> {png.name} {im.size} {png.stat().st_size} o"
          f" · {webp.name} {v.size} {webp.stat().st_size} o")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] == "--planche" and len(a) in (2, 3):
        planche(a[1], float(a[2]) if len(a) == 3 else None)
    elif len(a) == 3 and a[0] == "--poser":
        poser(a[1], float(a[2]))
    else:
        sys.exit(__doc__ or "usage: --planche <cle> | --poser <cle> <t>")
