# miniature_distance_6e.py
# LES MINIATURES des PAYSAGES de la série DISTANCES de la 6e (lot 1 de « 6e fin », 30/11/2026, copie de miniature_aire_6e.py).
# Elles posent la question sans donner la réponse.
# « COMPRENDRE X » + pastille « EN N MIN », la maths en gros, l'échelle des ceintures (celle de l'épisode).
# Les miniatures des shorts viennent du film Ti Margo (window.tiMargoMiniature, mention « Dessin animé »).
# Rangées À CÔTÉ DE LEUR VIDÉO : manim/sorties/6e/maths/distance/<NN-slug>/.
# La durée « EN N MIN » est lue dans le mp4 : relancer après un re-rendu.
#
# Usage : python manim/miniature_distance_6e.py [filtre]   (« definition », « defi »…)

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from miniature import BLEU, ROUGE, VERT, police  # noqa: E402
from miniature_angles import ajuste, minutes  # noqa: E402
from miniature_essai_v2 import construire as construire_paysage  # noqa: E402
from miniature_short_expression import echelle  # noqa: E402

RACINE = Path(__file__).resolve().parents[1]
SORTIES = RACINE / "manim" / "sorties"

# slug, dossier, titre, haut, bas, le bas en vert ?, ceinture, (inutilisé)
EP = [
    ("definition", "01-definition", ["DROITE, SEGMENT", "ET LONGUEUR"], "(AB), [AB] ou AB ?",
     "pas la même chose !", False, "verte", (0, 0)),
    ("milieu", "02-milieu", ["LE MILIEU", "D'UN SEGMENT"], "AB = 12 cm → AM = ?",
     "pile au milieu ?", True, "verte", (0, 0)),
    ("inegalite", "03-inegalite", ["LE PLUS COURT", "CHEMIN"], "AC + CB ou AB ?",
     "le détour est-il plus court ?", False, "verte", (0, 0)),
    ("defi", "04-defi", ["RÉSOUDRE DES DÉFIS", "DE DISTANCES"], "AB = 80 m → AP = ?",
     "un milieu dans un milieu !", False, "bleue", (0, 0)),
]


def accroche(haut, bas, vert, ceinture, cases, y0=352):
    def f(d):
        th = ajuste(d, haut, 92, 900)
        tb = ajuste(d, bas, 58, 900)
        d.text((56, y0), haut, font=police("ariblk.ttf", th), fill=BLEU)
        d.text((60, y0 + th + 26), bas, font=police("ariblk.ttf", tb), fill=VERT if vert else ROUGE)
        echelle(d, 690, 592, ceinture, s=0.5)
    return f


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    filtre = sys.argv[1] if len(sys.argv) > 1 else ""
    for slug, rep, tit, haut, bas, vert, ceint, cases, *notion in EP:
        notion = "distance"
        if filtre and filtre != slug:
            continue
        rel = f"6e/maths/{notion}/{rep}"
        nom = f"eleveai-maths-6e-{notion}-{slug}"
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
