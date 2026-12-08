# limfct_commun.py
# EleveAI — Maths Tle spé — « Limites de fonctions » : le socle des 4 SHORTS faits sur poste 1 le 08/12/2026
# (infini, point, asymptote, défi). Les 6 paysages et les shorts « référence » et « opérations » sont ceux du
# poste 2 (lim_*.py) ; leurs 4 autres shorts avaient une voix trop longue (gelés le 06/12).
# Charte lycée (manim/CHARTE-LYCEE.md) : ARDOISE, un métier MANUEL ouvre chaque short, maths en MathTex.
# Même short que le lot Python (PythonShort : 4,5 × 8, question 3 s, fin du 26/11), sans le code.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from python_commun import _muet  # noqa: E402


class LimFctShort(PythonShort):
    ceinture = "verte"
    identite = "Limites de fonctions · Maths Tle spé"

    def lignes(self, *txts, fs=30, color=ENCRE, bold=False, buff=0.1):
        return VGroup(*[self.tt(t, fs, color, bold) for t in txts]).arrange(DOWN, buff=buff)

    def graphe(self, xr, yr, bg, hd):
        g = Graphe(xr, yr, bg, hd)
        return g, _muet(g.axes(sw=2, color=GRIS_L))

    def pointille(self, g, y, a, b, color=ACCENT):
        return DashedLine(g.G(a, y), g.G(b, y), color=color, stroke_width=3, dash_length=0.1)

    def etiquette(self, texte, fs=22, color=GRIS_L):
        return _muet(Text(texte, font_size=fs, color=color))
