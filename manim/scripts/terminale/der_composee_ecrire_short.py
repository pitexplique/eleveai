# der_composee_ecrire_short.py
# EleveAI — Maths Tle spé — SHORT « L'ordre des deux machines » (9:16), ceinture
# BLANCHE. Micro : composee_ecrire. Renvoie vers `terminale-der-composee-ecrire`.
#
# 6 clips : 00-accroche · 01-image · 02-question · 02b-reponse · 03-commentaire ·
# 04-abonne. Socle : manim/scripts/terminale/der_ecrans_short.py.
#
# ⭐ LE PAYSAGE PREND « +3 puis au carré » SUR 2 (25 contre 7) ; CE SHORT PREND
#   « ×2 puis +1 » SUR 5 (11 contre 12). ⭐⭐ Et l'écart choisi est VOLONTAIREMENT
#   petit : un élève qui voit 25 contre 7 se dit « j'aurais vu l'erreur ». Onze contre
#   douze, il ne l'aurait pas vue — et c'est exactement le cas qui coûte des points.
#
# ⛔ EN 9:16 UNE CHAÎNE DE CINQ ÉTAPES NE TIENT PAS : la marge utile fait 4,23 de
#   large, et cinq boîtes à 26 px en demandent plus de 9. Les deux chaînes sont donc
#   posées en TROIS étapes (départ, machine, machine, arrivée) et à 22 px, et c'est
#   `chaine` elle-même qui borne la largeur — ⚠️ elle RÉDUIT en silence, donc la cote
#   est écrite ici plutôt que devinée.
# ⚠️ Bonne réponse : A (§ 4.5 de REPRISE-derivation-terminale.md).
#
# Rendu : bash manim/poste2/dry-derivation.sh s3

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from manim import *

from der_ecrans_short import P, ShortDer
from charte import *

Q02 = (["f(x) = 3x,  g(x) = x + 2.", "Combien vaut  g∘f(1) ?"],
       [("5",), ("9, on applique", "g avant f"), ("3, on s'arrête à f",)],
       {"fs_q": 24}, "A")


