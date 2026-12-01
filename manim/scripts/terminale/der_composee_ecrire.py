# der_composee_ecrire.py
# EleveAI — Maths Tle spé — paysage « Et si on échange les deux étapes ? » (16:9),
# ceinture VERTE. Micro du coach : composee_ecrire (notion derivation_fonction).
# Épisode 3 sur 8 de « DÉRIVATION ET VARIATIONS ».
# Centre : jeux-video (liste fermée lib/videos/centres-interet.ts, 15-18).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et la question de l'ordre ;
#   · 01-situation  : le score d'Enzo — 25 d'un côté, 7 de l'autre ;
#   · 02-idee       : ⭐⭐ LES DEUX CHAÎNES DE MACHINES, et l'écriture qui se lit de
#                     DROITE À GAUCHE ;
#   · 03-theoreme   : la définition, le domaine, et LA DÉCOMPOSITION ;
#   · 04/04b        : question-pause n° 1 (f∘g(1) avec 2x et x + 5 → réponse A) ;
#   · 05-appliquer  : décomposer (3x + 1)⁴, et h(1) = 256 ;
#   · 06-piege      : g∘f ≠ f∘g ; et LE DOMAINE de √(x − 2) ;
#   · 07/07b        : question-pause n° 2 ((ln x)² et ln(x²) en e → réponse C) ;
#   · 08-rediger    : la copie, quatre lignes ;
#   · 09/09b        : le défi — g∘f(3), f∘g(3), puis décomposer (2x − 5)³ ;
#   · 10-finale / 11-abonne.
#
# ⭐⭐ L'OBJET DE CET ÉPISODE EST `chaine` — des valeurs et des boîtes reliées par des
#   flèches. ⛔ ET IL Y A UNE RAISON DE NE PAS FAIRE DE FIGURE DE COURBE ICI : une
#   composée n'est pas une courbe, c'est un ENCHAÎNEMENT. Tracer x ↦ (x + 3)² à côté
#   de x ↦ x² + 3 montrerait deux courbes différentes — c'est vrai, mais ça ne dit pas
#   POURQUOI, et le pourquoi est l'ordre des deux machines. La chaîne le montre.
#
# ⚠️ Bonne réponse : 04 → A, 07 → C (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔ Les cas sont DISTINCTS : `02-idee` traite « +3 puis au carré » sur x = 2, `04`
#   traite (2x, x + 5) en 1, `05` décompose (3x + 1)⁴, `07` oppose (ln x)² et ln(x²),
#   et le short traite « ×2 puis +1 » sur 5.
#
# Rendu : bash manim/poste2/dry-derivation.sh e3

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans import CompteARebours, EcransDer, P, XL
from charte import *

Q04 = (["f(x) = 2x  et  g(x) = x + 5.", "Combien vaut  f∘g(1) ?"],
       [("12",), ("7, on applique", "f avant g"), ("6, on s'arrête à g",)],
       {"fs_enonce": 28}, "A")

Q07 = (["Pour x = e, combien valent", "(ln x)²  et  ln(x²) ?"],
       [("2 et 2, c'est la", "même composée"), ("1 et 1, le carré", "se promène"),
        ("1 et 2",)],
       {"fs_enonce": 28}, "C")


