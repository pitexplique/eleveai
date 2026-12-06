# manim/poste2/sonde-ecran-fin.py
#
# L'ECRAN DE FIN DES DEUX SOCLES, AU FORMAT DE LIVRAISON, EN UNE IMAGE CHACUN.
#
# ⛔⛔ POURQUOI ELLE EXISTE. L'ecran de fin a change le 06/12 (« Abonne-toi ! » ->
# « ou sur YouTube », sur la parole de Frederic). La regle de la maison interdit un
# HD sans avoir regarde la planche A L'IMAGE -- et les douze apercus `-ql` datent
# d'AVANT ce geste. Or le geste ne touche qu'UN ecran, le DERNIER, et il est
# identique dans les six episodes (socle `EcransLim.page_abonnement`) et dans les
# six shorts (socle `EcransLimShort.fin_short`).
# ⭐ Donc DEUX images suffisent a juger les DOUZE : on ne refait pas douze videos
# pour un ecran commun. C'est le DIFF qui dicte la liste des rendus.
#
# ⭐ `-s` rend la derniere image de la scene, et ces deux methodes finissent justement
# sur l'ecran plein. Pas de MP4, pas de minutes de machine, et ⛔ PAS DE VERROU HD A
# PRENDRE : le verrou protege la machine d'un rendu long, celui-ci dure des secondes.
# On ne le contourne pas -- il ne s'applique pas.
#
#   python -m manim render -qh -s --media_dir manim/scripts/terminale/media-sonde-fin \
#       manim/poste2/sonde-ecran-fin.py SondeFinPaysage
#   python -m manim render -qh -s --media_dir manim/scripts/terminale/media-sonde-fin \
#       manim/poste2/sonde-ecran-fin.py SondeFinShort
#
# ⚠️ `media_dir` lui est propre : aucun controle de la serie ne doit comparer un HD de
# livraison a cette image jetable.
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RACINE))
sys.path.insert(0, str(RACINE / "scripts" / "terminale"))

from lim_reference import LimReference  # noqa: E402
from lim_reference_short import LimReferenceShort  # noqa: E402


class SondeFinPaysage(LimReference):
    """⛔ Ne joue QUE l'ecran de fin du socle 16:9, herite de l'episode reel."""

    def construct(self):
        self.page_abonnement()


class SondeFinShort(LimReferenceShort):
    """⛔ Ne joue QUE l'ecran de fin du socle 9:16, herite du short reel."""

    def construct(self):
        self.fin_short()
