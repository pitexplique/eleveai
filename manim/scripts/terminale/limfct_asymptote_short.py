# limfct_asymptote_short.py
# EleveAI — Maths Tle spé — « Limites de fonctions », micro « Identifier une asymptote à partir d'une limite » :
# le SHORT 9:16 (ardoise), ceinture VERTE. Noémie, pâtissière : T(t) = 22 + 158 e^(−0,05t) tend vers 22,
# asymptote y = 22 (pas x = 22). Renvoie au paysage lim_asymptote.py (poste 2).
# Voix : manim/voix/terminale-lim-fct-asymptote-short.json.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/limfct_asymptote_short.py LimFctAsymptoteShort
# HD (par la FILE seulement) : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/limfct_asymptote_short.py LimFctAsymptoteShort -o eleveai-maths-terminale-lim-asymptote-short --media_dir manim/scripts/terminale/media-limfct-asymptote-short

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from limfct_commun import *  # noqa: E402,F401,F403
from limfct_commun import _muet  # noqa: E402

TEMP = lambda t: 22 + 158 * math.exp(-0.05 * t)  # noqa: E731
assert TEMP(0) == 180 and 22 < TEMP(200) < 22.01


class LimFctAsymptoteShort(LimFctShort):
    fichier_marques = "limfct_asymptote_short_marques.json"
    nom_voix = "terminale-lim-fct-asymptote-short"
    titre_short = "Une asymptote"
    metier = "Noémie, pâtissière"
    _avant_choix = ()

    def q_montrer_choix(self, cartes):
        self.montrer(*self._avant_choix)
        super().q_montrer_choix(cartes)

    def construct(self):
        self.decor()
        self.entete()
        # ── 00 : l'accroche ────────────────────────────────────────────────
        self.nouvel_ecran_short("00-garde")
        a1 = self.tt("Noémie, pâtissière", 36, ACCENT_FONCE, True).move_to(P(0, 1.85))
        a2a = self.tt("Le gâteau sort du four", 30)
        a2b = self.tt("à 180 °C.", 30, ENCRE, True)
        a2 = VGroup(a2a, a2b).arrange(DOWN, buff=0.1).move_to(P(0, 0.85))
        a3a = self.lignes("Tu paries qu'en attendant", "assez, il descend", fs=32, color=ACCENT_FONCE, bold=True)
        a3b = self.tt("sous 20 °C ?", 32, ACCENT_FONCE, True)
        a3 = VGroup(a3a, a3b).arrange(DOWN, buff=0.1).move_to(P(0, -1.15))
        self.montrer(("Noémie", a1, "pop"), ("Son gâteau", a2a), ("180 degrés", a2b), ("Tu paries", a3a), ("20 degrés", a3b, "pop"))
        self.attendre_voix(marge=0.3)
        # ── 01 : la température ───────────────────────────────────────────
        self.nouvel_ecran_short("01-image")
        self.play(FadeOut(VGroup(a1, a2, a3)), run_time=0.3)
        f = self.cap(self.F(r"T(t)=", r"22+158\,e^{-0{,}05t}", fs=30)).move_to(P(0, 2.0))
        lim_e = self.F(r"e^{-0{,}05t}\to0", fs=30).move_to(P(0, 1.2))
        g, ax = self.graphe((0, 100), (0, 200), (-1.75, -3.45), (1.85, 0.45))
        courbe = g.courbe(TEMP, 0, 100, color=EAU, sw=5)
        nom_t = self.etiquette("t (min)").next_to(g.G(100, 0), UP, buff=0.1).shift(LEFT * 0.35)
        asy = self.pointille(g, 22, 0, 100)
        lab = _muet(self.tt("22 °C", 26, ACCENT_FONCE, True)).next_to(g.G(55, 22), UP, buff=0.12)
        cuisine = self.tt("la cuisine", 24, ACCENT_FONCE).next_to(lab, RIGHT, buff=0.15)
        self.au_mot("Sa température")
        self.play(FadeIn(f[0]), FadeIn(ax), FadeIn(nom_t), run_time=0.4)
        self.au_mot("22 plus 158")
        self.play(FadeIn(f[1]), Create(courbe), run_time=1.4)
        self.au_mot("Or e puissance")
        self.play(FadeIn(lim_e), run_time=0.4)
        self.au_mot("vers 22 degrés")
        self.play(Create(asy), FadeIn(lab), run_time=0.6)
        self.montrer(("celle de la cuisine", cuisine))
        self.attendre_voix(marge=0.3)
        # ── 02 : la question ──────────────────────────────────────────────
        t0 = self.nouvel_ecran_short("02-question")
        self.play(FadeOut(VGroup(lim_e, ax, nom_t, courbe, asy, lab, cuisine)), f.animate.move_to(P(0, 1.95)), run_time=0.4)
        q = self.lignes("L'asymptote de la courbe", "est la droite :", fs=30, bold=True).move_to(P(0, 0.95))
        self._avant_choix = [("L'asymptote", q)]
        cartes = self.cartes_short([self.F("x=22", fs=30), self.F("y=22", fs=30), self.F("y=180", fs=30)])
        cartes.move_to(P(0, -1.5))
        tete, pause, rebours = self.question_short("02-question", t0, cartes, 1, y_tete=0.12)
        self._avant_choix = ()
        # ── 02b : la réponse ──────────────────────────────────────────────
        self.dire("02b-reponse")
        ok = self.q_reponse(cartes, 1, pause, rebours)
        rep = self.F(r"\lim_{t\to+\infty}T(t)=22", fs=24).move_to(P(0, -3.08))
        self.au_mot("Une limite finie")
        self.play(FadeIn(rep), run_time=0.4)
        hz = self.tt("horizontale : y = …", 26, VERT_L, True).move_to(P(0, -3.62))
        self.montrer(("une horizontale s'écrit", hz, "pop"))
        self.attendre_voix(marge=0.4)
        # ── 03 : la question en commentaire ───────────────────────────────
        self.dire("03-commentaire")
        self.play(FadeOut(VGroup(f, tete, q, cartes, ok, rep, hz)), run_time=0.35)
        e1 = self.tt("Et toi ?", 40, ACCENT_FONCE, True).move_to(P(0, 1.8))
        e2a = self.tt("Cuisine à", 32)
        e2b = self.tt("25 °C :", 32, ENCRE, True)
        e2 = self.sur_ligne(e2a, e2b, buff=0.15).move_to(P(0, 0.65))
        e3 = self.tt("quelle asymptote ?", 34, ACCENT_FONCE, True).move_to(P(0, -0.3))
        self.montrer(("Et toi", e1), ("si la cuisine", e2a), ("25 degrés", e2b), ("quelle serait", e3, "pop"))
        appel_c = self.appel_commentaire(-1.8)
        self.attendre_voix(marge=0.4)
        # ── 04 : la fin ───────────────────────────────────────────────────
        self.fin_short("04-abonne", [e1, e2, e3, appel_c])
