# miniature_bissectrice_6e.py
# LES MINIATURES des PAYSAGES BISSECTRICE + ANGLES de la 6e (lot 2 de « 6e fin », 01/12/2026, copie de miniature_cercle_6e.py).
# Elles posent la question sans donner la réponse.
# « COMPRENDRE X » + pastille « EN N MIN », la maths en gros, l'échelle des ceintures (celle de l'épisode).
# Les miniatures des shorts viennent du film Ti Margo (window.tiMargoMiniature, mention « Dessin animé »).
# Rangées À CÔTÉ DE LEUR VIDÉO : manim/sorties/6e/maths/<bissectrice|angles>/<NN-slug>/.
# La durée « EN N MIN » est lue dans le mp4 : à lancer APRÈS les HD (et relancer après un re-rendu).
#
# Usage : python manim/miniature_bissectrice_6e.py [filtre]   (« definition », « relations »…)

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from miniature import BLEU, ROUGE, VERT, police  # noqa: E402
from miniature_angles import ajuste, minutes  # noqa: E402
from miniature_essai_v2 import construire as construire_paysage  # noqa: E402
from miniature_short_expression import echelle  # noqa: E402

RACINE = Path(__file__).resolve().parents[1]
SORTIES = RACINE / "manim" / "sorties"

# slug, dossier, titre, haut, bas, le bas en vert ?, ceinture, (inutilisé), notion
EP = [
    ("definition", "01-definition", ["LA BISSECTRICE", "D'UN ANGLE"], "35° et 45° : bissectrice ?",
     "moitié, pliage, symétrie", False, "verte", (0, 0), "bissectrice"),
    ("construire", "02-construire", ["CONSTRUIRE", "UNE BISSECTRICE"], "Angle de 70° : repère à ?",
     "au rapporteur ou par pliage", False, "verte", (0, 0), "bissectrice"),
    ("probleme", "03-probleme", ["CALCULER AVEC", "UNE BISSECTRICE"], "32° d'un côté : et l'angle ?",
     "la moitié ou le double ?", False, "verte", (0, 0), "bissectrice"),
    ("defi", "04-defi", ["DÉFIS DE", "BISSECTRICE"], "180° plié 3 fois : combien ?",
     "des bissectrices dans des bissectrices !", False, "bleue", (0, 0), "bissectrice"),
    ("relations", "01-relations", ["ANGLES ADJACENTS,", "OPPOSÉS, SUPPLÉMENTAIRES"], "Ciseaux à 30° : et les 3 autres ?",
     "face à face, côte à côte", False, "verte", (0, 0), "angles"),
]

def accroche(haut, bas, vert, ceinture, cases, y0=352):
    def f(d):
        th = ajuste(d, haut, 92, 800)  # 900 : touchait le crayon de Ti-Margo
        tb = ajuste(d, bas, 58, 800)
        d.text((56, y0), haut, font=police("ariblk.ttf", th), fill=BLEU)
        d.text((60, y0 + th + 26), bas, font=police("ariblk.ttf", tb), fill=VERT if vert else ROUGE)
        echelle(d, 690, 592, ceinture, s=0.5)
    return f


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    filtre = sys.argv[1] if len(sys.argv) > 1 else ""
    for slug, rep, tit, haut, bas, vert, ceint, cases, notion in EP:
        if filtre and filtre != slug:
            continue
        rel = f"6e/maths/{notion}/{rep}"
        nom = f"eleveai-maths-6e-{'angle-' if notion == 'angles' else 'bissectrice-'}{slug}"
        mp4 = SORTIES / rel / (nom + ".mp4")
        if not mp4.exists():
            print("pas encore de vidéo :", nom)
            continue
        construire_paysage(nom, {
            "badge": "MATHS · 6e", "duree": f"EN {minutes(mp4)} MIN",
            "titre": tit, "accroche": accroche(haut, bas, vert, ceint, cases), "dossier": rel,
        })


if __name__ == "__main__":
    main()
