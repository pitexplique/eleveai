# ln_definition.py
# EleveAI — Maths Tle spé — paysage « Comprendre la fonction logarithme népérien »
# (16:9), ceinture VERTE. Micro du coach : ln_definition (notion fonction_logarithme).
# Épisode 1 sur 6 de la série « FONCTION LOGARITHME NÉPÉRIEN ».
# Centre : reseaux-sociaux (liste fermée lib/videos/centres-interet.ts, 15-18).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et la question retournée ;
#   · 01-situation  : la vidéo d'Inès, et la FLÈCHE QUI SE RETOURNE ;
#   · 02-idee       : le RETOURNEMENT — la courbe de ln naît de celle de exp, et
#                     (0 ; 1) devient (1 ; 0) ;
#   · 03-theoreme   : LE REBOND sur x₀ = 1, cinq segments, et la boucle se referme ;
#   · 04/04b        : question-pause n° 1 (ln(e⁵) → réponse C) ;
#   · 05-appliquer  : la réponse d'Inès — ln 3 ≈ 1,10 jour ;
#   · 06-piege      : ln(−2) n'existe pas ; et réciproque n'est pas inverse ;
#   · 07/07b        : question-pause n° 2 (ln x = −3, combien de solutions → B) ;
#   · 08-rediger    : la copie, quatre lignes ;
#   · 09/09b        : le défi — eˣ = 7 et ln x = 2, deux questions miroir ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/ln_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⭐⭐ L'EXIGENCE DE FRÉDÉRIC : ln(eˣ) = x ne s'écrit JAMAIS avant d'avoir été
#   PARCOURUE à l'écran. C'est `03-theoreme` qui la parcourt, et l'égalité ne paraît
#   qu'au cinquième segment, quand la boucle se referme sur son point de départ.
# ⚠️ Bonne réponse : 04 → C, 07 → B (tirage graine 2911, § 7.2 de la note).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE, et ils
#   sortiraient en carré vide sans que le dry run ni l'audit le disent.
#
# ⚠️⚠️ TROIS ÉCRANS N'UTILISENT PAS LA FENÊTRE STANDARD DU MIROIR, ET C'EST MESURÉ :
#   · `01-situation` a son PROPRE repère, volontairement NON orthonormé (y jusqu'à 9) :
#     e² ≈ 7,39 doit être visible, et ce n'est pas encore un écran de miroir. La règle
#     d'orthonormalité vaut à partir de `02-idee`, où la symétrie commence ;
#   · `09b-correction` DÉZOOME le miroir (fenêtre [−2,2 ; 8]) : ln 7 se lit à
#     l'abscisse 7, et e² ≈ 7,39 aussi. La fenêtre reste CARRÉE, donc le miroir reste
#     un miroir — `miroir()` le vérifie et lève une erreur sinon ;
#   · `07b` ne trace PAS le point (e⁻³ ; −3) : −3 est sous le bas du cadre. Il montre
#     la MÉTHODE — une horizontale coupe la courbe en un seul point — sur un niveau
#     visible, et dit le résultat en mots.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   bash manim/poste2/planches-logarithme.sh e1

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans import CompteARebours, EcransLn, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-maths-logarithme.py`
# et pour `colonne-ne-donne-pas-la-reponse.py`. ⛔ Elles ne sont recopiées nulle part.
Q04 = (["ln(e⁵) vaut :"],
       [("e⁵",), ("5e",), ("5",)],
       {"fs_enonce": 34}, "C")

Q07 = (["Combien l'équation ln x = −3", "a-t-elle de solutions ?"],
       [("aucune, car", "ln est positif"), ("une seule",), ("deux",)],
       {"largeur": 5.0, "xl": 1.6, "fs_enonce": 30}, "B")

EXP = lambda x: float(np.exp(x))
LN = lambda x: float(np.log(x))


class LnDefinition(EcransLn):
    nom_voix = "terminale-ln-definition"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_definition_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("La fonction logarithme népérien", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⚠️ ANCRÉ SUR LE NOMBRE, PAS SUR LA PHRASE : avec au_mot le bloc portait son
        # « 2 » à l'écran 2,00 s après que la voix l'ait dit (AUDIT-TARD du dry run).
        # Une ligne qui porte un nombre s'ancre sur CE nombre.
        self.au_fin("au bout de 2 jours")
        h = self.t("combien de vues en 2 jours ?", 42, ORANGE_RETENUE)
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_mot("l'autre question")
        b = self.t("au bout de combien de jours ?", 46, BLEU_CALCUL)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La vidéo d'Inès", 40)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ REPÈRE PROPRE À CET ÉCRAN, ET VOLONTAIREMENT NON ORTHONORMÉ : e² ≈ 7,39
        # doit être lisible, et la fenêtre carrée du miroir s'arrête à 4,2. Ce n'est
        # pas encore un écran de symétrie — le miroir arrive à `02-idee`, et c'est
        # `miroir()` qui garantit l'orthonormalité à partir de là.
        ax, etiq = self.plan_axes((0, 3, 1), (0, 9, 1), centre=(-3.6, 0.0),
                                  w=5.0, h=4.2, grad_x=(1, 2, 3), grad_y=(5,))
        c = self.courbe(ax, EXP, 0, 2.2, color=ORANGE_RETENUE)
        self.play(Create(ax), FadeIn(etiq), run_time=0.6)
        self.au_mot("sa vidéo tourne")
        self.play(Create(c), run_time=0.9)
        jours = self.t("x : jours", 24).next_to(ax.c2p(2.4, 0), DOWN, buff=0.40)
        vues = self.t("vues (millions)", 24, ORANGE_RETENUE)
        vues.next_to(ax.c2p(0, 8.4), RIGHT, buff=0.12)
        self.play(FadeIn(self.sans_audit(jours)), FadeIn(self.sans_audit(vues)))

        # le sens habituel : de l'abscisse vers l'ordonnée
        self.au_fin("environ 7,4 millions")
        montee = Arrow(ax.c2p(2, 0), ax.c2p(2, EXP(2)), color=ORANGE_RETENUE,
                       stroke_width=5, buff=0, max_tip_length_to_length_ratio=0.12)
        lecture = Arrow(ax.c2p(2, EXP(2)), ax.c2p(0, EXP(2)), color=ORANGE_RETENUE,
                        stroke_width=5, buff=0, max_tip_length_to_length_ratio=0.12)
        self.sans_audit(montee)
        self.sans_audit(lecture)
        self.play(GrowArrow(montee), run_time=0.5)
        self.play(GrowArrow(lecture), run_time=0.5)
        b1 = self.pile([self.t("2 jours", 30),
                        self.t("→ 7,4 millions", 30, ORANGE_RETENUE)], 2.1)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐ LE GESTE DE L'ÉPISODE : la flèche se retourne.
        self.au_mot("Elle sait qu'elle veut 3 millions")
        self.play(FadeOut(montee), FadeOut(lecture), run_time=0.3)
        d_lec = Arrow(ax.c2p(0, 3), ax.c2p(1.0986, 3), color=BLEU_CALCUL,
                      stroke_width=5, buff=0, max_tip_length_to_length_ratio=0.12)
        d_desc = Arrow(ax.c2p(1.0986, 3), ax.c2p(1.0986, 0), color=BLEU_CALCUL,
                       stroke_width=5, buff=0, max_tip_length_to_length_ratio=0.12)
        self.sans_audit(d_lec)
        self.sans_audit(d_desc)
        self.play(GrowArrow(d_lec), run_time=0.5)
        self.au_mot("La flèche se retourne")
        self.play(GrowArrow(d_desc), run_time=0.5)
        b2 = self.sous(self.pile([self.t("3 millions", 30, BLEU_CALCUL),
                                  self.t("→ quel jour ?", 30, BLEU_CALCUL)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.au_mot("on cherche une abscisse")
        fin = self.sous(self.t("la question, à l'envers", 30, VERT_OK), b2)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le miroir, et la courbe qui naît", 36)
        self.play(Write(titre), run_time=0.5)

        M = self.miroir()
        self.play(Create(M.ax), FadeIn(M.etiq), run_time=0.6)
        self.au_mot("la courbe de l'exponentielle, en ambre")
        self.play(Create(M.exp), run_time=0.9)
        self.play(FadeIn(self.m_etiq_courbe(M, "exp")), run_time=0.3)

        self.au_mot("ce n'est pas une courbe, c'est un miroir")
        self.play(Create(M.bis), run_time=0.8)
        b0 = self.pile([self.t("y = x", 32, GREY_A),
                        self.t("un MIROIR,", 28, GREY_A),
                        self.t("pas une courbe", 28, GREY_A)], 2.5)
        self.lettres(b0)
        self.play(FadeIn(b0))

        # ⭐⭐ LE RETOURNEMENT : la courbe de ln n'est pas tracée, elle est OBTENUE.
        # `m_reflechir` applique la vraie symétrie d'axe y = x, calculée dans le
        # repère de l'écran. ⛔ Pas un `rotate(90°)`, pas un `flip()`.
        self.au_mot("je la retourne dans ce miroir")
        copie = M.exp.copy()
        self.add(copie)
        cible = self.m_reflechir(M, copie).set_color(BLEU_CALCUL)
        self.play(Transform(copie, cible), run_time=1.6)
        self.au_mot("celle du logarithme népérien")
        self.play(FadeIn(self.m_etiq_courbe(M, "ln")), run_time=0.3)
        b1 = self.sous(self.t("c'est la courbe de ln", 30, BLEU_CALCUL), b0)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # les deux points miroirs
        self.au_fin("coordonnées 0 et 1")
        self.play(FadeIn(self.m_pt_nomme(M, 0, 1, "(0 ; 1)", ORANGE_RETENUE,
                                         fuite=UP + LEFT), scale=1.3))
        self.au_fin("coordonnées 1 et 0")
        self.play(FadeIn(self.m_pt_nomme(M, 1, 0, "(1 ; 0)", BLEU_CALCUL,
                                         fuite=DOWN + RIGHT), scale=1.3))

        self.au_mot("voilà la définition")
        b2 = self.sous(self.pile([self.t("ln a = le nombre", 28, VERT_OK),
                                  self.t("dont l'exponentielle", 28, VERT_OK),
                                  self.t("vaut a", 28, VERT_OK)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("L'aller-retour qui se referme", 36)
        self.play(Write(titre), run_time=0.5)

        M = self.miroir()
        self.add(M.ax, M.etiq, M.bis, M.exp, M.ln)
        self.add(self.m_etiq_courbe(M, "exp"), self.m_etiq_courbe(M, "ln"))

        # ⭐⭐ LE CŒUR DE LA SÉRIE. Les cinq segments sont créés UN PAR UN, au rythme
        # de la voix. ⛔ Un `Create` sur le groupe entier dirait l'identité avant que
        # la voix l'ait dite — et c'est tout ce que cet épisode refuse.
        R = self.m_rebond(M, 1.0)
        self.au_mot("Je pars de 1")
        self.play(FadeIn(R.depart, scale=2), run_time=0.4)
        self.play(FadeIn(self.m_valeur_axe(M, "x", 1.0, "1", JAUNE_TITRE)), run_time=0.3)

        self.au_mot("Premier segment")
        self.play(Create(R.seg[0]), run_time=0.7)
        b1 = self.pile([self.t("1  →  e", 32, ORANGE_RETENUE),
                        self.t("exp agit", 26, ORANGE_RETENUE)], 2.7)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("Deuxième segment")
        self.play(Create(R.seg[1]), run_time=0.7)
        self.au_mot("le miroir échange les deux coordonnées")
        b2 = self.sous(self.pile([self.t("le miroir ÉCHANGE", 26, GREY_A),
                                  self.t("hauteur → abscisse", 26, GREY_A)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("Troisième segment")
        self.play(Create(R.seg[2]), run_time=0.7)
        b3 = self.sous(self.pile([self.t("e  →  1", 32, BLEU_CALCUL),
                                  self.t("ln agit", 26, BLEU_CALCUL)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("Quatrième segment")
        self.play(Create(R.seg[3]), run_time=0.6)
        self.au_mot("Cinquième segment")
        # ⚠️ Le cinquième retrace le bas du premier : sans la pointe et le flash, on
        # ne verrait RIEN se passer (un segment par-dessus un segment identique est
        # invisible). C'est `m_rebond` qui lui donne sa pointe.
        self.play(Create(R.seg[4]), run_time=0.7)
        self.au_mot("revenu exactement sur mon 1 de départ")
        # ⚠️ `insister` JOUE son animation et ne la RENVOIE pas : passé à `play` il y
        # entre comme `None`, et Manim lève « Unexpected argument None passed to
        # Scene.play() ». Vu au dry run, écran 4. Les deux gestes se jouent donc l'un
        # après l'autre.
        self.play(Flash(R.arrivee, color=JAUNE_TITRE, flash_radius=0.45))
        self.insister(R.depart, k=1.8, run_time=0.3)
        # ⛔⛔ VU PAR `BORDS=1` : LA COLONNE ÉTAIT PLEINE, ET LES DEUX DERNIERS BLOCS
        # TOMBAIENT À y ∈ [−3,8 ; −2,6] — sous la marge basse et dans la zone de Ti
        # Margo. Cet écran veut dire six choses : les trois étapes du parcours, les
        # trois identités, puis les propriétés. Elles ne tiennent pas ensemble dans une
        # colonne de 5,5 unités de haut.
        # ⭐ La correction n'est pas de rapetisser les textes — à 22 px on ne les lit
        # plus sur un téléphone — c'est d'EFFACER le parcours une fois qu'il a servi.
        # Le dessin, lui, reste à l'écran : c'est lui la preuve.
        self.play(FadeOut(b1), FadeOut(b2), FadeOut(b3), run_time=0.4)

        # ⭐ L'ÉGALITÉ NE S'ÉCRIT QU'ICI, APRÈS LE PARCOURS.
        self.au_fin("le logarithme de e vaut 1")
        e1 = self.col(self.lettres(self.t("ln(e) = 1", 38, VERT_OK)), 2.5)
        self.play(FadeIn(e1, scale=1.2))
        self.au_fin("égale x, pour tout réel x")
        e2 = self.sous(self.lettres(self.t("ln(eˣ) = x", 44, VERT_OK)), e1, buff=0.32)
        self.play(FadeIn(e2, scale=1.2))
        self.au_fin("pour tout x strictement positif")
        e3 = self.sous(self.lettres(self.t("e^(ln x) = x", 36, VERT_OK)), e2, buff=0.28)
        self.play(FadeIn(e3))
        self.au_mot("Retiens aussi")
        e4 = self.sous(self.pile([self.t("défini sur ]0 ; +∞[", 26),
                                  self.t("ln 1 = 0,  ln e = 1", 26),
                                  self.t("strictement croissant", 26)], 0), e3, buff=0.40)
        self.lettres(e4)
        self.play(FadeIn(e4))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE PORTE LES DONNÉES, JAMAIS LE VERDICT. Ici le miroir est posé
        # avec ses deux courbes, et RIEN d'autre : pas de rebond, pas de valeur sur un
        # axe. ⭐ Et de toute façon ln(e⁵) ne se lit pas sur cette figure — e⁵ ≈ 148,
        # très loin du cadre. L'élève doit REFAIRE le chemin dans sa tête, et c'est
        # exactement la compétence visée.
        M = self.miroir(centre=(-4.3, 0.0), cote=3.9)
        self.add(M.ax, M.etiq, M.bis, M.exp, M.ln)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "C")
        return cartes, pause, rebours, M

    def reponse_1(self, cartes, pause, rebours, M):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔⛔ VU À LA PLANCHE : LE REPÈRE DE LA QUESTION ÉTAIT ENCORE À L'ÉCRAN.
        # Un écran de réponse ne fait pas de `clear()` — il hérite de tout ce que
        # l'écran de question a posé. Les trois blocs de cette réponse s'écrivaient
        # donc PAR-DESSUS les axes et les deux courbes, et la ligne rouge
        # « e⁵ ≈ 148 et 5e ≈ 13,6 » était barrée par l'axe horizontal : illisible.
        # ⭐ Ici la figure n'a plus rien à dire — ln(e⁵) ne se lit sur aucune courbe,
        # e⁵ ≈ 148 est trente-cinq fois hors du cadre. On l'efface.
        # ⚠️ `FadeOut(M)` NE SUFFIT PAS : `miroir()` rend un VGroup(ax, etiq) dont la
        # bissectrice et les deux courbes sont des ATTRIBUTS, pas des enfants. Le
        # premier jet a donc effacé les axes et laissé les courbes — vu à la planche.
        self.play(*self.m_effacer(M), run_time=0.3)
        # ⛔ PAS DE FIGURE ICI, ET C'EST MESURÉ : le rebond sur x₀ = 5 monterait à
        # e⁵ ≈ 148,4, soit trente-cinq fois la hauteur du cadre. `m_rebond` LÈVE une
        # erreur dans ce cas, et c'est exactement ce qu'il doit faire — un circuit
        # tronqué ne se refermerait pas, et c'est tout ce qu'il a à montrer. La chaîne
        # s'écrit donc en symboles.
        self.au_mot("repris cinq crans plus loin")
        ch = self.gauche(self.lettres(self.t("5  →  e⁵  →  5", 52, VERT_OK)), 1.3, xmax=5.6)
        self.play(FadeIn(ch, scale=1.2))
        self.au_mot("le logarithme rend le 5")
        g = self.gauche(self.pile([self.t("exp met le 5 en exposant,", 30),
                                   self.t("ln va le rechercher", 30)], 0.1), 0.1, xmax=6.0)
        self.play(FadeIn(g))
        self.au_mot("gardent toutes les deux un e")
        m = self.gauche(self.pile([self.t("e⁵ ≈ 148   et   5e ≈ 13,6", 30, ROUGE_ERREUR),
                                   self.t("le e était déjà annulé", 30, ROUGE_ERREUR)], 0),
                        -1.5, xmax=6.2)
        self.lettres(m)
        self.play(FadeIn(m))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La réponse d'Inès", 40)
        self.play(Write(titre), run_time=0.5)
        M = self.miroir()
        self.add(M.ax, M.etiq, M.bis, M.ln)
        self.add(self.m_etiq_courbe(M, "ln"))

        self.au_mot("Elle veut 3 millions de vues")
        b1 = self.pile([self.t("eˣ = 3", 36, ORANGE_RETENUE),
                        self.t("donc x = ln 3", 32, BLEU_CALCUL)], 2.3)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("à l'abscisse 3")
        p = self.pointilles(M.ax, 3.0, LN(3.0), color=BLEU_CALCUL)
        self.play(Create(p), run_time=0.6)
        self.play(FadeIn(self.m_pt(M, 3.0, LN(3.0), BLEU_CALCUL), scale=2), run_time=0.4)
        self.play(FadeIn(self.m_valeur_axe(M, "x", 3.0, "3", ORANGE_RETENUE)),
                  run_time=0.3)
        self.au_fin("vaut environ 1,10")
        self.play(FadeIn(self.m_valeur_axe(M, "y", LN(3.0), "1,10", BLEU_CALCUL)),
                  scale=1.3)
        self.au_mot("Un jour, et un peu plus de deux heures")
        b2 = self.sous(self.pile([self.t("ln 3 ≈ 1,10", 34, VERT_OK),
                                  self.t("1 jour et 2 h", 30, VERT_OK)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)
        M = self.miroir()
        self.add(M.ax, M.etiq, M.bis, M.exp, M.ln)

        self.au_fin("logarithme de moins 2 n'existe pas")
        b1 = self.pile([self.t("ln(−2) n'existe pas", 34, ROUGE_ERREUR)], 2.6)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.play(FadeIn(self.croix().move_to(M.ax.c2p(-1.0, 0.0)).scale(1.3)),
                  run_time=0.4)

        # ⭐ LA RAISON EST DANS LE MIROIR, et elle se voit : exp vit tout entière
        # AU-DESSUS de l'axe horizontal, donc son image vit tout entière À DROITE de
        # l'axe vertical.
        self.au_mot("toujours strictement positive")
        haut = self.m_asymptote(M, "horizontale", color=ORANGE_RETENUE, sw=5)
        self.play(Create(haut), run_time=0.6)
        b2 = self.sous(self.pile([self.t("exp est toujours > 0:", 26, ORANGE_RETENUE),
                                  self.t("elle est AU-DESSUS", 26, ORANGE_RETENUE)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.au_mot("entièrement à droite de l'axe vertical")
        droite = self.m_asymptote(M, "verticale", color=BLEU_CALCUL, sw=5)
        self.play(Create(droite), run_time=0.6)
        b3 = self.sous(self.pile([self.t("donc ln est À DROITE :", 26, BLEU_CALCUL),
                                  self.t("jamais à gauche", 26, BLEU_CALCUL)], 0), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_mot("réciproque ne veut pas dire inverse")
        b4 = self.sous(self.pile([self.t("ln 2 ≈ 0,69", 30, VERT_OK),
                                  self.t("1/2 = 0,5", 30, ROUGE_ERREUR),
                                  self.t("réciproque ≠ inverse", 28, JAUNE_TITRE)], 0),
                       b3, buff=0.28)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ L'ÉCRAN NE MONTRE QUE LA COURBE DE exp, ET C'EST UN ARBITRAGE PESÉ.
        # Tracer celle de ln aurait montré qu'elle PLONGE sous l'axe — ce qui réfute
        # la carte A (« ln est positif ») et, parce qu'elle est strictement
        # croissante, réfute aussi la carte C (« deux »). L'écran aurait donné sa
        # propre réponse, ce que la série TVI a payé une fois.
        # ⚠️ Et la courbe de exp, elle, est visiblement positive : elle rend donc la
        # carte A TENTANTE par faux miroir, sans rien réfuter. Aucune carte n'est
        # réfutable ; une est rendue tentante.
        M = self.miroir(centre=(-4.4, 0.0), cote=3.6)
        self.add(M.ax, M.etiq, M.exp)
        self.play(FadeIn(self.m_etiq_courbe(M, "exp")), run_time=0.3)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "B")
        return cartes, pause, rebours, M

    def reponse_2(self, cartes, pause, rebours, M):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔ LE POINT (e⁻³ ; −3) N'EST PAS TRAÇABLE : −3 est sous le bas du cadre,
        # qui s'arrête à −1,6. On montre donc la MÉTHODE sur un niveau VISIBLE — une
        # horizontale coupe la courbe de ln en un seul point — et on dit le résultat
        # en mots. ⭐ C'est la leçon de la série TVI : écrire la méthode, pas le
        # résultat.
        self.au_mot("y compris les négatives")
        self.play(Create(M.ln), run_time=0.9)
        niv = self.m_frontiere(M, "y", -1.2)
        self.play(Create(niv), run_time=0.6)
        self.play(FadeIn(self.m_pt(M, float(np.exp(-1.2)), -1.2, VERT_OK), scale=2),
                  run_time=0.4)
        g1 = self.gauche(self.pile([self.t("une horizontale, même", 28),
                                    self.t("très basse, coupe ln", 28),
                                    self.t("en UN seul point", 28, VERT_OK)], -2.1),
                         -2.1, xmax=4.4)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("environ 0,05")
        g2 = self.col(self.lettres(self.t("x = e⁻³ ≈ 0,05", 34, VERT_OK)), -1.5)
        self.play(FadeIn(g2, scale=1.2))
        self.au_mot("c'est l'exponentielle qui est positive")
        g3 = self.sous(self.pile([self.t("A : le miroir, pris", 26, ROUGE_ERREUR),
                                  self.t("à l'envers", 26, ROUGE_ERREUR)], 0), g2,
                       buff=0.26)
        self.play(FadeIn(g3))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ Une ligne, un repère : sans cela les quatre lignes paraissent d'un coup,
        # et leurs symboles sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("ln est la fonction réciproque de exp.",
                   "la fonction réciproque de l'exponentielle"),
                  ("Pour tout réel x :  ln(eˣ) = x.",
                   "logarithme de e puissance x égale x"),
                  ("Pour tout x > 0 :  e^(ln x) = x.",
                   "e puissance logarithme de x égale x"),
                  ("Défini sur ]0 ; +∞[, à valeurs dans ℝ.",
                   "à valeurs dans l'ensemble des réels"),
                  ("ln 1 = 0,  ln e = 1,  strictement croissant.",
                   "la fonction est strictement croissante")]
        bloc = VGroup(*[self.t(s, 32, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, 0.6))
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
        self.au_mot("le miroir l'une de l'autre")
        s = self.t("deux équations, miroir l'une de l'autre", 32, GREY_A)
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_mot("Résous e puissance x égale 7")
        q1 = self.lettres(self.t("eˣ = 7", 54, ORANGE_RETENUE))
        self.play(FadeIn(q1.move_to(P(-2.6, 0.5))))
        self.au_mot("Puis résous logarithme de x égale 2")
        q2 = self.lettres(self.t("ln x = 2", 54, BLEU_CALCUL))
        self.play(FadeIn(q2.move_to(P(2.4, 0.5))))
        self.au_mot("la valeur exacte, puis une valeur approchée")
        ind = self.t("exacte, puis approchée", 32, VERT_OK)
        self.play(FadeIn(ind.move_to(P(-0.2, -0.9))))
        reb = CompteARebours(5, r=0.34, fs=32).next_to(ind, DOWN, buff=0.55)
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)
        # ⚠️ LE MIROIR EST DÉZOOMÉ ICI, ET C'EST NÉCESSAIRE : ln 7 se lit à l'abscisse
        # 7, et e² ≈ 7,39 aussi — tous deux hors de la fenêtre standard [−1,6 ; 4,2].
        # ⭐ La fenêtre reste CARRÉE, donc le miroir reste un miroir, et `miroir()`
        # le vérifie : il lève une erreur si l'échelle des deux axes diffère.
        M = self.miroir(vmin=-2.2, vmax=8.0)
        self.add(M.ax, M.etiq, M.bis, M.exp, M.ln)
        self.add(self.m_etiq_courbe(M, "ln"))

        self.au_fin("soit environ 1,95")
        self.play(Create(self.pointilles(M.ax, 7.0, LN(7.0), color=BLEU_CALCUL)),
                  run_time=0.5)
        self.play(FadeIn(self.m_pt(M, 7.0, LN(7.0), BLEU_CALCUL), scale=2), run_time=0.4)
        b1 = self.pile([self.t("eˣ = 7", 32, ORANGE_RETENUE),
                        self.t("x = ln 7 ≈ 1,95", 32, VERT_OK)], 2.3)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("soit environ 7,39")
        self.play(Create(self.pointilles(M.ax, float(np.exp(2)), 2.0, color=BLEU_CALCUL)),
                  run_time=0.5)
        self.play(FadeIn(self.m_pt(M, float(np.exp(2)), 2.0, VERT_OK), scale=2),
                  run_time=0.4)
        b2 = self.sous(self.pile([self.t("ln x = 2", 32, BLEU_CALCUL),
                                  self.t("x = e² ≈ 7,39", 32, VERT_OK)], 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("le même aller-retour, pris par ses deux bouts")
        b3 = self.sous(self.pile([self.t("le même aller-retour,", 28, JAUNE_TITRE),
                                  self.t("pris par ses deux bouts", 28, JAUNE_TITRE)], 0),
                       b2, buff=0.30)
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
            "ln est la réciproque de exp : sa courbe est celle de exp, retournée",
            "L'aller-retour se referme sur son départ : ln(eˣ) = x",
            "Et dans l'autre sens : e^(ln x) = x, pour x > 0",
            "ln n'accepte que x > 0, mais il rend TOUS les réels",
            "Et réciproque n'est pas inverse",
        ])
        self.page_abonnement()
