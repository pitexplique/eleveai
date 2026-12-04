# miniature_quadri_6e.py
# LES MINIATURES des PAYSAGES de la série QUADRILATÈRES de la 6e (lot 4 de « 6e fin », 04/12/2026,
# copie de miniature_symetrie_6e.py).
# Elles posent la question sans donner la réponse.
# « COMPRENDRE X » + pastille « EN N MIN », la maths en gros, l'échelle des ceintures (celle de l'épisode).
# Les miniatures des shorts viennent du film Ti Margo (window.tiMargoMiniature, mention « Dessin animé »).
# Rangées À CÔTÉ DE LEUR VIDÉO : manim/sorties/6e/maths/quadrilateres/<NN-slug>/.
# La durée « EN N MIN » est lue dans le mp4 : relancer après un re-rendu.
#
# Usage : python manim/miniature_quadri_6e.py [filtre]   (« nature », « familles »…) — APRÈS les HD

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
    ("vocabulaire", "01-vocabulaire", ["NOMMER", "UN QUADRILATÈRE"], "ABCD ou ACBD ?",
     "sommets, côtés, diagonales", False, "verte", (0, 0)),
    ("nature", "02-nature", ["CARRÉ, RECTANGLE", "OU LOSANGE ?"], "Penché : c'est quoi ?",
     "on lit les codages", True, "verte", (0, 0)),
    ("distinguer", "03-distinguer", ["CARRÉ OU", "RECTANGLE ?"], "Qu'a le carré en plus ?",
     "la propriété en plus", False, "verte", (0, 0)),
    ("defi", "04-defi", ["DÉFIS :", "LES QUADRILATÈRES"], "Sans codage : quel nom ?",
     "le nom le plus précis", False, "bleue", (0, 0)),
    ("lire", "05-lire", ["LIRE LES", "PROPRIÉTÉS"], "Combien mesure CD ?",
     "angles, côtés, parallèles", True, "verte", (0, 0)),
    ("lien", "06-lien", ["PROPRIÉTÉS", "ET NATURE"], "Quelle propriété le prouve ?",
     "du codage au nom", True, "verte", (0, 0)),
    ("conclusion", "07-conclusion", ["CONCLURE", "AVEC LES CODAGES"], "2 angles droits, ça suffit ?",
     "informations suffisantes", False, "verte", (0, 0)),
    ("construire", "08-construire", ["COMPLÉTER", "ET CONSTRUIRE"], "Carré à main levée ?",
     "équerre et règle", True, "verte", (0, 0)),
    ("familles", "09-familles", ["LES FAMILLES", "DE QUADRILATÈRES"], "Le carré : quelle famille ?",
     "qui contient qui ?", False, "bleue", (0, 0)),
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
        notion = "quadri"
        if filtre and filtre != slug:
            continue
        rel = f"6e/maths/quadrilateres/{rep}"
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
