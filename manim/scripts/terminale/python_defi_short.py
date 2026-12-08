# python_defi_short.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 6 : le SHORT (9:16, 4,5 × 8), ceinture MARRON.
# « La boucle sans fin » — Chloé, apicultrice : N(t) = 30 + 20 e^(−0,2t) ne descend jamais sous 30 (sa limite).
# Micro du coach : python_defi. Renvoie au paysage python_defi.py (publié avant lui).
# Charte lycée (manim/CHARTE-LYCEE.md), ardoise. Socle : python_commun.py (PythonShort).
# Voix : manim/voix/terminale-python-defi-short.json ; marques : python_defi_short_marques.json.
#
# Clé de voix → écran :
#   · 00-garde : l'en-tête, la ruche en hiver, l'accroche « ne s'arrêtait jamais ? », « Tu paries ? » ;
#   · 01-code : N(t), u = 0 / while N(u) > 30: / u = u + 0.01 ; la courbe descend vers 30 (asymptote) ;
#   · 02/02b : question-pause 3 s (C : ne s'arrête jamais) ; le point court sur la courbe sans jamais atteindre 30 ;
#   · 03-commentaire : et avec un seuil à 31 ? (réponse : oui, vers u ≈ 14,98 = 5 ln 20 ; NON affichée) ;
#   · 04-abonne : la fin commune.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/python_defi_short.py PythonDefiShort
# HD (par la FILE seulement) : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/python_defi_short.py PythonDefiShort -o eleveai-maths-terminale-python-defi-short --media_dir manim/scripts/terminale/media-python-defi-short

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from python_commun import LS, PythonShort  # noqa: E402
from python_defi import abeille, ruche  # noqa: E402


def N(t):
    return 30 + 20 * math.exp(-0.2 * t)


def balayage(seuil, pas=0.01, maxi=10 ** 5):
    u, k = 0, 0
    while N(u) > seuil and k < maxi:
        u, k = u + pas, k + 1
    return u, k


assert N(0) == 50 and all(N(t) > 30 for t in range(0, 150))        # 02 : C (en maths, jamais sous 30)
assert balayage(30, maxi=10 ** 4)[1] == 10 ** 4                    # plus de 100 tours : B est faux
u31, _ = balayage(31)
assert 14.97 < u31 < 14.99                                          # 03 : avec 31, elle s'arrête (non affiché)


