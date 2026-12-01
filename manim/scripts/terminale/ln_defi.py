# ln_defi.py
# EleveAI — Maths Tle spé — paysage « Résoudre un exercice type bac avec logarithme »
# (16:9), ceinture VERTE. Micro : ln_defi. Épisode 6 sur 6. Centre : nature-ecologie.
#
# Clé de voix → écran :
#   · 00-garde      : plus de plants, chacun pousse moins — où est l'optimum ? ;
#   · 01-situation  : les deux parcelles de Léa, DÉCOUPÉES EN PARTS ÉGALES ;
#   · 02-idee       : LA MÉTHODE sur une AUTRE fonction, g(x) = 2x − ln x, avec son
#                     tableau de variations ;
#   · 03-theoreme   : les cinq temps, nommés ;
#   · 04/04b        : question-pause n° 1 (le domaine de (ln x)/x → réponse B) ;
#   · 05-appliquer  : la dérivée du quotient, le signe, le maximum ;
#   · 06-piege      : le quotient se dérive en entier ; e n'est pas un nombre de plants ;
#   · 07/07b        : question-pause n° 2 (le maximum → réponse C) ;
#   · 08-rediger    : les cinq temps sur la copie ;
#   · 09/09b        : le défi — les zéros et la limite, puis LE PORTRAIT DE LA COURBE ;
#   · 10-finale / 11-abonne.
#
# ⭐⭐ QUATRE OBJETS DIFFÉRENTS, ET C'EST VOULU : le tableau de variations de g est à
# `02` (la méthode), le CALCUL de f ′ est à `05`, le tableau de variations de f est à
# `07b` (c'est là qu'on LIT « où » et « combien »), et la COURBE de f est à `09b` (le
# portrait complet). ⛔ Mettre le tableau de f avant `07` aurait donné la réponse de
# `07` : il l'écrit noir sur blanc.
#
# ⛔⛔ LES LEÇONS DES CINQ ÉPISODES PRÉCÉDENTS, APPLIQUÉES DÈS L'ÉCRITURE :
#   · E2 § 12.1 + E5 — dans un écran de réponse, la colonne appartient aux CARTES et à
#     l'ÉNONCÉ : tout commentaire va à gauche AVEC `xmax = 1,9` (la borne n'est pas la
#     marge du cadre, c'est le début de la colonne), et le rappel de la question
#     s'efface. Un `xmax = 6,3` ne borne rien du tout ;
#   · E1 + E5 — un écran de réponse hérite de tout ce que sa question a posé, les
#     ÉTIQUETTES DE COURBE comprises : on garde chaque objet pour pouvoir l'effacer ;
#   · E3 § 13.1 — une figure peut être exacte et ne rien montrer. `01` ne code PAS le
#     rendement dans la taille des plants (le rapport réel est 1,33, soit 15 % de
#     rayon : invisible) : il DÉCOUPE la parcelle en parts égales, et la part d'un
#     plant sur 8 est visiblement le quart de celle d'un plant sur 2 ;
#   · E3 § 13.2 — la place d'un repère dépend de la largeur de ses étiquettes ;
#   · E5 — `insister()` grossit autour du CENTRE et fait sortir du cadre un bloc
#     aligné sur la marge : on grossit autour du bord quand le bloc y touche ;
#   · E5 — `m_pt_nomme` ignore les FRONTIÈRES : on ne nomme pas un point à côté d'une
#     droite épaisse.
#
# ⚠️ Bonne réponse : 04 → B, 07 → C (tirage graine 2911).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
# ⚠️ Aucun emoji dans un `Text` : contrôlé par `manim/poste2/glyphes-logarithme.py`.
#
# Rendu : bash manim/poste2/planches-logarithme.sh e6

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans import CompteARebours, EcransLn, P, XL
from charte import *

Q04 = (["Sur quel ensemble", "f(x) = (ln x)/x", "est-elle définie ?"],
       [("ℝ",), ("]0 ; +∞[",), ("ℝ privé de 0",)],
       {"fs_enonce": 30}, "B")

Q07 = (["Le maximum de f", "sur ]0 ; +∞[ vaut :"],
       [("e, en x = 1/e",), ("1, en x = e",), ("1/e, en x = e",)],
       {"fs_enonce": 32}, "C")

