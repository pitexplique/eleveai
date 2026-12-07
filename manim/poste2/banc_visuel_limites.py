# -*- coding: utf-8 -*-
# manim/poste2/banc_visuel_limites.py
#
# LA SCENE JETABLE QUI FAIT VOIR LE SEUL COMPORTEMENT VISUEL NON MESURE DU SOCLE.
#
#   python -m manim render -ql manim/poste2/banc_visuel_limites.py BancVisuelLimites \
#       --media_dir manim/scripts/terminale/media-lim-banc
#
# =====================================================================================
# ⛔⛔ POURQUOI ELLE EXISTE, ET POURQUOI MAINTENANT
# `g_marcheur.vers()` transforme ses deux lectures EN PLACE (`Transform`), et les deux
# textes n'ont pas le meme nombre de glyphes (« 2,5 » en a 3, « 2,667 » en a 5).
# Personne dans la maison n'a jamais regarde a quoi ressemble ce morphe A MI-COURSE.
# ⭐ Et une planche de contact ne le montrera JAMAIS : elle garde la DERNIERE image de
# chaque ecran, celle ou tout est deja propre. Il faut viser le MILIEU du `play`.
# ⛔ Le socle GELE des qu'un episode est mesure sur lui : si le morphe est illisible,
# le remede est dans le socle, donc c'est avant le premier episode ou jamais. La serie
# voisine a paye exactement ca -- quatre causes nommees, aucune corrigeable.
#
# ⛔⛔ CE FICHIER N'EST PAS UN EPISODE, ET SON NOM LE DIT.
# Aucun nom `lim_<notion>` : ces douze noms appartiennent aux filles d'ecriture, et un
# fichier a leur nom les ferait ecrire par-dessus. Il ne porte pas de `nom_voix`, il
# n'appelle PAS `dire()` (il n'y a aucune voix), et il n'est dans aucune table d'outil.
# ⭐ Il est jetable : son seul produit est un MP4 dans `media-lim-banc`, qui n'est le
# `media_dir` d'aucun autre outil -- deux Manim dans le meme dossier corrompent le
# cache texte->SVG.
#
# ⭐⭐ IL IMPRIME L'INSTANT ET LA DUREE DE CHAQUE `play`, parce que c'est la seule
# facon de viser le MILIEU d'un morphe avec `ffmpeg -ss` au lieu de le chercher.
# Chaque ligne « MORPHE k debut=<t> duree=<d> milieu=<t+d/2> » est lue par
# `images-morphe-limites.sh`.
# =====================================================================================
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts" / "terminale"))

from lim_ecrans import EcransLim  # noqa: E402

from manim import *  # noqa: E402,F401,F403


# ⭐ Les quatre abscisses sont choisies pour que les LECTURES changent de LONGUEUR a
# chaque pas -- c'est la seule chose qui met le morphe a l'epreuve :
#   x : « 2 » (1 glyphe) -> « 2,5 » (3) -> « 2,667 » (5) -> « 2,75 » (4)
#   y : f(x) = 3 - 1/x, donc « 2,5 » -> « 2,6 » -> « 2,625 » -> « 2,636 »
# ⛔ Un pas qui garde la meme longueur ne prouverait rien : `align_data` n'aurait rien
# a completer, et le morphe serait une simple deformation.
XS = [2.0, 2.5, 2.667, 2.75]
DUREE_PAS = 1.5   # ⭐ 1,5 s et non 0,8 : a 0,8 le milieu dure 6 images a 15 fps, et
                  # viser 6 images avec `-ss` ne laisse aucune marge. Le DEFAUT du
                  # socle reste 0,8 -- on allonge pour REGARDER, pas pour corriger.


def f(x):
    return 3.0 - 1.0 / x