class PythonDefiShort(PythonShort):
    fichier_marques = "python_defi_short_marques.json"
    nom_voix = "terminale-python-defi-short"
    ceinture = "marron"
    titre_short = "La boucle sans fin"
    identite = "Algorithmique et Python · épisode 6 · Maths Tle spé"
    metier = "Chloé, apicultrice"

    def construct(self):
        # ── 00 ─────────────────────────────────────────────────────────────
        self.nouvel_ecran("00-garde")
        self.entete()
        r = ruche(1.0).move_to(P(0, 1.2))
        bs = VGroup(*[abeille(1.1).move_to(r.get_center() + P(dx, dy)) for dx, dy in ((1.25, 0.75), (-1.3, 0.45), (1.1, -0.35), (-0.9, 1.2))])
        self.au_mot("Une apicultrice")
        self.play(FadeIn(r, shift=UP * 0.1), FadeIn(bs), run_time=0.4)
        flocons = VGroup(*[Text("❄", font_size=30, color=GRIS_L).move_to(P(x, y)) for x, y in ((-1.6, 2.1), (1.75, 1.3), (-1.55, 0.3))])
        self.au_mot("en hiver")
        self.play(FadeIn(flocons, shift=DOWN * 0.15), FadeOut(bs[2:], shift=UP * 0.4), run_time=0.45)
        acc = VGroup(self.tt("Et si sa boucle Python", 30, ENCRE, True), self.tt("ne s'arrêtait jamais ?", 30, ACCENT_FONCE, True)).arrange(DOWN, buff=0.15)
        acc.move_to(P(0, -0.85))
        self.au_mot("Et si sa boucle")
        self.play(FadeIn(acc[0], shift=UP * 0.1), run_time=0.35)
        self.montrer(("ne s'arrêtait", acc[1]))
        pari = self.tt("Tu paries ?", 40, VERT_L, True).move_to(P(0, -2.4))
        self.montrer(("Tu paries", pari, "pop"))
        self.attendre_voix(marge=0.4)

        # ── 01 ─────────────────────────────────────────────────────────────
        self.nouvel_ecran_short("01-code")
        self.play(FadeOut(VGroup(r, bs[:2], flocons, acc, pari)), run_time=0.3)
        f = self.F("N(t)=", "30", "+20e^{-0{,}2t}", fs=34)
        self.cap(f).move_to(P(0, 2.05))   # 07/12 HD : à 2,15 l'exposant frôlait « Ceinture marron »
        leg1 = self.tt("en milliers d'abeilles,", 26, GRIS_L).move_to(P(0, 1.55))
        leg2 = self.tt("après t semaines", 26, GRIS_L).move_to(P(0, 1.18))
        self.montrer(("N de t", f[0]), ("en milliers", leg1), ("30, plus", f[1]), ("20 fois", f[2]), ("après t semaines", leg2))
        sous = self.sans_audit(self.tt("Sous 30 000 abeilles ?", 30, ACCENT_FONCE, True).move_to(P(0, 0.7)))
        self.montrer(("30 000", sous))
        c = self.code(["u = 0", "while N(u) > 30:", "    u = u + 0.01"], fs=30, larg=LS - 0.6)
        c.move_to(P(0, -0.5))   # 07/12 HD : à -0,35 le cadre touchait « Sous 30 000 abeilles ? »
        self.au_mot("u égale 0")
        self.poser_code(c)
        self.taper(c, [(None, 0), ("Tant que", 1), ("u égale u plus", 2)], rt=0.3)
        g = Graphe((0, 26), (0, 56), (-1.45, -3.55), (1.9, -1.65))
        ax = self.sans_audit(g.axes(sw=3, color=ENCRE))
        cb = g.courbe(N, 0, 25.5, ENCRE, 5)
        self.au_mot("descend")
        self.play(FadeIn(ax), Create(cb), run_time=1.0)
        asy = DashedLine(g.G(0, 30), g.G(26, 30), color=ROUGE_L, stroke_width=4, dash_length=0.1)
        l30 = Text("30", font_size=26, color=ROUGE_L, weight=BOLD).next_to(g.G(0, 30), LEFT, buff=0.12)
        self.au_mot("30.")
        self.play(Create(asy), FadeIn(l30), run_time=0.4)
        self.attendre_voix(marge=0.3)

        # ── 02 : la question ───────────────────────────────────────────────
        t0 = self.nouvel_ecran_short("02-question")
        self.play(FadeOut(VGroup(f, leg1, leg2, sous, ax, cb, asy, l30)), c.animate.move_to(P(0, 1.55)), run_time=0.4)

        def deux(l1, l2, e1, e2):
            m = VGroup(Text(l1, font_size=28, color=ENCRE), Text(l2, font_size=28, color=ENCRE)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
            m._etapes = [e1, e2]
            return m

        cartes = self.cartes_short([deux("s'arrête quand", "u vaut 30", "s'arrête", "30"),
                                    deux("s'arrête après", "100 tours", "s'arrête", "100"),
                                    deux("ne s'arrête", "jamais", "ne s'arrête", "jamais")], fs=30)
        cartes.move_to(P(0, -1.45))   # 07/12 HD : « Question ! » était caché sous le cadre du code
        tete, pause, rebours = self.question_short("02-question", t0, cartes, 2, 0.4)

        # ── 02b : la réponse, on VOIT la courbe ne jamais atteindre 30 ─────
        self.dire("02b-reponse")
        ok = self.q_reponse(cartes, 2, pause, rebours)
        pos = self.F(r"e^{-0{,}2t}", r">0", fs=34)
        pos.move_to(P(0, 0.2))   # 07/12 HD : à 0,75 l'exposant chevauchait le cadre du code
        g = Graphe((0, 26), (0, 56), (-1.45, -2.25), (1.9, -0.35))
        ax = self.sans_audit(g.axes(sw=3, color=ENCRE))
        cb = g.courbe(N, 0, 25.5, ENCRE, 5)
        asy = DashedLine(g.G(0, 30), g.G(26, 30), color=ROUGE_L, stroke_width=4, dash_length=0.1)
        l30 = Text("30", font_size=26, color=ROUGE_L, weight=BOLD).next_to(g.G(0, 30), LEFT, buff=0.12)
        self.au_mot("reste toujours")
        self.play(FadeOut(VGroup(tete, cartes, ok)), FadeIn(pos[0]), FadeIn(ax), FadeIn(cb), Create(asy), run_time=0.4)   # 07/12 HD : la coche restait seule jusqu'à la fin
        self.play(FadeIn(pos[1], scale=1.3), run_time=0.3)
        tt = ValueTracker(0)
        pt = always_redraw(lambda: Dot(g.G(tt.get_value(), N(tt.get_value())), radius=0.09, color=ACCENT))
        self.au_mot("la ruche ne descend")
        self.add(pt)
        self.play(tt.animate.set_value(25.5), run_time=1.55, rate_func=rate_functions.ease_out_sine)
        self.montrer(("30 000", l30))
        pt.clear_updaters()
        vrai = VGroup(self.F(r"N(u)>30", fs=30), self.tt("toujours vrai", 28, ROUGE_L)).arrange(RIGHT, buff=0.2)
        self.cap(vrai).move_to(P(0, -2.75))
        b = self.surligner(c, 1, color=ROUGE_L)
        self.montrer(("La condition", vrai))
        fin = self.tt("La boucle tourne sans fin.", 30, ROUGE_L, True).move_to(P(0, -3.35))
        self.montrer(("tourne sans fin", fin, "pop"))
        self.attendre_voix(marge=0.3)

        # ── 03 : le commentaire ────────────────────────────────────────────
        self.nouvel_ecran_short("03-commentaire")
        self.play(FadeOut(VGroup(pos, ax, cb, asy, l30, pt, vrai, fin, b)), run_time=0.3)

        q = VGroup(self.tt("Avec un seuil à 31,", 32, ENCRE, True), self.tt("la boucle s'arrête-t-elle ?", 30, ACCENT_FONCE, True)).arrange(DOWN, buff=0.15)
        q.move_to(P(0, 0.2))
        self.montrer(("31,", q[0]))
        self.au_mot("la boucle")
        self.remplir(c, 1, "while N(u) > 31:", accent="31", rt=0.35)
        self.montrer(("s'arrête-t-elle", q[1]))
        appel = self.appel_commentaire(-1.2)
        self.attendre_voix(marge=0.4)

        # ── 04 : la fin ────────────────────────────────────────────────────
        self.fin_short("04-abonne", [c, q, appel])
