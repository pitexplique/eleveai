# limfct_infini_short.py
# EleveAI — Maths Tle spé — « Limites de fonctions », micro « Calculer une limite en l'infini » : le SHORT 9:16
# (ardoise), ceinture VERTE. Yanis, boulanger : le coût d'une baguette (0,4x + 150)/x tend vers 0,4, pas vers 0.
# Renvoie au paysage lim_infini.py (poste 2). Voix : manim/voix/terminale-lim-fct-infini-short.json.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/limfct_infini_short.py LimFctInfiniShort
# HD (par la FILE seulement) : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/limfct_infini_short.py LimFctInfiniShort -o eleveai-maths-terminale-lim-infini-short --media_dir manim/scripts/terminale/media-limfct-infini-short

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from limfct_commun import *  # noqa: E402,F401,F403
from limfct_commun import _muet  # noqa: E402

C = lambda x: (0.4 * x + 150) / x  # noqa: E731
assert abs(C(1e9) - 0.4) < 1e-6 and abs(C(1000) - 0.55) < 1e-9


class LimFctInfiniShort(LimFctShort):
    fichier_marques = "limfct_infini_short_marques.json"
    nom_voix = "terminale-lim-fct-infini-short"
    titre_short = "Limite en l'infini"
    metier = "Yanis, boulanger"
    _avant_choix = ()

    def q_montrer_choix(self, cartes):
        self.montrer(*self._avant_choix)
        super().q_montrer_choix(cartes)

    def construct(self):
        self.decor()
        self.entete()
        # ── 00 : l'accroche ────────────────────────────────────────────────
        self.nouvel_ecran_short("00-garde")
        a1 = self.tt("Yanis, boulanger", 36, ACCENT_FONCE, True).move_to(P(0, 1.85))
        a2 = self.lignes("Plus il fait de baguettes,", "moins chacune lui coûte.").move_to(P(0, 0.85))
        a3 = self.lignes("Tu paries qu'à la fin,", "une baguette", "ne coûte plus rien ?", fs=34, color=ACCENT_FONCE, bold=True).move_to(P(0, -1.25))
        self.montrer(("Yanis", a1, "pop"), ("Plus il fait", a2), ("Tu paries", a3, "pop"))
        self.attendre_voix(marge=0.3)
        # ── 01 : le coût d'une baguette ───────────────────────────────────
        self.nouvel_ecran_short("01-image")
        self.play(FadeOut(VGroup(a1, a2, a3)), run_time=0.3)
        l1a, l1b = self.tt("Four et loyer :", 28), self.tt("150 € par jour", 28, ACCENT_FONCE, True)
        l1 = self.cap(self.sur_ligne(l1a, l1b, buff=0.15)).move_to(P(0, 2.0))
        l2a, l2b = self.tt("+ 0,40 €", 28, ACCENT_FONCE, True), self.tt("de farine par baguette", 28)
        l2 = self.sur_ligne((l2a, l2a[1]), l2b, buff=0.15)
        self.cap(l2).move_to(P(0, 1.5))
        f = self.F(r"C(x)=", r"\frac{0{,}4x+150}{x}", fs=32).move_to(P(0, 0.55))
        g, ax = self.graphe((0, 1000), (0, 2.4), (-1.85, -3.45), (1.85, -0.45))
        courbe = g.courbe(C, 75, 1000, color=EAU, sw=5)
        self.montrer(("Son four", l1a), ("150 euros", l1b), ("0,40 euro", l2a), ("de farine", l2b))
        self.au_mot("Pour x baguettes")
        self.play(FadeIn(f[0]), FadeIn(ax), run_time=0.4)
        self.au_mot("0,4 x plus")
        self.play(FadeIn(f[1]), Create(courbe), run_time=1.2)
        self.attendre_voix(marge=0.3)
        # ── 02 : la question ──────────────────────────────────────────────
        t0 = self.nouvel_ecran_short("02-question")
        self.play(FadeOut(VGroup(l1, l2, ax, courbe)), f.animate.scale(0.8).move_to(P(0, 1.85)), run_time=0.4)
        qa = self.tt("Quand", 30, ENCRE, True)
        q1 = self.sur_ligne((qa, qa[1]), self.F(r"x\to+\infty,", fs=30), buff=0.15)
        q2 = self.tt("ce coût tend vers :", 30, ENCRE, True)
        q = VGroup(q1, q2).arrange(DOWN, aligned_edge=LEFT, buff=0.08).move_to(P(0, 0.95))
        self._avant_choix = [("Quand x", q)]
        cartes = self.cartes_short([self.F("0", fs=30), self.F("150", fs=30), self.F("0{,}4", fs=30)])
        cartes.move_to(P(0, -1.5))
        tete, pause, rebours = self.question_short("02-question", t0, cartes, 2, y_tete=0.12)
        self._avant_choix = ()
        # ── 02b : la réponse ──────────────────────────────────────────────
        self.dire("02b-reponse")
        ok = self.q_reponse(cartes, 2, pause, rebours)
        r1 = self.F(r"0{,}4+\frac{150}{x}", r"\;\to\;0{,}4", fs=26).move_to(P(0, -3.12))
        self.au_mot("On coupe")
        self.play(FadeIn(r1[0]), run_time=0.4)
        self.au_mot("il reste")
        self.play(FadeIn(r1[1]), run_time=0.35)
        r2a, r2b = self.tt("Jamais moins de", 24, ACCENT_FONCE, True), self.tt("40 centimes !", 24, ACCENT_FONCE, True)
        r2 = self.cap(self.sur_ligne(r2a, r2b, buff=0.12)).move_to(P(0, -3.72))
        self.montrer(("Jamais", r2a), ("40 centimes", r2b, "pop"))
        self.attendre_voix(marge=0.4)
        # ── 03 : la question en commentaire ───────────────────────────────
        self.dire("03-commentaire")
        self.play(FadeOut(VGroup(f, tete, q, cartes, ok, r1, r2)), run_time=0.35)
        e1 = self.tt("Et toi ?", 40, ACCENT_FONCE, True).move_to(P(0, 1.8))
        e2 = self.F(r"\lim_{x\to+\infty}\frac{0{,}35x+200}{x}=\,?", fs=30).move_to(P(0, 0.55))
        self.cap(e2)
        e3 = self.tt("Vers quoi tend le coût ?", 30).move_to(P(0, -0.75))
        self.montrer(("Et toi", e1), ("avec 0,35", e2, "pop"), ("vers quoi", e3))
        appel_c = self.appel_commentaire(-2.2)
        self.attendre_voix(marge=0.4)
        # ── 04 : la fin ───────────────────────────────────────────────────
        self.fin_short("04-abonne", [e1, e2, e3, appel_c])
