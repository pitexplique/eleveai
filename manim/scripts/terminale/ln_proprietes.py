# ln_proprietes.py
# EleveAI — Maths Tle spé — paysage « Utiliser les propriétés algébriques du
# logarithme » (16:9), ceinture VERTE. Micro : ln_proprietes (notion
# fonction_logarithme). Épisode 2 sur 6. Centre : musique (15-18).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et les octaves qui s'ajoutent ;
#   · 01-situation  : les deux règles de Noé — en haut on MULTIPLIE, en bas on AJOUTE ;
#   · 02-idee       : BOUT À BOUT — ln 2 posé au sommet de ln 3 tombe sur ln 6 ;
#   · 03-theoreme   : cinq propriétés, qui n'en sont qu'une ;
#   · 04/04b        : question-pause n° 1 (ln 8 → réponse A), puis ln 2 + ln 4 = ln 8 ;
#   · 05-appliquer  : les octaves comptées, ln 8 / ln 2 = 3 exactement ;
#   · 06-piege      : ln(a+b) et (ln a)(ln b) — les deux VUS sur la courbe ;
#   · 07/07b        : question-pause n° 2 (ln(1/5) → réponse C) ;
#   · 08-rediger    : ln 45, une ligne une propriété ;
#   · 09/09b        : le défi — ln 12 avec ln 2 et ln 3 ;
#   · 10-finale / 11-abonne.
#
# ⭐ Socle : manim/scripts/terminale/ln_ecrans.py. ⛔ Une correction d'OUTIL s'y fait.
# ⚠️ Bonne réponse : 04 → A, 07 → C (tirage graine 2911).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ ».
#
# ⚠️⚠️ LES FENÊTRES DU MIROIR VARIENT D'UN ÉCRAN À L'AUTRE, ET CHACUNE EST CALCULÉE :
# `m_bout_a_bout` a besoin que l'abscisse du PRODUIT soit dans le cadre, et il LÈVE
# une erreur sinon. Donc 2 × 3 = 6 impose vmax ≥ 6, et 2 × 4 = 8 impose vmax ≥ 8.
# ⭐ La fenêtre reste CARRÉE à chaque fois — `miroir()` le vérifie — donc le miroir
# reste un miroir, et l'élève voit le même objet, de plus ou moins loin.
#
# ⛔⛔ ET C'EST POUR ÇA QUE `02-idee` N'EST PAS DANS LA MÊME FENÊTRE QUE E1 : la
# fenêtre standard s'arrête à 4,2, et l'abscisse 6 n'y est pas. Le premier jet avait
# gardé la fenêtre par défaut ; `m_bout_a_bout` a refusé de dessiner, en disant
# exactement pourquoi. Un garde-fou qui parle vaut un dessin faux qu'on ne voit pas.
#
# Rendu : bash manim/poste2/planches-logarithme.sh e2

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from ln_ecrans import CompteARebours, EcransLn, P, XL
from charte import *

Q04 = (["ln 8 s'écrit aussi :"],
       [("3 ln 2",), ("(ln 2)³",), ("2 ln 3",)],
       {"fs_enonce": 34}, "A")

Q07 = (["ln(1/5) vaut :"],
       [("1/ln 5",), ("ln 5",), ("−ln 5",)],
       {"fs_enonce": 34}, "C")

LN = lambda x: float(np.log(x))


