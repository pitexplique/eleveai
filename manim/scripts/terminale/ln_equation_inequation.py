# ln_equation_inequation.py
# EleveAI — Maths Tle spé — paysage « Résoudre une équation ou inéquation avec
# logarithme » (16:9), ceinture VERTE. Micro : ln_equation_inequation.
# Épisode 4 sur 6. Centre : argent-budget (15-18).
#
# Clé de voix → écran :
#   · 00-garde      : l'inconnue en exposant ;
#   · 01-situation  : le livret de Mathis, et la barre des 1 000 € ;
#   · 02-idee       : une verticale coupe exp en UN point → basculée, une horizontale
#                     coupe ln en UN point ; puis la frontière et la DEMI-DROITE ;
#   · 03-theoreme   : le domaine d'abord, l'ordre conservé, les deux passages ;
#   · 04/04b        : question-pause n° 1 (ln x = 3 → réponse A) ;
#   · 05-appliquer  : 1,04ⁿ ≥ 2 → 17,67 → 18 ans, ET LA VÉRIFICATION ;
#   · 06-piege      : le domaine jette une solution ; diviser par un ln négatif ;
#   · 07/07b        : question-pause n° 2 (ln x ≤ 0 → réponse B) ;
#   · 08-rediger    : quatre temps, et le quatrième porte les points ;
#   · 09/09b        : le défi — e^(2x) − 5eˣ + 4 = 0, changement d'inconnue ;
#   · 10-finale / 11-abonne.
#
# ⛔⛔ LES TROIS LEÇONS DES ÉPISODES PRÉCÉDENTS, APPLIQUÉES DÈS L'ÉCRITURE :
#   · E2 § 12.1 — dans un écran de réponse, la colonne de droite appartient aux
#     CARTES : tout commentaire va à gauche, et le rappel de la question s'efface ;
#   · E3 § 13.2 — la place d'un repère dépend de la LARGEUR DE SES ÉTIQUETTES :
#     `01` gradue en euros (500, 1 000), donc son centre est décalé à droite ;
#   · E3 § 13.1 — une figure peut être exacte et ne rien montrer : chaque trait de
#     cet épisode a été dimensionné pour être VU, pas seulement pour être juste.
#
# ⚠️ Bonne réponse : 04 → A, 07 → B (tirage graine 2911).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
#
# Rendu : bash manim/poste2/planches-logarithme.sh e4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans import CompteARebours, EcransLn, P, XL
from charte import *

Q04 = (["ln x = 3 a pour solution :"],
       [("x = e³",), ("x = 3e",), ("x = ln 3",)],
       {"fs_enonce": 32}, "A")

Q07 = (["L'inéquation ln x ≤ 0", "a pour solutions :"],
       [("tous les x ≤ 1",), ("0 < x ≤ 1",), ("aucun x",)],
       {"fs_enonce": 30}, "B")

E = float(np.e)
LN = lambda x: float(np.log(x))