class DerComposeeEcrire(EcransDer):
    nom_voix = "terminale-der-composee-ecrire"

    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_composee_ecrire_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Composer deux fonctions", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        self.au_fin("met le score au carré")
        h = self.lettres(self.t("un bonus +3, et le score au carré", 38,
                                ORANGE_RETENUE, larg=11.0))
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_mot("si on échange les deux étapes")
        b = self.t("et si on échange les deux étapes ?", 44, BLEU_CALCUL, larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le score d'Enzo", 40)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("Son score de base vaut 2")
        base = self.lettres(self.t("score de base :  2", 36, JAUNE_TITRE))
        self.play(FadeIn(base.move_to(P(-0.4, 2.3))))

        # ⭐ LES DEUX CHEMINS, L'UN SOUS L'AUTRE : c'est la comparaison qui est le
        # propos, et deux chaînes posées loin l'une de l'autre ne se comparent pas.
        self.au_fin("5 au carré font 25")
        c1 = self.chaine([("2", "val", WHITE), ("+ 3", "machine", BLEU_CALCUL),
                          ("5", "val", WHITE), ("au carré", "machine", VIOLET_ACCENT),
                          ("25", "val", VERT_OK)], y=0.95, x=-0.4, larg=10.8)
        self.lettres(c1)
        self.play(FadeIn(c1, shift=RIGHT * 0.2), run_time=0.7)

        self.au_fin("4 plus 3 font 7")
        c2 = self.chaine([("2", "val", WHITE), ("au carré", "machine", VIOLET_ACCENT),
                          ("4", "val", WHITE), ("+ 3", "machine", BLEU_CALCUL),
                          ("7", "val", ROUGE_ERREUR)], y=-0.45, x=-0.4, larg=10.8)
        self.lettres(c2)
        self.play(FadeIn(c2, shift=RIGHT * 0.2), run_time=0.7)

        self.au_fin("sept de l'autre")
        ecart = self.lettres(self.t("25  contre  7", 48, JAUNE_TITRE))
        self.play(FadeIn(ecart.move_to(P(-0.4, -1.75)), scale=1.15))
        self.au_mot("une question de points")
        fin = self.t("mêmes étapes, même départ, autre résultat", 32, VERT_OK,
                     larg=11.0)
        self.play(FadeIn(fin.move_to(P(-0.4, -2.7))))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("On lit de droite à gauche", 38)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("l'étape qui met au carré")
        noms = VGroup(self.t("f : ajoute 3", 32, BLEU_CALCUL),
                      self.t("g : met au carré", 32, VIOLET_ACCENT))
        noms.arrange(RIGHT, buff=1.1).move_to(P(-0.4, 2.4))
        self.lettres(noms)
        self.play(FadeIn(noms))

        self.au_mot("f lui ajoute 3")
        c1 = self.chaine([("x", "val", WHITE), ("f", "machine", BLEU_CALCUL),
                          ("f(x)", "val", WHITE), ("g", "machine", VIOLET_ACCENT),
                          ("g(f(x))", "val", VERT_OK)], y=1.15, x=-0.4, larg=10.0)
        self.lettres(c1)
        self.play(FadeIn(c1, shift=RIGHT * 0.2), run_time=0.7)
        self.au_fin("on le lit : g rond f")
        e1 = self.lettres(self.t("g∘f :  f agit D'ABORD", 38, VERT_OK, larg=10.0))
        self.play(FadeIn(e1.move_to(P(-0.4, 0.25)), scale=1.1))

        # ⭐⭐ LA PHRASE QUI PORTE TOUT L'ÉPISODE.
        self.au_mot("est écrite EN DERNIER")
        e2 = self.t("celle qui agit en PREMIER s'écrit en DERNIER", 32, JAUNE_TITRE,
                    larg=11.2)
        self.play(FadeIn(e2.move_to(P(-0.4, -0.65))))

        self.au_mot("puis on ajoute 3")
        c2 = self.chaine([("x", "val", WHITE), ("g", "machine", VIOLET_ACCENT),
                          ("g(x)", "val", WHITE), ("f", "machine", BLEU_CALCUL),
                          ("f(g(x))", "val", ORANGE_RETENUE)], y=-1.7, x=-0.4,
                         larg=10.0)
        self.lettres(c2)
        self.play(FadeIn(c2, shift=RIGHT * 0.2), run_time=0.7)
        e3 = self.lettres(self.t("f∘g :  g agit d'abord", 32, ORANGE_RETENUE))
        self.play(FadeIn(e3.move_to(P(-0.4, -2.75))))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La définition, et la décomposition", 34)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("c'est g de f de x")
        d = self.lettres(self.t("g∘f(x) = g(f(x))", 48, VERT_OK))
        self.play(FadeIn(d.move_to(P(-0.4, 2.35)), scale=1.1))

        self.au_mot("un nombre que g accepte")
        b1 = self.gauche(self.pile([self.t("f(x) doit être", 28, ROUGE_ERREUR),
                                    self.t("accepté par g :", 28, ROUGE_ERREUR),
                                    self.t("√u  →  u ≥ 0", 26, ROUGE_ERREUR),
                                    self.t("ln u  →  u > 0", 26, ROUGE_ERREUR)], 0.3),
                         0.3, xmax=-0.4, x0=-6.4)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐ LA DÉCOMPOSITION : le geste inverse, et il se montre sur la chaîne.
        self.au_mot("DÉCOMPOSER")
        # ⛔⛔ n = 2, ET C'EST MESURE : « c'est g » est dans ce clip DEUX fois — pos 36
        # (« c'est g de f de x », la definition) et pos 545 (« Puis on met a la
        # puissance 4 : c'est g », la decomposition). `au_fin` prend n = 1 par defaut,
        # donc la PREMIERE : la chaine se posait a 4,13 s de clip alors que la voix en
        # etait a 30 s, et `au_pos` n'attend pas un instant deja passe -- la chaine
        # paraissait sur « DECOMPOSER », 18 s avant son mot.
        # ⚠️ `au_fin` n'a AUCUN garde d'ambiguite (AMBIGU n'existe que dans
        # `der_ecrans_short.py`, et seulement sur `au_mot`) : seul le RETARD du dry run
        # AVEC MARQUES l'a dit, 26,07 s.
        self.au_fin("c'est g", 2)
        c = self.chaine([("x", "val", WHITE), ("3x + 1", "machine", BLEU_CALCUL),
                         ("u", "val", WHITE), ("u⁴", "machine", VIOLET_ACCENT),
                         ("(3x + 1)⁴", "val", VERT_OK)], y=0.95, x=2.9, larg=6.6)
        self.lettres(c)
        self.play(FadeIn(c, shift=RIGHT * 0.2), run_time=0.7)
        self.au_fin("g de u égale u puissance 4")
        b2 = self.col(self.pile([self.t("f(x) = 3x + 1", 28, BLEU_CALCUL),
                                 self.t("g(u) = u⁴", 28, VIOLET_ACCENT)], 0), -0.6,
                      xl=1.0)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.au_mot("permettra de dériver")
        b3 = self.t("décomposer, c'est ce qui permettra de DÉRIVER", 30, JAUNE_TITRE,
                    larg=11.2)
        self.play(FadeIn(b3.move_to(P(-0.4, -2.6))))
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA FIGURE EST UNE CHAÎNE VIDE, ET C'EST LE SEUL CHOIX QUI NE DONNE RIEN.
        # Une chaîne remplie avec f et g dans l'ordre afficherait la réponse ; une
        # chaîne vide rappelle qu'il y a DEUX boîtes et une flèche, c'est-à-dire la
        # question elle-même. ⚠️ Les deux boîtes sont volontairement anonymes (« ? ») :
        # les nommer dans un ordre, même « f » puis « g », trierait les cartes.
        c = self.chaine([("1", "val", WHITE), ("?", "machine", GREY_A),
                         ("?", "machine", GREY_A), ("?", "val", GREY_A)],
                        y=0.0, x=-4.3, larg=4.0)
        self.lettres(c)
        self.add(c)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q04
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c2[0] if len(c2) == 1 else self.choix2(*c2) for c2 in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "04", t0, "A")
        return cartes, pause, rebours, c

    def reponse_1(self, cartes, pause, rebours, c):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔ La chaîne anonyme de la question est effacée : sans ça les lignes de
        # calcul s'écriraient par-dessus ses boîtes.
        self.play(FadeOut(c), run_time=0.3)
        self.au_mot("g agit d'abord")
        g1 = self.gauche(self.lettres(self.t("f∘g :  g d'abord", 36, VERT_OK)), 2.2,
                         xmax=5.2)
        self.play(FadeIn(g1))
        self.au_fin("qui le double : 12")
        g2 = self.gauche(self.pile([self.t("g(1) = 1 + 5 = 6", 32, VIOLET_ACCENT),
                                    self.t("f(6) = 2 × 6 = 12", 32, VERT_OK)], 0.9),
                         0.9, xmax=5.8)
        self.lettres(g2)
        self.play(FadeIn(g2))
        self.au_fin("g de 2 égale 7")
        g3 = self.gauche(self.pile([self.t("B calcule g∘f :", 26, ROUGE_ERREUR),
                                    self.t("f(1) = 2, puis g(2) = 7", 26,
                                           ROUGE_ERREUR)], 0), -1.0, xmax=6.2)
        self.lettres(g3)
        self.play(FadeIn(g3))
        self.au_mot("l'ordre devient visible")
        g4 = self.gauche(self.t("C s'arrête au milieu du chemin", 26, ROUGE_ERREUR,
                                larg=6.1), -2.1, xmax=6.2)
        self.play(FadeIn(g4))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Décomposer", 42)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("le tout à la puissance 4")
        h = self.lettres(self.t("h(x) = (3x + 1)⁴", 46, BLEU_CALCUL))
        self.play(FadeIn(h.move_to(P(-0.4, 2.3))))

        self.au_fin("ce qui donne 4")
        c = self.chaine([("1", "val", WHITE), ("3x + 1", "machine", BLEU_CALCUL),
                         ("4", "val", WHITE), ("u⁴", "machine", VIOLET_ACCENT),
                         ("256", "val", VERT_OK)], y=0.95, x=-0.4, larg=10.4)
        self.lettres(c)
        # ⚠️⚠️ `c.cases` ET PAS `c[0].cases` — les deux helpers de ce socle ne rendent
        # PAS la même forme, et c'est un piège payé ici : `chaine` pose ses attributs
        # sur le VGroup qu'elle rend, tandis que `rect_produit` rend
        # `VGroup(boite, cotes)` et met les siens sur `boite`, donc sur `R[0]`.
        # ⛔ L'erreur est un `AttributeError` au RENDU, pas à l'import : elle a coûté
        # un dry run (7 écrans sur 15). ⏳ À uniformiser le jour où le socle repart.
        self.play(FadeIn(c.cases[0]), FadeIn(c.fleches[0]),
                  FadeIn(c.cases[1]), FadeIn(c.fleches[1]),
                  FadeIn(c.cases[2]), run_time=0.6)
        self.au_fin("soit 256")
        self.play(FadeIn(c.fleches[2]), FadeIn(c.cases[3]),
                  FadeIn(c.fleches[3]), FadeIn(c.cases[4]), run_time=0.6)

        self.au_fin("g de u égale u puissance 4")
        b = self.pile([self.t("f(x) = 3x + 1", 32, BLEU_CALCUL),
                       self.t("g(u) = u⁴", 32, VIOLET_ACCENT),
                       self.t("h = g∘f", 32, VERT_OK)], -0.6, xl=4.2)
        self.lettres(b)
        self.play(FadeIn(b))
        self.au_mot("c'est toujours l'intérieur qu'on appelle f")
        fin = self.gauche(self.t("l'intérieur d'abord, et l'intérieur c'est f", 32,
                                 JAUNE_TITRE, larg=7.6), -1.6, xmax=3.6, x0=-6.2)
        self.play(FadeIn(fin))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("7 de l'autre")
        b1 = self.gauche(self.pile([self.t("g∘f  ≠  f∘g", 40, ROUGE_ERREUR),
                                    self.t("25  contre  7", 32, ROUGE_ERREUR)], 2.2),
                         2.2, xmax=-0.6, x0=-6.2)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐ LE DOMAINE, et il se voit : la courbe de √(x − 2) commence EN 2.
        self.au_mot("le DOMAINE")
        G = self.graphe(lambda x: float(np.sqrt(max(x - 2.0, 0.0))),
                        (0, 6.4, 1), (-0.6, 2.6, 1), centre=(2.9, 0.4), w=4.6, h=2.6,
                        grad_x=(2, 6), grad_y=(1, 2), trace=(2.0, 6.4))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.5)
        self.au_fin("doit être positif ou nul")
        self.play(Create(G.cf), run_time=0.8)
        self.play(FadeIn(self.g_etiq_courbe(G, "√(x − 2)", x=5.4)), run_time=0.3)
        self.au_fin("supérieur ou égal à 2")
        self.play(FadeIn(self.g_pt(G, 2.0, 0.0, ROUGE_ERREUR), scale=2.4),
                  run_time=0.4)
        b2 = self.gauche(self.pile([self.t("√(x − 2) :", 30),
                                    self.t("x − 2 ≥ 0", 30, BLEU_CALCUL),
                                    self.t("donc  x ≥ 2", 32, VERT_OK)], 0.1), 0.1,
                         xmax=-0.6, x0=-6.2)
        self.lettres(b2)
        self.play(FadeIn(b2))
        self.au_mot("perd tous ses points")
        b3 = self.gauche(self.pile([self.t("en x = 1 elle n'existe PAS :", 26,
                                           ROUGE_ERREUR),
                                    self.t("√(−1) n'est pas un réel", 26,
                                           ROUGE_ERREUR)], 0), -2.2, xmax=6.2,
                         x0=-6.2)
        self.lettres(b3)
        self.play(FadeIn(b3))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐⭐ AUCUNE FIGURE, ET C'EST MESURÉ : tracer x ↦ (ln x)² et x ↦ ln(x²) côte à
        # côte montrerait deux courbes différentes, donc réfuterait d'un coup d'œil la
        # carte A (« c'est la même composée ») ET la carte B. ⛔ L'écran donnerait sa
        # propre réponse, ce que la série TVI a payé une fois. Les deux courbes
        # arrivent en `07b`, où elles PROUVENT.
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 32)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            largeur=6.0, xl=0.6,
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "C")
        return cartes, pause, rebours, None

    def reponse_2(self, cartes, pause, rebours, _):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔ Les cartes occupent 6,0 à partir de x = 0,6 : la colonne de gauche
        # s'arrête AVANT x = 0,3, et pas à 6,2 comme ailleurs.
        self.au_fin("1 au carré vaut 1")
        g1 = self.gauche(self.pile([self.t("(ln e)² = 1² = 1", 30, BLEU_CALCUL),
                                    self.t("ln agit d'abord", 24, BLEU_CALCUL)], 2.2),
                         2.2, xmax=0.3, x0=-6.4)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("vaut 2")
        g2 = self.gauche(self.pile([self.t("ln(e²) = 2", 30, VIOLET_ACCENT),
                                    self.t("le carré agit d'abord", 24,
                                           VIOLET_ACCENT)], 0.6), 0.6, xmax=0.3,
                         x0=-6.4)
        self.lettres(g2)
        self.play(FadeIn(g2))
        self.au_fin("bien différentes")
        g3 = self.gauche(self.lettres(self.t("1  et  2", 46, VERT_OK)), -0.8,
                         xmax=0.3, x0=-6.4)
        self.play(FadeIn(g3, scale=1.2))
        self.au_mot("la notation le dit si on la lit de droite à gauche")
        g4 = self.gauche(self.pile([self.t("le carré DEDANS", 26, ROUGE_ERREUR),
                                    self.t("≠ le carré DEHORS", 26, ROUGE_ERREUR)], 0),
                         -2.2, xmax=0.3, x0=-6.4)
        self.play(FadeIn(g4))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        lignes = [("g∘f(x) = g(f(x)) :  on calcule l'intérieur d'abord.",
                   "on calcule l'intérieur d'abord"),
                  ("Décomposer :  f(x) = l'intérieur,  g(u) = ce qui suit.",
                   "puis g de u égale ce qu'on fait ensuite"),
                  ("On vérifie que f(x) appartient au domaine de g.",
                   "appartient bien au domaine de g"),
                  ("Celle qui agit en PREMIER s'écrit tout à DROITE.",
                   "s'écrit tout à droite")]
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
        self.au_fin("g de x égale x moins 1")
        s = self.lettres(self.t("f(x) = x²     et     g(x) = x − 1", 36, GREY_A))
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("puis f rond g de 3")
        q1 = self.lettres(self.t("1.  g∘f(3)   puis   f∘g(3)", 42, BLEU_CALCUL))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.6))))
        self.au_fin("le tout au cube")
        q2 = self.lettres(self.t("2.  décompose  h(x) = (2x − 5)³", 40,
                                 VIOLET_ACCENT))
        self.play(FadeIn(q2.move_to(P(-0.2, -0.5))))
        reb = CompteARebours(5, r=0.34, fs=32).move_to(P(-0.2, -1.8))
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("ce qui donne 8")
        c1 = self.chaine([("3", "val", WHITE), ("f : x²", "machine", BLEU_CALCUL),
                          ("9", "val", WHITE), ("g : −1", "machine", VIOLET_ACCENT),
                          ("8", "val", VERT_OK)], y=1.8, x=-0.4, larg=9.6)
        self.lettres(c1)
        self.play(FadeIn(c1, shift=RIGHT * 0.2), run_time=0.6)

        self.au_fin("ce qui donne 4")
        c2 = self.chaine([("3", "val", WHITE), ("g : −1", "machine", VIOLET_ACCENT),
                          ("2", "val", WHITE), ("f : x²", "machine", BLEU_CALCUL),
                          ("4", "val", VERT_OK)], y=0.5, x=-0.4, larg=9.6)
        self.lettres(c2)
        self.play(FadeIn(c2, shift=RIGHT * 0.2), run_time=0.6)
        self.au_fin("l'ordre change tout")
        e = self.lettres(self.t("8  contre  4", 40, JAUNE_TITRE))
        self.play(FadeIn(e.move_to(P(-0.4, -0.6)), scale=1.1))

        self.au_fin("g de u égale u au cube")
        b = self.gauche(self.pile([self.t("f(x) = 2x − 5", 30, BLEU_CALCUL),
                                   self.t("g(u) = u³", 30, VIOLET_ACCENT),
                                   self.t("h = g∘f", 30, VERT_OK)], -1.9), -1.9,
                        xmax=-0.8, x0=-5.4)
        self.lettres(b)
        self.play(FadeIn(b))
        self.au_mot("dans l'épisode qui suit")
        fin = self.gauche(self.t("c'est cette décomposition qui sert à DÉRIVER", 28,
                                 JAUNE_TITRE, larg=6.4), -1.9, xmax=6.2, x0=-0.2)
        self.play(FadeIn(fin))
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
            "g∘f(x) = g(f(x)) : on lit de droite à gauche",
            "Celle qui agit en PREMIER s'écrit en DERNIER",
            "Échanger les deux étapes change le résultat : 25 contre 7",
            "Décomposer, c'est demander ce qui se passe en premier",
            "Et la deuxième machine doit accepter ce que la première donne",
        ])
        self.page_abonnement()