class LnProprietes(EcransLn):
    nom_voix = "terminale-ln-proprietes"

    # WAV et marques faits le 29/11/2026, -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "ln_proprietes_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Les propriétés du logarithme", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_mot("Les fréquences se multiplient")
        h = self.t("les fréquences se MULTIPLIENT", 40, ORANGE_RETENUE)
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_mot("les octaves s'additionnent")
        b = self.t("les octaves s'AJOUTENT", 44, BLEU_CALCUL)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La guitare de Noé", 40)
        self.play(Write(titre), run_time=0.5)

        # ⭐ DEUX RÈGLES, L'UNE AU-DESSUS DE L'AUTRE, aux MÊMES abscisses : c'est la
        # figure qui dit tout l'épisode. En haut on multiplie par 2, en bas on ajoute
        # 1, et les deux pas tombent au même endroit.
        xs = [-4.6, -2.3, 0.0, 2.3]
        freqs, octs = ["110 Hz", "220 Hz", "440 Hz", "880 Hz"], ["0", "1", "2", "3"]
        r_haut = Line(P(-5.4, 1.5), P(3.1, 1.5), color=ORANGE_RETENUE, stroke_width=3)
        r_bas = Line(P(-5.4, -1.1), P(3.1, -1.1), color=BLEU_CALCUL, stroke_width=3)
        self.sans_audit(r_haut)
        self.sans_audit(r_bas)
        self.au_mot("Il accorde sa guitare")
        self.play(Create(r_haut), Create(r_bas), run_time=0.7)

        for i, (x, f, o) in enumerate(zip(xs, freqs, octs)):
            mot = ["Un la à 110 hertz", "220 hertz", "Deux octaves", "Trois octaves"][i]
            self.au_fin(mot)
            tf = self.lettres(self.t(f, 30, ORANGE_RETENUE)).next_to(P(x, 1.5), UP, buff=0.18)
            to = self.lettres(self.t(o, 30, BLEU_CALCUL)).next_to(P(x, -1.1), DOWN, buff=0.18)
            self.play(FadeIn(Dot(P(x, 1.5), color=ORANGE_RETENUE, radius=0.07)),
                      FadeIn(Dot(P(x, -1.1), color=BLEU_CALCUL, radius=0.07)),
                      FadeIn(tf), FadeIn(to), run_time=0.45)

        self.au_mot("on multiplie par 2")
        h = VGroup(*[self.t("× 2", 26, ORANGE_RETENUE).move_to(
            P((xs[i] + xs[i + 1]) / 2, 2.35)) for i in range(3)])
        self.lettres(h)
        self.play(FadeIn(h))
        self.au_mot("on ajoute 1")
        b = VGroup(*[self.t("+ 1", 26, BLEU_CALCUL).move_to(
            P((xs[i] + xs[i + 1]) / 2, -1.95)) for i in range(3)])
        self.lettres(b)
        self.play(FadeIn(b))
        self.au_mot("le même mouvement, lu de deux façons")
        fin = self.t("le même mouvement, lu de deux façons", 32, VERT_OK)
        self.play(FadeIn(fin.move_to(P(-1.1, -2.85))))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Deux longueurs bout à bout", 38)
        self.play(Write(titre), run_time=0.5)

        # ⛔ vmax = 7 : l'abscisse du PRODUIT (2 × 3 = 6) doit être dans le cadre.
        # La fenêtre standard s'arrête à 4,2, et `m_bout_a_bout` refuse de dessiner.
        M = self.miroir(vmin=-1.2, vmax=7.0)
        self.play(Create(M.ax), FadeIn(M.etiq), run_time=0.6)
        self.au_mot("Voici la courbe du logarithme")
        self.play(Create(M.ln), run_time=0.9)
        self.play(FadeIn(self.m_etiq_courbe(M, "ln")), run_time=0.3)

        B = self.m_bout_a_bout(M, 2, 3)
        la, lb, lab = B.valeurs
        self.au_fin("environ 0,69")
        self.play(Create(B.h_a), run_time=0.5)
        self.play(FadeIn(self.m_valeur_axe(M, "x", 2, "2", ORANGE_RETENUE)), run_time=0.3)
        b1 = self.pile([self.t("ln 2 ≈ 0,69", 30, ORANGE_RETENUE)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        self.au_fin("environ 1,10")
        self.play(Create(B.h_b), run_time=0.5)
        self.play(FadeIn(self.m_valeur_axe(M, "x", 3, "3", VERT_OK)), run_time=0.3)
        b2 = self.sous(self.t("ln 3 ≈ 1,10", 30, VERT_OK), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        # ⭐⭐ LE GESTE : on DÉTACHE et on EMPILE. Une copie monte au sommet de
        # l'autre — c'est ça, « additionner les hauteurs ».
        self.au_mot("je le pose au sommet du grand")
        copie = B.h_a.copy()
        self.add(copie)
        self.play(Transform(copie, B.empile), run_time=1.1)
        self.au_fin("environ 1,79")
        b3 = self.sous(self.t("total ≈ 1,79", 32, JAUNE_TITRE), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))

        self.au_fin("regarde la courbe à l'abscisse 6")
        self.play(FadeIn(self.m_valeur_axe(M, "x", 6, "6", JAUNE_TITRE)), run_time=0.3)
        self.play(Create(B.cible), run_time=0.7)
        self.play(FadeIn(self.m_pt(M, 6, lab, JAUNE_TITRE), scale=2), run_time=0.4)
        self.au_mot("tombent sur le logarithme de 6")
        b4 = self.sous(self.t("exactement la même", 28, JAUNE_TITRE), b3)
        self.play(FadeIn(b4))

        self.au_fin("égale logarithme de 6")
        e = self.sous(self.lettres(self.t("ln 2 + ln 3 = ln 6", 36, VERT_OK)), b4,
                      buff=0.34)
        self.play(FadeIn(e, scale=1.2))
        self.au_mot("en haut, 2 fois 3 fait 6")
        e2 = self.sous(self.pile([self.t("en haut : 2 × 3 = 6", 26, ORANGE_RETENUE),
                                  self.t("en bas : on AJOUTE", 26, BLEU_CALCUL)], 0), e,
                       buff=0.26)
        self.lettres(e2)
        self.play(FadeIn(e2))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Cinq propriétés, et une seule idée", 38)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("La première")
        mere = self.lettres(self.t("ln(ab) = ln a + ln b", 48, VERT_OK))
        self.play(FadeIn(mere.move_to(P(-0.4, 2.0)), scale=1.2))
        self.au_mot("les quatre autres se déduisent")
        cadre = SurroundingRectangle(mere, color=VERT_OK, buff=0.22, stroke_width=3)
        self.play(Create(cadre), run_time=0.5)

        filles = [("ln(a/b) = ln a − ln b", "moins logarithme de b"),
                  ("ln(1/a) = −ln a", "égale moins logarithme de a"),
                  ("ln(aⁿ) = n ln a", "égale n fois logarithme de a"),
                  ("ln(√a) = ½ ln a", "un demi fois logarithme de a")]
        bloc = VGroup(*[self.t(s, 34) for s, _ in filles])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, 0.0))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, filles):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)

        self.au_mot("le logarithme descend d'un cran")
        fin = self.t("le produit devient SOMME, la puissance devient PRODUIT",
                     30, JAUNE_TITRE, larg=11.4)
        self.play(FadeIn(fin.move_to(P(-0.4, -2.3))))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ L'ÉCRAN NE MONTRE AUCUNE HAUTEUR, ET C'EST DÉLIBÉRÉ. Poser ln 2 sur
        # l'axe aurait permis de comparer 3 × 0,69 à ln 8 sans rien savoir des
        # propriétés — l'écran aurait donné sa réponse. Il ne porte que la courbe, et
        # le rappel de la propriété MÈRE : la méthode, pas le résultat.
        M = self.miroir(centre=(-4.3, 0.0), cote=3.6, vmin=-1.2, vmax=7.0)
        self.add(M.ax, M.etiq, M.ln)
        rappel = self.gauche(self.lettres(self.t("ln(aⁿ) = n ln a", 30, GREY_A)),
                             -2.3, xmax=4.2)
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
        self.q_pause(pause, rebours, "04", t0, "A")
        return cartes, pause, rebours, M, rappel

    def reponse_1(self, cartes, pause, rebours, M, rappel):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ DANS UN ÉCRAN DE RÉPONSE, LA COLONNE DE DROITE APPARTIENT AUX CARTES.
        # Vu à la planche de E2, sur `04b` ET sur `07b` : trois lignes posées par
        # `col()` se sont écrites PAR-DESSUS les cartes B et C, qui restent à l'écran
        # pour montrer laquelle est la bonne. ⚠️ `BORDS=1` n'a rien dit — rien ne
        # dépassait du cadre — et `SERRE` non plus, parce que les cartes ne sont pas
        # dans le registre des textes. C'est un recouvrement, pas un débordement.
        # ⭐ La règle, pour les dix épisodes qui restent : dans un `*b-reponse`, tout
        # commentaire va à GAUCHE, et le rappel posé par l'écran de question s'efface.
        self.play(*self.m_effacer(M), FadeOut(rappel), run_time=0.3)
        # ⭐ LA PREUVE EST LA MÊME FIGURE QU'À `02`, SUR D'AUTRES NOMBRES : ln 2 posé
        # sur ln 4 tombe sur ln 8. ⛔ vmax = 9 : l'abscisse 8 doit entrer dans le cadre.
        M2 = self.miroir(centre=(-4.3, 0.95), cote=2.9, vmin=-1.4, vmax=9.0)
        self.add(M2.ax, M2.etiq, M2.ln)
        B = self.m_bout_a_bout(M2, 2, 4)
        self.au_mot("la puissance sort du logarithme en facteur")
        self.play(Create(B.h_a), Create(B.h_b), run_time=0.6)
        copie = B.h_a.copy()
        self.add(copie)
        self.play(Transform(copie, B.empile), run_time=0.8)
        self.play(Create(B.cible), run_time=0.5)
        self.au_fin("soit environ 2,08")
        e = self.gauche(self.lettres(self.t("ln 2 + ln 4 = ln 8 = 3 ln 2 ≈ 2,08",
                                            32, VERT_OK)), -1.45, xmax=6.1)
        self.play(FadeIn(e, scale=1.15))
        self.au_fin("ça donne environ 0,33")
        m1 = self.gauche(self.lettres(self.t("(ln 2)³ ≈ 0,33 : la puissance SUR le ln",
                                             28, ROUGE_ERREUR)), -2.25, xmax=6.1)
        self.play(FadeIn(m1))
        self.au_fin("c'est le logarithme de 9, pas celui de 8")
        m2 = self.gauche(self.lettres(self.t("2 ln 3 ≈ 2,20 : c'est ln 9, pas ln 8",
                                             28, ROUGE_ERREUR)), -2.90, xmax=6.1)
        self.play(FadeIn(m2))
        # ⭐ MARGE ALLONGEE DE +2.4 s LE 30/11, POUR LE TEMPS DE LECTURE.
        # Ce bloc de 12 mots tenait 2.32 s a l'ecran, soit 5.16 mots/s —
        # au-dessus du seuil de 3,0 de `temps-de-lecture-logarithme.py`. Il en
        # tient 4.72 maintenant, soit 2.54 mots/s.
        # ⛔⛔ ON ALLONGE LE TEMPS, ON NE RACCOURCIT PAS LE TEXTE : ce matin, sur
        # cette serie, 616 mots sur 1 431 ont ete coupes pour tenir une duree, et
        # le domaine `]0 ; +oo[` a disparu d'un ENONCE sans qu'un instrument le voie.
        # ⭐ Et c'est la marge de l'ECRAN, pas un repere avance : deplacer le repere
        # aurait coute zero seconde mais risquait un `AUDIT-AVANCE`, et c'est tres
        # exactement le remede qui avait cree ce defaut-la au § 12.4.
        self.attendre_voix(marge=2.9)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Compter les octaves", 40)
        self.play(Write(titre), run_time=0.5)
        self.au_mot("divisé par le logarithme de 2")
        f = self.lettres(self.t("n = ln(f / 110) ÷ ln 2", 46, BLEU_CALCUL))
        self.play(FadeIn(f.move_to(P(-0.4, 1.8))))
        self.au_mot("Pour 880 hertz")
        lignes = [("880 / 110 = 8", "le quotient fait 8"),
                  ("n = ln 8 ÷ ln 2", "logarithme de 8 divisé par logarithme de 2"),
                  ("n = 2,08 ÷ 0,69", "2,08 divisé par 0,69")]
        bloc = VGroup(*[self.t(s, 36) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, 0.1))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.au_fin("exactement 3")
        r = self.lettres(self.t("= 3 octaves, exactement", 40, VERT_OK))
        self.play(FadeIn(r.move_to(P(-0.4, -1.9)), scale=1.2))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)
        # ⭐⭐ LE PREMIER PIÈGE SE VOIT, IL NE SE LIT PAS : on empile ln 2 sur ln 3
        # (ça fait 1,79) et on le compare à la hauteur de la courbe en 5 (1,61).
        # L'empilement DÉPASSE la courbe, et le piège est démontré par la figure.
        M = self.miroir(centre=(-3.9, 0.0), cote=4.4, vmin=-1.2, vmax=7.0)
        self.add(M.ax, M.etiq, M.ln)
        self.au_mot("logarithme de a plus b n'est pas")
        b1 = self.pile([self.t("ln(a + b) ≠", 32, ROUGE_ERREUR),
                        self.t("ln a + ln b", 32, ROUGE_ERREUR)], 2.5)
        self.lettres(b1)
        self.play(FadeIn(b1))

        B = self.m_bout_a_bout(M, 2, 3)
        self.au_fin("environ 1,61")
        cinq = Line(M.ax.c2p(5, 0), M.ax.c2p(5, LN(5)), color=VERT_OK, stroke_width=7)
        self.sans_audit(cinq)
        self.play(Create(cinq), run_time=0.5)
        self.play(FadeIn(self.m_valeur_axe(M, "x", 5, "5", VERT_OK)), run_time=0.3)
        b2 = self.sous(self.t("ln 5 ≈ 1,61", 30, VERT_OK), b1)
        self.lettres(b2)
        self.play(FadeIn(b2))

        # ⛔⛔ « vaut environ 1,79 » est dit DEUX FOIS dans ce clip (pos 249 pour
        # ln 2 + ln 3, pos 400 pour ln 6). `au_fin` resout par `find` : la PREMIERE.
        # Elle est la bonne ici, par chance -- mais un mot change dans la voix et le
        # repere part sur l autre. L extrait est donc rendu UNIQUE. Aucun mot de voix
        # touche. (Trouve par manim/poste2/reperes-logarithme.py, pas a la relecture.)
        self.au_fin("logarithme de 3 vaut environ 1,79")
        self.play(Create(B.h_b), run_time=0.4)
        copie = B.h_a.copy()
        self.add(copie)
        self.play(Transform(copie, B.empile), run_time=0.8)
        b3 = self.sous(self.t("ln 2 + ln 3 ≈ 1,79", 30, ROUGE_ERREUR), b2)
        self.lettres(b3)
        self.play(FadeIn(b3))
        self.au_mot("Ce ne sont pas les mêmes nombres")
        b4 = self.sous(self.t("l'empilement DÉPASSE", 28, JAUNE_TITRE), b3)
        self.play(FadeIn(b4))

        self.au_fin("environ 0,76")
        b5 = self.sous(self.pile([self.t("et (ln 2)(ln 3) ≈ 0,76 :", 26, ROUGE_ERREUR),
                                  self.t("ln 6 ≈ 1,79, rien à voir", 26, ROUGE_ERREUR)],
                                 0), b4, buff=0.30)
        self.lettres(b5)
        self.play(FadeIn(b5))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⛔ Aucune hauteur marquée : poser ln 5 et ln(1/5) sur l'axe montrerait
        # qu'ils sont opposés, ce qui EST la réponse. L'écran porte la courbe et le
        # rappel de la propriété de l'inverse — la méthode.
        M = self.miroir(centre=(-4.4, 0.0), cote=3.5, vmin=-2.0, vmax=6.0)
        self.add(M.ax, M.etiq, M.ln)
        rappel = self.gauche(self.lettres(self.t("ln(1/a) = −ln a", 30, GREY_A)),
                             -2.3, xmax=4.2)
        self.play(FadeIn(rappel), run_time=0.3)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, kw.get("fs_enonce", 32))) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        # ⚠️ LES DEUX DERNIERS FAUX POSITIFS D'AUDIT DE LA SERIE, et ils ont la meme
        # cause : un NUMERATEUR que la voix ne lit pas comme un chiffre. L'ecran ecrit
        # « ln(1/5) » et « 1/ln 5 » ; la voix dit « logarithme de un cinquieme » et
        # « l'inverse de logarithme de 5 ». Le « 1 » n'est donc nulle part dans le
        # texte, et AUDIT=1 le signalait ABSENT. `lettres()` est exactement fait pour
        # ca : un nombre que la voix dit en toutes lettres et que l'ecran ecrit en
        # chiffres.
        # ⛔ LA CARTE SE TROUVE PAR SON TEXTE, JAMAIS PAR SON INDICE : la place de la
        # bonne reponse est TIREE (§ 7.2), donc `cartes[0]` n'est pas la carte A d'un
        # rendu a l'autre. Marquer un indice marquerait une carte au hasard.
        # ⭐ Et on ne marque QUE celle-la : passer tout le groupe `cartes` a `lettres`
        # eteindrait aussi le controle des « 5 », que la voix dit bien en chiffres.
        for f in cartes.get_family():
            if getattr(f, "text", None) and "1/ln" in f.text:
                self.lettres(f)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "C")
        return cartes, pause, rebours, M, rappel

    def reponse_2(self, cartes, pause, rebours, M, rappel):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔⛔ DANS UN ÉCRAN DE RÉPONSE, LA COLONNE DE DROITE APPARTIENT AUX CARTES.
        # Vu à la planche de E2, sur `04b` ET sur `07b` : trois lignes posées par
        # `col()` se sont écrites PAR-DESSUS les cartes B et C, qui restent à l'écran
        # pour montrer laquelle est la bonne. ⚠️ `BORDS=1` n'a rien dit — rien ne
        # dépassait du cadre — et `SERRE` non plus, parce que les cartes ne sont pas
        # dans le registre des textes. C'est un recouvrement, pas un débordement.
        # ⭐ La règle, pour les dix épisodes qui restent : dans un `*b-reponse`, tout
        # commentaire va à GAUCHE, et le rappel posé par l'écran de question s'efface.
        self.play(FadeOut(rappel), run_time=0.2)
        # ⭐ LES DEUX HAUTEURS SONT OPPOSÉES, ET ÇA SE VOIT : même longueur, de part
        # et d'autre de l'axe horizontal.
        self.au_fin("environ moins 1,61")
        h1 = Line(M.ax.c2p(5, 0), M.ax.c2p(5, LN(5)), color=VERT_OK, stroke_width=7)
        h2 = Line(M.ax.c2p(0.2, 0), M.ax.c2p(0.2, LN(0.2)), color=VERT_OK,
                  stroke_width=7)
        self.sans_audit(h1)
        self.sans_audit(h2)
        self.play(Create(h1), Create(h2), run_time=0.8)
        g = self.gauche(self.lettres(
            self.t("même longueur, de part et d'autre de l'axe", 28, VERT_OK)),
            -1.45, xmax=6.1)
        self.play(FadeIn(g))
        e = self.gauche(self.lettres(self.t("ln(1/5) = −ln 5 ≈ −1,61", 34, VERT_OK)),
                        -2.15, xmax=6.1)
        self.play(FadeIn(e, scale=1.15))
        self.au_fin("environ 0,62")
        m = self.gauche(self.lettres(
            self.t("A : 1/ln 5 ≈ 0,62 — l'inverse DU logarithme,", 26, ROUGE_ERREUR)),
            -2.70, xmax=6.3)
        m2 = self.gauche(self.lettres(
            self.t("pas le logarithme DE l'inverse", 26, ROUGE_ERREUR)),
            -3.15, xmax=6.3)
        self.play(FadeIn(m), FadeIn(m2))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        lignes = [("45 = 9 × 5", "45 égale 9 fois 5"),
                  ("ln 45 = ln 9 + ln 5          (produit)",
                   "logarithme de 9 plus logarithme de 5"),
                  ("9 = 3² , donc ln 9 = 2 ln 3     (puissance)",
                   "égale 2 logarithme de 3"),
                  ("ln 45 = 2 ln 3 + ln 5", "2 logarithme de 3 plus logarithme de 5")]
        bloc = VGroup(*[self.t(s, 32, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.32).move_to(P(-0.4, 0.5))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.au_mot("Une ligne, une propriété nommée")
        r = self.t("une ligne, une propriété NOMMÉE", 32, VERT_OK)
        self.play(FadeIn(r.move_to(P(-0.4, -2.0))))
        self.attendre_voix(marge=0.5)

    # ── 09 · le défi ────────────────────────────────────────────────────────

    def le_defi(self):
        self.clear()
        self.dire("09-defi")
        self.add_mascotte(scale=0.6)
        titre = self.t("À toi de jouer !", 46, JAUNE_TITRE).to_edge(UP, buff=0.5)
        self.play(Write(titre), run_time=0.5)
        self.au_mot("Écris logarithme de 12")
        q = self.lettres(self.t("ln 12 = ?", 56, BLEU_CALCUL))
        self.play(FadeIn(q.move_to(P(-0.3, 1.5))))
        self.au_mot("que logarithme de 2 et logarithme de 3")
        s = self.lettres(self.t("avec seulement  ln 2  et  ln 3", 36))
        self.play(FadeIn(s.move_to(P(-0.3, 0.3))))
        self.au_mot("commence par décomposer 12")
        ind = self.t("décompose 12 d'abord", 32, VERT_OK)
        self.play(FadeIn(ind.move_to(P(-0.3, -0.8))))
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
        lignes = [("12 = 4 × 3,  et  4 = 2²", "4 vaut 2 au carré"),
                  ("ln 12 = ln 4 + ln 3          (produit)",
                   "logarithme de 4 plus logarithme de 3"),
                  ("ln 4 = 2 ln 2                     (puissance)",
                   "égale 2 logarithme de 2"),
                  ("ln 12 = 2 ln 2 + ln 3",
                   "2 logarithme de 2 plus logarithme de 3")]
        bloc = VGroup(*[self.t(s, 32, larg=11.0) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.30).move_to(P(-0.4, 0.8))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.au_fin("ça fait environ 2,48")
        v = self.lettres(self.t("2 × 0,69 + 1,10 ≈ 2,48", 34, VERT_OK))
        self.play(FadeIn(v.move_to(P(-0.4, -1.5))))
        self.au_mot("Deux propriétés enchaînées")
        r = self.t("deux propriétés enchaînées, dans cet ordre", 30, JAUNE_TITRE)
        self.play(FadeIn(r.move_to(P(-0.4, -2.4))))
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
            "ln transforme un PRODUIT en SOMME : ln(ab) = ln a + ln b",
            "Les quatre autres propriétés sortent de celle-là",
            "Un quotient devient une différence, un inverse un opposé",
            "Une puissance devient un facteur : ln(aⁿ) = n ln a",
            "⛔ ln(a + b) et (ln a)(ln b) ne se simplifient JAMAIS",
        ])
        self.page_abonnement()
