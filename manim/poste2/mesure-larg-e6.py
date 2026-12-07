# -*- coding: utf-8 -*-
"""Mesurer les deux `larg=` suspects d'e6 — CAUSE A, sites 3 et 4 du lot B.

⛔ Ne corrige rien. Imprime la largeur NATURELLE de chaque texte et la cote qui le
rapetisse, pour que la nouvelle cote soit mesuree et non devinee.

    manim -ql --media_dir <dedie> mesure-larg-e6.py MesureLargE6
"""
import sys
from pathlib import Path

_M = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(_M / "scripts" / "terminale"))
sys.path.insert(1, str(_M))

from manim import *  # noqa: E402

from charte import *  # noqa: E402,F401,F403
from lim_ecrans import BORD_X, EcransLim  # noqa: E402


class MesureLargE6(EcransLim):
    fichier_marques = None
    nom_voix = None

    def construct(self):
        print(f"\n===== MESURE larg= d'e6   (BORD_X={BORD_X}) =====")

        print("\n-- SITE 3 : e6 04b-reponse, les trois `etape(..., larg=4.6)`")
        # ⭐ `larg=` d'`etape()` ne borne QUE le texte, pas le groupe : la pastille
        # s'ajoute apres. Donc on mesure le texte, et c'est exactement ce que
        # `t(larg=4.6)` rapetisse.
        for k, s in ((1, "le domaine"), (2, "les limites aux bornes"),
                     (4, "l'interprétation")):
            nu = self.t(s, 28, larg=None)
            f = 4.6 / float(nu.width)
            print(f"   etape({k}) texte « {s} »  nu={float(nu.width):.3f}  "
                  f"cote=4.600  facteur={min(f, 1.0):.3f}"
                  f"{'   <- RAPETISSE' if f < 0.999 else '   libre'}")
        print("   ⭐ ses voisins du meme groupe, SANS larg= :")
        for s, fs in (("t ≥ 0,  aucune valeur interdite", 28),
                      ("(une exponentielle est définie partout)", 24),
                      ("g(0) = 300 + 200 = 500", 30)):
            t = self.t(s, fs, larg=None)
            print(f"   t(« {s[:34]} », {fs})  nu={float(t.width):.3f}")

        print("\n-- SITE 4 : e6 05-appliquer, la colonne de droite")
        for s, fs in (("domaine :  [0 ; +∞[", 32), ("N(0) = 0", 34),
                      ("÷ t  en haut et en bas", 28),
                      ("N(t) = 500/(1 + 4/t)", 32)):
            t = self.t(s, fs, larg=None)
            print(f"   t(« {s} », {fs})  nu={float(t.width):.3f}")
        print("===== FIN =====\n")
