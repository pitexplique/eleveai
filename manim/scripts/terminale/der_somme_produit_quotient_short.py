# der_somme_produit_quotient_short.py
# EleveAI — Maths Tle spé — SHORT « Pourquoi deux termes ? » (9:16), ceinture
# BLANCHE. Micro : derivation_somme_produit_quotient. Renvoie vers
# `terminale-der-somme-produit-quotient`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/der_ecrans_short.py.
#
# ⭐⭐ LE RECTANGLE EST LE MÊME QUE CELUI DU PAYSAGE — c'est la décision de visuel de
# la série, comme le miroir l'était pour le logarithme — MAIS L'EXEMPLE EST AUTRE :
# le paysage dérive x² ln x, ce short dérive x eˣ. ⭐ Et il porte une chose que le
# paysage ne dit pas : **le petit carré de coin vaut u′ × v′**, c'est-à-dire
# exactement ce qu'on obtient en multipliant les deux dérivées. L'erreur du chapitre
# est donc « la seule chose qu'on avait le droit de jeter », et ça se VOIT.
#
# ⛔ Pas de repère sur cet écran : `rect_produit` ne vit pas dans un `graphe`, et c'est
#   voulu — graduer des axes ici ne dirait rien. Le dessin est une AIRE, pas une
#   courbe.
# ⚠️ Bonne réponse : C (§ 4.5 de REPRISE-derivation-terminale.md).
#
# Rendu : bash manim/poste2/dry-derivation.sh s2

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from manim import *

from der_ecrans_short import P, ShortDer
from charte import *

Q02 = (["La dérivée de x eˣ vaut :"],
       [("eˣ",), ("x eˣ, les deux se", "dérivent tout seuls"), ("eˣ + x eˣ",)],
       {}, "C")


