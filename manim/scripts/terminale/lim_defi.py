# lim_defi.py
# EleveAI — Maths Tle spé — paysage « Combien de poissons le lagon peut-il
# nourrir ? » (16:9), ceinture VERTE. Micro du coach : limite_fonction_defi (notion
# limite_fonction). Épisode 6 sur 6 de la série « LIMITES DE FONCTIONS ».
# Centre : animaux (liste fermée lib/videos/centres-interet.ts).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, le lagon, et l'accroche « un exercice de bac, du
#                     début à la fin » ;
#   · 01-situation  : N(t) = 500t/(t + 4), deux populations lues sur la courbe ;
#   · 02-idee       : LA LECTURE DU GRAPHE — le marcheur lit quatre points, et le
#                     rythme se tasse. ⛔ Sans dire vers quoi : c'est la question 07 ;
#   · 03-theoreme   : LA MÉTHODE D'UN EXERCICE DE BAC, ses quatre étapes ;
#   · 04/04b        : question-pause n° 1 (quelles étapes, dans quel ordre → C) ;
#   · 05-appliquer  : le domaine, la limite en 0, et la FORME UTILE 500/(1 + 4/t) ;
#   · 06-piege      : ⛔ « N(t) < 500 » ne se LIT pas sur le graphe : ça se démontre ;
#   · 07/07b        : question-pause n° 2 (lim N(t) en +∞ → A) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — l'exercice entier sur g(t) = 300 + 200e^(−0,2t) ;
#   · 10-finale / 11-abonne.
#
# ⚠️⚠️ CE QUE J'AI DÛ ARBITRER, ET QUI EST REMONTÉ À LA SESSION QUI PORTE LA SÉRIE :
#   le manifeste donne `05-appliquer` = « les limites aux bornes de N » et
#   `07-question` = « lim N(t) en +∞ ». Écrits tels quels, le premier RÉPOND au
#   second, et la question-pause n° 2 ne demanderait plus rien.
#   ⭐ Le partage retenu, qui garde les deux : `05` fait le domaine, la limite en la
#   borne ZÉRO en entier, et la TRANSFORMATION 500/(1 + 4/t) — puis il s'arrête AVANT
#   le verdict, en disant que la suite est la question. `07` demande le verdict.
#   ⭐⭐ ET LE LEURRE B DE `07` EST CE QUI SAUVE LA QUESTION : `06-piege` démontre que
#   N(t) < 500 pour tout t, donc 500 est à l'écran avant `07`. Mais une BORNE n'est
#   pas une LIMITE — 600 est aussi une borne — et le leurre « 499, elle n'atteint
#   jamais 500 » est précisément l'erreur que `06-piege` de l'épisode 5 démonte. Un
#   élève qui a retenu la borne et pas la notion choisit B. La question tient debout.
#
# ⛔⛔ CET ÉPISODE EST LE PLUS EXPOSÉ DE LA SÉRIE À LA CAUSE N° 4 DU § 5.2 — « un texte
#   posé sur une figure, ou un tableau posé sur une courbe, n'est vu par PERSONNE » :
#   un exercice de bac veut un graphe, une rédaction et parfois un tableau sur le même
#   écran, et `BORDS` ne regarde que le cadre tandis que `RECOUVREMENT` ne compare que
#   des blocs de TEXTE entre eux. ⭐ D'où trois règles tenues ici, écran par écran :
#     1. AUCUN tableau de variations nulle part — la série n'en a pas besoin, et c'est
#        exactement l'objet que la série voisine a posé SUR une courbe ;
#     2. les écrans de RÉDACTION (`03`, `04b`, `08`, `09b`) ne portent AUCUNE figure :
#        le texte prend toute la largeur, et il est lisible ;
#     3. les écrans à figure (`01`, `02`, `05`, `06`, `07b`) gardent la figure dans la
#        moitié gauche et le texte dans la colonne de droite (ou, en `07b`, dans la
#        bande du milieu bornée par la pile de cartes MESURÉE).
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/lim_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici — et ce socle est GELÉ.
# ⚠️ Bonne réponse : 04 → C, 07 → A (§ 4.5 de REPRISE-limites-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   MEDIA_SUFFIXE=-b bash manim/poste2/dry-limites.sh e6

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from lim_ecrans import ROUGE_LIM, CompteARebours, EcransLim, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-maths-limites.py`.
# ⛔⛔ TROIS CARTES, JAMAIS QUATRE : `q_tete` boucle sur `zip("ABC", choix)` et `zip`
# tronque EN SILENCE.
# ⚠️⚠️ ET `Q04` EST LA SEULE QUESTION DE MES TROIS ÉPISODES OÙ LA BONNE RÉPONSE N'EST
# PAS LA PLUS COURTE, PARCE QU'ELLE NE PEUT PAS L'ÊTRE : on demande une MÉTHODE, donc
# la bonne réponse est une liste d'étapes. ⭐ Le garde-fou de devinabilité par la
# longueur (§ 4.6) est tenu autrement : les deux leurres sont des raccourcis qu'on lit
# vraiment sur les copies, et le plus LONG des trois choix est un leurre (B, 39
# caractères, contre 38 pour C et 35 pour A). Un élève qui parie sur la plus longue se
# trompe.
# ⛔ L'ENONCE EST COUPE EN TROIS LIGNES COURTES, et non en deux longues : pose en
# deux lignes, il sortait a **0,69** par `col()`, donc PLUS PETIT que les cartes
# qu'il commande. Un enonce plus petit que ses propositions est a l'envers : c'est
# lui que l'eleve lit AVANT de choisir. Les mots sont les memes, la voix ne change
# pas.
Q04 = (["Pour étudier N", "comme au bac, on fait,", "dans l'ordre :"],
       [("on calcule N(0), N(4),", "et on compare"),
        ("on trace la courbe,", "et on lit le maximum"),
        ("domaine, limites aux", "bornes, asymptotes")],
       {"fs_enonce": 30}, "C")

# ⭐⭐ LE LEURRE B EST L'ERREUR QUE L'ÉPISODE 5 DÉMONTE, REPRISE ICI SOUS SA FORME LA
# PLUS TENTANTE : « 499, elle n'atteint jamais 500 ». Il n'est PAS écarté par
# l'inégalité démontrée en `06-piege` — une courbe strictement sous 500 peut très bien
# avoir 500 pour limite, et c'est tout le propos. ⛔ C'est ce leurre qui fait tenir la
# question debout ; sans lui, `06` l'aurait déjà résolue.
Q07 = (["La limite de N(t)", "quand t → +∞ vaut :"],
       [("500",), ("499",),
        ("125",)],
       {"fs_enonce": 32}, "A")

# la population du lagon, t années après le lâcher
LAGON = lambda t: 500.0 * float(t) / (float(t) + 4.0)
# la population du défi : elle DESCEND de 500 vers 300
DEFI = lambda t: 300.0 + 200.0 * float(np.exp(-0.2 * float(t)))


class LimDefi(EcransLim):
    nom_voix = "terminale-lim-defi"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu, et le
    # garde « MARQUES » du dry run est DÉSARMÉ. ⛔ Tant que cette ligne vaut None, la
    # SYNCHRONISATION N'EST PAS MESURÉE : les zéros de RETARD et d'AUDIT-AVANCE sont
    # muets PAR CONSTRUCTION.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "lim_defi_marques.json"

    # ── les outils de cet épisode ───────────────────────────────────────────

    def bande_milieu(self, cartes):
        """La bande de texte d'un ÉCRAN DE RÉPONSE : entre la figure et les cartes.

        ⛔⛔ RIEN N'EST ÉCRIT EN DUR ICI, ET C'EST LA RÈGLE 3 DU § 5.2 (six des douze
        défauts visuels de la série voisine venaient d'un nombre écrit à la main dans
        un `reponse_*()`). Les deux cotes rendues sont MESURÉES :
          · `xm` = le bord GAUCHE de la pile de cartes, moins 0,25 ;
          · `y0` = le haut utile du cadre RÉEL, lu par `_bornes_cadre()` du socle.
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

    def etape(self, k, texte, fs=32, color=WHITE, larg=9.6):
        """Une étape numérotée : la pastille du socle, puis le texte.
        ⭐ C'est la forme de `page_finale` : une pastille bleue devant chaque ligne.
        Les quatre étapes de la méthode se comptent du coup à l'œil, ce qui est tout
        l'objet de `03-theoreme` et de `04b-reponse`."""
        g = VGroup(self.pastille(k), self.t(texte, fs, color, larg=larg))
        return g.arrange(RIGHT, buff=0.30)

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Limites de fonctions", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_fin("la population se repeuple année après année")
        h = self.t("le lagon se repeuple", 42, ORANGE_RETENUE)
        self.play(FadeIn(h.move_to(P(-0.6, 1.25))))
        # ⭐ L'ACCROCHE, et elle paraît TÔT — vers 8 s de voix (§ 4.3). ⛔ Elle ne
        # contient la réponse d'aucune des deux questions-pauses (04 → les quatre
        # étapes, 07 → 500) : contre-contrôle fait un par un. ⚠️ Et la page de garde
        # NE DIT PAS 500, ni la voix, ni l'écran — c'est la réponse de `07`.
        self.au_mot("Un exercice de bac, du début à la fin")
        a = self.t("un exercice de bac, du début à la fin", 34, GREY_A, larg=10.4)
        self.play(FadeIn(a.move_to(P(-0.6, 0.35)), shift=UP * 0.12))
        self.au_mot("combien de poissons le lagon peut-il nourrir")
        b = self.t("combien de poissons le lagon peut-il nourrir ?", 42, BLEU_CALCUL,
                   larg=11.4)
        self.play(FadeIn(b.move_to(P(-0.6, -0.75)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def lagon(self, xr=(-4.0, 42.0, 10), yr=(-45, 545, 100), grad_x=(30,),
              grad_y=(250, 500), trace=(0.0, 41.0), **kw):
        """Le repère du lagon : la population en fonction du temps.
        ⚠️ `xr` commence AVANT zéro, délibérément : sinon l'axe des ordonnées se colle
        au bord gauche du repère, ses graduations lui prennent la place, et la lecture
        du marcheur part à DROITE — c'est-à-dire par-dessus la courbe (§ 5.1 du socle,
        point mesuré au banc).
        ⚠️ ET LES GRADUATIONS SONT RARES, POUR UNE RAISON MESURABLE : sur un axe qui
        va de −45 à 545 pour 4,0 unités de haut, deux valeurs distantes de 50 ne sont
        qu'à 0,34 unité l'une de l'autre — moins que l'écart minimal de lisibilité du
        socle (0,38). Le marcheur lisant 100, 250, 400 puis 450, toute graduation
        intermédiaire tomberait sous une lecture. ⭐ La graduation 500 est gardée
        parce qu'elle est à 0,34 de la seule lecture 450, et c'est le prix d'un repère
        d'ordonnée visible.
        ⛔⛔ ET `02-idee` ET `07b-reponse` PASSENT `grad_y=()`, SUR DEUX MESURES :
          · en `02-idee` le marcheur lit 450, et la graduation 500 est à 0,34 de là :
            le dry run du 01/12 a sorti `PLACE 02-idee marcheur_y « 450 » : essai
            n° 3/4`, et l'essai n° 3 est celui qui part À DROITE de l'axe, c'est-à-dire
            PAR-DESSUS la courbe. `_g_etiq` ne compare qu'aux textes, jamais aux
            tracés : personne ne l'aurait vu, sauf l'œil (§ 5.1 du socle) ;
          · en `07b-reponse` le repère ne fait que 4,0 de large, et la graduation 500
            se pose à gauche de l'axe des ordonnées : `BORD 07b-reponse Text
            x[−6.9, −6.4]`, hors de la marge de 3 %. ⭐ Là c'est le marcheur et le
            COULOIR qui portent la hauteur, pas une graduation."""
        return self.graphe(LAGON, xr, yr, grad_x=grad_x, grad_y=grad_y, trace=trace,
                           **kw)

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le lagon se repeuple", 40)
        self.play(Write(titre), run_time=0.5)

        G = self.lagon()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        ans = self.t("t : années", 24).next_to(G.ax.c2p(20.0, -45), DOWN, buff=0.16)
        poi = self.t("poissons", 24, BLEU_CALCUL)
        poi.next_to(G.ax.c2p(0, 530), RIGHT, buff=0.14)
        self.play(FadeIn(self.sans_audit(ans)), FadeIn(self.sans_audit(poi)))

        self.au_fin("divisé par t plus 4")
        self.play(Create(G.cf), run_time=0.9)
        b1 = self.pile([self.t("N(t) = 500t/(t + 4)", 32, BLEU_CALCUL),
                        self.t("t en années", 28)], 2.55)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("N de zéro vaut zéro")
        self.play(FadeIn(self.g_pt(G, 0.0, 0.0, BLEU_CALCUL), scale=2), run_time=0.3)
        b2 = self.sous(self.lettres(self.t("0 an  →  0 poisson", 30)), b1)
        self.play(FadeIn(b2))

        self.au_fin("est de 250 poissons")
        self.play(FadeIn(self.g_pt(G, 4.0, 250.0, BLEU_CALCUL), scale=2), run_time=0.3)
        b3 = self.sous(self.lettres(self.t("4 ans  →  250", 30)), b2)
        self.play(FadeIn(b3))

        self.au_fin("elle est de 400 poissons")
        self.play(FadeIn(self.g_pt(G, 16.0, 400.0, ORANGE_RETENUE), scale=2),
                  run_time=0.3)
        b4 = self.sous(self.lettres(self.t("16 ans  →  400", 30, ORANGE_RETENUE)), b3)
        self.play(FadeIn(b4))

        self.au_mot("il veut une démonstration, pas une impression")
        fin = self.sous(self.pile([self.t("une démonstration,", 28, JAUNE_TITRE),
                                   self.t("pas une impression", 28, JAUNE_TITRE)], 0),
                        b4, buff=0.28)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Lire le graphe", 42)
        self.play(Write(titre), run_time=0.5)

        G = self.lagon(grad_y=())
        self.add(G.ax, G.etiq, G.cf)
        self.play(FadeIn(self.g_fleche_infini(G, "x", 1)), run_time=0.4)

        # ⭐⭐ LE GESTE DE LA SÉRIE, AVEC SES DEUX LECTURES — et ici il tombe sur des
        # valeurs RONDES : N(1) = 100, N(4) = 250, N(16) = 400, N(36) = 450. C'est ce
        # qui permet de garder `lire=True` sur cet écran, là où `02-idee` de l'épisode
        # 5 a dû y renoncer (ses charges valaient 64,054 · 89,167 · 96,737 · 99,016).
        # ⛔⛔ On joue l'objet RENDU, pas ses morceaux (`FadeIn(M)` et non
        # `FadeIn(M.pt)`) : `g_effacer` teste l'appartenance à la famille de la scène
        # (docstring de `_g_inscrire`).
        self.au_mot("Je promène un point sur la courbe")
        M = self.g_marcheur(G, [1.0, 4.0, 16.0, 36.0])
        self.play(FadeIn(M), run_time=0.4)

        self.au_fin("À 1 an, 100 poissons")
        b1 = self.pile([self.t("1 an  →  100", 28, VIOLET_ACCENT)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.au_fin("À 4 ans, 250")
        self.play(*M.vers(4.0), run_time=0.9)
        b2 = self.sous(self.lettres(self.t("4 ans  →  250", 28, VIOLET_ACCENT)), b1,
                       buff=0.20)
        self.play(FadeIn(b2))
        self.au_fin("À 16 ans, 400")
        self.play(*M.vers(16.0), run_time=0.9)
        b3 = self.sous(self.lettres(self.t("16 ans  →  400", 28, VIOLET_ACCENT)), b2,
                       buff=0.20)
        self.play(FadeIn(b3))
        self.au_fin("À 36 ans, 450")
        self.play(*M.vers(36.0), run_time=0.9)
        b4 = self.sous(self.lettres(self.t("36 ans  →  450", 28, VIOLET_ACCENT)), b3,
                       buff=0.20)
        self.play(FadeIn(b4))

        self.au_fin("elle n'en gagne plus que 50")
        b5 = self.sous(self.pile([self.t("+150 en 3 ans,", 26, ORANGE_RETENUE),
                                  self.t("puis +50 en 20 ans", 26, ORANGE_RETENUE)],
                                 0), b4, buff=0.28)
        self.lettres(b5)
        self.play(FadeIn(b5))

        # ⛔⛔ CET ÉCRAN NE DIT PAS VERS QUOI ÇA VA, ET C'EST VOULU : la hauteur visée
        # est la réponse de `07-question` (500). Un couloir ambre tracé ici, ou le
        # nombre écrit dans la colonne, donnerait la réponse quatre écrans à l'avance.
        # ⭐ L'écran pose la QUESTION, et c'est aussi ce que la voix fait.
        self.au_mot("mais laquelle")
        b6 = self.sous(self.pile([self.t("ça vise une hauteur…", 28, JAUNE_TITRE),
                                  self.t("mais laquelle ?", 28, JAUNE_TITRE)], 0), b5,
                       buff=0.26)
        self.play(FadeIn(b6))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La méthode, en quatre étapes", 38)
        self.play(Write(titre), run_time=0.5)
        # ⛔⛔ AUCUNE FIGURE SUR CET ÉCRAN, ET C'EST LA RÈGLE N° 2 DE L'EN-TÊTE : c'est
        # un écran de MÉTHODE, il porte quatre étapes longues. Dans la colonne de
        # droite (4,4 de large) elles tombent sous 20 px, illisibles sur un téléphone.
        # ⭐ Et un graphe posé là n'ajouterait rien : la méthode ne se lit pas sur une
        # courbe. C'est l'épisode le plus exposé à la cause n° 4, donc c'est l'épisode
        # qui sépare le plus strictement les écrans de texte et les écrans de figure.
        etapes = [(1, "le DOMAINE : où f est-elle définie,\n"
                      "et qu'est-ce qui est interdit ?",
                      "quelles valeurs sont interdites"),
                  # ⛔ Coupées en DEUX LIGNES (02/12) : d'un bloc, elles passaient par
                  # `t(larg=)` et sortaient à 0,71 — les trois lignes qui portent la
                  # méthode du bac, rapetissées sans un mot. Le saut de ligne les rend
                  # à leur taille demandée, et aucun mot n'est retiré.
                  (2, "les LIMITES aux bornes du domaine :\n"
                      "à chaque bout, on calcule",
                   "à chaque bout, on calcule"),
                  # ⛔ COUPÉE EN DEUX LIGNES (06/12), même remède que les étapes 2
                  # et 4 juste au-dessus : d'un bloc, elle sortait à ~0,75x des trois
                  # autres, et l'œil lisait une hiérarchie qui n'existe pas — ③ passait
                  # pour une annotation de ②, pas pour la 3ᵉ des « quatre étapes » que
                  # le titre annonce. ⭐ Aucun mot n'est retiré : on coupe la LIGNE.
                  (3, "les ASYMPTOTES : finie au loin → y = L,\n"
                      "infinie en a → x = a",
                   "donne une verticale"),
                  (4, "l'INTERPRÉTATION : une phrase\n"
                      "qui répond à la question posée",
                   "on répond à la question posée, avec une phrase")]
        bloc = VGroup(*[self.etape(k, s, fs=30) for k, s, _ in etapes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.42).move_to(P(-0.2, 0.75))
        self.lettres(bloc)
        for l, (_k, _s, mot) in zip(bloc, etapes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        self.au_mot("Retiens cet ordre, parce qu'il est noté")
        fin = self.t("et retiens l'ORDRE : il est noté", 32, JAUNE_TITRE, larg=11.0)
        self.play(FadeIn(fin.move_to(P(-0.2, -2.35))))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔ LA COLONNE DE GAUCHE PORTE LES DONNÉES, JAMAIS LE VERDICT : la fonction,
        # et la contrainte du domaine. ⛔ Pas de courbe, et pour une fois ce n'est pas
        # pour cacher une réponse : la question porte sur la MÉTHODE, et une courbe
        # tracée là pousserait justement vers le leurre B (« on lit le maximum »).
        self.au_mot("Pour étudier N comme au bac")
        f1 = self.gauche(self.lettres(self.t("N(t) = 500t/(t + 4)", 40, BLEU_CALCUL)),
                         1.70, xmax=XL - 0.5)
        dom = self.gauche(self.lettres(self.t("t ≥ 0", 44)), 0.30, xmax=XL - 0.5)
        uni = self.gauche(self.t("t en années", 28, GREY_A), -0.85, xmax=XL - 0.5)
        fig_q = VGroup(f1, dom, uni)
        self.play(FadeIn(f1), run_time=0.4)
        self.play(FadeIn(dom), FadeIn(uni), run_time=0.4)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        # ⛔⛔ LES CARTES SORTENT DE L'AUDIT, ET C'EST MESURÉ. `AUDIT=1` cherche chaque
        # nombre AFFICHÉ dans le texte de la voix ; l'écran écrit « N(0) » et la voix
        # dit « N de zéro ». C'est la limite assumée de la série (docstring de
        # `lettres()`). ⭐ `lettres()` et non `sans_audit()` : avec `AUDIT_TOUT=1` ces
        # nombres redeviennent visibles, donc l'inventaire reste possible.
        self.lettres(cartes)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "C")
        # ⭐ LA RÈGLE SANS EXCEPTION (§ 5.2, règle 2) : une `question_*()` REND ses
        # objets, et la réponse les efface avant de tracer.
        return cartes, pause, rebours, fig_q

    def reponse_1(self, cartes, pause, rebours, fig_q):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : il hérite de tout ce que
        # l'écran de question a posé (§ 5.2, règle 2).
        self.play(FadeOut(fig_q), run_time=0.3)
        xm, y0 = self.bande_milieu(cartes)
        # ⛔ AUCUNE FIGURE ICI : écran de rédaction (règle n° 2 de l'en-tête).

        mots = ["Un : le domaine", "Deux : les limites aux bornes de ce domaine",
                "Trois : les asymptotes que ces limites donnent",
                "l'interprétation"]
        # ⛔⛔ « les limites aux bornes » EST COUPEE EN DEUX (06/12). Mesure : elle
        # fait **4,272** a fs=28 pour un `larg=3.4` ecrit en dur juste en dessous,
        # donc facteur **0,80** — seule des quatre a rapetisser, et l'oeil lit une
        # hierarchie qui n'existe pas. Ses trois soeurs passent : « le domaine »
        # 2,136 · « l'interpretation » 2,975.
        # ⭐ On coupe la LIGNE, on ne touche pas a la cote : « les limites » et
        # « aux bornes » font ~2,1 chacune, donc sous 3,4 toutes les deux.
        # ⚠️⚠️ ET LE MEME TEXTE EXISTE DEUX FOIS DANS CE FICHIER, avec DEUX cotes :
        # ici `larg=3.4` (il rapetisse) et dans `correction()` `larg=4.6` (il passe).
        # ⭐⭐ Un defaut nomme par « ecran + texte » n'est PAS localise : il faut la
        # LIGNE DE CODE. Mesurer la mauvaise des deux a fait conclure « ce defaut ne
        # se reproduit pas » pendant une heure.
        textes = ["le domaine", "les limites\naux bornes", "les asymptotes",
                  "l'interprétation"]
        prec = None
        for k, (mot, txt) in enumerate(zip(mots, textes), start=1):
            self.au_fin(mot)
            e = self.etape(k, txt, fs=28, larg=3.4)
            if prec is None:
                e = self.gauche(e, y0, xmax=xm, x0=-2.35)
            else:
                e = self.sous_milieu(e, prec, xm, buff=0.22)
            self.lettres(e)
            self.play(FadeIn(e, shift=RIGHT * 0.15), run_time=0.3)
            prec = e

        self.au_mot("La carte A s'arrête au départ")
        a = self.sous_milieu(VGroup(
            self.t("A : deux valeurs ne disent rien", 25, ROUGE_LIM),
            self.t("du comportement au loin", 25, ROUGE_LIM),
        ).arrange(DOWN, aligned_edge=LEFT, buff=0.10), prec, xm, buff=0.34)
        self.play(FadeIn(a))
        self.au_mot("on lit un maximum sur un dessin, mais ici il n'y a aucun maximum")
        bb = self.sous_milieu(VGroup(
            self.t("B : il n'y a aucun maximum,", 25, ROUGE_LIM),
            self.t("N monte toujours", 25, ROUGE_LIM),
        ).arrange(DOWN, aligned_edge=LEFT, buff=0.10), a, xm, buff=0.22)
        self.play(FadeIn(bb))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Étapes 1 et 2", 42)
        self.play(Write(titre), run_time=0.5)

        G = self.lagon()
        self.add(G.ax, G.etiq, G.cf)

        self.au_fin("t est supérieur ou égal à zéro")
        b1 = self.pile([self.t("t ≥ 0", 34)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("l'intervalle de zéro à plus l'infini")
        b2 = self.sous(self.lettres(self.t("domaine :  [0 ; +∞[", 32, VERT_OK)), b1)
        self.play(FadeIn(b2))

        self.au_fin("c'est-à-dire zéro")
        self.play(FadeIn(self.g_pt(G, 0.0, 0.0, VERT_OK), scale=2), run_time=0.3)
        b3 = self.sous(self.lettres(self.t("N(0) = 0", 34, VERT_OK)), b2, buff=0.28)
        self.play(FadeIn(b3))

        self.au_mot("Je divise donc le haut et le bas par t")
        b4 = self.sous(self.lettres(self.t("÷ t  en haut et en bas", 28,
                                           VIOLET_ACCENT)), b3, buff=0.30)
        self.play(FadeIn(b4))

        self.au_fin("500 divisé par 1 plus 4 sur t")
        b5 = self.sous(self.lettres(self.t("N(t) = 500/(1 + 4/t)", 32, VIOLET_ACCENT)),
                       b4, buff=0.24)
        self.play(FadeIn(b5))
        # ⛔ PAS DE `insister()` ICI, ET C'EST MESURÉ : ce bloc occupe presque toute la
        # largeur de la colonne de droite, donc un battement même à 1,06 pousse son
        # bord droit à 6,7 — au-delà de la marge de 3 % (6,68). Le dry run du 01/12 a
        # sorti `BORD 05-appliquer Text x[2.1, 6.7]`, et un SVG coupe ce qui dépasse
        # sans un mot. La forme utile est déjà soulignée par sa couleur et par la voix.

        # ⛔⛔ ON S'ARRÊTE AVANT LE VERDICT, ET C'EST L'ARBITRAGE DE L'EN-TÊTE : la
        # limite en +∞ est la question-pause n° 2. Écrire ici « → 500 » répondrait à
        # `07-question` deux écrans avant qu'elle soit posée.
        self.au_mot("c'est justement la question-pause")
        b6 = self.sous(self.pile([self.t("et la limite en +∞ ?", 28, JAUNE_TITRE),
                                  self.t("→ la question qui vient", 26,
                                         JAUNE_TITRE)], 0), b5, buff=0.28)
        self.lettres(b6)
        self.play(FadeIn(b6))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Un graphe n'est pas une preuve", 38, ROUGE_LIM)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("Sur le graphe, on voit bien que la courbe reste en dessous")
        G = self.lagon()
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), run_time=0.8)
        self.play(Create(self.g_frontiere(G, "y", 500.0, color=ORANGE_RETENUE)),
                  run_time=0.6)

        self.au_fin("N de t est inférieur à 500 pour tout t")
        b1 = self.pile([self.t("« N(t) < 500 »", 32, ROUGE_LIM),
                        self.t("lu sur le graphe", 28, ROUGE_LIM)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("elle se démontre")
        b2 = self.sous(self.pile([self.t("une inégalité ne se LIT pas :", 26),
                                  self.t("elle se DÉMONTRE", 26)], 0), b1, buff=0.28)
        self.play(FadeIn(b2))

        self.au_fin("c'est 500 moins 500 t sur t plus 4")
        b3 = self.sous(self.lettres(self.t("500 − N(t)", 30, BLEU_CALCUL)), b2,
                       buff=0.30)
        self.play(FadeIn(b3))

        self.au_fin("il reste 2000")
        b4 = self.sous(self.lettres(self.t("= 2000/(t + 4)", 32, BLEU_CALCUL)), b3,
                       buff=0.22)
        self.play(FadeIn(b4))

        self.au_fin("ce quotient est strictement positif")
        b5 = self.sous(self.lettres(self.t("> 0   car  t ≥ 0", 30)), b4, buff=0.22)
        self.play(FadeIn(b5))

        self.au_fin("maintenant c'est démontré")
        b6 = self.sous(self.lettres(self.t("donc  N(t) < 500 :  prouvé", 28, VERT_OK)),
                       b5, buff=0.28)
        self.play(FadeIn(b6, scale=1.1))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LA FORME UTILE, PAS LE VERDICT. Elle vient de
        # `05-appliquer`, et c'est voulu : la question est précisément la ligne
        # suivante du raisonnement. ⛔ Pas de courbe : le couloir ambre autour de 500
        # s'y verrait, et ce couloir EST la réponse A.
        self.au_mot("La limite de N de t")
        f1 = self.gauche(self.lettres(self.t("N(t) = 500t/(t + 4)", 38, BLEU_CALCUL)),
                         1.70, xmax=XL - 0.5)
        f2 = self.gauche(self.lettres(self.t("= 500/(1 + 4/t)", 40, VIOLET_ACCENT)),
                         0.30, xmax=XL - 0.5)
        # ⚠️ « la forme utile de l'étape précédente » et non « de l'écran 5 » : le dry
        # run du 01/12 a sorti `AUDIT-ABSENT 07-question « 5 »` — un chiffre affiché
        # que la voix ne dit pas. Ici le remède n'est pas `lettres()` mais le MOT : ce
        # 5 n'était pas un nombre de maths, c'était un numéro d'écran.
        rap = self.gauche(self.t("la forme utile de l'étape précédente", 26, GREY_A),
                          -0.85, xmax=XL - 0.5)
        fig_q = VGroup(f1, f2, rap)
        self.play(FadeIn(f1), run_time=0.4)
        self.play(FadeIn(f2), FadeIn(rap), run_time=0.4)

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
        self.q_pause(pause, rebours, "07", t0, "A")
        return cartes, pause, rebours, fig_q

    def reponse_2(self, cartes, pause, rebours, fig_q):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        self.play(FadeOut(fig_q), run_time=0.3)
        xm, y0 = self.bande_milieu(cartes)

        self.au_fin("4 sur t tend vers zéro")
        b1 = self.gauche(self.lettres(self.t("4/t  →  0", 40, VERT_OK)), y0, xmax=xm,
                         x0=-2.35)
        self.play(FadeIn(b1, scale=1.1))
        self.au_fin("donc N de t tend vers 500")
        b2 = self.sous_milieu(self.lettres(self.t("N(t)  →  500", 40, VERT_OK)), b1,
                              xm)
        self.play(FadeIn(b2, scale=1.1))

        # ⭐ LA FIGURE ARRIVE MAINTENANT, ET ELLE PROUVE — avec le couloir, qui est le
        # geste de la série pour une asymptote horizontale. ⚠️ Fenêtre ÉLARGIE À 80
        # ANS : il faut voir la courbe ENTRER dans la bande et ne plus en sortir, ce
        # qui n'arrive qu'après 50 ans. ⛔ Marcheur NU : sur un repère de 4,0 de large,
        # les deux lectures du marcheur n'ont aucun couloir libre à gauche de l'axe
        # des ordonnées (§ 5.1 du socle, mesuré au banc).
        # ⛔⛔ `depuis` EST PASSE DE 50 A 70 ANS (06/12), ET LA VOIX AVEC — c'etait une
        # phrase FAUSSE dite a haute voix. Le garde `COULOIR-VIDE` l'a sortie :
        # N(50) = 25000/54 = **462,96**, donc a **37,04** de L = 500, alors que le
        # demi-couloir vaut 30. La bande commencait AVANT que la courbe n'y entre, et
        # la voix disait « a partir de 50 ans la courbe entre dedans ».
        # ⭐ LE SEUIL EXACT SE CALCULE : |N(t) − 500| = 2000/(t + 4) ≤ 30 ⇔ t ≥ 62,67.
        # 70 est le premier nombre ROND qui soit VRAI : N(70) = 35000/74 = 472,97,
        # donc a 27,03 de 500. Et N etant croissante et bornee par 500, une fois
        # dedans elle n'en sort plus — « elle ne quitte plus le couloir » tient.
        # ⛔⛔ ET ON N'ELARGIT PAS LA BANDE : le demi-couloir EST l'epsilon. L'elargir
        # pour faire taire le garde changerait la notion que l'ecran enseigne.
        self.au_mot("Regarde le couloir ambre autour de la hauteur 500")
        # ⚠️ FENETRE ELARGIE A 144 ANS (06/12), ET C'EST LA SUITE DE LA CORRECTION
        # CI-DESSUS, pas un geste de plus. Avec `depuis=70` dans une fenetre qui
        # s'arretait a 84, la bande ne faisait plus que **13,5 % de la largeur** : un
        # liseré ambre au bord droit, RELU A L'IMAGE. L'ecran devenait vrai et
        # illisible — « le couloir se referme » sans couloir visible.
        # ⭐ A 144, la bande court de 70 a 144, soit **45 % de la largeur**, et le
        # marcheur (dernier arret a 76) y ENTRE sous l'oeil. ⛔ La bande elle-meme
        # n'est pas touchee : demi-couloir 30, c'est l'epsilon.
        G = self.lagon(xr=(-20.0, 144.0, 40), yr=(-55, 565, 100), grad_x=(40, 120),
                       grad_y=(), trace=(0.0, 142.0), centre=(-4.6, -0.1), w=4.0,
                       h=3.5)
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.play(Create(G.cf), run_time=0.8)
        self.play(FadeIn(self.g_couloir(G, 500.0, 30.0, depuis=70.0)), run_time=0.6)
        M = self.g_marcheur(G, [16.0, 36.0, 76.0], lire=False)
        self.play(FadeIn(M), run_time=0.35)
        self.play(*M.vers(36.0), run_time=0.7)
        self.play(*M.vers(76.0), run_time=0.7)

        self.au_fin("elle ne quitte plus le couloir")
        b3 = self.sous_milieu(self.lettres(
            VGroup(self.t("le couloir se referme", 28, ORANGE_RETENUE),
                   self.t("sur  y = 500", 28, ORANGE_RETENUE)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.12)), b2, xm, buff=0.30)
        self.play(FadeIn(b3))

        # ⭐⭐ LE LEURRE B EST COMMENTÉ EN ENTIER, PARCE QU'IL PORTE LA NOTION : « une
        # limite n'est pas la dernière valeur atteinte ». C'est la décision de série
        # du § 4.1, et c'est la phrase que l'épisode 5 a démontrée sur une courbe qui
        # coupe son asymptote.
        self.au_mot("499 n'est pas une limite")
        # ⛔⛔ TROISIEME LIGNE AJOUTEE (06/12), ET CE N'EST PAS UN CHOIX DE STYLE.
        # Les deux blocs rouges de cet ecran n'etaient PAS de la meme taille : celui-ci
        # sortait a ~0,75x du bloc C juste en dessous, parce que sa 2e ligne faisait 37
        # caracteres a fs=25 et que `sous_milieu()` rapetisse le GROUPE ENTIER.
        # ⭐⭐ ET CE N'EST PAS « LA CORRECTION N'A PAS MARCHE » : sur `04b-reponse`, les
        # deux blocs rouges sont EGAUX, avec des lignes de 31 et 27 caracteres au meme
        # fs=25. La meme correction avait tenu sur un ecran et n'avait pas ete portee
        # sur son jumeau. ⭐ On coupe la LIGNE, jamais les mots : les deux morceaux
        # font 17 et 19 caracteres, et la plus longue des trois reste le « B : ... »
        # a 30 — soit la largeur qui passe deja sur 04b.
        bb = self.sous_milieu(self.lettres(
            VGroup(
            self.t("B : 499 n'est pas une limite —", 25, ROUGE_LIM),
            self.t("on n'atteint pas,", 25, ROUGE_LIM),
            self.t("on ne s'écarte plus", 25, ROUGE_LIM),
        ).arrange(DOWN, aligned_edge=LEFT, buff=0.10)), b3, xm, buff=0.30)
        self.play(FadeIn(bb))
        self.au_mot("la carte C oublie le t du numérateur")
        cc = self.sous_milieu(self.lettres(
            VGroup(
                self.t("C : 500t/(t + 4)", 25, ROUGE_LIM),
                self.t("n'est pas 500/4", 25, ROUGE_LIM),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.10)),
            bb, xm, buff=0.22)
        self.play(FadeIn(cc))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ AUCUNE FIGURE : écran de rédaction (règle n° 2 de l'en-tête de ce fichier).
        # ⛔ Une ligne, un repère : sans cela les cinq lignes paraissent d'un coup, et
        # leurs symboles sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("le DOMAINE, et les valeurs interdites",
                   "quelles valeurs sont interdites"),
                  ("les LIMITES à chaque borne du domaine",
                   "à chaque borne du domaine"),
                  ("la FORME UTILE : ÷ par la plus grande puissance",
                   "par la plus grande puissance"),
                  ("les ASYMPTOTES : finie → y = L,  infinie → x = a",
                   "limite infinie en un point donne x égale a"),
                  # ⛔ COUPÉE EN DEUX LIGNES (06/12) : la plus longue des cinq, donc
                  # la seule que `t(larg=11.2)` rapetissait, à ~0,85x des quatre autres.
                  # ⚠️ Et c'est la ligne de l'INTERPRÉTATION, celle que l'élève doit
                  # recopier sur sa copie : la plus petite de la liste portait la seule
                  # consigne de rédaction.
                  ("l'INTERPRÉTATION : une phrase,\n"
                   "dans les mots de l'énoncé",
                   "dans les mots de l'énoncé")]
        bloc = VGroup(*[self.t(s, 32, larg=11.2) for s, _ in lignes])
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
        self.au_mot("Un exercice entier, tout seul, et dans l'ordre")
        s = self.t("un exercice entier, tout seul, et dans l'ordre", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.95))))
        self.au_fin("e puissance moins zéro virgule 2 t")
        q1 = self.lettres(self.t("g(t) = 300 + 200e^(−0,2t)", 46, BLEU_CALCUL,
                                 larg=11.0))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.7))))
        self.au_mot("le domaine, les limites aux bornes, les asymptotes")
        q2 = self.t("domaine · limites · asymptotes · interprétation", 32,
                    VIOLET_ACCENT, larg=11.0)
        self.play(FadeIn(q2.move_to(P(-0.2, -0.35))))
        self.au_mot("elle descend")
        q3 = self.t("attention : celle-ci DESCEND", 30, ORANGE_RETENUE, larg=11.0)
        self.play(FadeIn(q3.move_to(P(-0.2, -1.25))))
        reb = CompteARebours(5, r=0.34, fs=32).move_to(P(-0.2, -2.25))
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        # ⭐ LE TITRE NOMME LE GESTE, JAMAIS LE VERDICT (règle 8 du § 3) : ces titres
        # partent verbatim dans la description YouTube, et « y = 300 » se lirait sans
        # ouvrir la vidéo.
        titre = self.titre_ecran("Les quatre étapes, dans l'ordre", 38, VERT_OK)
        self.play(Write(titre), run_time=0.5)
        # ⛔⛔ AUCUNE FIGURE, ET C'EST LA RÈGLE N° 2 DE L'EN-TÊTE, TENUE JUSQU'AU BOUT :
        # cet écran porte un exercice ENTIER en deux colonnes. Un graphe posé dessous
        # — ou une rédaction posée sur un graphe — c'est le pire défaut visuel de la
        # série voisine, et il n'est vu NI par `BORDS` (chacun est dans le cadre) NI
        # par `RECOUVREMENT` (qui ne compare que des textes entre eux).
        self.au_fin("parce qu'une exponentielle est définie partout")
        g1 = self.gauche(
            VGroup(self.etape(1, "le domaine", fs=28, larg=4.6),
                   self.t("t ≥ 0,  aucune valeur interdite", 28),
                   self.t("(une exponentielle est définie partout)", 24, GREY_A)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.18), 1.95, xmax=-0.3)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("c'est-à-dire 500")
        g2 = self.gauche(
            VGroup(self.etape(2, "les limites aux bornes", fs=28, larg=4.6),
                   self.t("g(0) = 300 + 200 = 500", 30, VERT_OK)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.18), -0.35, xmax=-0.3)
        self.lettres(g2)
        self.play(FadeIn(g2))

        self.au_fin("c'est-à-dire 300")
        d1 = self.gauche(
            VGroup(self.t("e^(−0,2t)  →  0  en +∞", 28, VIOLET_ACCENT),
                   self.t("donc  g(t)  →  300", 30, VERT_OK)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.18), 1.95, xmax=6.2,
            x0=0.4)
        self.lettres(d1)
        self.play(FadeIn(d1))
        self.au_fin("est une asymptote horizontale")
        d2 = self.gauche(
            VGroup(self.etape(3, "les asymptotes", fs=28, larg=4.6),
                   self.t("y = 300 : horizontale", 30, VERT_OK),
                   self.t("aucune verticale", 26)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.18), -0.45, xmax=6.2,
            x0=0.4)
        self.lettres(d2)
        self.play(FadeIn(d2))

        self.au_mot("la population part de 500 et descend vers 300")
        b3 = self.gauche(
            VGroup(self.etape(4, "l'interprétation", fs=28, larg=4.6),
                   # ⛔ COUPÉE EN DEUX LIGNES (06/12) : 67 caractères à fs=26 sous
                   # `larg=11.0`, donc la plus petite de l'écran — et c'est la phrase
                   # d'INTERPRÉTATION, celle que l'élève recopie. ⭐ Les mêmes mots.
                   self.t("elle part de 500 et descend vers 300,\n"
                          "sans jamais passer en dessous", 26, JAUNE_TITRE,
                          larg=11.0)
                   ).arrange(DOWN, aligned_edge=LEFT, buff=0.16), -2.35, xmax=6.2)
        self.lettres(b3)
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
            ("Un exercice d'analyse : domaine, limites,", "asymptotes, interprétation"),
            ("Pour une fraction : on divise haut et bas",
             "par la plus grande puissance"),
            ("Une inégalité vue sur un graphe",
             "ne se recopie pas : elle se démontre"),
            "Une limite n'est pas la dernière valeur atteinte",
            "C'est la hauteur dont la courbe ne s'écarte plus",
        ])
        self.page_abonnement()
