# miniature_primitives_terminale.py
# LES 6 MINIATURES des paysages de la série « PRIMITIVES ET INTÉGRALES », terminale spé (06/12/2026).
# Même charte et mêmes helpers que `miniature_equadiff_terminale.py` (importés, rien de recopié).
#   python -X utf8 manim/miniature_primitives_terminale.py [filtre]
# ⚠️ « EN N MIN » est LU dans le MP4 (copié dans manim/sorties/terminale/maths/analyse/<slug>/).
# ⛔ Jamais de « ^ » à l'image : « e^{x} » est une BALISE. ⛔ Rien qui donne la réponse d'une question-pause.

import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))

from miniature import police  # noqa: E402
from miniature_equadiff_terminale import acc_paysage  # noqa: E402
from miniature_essai_v2 import construire as construire_paysage  # noqa: E402
from miniature_puissances import minutes  # noqa: E402

RACINE = Path(__file__).resolve().parents[1]
SORTIES = RACINE / "manim" / "sorties"
DOSSIER = "terminale/maths/analyse"
BADGE = "MATHS · TLE SPÉ"

# slug · titre sur DEUX lignes · ceinture · la maths (bleu) · la ligne du bas (« + … » ou « = … » : en vert)
EP = [
    ("integrale-aire", ["L'INTÉGRALE,", "UNE AIRE"], "verte",
     "débit × temps", "+ des tranches de plus en plus fines"),
    ("primitive-calculer", ["TROUVER", "UNE PRIMITIVE"], "verte",
     "F' = f", "+ dériver à l'envers"),
    ("integrale-calculer", ["CALCULER", "UNE INTÉGRALE"], "verte",
     "une primitive, deux bornes", "+ et la valeur moyenne"),
    ("integrale-regles", ["ENCADRER", "UNE INTÉGRALE"], "verte",
     "Chasles, linéarité", "+ encadrer sans calculer"),
    ("integrale-par-parties", ["INTÉGRATION", "PAR PARTIES"], "bleue",
     "intégrer un produit", "+ bien choisir u et v'"),
    ("integrale-defi", ["DÉFI BAC :", "TOUTE LA NOTION"], "bleue",
     "f(x) = (2 − x) e^{x}", "+ l'aire d'un panneau de bois"),
]


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    filtre = sys.argv[1] if len(sys.argv) > 1 else ""
    sonde = ImageDraw.Draw(Image.new("RGB", (1280, 10)))
    faites = 0
    for slug, titre, ceinture, haut, bas in EP:
        nom = f"eleveai-maths-terminale-{slug}"
        if filtre and filtre not in nom:
            continue
        mp4 = SORTIES / DOSSIER / slug / f"{nom}.mp4"
        if not mp4.exists():
            print(f"⛔ {nom} : MP4 absent, miniature non faite")
            continue
        for ligne in titre:
            if sonde.textlength(ligne, font=police("ariblk.ttf", 72)) > 880:
                print(f"⚠️ {nom} : titre large — « {ligne} »")
        construire_paysage(nom, {
            "badge": BADGE,
            "duree": f"EN {minutes(mp4)} MIN",
            "titre": titre,
            "accroche": acc_paysage(haut, bas, 352, ceinture),
            "dossier": f"{DOSSIER}/{slug}",
        })
        faites += 1
    print(f"\n{faites} miniature(s) faite(s) sur {len(EP)}")


if __name__ == "__main__":
    main()
