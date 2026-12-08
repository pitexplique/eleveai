# python_lire_short.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 1 : le SHORT (9:16, ardoise), ceinture VERTE.
# La technicienne de piscine et le pH : `from math import *`, `print(log(10))` affiche environ 2,30, pas 1,
# car en Python log, c'est ln. Renvoie au paysage python_lire.py (Mathis, maraîcher), publié avant lui.
# Micro du coach : python_lire_algorithme. Socle : python_commun.py (PythonShort, cadre 4,5 × 8, largeur utile 3,9).
# Voix : manim/voix/terminale-python-lire-short.json (validée par Frédéric, 07/12) ; marques : python_lire_short_marques.json.
#
# Clé de voix → écran :
#   · 00-garde : titre, ceintures, la piscine, « Tu paries que c'est le logarithme décimal ? » ;
#   · 01-code : from math import *, print(log(10)) ; avec le log décimal, on lirait 1 ;
#   · 02-question / 02b-reponse : log(x), c'est… → B (ln x) ; 2.302585…, environ 2,30, pas 1 ; log10 ou ln x / ln 10 ;
#   · 03-commentaire : print(log(exp(5))) ? Réponds en commentaire ! ;
#   · 04-abonne : la fin du 26/11.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/python_lire_short.py PythonLireShort
# HD (par la FILE seulement) : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/python_lire_short.py PythonLireShort -o eleveai-maths-terminale-python-lire-short --media_dir manim/scripts/terminale/media-python-lire-short

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from python_commun import _muet  # noqa: E402

assert f"{math.log(10):.2f}" == "2.30" and str(math.log(10)).startswith("2.302585") and math.log10(10) == 1
assert abs(math.log(math.exp(5)) - 5) < 1e-12 and abs(math.log(10) / math.log(10) - 1) < 1e-12


