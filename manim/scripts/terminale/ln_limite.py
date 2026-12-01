# ln_limite.py
# EleveAI — Maths Tle spé — paysage « Étudier une limite avec logarithme » (16:9),
# ceinture VERTE. Micro : ln_limite. Épisode 5 sur 6. Centre : sport (15-18).
#
# Clé de voix → écran :
#   · 00-garde      : exp gagnait, ln perd — et pourtant il ne s'arrête jamais ;
#   · 01-situation  : les deux coureurs, DEUX PISTES DE MÊME LARGEUR (100 m, puis
#                     1 000 000 m) et le second qui revient au départ ;
#   · 02-idee       : L'ASYMPTOTE QUI BASCULE — la même droite, retournée ;
#   · 03-theoreme   : les quatre limites, et les deux croissances comparées ;
#   · 04/04b        : question-pause n° 1 ((ln x)/x en +∞ → réponse B) ;
#   · 05-appliquer  : la course en chiffres, et même contre la racine carrée ;
#   · 06-piege      : les deux faits ne se contredisent pas ; 0 × (−∞) ;
#   · 07/07b        : question-pause n° 2 (ln x en 0⁺ → réponse A) ;
#   · 08-rediger    : on NOMME la croissance comparée, on fabrique la forme du cours ;
#   · 09/09b        : le défi — x − ln x en +∞, factoriser par x ;
#   · 10-finale / 11-abonne.
#
# ⛔⛔ LES QUATRE LEÇONS DES ÉPISODES PRÉCÉDENTS, APPLIQUÉES DÈS L'ÉCRITURE :
#   · E2 § 12.1 — dans un écran de réponse, la colonne de droite appartient aux
#     CARTES : tout commentaire va à gauche, et le rappel de la question S'EFFACE ;
#   · E3 § 13.1 — une figure peut être exacte et ne rien montrer : `01` ne dessine
#     PAS un coureur à 4,6 m sur une piste d'un million (0,0014 % de la largeur,
#     soit un dixième de pixel). Les deux pistes ont la MÊME largeur dessinée, et
#     c'est le déplacement du point bleu de l'une à l'autre qui porte le sens ;
#   · E3 § 13.2 — la place d'un repère dépend de la largeur de ses étiquettes ;
#   · E4 § 14.3 — `m_valeur_axe` consulte le registre : on ne l'aide plus à la main.
#
# ⛔⛔ LA CONTRAINTE PROPRE À CET ÉPISODE (manifeste § 9.5, dernière ligne) :
# `02-idee` et `07-question` portent sur LE MÊME BORD du domaine. Un élève qui a vu
# `02` répondrait `07` sans réfléchir si la figure était là. Donc **`07-question` ne
# montre AUCUNE COURBE** : l'énoncé, les trois cartes, et le seul rappel du DOMAINE —
# qui est la méthode (par où l'on arrive) et non le résultat (le signe de la limite).
# La courbe ne paraît qu'à `07b`, quand la réponse est donnée.
#
# ⚠️ Bonne réponse : 04 → B, 07 → A (tirage graine 2911).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
# ⚠️ Aucun emoji dans un `Text` (REGLES.md) : un piège s'écrit en ROUGE, pas avec un
#    pictogramme qui sortirait en carré vide sans que rien ne le dise.
#
# Rendu : bash manim/poste2/planches-logarithme.sh e5

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans import CompteARebours, EcransLn, P, XL
from charte import *

Q04 = (["Quand x tend vers +∞,", "(ln x)/x tend vers :"],
       [("+∞",), ("0",), ("1",)],
       {"fs_enonce": 32}, "B")

Q07 = (["Quand x tend vers 0⁺,", "ln x tend vers :"],
       # ⚠️ La carte B en DEUX lignes, et c'est le garde-fou `choix2` du socle : une
       # phrase de 19 caractères dans une carte de 4,1 tombe à ~19 px, illisible sur
       # un téléphone. Le texte est celui de la voix, mot pour mot.
       [("−∞",), ("0, puisque", "ln 1 = 0"), ("+∞",)],
       {"fs_enonce": 32}, "A")

E = float(np.e)
LN = lambda x: float(np.log(x))

