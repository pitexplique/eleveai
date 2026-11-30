# ln_deriver.py
# EleveAI — Maths Tle spé — paysage « Dériver une expression contenant un logarithme »
# (16:9), ceinture VERTE. Micro : ln_deriver (notion fonction_logarithme).
# Épisode 3 sur 6. Centre : jeux-video (15-18).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et le ralentissement ;
#   · 01-situation  : le score de Maëlys, deux marches de MÊME largeur ;
#   · 02-idee       : LA PENTE RETOURNÉE — le triangle bascule, ses côtés échangent ;
#   · 03-theoreme   : (ln x)′ = 1/x, (ln u)′ = u′/u, et la croissance DÉMONTRÉE ;
#   · 04/04b        : question-pause n° 1 (ln(x²+1) → réponse C) ;
#   · 05-appliquer  : s′(x) = 200/x — 40 points, puis 2 ;
#   · 06-piege      : u′/u et pas 1/u ; et le domaine AVANT la dérivée ;
#   · 07/07b        : question-pause n° 2 (ln x − x → réponse A) ;
#   · 08-rediger    : quatre gestes, sur ln(3x + 1) ;
#   · 09/09b        : le défi — x ln x, sa dérivée et son signe ;
#   · 10-finale / 11-abonne.
#
# ⭐⭐ LE CŒUR DE L'ÉPISODE, ET LA TROUVAILLE DE LA SÉRIE : le 1/x n'est PAS une
# formule de plus. Une symétrie d'axe y = x échange les deux coordonnées, donc elle
# échange Δx et Δy, donc elle RENVERSE toute pente. Le triangle de pente posé en
# (1 ; e) vaut e ≈ 2,72 ; basculé, il arrive en (e ; 1) et vaut 1/e ≈ 0,37.
# ⛔ La formule ne s'écrit qu'à `03`, après que le triangle a basculé à l'écran.
#
# ⛔⛔ LA RÈGLE PAYÉE PAR E2, APPLIQUÉE ICI DÈS L'ÉCRITURE (voir § 12.1 de la note) :
# dans un écran de réponse, la colonne de droite appartient aux CARTES. Tout
# commentaire va à GAUCHE, et le rappel posé par l'écran de question s'efface — il est
# donc renvoyé par `question_1` / `question_2` exprès pour ça.
#
# ⚠️ Bonne réponse : 04 → C, 07 → A (tirage graine 2911).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ ».
#
# Rendu : bash manim/poste2/planches-logarithme.sh e3

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans import CompteARebours, EcransLn, P, XL
from charte import *

Q04 = (["La dérivée de", "f(x) = ln(x² + 1) est :"],
       [("1/(x² + 1)",), ("2x ln(x² + 1)",), ("2x/(x² + 1)",)],
       {"fs_enonce": 30}, "C")

# ⚠️ fs_enonce = 28 et pas 30 : a 30, « Sur ]0 ; +∞[, f ′(x) = » arrivait au ras du
# bord droit de la colonne. BORD=1 ne criait pas (on etait dans la marge), mais a
# l'image ca se lit comme un texte coupe.
Q07 = (["f(x) = ln x − x.", "Sur ]0 ; +∞[, f ′(x) ="],
       [("1/x − 1",), ("1/(x − 1)",), ("1 − 1/x",)],
       {"fs_enonce": 28}, "A")

E = float(np.e)
LN = lambda x: float(np.log(x))


