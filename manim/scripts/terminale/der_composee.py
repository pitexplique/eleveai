# der_composee.py
# EleveAI — Maths Tle spé — paysage « Combien de degrés perd-il par heure ? »
# (16:9), ceinture VERTE. Micro du coach : derivation_composee (notion
# derivation_fonction). Épisode 4 sur 8 de la série « DÉRIVATION ET VARIATIONS ».
# Centre : meteo-climat (liste fermée lib/videos/centres-interet.ts).
#
# ⭐⭐ POURQUOI CET ÉPISODE EST URGENT : `derivation_composee` est le prérequis de
#   `ln_deriver` et de `exp_deriver`, les deux micros des séries livrées cette
#   semaine — et il était VIDE. Trois renvois de remédiation y tombaient dans le
#   vide (§ 1 de REPRISE-derivation-terminale.md).
#
# Clé de voix → écran :
#   · 00-garde      : le titre, et la question des degrés par heure ;
#   · 01-situation  : Tom monte au Piton des Neiges — la PREMIÈRE pente (400 m/h,
#                     lue au triangle), et la seconde (−0,6 °C pour 100 m) ;
#   · 02-idee       : LA CHAÎNE altitude → température, et le nombre 2,4 fabriqué
#                     sous les yeux : les deux pentes se MULTIPLIENT, et les unités
#                     le disent (m/h × °C/m = °C/h) ;
#   · 03-theoreme   : F = u∘v, F ′ = v ′ × u ′(v), et les quatre cas du programme ;
#   · 04/04b        : question-pause n° 1 ((e³ˣ)′ → réponse C) ;
#   · 05-appliquer  : ((2x+1)⁵)′ = 10(2x+1)⁴, et le contrôle en x = 0 ;
#   · 06-piege      : le facteur intérieur oublié (deux tangentes comparées) ; et
#                     (ln 3x)′ = 1/x où le 3 se SIMPLIFIE — il ne disparaît pas ;
#   · 07/07b        : question-pause n° 2 (((x²+1)³)′ → réponse B) ;
#   · 08-rediger    : la copie, cinq lignes ;
#   · 09/09b        : le défi — e^(−2x) et √(4x+1) ;
#   · 10-finale / 11-abonne.
#
# ⭐ Le socle d'écran est dans manim/scripts/terminale/der_ecrans.py. ⛔ Une correction
#   d'OUTIL se fait là-bas, jamais recopiée ici.
# ⚠️ Bonne réponse : 04 → C, 07 → B (§ 4.5 de REPRISE-derivation-terminale.md).
# ⛔⛔ Écrire « ≤ » et « ≥ », jamais « ⩽ » ni « ⩾ » : le socle les REFUSE.
# ⭐ LES EXPOSANTS DE CET ÉPISODE SONT VÉRIFIÉS GLYPHE PAR GLYPHE : « ᵘ », « ˣ », « ³ »,
#   « ⁿ », « ⁻ », « ¹ », « ° », « ⟹ », « ∘ » rendent chacun UN vrai glyphe. Le test est
#   dans la note du dossier partagé : un tofu sort en CINQ submobjects (un rectangle de
#   20 points plus les quatre petits chiffres du code hexa), un vrai glyphe en un seul.
#
# ⚠️⚠️ DEUX ÉCRANS DE QUESTION, DEUX ARBITRAGES OPPOSÉS, ET C'EST VOULU :
#   · `04-question` ne montre PAS la règle. Elle donnerait la réponse mot pour mot :
#     la carte A est « e³ˣ, l'exponentielle est sa propre dérivée », et une ligne
#     « (eᵘ)′ = u ′ eᵘ » affichée là la réfute toute seule. La colonne de gauche dit
#     seulement que e³ˣ EST une composée, sans dire comment on la dérive ;
#   · `07-question` montre la règle (uⁿ)′ = n u ′ uⁿ⁻¹, et c'est l'arbitrage retenu
#     par `ln_deriver.py` pour la même situation : « l'écran porte la RÈGLE, jamais le
#     calcul ». Il reste à voir que u = x² + 1, que u ′ = 2x et que n = 3, et c'est
#     toute la question. ⭐ Sans la règle, l'écran demanderait de la réciter en plus de
#     l'appliquer — deux compétences pour une question.
#
# Rendu (⛔ JAMAIS de HD sans avoir regardé la planche -ql) :
#   MEDIA_SUFFIXE=-a bash manim/poste2/dry-derivation.sh e4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans import CompteARebours, EcransDer, P, XL
from charte import *