class DerComposeeEcrireShort(ShortDer):
    nom_voix = "terminale-der-composee-ecrire-short"

    # WAV et marques faits le 01/12/2026, ⛔ -Debit -6 AUX DEUX ETAPES.
    fichier_marques = "der_composee_ecrire_short_marques.json"

    def construct(self):
        # ── 00 · l'accroche ────────────────────────────────────────────────
        self.ouvrir("00-accroche")
        # ⛔⛔ LE TITRE S'ECRIT « deux », PAS « 2 », ET C'EST L'AUDIT QUI L'A DIT.
        # `entete` ne passe PAS par `lettres()` : un chiffre dans un titre de short
        # est donc cherche dans la voix, et la voix dit « Deux machines ».
        # ⭐ La bonne correction n'est pas de desarmer l'audit, c'est d'ecrire ce que
        # la voix dit : l'ecran et la voix doivent dire la MEME chose, et c'est la
        # moitie de correction que la serie du logarithme avait d'abord oubliee
        # (son socle cherchait « Reponds » quand la voix disait « Dis-le »).
        # ⚠️ fs = 28 et pas 30 : « L'ordre des deux machines » fait 25 caracteres, et
        # `pose()` REDUIRAIT en silence pour tenir dans les 3,90 offerts.
        self.entete("L'ordre des deux machines", fs=28)
        self.au_mot("deux ordres possibles")
        self.play(FadeIn(self.para([("Deux machines,", WHITE),
                                    ("deux ordres.", JAUNE_TITRE),
                                    ("Et PAS le même", BLEU_CALCUL),
                                    ("résultat.", BLEU_CALCUL)], 0.7, fs=38),
                         shift=UP * 0.15), run_time=0.6)
        self.attendre_voix(marge=0.4)

        # ── 01 · l'image : les deux chaînes, l'une sous l'autre ────────────
        self.ouvrir("01-image")
        # ⭐ Les deux chaînes sont posées L'UNE SOUS L'AUTRE : c'est la comparaison
        # qui est le propos, et deux chaînes séparées ne se comparent pas.
        # ⚠️ `larg=4.0` : la marge utile du 9:16 s'arrête à 2,115 de chaque côté.
        self.au_fin("ce qui donne 11")
        c1 = self.chaine([("5", "val", WHITE), ("× 2", "machine", BLEU_CALCUL),
                          ("+ 1", "machine", VIOLET_ACCENT), ("11", "val", VERT_OK)],
                         y=1.35, x=0.0, larg=4.0, fs=22, buff=0.18)
        self.lettres(c1)
        self.play(FadeIn(c1, shift=RIGHT * 0.15), run_time=0.6)

        self.au_fin("ce qui donne 12")
        c2 = self.chaine([("5", "val", WHITE), ("+ 1", "machine", VIOLET_ACCENT),
                          ("× 2", "machine", BLEU_CALCUL), ("12", "val",
                                                            ORANGE_RETENUE)],
                         y=0.15, x=0.0, larg=4.0, fs=22, buff=0.18)
        self.lettres(c2)
        self.play(FadeIn(c2, shift=RIGHT * 0.15), run_time=0.6)

        self.au_fin("Onze et douze")
        g = self.para([("11  contre  12", JAUNE_TITRE)], -1.10, fs=36)
        self.lettres(g)
        self.play(FadeIn(g, scale=1.12), run_time=0.5)
        self.au_mot("celle qui agit en premier")
        g2 = self.para([("celle qui agit", WHITE),
                        ("en PREMIER", VERT_OK),
                        ("s'écrit à DROITE", VERT_OK)], -2.35, fs=28)
        self.play(FadeIn(g2, shift=UP * 0.12), run_time=0.5)
        self.attendre_voix(marge=0.4)

        # ── 02 · la question ───────────────────────────────────────────────
        self.ouvrir("02-question")
        t0 = self.renderer.time
        enonce, choix, kw, _ = Q02
        tete, q, cartes, pause, rebours = self.q_tete(
            [self.lettres(self.t(s, 24, larg=None)) for s in enonce],
            [c[0] if len(c) == 1 else self.choix2(*c) for c in choix],
            **{k: v for k, v in kw.items() if k != "fs_q"})
        self.play(FadeIn(tete), run_time=0.3)
        self.play(FadeIn(q, shift=UP * 0.12), run_time=0.4)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, "02", t0, "A")

        # ── 02b · la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        self.q_reponse(cartes, 0, pause, rebours)
        # ⛔⛔ LA BANDE LIBRE SOUS LES CARTES SE MESURE, ELLE NE SE DEVINE PAS — et
        # c'est la faute que les quatre shorts de cette série partageaient. Leur
        # commentaire disait « on ne devine pas sa cote : elle est mesurée », et la
        # cote était écrite EN DUR (−1,85 ici). Elle ne pouvait pas l'être : la pile
        # de cartes descend d'autant plus bas que les propositions ont de lignes, et
        # la proposition B d'ici en a deux. Mesuré le 01/12 en regardant l'image :
        # « f(1) = 3, puis g(3) = 5 » était écrit SUR la boîte C grisée.
        # ⛔ Ni les cinq contrôles ni les 14 familles du dry run ne le voyaient : une
        # carte n'est pas un bloc de texte au sens de `RECOUVREMENT`, et les deux
        # objets sont chacun dans le cadre, donc `BORDS=1` se tait.
        # ⭐ Le remède demande sa cote au MOBJECT que le socle a posé, au lieu de la
        # modéliser — leçon n° 6 du § 10.8 de la note. On ne descend que s'il le
        # faut : la cote d'origine reste bonne quand les cartes sont courtes.
        # ⚠️ Et le plancher est gardé : sous −2,95, on entre chez Ti-Margo.
        # ⛔ On n'emprunte PAS `EcransDer.sous()` : elle aligne à GAUCHE (les blocs
        # d'un short sont centrés) et son seuil Ti-Margo est celui du PAYSAGE (−2,15),
        # faux dans un cadre 9:16. Le déplacement est donc explicite et local.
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
        self.au_fin("on obtient 5")
        g1 = descendre(self.para([("f(1) = 3,", BLEU_CALCUL),
                                  ("puis g(3) = 5", VERT_OK)], -1.85, fs=28),
                       toit)
        self.lettres(g1)
        self.play(FadeIn(g1), run_time=0.4)
        self.au_mot("on avance vers la gauche")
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
        g2 = descendre(self.para([("on part de la DROITE", JAUNE_TITRE)], -2.70,
                                 fs=26),
                       toit)
        self.play(FadeIn(g2), run_time=0.4)
        self.attendre_voix(marge=0.4)

        # ── 03 · le commentaire ────────────────────────────────────────────
        self.commentaire("03-commentaire",
                         [("Et celle-là,", WHITE),
                          ("h(x) = √(x + 1)", BLEU_CALCUL),
                          ("tu la décomposes comment ?", JAUNE_TITRE)], y=1.3, fs=28)

        # ── 04 · l'abonnement ──────────────────────────────────────────────
        self.fin_short()
