# lim_asymptote.py
# EleveAI — Maths Tle spé — paysage « La batterie se charge : atteindra-t-elle
# vraiment 100 % ? » (16:9), ceinture VERTE. Micro du coach :
# limite_fonction_asymptote (notion limite_fonction). Épisode 5 sur 6 de la série
# « LIMITES DE FONCTIONS ». Centre : technologie-ia (liste fermée
# lib/videos/centres-interet.ts).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, la batterie, et l'accroche « une droite que la courbe
#                     ne quitte plus » ;
#   · 01-situation  : C(t) = 100 − 80e^(−0,4t), trois charges lues sur la courbe ;
#   · 02-idee       : LE COULOIR — la bande 100 ± 3 que la courbe ne quitte plus ;
#   · 03-theoreme   : horizontale y = L / verticale x = a, et les DEUX ÉCRITURES ;
#   · 04/04b        : question-pause n° 1 (l'asymptote horizontale de 2 + 1/x → A) ;
#   · 05-appliquer  : les DEUX asymptotes de (3x + 1)/(x − 1) ;
#   · 06-piege      : ⛔⛔ une courbe PEUT couper son asymptote ;
#   · 07/07b        : question-pause n° 2 (l'asymptote verticale de 5/(x − 3) → B) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — les deux asymptotes de (2x − 1)/(x + 2) ;
#   · 10-finale / 11-abonne.
#
# ⚠️⚠️ CET ÉPISODE PORTE UNE DÉCISION DE SÉRIE, ÉCRITE AVANT LE PREMIER ÉPISODE
#   (§ 4.1 de manim/REPRISE-limites-terminale.md) : **une courbe PEUT couper son
#   asymptote.** ⛔ Donc AUCUN écran de la série ne dit « elle s'en approche sans
#   jamais la toucher » comme une règle — c'est la faute de maths la plus fréquente du
#   chapitre, et `06-piege` existe pour la démonter EN LA MONTRANT, sur
#   2 + (sin x)/x, qui traverse sa propre asymptote en π, en 2π, en 3π.
#   ⭐ La formule de la série, et elle est tenue partout : **le couloir se referme, il
#   n'interdit rien.**
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/lim_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici — et ce socle est GELÉ.
# ⚠️ Bonne réponse : 04 → A, 07 → B (§ 4.5 de REPRISE-limites-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
#
# ⚠️⚠️ LES DEUX ÉCRANS DE QUESTION NE PORTENT AUCUNE COURBE, ET C'EST UN ARBITRAGE
#   PESÉ : la courbe de 2 + 1/x s'aplatit visiblement sur la hauteur 2, et celle de
#   5/(x − 3) longe visiblement la verticale x = 3. Les deux figures AFFICHENT leur
#   réponse. ⭐ La colonne de gauche porte donc la fonction et la DÉFINITION rappelée
#   — c'est-à-dire la méthode, jamais le résultat — et la courbe arrive en `04b` et
#   `07b`, où elle PROUVE au lieu de souffler.
#
# ⛔⛔ CAUSE N° 4 DU § 5.2 — « un texte posé sur une figure n'est vu par PERSONNE » :
#   sur `04b` et `07b` les cartes occupent la colonne de droite, donc la figure ET le
#   texte tiennent dans la moitié gauche. La figure est bornée à x ∈ [−6,6 ; −2,6] et
#   la bande de texte part de −2,35, avec sa largeur MESURÉE sur la pile de cartes.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   MEDIA_SUFFIXE=-b bash manim/poste2/dry-limites.sh e5

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans import ROUGE_LIM, CompteARebours, EcransLim, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-maths-limites.py`.
# ⛔⛔ TROIS CARTES, JAMAIS QUATRE : `q_tete` boucle sur `zip("ABC", choix)` et `zip`
# tronque EN SILENCE. ⭐ Les deux leurres portent leur FAUSSE JUSTIFICATION, donc la
# bonne réponse est la PLUS COURTE (§ 4.6).
# ⚠️ ET LES DEUX LEURRES « C » SONT LA MÊME ERREUR DE SÉRIE, DANS LES DEUX SENS :
# en `04` on propose une VERTICALE là où on demandait l'horizontale, en `07` une
# HORIZONTALE là où on demandait la verticale. C'est la confusion que `03-theoreme`
# annonce comme « notée au baccalauréat », et l'épisode la met en jeu deux fois.
Q04 = (["L'asymptote horizontale", "de 2 + 1/x en +∞", "est la droite :"],
       # ⛔⛔ LES DEUX LEURRES ONT PERDU LEUR JUSTIFICATION SUR LA CARTE — DÉCISION DE
       # FRÉDÉRIC (02/12/2026), et elle corrige un défaut mesuré que le § 4.6 de la
       # note recommandait sans le voir.
       # Le § 4.6 voulait des leurres qui PORTENT leur fausse raison, ce qui est juste
       # pédagogiquement — mais `carte_choix()` RAPETISSE le texte qui dépasse la
       # carte. Résultat mesuré sur la série : la bonne réponse, qui est la plus
       # courte, reste la SEULE carte en grand, **17 fois sur 18**. Un élève pouvait
       # répondre juste en choisissant la plus grande.
       # ⭐ Le remède garde l'intention du § 4.6 et supprime la fuite : la raison du
       # leurre ne disparaît pas, elle DESCEND sur l'écran de réponse (`04b` porte
       # déjà « B : 1/x ne vaut pas 1, il tend vers 0 » et « C : c'est la VERTICALE,
       # pas l'horizontale »), où elle est lue au bon moment — après le choix.
       [("y = 2",), ("y = 3",), ("x = 0",)],
       {"fs_enonce": 32}, "A")

Q07 = (["L'asymptote verticale", "de 5/(x − 3)", "est la droite :"],
       [("x = 5",), ("x = 3",),
        ("y = 3",)],
       {"fs_enonce": 32}, "B")

# la charge de la batterie, en %, t minutes après le branchement
CHARGE = lambda t: 100.0 - 80.0 * float(np.exp(-0.4 * float(t)))
# 2 + 1/x : limite 2 en +∞, donc asymptote horizontale y = 2
DEUX_PLUS = lambda x: 2.0 + 1.0 / float(x)
# (3x + 1)/(x − 1) : les DEUX asymptotes à la fois, x = 1 et y = 3
HOMO = lambda x: (3.0 * float(x) + 1.0) / (float(x) - 1.0)
# 2 + (sin x)/x : limite 2 en +∞, et elle COUPE y = 2 une infinité de fois
SINUS = lambda x: 2.0 + float(np.sin(float(x))) / float(x)
# 5/(x − 3) : asymptote verticale x = 3, et horizontale y = 0
CINQ = lambda x: 5.0 / (float(x) - 3.0)


class LimAsymptote(EcransLim):
    nom_voix = "terminale-lim-asymptote"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu, et le
    # garde « MARQUES » du dry run est DÉSARMÉ. ⛔ Tant que cette ligne vaut None, la
    # SYNCHRONISATION N'EST PAS MESURÉE : les zéros de RETARD et d'AUDIT-AVANCE sont
    # muets PAR CONSTRUCTION.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_asymptote_marques.json"

    # ── les outils de cet épisode ───────────────────────────────────────────

    def deux_branches(self, f, a, xr, yr, eps_g, eps_d, **kw):
        """Un repère et la courbe de `f` DE PART ET D'AUTRE de son pôle `a`.

        ⛔⛔ POURQUOI DEUX TRACÉS ET PAS UN : `graphe` trace UN intervalle. Une courbe
        tracée à travers son pôle relie les deux branches par un trait quasi vertical
        — c'est-à-dire qu'elle dessine, au milieu de la figure, exactement ce que la
        série enseigne à ne pas croire : que la fonction « passe » par l'infini.
        ⭐ La seconde branche passe par `_g_inscrire` : sans ça elle ne serait dans
        AUCUN des quatre registres que `g_effacer` connaît, et elle SURVIVRAIT à
        l'écran suivant (§ 5.2, règle 1).
        ⚠️⚠️ ET ELLE EST RECOPIÉE DANS CHAQUE ÉPISODE QUI EN A BESOIN, PAS AJOUTÉE AU
        SOCLE : les deux socles sont GELÉS depuis qu'un épisode est mesuré sur eux
        (§ 10.1, interdit n° 3), et une correction de socle périmerait toutes les
        planches faites. ⛔ Duplication assumée, pas un oubli.
        ⚠️ Le garde `HORS-FENETRE` de `graphe` ne regarde QUE le premier tracé : on
        échantillonne donc la seconde branche ici, avec la même famille de marqueur."""
        G = self.graphe(f, xr, yr, trace=(xr[0], a - eps_g), **kw)
        droite = self.courbe(G.ax, f, a + eps_d, xr[1], color=BLEU_CALCUL)
        deborde = [(x, f(x)) for x in np.linspace(a + eps_d, xr[1], 40)
                   if not (yr[0] - 1e-9 <= f(x) <= yr[1] + 1e-9)]
        if deborde:
            pire = max(deborde, key=lambda c: abs(c[1]))
            print(f"HORS-FENETRE {getattr(self, '_cle_voix', '?')} deux_branches : la "
                  f"branche de DROITE sort de [{yr[0]} ; {yr[1]}] sur "
                  f"{len(deborde)}/40 points, au pire f({pire[0]:.2f}) = {pire[1]:.2f}",
                  flush=True)
        G.droite_branche = droite
        self._g_inscrire(G, droite)
        return G

    def bande_milieu(self, cartes):
        """La bande de texte des ÉCRANS DE RÉPONSE : entre la figure et les cartes.

        ⛔⛔ RIEN N'EST ÉCRIT EN DUR ICI, ET C'EST LA RÈGLE 3 DU § 5.2 (six des douze
        défauts visuels de la série voisine venaient d'un nombre écrit à la main dans
        un `reponse_*()`). Les deux cotes rendues sont MESURÉES, et les voici :
          · `xm` = le bord GAUCHE de la pile de cartes, moins 0,25 — interrogé sur les
            cartes que le socle vient de poser ;
          · `y0` = le haut utile du cadre RÉEL, lu par `_bornes_cadre()` du socle (et
            non un ±4,0 du 16:9 recopié).
        ⭐ Le commentaire ne promet aucune mesure qu'il ne fasse : les deux lignes
        ci-dessous SONT la mesure."""
        xm = min(float(c.get_left()[0]) for c in cartes) - 0.25
        _bx, by = self._bornes_cadre()
        return xm, by - 0.62

    def sous_milieu(self, mob, precedent, xm, buff=0.26, x0=-2.35):
        """Poser un bloc SOUS le précédent dans la bande du milieu, borné à droite.

        ⛔ `sous()` du socle borne à `BORD_X` (6,6) : utilisé ici, il laisserait un
        bloc courir SOUS les cartes. On borne donc à `xm`, mesuré sur les cartes.
        ⛔⛔ ET LE GARDE `BAS` DE `sous()` NE S'APPLIQUE PAS À CE CHEMIN : un bloc qui
        descend sans que personne ne le dise est exactement ce que le § 5.2 reproche.
        On le refait donc ici, sur le bas utile du cadre RÉEL."""
        mob.next_to(precedent, DOWN, buff=buff).align_to(precedent, LEFT)
        if mob.get_right()[0] > xm:
            mob.scale_to_fit_width(xm - x0)
            mob.next_to(precedent, DOWN, buff=buff).align_to(precedent, LEFT)
        _bx, by = self._bornes_cadre()
        if mob.get_bottom()[1] < -by + 0.45:
            print(f"BAS sous_milieu {getattr(self, '_cle_voix', '?')} : le bloc "
                  f"descend a {float(mob.get_bottom()[1]):.2f}, sous "
                  f"{-by + 0.45:.2f} (bas utile du cadre reel {-by:.3f})", flush=True)
        return mob

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Limites de fonctions", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⚠️ ANCRÉ SUR LE NOMBRE, PAS SUR LA PHRASE : une ligne qui porte un nombre
        # s'ancre sur CE nombre, sinon il est à l'écran avant d'être dit.
        self.au_fin("tu regardes le pourcentage monter")
        h = self.lettres(self.t("la batterie se charge", 42, ORANGE_RETENUE))
        self.play(FadeIn(h.move_to(P(-0.6, 1.25))))
        # ⭐ L'ACCROCHE, et elle paraît TÔT — vers 8 s de voix (§ 4.3). ⛔ Elle ne
        # contient la réponse d'aucune des deux questions-pauses (04 → y = 2,
        # 07 → x = 3) : contre-contrôle fait un par un.
        self.au_mot("Une droite que la courbe ne quitte plus")
        a = self.t("une droite que la courbe ne quitte plus", 34, GREY_A, larg=10.4)
        self.play(FadeIn(a.move_to(P(-0.6, 0.35)), shift=UP * 0.12))
        self.au_mot("la batterie atteindra-t-elle vraiment 100 %")
        b = self.lettres(self.t("atteindra-t-elle vraiment 100 % ?", 44, BLEU_CALCUL,
                                larg=11.0))
        self.play(FadeIn(b.move_to(P(-0.6, -0.75)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def batterie(self, xr=(-1.2, 13.0, 1), yr=(-12, 118, 20), grad_x=(5, 10),
                 grad_y=(20, 100), trace=(0.0, 12.6)):
        """Le repère de la batterie : la charge en % en fonction du temps.
        ⚠️ `xr` commence AVANT zéro, délibérément : sinon l'axe des ordonnées se colle
        au bord gauche du repère, ses graduations lui prennent la place, et tout ce
        qu'on voudrait poser à gauche part à DROITE — c'est-à-dire par-dessus la
        courbe (§ 5.1 du socle, point mesuré au banc)."""
        return self.graphe(CHARGE, xr, yr, grad_x=grad_x, grad_y=grad_y, trace=trace)

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La charge de la batterie", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.batterie()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        tps = self.t("t : minutes", 24).next_to(G.ax.c2p(8.0, -12), DOWN, buff=0.16)
        pct = self.t("charge (%)", 24, BLEU_CALCUL)
        pct.next_to(G.ax.c2p(0, 112), RIGHT, buff=0.14)
        self.play(FadeIn(self.sans_audit(tps)), FadeIn(self.sans_audit(pct)))

        self.au_fin("e puissance moins zéro virgule 4 t")
        self.play(Create(G.cf), run_time=0.9)
        b1 = self.pile([self.t("C(t) = 100 − 80e^(−0,4t)", 32, BLEU_CALCUL)], 2.55)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("il reste 20 %")
        self.play(FadeIn(self.g_pt(G, 0.0, 20.0, BLEU_CALCUL), scale=2), run_time=0.3)
        b2 = self.sous(self.lettres(self.t("0 min  →  20 %", 30)), b1)
        self.play(FadeIn(b2))

        self.au_fin("on est à 89 %")
        self.play(FadeIn(self.g_pt(G, 5.0, CHARGE(5.0), BLEU_CALCUL), scale=2),
                  run_time=0.3)
        b3 = self.sous(self.lettres(self.t("5 min  →  89 %", 30)), b2)
        self.play(FadeIn(b3))

        self.au_fin("on est à 98,5 %")
        self.play(FadeIn(self.g_pt(G, 10.0, CHARGE(10.0), ORANGE_RETENUE), scale=2),
                  run_time=0.3)
        b4 = self.sous(self.lettres(self.t("10 min  →  98,5 %", 30, ORANGE_RETENUE)),
                       b3)
        self.play(FadeIn(b4))

        self.au_mot("elle semble viser une hauteur")
        fin = self.sous(self.pile([self.t("elle ralentit…", 28, JAUNE_TITRE),
                                   self.t("et elle vise une hauteur", 26,
                                          JAUNE_TITRE)], 0), b4, buff=0.28)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le couloir se referme", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.batterie()
        self.add(G.ax, G.etiq, G.cf)
        self.play(FadeIn(self.g_fleche_infini(G, "x", 1)), run_time=0.4)

        # ⛔⛔ LE MARCHEUR EST NU (`lire=False`), ET LA RAISON EST UNE MESURE, PAS UN
        # GOÛT. `_m_etiq` écrit la valeur lue avec `nombre(round(v, 3))` : sur cette
        # fonction les quatre charges valent 64,054 · 89,167 · 96,737 · 99,016, donc
        # la lecture poserait des étiquettes de six caractères — et surtout **un
        # pourcentage de batterie ne se lit pas à trois décimales**. Ce serait du
        # bruit là où l'épisode veut une hauteur.
        # ⭐ Le MOUVEMENT reste — c'est le geste de la série — et les quatre valeurs
        # sont DITES par la voix et ÉCRITES arrondies dans la colonne de droite, où
        # elles se lisent. ⚠️ Et le geste de LECTURE complet (point + deux pointillés
        # + deux valeurs sur les axes) est porté par `02-idee` de l'épisode 4, sur des
        # valeurs rondes : la série ne le perd pas, cet écran-là ne le rejoue pas.
        # ⛔⛔ `FadeIn(M)` et non `FadeIn(M.pt)` : `g_effacer` teste l'appartenance à
        # la famille de la scène (docstring de `_g_inscrire`).
        self.au_mot("Alors regardons de près, et marchons")
        M = self.g_marcheur(G, [2.0, 5.0, 8.0, 11.0], lire=False)
        self.play(FadeIn(M), run_time=0.4)

        self.au_fin("la charge vaut 64 %")
        b1 = self.pile([self.t("2 min  →  64 %", 28, VIOLET_ACCENT)], 2.65)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.au_fin("elle vaut 89 %")
        self.play(*M.vers(5.0), run_time=0.8)
        b2 = self.sous(self.lettres(self.t("5 min  →  89 %", 28, VIOLET_ACCENT)), b1,
                       buff=0.20)
        self.play(FadeIn(b2))
        self.au_fin("À 8 minutes, 96,7 %")
        self.play(*M.vers(8.0), run_time=0.8)
        b3 = self.sous(self.lettres(self.t("8 min  →  96,7 %", 28, VIOLET_ACCENT)), b2,
                       buff=0.20)
        self.play(FadeIn(b3))
        self.au_fin("À 11 minutes, 99 %")
        self.play(*M.vers(11.0), run_time=0.8)
        b4 = self.sous(self.lettres(self.t("11 min  →  99 %", 28, VIOLET_ACCENT)), b3,
                       buff=0.20)
        self.play(FadeIn(b4))

        # ⭐⭐ LE COULOIR : la bande y = 100 ± 3, et la droite y = 100. `depuis=6` ne
        # dessine la bande qu'à DROITE de 6 — et c'est tout le propos : c'est ce qui
        # fait voir « à partir d'un moment, elle ne la quitte plus ».
        self.au_mot("je trace une bande ambre autour de la hauteur 100")
        # ⛔⛔ `depuis=9`, ET C'ETAIT 6 — UNE FAUTE DE MATHEMATIQUES (02/12/2026).
        # La bande vaut [97 ; 103], et C(6) = 100 − 80e^(−2,4) = **92,743** : la courbe
        # etait franchement DEHORS en 6. Elle n'entre qu'a t = 8,2085, ou C vaut
        # exactement 97. L'ecran ecrivait « des 6 min : elle n'en sort plus » et la
        # voix le disait aussi : **l'ecran et la voix affirmaient ce que la figure
        # contredisait**, sur l'episode dont le couloir EST le geste.
        # ⭐⭐ Trouvee A L'OEIL par une lectrice, recalculee avant d'etre crue, puis
        # transformee en garde `COULOIR-VIDE` -- qui en a sorti SEPT AUTRES.
        # ⛔ LE REMEDE N'EST PAS D'ELARGIR LA BANDE : le demi-couloir EST l'epsilon
        # qu'on illustre, et l'elargir pour y faire entrer la courbe reviendrait a
        # changer l'enonce pour qu'il colle a la figure. On deplace `depuis`, ce qui
        # est litteralement la definition : « A PARTIR D'UN CERTAIN MOMENT ».
        # ⭐ 9 et non 8,21 : vrai (C(9) = 97,81, dans la bande), rond, et la phrase
        # garde sa force.
        self.play(FadeIn(self.g_couloir(G, 100.0, 3.0, depuis=9.0)), run_time=0.8)

        self.au_mot("elle n'en ressort plus jamais")
        b5 = self.sous(self.t("dès 9 min : elle n'en sort plus", 26, ORANGE_RETENUE),
                       b4, buff=0.30)
        self.play(FadeIn(b5))

        self.au_fin("est égale à 100")
        b6 = self.sous(self.lettres(self.t("lim C(t) = 100  en +∞", 30, VERT_OK)), b5,
                       buff=0.28)
        self.play(FadeIn(b6, scale=1.1))

        # ⛔ LA SÉRIE NE DIT JAMAIS « SANS JAMAIS LA TOUCHER » : le couloir se referme,
        # il n'interdit rien. C'est la décision de série que `06-piege` démontre.
        self.au_mot("c'est une asymptote horizontale à la courbe")
        b7 = self.sous(self.lettres(self.t("y = 100 : asymptote", 30, VERT_OK)), b6,
                       buff=0.24)
        self.play(FadeIn(b7))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Deux familles, deux écritures", 38)
        self.play(Write(titre), run_time=0.5)
        # ⛔ PAS DE FIGURE ICI, ET C'EST MESURÉ : cet écran porte CINQ lignes de règle,
        # dont deux équivalences longues. Dans la colonne de droite (4,4 de large)
        # elles tombent sous 20 px, illisibles sur un téléphone — et un bloc rapetissé
        # ne se voit nulle part ailleurs qu'à l'image. Elles prennent toute la largeur.
        # ⭐ Les figures ont servi à `01` et `02` : le propos ici est une RÈGLE.
        self.au_mot("il y a deux familles d'asymptotes")
        d = self.t("deux familles : horizontale, et verticale", 38, JAUNE_TITRE,
                   larg=11.0)
        self.play(FadeIn(d.move_to(P(-0.4, 2.5))))

        # ⛔ Une ligne, un repère : sans cela les règles paraissent d'un coup, et leurs
        # symboles sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("lim f(x) = L  en ±∞   ⟹   asymptote  y = L",
                   "est une asymptote horizontale à la courbe", BLEU_CALCUL, 34),
                  ("lim f(x) = ±∞  en a   ⟹   asymptote  x = a",
                   "est une asymptote verticale à la courbe", BLEU_CALCUL, 34),
                  ("horizontale : y = …          verticale : x = …",
                   "une verticale s'écrit x égale quelque chose", JAUNE_TITRE, 32),
                  ("les confondre coûte le point, calcul juste ou pas",
                   "même quand le calcul était juste", ROUGE_LIM, 30)]
        bloc = VGroup(*[self.t(s, fs, c, larg=11.0) for s, _, c, fs in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.4, 0.05))
        self.lettres(bloc)
        for l, (_, mot, _c, _fs) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE DE GAUCHE PORTE LES DONNÉES ET LA MÉTHODE, JAMAIS LE VERDICT
        # — et ici aucune courbe : voir l'en-tête du fichier. La courbe de 2 + 1/x
        # s'aplatit visiblement sur la hauteur 2, donc elle AFFICHE la réponse A.
        # ⭐ Ce qui reste est la définition rappelée : il manque encore à l'élève la
        # limite de 1/x en +∞, et c'est exactement la compétence visée.
        # ⚠️ `xmax` est dérivé de `XL`, la borne de la colonne de droite du socle, et
        # non d'un nombre choisi au hasard : la donnée s'arrête avant les cartes.
        self.au_mot("L'asymptote horizontale de 2 plus 1 sur x")
        f1 = self.gauche(self.lettres(self.t("f(x) = 2 + 1/x", 48, BLEU_CALCUL)),
                         1.75, xmax=XL - 0.5)
        rap = self.gauche(self.t("asymptote horizontale :", 30, GREY_A), 0.45,
                          xmax=XL - 0.5)
        met = self.gauche(self.lettres(self.t("la droite  y = lim en +∞", 34)), -0.60,
                          xmax=XL - 0.5)
        fig_q = VGroup(f1, rap, met)
        self.play(FadeIn(f1), run_time=0.4)
        self.play(FadeIn(rap), FadeIn(met), run_time=0.4)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        # ⛔⛔ LES CARTES SORTENT DE L'AUDIT, ET C'EST MESURÉ. `AUDIT=1` cherche chaque
        # nombre AFFICHÉ dans le texte de la voix ; la carte C écrit « 0 » et la voix
        # dit « zéro ». C'est la limite assumée de la série (docstring de `lettres()`).
        # ⭐ `lettres()` et non `sans_audit()` : avec `AUDIT_TOUT=1` ces nombres
        # redeviennent visibles, donc l'inventaire reste possible.
        self.lettres(cartes)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "A")
        # ⭐ LA RÈGLE SANS EXCEPTION (§ 5.2, règle 2) : une `question_*()` REND ses
        # objets à son appelant, et la réponse les efface avant de tracer.
        return cartes, pause, rebours, fig_q

    def reponse_1(self, cartes, pause, rebours, fig_q):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : il hérite de tout ce que
        # l'écran de question a posé (§ 5.2, règle 2).
        self.play(FadeOut(fig_q), run_time=0.3)
        xm, y0 = self.bande_milieu(cartes)

        self.au_fin("en plus l'infini est donc zéro")
        b1 = self.gauche(self.lettres(self.t("1/x  →  0", 42, VERT_OK)), y0, xmax=xm,
                         x0=-2.35)
        self.play(FadeIn(b1, scale=1.1))
        self.au_fin("c'est-à-dire vers 2")
        b2 = self.sous_milieu(self.lettres(self.t("2 + 1/x  →  2", 38, VERT_OK)), b1,
                              xm)
        self.play(FadeIn(b2))

        # ⭐ LA FIGURE ARRIVE MAINTENANT, ET ELLE PROUVE. Marcheur NU pour la raison
        # mesurée du § 5.1 du socle : sur un repère de 4,0 de large, les deux lectures
        # du marcheur n'ont aucun couloir libre à gauche de l'axe des ordonnées.
        self.au_mot("Regarde le couloir ambre autour de la hauteur 2")
        G = self.graphe(DEUX_PLUS, (-0.6, 11.0, 1), (-0.6, 4.6, 1),
                        centre=(-4.6, -0.1), w=4.0, h=3.5, grad_x=(5, 10),
                        grad_y=(1, 3), trace=(0.45, 10.8))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), run_time=0.8)
        self.play(FadeIn(self.g_couloir(G, 2.0, 0.3, depuis=4.0)), run_time=0.6)
        M = self.g_marcheur(G, [1.0, 2.0, 5.0, 10.0], lire=False)
        self.play(FadeIn(M), run_time=0.35)
        self.play(*M.vers(2.0), run_time=0.6)
        self.play(*M.vers(5.0), run_time=0.6)
        self.play(*M.vers(10.0), run_time=0.6)

        self.au_fin("est donc la droite y égale 2")
        b3 = self.sous_milieu(self.lettres(self.t("asymptote :  y = 2", 34, VERT_OK)),
                              b2, xm, buff=0.30)
        self.play(FadeIn(b3, scale=1.1))

        self.au_mot("La carte B additionne les deux nombres")
        bb = self.sous_milieu(self.lettres(
            VGroup(
                self.t("B : 1/x ne vaut pas 1,", 25, ROUGE_LIM),
                self.t("il tend vers 0", 25, ROUGE_LIM),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.10)), b3, xm, buff=0.30)
        self.play(FadeIn(bb))
        self.au_mot("mais c'est son asymptote VERTICALE")
        cc = self.sous_milieu(VGroup(
                self.t("C : c'est la VERTICALE,", 25, ROUGE_LIM),
                self.t("pas l'horizontale", 25, ROUGE_LIM),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.10), bb, xm, buff=0.20)
        self.play(FadeIn(cc))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les deux à la fois", 40)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("3 x plus 1, divisé par x moins 1")
        G = self.deux_branches(HOMO, 1.0, (-3.0, 7.0, 1), (-8.0, 13.0, 2), 0.4, 0.6,
                               grad_x=(-2, 5), grad_y=(-5, 10))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), Create(G.droite_branche), run_time=0.9)
        b1 = self.pile([self.t("f(x) = (3x + 1)/(x − 1)", 32, BLEU_CALCUL)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("donc 1 est interdit")
        b2 = self.sous(self.lettres(self.t("x = 1 est interdit", 30)), b1)
        self.play(FadeIn(b2))

        self.au_fin("est bien une asymptote verticale")
        self.play(Create(self.g_mur(G, 1.0)), run_time=0.6)
        b3 = self.sous(self.lettres(self.t("lim en 1 = ±∞   ⟹   x = 1", 30, VERT_OK)),
                       b2, buff=0.26)
        self.play(FadeIn(b3))

        self.au_fin("divisé par 1 moins 1 sur x")
        b4 = self.sous(self.lettres(self.t("= (3 + 1/x)/(1 − 1/x)", 30)), b3,
                       buff=0.30)
        self.play(FadeIn(b4))

        self.au_fin("est donc une asymptote horizontale")
        # ⛔⛔ LA BANDE A ETE REMPLACEE PAR LA DROITE SEULE, ET C'EST UNE FAUTE DE
        # MATHEMATIQUES CORRIGEE (02/12/2026). `g_couloir(G, 3, 0,6, depuis=4)`
        # dessinait [2,4 ; 3,6] a partir de x = 4, or f(x) = 3 + 4/(x − 1) ne descend
        # sous 3,6 qu'a partir de **x = 7,67** -- et la fenetre s'arrete a 7, ou f vaut
        # encore 3,667. **La courbe n'entrait JAMAIS dans la bande** : une boite vide
        # sous la courbe, sur l'ecran qui enseigne l'asymptote horizontale.
        # ⛔ Et aucun `depuis` ne pouvait la sauver : l'entree est HORS de la fenetre.
        # ⭐ Verifie avant de choisir : **la voix ne mentionne aucune bande ici** (elle
        # dit seulement « la droite y egale 3 est donc une asymptote horizontale »).
        # La bande etait donc decorative ET fausse. La droite seule dit exactement ce
        # que la voix dit, et ne montre rien de faux.
        self.play(FadeIn(self.g_frontiere(G, "y", 3.0, color=ORANGE_RETENUE)),
                  run_time=0.6)
        b5 = self.sous(self.lettres(self.t("→ 3/1 = 3   ⟹   y = 3", 30, VERT_OK)), b4,
                       buff=0.26)
        self.play(FadeIn(b5))

        self.au_mot("y égale 3 pour l'horizontale")
        b6 = self.sous(self.pile([self.t("verticale :  x = 1", 28, ORANGE_RETENUE),
                                  self.t("horizontale :  y = 3", 28,
                                         ORANGE_RETENUE)], 0), b5, buff=0.28)
        self.lettres(b6)
        self.play(FadeIn(b6))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Elle PEUT la toucher", 42, ROUGE_LIM)
        self.play(Write(titre), run_time=0.5)

        # ⭐⭐ LE PIÈGE EST NOMMÉ AVANT D'ÊTRE DÉMONTÉ : la phrase fausse s'écrit, puis
        # la courbe la contredit. ⛔ C'est la décision de série du § 4.1, et elle vaut
        # pour les douze vidéos : aucun écran ne dit « sans jamais la toucher » comme
        # une règle.
        self.au_fin("sans jamais la toucher")
        b1 = self.pile([self.t("« sans jamais", 30, ROUGE_LIM),
                        self.t("la toucher » :  FAUX", 30, ROUGE_LIM)], 2.6)
        self.play(FadeIn(b1))

        self.au_mot("Regarde la fonction 2 plus sinus de x")
        # ⚠️ FENÊTRE ZOOMÉE SUR LA BANDE, ET C'EST NÉCESSAIRE : l'amplitude de
        # (sin x)/x vaut 1/x, donc à partir de x = 5 la courbe reste à moins de 0,2 de
        # la droite y = 2. Sur une fenêtre partant de zéro, les traversées seraient
        # invisibles — et c'est précisément ce que l'écran doit montrer.
        # ⚠️ `yr` ne contient pas 0 : `plan_axes` ancre alors l'axe des abscisses sur
        # `yr[0]`, et ses graduations suivent. C'est le cas prévu par le socle.
        G = self.graphe(SINUS, (-0.5, 11.0, 1), (1.6, 3.2, 0.4), grad_x=(3, 6, 9),
                        grad_y=(2, 3), trace=(0.5, 11.0))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), run_time=1.0)
        b2 = self.sous(self.lettres(self.t("f(x) = 2 + (sin x)/x", 30, BLEU_CALCUL)),
                       b1, buff=0.30)
        self.play(FadeIn(b2))

        self.au_fin("est bien son asymptote horizontale")
        self.play(FadeIn(self.g_couloir(G, 2.0, 0.3, depuis=5.0)), run_time=0.6)
        b3 = self.sous(self.lettres(self.t("lim = 2   ⟹   y = 2", 30, VERT_OK)), b2,
                       buff=0.26)
        self.play(FadeIn(b3))

        # ⭐⭐ LES TROIS TRAVERSÉES, POSÉES SUR LA COURBE. C'est la seule preuve qui
        # compte : la courbe est EXACTEMENT sur la droite en π, en 2π et en 3π.
        self.au_mot("en pi, en 2 pi, en 3 pi")
        croix = VGroup(*[self.g_pt(G, k * float(np.pi), 2.0, ROUGE_LIM, r=0.10)
                         for k in (1, 2, 3)])
        self._g_inscrire(G, croix)
        self.play(FadeIn(croix, scale=2), run_time=0.6)
        b4 = self.sous(self.lettres(self.t("elle la COUPE en π, 2π, 3π…", 28,
                                           ROUGE_LIM)), b3, buff=0.26)
        self.play(FadeIn(b4))

        self.au_mot("Le couloir se referme, il n'interdit rien")
        b5 = self.sous(self.pile([self.t("le couloir se referme,", 28, ORANGE_RETENUE),
                                  self.t("il n'interdit rien", 28,
                                         ORANGE_RETENUE)], 0), b4, buff=0.28)
        self.play(FadeIn(b5))

        self.au_fin("pas un mur")
        b6 = self.sous(self.pile([self.t("et 0/0 ne donne PAS", 26),
                                  self.t("d'asymptote verticale", 26)], 0), b5,
                       buff=0.26)
        self.lettres(b6)
        self.play(FadeIn(b6))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ AUCUNE COURBE ICI NON PLUS : celle de 5/(x − 3) longe visiblement la
        # verticale x = 3, donc elle AFFICHE la réponse B. La colonne porte la
        # fonction et la définition rappelée — la méthode, jamais le résultat.
        self.au_mot("L'asymptote verticale de 5 sur x moins 3")
        f1 = self.gauche(self.lettres(self.t("f(x) = 5/(x − 3)", 46, BLEU_CALCUL)),
                         1.75, xmax=XL - 0.5)
        rap = self.gauche(self.t("asymptote verticale :", 30, GREY_A), 0.45,
                          xmax=XL - 0.5)
        met = self.gauche(self.lettres(self.t("la droite  x = a  où  lim = ±∞", 32)),
                          -0.60, xmax=XL - 0.5)
        fig_q = VGroup(f1, rap, met)
        self.play(FadeIn(f1), run_time=0.4)
        self.play(FadeIn(rap), FadeIn(met), run_time=0.4)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.lettres(cartes)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "B")
        return cartes, pause, rebours, fig_q

    def reponse_2(self, cartes, pause, rebours, fig_q):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        self.play(FadeOut(fig_q), run_time=0.3)
        xm, y0 = self.bande_milieu(cartes)

        self.au_fin("il s'annule quand x vaut 3")
        b1 = self.gauche(self.lettres(self.t("x − 3 = 0  pour  x = 3", 34)), y0,
                         xmax=xm, x0=-2.35)
        self.play(FadeIn(b1))
        self.au_fin("il n'est pas nul")
        b2 = self.sous_milieu(self.lettres(self.t("et 5 ≠ 0", 34)), b1, xm)
        self.play(FadeIn(b2))

        # ⛔⛔ LA CONCLUSION EST POSÉE AVANT LA FIGURE, ET C'EST L'ORDRE DE LA VOIX QUI
        # LE DÉCIDE, PAS LE MIEN. Premier jet : la figure d'abord, la conclusion
        # ensuite — et `ordre-ancres-limites.py` a crié « au_fin(« est une asymptote
        # verticale ») vise la position 246, après une ancre déjà à 249 ». La voix dit
        # la conclusion PUIS « Regarde la courbe » : une ancre qui regarde en arrière
        # est un RETARD au rendu, et il est muet sans marques (§ 7, règle 2).
        self.au_fin("est une asymptote verticale")
        b3 = self.sous_milieu(self.lettres(self.t("lim en 3 = ±∞   ⟹   x = 3", 30,
                                                  VERT_OK)), b2, xm, buff=0.30)
        self.play(FadeIn(b3, scale=1.1))

        # ⭐ La figure arrive en PREUVE. Marcheur NU : raison mesurée du § 5.1.
        self.au_mot("Regarde la courbe")
        G = self.deux_branches(CINQ, 3.0, (-0.6, 6.6, 1), (-9.0, 9.0, 3), 0.56, 0.56,
                               centre=(-4.6, -0.1), w=4.0, h=3.5, grad_x=(1, 5),
                               grad_y=(3, 6))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), Create(G.droite_branche), run_time=0.8)
        self.play(Create(self.g_mur(G, 3.0)), run_time=0.5)
        Mg = self.g_marcheur(G, [1.0, 2.44], lire=False)
        Md = self.g_marcheur(G, [5.0, 3.56], lire=False)
        self.play(FadeIn(Mg), FadeIn(Md), run_time=0.35)
        self.play(*Mg.vers(2.44), *Md.vers(3.56), run_time=0.9)

        self.au_mot("elle longe le mur ambre des deux côtés")
        b4 = self.sous_milieu(self.lettres(
            VGroup(self.t("à gauche :  −∞", 28, ORANGE_RETENUE),
                   self.t("à droite :  +∞", 28, ORANGE_RETENUE)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.12)), b3, xm, buff=0.26)
        self.play(FadeIn(b4))

        self.au_mot("La carte A lit le numérateur")
        a = self.sous_milieu(VGroup(
                self.t("A : le numérateur", 25, ROUGE_LIM),
                self.t("ne décide pas", 25, ROUGE_LIM),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.10), b4, xm, buff=0.26)
        self.play(FadeIn(a))
        self.au_mot("la carte C écrit une horizontale")
        c = self.sous_milieu(VGroup(
                self.t("C : une horizontale,", 25, ROUGE_LIM),
                self.t("pas une verticale", 25, ROUGE_LIM),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.10), a, xm, buff=0.20)
        self.play(FadeIn(c))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ Une ligne, un repère : sans cela les cinq lignes paraissent d'un coup, et
        # leurs symboles sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("lim finie L en ±∞   ⟹   asymptote horizontale  y = L",
                   "est asymptote horizontale"),
                  ("lim infinie en a   ⟹   asymptote verticale  x = a",
                   "est asymptote verticale"),
                  ("candidats verticaux : les x qui annulent le dénominateur",
                   "ne s'annule pas en même temps"),
                  ("au loin : on divise haut et bas par la plus grande puissance de x",
                   "par la plus grande puissance de x"),
                  ("horizontale : y = …     verticale : x = …     jamais l'inverse",
                   "une verticale s'écrit x égale : jamais l'inverse")]
        bloc = VGroup(*[self.t(s, 30, larg=11.2) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.4, 0.5))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.5)

    # ── 09 · le défi ────────────────────────────────────────────────────────

    def le_defi(self):
        self.clear()
        self.dire("09-defi")
        self.add_mascotte(scale=0.6)
        titre = self.t("À toi de jouer !", 46, JAUNE_TITRE).to_edge(UP, buff=0.5)
        self.play(Write(titre), run_time=0.5)
        self.au_mot("Une seule fonction, et les deux asymptotes")
        s = self.t("une seule fonction, et les deux asymptotes", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.95))))
        self.au_fin("divisé par x plus 2")
        q1 = self.lettres(self.t("f(x) = (2x − 1)/(x + 2)", 46, BLEU_CALCUL,
                                 larg=11.0))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.7))))
        self.au_mot("avec le bon x et le bon y")
        q2 = self.lettres(self.t("la verticale, puis l'horizontale", 36,
                                 VIOLET_ACCENT, larg=11.0))
        self.play(FadeIn(q2.move_to(P(-0.2, -0.35))))
        reb = CompteARebours(5, r=0.34, fs=32).move_to(P(-0.2, -1.65))
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        # ⭐ LE TITRE NOMME LE GESTE, JAMAIS LE VERDICT (règle 8 du § 3) : ces titres
        # partent verbatim dans la description YouTube, et « y = 2 » se lirait sans
        # ouvrir la vidéo.
        titre = self.titre_ecran("Le domaine d'abord, le loin ensuite", 36, VERT_OK)
        self.play(Write(titre), run_time=0.5)
        # ⛔ PAS DE FIGURE : cet écran porte deux colonnes de rédaction, et c'est E6
        # qui portera le graphe. Un tableau ou une rédaction posés SUR une courbe,
        # c'est le pire défaut de la série voisine (§ 5.2, cause 4) — et rien ne le
        # voit, ni `BORDS`, ni `RECOUVREMENT`, qui ne compare que des textes.
        self.au_fin("s'annule en moins 2")
        g1 = self.gauche(
            VGroup(self.t("(2x − 1)/(x + 2)", 32, BLEU_CALCUL),
                   self.t("x + 2 = 0  en  x = −2", 28)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.18), 2.0, xmax=-0.5)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("est une asymptote verticale")
        g2 = self.gauche(
            VGroup(self.t("et  −5 ≠ 0", 28),
                   self.t("x = −2 : VERTICALE", 32, VERT_OK)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.18), 0.0, xmax=-0.5)
        self.lettres(g2)
        self.play(FadeIn(g2))

        self.au_fin("divisé par 1 plus 2 sur x")
        d1 = self.gauche(
            VGroup(self.t("÷ x :  (2 − 1/x)/(1 + 2/x)", 28, VIOLET_ACCENT),
                   self.t("les 1/x et 2/x  →  0", 28)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.18), 2.0, xmax=6.2,
            x0=0.3)
        self.lettres(d1)
        self.play(FadeIn(d1))
        self.au_fin("est donc une asymptote horizontale")
        d2 = self.gauche(
            VGroup(self.t("→ 2/1 = 2", 28),
                   self.t("y = 2 : HORIZONTALE", 32, VERT_OK)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.18), 0.0, xmax=6.2,
            x0=0.3)
        self.lettres(d2)
        self.play(FadeIn(d2))

        self.au_mot("l'asymptote horizontale est le rapport des coefficients")
        b3 = self.gauche(self.t("même degré en haut et en bas : l'horizontale est le "
                                "rapport des coefficients", 26, JAUNE_TITRE,
                                larg=11.2), -2.0, xmax=6.2)
        self.play(FadeIn(b3))
        self.attendre_voix(marge=0.6)

    # ── le film ─────────────────────────────────────────────────────────────

    def construct(self):
        self.page_de_garde()
        self.situation()
        self.idee()
        self.theoreme()
        self.reponse_1(*self.question_1())
        self.appliquer()
        self.piege()
        self.reponse_2(*self.question_2())
        self.rediger()
        self.le_defi()
        self.correction()
        self.page_finale([
            ("Une limite finie L au loin donne",
             "une asymptote HORIZONTALE  y = L"),
            ("Une limite infinie en a donne",
             "une asymptote VERTICALE  x = a"),
            ("Au loin, on divise haut et bas", "par la plus grande puissance de x"),
            ("Une courbe PEUT couper son asymptote,",
             "même une infinité de fois"),
            "Le couloir se referme : il n'interdit rien",
        ])
        self.page_abonnement()
