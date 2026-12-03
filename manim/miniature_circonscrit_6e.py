# miniature_circonscrit_6e.py
# LES MINIATURES des PAYSAGES de la série CERCLE CIRCONSCRIT de la 6e (lot 3 de « 6e fin », 03/12/2026, copie de miniature_mediatrice_6e.py).
# Elles posent la question sans donner la réponse.
# « COMPRENDRE X » + pastille « EN N MIN », la maths en gros, l'échelle des ceintures (celle de l'épisode).
# Les miniatures des shorts viennent du film Ti Margo (window.tiMargoMiniature, mention « Dessin animé »).
# Rangées À CÔTÉ DE LEUR VIDÉO : manim/sorties/6e/maths/circonscrit/<NN-slug>/.
# La durée « EN N MIN » est lue dans le mp4 : relancer après un re-rendu.
#
# Usage : python manim/miniature_circonscrit_6e.py [filtre]   (« concourantes », « defi »…) — APRÈS les HD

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
    # aucune ne donne la réponse : Q1/Q2 de CC1 (en un même point ; OC = 5 m), CC2 (jusqu'à un sommet ; OB = 6 cm),
    # CC3 (point commun des médiatrices ; non, jamais) — la couverture pose la question, sans trancher.
    ("concourantes", "01-concourantes", ["LES TROIS", "MÉDIATRICES"], "D'un triangle : où vont-elles ?",
     "parallèles ? un point ?", False, "verte", (0, 0)),
    ("construire", "02-construire", ["LE CERCLE", "CIRCONSCRIT"], "Par les 3 sommets ?",
     "où piquer le compas ?", False, "verte", (0, 0)),
    ("defi", "03-defi", ["RÉSOUDRE DES DÉFIS", "DU CERCLE CIRCONSCRIT"], "3 points alignés : un cercle ?",
     "oui ou non ?", False, "bleue", (0, 0)),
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
    for slug, rep, tit, haut, bas, vert, ceint, cases, *notion in EP:
        notion = "circonscrit"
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
