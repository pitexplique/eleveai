# limfct_point_short.py
# EleveAI — Maths Tle spé — « Limites de fonctions », micro « Calculer une limite en un point » : le SHORT 9:16
# (ardoise), ceinture VERTE. Léa, maraîchère : remplir 120 L avec un débit d → 120/d minutes, qui s'envole
# quand d → 0⁺. Renvoie au paysage lim_point.py (poste 2). Voix : manim/voix/terminale-lim-fct-point-short.json.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/limfct_point_short.py LimFctPointShort
# HD (par la FILE seulement) : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/limfct_point_short.py LimFctPointShort -o eleveai-maths-terminale-lim-point-short --media_dir manim/scripts/terminale/media-limfct-point-short

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from limfct_commun import *  # noqa: E402,F401,F403
from limfct_commun import _muet  # noqa: E402

T = lambda d: 120 / d  # noqa: E731
assert T(10) == 12 and T(1) == 120 and abs(T(0.1) - 1200) < 1e-9


class LimFctPointShort(LimFctShort):
    fichier_marques = "limfct_point_short_marques.json"
    nom_voix = "terminale-lim-fct-point-short"
    titre_short = "Limite en un point"
    metier = "Léa, maraîchère"
    _avant_choix = ()

    def q_montrer_choix(self, cartes):
        self.montrer(*self._avant_choix)
        super().q_montrer_choix(cartes)

    def ligne_tab(self, gauche, droite, y):
        a = self.tt(gauche, 28)
        b = self.tt(droite, 28, ACCENT_FONCE, True)
        fl = self.F(r"\to", fs=28, color=GRIS_L)
        a.move_to(P(-0.75, y)).align_to(P(-0.25, 0), RIGHT)
        fl.move_to(P(0, y))
        b.move_to(P(0.75, y)).align_to(P(0.3, 0), LEFT)
        return a, fl, b

    def construct(self):
        self.decor()
        self.entete()
        # ── 00 : l'accroche ────────────────────────────────────────────────
        self.nouvel_ecran_short("00-garde")
        a1 = self.tt("Léa, maraîchère", 36, ACCENT_FONCE, True).move_to(P(0, 1.85))
        a2a = self.tt("Sa cuve d'arrosage :", 30)
        a2b = self.tt("120 litres", 30, ENCRE, True)
        a2 = VGroup(a2a, a2b).arrange(DOWN, buff=0.1).move_to(P(0, 0.85))
        a3 = self.lignes("Tu paries qu'un robinet", "qui goutte la remplit", "en une heure ?", fs=32, color=ACCENT_FONCE, bold=True).move_to(P(0, -1.25))
        self.montrer(("Léa", a1, "pop"), ("Sa cuve", a2a), ("120 litres", a2b), ("Tu paries", a3, "pop"))
        self.attendre_voix(marge=0.3)
        # ── 01 : le temps de remplissage ──────────────────────────────────
        self.nouvel_ecran_short("01-image")
        self.play(FadeOut(VGroup(a1, a2, a3)), run_time=0.3)
        f = self.F(r"\text{temps}=", r"\frac{120}{d}", r"\ \text{min}", fs=28).move_to(P(0, 1.9))
        r1 = self.ligne_tab("10 L/min", "12 min", 1.05)
        r2 = self.ligne_tab("1 L/min", "120 min", 0.5)
        r3 = self.ligne_tab("0,1 L/min", "1200 min", -0.05)
        g, ax = self.graphe((0, 10), (0, 160), (-1.75, -3.5), (1.85, -0.55))
        courbe = g.courbe(T, 0.75, 10, color=EAU, sw=5)
        nom_d = self.etiquette("d").next_to(g.G(10, 0), DOWN, buff=0.1)
        self.au_mot("débit de d")
        self.play(FadeIn(ax), FadeIn(nom_d), run_time=0.4)
        self.au_mot("120 sur d")
        self.play(FadeIn(f), Create(courbe), run_time=1.0)
        self.montrer(("À 10 litres", VGroup(r1[0], r1[1])), ("12 minutes", r1[2]),
                     ("À 1 litre", VGroup(r2[0], r2[1])), ("120 minutes", r2[2]),
                     ("À 0,1", VGroup(r3[0], r3[1])), ("1200 minutes", r3[2], "pop"))
        self.attendre_voix(marge=0.3)
        # ── 02 : la question ──────────────────────────────────────────────
        t0 = self.nouvel_ecran_short("02-question")
        self.play(FadeOut(VGroup(*r1, *r2, *r3, ax, nom_d, courbe)), f.animate.scale(0.8).move_to(P(0, 1.85)), run_time=0.4)
        qa = self.tt("Quand", 30, ENCRE, True)
        q1 = self.sur_ligne((qa, qa[1]), self.F(r"d\to0", fs=30), self.tt("avec", 30, ENCRE, True),
                            self.F(r"d>0,", fs=30), buff=0.15)
        q2 = self.tt("le temps tend vers :", 30, ENCRE, True)
        q = VGroup(self.cap(q1), q2).arrange(DOWN, aligned_edge=LEFT, buff=0.12).move_to(P(0, 0.95))
        self._avant_choix = [("Quand d", q)]
        cartes = self.cartes_short([self.F(r"+\infty", fs=30), self.F("0", fs=30), self.F("120", fs=30)])
        cartes.move_to(P(0, -1.5))
        tete, pause, rebours = self.question_short("02-question", t0, cartes, 0, y_tete=0.12)
        self._avant_choix = ()
        # ── 02b : la réponse ──────────────────────────────────────────────
        self.dire("02b-reponse")
        ok = self.q_reponse(cartes, 0, pause, rebours)
        rep = self.F(r"\lim_{d\to0^{+}}\frac{120}{d}=+\infty", fs=22).move_to(P(0, -3.04))
        self.au_mot("120 divisé")
        self.play(FadeIn(rep), run_time=0.4)
        fin = self.tt("Ça s'envole !", 26, ACCENT_FONCE, True).move_to(P(0, -3.62))
        self.montrer(("ça s'envole", fin, "pop"))
        self.attendre_voix(marge=0.4)
        # ── 03 : la question en commentaire ───────────────────────────────
        self.dire("03-commentaire")
        self.play(FadeOut(VGroup(f, tete, q, cartes, ok, rep, fin)), run_time=0.35)
        e1 = self.tt("Et toi ?", 40, ACCENT_FONCE, True).move_to(P(0, 1.8))
        e2 = self.F(r"\lim_{x\to4^{-}}\frac{1}{x-4}=\,?", fs=34).move_to(P(0, 0.55))
        e3 = self.lignes("x arrive par la gauche", fs=28, color=GRIS_L).move_to(P(0, -0.65))
        self.montrer(("Et toi", e1), ("1 sur x", e2, "pop"), ("par la gauche", e3))
        appel_c = self.appel_commentaire(-2.2)
        self.attendre_voix(marge=0.4)
        # ── 04 : la fin ───────────────────────────────────────────────────
        self.fin_short("04-abonne", [e1, e2, e3, appel_c])