class LnDeriver(EcransLn):
    nom_voix = "terminale-ln-deriver"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_deriver_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Dériver un logarithme", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_mot("chaque partie fait grimper le score")
        h = self.t("au début, chaque partie compte", 40, ORANGE_RETENUE)
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_fin("il ne bouge presque plus")
        b = self.t("à la centième, presque plus", 44, BLEU_CALCUL)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.au_mot("Pourquoi")
        q = self.t("pourquoi ?", 40, VERT_OK)
        self.play(FadeIn(q.move_to(P(-0.6, -1.5))))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le score de Maëlys", 40)
        self.play(Write(titre), run_time=0.5)

        # ⛔⛔ PREMIER JET : LA COURBE DE 0 À 110 PARTIES, AVEC LES DEUX MARCHES
        # DESSINÉES DESSUS. Vu à la planche : les deux marches étaient INVISIBLES.
        # Une partie sur 110, c'est 0,9 % de la largeur du repère — un trait d'un
        # pixel — et le gain de 2 points sur 1 000 en est 0,2 % de la hauteur.
        # ⚠️ Ni BORDS=1 ni SERRE ne disent rien d'un trait trop PETIT : ils ne
        # surveillent que ce qui dépasse et ce qui se touche. Et l'écran entier
        # repose sur ces deux marches — la voix dit « regarde deux marches ».
        # ⭐ La correction n'est pas de grossir le trait, c'est de changer de figure :
        # les deux marches sont dessinées CÔTE À CÔTE, à la MÊME largeur et à la MÊME
        # échelle verticale. Le rapport des hauteurs (44,6 contre 2,0) devient alors
        # le sujet de l'image, et c'est exactement ce que la voix raconte.
        self.au_mot("son score affiché vaut 200 fois le logarithme")
        f = self.lettres(self.t("s(x) = 200 ln x", 40, BLEU_CALCUL))
        self.play(FadeIn(f.move_to(P(-2.6, 2.45))))

        # les deux gains, RECALCULÉS et pas écrits à la main
        g1 = 200 * (LN(5) - LN(4))      # 44,63 points
        g2 = 200 * (LN(100) - LN(99))   # 2,01 points
        UNITE = 2.4 / g1                # l'échelle verticale, COMMUNE aux deux
        BASE, LARG = -1.45, 1.55

        def marche(cx, gain, couleur, bas, haut):
            """Une marche : le plat, puis la montée. Même largeur pour les deux, et
            la hauteur est le gain À L'ÉCHELLE — c'est elle qui porte le message."""
            h = gain * UNITE
            plat = Line(P(cx - LARG / 2, BASE), P(cx + LARG / 2, BASE),
                        color=GREY_A, stroke_width=4)
            montee = Line(P(cx + LARG / 2, BASE), P(cx + LARG / 2, BASE + h),
                          color=couleur, stroke_width=7)
            g = VGroup(plat, montee)
            self.sans_audit(g)
            g.sommet = P(cx + LARG / 2, BASE + h)
            return g

        self.au_fin("le score fait un bond")
        m1 = marche(-4.5, g1, VERT_OK, 4, 5)
        self.play(Create(m1), run_time=0.7)
        e1 = self.lettres(self.t("4ᵉ → 5ᵉ", 28, GREY_A))
        self.play(FadeIn(e1.move_to(P(-4.5, BASE - 0.40))))
        v1 = self.lettres(self.t("+ 45 points", 32, VERT_OK))
        self.play(FadeIn(v1.next_to(m1.sommet, UP, buff=0.18)))

        self.au_fin("il bouge à peine")
        m2 = marche(-1.3, g2, ORANGE_RETENUE, 99, 100)
        self.play(Create(m2), run_time=0.7)
        e2 = self.lettres(self.t("99ᵉ → 100ᵉ", 28, GREY_A))
        self.play(FadeIn(e2.move_to(P(-1.3, BASE - 0.40))))
        v2 = self.lettres(self.t("+ 2 points", 32, ORANGE_RETENUE))
        self.play(FadeIn(v2.next_to(m2.sommet, UP, buff=0.18)))

        self.au_mot("Même pas horizontal")
        lien = DashedLine(P(-4.5, BASE - 0.80), P(-1.3, BASE - 0.80),
                          color=GREY_B, stroke_width=2)
        self.play(Create(self.sans_audit(lien)), run_time=0.4)
        meme = self.t("même largeur : UNE partie", 28, GREY_A)
        self.play(FadeIn(meme.move_to(P(-2.9, BASE - 1.15))))

        b1 = self.pile([self.t("deux hauteurs", 30),
                        self.t("qui n'ont rien", 30),
                        self.t("à voir", 30)], 1.6)
        self.au_mot("deux hauteurs qui n'ont rien à voir")
        self.play(FadeIn(b1))
        self.au_mot("c'est la dérivée")
        fin = self.sous(self.t("c'est la DÉRIVÉE", 34, JAUNE_TITRE), b1, buff=0.34)
        self.play(FadeIn(fin))
        self.au_mot("on va la trouver sans l'apprendre")
        fin2 = self.sous(self.t("et on va la trouver", 26, VERT_OK), fin, buff=0.26)
        fin3 = self.sous(self.t("sans l'apprendre", 26, VERT_OK), fin2)
        self.play(FadeIn(fin2), FadeIn(fin3))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Un triangle de pente, retourné", 36)
        self.play(Write(titre), run_time=0.5)

        M = self.miroir()
        self.add(M.ax, M.etiq, M.bis, M.exp, M.ln)
        self.add(self.m_etiq_courbe(M, "exp"), self.m_etiq_courbe(M, "ln"))

        # ⚠️ dx = 0,40 et pas 0,55 : à 0,55 le sommet du triangle monte à
        # e + 0,55·e ≈ 4,21, soit juste au-dessus du haut du cadre (4,2). Un SVG
        # coupe ce qui dépasse sans un mot, et le triangle serait arrivé étêté.
        T = self.m_triangle_pente(M, 1.0, dx=0.40, quoi="exp")
        self.au_mot("je pose un petit triangle rectangle de pente")
        self.play(Create(T), run_time=0.8)
        self.play(FadeIn(self.m_pt(M, 1.0, E, ORANGE_RETENUE), scale=2), run_time=0.3)
        b1 = self.pile([self.t("sur exp, en (1 ; e)", 28, ORANGE_RETENUE),
                        self.t("montée / avancée", 28),
                        self.t("= e ≈ 2,72", 34, ORANGE_RETENUE)], 2.5)
        self.lettres(b1)
        self.au_fin("environ 2,72")
        self.play(FadeIn(b1))
        self.au_mot("la courbe grimpe raide")
        b2 = self.sous(self.t("ça grimpe RAIDE", 30, ORANGE_RETENUE), b1)
        self.play(FadeIn(b2))

        # ⭐⭐ LA BASCULE. Les deux côtés du triangle échangent leurs rôles, et c'est
        # ça, et rien d'autre, qui fait le 1/x.
        self.au_mot("je fais basculer ce triangle dans le miroir")
        copie = T.copy()
        self.add(copie)
        cible = self.m_reflechir(M, copie).set_color(BLEU_CALCUL)
        self.play(Transform(copie, cible), run_time=1.5)
        self.play(FadeIn(self.m_pt(M, E, 1.0, BLEU_CALCUL), scale=2), run_time=0.3)
        self.au_mot("ses deux côtés ont échangé leurs rôles")
        b3 = self.sous(self.pile([self.t("sur ln, en (e ; 1)", 28, BLEU_CALCUL),
                                  self.t("les côtés ont ÉCHANGÉ", 28, JAUNE_TITRE)], 0),
                       b2, buff=0.30)
        self.lettres(b3)
        self.play(FadeIn(b3))
        self.au_fin("environ 0,37")
        b4 = self.sous(self.t("= 1/e ≈ 0,37", 34, BLEU_CALCUL), b3)
        self.lettres(b4)
        self.play(FadeIn(b4, scale=1.2))

        self.au_mot("elle renverse toute pente")
        fin = self.sous(self.t("une symétrie RENVERSE", 26, VERT_OK), b4, buff=0.28)
        fin2 = self.sous(self.t("toute pente", 26, VERT_OK), fin)
        self.play(FadeIn(fin), FadeIn(fin2))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("D'où vient le 1 sur x", 40)
        self.play(Write(titre), run_time=0.5)

        # ⭐ L'ÉGALITÉ NE S'ÉCRIT QU'ICI, après que le triangle a basculé à l'écran.
        self.au_fin("vaut 1 sur x")
        f1 = self.lettres(self.t("(ln x)′ = 1/x", 54, VERT_OK))
        self.play(FadeIn(f1.move_to(P(-0.4, 1.9)), scale=1.2))
        self.au_mot("sur l'intervalle ouvert de 0 à plus l'infini")
        d1 = self.t("sur ]0 ; +∞[", 30, GREY_A)
        self.play(FadeIn(d1.next_to(f1, DOWN, buff=0.25)))

        self.au_fin("vaut u prime divisé par u")
        f2 = self.lettres(self.t("(ln u)′ = u′ / u", 54, VERT_OK))
        self.play(FadeIn(f2.move_to(P(-0.4, 0.1)), scale=1.2))
        d2 = self.t("pour une fonction composée", 30, GREY_A)
        self.play(FadeIn(d2.next_to(f2, DOWN, buff=0.25)))

        self.au_mot("Une conséquence immédiate")
        lignes = ["pour x > 0,  1/x > 0",
                  "donc (ln x)′ > 0",
                  "donc ln est strictement croissante"]
        bloc = VGroup(*[self.t(s, 30, BLEU_CALCUL) for s in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.22).move_to(P(-0.4, -1.7))
        self.lettres(bloc)
        self.play(FadeIn(bloc, shift=UP * 0.15))
        self.au_mot("est ici démontré")
        self.play(Indicate(bloc[2], color=VERT_OK, scale_factor=1.08), run_time=0.7)
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔ L'écran porte la RÈGLE (u′/u), jamais le calcul : il reste à voir que
        # u = x² + 1 et u′ = 2x, et c'est toute la question.
        M = self.miroir(centre=(-4.4, 0.3), cote=3.2)
        self.add(M.ax, M.etiq, M.ln)
        rappel = self.gauche(self.lettres(self.t("(ln u)′ = u′ / u", 34, GREY_A)),
                             -2.4, xmax=4.2)
        self.play(FadeIn(rappel), run_time=0.3)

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
        return cartes, pause, rebours, M, rappel

    def reponse_1(self, cartes, pause, rebours, M, rappel):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔⛔ § 12.1 : la colonne de droite appartient aux cartes. Tout va à gauche,
        # et le rappel de la question s'efface.
        self.play(*self.m_effacer(M), FadeOut(rappel), run_time=0.3)
        self.au_mot("On repère u")
        lignes = [("u = x² + 1", "c'est x au carré plus 1"),
                  ("u′ = 2x", "Sa dérivée u prime vaut 2 x"),
                  ("u′ / u = 2x / (x² + 1)", "2 x divisé par x au carré plus 1")]
        bloc = VGroup(*[self.t(s, 40, VERT_OK) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34)
        self.lettres(bloc)
        self.play(FadeIn(self.gauche(bloc, 0.9, xmax=6.2)), run_time=0.1)
        for l, (_, mot) in zip(bloc, lignes):
            l.set_opacity(0)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(l.animate.set_opacity(1), run_time=0.35)
        self.au_fin("en 1 ça donne 0,5")
        m1 = self.gauche(self.lettres(
            self.t("A : le u′ oublié — en 1, ça donne 0,5", 28, ROUGE_ERREUR)),
            -2.15, xmax=6.3)
        self.play(FadeIn(m1))
        self.au_fin("en 1 ça donne environ 1,39")
        m2 = self.gauche(self.lettres(
            self.t("B : garde le ln à côté — 1,39", 28, ROUGE_ERREUR)),
            -2.80, xmax=6.3)
        self.play(FadeIn(m2))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les points gagnés à la cinquième partie", 34)
        self.play(Write(titre), run_time=0.5)
        self.au_fin("sa dérivée vaut 200 sur x")
        f = self.lettres(self.t("s(x) = 200 ln x      ⟹      s′(x) = 200 / x", 40,
                                BLEU_CALCUL, larg=11.4))
        self.play(FadeIn(f.move_to(P(-0.4, 1.9))))

        lignes = [("s′(5) = 200 / 5 = 40 points", "soit 40 points gagnés", VERT_OK),
                  ("s′(100) = 200 / 100 = 2 points", "soit 2 points", ORANGE_RETENUE)]
        bloc = VGroup(*[self.t(s, 40, c) for s, _, c in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.40).move_to(P(-0.4, 0.3))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.4)

        self.au_mot("l'inverse du chemin déjà parcouru")
        r = self.t("la vitesse est l'INVERSE du chemin déjà fait", 32, JAUNE_TITRE,
                   larg=11.4)
        self.play(FadeIn(r.move_to(P(-0.4, -1.4))))
        self.au_mot("parce que la dérivée est un inverse")
        r2 = self.t("voilà pourquoi on progresse de moins en moins vite", 30, VERT_OK,
                    larg=11.4)
        self.play(FadeIn(r2.move_to(P(-0.4, -2.3))))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("et pas 1 sur u")
        g1 = self.lettres(self.t("(ln u)′ = u′ / u      et PAS  1 / u", 42,
                                 ROUGE_ERREUR, larg=11.4))
        self.play(FadeIn(g1.move_to(P(-0.4, 2.0))))
        self.au_mot("parce qu'il est devant et qu'on le lit sans l'écrire")
        g2 = self.t("le u′ s'oublie : on le LIT sans l'ÉCRIRE", 30, ORANGE_RETENUE)
        self.play(FadeIn(g2.move_to(P(-0.4, 1.15))))

        self.au_mot("le domaine, et il passe avant la dérivée")
        sep = Line(P(-6.2, 0.55), P(6.2, 0.55), color=GREY_B, stroke_width=2)
        self.play(Create(self.sans_audit(sep)), run_time=0.4)
        lignes = [("(ln(x − 2))′ = 1 / (x − 2)", "vaut bien 1 divisé par x moins 2",
                   WHITE),
                  ("mais seulement sur ]2 ; +∞[", "sur l'intervalle ouvert de 2",
                   VERT_OK),
                  ("pour x < 2, ln(x − 2) n'existe pas :", "n'existe pas",
                   ROUGE_ERREUR),
                  ("il n'y a rien à dériver", "il n'y a rien à dériver",
                   ROUGE_ERREUR)]
        bloc = VGroup(*[self.t(s, 34, c, larg=11.2) for s, _, c in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, -0.9))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.au_mot("serait faux")
        r = self.t("le domaine AVANT la dérivée", 32, JAUNE_TITRE)
        self.play(FadeIn(r.move_to(P(-0.4, -2.75))))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔ Aucune courbe de f : la question porte sur l'EXPRESSION de f ′, et une
        # courbe de ln x − x laisserait lire son sens de variation, donc le signe de
        # f ′ — ce qui écarterait deux cartes sur trois sans rien calculer.
        rappel = self.gauche(self.pile([self.t("(ln x)′ = 1/x", 34, GREY_A),
                                        self.t("(−x)′ = −1", 34, GREY_A)], 0.2),
                             0.2, xmax=4.4)
        self.play(FadeIn(rappel), run_time=0.3)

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
        self.play(FadeOut(rappel), run_time=0.2)
        self.au_mot("On dérive terme à terme")
        lignes = [("(ln x)′ = 1/x", "la dérivée du logarithme de x vaut 1 sur x"),
                  ("(−x)′ = −1", "la dérivée de moins x vaut moins 1"),
                  ("f ′(x) = 1/x − 1", "égale 1 sur x moins 1")]
        bloc = VGroup(*[self.t(s, 38, VERT_OK) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.32)
        self.gauche(bloc, 1.1, xmax=6.2)
        self.lettres(bloc)
        for l in bloc:
            l.set_opacity(0)
            self.add(l)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(l.animate.set_opacity(1), run_time=0.35)
        self.au_fin("ça vaut moins 0,5")
        v = self.gauche(self.lettres(self.t("en 2 :  1/2 − 1 = −0,5", 32, VERT_OK)),
                        -0.9, xmax=6.2)
        self.play(FadeIn(v))
        self.au_mot("c'est une lecture")
        m1 = self.gauche(self.lettres(
            self.t("B : dérive ln(x − 1) — pas l'énoncé", 28, ROUGE_ERREUR)),
            -2.0, xmax=6.3)
        self.play(FadeIn(m1))
        self.au_mot("les deux signes à l'envers")
        m2 = self.gauche(self.lettres(
            self.t("C : les deux signes à l'envers", 28, ROUGE_ERREUR)),
            -2.65, xmax=6.3)
        self.play(FadeIn(m2))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        self.au_mot("quatre gestes dans cet ordre")
        gestes = ["1. on nomme u",
                  "2. on calcule u′",
                  "3. on vérifie u > 0, et on dit sur quel intervalle",
                  "4. on écrit u′ / u"]
        bloc = VGroup(*[self.t(s, 32, larg=11.0) for s in gestes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.24).move_to(P(-0.4, 1.5))
        self.lettres(bloc)
        self.play(FadeIn(bloc, shift=RIGHT * 0.15))

        self.au_mot("Exemple")
        sep = Line(P(-6.2, -0.25), P(6.2, -0.25), color=GREY_B, stroke_width=2)
        self.play(Create(self.sans_audit(sep)), run_time=0.4)
        ex = [("f(x) = ln(3x + 1)", "logarithme de 3 x plus 1"),
              ("u = 3x + 1,   u′ = 3", "u prime égale 3"),
              ("u > 0  pour  x > −1/3", "pour x plus grand que moins un tiers"),
              ("f ′(x) = 3 / (3x + 1)", "3 divisé par 3 x plus 1")]
        bloc2 = VGroup(*[self.t(s, 34, VERT_OK, larg=11.0) for s, _ in ex])
        bloc2.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, -1.6))
        self.lettres(bloc2)
        for l, (_, mot) in zip(bloc2, ex):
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
        self.au_mot("f de x égale x fois logarithme de x")
        q = self.lettres(self.t("f(x) = x ln x", 56, BLEU_CALCUL))
        self.play(FadeIn(q.move_to(P(-0.3, 1.6))))
        self.au_mot("Calcule f prime de x")
        # ⚠️ `sans_audit` : le « 1. » et le « 2. » NUMEROTENT la consigne, ils ne
        # sont pas des nombres de l'enonce. La voix dit « Calcule f prime de x, puis
        # donne le signe » sans les lire, donc AUDIT=1 les signalait ABSENTS — deux
        # faux positifs sur les quatre de la serie, et un instrument qui crie a tort
        # finit par ne plus etre lu.
        s1 = self.sans_audit(self.t("1.  calcule f ′(x)", 36))
        self.play(FadeIn(s1.move_to(P(-0.3, 0.5))))
        self.au_mot("puis donne le signe de f prime")
        s2 = self.sans_audit(self.t("2.  donne son signe sur ]0 ; +∞[", 36))
        self.play(FadeIn(s2.move_to(P(-0.3, -0.3))))
        self.au_mot("c'est un produit")
        ind = self.t("indice : c'est un PRODUIT", 32, VERT_OK)
        self.play(FadeIn(ind.move_to(P(-0.3, -1.25))))
        reb = CompteARebours(5, r=0.34, fs=32).next_to(ind, DOWN, buff=0.50)
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)

        # ⭐ La courbe de x ln x à gauche : son minimum se VOIT, et la correction le
        # calcule. ⛔ Ce n'est pas le miroir : cet écran ne parle plus de symétrie.
        ax, etiq = self.plan_axes((0, 2.2, 0.5), (-0.5, 1.6, 0.5), centre=(-4.0, -0.2),
                                  w=4.4, h=3.4, grad_x=(1, 2), grad_y=(1,))
        c = self.courbe(ax, lambda x: x * LN(x), 0.02, 2.1, color=BLEU_CALCUL)
        self.play(Create(ax), FadeIn(etiq), Create(c), run_time=0.9)

        self.au_fin("se simplifie en 1")
        b1 = self.pile([self.t("produit :", 26),
                        self.t("f ′ = 1·ln x + x·(1/x)", 30, VERT_OK)], 2.4)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.au_fin("égale logarithme de x plus 1")
        b2 = self.sous(self.t("f ′(x) = ln x + 1", 36, VERT_OK), b1, buff=0.28)
        self.lettres(b2)
        self.play(FadeIn(b2, scale=1.15))

        self.au_fin("environ 0,37")
        xm = float(np.exp(-1))
        self.play(Create(self.pointilles(ax, xm, xm * LN(xm), color=JAUNE_TITRE)),
                  run_time=0.5)
        self.play(FadeIn(Dot(ax.c2p(xm, xm * LN(xm)), color=JAUNE_TITRE, radius=0.09),
                         scale=2), run_time=0.4)
        b3 = self.sous(self.pile([self.t("f ′ > 0  ⟺  ln x > −1", 28),
                                  self.t("⟺  x > 1/e ≈ 0,37", 30, JAUNE_TITRE)], 0),
                       b2, buff=0.28)
        self.lettres(b3)
        self.play(FadeIn(b3))
        self.au_mot("décroît avant 0,37 et croît après")
        b4 = self.sous(self.t("décroît, puis croît", 28), b3)
        self.play(FadeIn(b4))
        self.au_fin("soit environ moins 0,37")
        b5 = self.sous(self.t("min = −1/e ≈ −0,37", 32, VERT_OK), b4, buff=0.26)
        self.lettres(b5)
        self.play(FadeIn(b5, scale=1.15))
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
            "(ln x)′ = 1/x — et ce 1/x est une PENTE RETOURNÉE, pas une formule",
            "Une symétrie par y = x échange Δx et Δy : elle renverse les pentes",
            "Pour une composée : (ln u)′ = u′/u, et le u′ ne s'oublie pas",
            "Le domaine s'écrit AVANT la dérivée",
            "1/x > 0 sur ]0 ; +∞[ : ln est strictement croissante",
        ])
        self.page_abonnement()