class PythonLireShort(PythonShort):
    fichier_marques = "python_lire_short_marques.json"
    nom_voix = "terminale-python-lire-short"
    ceinture = "verte"
    titre_short = "log en Python"
    metier = "Technicienne de piscine"

    def cons(self, s, fs=30, color=EAU):
        return self.cap(_muet(Text(s, font="Consolas", font_size=fs, color=color)))

    def q_montrer_choix(self, cartes):
        """La ligne de question (« En Python, log(x), c'est : ») se montre au mot, entre « Question ! » et les cartes."""
        for it in getattr(self, "_q_lignes", None) or ():
            self.montrer(it)
        self._q_lignes = None
        super().q_montrer_choix(cartes)

    def appel_commentaire(self, y):
        """Celle du socle, sur DEUX lignes : sur une seule, la largeur utile de 3,9 la réduisait à un corps 24."""
        self.au_mot("Réponds en commentaire")
        appel = VGroup(self.tt("Réponds", 34, VERT_L, True), self.tt("en commentaire !", 34, VERT_L, True)).arrange(DOWN, buff=0.12)
        appel.move_to(P(0, y))
        self.play(FadeIn(appel, scale=0.7), run_time=0.4)
        self.insister(appel, 1.08)
        return appel

    def piscine(self):
        eau = Rectangle(width=3.2, height=0.9, fill_color=EAU, fill_opacity=0.45, stroke_color=ENCRE, stroke_width=3)
        vagues = VGroup(*[FunctionGraph(lambda x, d=d: 0.05 * math.sin(6 * x + d), x_range=[-1.45, 1.45], color=ENCRE,
                                        stroke_width=2, stroke_opacity=0.6).shift(UP * dy)
                          for d, dy in ((0, 0.2), (1.5, -0.05), (3, -0.28))])
        bord = Line(P(-1.75, 0.45), P(1.75, 0.45), color=ENCRE, stroke_width=5)
        tube = RoundedRectangle(width=0.26, height=0.8, corner_radius=0.12, stroke_color=ENCRE, stroke_width=3,
                                fill_color=ROUGE_L, fill_opacity=0.5).move_to(P(1.15, 0.95))
        ph = self.tt("pH", 28, ENCRE, True).next_to(tube, LEFT, buff=0.15)
        return VGroup(eau, vagues, bord, tube, ph)

    def construct(self):
        # ── 00 : l'accroche ────────────────────────────────────────────────
        self.nouvel_ecran("00-garde")
        tete = self.entete()
        a1 = VGroup(self.tt("Technicienne", 30, ENCRE, True), self.tt("de piscine", 30, ENCRE, True)).arrange(DOWN, buff=0.1).move_to(P(0, 2.0))
        self.montrer(("Une technicienne", a1))
        pis = self.piscine().move_to(P(0, 0.6))
        self.montrer(("de piscine", pis))
        b1 = VGroup(self.tt("Elle tape", 30), self.cons("log", 32)).arrange(RIGHT, buff=0.2).move_to(P(0, -0.65))
        b2 = self.tt("pour calculer un pH.", 30).move_to(P(0, -1.2))
        self.montrer(("tape log", b1), ("pour calculer", b2))
        acc = VGroup(self.tt("Tu paries que c'est le", 30, ACCENT_FONCE, True), self.tt("logarithme décimal ?", 30, ACCENT_FONCE, True))
        acc.arrange(DOWN, buff=0.12).move_to(P(0, -2.35))
        self.montrer(("Tu paries", acc, "pop"))
        self.attendre_voix(marge=0.4)

        # ── 01 : le code ───────────────────────────────────────────────────
        self.dire("01-code")
        self.play(FadeOut(VGroup(a1, pis, b1, b2, acc)), run_time=0.3)
        l1 = VGroup(self.tt("Le pH utilise le", 30), self.tt("logarithme décimal.", 30)).arrange(DOWN, buff=0.1).move_to(P(0, 1.95))
        self.montrer(("Le pH utilise", l1))
        code = self.code(["from math import *", "print(log(10))"], fs=30, larg=3.6).move_to(P(0, 0.45))   # cadre de 4,2 : le code à un corps 26
        self.au_mot("Elle écrit")
        self.poser_code(code)
        self.taper(code, [("from math import", 0), ("print de log", 1)])
        l3 = self.tt("Avec le log décimal,", 30).move_to(P(0, -0.95))
        l4 = self.tt("on lirait 1.", 30).move_to(P(0, -1.5))
        self.montrer(("Avec le logarithme", l3), ("1.", l4))
        self.attendre_voix(marge=0.4)

        # ── 02 : la question ───────────────────────────────────────────────
        t0 = self.nouvel_ecran_short("02-question")
        self.play(FadeOut(VGroup(l1, code, l3, l4)), run_time=0.3)
        q1 = self.tt("En Python,", 30, ENCRE, True).move_to(P(0, 1.45))
        q2 = VGroup(self.cons("log(x)", 30), self.tt("c'est :", 30, ENCRE, True)).arrange(RIGHT, buff=0.2).move_to(P(0, 0.95))
        self._q_lignes = [("En Python", q1), ("log de x, c'est", q2)]
        ca = VGroup(self.tt("le logarithme", 30), self.tt("décimal", 30)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        cartes = self.cartes_short([ca, self.F(r"\ln x", fs=32), self.F("e^{x}", fs=32)]).move_to(P(0, 0)).align_to(P(0, 0.55), UP)
        qt, pause, rebours = self.question_short("02-question", t0, cartes, 1, 2.1)

        # ── 02b : la réponse ───────────────────────────────────────────────
        self.dire("02b-reponse")
        ok = self.q_reponse(cartes, 1, pause, rebours)
        bonne = VGroup(cartes[1], ok)                  # la coche part AVEC sa carte (sinon elle restait jusqu'à la fin)
        self.play(FadeOut(VGroup(qt, q1, q2, cartes[0], cartes[2])), run_time=0.3)
        self.play(bonne.animate.move_to(P(0, 2.0)), run_time=0.3)
        pr = self.code(["print(log(10))"], fs=30, larg=3.5).move_to(P(0, 1.1))
        self.au_mot("log de 10 affiche")
        self.play(FadeIn(pr), run_time=0.3)
        sortie = self.console("2.302585…", fs=30, color=VERT_L)
        sortie.val._pas_audit = True               # la sortie de Python : point décimal, jamais dit tel quel
        self.cap(sortie).move_to(P(0, 0.25))
        self.montrer(("10 affiche", sortie))
        e_a = self.tt("environ 2,30,", 32, ACCENT_FONCE, True)
        e_b = self.tt("pas 1 !", 32, ACCENT_FONCE, True)
        env = self.cap(self.sur_ligne(e_a, (e_b, e_b[1]), buff=0.2)).move_to(P(0, -0.6))
        self.montrer(("2,30", env[0]), ("1. Pour", env[1], "pop"))
        php = self.tt("Pour le pH :", 30).move_to(P(0, -1.4))
        self.montrer(("Pour le pH", php))
        l10 = self.cons("log10(x)", 30)
        ou = self.tt("ou", 30, GRIS_L)
        fr = self.F(r"\dfrac{\ln x}{\ln 10}", fs=30)
        VGroup(l10, ou, fr).arrange(RIGHT, buff=0.25).move_to(P(0, -2.45))
        self.montrer(("log10", l10), ("ou ln de x", VGroup(ou, fr)))
        self.attendre_voix(marge=0.4)

        # ── 03 : la question en commentaire ────────────────────────────────
        self.dire("03-commentaire")
        self.play(FadeOut(VGroup(bonne, pr, sortie, env, php, l10, ou, fr)), run_time=0.3)
        e1 = self.tt("Et toi :", 36, ACCENT_FONCE, True).move_to(P(0, 1.95))
        e2 = self.tt("que s'affiche-t-il ?", 30).move_to(P(0, 1.35))
        self.montrer(("Et toi", e1), ("que s'affiche", e2))
        cc = self.code(["print(log(exp(5)))"], fs=30, larg=3.6).move_to(P(0, 0.35))
        self.au_mot("log de exp de 5")
        self.play(FadeIn(cc), run_time=0.35)
        appel = self.appel_commentaire(-1.2)

        # ── 04 : la fin ────────────────────────────────────────────────────
        self.fin_short("04-abonne", [e1, e2, cc, appel])
        del tete
