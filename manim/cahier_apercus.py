# Les images des cahiers PDF pour le hub /cahier-vacances.
#
# ⭐ 15/12/2026, Frédéric : « fais des belles images sur le hub de cahier de
# vacances ». Pour chaque cahier : la couverture, une page du jour et la
# médaille (ou le diplôme), posées en éventail comme sur une table, avec leur
# ombre, sur fond transparent (la carte colorée du hub fait le fond).
# Les pages viennent de `public/cahier-vacances/<dossier>/pages/` (PNG au tiers,
# regénérées par chaque cahier) : lancer ce script APRÈS les cahiers.
#
# USAGE : python manim/cahier_apercus.py [dossier ...]   → public/cahier-vacances/<dossier>/apercu.webp
#         (sans argument : tous les cahiers ; ex. `python manim/cahier_apercus.py 5e`)

from pathlib import Path

from PIL import Image, ImageFilter

RACINE = Path(__file__).resolve().parents[1]
BASE = RACINE / "public" / "cahier-vacances"

# dossier → (page de derrière à gauche, page de derrière à droite) ; la couverture devant.
CAHIERS = {
    "noel-ulis": ("s1-j2", "99-diplome"),
    "ps": ("s2-j3", "s1-medaille"),
    "ms": ("s2-j1", "s1-medaille"),
    "gs": ("s2-j2", "s1-medaille"),
    "cp": ("s1-j3", "s1-medaille"),
    "ce1": ("s2-j2", "s1-medaille"),
    "ce2": ("s1-j2", "s1-medaille"),
    "cm1": ("s1-j2", "99-diplome"),
    "cm2": ("s1-j2", "99-diplome"),
    "6e-maths": ("niveau-05", "monde-1"),
    "5e": ("niveau-06", "monde-2"),
    "4e": ("niveau-07", "monde-2"),
    "3e": ("jour-05", "mission-1"),
}

L, H = 900, 640  # l'image finale (affichée ~ 300 px de large : nette sur écran Retina)
HP = 470          # hauteur d'une page posée


def page(nom, dossier):
    p = Image.open(BASE / dossier / "pages" / f"{nom}.png").convert("RGBA")
    p = p.resize((round(p.width * HP / p.height), HP), Image.LANCZOS)
    # Un fin liseré gris : la page se détache même sur un fond clair.
    cadre = Image.new("RGBA", (p.width + 4, p.height + 4), (200, 205, 215, 255))
    cadre.paste(p, (2, 2))
    return cadre


def poser(fond, p, cx, cy, angle):
    p = p.rotate(angle, resample=Image.BICUBIC, expand=True)
    # L'ombre : la silhouette de la page, floutée, décalée vers le bas.
    ombre = Image.new("RGBA", p.size, (0, 0, 0, 0))
    ombre.putalpha(p.getchannel("A").point(lambda a: a * 0.35))
    ombre = ombre.filter(ImageFilter.GaussianBlur(14))
    x, y = round(cx - p.width / 2), round(cy - p.height / 2)
    fond.alpha_composite(ombre, (x + 10, y + 16))
    fond.alpha_composite(p, (x, y))


def apercu(dossier, gauche, droite):
    fond = Image.new("RGBA", (L, H), (0, 0, 0, 0))
    poser(fond, page(gauche, dossier), L / 2 - 210, H / 2 + 22, 9)
    poser(fond, page(droite, dossier), L / 2 + 210, H / 2 + 22, -9)
    poser(fond, page("00-couverture", dossier), L / 2, H / 2 - 4, 0)
    sortie = BASE / dossier / "apercu.webp"
    fond.save(sortie, "WEBP", quality=82, method=6)
    print(sortie, sortie.stat().st_size // 1024, "Ko")


if __name__ == "__main__":
    import sys

    for d in sys.argv[1:] or CAHIERS:
        apercu(d, *CAHIERS[d])