# ⭐ Les deux questions-pauses, exportées pour `manim/poste2/controler-derivation.py`.
# ⛔ Elles ne sont recopiées nulle part.
# ⭐⭐ LA BONNE RÉPONSE EST LA PLUS COURTE DES TROIS (§ 4.6) : les deux leurres portent
#   la fausse justification qu'un élève écrit vraiment — « l'exponentielle est sa
#   propre dérivée » (il oublie l'intérieur), « on multiplie par l'intérieur » (il met
#   u devant au lieu de u ′), « sans l'intérieur », « on garde juste l'intérieur ».
# ⛔⛔ TROIS cartes, jamais quatre : `zip("ABC", choix)` tronque EN SILENCE.
Q04 = (["La dérivée de e³ˣ vaut :"],
       [("e³ˣ, l'exponentielle", "est sa propre dérivée"),
        ("3x e³ˣ, on multiplie", "par l'intérieur"), ("3e³ˣ",)],
       {"fs_enonce": 32}, "C")

Q07 = (["La dérivée de (x² + 1)³ vaut :"],
       [("3(x² + 1)², sans", "l'intérieur"), ("6x(x² + 1)²",),
        ("2x(x² + 1)², on garde", "juste l'intérieur")],
       {"fs_enonce": 30}, "B")

# ⛔ Les valeurs AFFICHÉES sont calculées ici à la main, jamais lues sur `g_fp` :
# 400 × 0,006 = 2,4 ; ((2x+1)⁵)′ = 10(2x+1)⁴ et f ′(0) = 10 ; (e³ˣ)′(0) = 3 ;
# ((x²+1)³)′(1) = 6 × 4 = 24.
MONTEE = lambda t: 400.0 * float(t)
E3X = lambda x: float(np.exp(3.0 * float(x)))


