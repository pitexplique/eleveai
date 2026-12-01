# der_defi_short.py
# EleveAI — Maths Tle spé — SHORT « Un produit, un sommet » (9:16), ceinture BLANCHE.
# Micro : derivation_defi. Renvoie vers `terminale-der-defi`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/der_ecrans_short.py.
#
# ⭐⭐ LE PAYSAGE TRAITE 5t e^(−t/2), CE SHORT x e^(−x) — et c'est la règle du
# manifeste : le paysage ne rejoue jamais l'exemple de son short. Le défi du paysage
# est (x − 1)eˣ, son piège 5e^(−t/2)(1 − t) : aucun des trois ne se répète ici.
#
# ⚠️⚠️ L'ARBITRAGE DE CE SHORT, ET IL EST LE PLUS DÉLICAT DES HUIT : la question porte
# sur f ′(x), et l'image montre la MÊME fonction. Si l'image avait écrit la dérivée,
# la question aurait été répondue dix secondes avant d'être posée.
# ⭐ Donc l'image montre ce que le DESSIN donne, et rien de plus : la courbe, le
# sommet lu en x = 1, la tangente plate, la valeur 1/e. Elle finit en disant que le
# dessin ne démontre rien. La question demande alors le CALCUL qui le justifie, et
# `02b` vérifie que la dérivée s'annule bien là où le dessin montrait le sommet.
# ⭐⭐ C'est la signature de la série, et c'est la bonne place pour elle dans le
# dernier short : le dessin et la formule donnent le même nombre.
#
# ⛔⛔ LES QUATRE PIÈGES DU 9:16, payés d'avance par les séries précédentes :
#   1. le rendu `-ql` doit porter `-r 480,854`, sinon la toile fait 854 de LARGE sur
#      480 de haut (190 px par unité contre 60, facteur 3,2) : le repère devient une
#      ellipse ET LE RENDU RÉUSSIT ;
#   2. Manim range alors dans `854p15`, pas `480p15` (il nomme d'après la HAUTEUR) ;
#   3. en 9:16 le cadre fait 4,5 d'unités contre 14,22 en paysage : ⭐ un short ne met
#      pas sa légende DANS la figure, il la met dessous ;
#   4. ⛔ une TANGENTE y sort du cadre dès que sa pente dépasse 2 — ici elle vaut
#      ZÉRO, donc `g_tangente` lui laisse toute sa demi-longueur.
#
# ⚠️ LA FENÊTRE EST PETITE EN y, ET C'EST LA FONCTION QUI LE VEUT : x e^(−x) culmine à
#    0,368. Les graduations sont donc 0,2 et 0,4 — ⭐ et `plan_axes` les écrit à la
#    FRANÇAISE (virgule) parce qu'il passe par `nombre()` : « 0.2 » serait une faute
#    dans un cours de maths français, et aucun instrument ne le dirait.
#
# ⚠️ Bonne réponse : B (§ 4.5 de REPRISE-derivation-terminale.md).
# ⚠️ Le titre ne porte AUCUN chiffre : `entete` ne passe pas par `lettres()`, donc un
#    chiffre dans un titre de short est cherché dans la voix (correction payée par S3).
#
# Rendu : bash manim/poste2/dry-derivation.sh s8

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np

from manim import *

from der_ecrans_short import P, ShortDer
from charte import *

# ⭐ La bonne carte est la PLUS COURTE : les deux leurres portent leur fausse
# justification (« elle est sa propre dérivée », « on garde juste le moins »).
Q02 = (["Pour  f(x) = x e^(−x),", "f ′(x) vaut :"],
       [("e^(−x), elle est sa", "propre dérivée"), ("e^(−x)(1 − x)",),
        ("−e^(−x), on garde", "juste le moins")],
       {"fs_q": 26}, "B")

PROD = lambda x: float(x) * float(np.exp(-float(x)))


