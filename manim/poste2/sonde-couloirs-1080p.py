# manim/poste2/sonde-couloirs-1080p.py
#
# LES ECRANS A COULOIR, RENDUS AU FORMAT DE LIVRAISON (1920x1080), EN UNE IMAGE.
#
# ⛔⛔ POURQUOI ELLE EXISTE. J'ai ecrit « a l'image, la bande ambre n'est pas visible
# du tout » -- mesure prise sur un `-ql` 480p, ou la bande fait 11,1 px. La LIVRAISON
# est en 1080p, ou elle en fait 24,9 : plus du double. ⛔ On ne restructure pas une
# figure, et on ne lui retire surtout pas son axe des abscisses, sur la foi d'un
# format qui n'est pas celui qu'on livre.
#
# ⭐⭐ LA LIGNE DE PARTAGE, et elle vaut pour toute la serie :
#   · ce qui depend de la GEOMETRIE (une etiquette traversee, un recouvrement, un
#     couloir vide) est INVARIANT D'ECHELLE : un `-ql` suffit a le trouver ET a le juger ;
#   · ce qui depend de la TAILLE (un texte, un trait, une bande, un ecart) depend du
#     format. 480p est le cas PESSIMISTE : une correction de taille decidee la est
#     sure, mais ⛔ une RESTRUCTURATION decidee la peut etre injustifiee.
#
# ⭐ UNE SEULE IMAGE, ET PAS DE VIDEO : `-s` rend la derniere image de la scene, et
# `idee()` finit justement bande posee. Donc pas de MP4, pas de minutes de machine, et
# ⛔ PAS DE VERROU HD A PRENDRE : le verrou protege la machine d'un rendu long, et
# celui-ci dure quelques secondes. On ne le contourne pas, il ne s'applique pas.
#
#   python -m manim render -qh -s --media_dir manim/scripts/terminale/media-sonde-e5 \
#       manim/poste2/sonde-e5-couloir-1080p.py SondeCouloirE5
#
# ⚠️ Elle n'ecrit RIEN dans `media-lim` : son `media_dir` lui est propre, pour qu'aucun
# controle de la serie ne compare un HD de livraison a cette image jetable.
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RACINE))
sys.path.insert(0, str(RACINE / "scripts" / "terminale"))

from lim_asymptote import LimAsymptote  # noqa: E402
from lim_reference import LimReference  # noqa: E402
from lim_infini import LimInfini  # noqa: E402


class SondeCouloirE5(LimAsymptote):
    """⛔ Ne joue QUE `02-idee`. Elle herite de l'episode reel : si la sonde montrait
    autre chose que ce que l'episode rend, elle ne vaudrait rien."""

    def construct(self):
        self.idee()


class SondeCouloirE1(LimReference):
    """`02-idee` d'e1 : bande y = 0 ± 0,15, la plus haute de la serie."""

    def construct(self):
        self.idee()


class SondeCouloirE3(LimInfini):
    """`05-appliquer` d'e3 : bande y = 0 ± 0,60, avec un marcheur qui va jusqu'a 20."""

    def construct(self):
        self.appliquer()