class DerComposee(EcransDer):
    nom_voix = "terminale-der-composee"

    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_composee_marques.json"

    # ── 00 ──────────────────────────────────────────────────────────────────

    def page_de_garde(self):
        self.clear()
        self.dire("00-garde")
        self.add_mascotte(scale=0.8)
        titre = self.t("Une fonction dans une autre", 46, JAUNE_TITRE, larg=11.6)
        titre.to_edge(UP, buff=0.55)
        ident = self.t(self.identite, 26).next_to(titre, DOWN, buff=0.22)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2))
        # ⚠️ ANCRÉ SUR LE NOMBRE, PAS SUR LA PHRASE : une ligne qui porte un nombre
        # s'ancre sur CE nombre, sinon il est à l'écran avant d'être dit.
        self.au_fin("tous les 100 mètres")
        h = self.lettres(self.t("400 m par heure,  −0,6 °C par 100 m", 38,
                                ORANGE_RETENUE, larg=11.0))
        self.play(FadeIn(h.move_to(P(-0.6, 0.9))))
        self.au_mot("combien de degrés perd-il par heure")
        b = self.t("combien de degrés perd-il par heure ?", 44, BLEU_CALCUL,
                   larg=11.0)
        self.play(FadeIn(b.move_to(P(-0.6, -0.4)), shift=UP * 0.15))
        self.play(FadeIn(self.echelle().align_to(P(0, -3.45), DOWN)))
        self.attendre_voix(marge=0.5)

    # ── 01 ──────────────────────────────────────────────────────────────────

    def situation(self):
        self.clear()
        self.dire("01-situation")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La montée de Tom", 40)
        self.play(Write(titre), run_time=0.5)

        # ⚠️ CENTRE DÉCALÉ À −3,50 ET PAS À −3,70, ET C'EST LA LEÇON DE E2 : les
        # graduations « 400 / 800 / 1200 » font quatre caractères là où « 1 » en fait
        # un, et une étiquette de quatre caractères ne tient pas là où une de un
        # tenait. À −3,70, le bord gauche de « 1200 » partait à −6,78 pour une marge
        # qui s'arrête à 6,68 ; à −3,50 il part à −6,38.
        G = self.graphe(MONTEE, (-0.2, 3.3, 1), (-60, 1300, 200),
                        fp=lambda t: 400.0, centre=(-3.5, 0.0), w=5.0, h=4.2,
                        grad_x=(1, 2, 3), grad_y=(400, 800, 1200), trace=(0.0, 3.2))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.6)
        self.au_mot("son altitude gagne 400 mètres chaque heure")
        self.play(Create(G.cf), run_time=0.9)
        hh = self.t("t : heures", 24).next_to(G.ax.c2p(2.4, -60), DOWN, buff=0.40)
        mm = self.t("altitude (m)", 24, BLEU_CALCUL)
        mm.next_to(G.ax.c2p(0, 1260), RIGHT, buff=0.12)
        self.play(FadeIn(self.sans_audit(hh)), FadeIn(self.sans_audit(mm)))

        # ⭐⭐ LE GESTE DE LA SÉRIE, ET IL OUVRE L'ÉPISODE : +1 h à droite, +400 m en
        # haut. C'est la PREMIÈRE des deux pentes, et c'est elle qu'on sait déjà lire.
        self.au_fin("je monte de 400 mètres")
        self.play(FadeIn(self.g_triangle_pente(G, 1.0, 1.0, texte_dx="+1 h",
                                               texte_dy="+400 m", fs=20)),
                  run_time=0.6)
        self.au_mot("Voilà la première pente")
        b1 = self.pile([self.t("pente n° 1", 28, BLEU_CALCUL),
                        self.t("+400 m par heure", 28, BLEU_CALCUL)], 2.45)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐ LA SECONDE PENTE N'A PAS DE REPÈRE, ET C'EST EXPRÈS : elle ne dépend pas
        # du temps. La tracer dans le même repère laisserait croire qu'on lit deux
        # pentes sur la MÊME courbe, alors que tout l'épisode consiste à les relier.
        self.au_fin("qu'on s'élève de 100 mètres")
        b2 = self.sous(self.pile([self.t("pente n° 2", 28, VIOLET_ACCENT),
                                  self.t("−0,6 °C par 100 m", 28, VIOLET_ACCENT)], 0),
                       b1, buff=0.30)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_mot("sa température tombe-t-elle")
        b3 = self.sous(self.pile([self.t("pente demandée :", 28, JAUNE_TITRE),
                                  self.t("? °C par heure", 30, JAUNE_TITRE)], 0),
                       b2, buff=0.30)
        self.play(FadeIn(b3))
        self.attendre_voix(marge=0.5)

    # ── 02 ──────────────────────────────────────────────────────────────────

    def idee(self):
        self.clear()
        self.dire("02-idee")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La chaîne de Tom", 40)
        self.play(Write(titre), run_time=0.5)

        # ⛔ PAS DE REPÈRE SUR CET ÉCRAN, ET C'EST LE CŒUR DE L'ARBITRAGE : l'objet
        # n'est pas une courbe, c'est un ENCHAÎNEMENT. Une heure donne des mètres, les
        # mètres donnent des degrés. `chaine()` est le helper du socle fait pour ça,
        # et il est l'objet visuel de E3 : la série le reprend d'un épisode à l'autre.
        self.au_mot("En une heure, Tom gagne 400 mètres")
        c = self.chaine([("1 h", "val", WHITE),
                         ("× 400 m/h", "machine", BLEU_CALCUL),
                         ("400 m", "val", WHITE),
                         ("× 0,006 °C/m", "machine", VIOLET_ACCENT),
                         ("2,4 °C", "val", VERT_OK)], y=1.95, x=-0.4, larg=10.0)
        self.lettres(c)
        self.play(FadeIn(c, shift=RIGHT * 0.2), run_time=0.8)

        self.au_fin("quatre fois 0,6")
        e1 = self.lettres(self.t("0,6 × 4 = 2,4", 40, VIOLET_ACCENT))
        self.play(FadeIn(e1.move_to(P(-0.4, 0.75))))
        self.au_fin("2,4 degrés par heure")
        e2 = self.lettres(self.t("Tom perd 2,4 °C par heure", 36, VERT_OK))
        self.play(FadeIn(e2.move_to(P(-0.4, -0.15)), scale=1.1))

        # ⭐⭐ LA PHRASE QUI PORTE TOUT L'ÉPISODE, ET ELLE EST PHYSIQUE AVANT D'ÊTRE
        # ALGÉBRIQUE. ⚠️ Elle n'est PAS dans l'accroche de la vignette : le § 4.3 l'y
        # avait écartée parce qu'elle annonçait le geste trop tôt.
        self.au_mot("les deux pentes se sont MULTIPLIÉES")
        e3 = self.t("les deux pentes se MULTIPLIENT", 42, JAUNE_TITRE, larg=11.2)
        self.play(FadeIn(e3.move_to(P(-0.4, -1.15)), scale=1.1))

        self.au_fin("donnent des degrés par heure")
        e4 = self.t("m/h   ×   °C/m   =   °C/h", 36, ORANGE_RETENUE)
        self.play(FadeIn(e4.move_to(P(-0.4, -2.25))))
        self.attendre_voix(marge=0.5)

    # ── 03 ──────────────────────────────────────────────────────────────────

    def theoreme(self):
        self.clear()
        self.dire("03-theoreme")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("La règle", 42)
        self.play(Write(titre), run_time=0.5)

        # ⛔ PAS DE FIGURE ICI, ET C'EST LE MÊME ARBITRAGE QUE SUR E1 `03` : cet écran
        # porte six lignes de formules. Dans la colonne de droite (4,4 de large) elles
        # tomberaient à 18 px, illisibles sur un téléphone — et un bloc rapetissé ne
        # se voit nulle part ailleurs qu'à l'image. Elles prennent toute la largeur.
        self.au_fin("multiplié par u prime de v de x")
        d = VGroup(self.t("F(x) = u(v(x))", 36, JAUNE_TITRE),
                   self.t("F ′(x) = v ′(x) × u ′(v(x))", 36, JAUNE_TITRE))
        # ⛔⛔ y = 2,30 ET PAS 2,65 : à 2,65 ce bloc de deux lignes montait à 3,21 et
        # s'écrivait SUR le titre, dont `titre_ecran` pose le bas à 3,0
        # (`to_edge(UP, buff=0.45)` sur un cadre de 8 de haut). Les deux se recouvrent
        # aussi en x : le titre est centré sur −2,2 et ce bloc sur −0,4.
        # ⭐ Mesuré le 01/12 en regardant l'image. ⛔ Et rien ne le disait : les deux
        # objets sont chacun DANS le cadre, donc `BORDS=1` ne voit rien — c'est
        # exactement le cas que la docstring de `titre_ecran` raconte pour la colonne
        # de DROITE, à l'endroit qu'elle n'avait pas rencontré : la ligne du dessous.
        d.arrange(DOWN, aligned_edge=LEFT, buff=0.16).move_to(P(-0.4, 2.30))
        self.lettres(d)
        self.play(FadeIn(d))

        self.au_mot("on dérive la fonction EXTÉRIEURE")
        r = self.t("l'EXTÉRIEUR d'abord, puis × la dérivée de l'INTÉRIEUR", 30,
                   ORANGE_RETENUE, larg=11.2)
        self.play(FadeIn(r.move_to(P(-0.4, 1.35))))

        lignes = [("(eᵘ)′ = u ′ eᵘ", "est u prime fois e puissance u"),
                  ("(ln u)′ = u ′ / u", "est u prime divisé par u"),
                  ("(uⁿ)′ = n u ′ uⁿ⁻¹",
                   "est n fois u prime fois u puissance n moins 1"),
                  ("(√u)′ = u ′ / (2√u)", "est u prime divisé par 2 racine de u")]
        bloc = VGroup(*[self.t(s, 36, BLEU_CALCUL) for s, _ in lignes])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(P(-2.4, -0.75))
        self.lettres(bloc)
        for l, (_, mot) in zip(bloc, lignes):
            self.au_fin(mot)
            self.play(FadeIn(l, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.5)

    # ── 04 · question 1 ─────────────────────────────────────────────────────

    def question_1(self):
        self.clear()
        self.dire("04-question")
        self.add_mascotte(scale=0.5)
        # ⛔⛔ LA COLONNE DE GAUCHE NE PORTE PAS LA RÈGLE, ET C'EST MESURÉ SUR LES
        # CARTES : la carte A dit « l'exponentielle est sa propre dérivée », et une
        # ligne « (eᵘ)′ = u ′ eᵘ » affichée ici la réfuterait toute seule. Ce rappel
        # dit seulement que e³ˣ EST une composée — une information vraie, utile, et
        # qui ne trie aucune des trois cartes.
        # ⚠️ Un objet posé par `add()` AVANT le premier `play` n'est jamais audité :
        # il est déjà dans `self.mobjects` quand l'audit calcule son « avant ». C'est
        # ce qui rend ce rappel possible sans `AUDIT-AVANCE`.
        rappel = VGroup(self.t("Rappel", 30, GREY_A),
                        self.t("e³ˣ est une COMPOSÉE :", 28, BLEU_CALCUL),
                        self.t("on calcule 3x,", 28, VIOLET_ACCENT),
                        self.t("puis on prend l'exponentielle", 28, VIOLET_ACCENT))
        rappel.arrange(DOWN, aligned_edge=LEFT, buff=0.24)
        self.gauche(rappel, 0.7, xmax=1.8)
        self.add(rappel)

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
        return cartes, pause, rebours, rappel

    def reponse_1(self, cartes, pause, rebours, rappel):
        self.dire("04b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        # ⛔⛔ UN ÉCRAN DE RÉPONSE NE FAIT PAS DE `clear()` : il hérite de tout ce que
        # l'écran de question a posé. Sans cet effacement, les blocs de la réponse
        # s'écriraient PAR-DESSUS le rappel.
        self.play(FadeOut(rappel), run_time=0.3)
        self.au_fin("3 fois e puissance 3 x")
        g1 = self.gauche(self.lettres(self.t("u = 3x,   u ′ = 3", 36, BLEU_CALCUL)),
                         2.1, xmax=4.4)
        self.play(FadeIn(g1))
        g2 = self.gauche(self.lettres(self.t("(e³ˣ)′ = 3e³ˣ", 52, VERT_OK)), 1.0,
                         xmax=5.2)
        self.play(FadeIn(g2, scale=1.2))
        self.au_mot("oublie complètement l'intérieur")
        g3 = self.gauche(self.t("A oublie l'intérieur : l'erreur n° 1 du chapitre", 26,
                                ROUGE_ERREUR, larg=6.1), -0.3, xmax=6.2)
        self.lettres(g3)
        self.play(FadeIn(g3))
        self.au_mot("ce n'est pas u qui va devant")
        g4 = self.gauche(self.t("B met u devant, et c'est u ′ qu'il faut", 26,
                                ROUGE_ERREUR, larg=6.1), -1.4, xmax=6.2)
        self.play(FadeIn(g4))
        self.attendre_voix(marge=0.5)

    # ── 05 ──────────────────────────────────────────────────────────────────

    def appliquer(self):
        self.clear()
        self.dire("05-appliquer")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Un cas de bac", 40)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("la dérivée de (2 x plus 1) puissance 5")
        c = self.chaine([("x", "val", WHITE),
                         ("× 2, puis + 1", "machine", BLEU_CALCUL),
                         ("u = 2x + 1", "val", WHITE),
                         ("( )⁵", "machine", VIOLET_ACCENT),
                         ("u⁵", "val", VERT_OK)], y=2.05, x=-0.4, larg=10.0)
        self.lettres(c)
        self.play(FadeIn(c, shift=RIGHT * 0.2), run_time=0.8)

        self.au_fin("donc u prime égale 2")
        l1 = self.lettres(self.t("u = 2x + 1,    u ′ = 2,    n = 5", 36,
                                 BLEU_CALCUL))
        self.play(FadeIn(l1.move_to(P(-0.4, 0.95))))

        self.au_mot("La règle dit n fois u prime")
        l2 = self.lettres(self.t("(uⁿ)′ = n u ′ uⁿ⁻¹", 36, ORANGE_RETENUE))
        self.play(FadeIn(l2.move_to(P(-0.4, 0.05))))

        self.au_fin("5 fois 2 fait 10")
        l3 = self.lettres(self.t("= 5 × 2 × (2x + 1)⁴", 36, ORANGE_RETENUE))
        self.play(FadeIn(l3.move_to(P(-0.4, -0.85))))

        self.au_fin("10 fois (2 x plus 1) puissance 4")
        l4 = self.lettres(self.t("f ′(x) = 10(2x + 1)⁴", 44, VERT_OK))
        self.play(FadeIn(l4.move_to(P(-0.4, -1.75)), scale=1.15))

        # ⭐ LE CONTRÔLE SUR UN NOMBRE : c'est le réflexe que la série installe épisode
        # après épisode, et il coûte dix secondes sur une copie.
        self.au_fin("sa dérivée vaut 10")
        l5 = self.lettres(self.t("en x = 0 :   f(0) = 1   et   f ′(0) = 10", 28,
                                 JAUNE_TITRE))
        self.play(FadeIn(l5.move_to(P(-0.4, -2.65))))
        self.attendre_voix(marge=0.5)

    # ── 06 ──────────────────────────────────────────────────────────────────

    def piege(self):
        self.clear()
        self.dire("06-piege")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Le piège", 42, ROUGE_ERREUR)
        self.play(Write(titre), run_time=0.5)

        self.au_mot("on oublie le facteur intérieur")
        b1 = self.pile([self.t("(e³ˣ)′  ≠  e³ˣ", 30, ROUGE_ERREUR),
                        self.t("le facteur 3 manque", 26, ROUGE_ERREUR)], 2.52)
        self.lettres(b1)
        self.play(FadeIn(b1))

        # ⭐⭐ LES DEUX TANGENTES CÔTE À CÔTE, ET C'EST LA SEULE FAÇON DE RENDRE CETTE
        # ERREUR VISIBLE : l'ambre est la vraie (pente 3), la rouge est celle qu'on
        # aurait tracée en oubliant l'intérieur (pente 1). ⛔ `g_tangente` accepte une
        # `pente` forcée justement pour ça : dessiner une pente FAUSSE sans mentir sur
        # la fonction.
        # ⚠️ Le tracé s'arrête à 0,42 : e^(3 × 0,42) ≈ 3,53 pour une fenêtre à 3,6 —
        # au-delà, le garde `HORS-FENETRE` du socle crierait, à juste titre.
        G = self.graphe(E3X, (-0.85, 0.85, 1), (-0.3, 3.6, 1),
                        fp=lambda x: 3.0 * E3X(x), centre=(-4.3, -0.3), w=4.2, h=3.4,
                        grad_x=((0.5, "0,5"),), grad_y=(1, 3), trace=(-0.8, 0.42))
        self.play(Create(G.ax), FadeIn(G.etiq), run_time=0.4)
        self.play(Create(G.cf), run_time=0.7)
        self.play(FadeIn(self.g_etiq_courbe(G, "e³ˣ", x=0.30, fs=22)), run_time=0.3)
        self.play(Create(self.g_tangente(G, 0.0, demi=0.5)), run_time=0.5)
        self.play(Create(self.g_tangente(G, 0.0, demi=0.5, pente=1.0,
                                         color=ROUGE_ERREUR, sw=4)), run_time=0.5)
        self.play(FadeIn(self.g_pt(G, 0.0, 1.0, VERT_OK), scale=2), run_time=0.3)

        self.au_fin("et la fausse vaut 1")
        b2 = self.sous(self.pile([self.t("en x = 0 :", 26),
                                  self.t("vraie pente = 3", 26, ORANGE_RETENUE),
                                  self.t("fausse pente = 1", 26, ROUGE_ERREUR)], 0),
                       b1, buff=0.22)
        self.lettres(b2)
        self.play(FadeIn(b2))

        self.au_fin("c'est-à-dire 1 sur x")
        b3 = self.sous(self.pile([self.t("(ln 3x)′ = 3/(3x)", 28, VERT_OK),
                                  self.t("= 1/x", 28, VERT_OK)], 0), b2, buff=0.22)
        self.lettres(b3)
        self.play(FadeIn(b3))

        # ⭐⭐ « IL SE SIMPLIFIE » ET NON « IL DISPARAÎT », ET LA DIFFÉRENCE EST TOUTE
        # LA LEÇON : un élève qui retient « le facteur s'en va » écrira (ln(3x+1))′
        # = 1/(3x+1). Le contre-exemple est donc écrit à côté du cas simple.
        self.au_mot("il s'est SIMPLIFIÉ")
        b4 = self.sous(self.pile([self.t("le 3 se SIMPLIFIE,", 26, JAUNE_TITRE),
                                  self.t("il ne disparaît pas :", 26, JAUNE_TITRE),
                                  self.t("(ln(3x+1))′ = 3/(3x+1)", 26,
                                         JAUNE_TITRE)], 0), b3, buff=0.22)
        self.lettres(b4)
        self.play(FadeIn(b4))
        self.attendre_voix(marge=0.5)

    # ── 07 · question 2 ─────────────────────────────────────────────────────

    def question_2(self):
        self.clear()
        self.dire("07-question")
        self.add_mascotte(scale=0.5)
        # ⭐ L'ÉCRAN PORTE LA RÈGLE, JAMAIS LE CALCUL — l'arbitrage de `ln_deriver.py`
        # pour la même situation. Il reste à voir que u = x² + 1, que u ′ = 2x et que
        # n = 3, et c'est toute la question. ⚠️ Sans la règle, l'écran demanderait de
        # la réciter EN PLUS de l'appliquer : deux compétences pour une question, et
        # la seconde est celle qu'on veut mesurer.
        # ⛔ Pas de courbe : (x² + 1)³ vaut 8 en x = 1 et 1000 en x = 3, soit cent
        # fois la hauteur d'un cadre. Rien ne se lit sur ce dessin.
        regle = VGroup(self.t("La règle", 30, GREY_A),
                       self.t("(uⁿ)′ = n u ′ uⁿ⁻¹", 34, BLEU_CALCUL),
                       self.t("reste à trouver", 26, VIOLET_ACCENT),
                       self.t("u, u ′ et n", 28, VIOLET_ACCENT))
        regle.arrange(DOWN, aligned_edge=LEFT, buff=0.26)
        self.gauche(regle, 0.7, xmax=1.6)
        self.add(regle)

        t0 = self.renderer.time
        enonce, choix, kw, _ = Q07
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.t(s, kw.get("fs_enonce", 30)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_enonce"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.15), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "07", t0, "B")
        return cartes, pause, rebours, regle

    def reponse_2(self, cartes, pause, rebours, regle):
        self.dire("07b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        self.play(FadeOut(regle), run_time=0.3)

        self.au_fin("l'exposant n vaut 3")
        g1 = self.gauche(self.lettres(self.t("u = x² + 1,   u ′ = 2x,   n = 3", 32,
                                             BLEU_CALCUL)), 2.4, xmax=5.8)
        self.play(FadeIn(g1))
        self.au_fin("3 fois 2 x fait 6 x")
        g2 = self.gauche(self.lettres(self.t("= 3 × 2x × (x² + 1)²", 34,
                                             ORANGE_RETENUE)), 1.4, xmax=5.4)
        self.play(FadeIn(g2))
        self.au_fin("vaut 6 x fois (x au carré plus 1) au carré")
        g3 = self.gauche(self.lettres(self.t("f ′(x) = 6x(x² + 1)²", 42, VERT_OK)),
                         0.35, xmax=5.6)
        self.play(FadeIn(g3, scale=1.15))

        # ⭐ LE CONTRÔLE SUR UN NOMBRE SÉPARE LES TROIS CARTES : 24, 12 et 8. C'est le
        # réflexe que la série installe, et il vaut mieux qu'une règle récitée.
        self.au_fin("soit 24")
        g4 = self.gauche(self.lettres(self.t("en x = 1 :   f ′(1) = 6 × 4 = 24", 30,
                                             JAUNE_TITRE)), -0.7, xmax=6.2)
        self.play(FadeIn(g4))
        self.au_mot("donnerait 12")
        g5 = VGroup(self.t("A donnerait 12", 26, ROUGE_ERREUR),
                    self.t("C donnerait 8", 26, ROUGE_ERREUR))
        g5.arrange(DOWN, aligned_edge=LEFT, buff=0.18)
        self.lettres(g5)
        self.gauche(g5, -1.8, xmax=6.2)
        self.play(FadeIn(g5))
        self.attendre_voix(marge=0.5)

    # ── 08 ──────────────────────────────────────────────────────────────────

    def rediger(self):
        self.clear()
        self.dire("08-rediger")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Sur la copie", 42)
        self.play(Write(titre), run_time=0.5)
        # ⛔ Une ligne, un repère : sans cela les cinq lignes paraissent d'un coup,
        # et leurs symboles sont à l'écran plusieurs secondes avant d'être dits.
        lignes = [("je nomme l'intérieur u, puis je calcule u ′",
                   "je nomme l'intérieur u, puis je calcule u prime"),
                  ("(eᵘ)′ = u ′ eᵘ",
                   "e puissance u est u prime fois e puissance u"),
                  ("(ln u)′ = u ′ / u",
                   "de logarithme de u est u prime divisé par u"),
                  ("(uⁿ)′ = n u ′ uⁿ⁻¹",
                   "de u puissance n est n fois u prime fois u puissance n moins 1"),
                  ("(√u)′ = u ′ / (2√u)",
                   "de racine de u est u prime divisé par 2 racine de u")]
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
        self.au_mot("Deux composées")
        s = self.t("deux composées, et deux formules différentes", 32, GREY_A,
                   larg=11.0)
        self.play(FadeIn(s.move_to(P(-0.2, 1.9))))
        self.au_fin("e puissance moins 2 x")
        q1 = self.lettres(self.t("f(x) = e⁻²ˣ", 48, BLEU_CALCUL))
        self.play(FadeIn(q1.move_to(P(-0.2, 0.7))))
        self.au_fin("racine de 4 x plus 1")
        q2 = self.lettres(self.t("g(x) = √(4x + 1)", 48, VIOLET_ACCENT))
        self.play(FadeIn(q2.move_to(P(-0.2, -0.3))))
        self.au_mot("nommer l'intérieur avant de te lancer")
        q3 = self.t("nomme l'intérieur avant de calculer", 30, JAUNE_TITRE)
        self.play(FadeIn(q3.move_to(P(-0.2, -1.2))))
        reb = CompteARebours(5, r=0.34, fs=32).move_to(P(-0.2, -2.2))
        self.play(FadeIn(reb, scale=0.6), run_time=0.3)
        self.attendre_voix(marge=0.3)
        reb.jouer(self)

    def correction(self):
        self.clear()
        self.dire("09b-correction")
        self.add_mascotte(scale=0.5)
        titre = self.titre_ecran("Correction", 42, VERT_OK)
        self.play(Write(titre), run_time=0.5)

        self.au_fin("donc u prime vaut moins 2")
        g1 = self.gauche(self.pile([self.t("u = −2x", 30, BLEU_CALCUL),
                                    self.t("u ′ = −2", 30, BLEU_CALCUL)], 1.9), 1.9,
                         xmax=4.0)
        self.lettres(g1)
        self.play(FadeIn(g1))
        self.au_fin("moins 2 fois e puissance moins 2 x")
        r1 = self.gauche(self.lettres(self.t("f ′(x) = −2e⁻²ˣ", 40, VERT_OK)), 0.4,
                         xmax=5.0)
        self.play(FadeIn(r1, scale=1.15))

        self.au_fin("donc u prime vaut 4")
        g2 = self.pile([self.t("u = 4x + 1", 30, VIOLET_ACCENT),
                        self.t("u ′ = 4", 30, VIOLET_ACCENT)], 1.9)
        self.lettres(g2)
        self.play(FadeIn(g2))
        self.au_fin("4 divisé par 2 fait 2")
        r2 = self.sous(self.pile([self.t("g ′(x) = 4/(2√(4x+1))", 26, VERT_OK),
                                  self.t("= 2/√(4x + 1)", 30, VERT_OK)], 0), g2,
                       buff=0.34)
        self.lettres(r2)
        self.play(FadeIn(r2, scale=1.1))

        self.au_mot("pas parce qu'un 2 se simplifie toujours")
        b3 = self.gauche(self.t("le 2 du bas divise le 4 du haut : c'est le calcul qui "
                                "le permet", 26, JAUNE_TITRE, larg=11.2), -2.3,
                         xmax=6.2)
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
            "Deux variations qui se suivent : leurs deux pentes se MULTIPLIENT",
            "On nomme l'intérieur u, on calcule u ′, et u ′ se met DEVANT",
            "(eᵘ)′ = u ′ eᵘ    et    (ln u)′ = u ′ / u",
            "(uⁿ)′ = n u ′ uⁿ⁻¹    et    (√u)′ = u ′ / (2√u)",
            "Le facteur intérieur oublié est l'erreur la plus fréquente",
        ])
        self.page_abonnement()