class DerSommeProduitQuotientShort(ShortDer):
    nom_voix = "terminale-der-somme-produit-quotient-short"

    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_somme_produit_quotient_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        self.entete("Pourquoi deux termes ?", fs=30)
        self.au_mot("un rectangle qui grandit")
        self.play(FadeIn(self.para([("Un produit", WHITE),
                                    ("donne DEUX termes.", JAUNE_TITRE),
                                    ("La raison tient", WHITE),
                                    ("dans un rectangle", BLEU_CALCUL)], 0.7, fs=36),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : le rectangle qui gagne deux bandes ──────────────
        self.ouvrir("01-image")
        # ⚠️ k = 1,05 ET PAS 1,30 COMME EN PAYSAGE : la marge utile d'un 9:16 est
        # x ∈ [−2,115 ; 2,115], soit 4,23 de large contre 13,4 en paysage. Un
        # rectangle de 2,55 × 1,82 unités de données tient à k = 1,05 (2,68 de large)
        # et déborderait à 1,30 (3,32). ⭐ Le garde `HORS-CADRE` du socle le dirait,
        # mais il vaut mieux l'éviter que l'entendre.
        R = self.rect_produit(u=2.0, v=1.4, du=0.55, dv=0.42, centre=(0.0, 0.55),
                              k=1.05, fs=22)
        boite = R[0]
        self.au_fin("son aire vaut u fois v")
        self.play(FadeIn(boite.base), FadeIn(boite.cadre), FadeIn(boite.etiq_u),
                  FadeIn(boite.etiq_v), run_time=0.6)
        self.au_fin("sa hauteur est v")
        self.play(FadeIn(boite.bande_u), FadeIn(boite.etiq_du), run_time=0.5)
        self.au_fin("sa hauteur est v prime")
        self.play(FadeIn(boite.bande_v), FadeIn(boite.etiq_dv), run_time=0.5)
        self.au_mot("un petit carré de coin")
        self.play(FadeIn(boite.coin), run_time=0.4)

        # ⭐ LA LÉGENDE EST SOUS LA FIGURE, pas dedans (piège n° 3 du 9:16).
        self.au_fin("u prime v plus u v prime")
        # ⛔⛔ LA LEGENDE SE POSE SOUS LA FIGURE, MESUREE — pas a une ordonnee fixe.
        # A −1,80 elle laissait 0,43 d'unite au bloc suivant, qui devait se reduire a
        # 61 % pour tenir au-dessus de Ti-Margo. ⭐ Ici, contrairement aux quatre
        # autres shorts, les deux blocs doivent coexister : le second nomme le COIN de
        # la figure que le premier vient d'expliquer. On prend donc la place AU-DESSUS,
        # qui existe (le bas de la boite est vers −0,4), au lieu de serrer en dessous.
        g = self.para([("2 bandes,", ORANGE_RETENUE),
                       ("donc 2 termes :", ORANGE_RETENUE),
                       ("(u v)′ = u ′v + u v ′", VERT_OK)], -1.80, fs=30)
        g.shift(UP * max(0.0, (float(boite.base.get_bottom()[1]) - 0.30)
                         - float(g.get_top()[1])))
        self.lettres(g)
        self.play(FadeIn(g, shift=UP * 0.12), run_time=0.5)
        # ⭐⭐ LE COIN EST L'ERREUR DU CHAPITRE, ET ON LE MONTRE EN LE DÉSIGNANT.
        self.au_fin("fois v prime")
        self.play(self.sans_audit(boite.coin).animate.set_opacity(0.85), run_time=0.4)
        self.insister(boite.coin, 1.12)
        self.au_mot("le droit de jeter")
        # ⛔⛔ CE BLOC ENTRAIT CHEZ TI-MARGO. À −2,80 et fs 26, son bas tombait sous
        # −3,15 et la mascotte mordait « ce qu'on JETTE » — le « n » de « qu'on »
        # disparaissait sous sa tête. Vu à l'image le 01/12.
        # ⛔ Et la famille `BAS` comptait 0 sur cet épisode : son garde est dans
        # `EcransDer.sous()`, qui mesure la cote du bloc dans le repère, et ce bloc
        # ne passe pas par `sous()`. Un garde qui regarde ailleurs rend un zéro qui
        # ressemble à une bonne nouvelle.
        # ⭐ Le plancher est donc vérifié ICI, sur le mobject posé, et il CRIE au lieu
        # de rapetisser en silence.
        # ⛔⛔ ET LA PREMIERE CORRECTION A RATE : remonter le bloc l'a fait TOUCHER
        # celui du dessus (haut −2,34 contre un bas de −2,48 — mesure du dry run).
        # On ne gagne rien a deplacer un bloc dans une bande trop courte : il faut le
        # faire TENIR dedans, et dire de combien on l'a reduit.
        # ⚠️ On ne crie que sous le seuil de LISIBILITE : a moins de 80 %, un texte de
        # short devient dur a lire sur un telephone, et c'est l'ecran qu'il faut
        # reecrire, pas le texte qu'il faut rapetisser.
        PLANCHER, SEUIL_LISIBLE = -3.05, 0.80
        g2 = self.para([("le coin = u ′ × v ′ :", GREY_A),
                        ("ce qu'on JETTE", ROUGE_ERREUR)], -2.72, fs=24)
        toit = float(g.get_bottom()[1]) - 0.14
        dispo = toit - PLANCHER
        haut = float(g2.height)
        if haut > dispo > 0:
            k = dispo / haut
            g2.scale(k)
            if k < SEUIL_LISIBLE:
                print(f"BAS short : bloc reduit a {k:.0%} pour tenir dans "
                      f"{dispo:.2f} sous {toit:.2f} — sous le seuil de lisibilite",
                      flush=True)
            else:
                print(f"⚠️ bande short : bloc reduit a {k:.0%} pour tenir "
                      f"dans {dispo:.2f} sous {toit:.2f}", flush=True)
        g2.shift(DOWN * (float(g2.get_top()[1]) - toit))
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 30, larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix], **kw)
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "C")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 2, pause, rebours)
        self.au_fin("sa propre dérivée")
        g1 = self.para([("u = x,  u ′ = 1", BLEU_CALCUL),
                        ("v = eˣ,  v ′ = eˣ", VIOLET_ACCENT)], -1.85, fs=26)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_fin("le tout fois e puissance x")
        g2 = self.para([("eˣ + x eˣ = (1 + x) eˣ", VERT_OK)], -2.70, fs=26)
        self.lettres(g2)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et pour un quotient,", WHITE),
                          ("quel SIGNE", BLEU_CALCUL),
                          ("sépare les deux termes ?", JAUNE_TITRE)], y=1.3, fs=30)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