class LnEquationInequation(EcransLn):
    nom_voix = "terminale-ln-equation-inequation"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_equation_inequation_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Équations et inéquations avec ln", 44, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_mot("l'inconnue est en exposant")
        h = self.lettres(self.t("1,04ⁿ ≥ 2", 60, ORANGE_RETENUE))
        self.play(FadeIn(h.move_to(P(-0.6, 1.0))))
        fl = Arrow(P(-0.6, 0.35), P(-0.6, -0.35), color=GREY_A, stroke_width=5,
                   buff=0, max_tip_length_to_length_ratio=0.3)
        self.play(GrowArrow(self.sans_audit(fl)), run_time=0.4)
        self.au_mot("Le logarithme, si")
        b = self.t("le logarithme va la chercher là-haut", 38, BLEU_CALCUL, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -1.1)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le livret de Mathis", 40)
        self.play(Write(titre), run_time=0.5)

        # ⛔ CENTRE DÉCALÉ À DROITE (leçon de E3) : les graduations verticales sont des
        # euros à quatre chiffres, posées À GAUCHE de l'axe. Avec le centre habituel,
        # « 1000 » partirait au-delà de la marge, et un SVG coupe sans un mot.
        ax, etiq = self.plan_axes((0, 25, 5), (400, 1300, 100), centre=(-3.1, 0.0),
                                  w=4.8, h=4.0, grad_x=(10, 20),
                                  grad_y=((500, "500 €"), (1000, "1000 €")))
        c = self.courbe(ax, lambda n: 500 * (1.04 ** n), 0, 24, color=BLEU_CALCUL)
        self.play(Create(ax), FadeIn(etiq), run_time=0.6)
        # ⭐⭐ L'ORDRE DES DEUX BLOCS EST CELUI DE LA VOIX, et il a dû être INVERSé :
        # la voix dit « au bout de 1 an il a 520 euros » (pos 98) AVANT « 500 fois 1,04
        # puissance n » (pos 192). La courbe était tracée d'abord, donc le tableau de
        # valeurs arrivait 11,47 s après que la voix l'avait dit -- un RETARD mesuré au
        # dry run, et un recul de 94 caractères vu par reperes-logarithme.py.
        self.au_fin("520 euros")
        b1 = self.pile([self.t("1 an :  520 €", 30),
                        self.t("2 ans : 540,80 €", 30)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("500 fois 1,04 puissance n")
        self.play(Create(c), run_time=1.0)
        # ⛔ VU À LA PLANCHE : posée en (19 ; ·), cette étiquette tombait sur le « ? »
        # du point de croisement et se lisait « 500 × 1,04? ». Elle descend donc le
        # long de la courbe, là où rien d'autre ne se pose.
        lab = self.sans_audit(self.t("500 × 1,04ⁿ", 26, BLEU_CALCUL))
        self.play(FadeIn(lab.next_to(ax.c2p(13, 500 * 1.04 ** 13), DOWN + RIGHT, buff=0.18)))

        self.au_mot("aura-t-il doublé")
        b2 = self.sous(self.t("quand aura-t-il DOUBLÉ ?", 30, JAUNE_TITRE), b1,
                       buff=0.30)
        self.play(FadeIn(b2))
        self.au_mot("Je trace la barre des 1 000 euros")
        barre = DashedLine(ax.c2p(0, 1000), ax.c2p(24, 1000), color=JAUNE_TITRE,
                           stroke_width=4)
        self.play(Create(self.sans_audit(barre)), run_time=0.7)
        self.au_mot("Quand la courbe la croise-t-elle")
        croix = Dot(ax.c2p(17.67, 1000), color=VERT_OK, radius=0.10)
        self.play(FadeIn(self.sans_audit(croix), scale=2), run_time=0.4)
        q = self.sans_audit(self.t("?", 44, VERT_OK))
        self.play(FadeIn(q.next_to(croix, UP + RIGHT, buff=0.22)))

        self.au_mot("L'inconnue est en exposant")
        b3 = self.sous(self.t("l'inconnue est EN EXPOSANT", 28, ORANGE_RETENUE), b2,
                       buff=0.34)
        self.play(FadeIn(b3))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Une horizontale, un seul point", 36)
        self.play(Write(titre), run_time=0.5)

        M = self.miroir()
        self.add(M.ax, M.etiq, M.bis, M.exp, M.ln)
        self.add(self.m_etiq_courbe(M, "exp"), self.m_etiq_courbe(M, "ln"))

        # ⭐ Une verticale coupe exp en UN point ; basculée, elle devient une
        # horizontale qui coupe ln en UN point. C'est le même fait, retourné.
        self.au_mot("Une droite verticale coupe la courbe de l'exponentielle")
        v = self.m_frontiere(M, "x", 1.0, color=GREY_A)
        self.play(Create(v), run_time=0.6)
        self.play(FadeIn(self.m_pt(M, 1.0, E, ORANGE_RETENUE), scale=2), run_time=0.4)
        b1 = self.pile([self.t("une verticale coupe exp", 26, ORANGE_RETENUE),
                        self.t("en UN point", 30, ORANGE_RETENUE)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_mot("elle devient une horizontale")
        copie = v.copy()
        self.add(copie)
        self.play(Transform(copie, self.m_reflechir(M, copie).set_color(BLEU_CALCUL)),
                  run_time=1.3)
        self.play(FadeIn(self.m_pt(M, E, 1.0, BLEU_CALCUL), scale=2), run_time=0.4)
        b2 = self.sous(self.pile([self.t("une horizontale coupe ln", 26, BLEU_CALCUL),
                                  self.t("en UN point, lui aussi", 28, BLEU_CALCUL)],
                                 0), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.au_fin("e puissance a")
        e1 = self.sous(self.lettres(self.t("ln x = a  ⟺  x = e^a", 32, VERT_OK)), b2,
                       buff=0.30)
        self.play(FadeIn(e1, scale=1.15))

        # ⭐ Puis la frontière, et la DEMI-DROITE — pas un arc, pas un morceau.
        self.au_mot("elle devient une frontière")
        self.play(FadeOut(copie), run_time=0.25)
        fr = self.m_frontiere(M, "y", 1.0)
        self.play(Create(fr), run_time=0.6)
        self.au_mot("la demi-droite qui part de e")
        dd = self.m_demi_droite(M, E, sens=+1)
        self.play(Create(dd), run_time=0.8)
        self.play(FadeIn(self.m_valeur_axe(M, "x", E, "e", VERT_OK)), run_time=0.3)
        e2 = self.sous(self.lettres(self.t("ln x ≥ 1  ⟺  x ≥ e", 32, VERT_OK)), e1,
                       buff=0.28)
        self.play(FadeIn(e2))
        self.au_mot("il ne redescend jamais")
        fin = self.sous(self.t("une DEMI-DROITE,", 26, JAUNE_TITRE), e2, buff=0.24)
        fin2 = self.sous(self.t("pas un morceau au milieu", 24, JAUNE_TITRE), fin)
        self.play(FadeIn(fin), FadeIn(fin2))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Faire descendre l'inconnue", 38)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("on écrit le domaine")
        d = self.lettres(self.t("D'ABORD LE DOMAINE :  ln exige  x > 0", 36,
                                ROUGE_ERREUR, larg=11.2))
        cadre = SurroundingRectangle(d, color=ROUGE_ERREUR, buff=0.20, stroke_width=3)
        self.play(FadeIn(d.move_to(P(-0.4, 2.1))), Create(cadre.move_to(d)),
                  run_time=0.7)

        lignes = [("ln a = ln b  ⟺  a = b", "si et seulement si a égale b"),
                  ("ln a < ln b  ⟺  a < b", "si et seulement si a est plus petit que b"),
                  ("ln x = a  ⟺  x = e^a", "x égale e puissance a"),
                  ("eˣ = a  ⟺  x = ln a", "x égale logarithme de a")]
        bloc = VGroup(*[self.t(s, 36) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, 0.1))
        self.lettres(bloc)
        # ⭐⭐ LA REMARQUE SUR L'ORDRE SE POSE ENTRE LA 2e ET LA 3e LIGNE, PARCE QUE
        # C'EST LÀ QUE LA VOIX LA DIT (pos 354), avant « Enfin, les deux passages ».
        # ⛔⛔ Elle était après les QUATRE lignes : le dernier `au_fin` de la boucle
        # tombe pos ~530, donc la remarque reculait de ~175 caractères et s'affichait
        # 13,63 s après avoir été dite. C'est le plus gros RETARD de la série.
        # ⚠⚠ ET reperes-logarithme.py NE POUVAIT PAS LE VOIR : les quatre `au_fin` de la
        # boucle passent par la variable `mot`, donc ils sont dans ses 29 « non
        # littéraux ». C'est le compte de RETARD du dry run qui l'a dit, et lui seul.
        for l, (_, mot) in zip(bloc[:2], lignes[:2]):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        self.au_mot("parce qu'il est strictement croissant")
        r = self.t("ln garde l'ORDRE : il est strictement croissant", 30, VERT_OK,
                   larg=11.2)
        self.play(FadeIn(r.move_to(P(-0.4, -2.2))))

        for l, (_, mot) in zip(bloc[2:], lignes[2:]):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ AUCUNE HORIZONTALE TRACÉE, ET C'EST PESÉ. La poser à la hauteur 3
        # montrerait que la solution est TRÈS loin à droite (e³ ≈ 20), ce qui
        # éliminerait la carte C (ln 3 ≈ 1,10, bien visible dans le cadre) sans que
        # l'élève ait rien à savoir. L'écran porte la courbe, et rien d'autre.
        M = self.miroir(centre=(-4.4, 0.2), cote=3.3)
        self.add(M.ax, M.etiq, M.ln)
        self.play(FadeIn(self.m_etiq_courbe(M, "ln")), run_time=0.3)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "A")
        return cartes, pause, rebours, M

    def reponse_1(self, cartes, pause, rebours, M):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔ § 12.1 : commentaire à GAUCHE, la colonne est aux cartes.
        self.play(*self.m_effacer(M), run_time=0.3)
        # ⭐ La voix dit « On repasse par l'exponentielle » (pos 11) AVANT « environ
        # 20,1 » (pos 78) : le commentaire se pose donc d'abord. Il était second, et
        # arrivait 5,49 s après avoir été dit (RETARD mesuré au dry run, recul de
        # 67 caractères vu par reperes-logarithme.py).
        # ⚠ Les deux blocs sont posés à des hauteurs ABSOLUES (1,3 et 0,4), pas l'un
        # sous l'autre : les échanger ne déplace rien à l'écran.
        self.au_mot("On repasse par l'exponentielle")
        g = self.gauche(self.lettres(self.t("on repasse par l'exponentielle", 30)),
                        0.4, xmax=6.2)
        self.play(FadeIn(g))
        self.au_fin("environ 20,1")
        e = self.gauche(self.lettres(self.t("ln x = 3  ⟹  x = e³ ≈ 20,1", 40, VERT_OK)),
                        1.3, xmax=6.2)
        self.play(FadeIn(e, scale=1.15))
        self.au_fin("et donne 8,15")
        m1 = self.gauche(self.lettres(
            self.t("B : le 3 reste à côté du e — 8,15", 28, ROUGE_ERREUR)),
            -1.5, xmax=6.3)
        self.play(FadeIn(m1))
        self.au_mot("dans le mauvais sens")
        m2 = self.gauche(self.lettres(
            self.t("C : le miroir pris à l'envers — 1,10", 28, ROUGE_ERREUR)),
            -2.3, xmax=6.3)
        self.play(FadeIn(m2))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les dix-huit années, vérifiées", 38)
        self.play(Write(titre), run_time=0.5)

        lignes = [("1,04ⁿ ≥ 2", "On veut 1,04 puissance n plus grand ou égal à 2",
                   WHITE),
                  ("n × ln 1,04 ≥ ln 2", "est plus grand ou égal à logarithme de 2",
                   WHITE),
                  ("ln 1,04 > 0 : on divise sans changer le sens",
                   "je divise sans changer le sens", GREY_A),
                  ("n ≥ ln 2 / ln 1,04 ≈ 17,67", "environ 17,67", VERT_OK)]
        bloc = VGroup(*[self.t(s, 34, c, larg=11.2) for s, _, c in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, 1.4))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        self.au_mot("on arrondit vers le haut")
        r = self.lettres(self.t("une année est ENTIÈRE  ⟹  n ≥ 18", 38, JAUNE_TITRE,
                                larg=11.2))
        self.play(FadeIn(r.move_to(P(-0.4, -0.7)), scale=1.1))

        # ⭐ LA VÉRIFICATION EST À L'ÉCRAN, pas seulement dans la voix : un arrondi
        # se vérifie, et c'est le geste que l'épisode veut installer.
        self.au_mot("parce qu'un arrondi se vérifie")
        sep = Line(P(-6.2, -1.25), P(6.2, -1.25), color=GREY_B, stroke_width=2)
        self.play(Create(self.sans_audit(sep)), run_time=0.3)
        v = [("1,04¹⁷ ≈ 1,948  <  2", "c'est moins que 2", ROUGE_ERREUR),
             ("1,04¹⁸ ≈ 2,026  ≥  2", "c'est bien au moins 2", VERT_OK)]
        bloc2 = VGroup(*[self.t(s, 36, c) for s, _, c in v])
        bloc2.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, -2.1))
        self.lettres(bloc2)
        for l, (_, mot, _c) in zip(bloc2, v):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("le premier jette une solution")
        p1 = [("ln x + ln(x − 3) = ln 10", "égale logarithme de 10", WHITE),
              ("domaine :  x > 3", "il faut x plus grand que 3", JAUNE_TITRE),
              ("x² − 3x − 10 = 0  ⟹  x = 5  ou  x = −2",
               "x égale 5 ou x égale moins 2", WHITE),
              ("−2 est à jeter : ln(−2) n'existe pas",
               "parce que logarithme de moins 2 n'existe pas", ROUGE_ERREUR),
              ("vérification : ln 5 + ln 2 = ln 10",
               "logarithme de 5 plus logarithme de 2 égale logarithme de 10", VERT_OK)]
        bloc = VGroup(*[self.t(s, 32, c, larg=11.2) for s, _, c in p1])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.22).move_to(P(-0.4, 1.45))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, p1):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.32)

        self.au_mot("diviser par un logarithme négatif renverse l'inégalité")
        sep = Line(P(-6.2, -0.35), P(6.2, -0.35), color=GREY_B, stroke_width=2)
        self.play(Create(self.sans_audit(sep)), run_time=0.3)
        p2 = [("0,8ⁿ ≤ 0,5   ⟹   n × ln 0,8 ≤ ln 0,5",
               "plus petit ou égal à logarithme de 0,5", WHITE),
              ("ln 0,8 ≈ −0,22  :  NÉGATIF", "il est négatif", ROUGE_ERREUR),
              ("le sens s'inverse :  n ≥ 3,11  ⟹  n ≥ 4",
               "donc à 4", JAUNE_TITRE),
              ("0,8³ = 0,512   et   0,8⁴ ≈ 0,41",
               "et 0,8 puissance 4 environ 0,41", VERT_OK)]
        bloc2 = VGroup(*[self.t(s, 32, c, larg=11.2) for s, _, c in p2])
        bloc2.arrange(DOWN, aligned_edge=LEFT, buff=0.22).move_to(P(-0.4, -1.75))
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
        # ⭐⭐ L'ÉCRAN MONTRE exp, PAS ln — même arbitrage qu'à E1 `07`, et pour la
        # même raison. Tracer la courbe de ln montrerait qu'elle passe sous l'axe
        # entre 0 et 1 : la carte C (« aucun x ») tomberait, et l'intervalle se
        # lirait sur la figure. ⚠️ exp, elle, est visiblement positive partout : elle
        # rend la carte C tentante par faux miroir, et ne réfute rien.
        M = self.miroir(centre=(-4.4, 0.2), cote=3.3)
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
        # ⭐ Maintenant seulement, la courbe de ln paraît — et on VOIT le morceau
        # négatif entre 0 et 1, puis le domaine qui coupe à gauche de 0.
        self.au_mot("logarithme de 1 vaut 0")
        self.play(Create(M.ln), run_time=0.8)
        self.play(FadeIn(self.m_pt_nomme(M, 1, 0, "(1 ; 0)", VERT_OK,
                                         fuite=DOWN + RIGHT), scale=1.2))
        self.au_mot("x doit être dans le domaine")
        sol = self.m_demi_droite(M, 1.0, sens=-1)
        self.play(Create(sol), run_time=0.7)
        self.au_mot("de 0 exclu à 1 inclus")
        e = self.gauche(self.lettres(self.t("solutions :  0 < x ≤ 1", 36, VERT_OK)),
                        -1.6, xmax=6.2)
        self.play(FadeIn(e, scale=1.15))
        self.au_mot("La réponse A oublie le domaine")
        m1 = self.gauche(self.lettres(
            self.t("A : oublie le domaine — la faute de l'épisode", 28, ROUGE_ERREUR)),
            -2.3, xmax=6.3)
        self.play(FadeIn(m1))
        self.au_mot("le logarithme est négatif entre 0 et 1")
        m2 = self.gauche(self.lettres(
            self.t("C : ln est NÉGATIF entre 0 et 1", 28, ROUGE_ERREUR)),
            -2.95, xmax=6.3)
        self.play(FadeIn(m2))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        temps = [("1.  le domaine", "le domaine", WHITE),
                 ("2.  la transformation, en nommant la propriété",
                  "en nommant la propriété utilisée", WHITE),
                 ("3.  la résolution", "la résolution", WHITE),
                 ("4.  le retour au domaine", "le retour au domaine", JAUNE_TITRE)]
        bloc = VGroup(*[self.t(s, 38, c, larg=11.2) for s, _, c in temps])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.4, 0.7))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, temps):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.4)
        self.au_mot("C'est le quatrième qui porte les points")
        r = self.t("le quatrième porte les points — et c'est celui qu'on saute",
                   30, VERT_OK, larg=11.4)
        self.play(FadeIn(r.move_to(P(-0.4, -1.8))))
        self.attendre_voix(marge=0.5)

    # ── 09 · le défi ────────────────────────────────────────────────────────

    def le_defi(self):
        self.clear()
        self.dire("09-defi")
        self.add_mascotte(scale=0.6)
        titre = self.t("À toi de jouer !", 46, JAUNE_TITRE).to_edge(UP, buff=0.5)
        self.play(Write(titre), run_time=0.5)
        self.au_mot("Résous e puissance 2 x")
        q = self.lettres(self.t("e²ˣ − 5eˣ + 4 = 0", 60, BLEU_CALCUL))
        self.play(FadeIn(q.move_to(P(-0.3, 1.2))))
        self.au_mot("pose X égale e puissance x")
        ind = self.lettres(self.t("indice : pose  X = eˣ", 36, VERT_OK))
        self.play(FadeIn(ind.move_to(P(-0.3, -0.3))))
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
        lignes = [("X = eˣ,  et  X > 0  forcément",
                   "X est forcément strictement positif", JAUNE_TITRE),
                  ("X² − 5X + 4 = 0,  Δ = 9", "de discriminant 9", WHITE),
                  ("X = 1  ou  X = 4,  toutes deux > 0",
                   "toutes deux positives, donc toutes deux conviennent", WHITE),
                  ("x = ln 1 = 0    ou    x = ln 4 ≈ 1,39",
                   "environ 1,39", VERT_OK)]
        bloc = VGroup(*[self.t(s, 36, c, larg=11.2) for s, _, c in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.4, 0.6))
        self.lettres(bloc)
        # ⛔⛔ LE MÊME DÉFAUT QUE `03-theoreme`, DANS LE MÊME FICHIER, ET IL AVAIT
        # SURVÉCU À SA PROPRE CORRECTION. La remarque était posée APRÈS les quatre
        # lignes : son dernier `au_fin` tombe sur « environ 1,39 » (pos 347), alors
        # que la voix dit « c'est cette remarque qui autorisera le retour » dès la
        # pos 95. Le repère reculait donc de 252 caractères et la remarque
        # s'affichait **20,87 s après avoir été dite** — le plus gros RETARD de la
        # série, mesuré au dry run du 30/11.
        # ⭐ Elle se pose donc entre la 1re et la 2e ligne, là où la voix la dit :
        # juste après « X est forcément strictement positif » (pos 57), qu'elle
        # commente. ⚠️ Rien ne bouge à l'écran : `bloc` est centré en y = 0,6 et la
        # remarque en y = −1,9, deux hauteurs ABSOLUES — l'ordre d'apparition change,
        # pas la mise en page.
        for l, (_, mot, _c) in zip(bloc[:1], lignes[:1]):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.4)
        self.au_mot("c'est cette remarque qui autorisera le retour")
        r = self.t("c'est X > 0 qui autorise le retour par ln", 30, JAUNE_TITRE,
                   larg=11.4)
        self.play(FadeIn(r.move_to(P(-0.4, -1.9))))
        for l, (_, mot, _c) in zip(bloc[1:], lignes[1:]):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.4)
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
            "ln fait descendre l'inconnue de l'exposant",
            "Il est strictement croissant : il garde l'ordre d'une inégalité",
            "ln x = a a TOUJOURS exactement une solution : x = e^a",
            "Le domaine s'écrit avant — et il jette parfois une solution",
            "⛔ Diviser par un logarithme NÉGATIF renverse l'inégalité",
        ])
        self.page_abonnement()