class BancVisuelLimites(EcransLim):
    """Trois ecrans, aucun texte de cours : on vient voir des GESTES."""

    identite = "banc visuel — limites"
    fichier_marques = None

    def _jouer(self, etiquette, anims, duree):
        """Un `play` dont on IMPRIME l'instant et la duree. ⛔ Sans ca, le milieu du
        morphe se cherche a tatons, et on finit par extraire la derniere image -- c'est
        exactement ce que fait une planche de contact."""
        t0 = self.renderer.time
        print(f"MORPHE {etiquette} debut={t0:.3f} duree={duree:.3f} "
              f"milieu={t0 + duree / 2:.3f}", flush=True)
        self.play(*anims)
        print(f"MORPHE-FIN {etiquette} fin={self.renderer.time:.3f}", flush=True)

    def construct(self):
        self._poses, self._frontieres = {}, {"x": [], "y": []}
        self._cle_voix = "banc"

        # ═══ ECRAN 1 — LE MARCHEUR, QUATRE PAS, LECTURES DE LONGUEURS DIFFERENTES ══
        titre = self.titre_ecran("le marcheur : quatre pas")
        G = self.graphe(f, (0.5, 8, 1), (0, 4, 1),
                        grad_x=(1, 3, 5, 7), grad_y=(1, 2, 3))
        M = self.g_marcheur(G, XS)
        self.add(titre, G, G.cf, M)
        print(f"ECRAN 01-marcheur t={self.renderer.time:.2f}", flush=True)
        self.wait(0.6)
        for k, x in enumerate(XS[1:], 1):
            self._jouer(f"pas{k}", M.vers(x, run_time=DUREE_PAS), DUREE_PAS)
            self.wait(0.5)

        # ⭐ et le RETOUR, un pas vers la GAUCHE : le chemin est renverse
        # (`reverse_points`), et c'est le seul endroit ou ce code tourne.
        self._jouer("retour", M.vers(2.0, run_time=DUREE_PAS), DUREE_PAS)
        self.wait(0.5)
        self.play(*self.g_effacer(G), FadeOut(titre), run_time=0.4)

        # ═══ ECRAN 2 — LE COULOIR, PLEIN PUIS `depuis=` ════════════════════════════
        titre = self.titre_ecran("le couloir, et « a partir d'un moment »")
        G = self.graphe(f, (0.5, 8, 1), (0, 4, 1), grad_x=(1, 3, 5, 7),
                        grad_y=(1, 2, 3))
        self.add(titre, G, G.cf)
        print(f"ECRAN 02-couloir t={self.renderer.time:.2f}", flush=True)
        # ⛔⛔ ON AJOUTE ET ON RETIRE L'OBJET **RENDU**, JAMAIS UN MORCEAU, et ce
        # banc l'a appris a ses depens : ma premiere version faisait
        # `FadeOut(C.bande)` puis `FadeIn(C2.bande)`. Resultat mesure a l'image : la
        # bande ambre et la droite y = 3 ont SURVECU a l'ecran suivant.
        # ⭐ La cause, et elle est dans la docstring de `_g_inscrire` : `g_effacer`
        # cherche l'objet INSCRIT (`C`, `C2`) dans ce qui est a l'ecran. Si la scene
        # ne tient qu'un enfant, l'objet inscrit n'y est pas -- et `Scene.remove` d'un
        # enfant RESTRUCTURE la liste de la scene, ce qui retire le parent au passage.
        # ⛔ Les deux regles du socle (« ajoute l'objet rendu », « pas de FadeOut a la
        # main sur un morceau ») ne sont donc pas des conventions : elles sont ce qui
        # fait marcher l'effacement.
        C = self.g_couloir(G, 3.0, 0.25)
        self._jouer("couloir-plein", [FadeIn(C)], 0.6)
        self.wait(0.8)
        self.play(FadeOut(C), run_time=0.3)
        C2 = self.g_couloir(G, 3.0, 0.25, depuis=4.0)
        self._jouer("couloir-depuis", [FadeIn(C2)], 0.6)
        self.wait(0.8)
        self.play(*self.g_effacer(G), FadeOut(titre), run_time=0.4)

        # ═══ ECRAN 3 — LE MUR, ET LA FLECHE ════════════════════════════════════════
        titre = self.titre_ecran("le mur, et « ca continue »")
        # ⭐ une fonction qui EXPLOSE en 1 : c'est le propos du mur.
        G = self.graphe(lambda x: 1.0 / (x - 1.0), (1.2, 6, 1), (0, 4, 1),
                        grad_x=(2, 3, 4, 5), grad_y=(1, 2, 3))
        self.add(titre, G, G.cf)
        print(f"ECRAN 03-mur t={self.renderer.time:.2f}", flush=True)
        mur = self.g_mur(G, 1.2)
        fl_x = self.g_fleche_infini(G, "x", 1)
        fl_y = self.g_fleche_infini(G, "y", 1)
        self._jouer("mur", [Create(mur), GrowArrow(fl_x), GrowArrow(fl_y)], 0.8)
        self.wait(1.0)
        print(f"FIN t={self.renderer.time:.2f}", flush=True)