E = float(np.e)
LN = lambda x: float(np.log(x))
COTE = 2.1          # le côté dessiné d'une parcelle de 1 m²


class LnDefi(EcransLn):
    nom_voix = "terminale-ln-defi"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_defi_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Exercice type bac avec logarithme", 44, JAUNE_TITRE,
                       larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))

        # ⭐ Les deux flèches qui se croisent : tout l'épisode est dans ce croisement.
        # ⛔ Aucune des deux ne porte de valeur — elles disent un SENS de variation,
        # et la question posée par l'épisode est justement « où se croisent-elles ? ».
        self.au_mot("Plus on serre les plants")
        f1 = Arrow(P(-4.4, -0.7), P(-0.9, 1.1), color=ORANGE_RETENUE, stroke_width=7,
                   buff=0, max_tip_length_to_length_ratio=0.14)
        t1 = self.t("plus de plants au m²", 32, ORANGE_RETENUE)
        self.play(GrowArrow(self.sans_audit(f1)),
                  FadeIn(self.lettres(t1).move_to(P(2.2, 1.1))), run_time=0.8)

        self.au_mot("chacun pousse moins")
        f2 = Arrow(P(-4.4, 1.1), P(-0.9, -0.7), color=BLEU_CALCUL, stroke_width=7,
                   buff=0, max_tip_length_to_length_ratio=0.14)
        t2 = self.t("chacun pousse moins", 32, BLEU_CALCUL)
        self.play(GrowArrow(self.sans_audit(f2)),
                  FadeIn(t2.move_to(P(2.2, -0.7))), run_time=0.8)

        self.au_mot("Où est le meilleur rendement")
        b = self.t("Où est le meilleur rendement ?", 38, JAUNE_TITRE, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -1.8)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def _parcelle(self, centre, cols, lignes):
        """Une parcelle de 1 m², DÉCOUPÉE en autant de parts qu'elle porte de plants.

        ⛔⛔ C'EST LA LEÇON DE E3 § 13.1, ET ELLE A CHANGÉ LA FIGURE. Le premier
        réflexe était de dessiner les plants de la seconde parcelle plus PETITS, pour
        montrer qu'ils poussent moins. Mesuré : le rendement par plant passe de 0,347
        à 0,260, soit un rapport de 1,33 — c'est-à-dire 15 % de rayon. Invisible. Une
        figure exacte qui ne montre rien, et la seule façon de la rendre visible
        aurait été de la rendre fausse.
        ⭐ Le découpage, lui, est exact ET visible : chaque plant occupe sa part de
        terrain, 1/2 m² d'un côté, 1/8 m² de l'autre — un rapport de QUATRE, qu'on
        voit sans rien expliquer. Et c'est la vraie raison physique du modèle."""
        x0, y0 = centre
        carre = Square(side_length=COTE, stroke_color=GREY_A,
                       stroke_width=3).move_to(P(x0, y0))
        g = VGroup(carre)
        for j in range(1, cols):
            x = x0 - COTE / 2 + COTE * j / cols
            g.add(Line(P(x, y0 - COTE / 2), P(x, y0 + COTE / 2), color=GREY_B,
                       stroke_width=1.5))
        for i in range(1, lignes):
            y = y0 + COTE / 2 - COTE * i / lignes
            g.add(Line(P(x0 - COTE / 2, y), P(x0 + COTE / 2, y), color=GREY_B,
                       stroke_width=1.5))
        for i in range(lignes):
            for j in range(cols):
                g.add(Dot(P(x0 - COTE / 2 + COTE * (j + 0.5) / cols,
                            y0 + COTE / 2 - COTE * (i + 0.5) / lignes),
                          color=VERT_OK, radius=0.085))
        self.sans_audit(g)
        return g

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La pépinière de Léa", 40)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("2 plants par mètre carré")
        p1 = self._parcelle((-4.9, 0.9), 1, 2)
        self.play(Create(p1), run_time=0.8)
        e1 = self.lettres(self.t("2 plants / m²", 24, ORANGE_RETENUE))
        self.play(FadeIn(e1.move_to(P(-4.9, -0.55))))
        # ⛔⛔ VU À LA PLANCHE : les deux sous-titres se sont écrits L'UN SUR L'AUTRE, et
        # ça se lisait « chacun a de laqplatce fois moins de place ». Les parcelles sont
        # à 2,60 l'une de l'autre, et les deux phrases faisaient 3,3 et 4,3 de large —
        # leurs demi-largeurs s'additionnaient à 3,8. ⚠️ Ni `BORD` (dans le cadre) ni
        # `SERRE` (ce ne sont pas des étiquettes de figure enregistrées) n'ont rien dit :
        # encore un RECOUVREMENT, la seule famille que l'image sorte.
        # ⭐ Et le remède n'est pas de rapetisser : c'est de dire la PART, qui est ce que
        # la figure montre et qui tient en trois mots. 1/2 m² contre 1/8 m², c'est le
        # rapport de quatre qu'on voit au découpage, écrit en toutes lettres.
        self.au_mot("chacun a de la place et pousse bien")
        s1 = self.lettres(self.t("1/2 m² chacun", 22, GREY_A))
        self.play(FadeIn(s1.move_to(P(-4.9, -1.15))))

        self.au_mot("Sur une seconde, 8 plants")
        p2 = self._parcelle((-2.3, 0.9), 2, 4)
        self.play(Create(p2), run_time=0.8)
        e2 = self.lettres(self.t("8 plants / m²", 24, BLEU_CALCUL))
        self.play(FadeIn(e2.move_to(P(-2.3, -0.55))))
        self.au_mot("mais chacun pousse moins")
        s2 = self.lettres(self.t("1/8 m² chacun", 22, GREY_A))
        self.play(FadeIn(s2.move_to(P(-2.3, -1.15))))

        self.au_fin("de logarithme de x par x")
        b1 = self.pile([self.t("rendement par plant :", 24),
                        self.t("f(x) = (ln x)/x", 34, BLEU_CALCUL)], 2.3)
        self.lettres(b1)
        self.play(FadeIn(b1))
        b2 = self.sous(self.pile([self.t("x = le nombre", 24),
                                  self.t("de plants par m²", 24)], 0), b1, buff=0.26)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("il y a donc un maximum")
        b3 = self.sous(self.t("entre 2 et 8,", 26, JAUNE_TITRE), b2, buff=0.36)
        b4 = self.sous(self.t("il y a un maximum", 26, JAUNE_TITRE), b3, buff=0.08)
        self.play(FadeIn(b3), FadeIn(b4))
        self.au_mot("on ne le voit pas")
        b5 = self.sous(self.t("et à l'œil,", 24), b4, buff=0.30)
        b6 = self.sous(self.t("on ne le voit pas", 24), b5, buff=0.08)
        self.play(FadeIn(b5), FadeIn(b6))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La méthode en cinq temps", 38)
        self.play(Write(titre), run_time=0.5)

        # ⭐ LA MÉTHODE SE MONTRE SUR UNE AUTRE FONCTION QUE CELLE DES QUESTIONS.
        # Règle de la maison : `02-idee` traite un AUTRE cas que `04` et que `07`.
        self.au_fin("égale 2 x moins logarithme de x")
        g = self.lettres(self.t("g(x) = 2x − ln x", 44, ORANGE_RETENUE))
        self.play(FadeIn(g.move_to(P(-3.4, 2.55))))

        temps = [("domaine :  ]0 ; +∞[", "le logarithme exige x strictement positif"),
                 ("g′(x) = 2 − 1/x", "égale 2 moins 1 sur x"),
                 ("g′ > 0  ⟺  x > 1/2", "plus grand qu'un demi"),
                 ("minimum en x = 1/2", "elle y atteint un minimum"),
                 ("g(1/2) = 1 + ln 2 ≈ 1,69", "environ 1,69")]
        bloc = VGroup(*[VGroup(self.pastille(i + 1), self.t(s, 26)).arrange(RIGHT, buff=0.22)
                        for i, (s, _) in enumerate(temps)])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26)
        self.col(bloc, 0.55)
        self.lettres(bloc)

        tab = None
        for k, (l, (_, mot)) in enumerate(zip(bloc, temps)):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
            if k == 3:
                # ⭐ Le tableau paraît au QUATRIÈME temps, celui qui le nomme.
                tab = self.tab_variations(("0", "1/2", "+∞"), ("−", "+"),
                                          (("+∞", "1+ln 2"), ("1+ln 2", "+∞")),
                                          x0=-6.4, y=0.0, larg=4.6, h=2.2)
                self.play(FadeIn(tab), run_time=0.6)

        self.au_mot("Cinq temps, et rien d'autre")
        r = self.gauche(self.t("cinq temps, et rien d'autre", 26, VERT_OK), -2.15,
                        xmax=1.9, x0=-6.4)
        self.play(FadeIn(r))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Les cinq temps, nommés", 38)
        self.play(Write(titre), run_time=0.5)

        temps = [("le DOMAINE", "Un : le domaine", WHITE),
                 ("la DÉRIVÉE", "Deux : la dérivée", WHITE),
                 ("le SIGNE de la dérivée", "Trois : le signe de la dérivée", WHITE),
                 ("le TABLEAU, avec les limites aux bornes",
                  "avec les limites aux bornes", WHITE),
                 ("la CONCLUSION, dans le contexte de l'énoncé",
                  "dans le contexte de l'énoncé", JAUNE_TITRE)]
        bloc = VGroup(*[VGroup(self.pastille(i + 1), self.t(s, 34, c)).arrange(RIGHT, buff=0.30)
                        for i, (s, _, c) in enumerate(temps)])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, 0.55))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, temps):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.38)

        self.au_mot("celui qui porte les points")
        r = self.t("le cinquième est celui qu'on saute — et c'est celui qui porte "
                   "les points", 30, VERT_OK, larg=11.4)
        self.play(FadeIn(r.move_to(P(-0.4, -2.05))))
        # ⭐ MARGE ALLONGEE DE +2.1 s LE 30/11, POUR LE TEMPS DE LECTURE.
        # Ce bloc de 14 mots tenait 3.43 s a l'ecran, soit 4.08 mots/s —
        # au-dessus du seuil de 3,0 de `temps-de-lecture-logarithme.py`. Il en
        # tient 5.53 maintenant, soit 2.53 mots/s.
        # ⛔⛔ ON ALLONGE LE TEMPS, ON NE RACCOURCIT PAS LE TEXTE : ce matin, sur
        # cette serie, 616 mots sur 1 431 ont ete coupes pour tenir une duree, et
        # le domaine `]0 ; +oo[` a disparu d'un ENONCE sans qu'un instrument le voie.
        # ⭐ Et c'est la marge de l'ECRAN, pas un repere avance : deplacer le repere
        # aurait coute zero seconde mais risquait un `AUDIT-AVANCE`, et c'est tres
        # exactement le remede qui avait cree ce defaut-la au § 12.4.
        self.attendre_voix(marge=2.6)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ AUCUNE COURBE, ET C'EST LA MÊME DISCIPLINE QU'À E5 `07`. Tracer la
        # courbe de f montrerait qu'elle n'existe qu'à droite de 0 : c'est
        # littéralement la réponse. L'écran porte l'EXPRESSION, qui est l'énoncé.
        expr = self.lettres(self.t("f(x) = (ln x)/x", 54, BLEU_CALCUL))
        self.play(FadeIn(expr.move_to(P(-3.6, 0.6))), run_time=0.5)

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
        return cartes, pause, rebours, expr

    def reponse_1(self, cartes, pause, rebours, expr):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔ Le rappel de la question s'efface (§ 12.1), et les commentaires sont
        # bornés par LE DÉBUT DE LA COLONNE (1,9), pas par la marge du cadre.
        self.play(FadeOut(expr), run_time=0.3)

        self.au_mot("il faut les réunir")
        d = self.gauche(self.t("deux contraintes, et il faut les RÉUNIR", 30,
                               JAUNE_TITRE), 2.1, xmax=1.9)
        self.play(FadeIn(d))
        self.au_mot("Le dénominateur interdit x égale 0")
        c1 = self.gauche(self.lettres(self.t("le dénominateur  :  x ≠ 0", 30)), 1.2,
                         xmax=1.9)
        self.play(FadeIn(c1))
        self.au_mot("c'est la contrainte la plus forte")
        c2 = self.gauche(self.lettres(
            self.t("le logarithme  :  x > 0   (la plus forte)", 30)), 0.45, xmax=1.9)
        self.play(FadeIn(c2))
        self.au_fin("de 0 à plus l'infini")
        e = self.gauche(self.lettres(self.t("domaine :  ]0 ; +∞[", 42, VERT_OK)),
                        -0.6, xmax=1.9)
        self.play(FadeIn(e, scale=1.15))

        self.au_mot("n'en retient aucune")
        m1 = self.gauche(self.lettres(
            self.t("A : n'en retient aucune", 28, ROUGE_ERREUR)), -1.7, xmax=1.9)
        self.play(FadeIn(m1))
        self.au_mot("laisse passer tous les négatifs")
        m2 = self.gauche(self.lettres(
            self.t("C : laisse passer tous les négatifs", 28, ROUGE_ERREUR)),
            -2.45, xmax=1.9)
        self.play(FadeIn(m2))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La dérivée du quotient", 38)
        self.play(Write(titre), run_time=0.5)

        lignes = [("(u/v)′  =  (u′v − uv′) / v²",
                   "u prime v moins u v prime, le tout sur v au carré", GREY_A),
                  ("u = ln x,     v = x",
                   "u égale logarithme de x et v égale x", WHITE),
                  ("numérateur :  (1/x)·x − ln x  =  1 − ln x",
                   "c'est-à-dire 1 moins logarithme de x", WHITE),
                  ("f ′(x)  =  (1 − ln x) / x²", "par x au carré", BLEU_CALCUL),
                  ("x² > 0  :  le signe est celui de 1 − ln x",
                   "positif quand x est plus petit que e", WHITE)]
        bloc = VGroup(*[self.t(s, 34, c, larg=11.2) for s, _, c in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-0.4, 0.95))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        self.au_fin("il vaut 1 sur e, environ 0,37")
        r = self.lettres(self.t("maximum en  x = e ≈ 2,72,    et il vaut  f(e) = 1/e "
                                "≈ 0,37", 34, VERT_OK, larg=11.4))
        self.play(FadeIn(r.move_to(P(-0.4, -1.45)), scale=1.08))
        # ⭐ MARGE ALLONGEE DE +2.4 s LE 30/11, POUR LE TEMPS DE LECTURE.
        # Ce bloc de 15 mots tenait 3.49 s a l'ecran, soit 4.30 mots/s —
        # au-dessus du seuil de 3,0 de `temps-de-lecture-logarithme.py`. Il en
        # tient 5.89 maintenant, soit 2.55 mots/s.
        # ⛔⛔ ON ALLONGE LE TEMPS, ON NE RACCOURCIT PAS LE TEXTE : ce matin, sur
        # cette serie, 616 mots sur 1 431 ont ete coupes pour tenir une duree, et
        # le domaine `]0 ; +oo[` a disparu d'un ENONCE sans qu'un instrument le voie.
        # ⭐ Et c'est la marge de l'ECRAN, pas un repere avance : deplacer le repere
        # aurait coute zero seconde mais risquait un `AUDIT-AVANCE`, et c'est tres
        # exactement le remede qui avait cree ce defaut-la au § 12.4.
        self.attendre_voix(marge=2.9)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("le quotient se dérive en entier")
        p1 = [("FAUX :    (1/x) / x   =   1/x²",
               "c'est-à-dire 1 sur x au carré", ROUGE_ERREUR),
              ("le numérateur a DEUX termes, pas un",
               "on a oublié le second terme du numérateur", WHITE),
              ("et 1/x² ne s'annule jamais  :  aucun maximum",
               "on ne trouverait aucun maximum", JAUNE_TITRE)]
        bloc = VGroup(*[self.t(s, 30, c, larg=11.2) for s, _, c in p1])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.20).move_to(P(-0.4, 2.0))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, p1):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.32)

        sep = Line(P(-6.2, 0.75), P(6.2, 0.75), color=GREY_B, stroke_width=2)
        self.play(Create(self.sans_audit(sep)), run_time=0.3)

        self.au_mot("e n'est pas un nombre de plants")
        p2 = [("e n'est pas un nombre de plants",
               "Léa ne peut pas planter 2,72 plants par mètre carré", ROUGE_ERREUR),
              ("f(2) = (ln 2)/2  ≈  0,347", "vaut environ 0,347", WHITE),
              ("f(3) = (ln 3)/3  ≈  0,366", "vaut environ 0,366", VERT_OK),
              ("Léa plante donc 3 plants par mètre carré",
               "C'est 3 qui gagne", JAUNE_TITRE)]
        bloc2 = VGroup(*[self.t(s, 30, c, larg=11.2) for s, _, c in p2])
        bloc2.arrange(DOWN, aligned_edge=LEFT, buff=0.20).move_to(P(-0.4, -0.85))
        self.lettres(bloc2)
        for l, (_, mot, _c) in zip(bloc2, p2):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.32)

        self.au_mot("ce ne sont pas la même réponse")
        r = self.t("le modèle donne e, la question demande un entier", 28, JAUNE_TITRE,
                   larg=11.4)
        self.play(FadeIn(r.move_to(P(-0.4, -2.35))))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ PAS DE TABLEAU SUR CET ÉCRAN. Le tableau de variations de f porte « 1/e »
        # et « e » dans deux cases : l'afficher ici donnerait la réponse, et les trois
        # cartes ne diffèrent que par l'appariement de ces deux nombres.
        # ⭐ Ce qui reste est la MÉTHODE, et c'est exactement la phrase par laquelle la
        # voix de `07b` conclura : sur un tableau, on lit DEUX choses. Elle ne tranche
        # aucune carte — les trois donnent bien un « où » et un « combien ».
        rap = VGroup(self.t("sur un tableau de variations,", 28),
                     self.t("on lit DEUX choses :", 28),
                     self.t("OÙ,   et   COMBIEN", 34, JAUNE_TITRE))
        # ⚠️ Centré à −3,25 et pas à −3,6 : `BORDS=1` a crié sur le CADRE, pas sur le
        # texte. Un `SurroundingRectangle` ajoute 0,30 de chaque côté — la boîte qu'on
        # place n'est pas celle qu'on a écrite.
        rap.arrange(DOWN, aligned_edge=LEFT, buff=0.22).move_to(P(-3.25, 0.5))
        cadre = SurroundingRectangle(rap, color=GREY_A, buff=0.30, stroke_width=3)
        rappel = VGroup(rap, cadre)
        self.sans_audit(cadre)
        self.play(FadeIn(rap), Create(cadre), run_time=0.7)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "C")
        return cartes, pause, rebours, rappel

    def reponse_2(self, cartes, pause, rebours, rappel):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        self.play(FadeOut(rappel), run_time=0.3)

        # ⭐ MAINTENANT le tableau de f paraît, et on y lit les deux choses.
        self.au_mot("le maximum est atteint en x égale e")
        tab = self.tab_variations(("0", "e", "+∞"), ("+", "−"),
                                  (("−∞", "1/e"), ("1/e", "0")),
                                  x0=-6.4, y=0.75, larg=4.6, h=2.2)
        self.play(FadeIn(tab), run_time=0.7)
        self.play(Indicate(tab.cases[1], color=JAUNE_TITRE, scale_factor=1.5),
                  run_time=0.6)
        self.au_fin("donc 1 sur e, environ 0,37")
        self.play(Indicate(tab.bouts[1], color=VERT_OK, scale_factor=1.5),
                  run_time=0.6)
        e = self.gauche(self.lettres(
            self.t("OÙ : x = e        COMBIEN : f(e) = 1/e ≈ 0,37", 30, VERT_OK)),
            -1.45, xmax=1.9)
        self.play(FadeIn(e))

        self.au_mot("échange la valeur et le point")
        m1 = self.gauche(self.lettres(
            self.t("A : échange la valeur et le point", 28, ROUGE_ERREUR)), -2.15,
            xmax=1.9)
        self.play(FadeIn(m1))
        self.au_mot("elle oublie de diviser par e")
        m2 = self.gauche(self.lettres(
            self.t("B : oublie de diviser par e", 28, ROUGE_ERREUR)), -2.80, xmax=1.9)
        self.play(FadeIn(m2))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        temps = [("f est définie sur ]0 ; +∞[  :  ln exige x > 0",
                  "car le logarithme exige x strictement positif", WHITE),
                 ("f ′(x) = (1 − ln x)/x²", "par x au carré", WHITE),
                 ("x² > 0, donc f ′ a le signe de 1 − ln x",
                  "négatif après", WHITE),
                 ("f atteint un maximum en e, valant 1/e",
                  "valant 1 sur e", WHITE),
                 ("le nombre de plants est ENTIER  :  Léa plante 3",
                  "Léa plante 3 plants par mètre carré", JAUNE_TITRE)]
        bloc = VGroup(*[VGroup(self.pastille(i + 1), self.t(s, 30, c, larg=10.0)).arrange(RIGHT, buff=0.26)
                        for i, (s, _, c) in enumerate(temps)])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, 0.45))
        self.lettres(bloc)
        for l, (_, mot, _c) in zip(bloc, temps):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.4)
        self.attendre_voix(marge=0.5)

    # ── 09 · le défi ────────────────────────────────────────────────────────

    def le_defi(self):
        self.clear()
        self.dire("09-defi")
        self.add_mascotte(scale=0.6)
        titre = self.t("À toi de jouer !", 46, JAUNE_TITRE).to_edge(UP, buff=0.5)
        self.play(Write(titre), run_time=0.5)
        q = self.lettres(self.t("f(x) = (ln x)/x", 54, BLEU_CALCUL))
        self.play(FadeIn(q.move_to(P(-0.3, 1.7))))
        self.au_mot("Résous f de x égale 0")
        q1 = self.lettres(self.t("1.   résous   f(x) = 0", 38))
        self.play(FadeIn(q1.move_to(P(-0.3, 0.5))))
        self.au_mot("quand x tend vers plus l'infini")
        q2 = self.lettres(self.t("2.   la limite de f(x) quand x → +∞", 38))
        self.play(FadeIn(q2.move_to(P(-0.3, -0.35))))
        reb = CompteARebours(5, r=0.34, fs=32).next_to(q2, DOWN, buff=0.60)
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ CE REPÈRE N'EST PAS LE MIROIR, et il n'a aucune raison d'être orthonormé :
        # on y lit une COURBE, pas une symétrie. Il gradue en x jusqu'à 6 et en y de
        # −2 à 1 — des étiquettes à un chiffre, donc le centre reste à sa place
        # habituelle (leçon de E3 § 13.2, lue dans l'autre sens).
        ax, etiq = self.plan_axes((0, 6.4, 1), (-2, 1.1, 0.5), centre=(-3.5, 0.2),
                                  w=5.0, h=3.4, grad_x=(1, 2, 3, 4, 5),
                                  grad_y=((-1, "−1"), (0.5, "0,5")))
        c = self.courbe(ax, lambda x: float(np.log(x)) / x, 0.42, 6.4,
                        color=BLEU_CALCUL)
        self.play(Create(ax), FadeIn(etiq), run_time=0.6)

        self.au_mot("que son dénominateur ne l'est pas")
        b1 = self.pile([self.t("un quotient est nul", 26),
                        self.t("quand son NUMÉRATEUR l'est", 26)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))
        self.au_fin("c'est-à-dire x égale 1")
        b2 = self.sous(self.lettres(self.t("ln x = 0  ⟺  x = 1", 32, VERT_OK)), b1,
                       buff=0.30)
        self.play(FadeIn(b2, scale=1.1))
        self.au_mot("Une seule solution")
        b3 = self.sous(self.t("une seule solution", 24), b2, buff=0.18)
        self.play(FadeIn(b3))

        self.au_mot("f de x tend vers 0 en plus l'infini")
        self.play(Create(c), run_time=1.2)
        b4 = self.sous(self.lettres(self.t("limite en +∞ :  0", 30, VERT_OK)), b3,
                       buff=0.34)
        b5 = self.sous(self.t("(croissance comparée)", 24), b4, buff=0.08)
        self.play(FadeIn(b4), FadeIn(b5))

        self.au_mot("puis redescend lentement vers 0 sans jamais le toucher")
        self.play(FadeIn(self.pt(ax, 1, 0, VERT_OK), scale=2),
                  FadeIn(self.pt(ax, E, 1 / E, JAUNE_TITRE), scale=2), run_time=0.5)
        r = self.gauche(self.t("de −∞ à 0, en passant par son maximum", 26,
                               JAUNE_TITRE), -2.25, xmax=1.9, x0=-6.4)
        self.play(FadeIn(r))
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
            "Un exercice type bac avec ln se fait en CINQ temps, et on n'en saute aucun",
            "domaine · dérivée · signe · tableau avec les limites · conclusion",
            "Un quotient se dérive EN ENTIER : (u′v − uv′)/v²",
            "Le cinquième temps n'est pas une formalité : il porte les points",
            "Le modèle donnait e ; la question demandait des plants, et c'était 3",
        ])
        self.page_abonnement()