class DerDefiShort(ShortDer):
    nom_voix = "terminale-der-defi-short"

    # ⏳ Pas de WAV : la bannière de `dire()` annonce le repli à chaque rendu.
    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_defi_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Un produit, un sommet", fs=32)
        self.au_mot("et un sommet")
        self.play(FadeIn(self.para([("Un produit,", WHITE),
                                    ("une exponentielle,", WHITE),
                                    ("et un sommet", JAUNE_TITRE)], 0.7, fs=38),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : ce que le DESSIN donne, et rien de plus ─────────
        self.ouvrir("01-image")
        # ⚠️ Centre et côtés CHOISIS POUR LE 9:16 : la marge utile est x ∈ [−2,115 ;
        # 2,115], le badge des ceintures descend à ~2,60 (donc le haut du repère
        # s'arrête à 2,10), et le bas à −1,00 parce que la légende prend deux blocs
        # dessous.
        # ⚠️ Le tracé va jusqu'à 5,1 : x e^(−x) y vaut 0,031, et le maximum 0,368 pour
        # une fenêtre qui monte à 0,52.
        G = self.graphe(PROD, (-0.3, 5.2, 1), (-0.12, 0.52, 1),
                        fp=lambda x: float(np.exp(-float(x))) * (1.0 - float(x)),
                        centre=(0.0, 0.55), w=3.4, h=3.1, grad_x=(1, 4),
                        grad_y=(0.2, 0.4), trace=(0.0, 5.1))
        self.add(G.ax, G.etiq)
        self.au_mot("la courbe de x fois e puissance moins x")
        self.play(Create(G.cf), run_time=0.8)
        # ⭐ Le NOM reste sur sa courbe : sans lui l'élève n'a que la couleur, et un
        # short se regarde une fois.
        self.add(self.g_etiq_courbe(G, "x e^(−x)", x=2.6, fs=20))

        # ⭐⭐ LA TANGENTE PLATE EST CE QUE LE DESSIN DONNE. ⛔ Et c'est tout ce qu'il
        # donne : aucune écriture de la dérivée sur cet écran, sinon la question qui
        # suit serait répondue avant d'être posée.
        self.au_mot("il est en x égale 1")
        self.play(Create(self.g_tangente(G, 1.0, demi=1.0)), run_time=0.6)
        self.play(FadeIn(self.g_pt(G, 1.0, PROD(1.0), VERT_OK), scale=2),
                  run_time=0.3)

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        self.au_fin("environ 0,37")
        g = self.para([("sommet en x = 1", VERT_OK),
                       ("f(1) = 1/e ≈ 0,37", VERT_OK)], -1.70, fs=26)
        self.lettres(g)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)
        self.au_mot("il faut la dérivée")
        g2 = self.para([("mais le dessin", WHITE),
                        ("ne démontre rien", JAUNE_TITRE)], -2.55, fs=26)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, kw.get("fs_q", 28), larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_q"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "B")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 1, pause, rebours)
        # ⛔⛔ LA BANDE LIBRE SE MESURE, ELLE NE SE DEVINE PAS : −1,90 était écrit en
        # dur, et vu à l'image le 01/12 « f ′(x) = e^(−x)(1 − x) » était écrit SUR la
        # boîte C grisée. Explication complète dans `der_composee_ecrire_short.py`,
        # même écran — les quatre shorts de la série partageaient la faute.
        PLANCHER, SEUIL_LISIBLE = -2.95, 0.80

        def descendre(mob, toit):
            """Poser `mob` juste sous `toit`, et le faire TENIR dans la bande qui
            reste au-dessus de Ti-Margo.

            ⛔⛔ LA PREMIERE VERSION SE CONTENTAIT DE DESCENDRE, et les quatre shorts
            sont alors passes sous le plancher (−3,18 a −3,48 mesures au dry run) :
            corriger un encombrement en avait cree un autre, un cran plus bas. ⭐ Le
            garde a CRIE au lieu de laisser faire, et c'est pour ca qu'il existe.
            ⭐ La bande sous les cartes est ce qu'elle est : si le bloc n'y tient pas,
            il faut le REDUIRE. On le fait, et on DIT de combien — un rapetissement
            silencieux est exactement ce que `sous()` refuse de faire dans le socle
            paysage, pour la meme raison.
            ⚠️ Et on ne crie que si la reduction passe sous le seuil de LISIBILITE :
            a moins de 80 %, un texte de short devient difficile a lire sur un
            telephone, et c'est alors l'ECRAN qu'il faut reecrire, pas le texte qu'il
            faut rapetisser."""
            dispo = toit - PLANCHER
            haut = float(mob.height)
            if haut > dispo > 0:
                k = dispo / haut
                mob.scale(k)
                if k < SEUIL_LISIBLE:
                    print(f"BAS short : bloc reduit a {k:.0%} pour tenir dans "
                          f"{dispo:.2f} sous {toit:.2f} — sous le seuil de lisibilite",
                          flush=True)
                else:
                    print(f"⚠️ bande short : bloc reduit a {k:.0%} pour tenir "
                          f"dans {dispo:.2f} sous {toit:.2f}", flush=True)
            mob.shift(DOWN * (float(mob.get_top()[1]) - toit))
            return mob

        bas = min(float(c.get_bottom()[1]) for c in cartes)
        toit = bas - 0.22
        self.au_fin("fois 1 moins x")
        g1 = descendre(self.para([("f ′(x) = e^(−x)(1 − x)", VERT_OK),
                                  ("= 0  en  x = 1", VERT_OK)], -1.90, fs=26),
                       toit)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("Ni l'une ni l'autre ne s'annule jamais")
        # ⛔⛔ LE SECOND BLOC REMPLACE LE PREMIER, IL NE S'EMPILE PAS DESSOUS — et
        # c'est une MESURE qui l'impose, pas un gout. La bande libre sous les cartes,
        # mesurée au dry run sur les cinq shorts, vaut **0,04 à 0,46 unité** une fois
        # le premier bloc posé. Empiler le second dedans demandait de le réduire à
        # **11 %, 14 %, 19 %, 61 % et 74 %** : à ce point-là ce n'est plus un texte,
        # c'est une trace. Et le laisser à sa taille le faisait descendre à −3,48,
        # chez Ti-Margo.
        # ⭐ Les deux blocs sont SÉQUENTIELS dans la voix — l'explication, puis la
        # réfutation des deux autres cartes. Les montrer l'un APRÈS l'autre, à la même
        # place, ne coûte **aucun mot** et rend les deux lisibles. ⛔ C'est le seul
        # arbitrage qui ne demande ni de couper du texte ni de rapetisser : les deux
        # choses que cette maison refuse.
        # ⚠️ C'est un choix d'écriture, et il est réversible : si on veut les deux à
        # l'écran en même temps, il faut libérer de la place AU-DESSUS (effacer les
        # cartes perdantes), pas en dessous — il n'y en a pas.
        self.play(FadeOut(g1), run_time=0.25)
        g2 = descendre(self.para([("A et C ne s'annulent jamais :", ROUGE_ERREUR),
                                  ("donc pas de sommet", ROUGE_ERREUR)], -2.70,
                                 fs=22),
                       toit)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et le minimum", WHITE),
                          ("de x fois eˣ,", BLEU_CALCUL),
                          ("où est-il ?", JAUNE_TITRE)], y=1.3, fs=32)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
