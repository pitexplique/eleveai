# -*- coding: utf-8 -*-
"""MESURER avant de corriger — CAUSE C et CAUSE D du lot B, en chiffres.

⛔ Cet outil ne corrige RIEN. Il construit les objets REELS du socle short
(`entete()` et `para()`), avec les titres REELS de s1 et s2, et imprime les
cotes mesurees. Une cote devinee fabrique la correction suivante.

    manim -ql --media_dir <dedie> mesure-entete-margo-short.py MesureS1
    manim -ql --media_dir <dedie> mesure-entete-margo-short.py MesureS2
"""
import sys
from pathlib import Path

_M = Path(__file__).resolve().parents[1]
_T = _M / "scripts" / "terminale"
sys.path.insert(0, str(_T))
sys.path.insert(1, str(_M))

from manim import *  # noqa: E402

from charte import *  # noqa: E402,F401,F403
from lim_ecrans_short import LARG, Y_MARGO, EcransLimShort  # noqa: E402


class _Mesure(EcransLimShort):
    fichier_marques = None
    nom_voix = None
    titre = "?"
    fs_titre = 34
    bas_lignes = []

    def construct(self):
        m = self.margo_bas()
        print(f"\n===== MESURE {type(self).__name__} "
              f"(cadre {config.frame_width:.3f} x {config.frame_height:.3f}) =====")
        print(f"LARG={LARG}  Y_TITRE={self.Y_TITRE}  Y_BADGE={self.Y_BADGE}  "
              f"Y_MARGO={Y_MARGO}")
        print(f"TI-MARGO   haut={float(m.get_top()[1]):+.3f}  "
              f"bas={float(m.get_bottom()[1]):+.3f}  haut_obj={float(m.height):.3f}")

        t, badge = self.entete(self.titre, fs=self.fs_titre)
        bt = float(t.get_bottom()[1])
        hb = float(badge.get_top()[1])
        print(f"TITRE      « {self.titre} »  fs={self.fs_titre}")
        print(f"           haut={float(t.get_top()[1]):+.3f}  bas={bt:+.3f}  "
              f"larg={float(t.width):.3f}  haut_obj={float(t.height):.3f}")
        print(f"BADGE      haut={hb:+.3f}  bas={float(badge.get_bottom()[1]):+.3f}  "
              f"larg={float(badge.width):.3f}  haut_obj={float(badge.height):.3f}")
        d = bt - hb
        print(f"⭐ ECART titre_bas - badge_haut = {d:+.3f}  "
              f"-> {'CHEVAUCHEMENT' if d < 0 else 'libre'}")

        if self.bas_lignes:
            g = self.para(self.bas_lignes, -2.80, fs=28)
            gb = float(g.get_bottom()[1])
            mh = float(m.get_top()[1])
            print(f"BLOC BAS   y demande=-2.800  haut={float(g.get_top()[1]):+.3f}  "
                  f"bas={gb:+.3f}  haut_obj={float(g.height):.3f}")
            d2 = gb - mh
            print(f"⭐ ECART bloc_bas - margo_haut = {d2:+.3f}  "
                  f"-> {'CHEVAUCHEMENT' if d2 < 0 else 'libre'}")
        print("===== FIN MESURE =====\n")


class MesureS1(_Mesure):
    titre = "Où va 1/x² ?"
    bas_lignes = [("1/x²  →  0", VERT_OK), ("quand x → +∞", VERT_OK)]


class MesureS2(_Mesure):
    titre = "∞ − ∞ fait 0 ?"
    bas_lignes = [("x² − 3x = x(x − 3)", VERT_OK), ("→  +∞", VERT_OK)]


# ⚠️ LES DEUX TITRES SUR DEUX LIGNES : un titre plus haut, et `Y_TITRE` le CENTRE,
# donc son bas descend vers le badge. C'est la que la cote fixe de 0,64 peut mordre.
class MesureS3(_Mesure):
    titre = ("Qui commande,", "très loin ?")
    fs_titre = 34


class MesureS5(_Mesure):
    titre = ("La droite qu'elle", "ne quitte plus")
    fs_titre = 30


class MesureS4(_Mesure):
    titre = "Un mur, et ça s'envole"
    fs_titre = 30


class MesureS6(_Mesure):
    titre = "Lire une asymptote"
    fs_titre = 30


# ⭐⭐ L'ETALON DU GARDE `BAS` DES SHORTS (§ 7.4 : un etalon FABRIQUE sa faute, il ne
# se sert jamais d'une serie vivante comme cas de test). Une fois `s1` et `s2`
# corriges, plus aucun bloc ne mord Ti-Margo — et « BAS 0 » redeviendrait un zero
# qu'on n'a pas eprouve. Ces deux scenes posent la faute exprès :
#   EtalonBasMord   doit imprimer UNE ligne BAS
#   EtalonBasLibre  doit n'en imprimer AUCUNE
class _Etalon(EcransLimShort):
    fichier_narration = None
    fichier_marques = None
    nom_voix = None
    y_bloc = 0.0
    attendu = ""

    def construct(self):
        self.margo = self.margo_bas()
        print(f"\n===== ETALON {type(self).__name__} : attendu = {self.attendu} =====")
        print(f"Ti-Margo haut = {float(self.margo.get_top()[1]):+.3f}  ·  "
              f"seuil = {self.ECART_MARGO}")
        g = self.para([("un bloc de controle", WHITE)], self.y_bloc, fs=28)
        print(f"bloc pose a y={self.y_bloc:+.3f}, bas reel = "
              f"{float(g.get_bottom()[1]):+.3f}")
        print("===== FIN ETALON =====\n")


class EtalonBasMord(_Etalon):
    # ⛔ Ti-Margo monte a −2,918 : un bloc d'une ligne (0,34 de haut) centre a −3,10
    # a son bas a −3,27, donc 0,35 DANS la mascotte.
    y_bloc = -3.10
    attendu = "UNE ligne BAS"


class EtalonBasLibre(_Etalon):
    # ⭐ Le meme bloc a −2,30 : bas a −2,47, libre de 0,45. Aucune ligne attendue.
    y_bloc = -2.30
    attendu = "AUCUNE ligne BAS"