# ⭐ La piste dessinée : les DEUX panneaux ont exactement la même largeur, et c'est
# tout l'argument de l'écran `01`. Bornes choisies pour rester à gauche de la colonne
# de texte (qui commence à x = 2,2) et dans la marge de 3 % (x > −6,68).
# ⛔⛔ VU À LA PLANCHE : la borne droite était à 1,45, et l'étiquette « 1 000 000 m »,
# centrée dessus, s'étendait jusqu'à x ≈ 2,35 — EN PLEIN DANS LA COLONNE, par-dessus
# « et il ne s'arrêtera jamais ». Ni `BORD` (on est dans le cadre) ni `SERRE` (la
# colonne n'entre pas dans le registre des figures) n'ont rien dit : c'est un
# RECOUVREMENT, la famille que seule l'image sort. ⭐ Ce n'est pas la largeur du
# trait qui décide de la borne, c'est la largeur de la PLUS LONGUE ÉTIQUETTE qu'on
# posera dessus — la leçon de E3 § 13.2, appliquée à une piste au lieu d'un repère.
PISTE_G, PISTE_D = -6.15, 0.60
PISTE_L = PISTE_D - PISTE_G


class LnLimite(EcransLn):
    nom_voix = "terminale-ln-limite"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_limite_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Limites et croissances comparées avec ln", 44, JAUNE_TITRE,
                       larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))

        # ⭐ La course, en deux flèches de longueurs sans rapport : c'est le sujet de
        # l'épisode, et ça ne donne la réponse d'aucune des deux questions-pauses
        # (`04` porte sur le QUOTIENT, `07` sur le bord 0 du domaine).
        self.au_mot("gagnait toutes les courses")
        n1 = self.t("exp", 40, ORANGE_RETENUE).move_to(P(-4.9, 1.2))
        f1 = Arrow(P(-3.9, 1.2), P(4.6, 1.2), color=ORANGE_RETENUE, stroke_width=7,
                   buff=0, max_tip_length_to_length_ratio=0.08)
        self.play(FadeIn(n1), GrowArrow(self.sans_audit(f1)), run_time=0.8)

        self.au_mot("les perd toutes")
        n2 = self.t("ln", 40, BLEU_CALCUL).move_to(P(-4.9, -0.1))
        f2 = Arrow(P(-3.9, -0.1), P(-1.5, -0.1), color=BLEU_CALCUL, stroke_width=7,
                   buff=0, max_tip_length_to_length_ratio=0.22)
        self.play(FadeIn(n2), GrowArrow(self.sans_audit(f2)), run_time=0.8)

        self.au_mot("il ne s'arrête jamais")
        b = self.t("et pourtant il ne s'arrête jamais", 38, JAUNE_TITRE, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -1.3)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def _panneau(self, y, part, fin_txt, ou_second, second_txt):
        """Une piste : la ligne, le coureur ambre à l'arrivée, le coureur bleu à sa
        place RÉELLE sur cette piste.

        ⛔⛔ C'EST ICI QU'EST LA LEÇON DE E3 § 13.1. `ou_second` est une FRACTION de la
        piste, pas une distance : sur la piste d'un million, 13,8 m valent 0,0000138 de
        la largeur, soit un dixième de pixel. Le point bleu est donc, à l'échelle de ce
        panneau, SUR la ligne de départ — et c'est exactement ce que l'écran doit
        montrer. Le lire comme un défaut de dessin serait lire la figure à l'envers."""
        piste = Line(P(PISTE_G, y), P(PISTE_D, y), color=GREY_B, stroke_width=9)
        depart = Line(P(PISTE_G, y - 0.28), P(PISTE_G, y + 0.28), color=GREY_A,
                      stroke_width=4)
        c1 = Dot(P(PISTE_D, y), color=ORANGE_RETENUE, radius=0.13)
        l1 = self.lettres(self.t(fin_txt, 26, ORANGE_RETENUE))
        l1.next_to(c1, UP, buff=0.16)
        x2 = PISTE_G + ou_second * PISTE_L
        c2 = Dot(P(x2, y), color=BLEU_CALCUL, radius=0.11)
        l2 = self.lettres(self.t(second_txt, 26, BLEU_CALCUL))
        l2.next_to(c2, DOWN + RIGHT, buff=0.14)
        g = VGroup(piste, depart, c1, c2)
        self.sans_audit(g)
        g.part, g.c1, g.c2, g.l1, g.l2 = part, c1, c2, l1, l2
        return g

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les deux coureurs", 40)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("Deux coureurs partent ensemble")
        p1 = self._panneau(1.55, "100 m", "100 m", 4.605 / 100.0, "4,6 m")
        p2 = self._panneau(-0.35, "1 000 000 m", "1 000 000 m", 13.8155 / 1e6, "13,8 m")
        self.play(Create(p1[0]), Create(p1[1]), run_time=0.5)

        self.au_mot("Le premier avance de x mètres")
        self.play(FadeIn(p1.c1, scale=2), run_time=0.35)
        b1 = self.pile([self.t("le premier :", 26, ORANGE_RETENUE),
                        self.t("x mètres", 30, ORANGE_RETENUE)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("logarithme de x mètres")
        self.play(FadeIn(p1.c2, scale=2), run_time=0.35)
        b2 = self.sous(self.pile([self.t("le second :", 26, BLEU_CALCUL),
                                  self.t("ln x mètres", 30, BLEU_CALCUL)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("le second en est à environ 4,6")
        self.play(FadeIn(p1.l1), FadeIn(p1.l2))

        # ⭐ Le second panneau, MÊME LARGEUR, piste 10 000 fois plus longue.
        self.au_fin("le second en est à environ 13,8")
        self.play(Create(p2[0]), Create(p2[1]), FadeIn(p2.c1), run_time=0.7)
        self.play(FadeIn(p2.c2, scale=2), FadeIn(p2.l1), FadeIn(p2.l2), run_time=0.5)

        self.au_mot("L'écart se creuse sans fin")
        c = self.gauche(self.t("même largeur, et l'écart se creuse sans fin",
                               26, JAUNE_TITRE), -1.75, xmax=1.9, x0=PISTE_G)
        self.play(FadeIn(c))

        self.au_mot("il ne s'arrêtera jamais")
        b3 = self.sous(self.t("il n'a jamais reculé,", 26), b2, buff=0.34)
        b4 = self.sous(self.t("et il ne s'arrêtera jamais", 26), b3, buff=0.10)
        self.play(FadeIn(b3), FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("L'asymptote qui bascule", 38)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ FENÊTRE ÉLARGIE À GAUCHE, et c'est mesuré : avec la fenêtre standard
        # (vmin = −1,6), exp vaut encore 0,20 au bord gauche, soit 0,17 unité Manim
        # au-dessus de l'axe — on ne la voit pas « coller ». À vmin = −3, elle y vaut
        # 0,05, c'est-à-dire 0,03 unité : là, elle colle.
        M = self.miroir(vmin=-3.0, vmax=4.2)
        self.add(M.ax, M.etiq, M.bis, M.exp)
        self.add(self.m_etiq_courbe(M, "exp"))

        self.au_mot("se coller à l'axe horizontal")
        ah = self.m_asymptote(M, "horizontale")
        self.play(Create(ah), run_time=0.8)
        self.au_mot("C'est une asymptote horizontale")
        b1 = self.pile([self.t("exp colle à l'axe", 26, ORANGE_RETENUE),
                        self.t("HORIZONTAL", 30, ROUGE_ERREUR)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐⭐ LE CŒUR DE L'ÉPISODE : la courbe ET son asymptote basculent ENSEMBLE.
        # C'est le même objet avant et après le miroir, pas deux faits à apprendre.
        self.au_mot("je fais basculer tout ça dans le miroir")
        c_exp, c_as = M.exp.copy(), ah.copy()
        self.add(c_exp, c_as)
        self.play(Transform(c_exp, self.m_reflechir(M, c_exp).set_color(BLEU_CALCUL)),
                  Transform(c_as, self.m_reflechir(M, c_as)),
                  run_time=1.6)
        self.au_mot("sur l'axe vertical")
        self.add(self.m_etiq_courbe(M, "ln"))
        self.au_mot("c'est une asymptote verticale")
        b2 = self.sous(self.pile([self.t("ln colle à l'axe", 26, BLEU_CALCUL),
                                  self.t("VERTICAL", 30, ROUGE_ERREUR)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("par valeurs supérieures")
        e1 = self.sous(self.lettres(self.t("ln x → −∞", 34, VERT_OK)), b2, buff=0.34)
        e2 = self.sous(self.lettres(self.t("quand x → 0⁺", 30, VERT_OK)), e1, buff=0.10)
        self.play(FadeIn(e1, scale=1.15), FadeIn(e2))

        self.au_mot("C'est la même, retournée")
        fin = self.sous(self.t("pas une seconde chose :", 24, JAUNE_TITRE), e2,
                        buff=0.30)
        fin2 = self.sous(self.t("la même, retournée", 26, JAUNE_TITRE), fin, buff=0.08)
        self.play(FadeIn(fin), FadeIn(fin2))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les quatre limites", 38)
        self.play(Write(titre), run_time=0.5)

        lignes = [("x → 0⁺   :    ln x → −∞",
                   "logarithme de x tend vers moins l'infini", WHITE),
                  ("x → +∞  :    ln x → +∞",
                   "logarithme de x tend vers plus l'infini", WHITE),
                  ("x → +∞  :    (ln x)/x → 0",
                   "par x tend vers 0", VERT_OK),
                  ("x → 0⁺   :    x ln x → 0",
                   "x fois logarithme de x tend vers 0", VERT_OK)]
        bloc = VGroup(*[self.t(s, 38, c, larg=11.2) for s, _, c in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.32).move_to(P(-0.4, 0.95))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        self.au_mot("s'appellent des croissances comparées")
        r = self.lettres(self.t("les deux dernières : des CROISSANCES COMPARÉES", 32,
                                JAUNE_TITRE, larg=11.2))
        self.play(FadeIn(r.move_to(P(-0.4, -1.15)), scale=1.08))
        self.au_fin("x fois e puissance x tendait vers 0")
        r2 = self.lettres(self.t("les miroirs de    eˣ/x → +∞    et    x eˣ → 0", 30,
                                 ORANGE_RETENUE, larg=11.2))
        self.play(FadeIn(r2.move_to(P(-0.4, -2.05))))
        # ⭐ MARGE ALLONGEE DE +1.9 s LE 30/11, POUR LE TEMPS DE LECTURE.
        # Ce bloc de 11 mots tenait 2.41 s a l'ecran, soit 4.56 mots/s —
        # au-dessus du seuil de 3,0 de `temps-de-lecture-logarithme.py`. Il en
        # tient 4.31 maintenant, soit 2.55 mots/s.
        # ⛔⛔ ON ALLONGE LE TEMPS, ON NE RACCOURCIT PAS LE TEXTE : ce matin, sur
        # cette serie, 616 mots sur 1 431 ont ete coupes pour tenir une duree, et
        # le domaine `]0 ; +oo[` a disparu d'un ENONCE sans qu'un instrument le voie.
        # ⭐ Et c'est la marge de l'ECRAN, pas un repere avance : deplacer le repere
        # aurait coute zero seconde mais risquait un `AUDIT-AVANCE`, et c'est tres
        # exactement le remede qui avait cree ce defaut-la au § 12.4.
        self.attendre_voix(marge=2.4)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ L'ÉCRAN MONTRE ln QUI MONTE, ET RIEN D'AUTRE — et c'est pesé. La courbe
        # rend la carte A tentante (« ln x part vers +∞, donc le quotient aussi »)
        # sans réfuter aucune des trois : le quotient (ln x)/x n'est pas dessiné, et
        # la question porte sur LUI. ⛔ Tracer y = x à côté montrerait que x gagne,
        # c'est-à-dire la réponse.
        M = self.miroir(centre=(-4.4, 0.2), cote=3.3)
        self.add(M.ax, M.etiq, M.ln)
        # ⛔⛔ L'ÉTIQUETTE DE COURBE EST GARDÉE, PARCE QUE `m_effacer` NE LA CONNAÎT
        # PAS. Vu à la planche : elle n'efface que `ax`, `etiq`, `bis`, `exp` et `ln`,
        # et le « ln » bleu posé par `m_etiq_courbe` restait seul à l'écran de réponse,
        # sous le résultat. C'est le défaut n° 3 de E1 (« un écran de réponse hérite de
        # tout ce que sa question a posé ») à un étage de plus : la correction de E1 a
        # couvert le repère, pas ses étiquettes. ⚠️ Le socle n'est pas touché ici — il
        # périmerait les quatre planches déjà regardées ; c'est consigné à la note.
        etiq_ln = self.m_etiq_courbe(M, "ln")
        self.play(FadeIn(etiq_ln), run_time=0.3)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "B")
        return cartes, pause, rebours, M, etiq_ln

    def reponse_1(self, cartes, pause, rebours, M, etiq_ln):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔ § 12.1 : commentaire à GAUCHE, la colonne est aux cartes. Et le miroir de
        # la question s'efface — son étiquette de courbe COMPRISE.
        # ⭐ Le `FadeOut(etiq_ln)` à la main a été RETIRÉ le 30/11 : `m_effacer` efface
        # désormais tout le registre `M.etiquettes`. Le garder ferait deux animations
        # sur le même objet dans un seul `play`. ⚠️ `etiq_ln` reste un paramètre de la
        # méthode : la question le rend, et c'est elle qui le pose.
        self.play(*self.m_effacer(M), run_time=0.3)

        # ⛔⛔ `xmax = 1,9`, ET C'EST LA MOITIÉ MANQUANTE DU § 12.1. « Le commentaire va
        # à gauche » ne suffit pas : `gauche()` ne borne que ce qui DÉPASSE son `xmax`,
        # et avec le 6,3 recopié de E4 une ligne de 48 caractères traverse tout l'écran
        # et s'écrit dans la colonne. Vu à la planche : « les deux montent, mais x va
        # beaucoup plus vite » passait par-dessus l'énoncé de la question. ⭐ Dans un
        # écran de réponse, la borne d'un commentaire n'est pas la marge du cadre
        # (6,68) mais LE DÉBUT DE LA COLONNE (2,2) — on prend 1,9 pour le blanc.
        # ⚠️ E4 n'a pas payé ce défaut parce que ses quatre commentaires étaient courts.
        self.au_mot("pas à la même vitesse")
        d = VGroup(self.t("les deux montent,", 32),
                   self.t("mais x va beaucoup plus vite", 32))
        d.arrange(DOWN, aligned_edge=LEFT, buff=0.10)
        self.gauche(self.lettres(d), 1.9, xmax=1.9)
        self.play(FadeIn(d))
        self.au_fin("le quotient s'écrase vers 0")
        e = self.gauche(self.lettres(self.t("(ln x)/x → 0", 46, VERT_OK)), 0.7,
                        xmax=1.9)
        self.play(FadeIn(e, scale=1.15))
        # ⛔⛔ `insister()` GROSSIT AUTOUR DU CENTRE, ET IL FAIT SORTIR DU CADRE UN BLOC
        # ALIGNÉ SUR LA MARGE. Mesuré au dry run de cet épisode : ce bloc occupe
        # x[−6,5 ; −2,6] ; `insister` le passe à x[−6,99 ; −2,11], soit 0,31 unité
        # au-delà de la marge de 3 % (−6,68), et `BORDS=1` a crié DEUX fois (le texte
        # et un de ses glyphes). ⭐ On grossit donc autour du BORD GAUCHE : le bloc
        # garde son alignement avec les trois autres et pousse vers la droite, où il y
        # a 4 unités de place. ⚠️ Le piège vaut pour tout `gauche()` suivi d'un
        # `insister` — E6 et les six shorts sont prévenus (note § 17).
        for k in (1.18, 1 / 1.18):
            self.play(e.animate.scale(k, about_point=e.get_left()), run_time=0.25)

        self.au_mot("il oublie le dénominateur")
        m1 = self.gauche(self.lettres(
            self.t("A : oublie le dénominateur", 28, ROUGE_ERREUR)), -1.0, xmax=1.9)
        self.play(FadeIn(m1))
        self.au_mot("c'est justement ce qui est faux")
        m2 = self.gauche(self.lettres(
            self.t("C : suppose la même vitesse — c'est faux", 28, ROUGE_ERREUR)),
            -1.8, xmax=1.9)
        self.play(FadeIn(m2))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La course, en chiffres", 38)
        self.play(Write(titre), run_time=0.5)

        # ⭐ Un vrai tableau à deux colonnes, dessiné : l'élève LIT une case à la fois,
        # et les deux valeurs se comparent d'un coup d'œil.
        x_a, x_b, x_sep = -3.4, 0.9, -1.3
        tete = VGroup(self.t("x", 32, GREY_A).move_to(P(x_a, 1.95)),
                      self.t("(ln x)/x", 32, GREY_A).move_to(P(x_b, 1.95)))
        self.sans_audit(tete)
        traits = VGroup(
            Line(P(-5.4, 1.58), P(3.3, 1.58), color=GREY_B, stroke_width=2),
            Line(P(x_sep, 2.35), P(x_sep, -0.25), color=GREY_B, stroke_width=2))
        self.sans_audit(traits)
        self.play(FadeIn(tete), Create(traits), run_time=0.6)

        self.au_fin("vaut environ 0,046")
        r1 = VGroup(self.t("100", 36).move_to(P(x_a, 1.0)),
                    self.t("≈ 0,046", 36, VERT_OK).move_to(P(x_b, 1.0)))
        self.lettres(r1)
        self.play(FadeIn(r1, shift=RIGHT * 0.2), run_time=0.4)

        self.au_fin("environ 0 virgule 0000138")
        r2 = VGroup(self.t("1 000 000", 36).move_to(P(x_a, 0.2)),
                    self.t("≈ 0,0000138", 36, VERT_OK).move_to(P(x_b, 0.2)))
        self.lettres(r2)
        self.play(FadeIn(r2, shift=RIGHT * 0.2), run_time=0.4)
        self.insister(r2[1])

        self.au_fin("par racine de x vaut environ 0,014")
        s = self.lettres(self.t("et même contre la racine :    (ln x)/√x  ≈  0,014",
                                34, ORANGE_RETENUE, larg=11.2))
        self.play(FadeIn(s.move_to(P(-0.4, -1.15))))
        self.au_mot("encore plus lent qu'elle")
        s2 = self.t("la racine est déjà très lente — ln est encore plus lent qu'elle",
                    30, JAUNE_TITRE, larg=11.4)
        self.play(FadeIn(s2.move_to(P(-0.4, -2.05))))
        # ⭐ MARGE ALLONGEE DE +1.9 s LE 30/11, POUR LE TEMPS DE LECTURE.
        # Ce bloc de 13 mots tenait 3.25 s a l'ecran, soit 4.00 mots/s —
        # au-dessus du seuil de 3,0 de `temps-de-lecture-logarithme.py`. Il en
        # tient 5.15 maintenant, soit 2.52 mots/s.
        # ⛔⛔ ON ALLONGE LE TEMPS, ON NE RACCOURCIT PAS LE TEXTE : ce matin, sur
        # cette serie, 616 mots sur 1 431 ont ete coupes pour tenir une duree, et
        # le domaine `]0 ; +oo[` a disparu d'un ENONCE sans qu'un instrument le voie.
        # ⭐ Et c'est la marge de l'ECRAN, pas un repere avance : deplacer le repere
        # aurait coute zero seconde mais risquait un `AUDIT-AVANCE`, et c'est tres
        # exactement le remede qui avait cree ce defaut-la au § 12.4.
        self.attendre_voix(marge=2.4)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("les deux faits se contredisent")
        p1 = [("ln x → +∞    :    VRAI", "ça, c'est vrai", VERT_OK),
              ("(ln x)/x → 0    :    VRAI aussi", "ça aussi", VERT_OK),
              ("les deux disent que ln est plus LENT que x",
               "le logarithme est plus lent que x", WHITE)]
        bloc = VGroup(*[self.t(s, 30, c, larg=11.2) for s, _, c in p1])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.20).move_to(P(-0.4, 2.0))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, p1):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.32)
        self.au_mot("c'est une course")
        c = self.t("une croissance comparée est une COURSE, pas une limite de plus",
                   28, JAUNE_TITRE, larg=11.4)
        self.play(FadeIn(c.move_to(P(-0.4, 0.95))))

        sep = Line(P(-6.2, 0.45), P(6.2, 0.45), color=GREY_B, stroke_width=2)
        self.play(Create(self.sans_audit(sep)), run_time=0.3)

        self.au_mot("Deuxième piège")
        p2 = [("x ln x    quand    x → 0⁺", "quand x tend vers 0", WHITE),
              ("FAUX :    0 × (−∞) = −∞", "égale moins l'infini", ROUGE_ERREUR),
              ("forme INDÉTERMINÉE  :  la limite vaut 0",
               "la limite vaut 0", JAUNE_TITRE),
              ("x = 0,001      →     ≈ −0,007",
               "vaut environ moins 0,007", WHITE),
              ("x = 0,0001    →     ≈ −0,0009  :  ça remonte vers 0",
               "Ça remonte vers 0", VERT_OK)]
        bloc2 = VGroup(*[self.t(s, 30, c, larg=11.2) for s, _, c in p2])
        bloc2.arrange(DOWN, aligned_edge=LEFT, buff=0.20).move_to(P(-0.4, -1.1))
        self.lettres(bloc2)
        for l, (_, mot, _c) in zip(bloc2, p2):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.32)
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ AUCUNE COURBE SUR CET ÉCRAN — décidé au manifeste § 9.5, et c'est la
        # contrainte de scène la plus importante de l'épisode. `02-idee` vient de
        # montrer la courbe de ln collée à l'axe vertical : la remettre ici
        # répondrait à la question à la place de l'élève.
        # ⭐ Ce qui reste est la MÉTHODE : par quel bord du domaine on arrive. Le
        # domaine ne dit rien du SIGNE de la limite — c'est tout l'intérêt.
        axe = Line(P(-6.0, 0.9), P(1.3, 0.9), color=GREY_A, stroke_width=3)
        zero = Circle(radius=0.14, stroke_color=JAUNE_TITRE, stroke_width=5,
                      fill_opacity=0).move_to(P(-4.6, 0.9))
        demi = Line(P(-4.6, 0.9), P(1.3, 0.9), color=VERT_OK, stroke_width=11)
        demi.set_z_index(-1)
        l0 = self.lettres(self.t("0", 28, JAUNE_TITRE)).next_to(zero, DOWN, buff=0.18)
        dom = self.lettres(self.t("ln est définie sur  ]0 ; +∞[", 34, VERT_OK))
        dom.move_to(P(-2.3, -0.5))
        cadre = SurroundingRectangle(dom, color=VERT_OK, buff=0.22, stroke_width=3)
        rappel = VGroup(axe, zero, demi, l0, dom, cadre)
        self.sans_audit(VGroup(axe, zero, demi, cadre))
        self.play(Create(axe), run_time=0.4)
        self.play(Create(demi), FadeIn(zero), FadeIn(l0), run_time=0.5)
        self.play(FadeIn(dom), Create(cadre), run_time=0.5)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "A")
        return cartes, pause, rebours, rappel

    def reponse_2(self, cartes, pause, rebours, rappel):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔ § 12.1, deuxième moitié : LE RAPPEL DE LA QUESTION S'EFFACE. Laissé en
        # place, il reste sous la figure et sous le commentaire.
        self.play(FadeOut(rappel), run_time=0.3)

        # ⭐ Maintenant seulement, la courbe paraît — et elle plonge sous les yeux.
        self.au_mot("le bord gauche de son domaine")
        M = self.miroir(centre=(-4.3, 0.80), cote=3.4, vmin=-3.0, vmax=4.2)
        self.add(M.ax, M.etiq)
        # ⛔⛔ L'ÉTIQUETTE DE COURBE EST CONSTRUITE ICI, AVANT LE POINT NOMMÉ, ET ELLE
        # EST INSCRITE AU REGISTRE À LA MAIN. Vu à la planche : « (1 ; 0) » s'est écrit
        # COLLÉ au « ln » de la courbe, et ça se lit « (1 ; 0)ln ».
        # ⭐ La cause : `m_pt_nomme` et `m_valeur_axe` consultent le registre des textes
        # déjà posés, `m_etiq_courbe` ne s'y inscrit PAS. C'est le TROISIÈME garde-fou
        # de rigueur inégale du même socle (après `m_valeur_axe`, E4 § 14.3) — et c'est
        # toujours le moins rigoureux qui décide de ce qu'on voit à l'écran.
        # ⚠️ Corrigé ici et pas dans le socle : une correction de socle périmerait les
        # QUATRE planches déjà regardées. Consigné à la note pour le jour où le socle
        # repart pour une autre raison.
        eln = self.m_etiq_courbe(M, "ln")
        M.etiquettes.append(eln)
        # ⛔⛔ ET MA PREMIÈRE CORRECTION EN A CRÉÉ UNE AUTRE — vu AU ZOOM, pas à la
        # vignette. Cet écran portait un point nommé « (1 ; 0) ». En inscrivant « ln »
        # au registre (ci-dessus), j'ai fermé la fuite UP+RIGHT : l'étiquette est
        # partie en UP+LEFT, c'est-à-dire SUR L'ASYMPTOTE VERTICALE, et le trait rouge
        # passait entre le « ; » et le « 0 ». ⭐ La cause de fond : `m_pt_nomme`
        # consulte le registre des TEXTES, jamais celui des FRONTIÈRES, et
        # `m_asymptote` ne s'y inscrit pas — deux manques qui se rencontrent.
        # ⭐⭐ La vraie correction n'est pas de replacer l'étiquette : c'est de la
        # RETIRER. La voix de cet écran ne nomme nulle part le point (1 ; 0) ; elle dit
        # « 0 est le bord gauche de son domaine » et « la fonction plonge ». Un écran
        # qui écrit ce que la voix ne dit pas est un écran qu'on n'a pas besoin de
        # placer. À sa place : la flèche qui va vers le bord, et c'est tout.
        fl = Arrow(M.ax.c2p(1.5, 0.6), M.ax.c2p(0.12, 0.6), color=VERT_OK,
                   stroke_width=5, buff=0, max_tip_length_to_length_ratio=0.22)
        self.play(GrowArrow(self.sans_audit(fl)), run_time=0.5)
        self.au_mot("la fonction plonge")
        self.play(Create(M.ln), run_time=1.0)
        av = self.m_asymptote(M, "verticale")
        self.au_mot("se colle à l'axe vertical")
        self.play(Create(av), run_time=0.6)
        self.play(FadeIn(eln), run_time=0.3)

        e = self.gauche(self.lettres(self.t("ln x → −∞   quand   x → 0⁺", 34, VERT_OK)),
                        -1.35, xmax=1.9)
        self.play(FadeIn(e, scale=1.12))
        self.au_mot("logarithme de 0 et logarithme de 1")
        m1 = self.gauche(self.lettres(
            self.t("B : confond ln 0 et ln 1", 28, ROUGE_ERREUR)), -2.05, xmax=1.9)
        self.play(FadeIn(m1))
        self.au_mot("confond les deux bords du domaine")
        m2 = self.gauche(self.lettres(
            self.t("C : c'est en +∞ que ln monte, pas en 0", 28, ROUGE_ERREUR)),
            -2.75, xmax=1.9)
        self.play(FadeIn(m2))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("on nomme la croissance comparée")
        d = self.lettres(self.t("ON NOMME LA CROISSANCE COMPARÉE UTILISÉE", 34,
                                ROUGE_ERREUR, larg=11.2))
        cadre = SurroundingRectangle(d, color=ROUGE_ERREUR, buff=0.20, stroke_width=3)
        # ⛔ VU À LA PLANCHE : à y = 2,20, le BAS DU CADRE (et non du texte) touchait la
        # première ligne du bloc. Un `SurroundingRectangle` ajoute 0,20 de chaque côté
        # plus son trait : la hauteur occupée n'est pas celle du texte qu'on a écrit.
        self.play(FadeIn(d.move_to(P(-0.4, 2.35))), Create(cadre.move_to(d)),
                  run_time=0.7)

        lignes = [("lim  (ln x)/x²    quand    x → +∞",
                   "par x au carré, en plus l'infini", WHITE),
                  ("=  (ln x)/x   ×   1/x", "multiplié par 1 sur x", BLEU_CALCUL),
                  ("(ln x)/x → 0     (croissance comparée)",
                   "le premier facteur tend vers 0", VERT_OK),
                  ("1/x → 0", "Et 1 sur x tend vers 0 aussi", VERT_OK),
                  ("donc le produit → 0", "Donc le produit tend vers 0", JAUNE_TITRE)]
        bloc = VGroup(*[self.t(s, 34, c, larg=11.2) for s, _, c in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, 0.10))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.38)

        self.au_mot("on a fabriqué la forme du cours")
        r = self.t("on ne l'invente pas : on FABRIQUE la forme du cours", 30, VERT_OK,
                   larg=11.4)
        self.play(FadeIn(r.move_to(P(-0.4, -2.10))))
        self.attendre_voix(marge=0.5)

    # ── 09 · le défi ────────────────────────────────────────────────────────

    def le_defi(self):
        self.clear()
        self.dire("09-defi")
        self.add_mascotte(scale=0.6)
        titre = self.t("À toi de jouer !", 46, JAUNE_TITRE).to_edge(UP, buff=0.5)
        self.play(Write(titre), run_time=0.5)
        self.au_mot("Étudie la limite")
        q = self.lettres(self.t("f(x) = x − ln x", 60, BLEU_CALCUL))
        self.play(FadeIn(q.move_to(P(-0.3, 1.4))))
        q2 = self.lettres(self.t("quand   x → +∞", 38))
        self.play(FadeIn(q2.move_to(P(-0.3, 0.45))))
        self.au_mot("c'est plus l'infini moins l'infini")
        ind = self.lettres(self.t("telle quelle :   +∞ − ∞", 36, ROUGE_ERREUR))
        self.play(FadeIn(ind.move_to(P(-0.3, -0.6))))
        reb = CompteARebours(5, r=0.34, fs=32).next_to(ind, DOWN, buff=0.60)
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)
        lignes = [("+∞ − ∞   :   forme INDÉTERMINÉE",
                   "est une forme indéterminée", ROUGE_ERREUR),
                  ("f(x) = x × ( 1 − (ln x)/x )", "Je factorise par x", WHITE),
                  ("(ln x)/x → 0    donc    le crochet → 1",
                   "c'est-à-dire 1", VERT_OK),
                  ("x → +∞     donc     f(x) → +∞",
                   "Donc f de x tend vers plus l'infini", VERT_OK)]
        bloc = VGroup(*[self.t(s, 36, c, larg=11.2) for s, _, c in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.4, 0.6))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.4)
        self.au_mot("c'est le x qui gagne, et de très loin")
        r = self.t("c'est le x qui gagne, et de très loin", 32, JAUNE_TITRE,
                   larg=11.4)
        self.play(FadeIn(r.move_to(P(-0.4, -1.9))))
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
            "L'asymptote HORIZONTALE de exp devient, au miroir, celle de ln : VERTICALE",
            "ln x → −∞ quand x → 0⁺, et ln x → +∞ quand x → +∞",
            "Mais il y arrive bon dernier : (ln x)/x → 0 en +∞",
            "x ln x → 0 en 0⁺, malgré les apparences : 0 × (−∞) ne se calcule pas",
            "Devant deux infinis, on factorise par le terme dominant",
        ])
        self.page_abonnement()
