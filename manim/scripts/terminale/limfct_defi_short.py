# limfct_defi_short.py
# EleveAI — Maths Tle spé — « Limites de fonctions », micro « Résoudre un exercice type bac » : le SHORT 9:16
# (ardoise), ceinture VERTE. Teddy, aquaculteur : N(t) = 800t/(t+4) tend vers 800 ; au bac on INTERPRÈTE
# (« à long terme, environ 800 poissons ») et l'asymptote s'écrit y = 800. Renvoie au paysage lim_defi.py (poste 2).
# Voix : manim/voix/terminale-lim-fct-defi-short.json.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/limfct_defi_short.py LimFctDefiShort
# HD (par la FILE seulement) : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/limfct_defi_short.py LimFctDefiShort -o eleveai-maths-terminale-lim-defi-short --media_dir manim/scripts/terminale/media-limfct-defi-short

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from limfct_commun import *  # noqa: E402,F401,F403
from limfct_commun import _muet  # noqa: E402

N = lambda t: 800 * t / (t + 4)  # noqa: E731
assert N(36) == 720 and 799 < N(1e5) < 800


class LimFctDefiShort(LimFctShort):
    fichier_marques = "limfct_defi_short_marques.json"
    nom_voix = "terminale-lim-fct-defi-short"
    titre_short = "Exercice type bac"
    metier = "Teddy, aquaculteur"
    _avant_choix = ()

    def q_montrer_choix(self, cartes):
        self.montrer(*self._avant_choix)
        super().q_montrer_choix(cartes)

    def construct(self):
        self.decor()
        self.entete()
        # ── 00 : l'accroche ────────────────────────────────────────────────
        self.nouvel_ecran_short("00-garde")
        a1 = self.tt("Teddy, aquaculteur", 36, ACCENT_FONCE, True).move_to(P(0, 1.85))
        a2 = self.lignes("Il élève des poissons", "dans un bassin.").move_to(P(0, 0.85))
        a3a = self.tt("Tu paries qu'un jour,", 32, ACCENT_FONCE, True)
        a3b = _muet(self.tt("il en aura 10 000 ?", 34, ACCENT_FONCE, True))   # l'audit ne lit pas « 10 000 » (espace) : calé à l'oreille
        a3 = VGroup(a3a, a3b).arrange(DOWN, buff=0.12).move_to(P(0, -1.0))
        self.montrer(("Teddy", a1, "pop"), ("il élève", a2), ("Tu paries", a3a), ("10 000", a3b, "pop"))
        self.attendre_voix(marge=0.3)
        # ── 01 : le modèle ────────────────────────────────────────────────
        self.nouvel_ecran_short("01-image")
        self.play(FadeOut(VGroup(a1, a2, a3)), run_time=0.3)
        f = self.F(r"N(t)=", r"\frac{800t}{t+4}", fs=30).move_to(P(-0.15, 1.95))
        g, ax = self.graphe((0, 60), (0, 1000), (-1.75, -3.45), (1.85, 0.3))
        mois = self.tt("t en mois", 22, GRIS_L).next_to(g.G(60, 0), UP, buff=0.1).shift(LEFT * 0.45)
        courbe = g.courbe(N, 0, 60, color=EAU, sw=5)
        pt = Dot(g.G(36, 720), radius=0.08, color=ACCENT)
        lab36a = self.tt("36 mois :", 24)
        lab36b = self.tt("720 poissons", 24, ACCENT_FONCE, True)
        lab36 = VGroup(lab36a, lab36b).arrange(DOWN, buff=0.06).next_to(g.G(36, 720), DOWN, buff=0.25)
        asy = self.pointille(g, 800, 0, 60)
        lim = self.cap(self.F(r"\lim_{t\to+\infty}N(t)=", r"\frac{800}{1}", r"=800", fs=28), 3.6).move_to(P(0, 0.95))
        self.au_mot("Le modèle")
        self.play(FadeIn(f[0]), FadeIn(ax), run_time=0.4)
        self.au_mot("800 t, sur")
        self.play(FadeIn(f[1]), Create(courbe), run_time=1.2)
        self.montrer(("t en mois", mois))
        self.au_mot("36 mois")
        self.play(FadeIn(pt, scale=1.5), FadeIn(lab36a), run_time=0.4)
        self.montrer(("720 poissons", lab36b, "pop"))
        self.au_mot("même degré")
        self.play(FadeIn(lim[0]), run_time=0.4)
        self.au_mot("800 sur 1")
        self.play(FadeIn(lim[1]), run_time=0.35)
        self.au_mot("donc 800")
        self.play(FadeIn(lim[2]), Create(asy), run_time=0.5)
        self.attendre_voix(marge=0.3)
        # ── 02 : la question ──────────────────────────────────────────────
        t0 = self.nouvel_ecran_short("02-question")
        self.play(FadeOut(VGroup(f, mois, ax, courbe, pt, lab36, asy)), lim.animate.move_to(P(0, 2.1)), run_time=0.4)
        q = self.tt("Au bac, on conclut :", 30, ENCRE, True).move_to(P(0, 1.3))
        self._avant_choix = [("Au bac", q)]
        cartes = self.cartes_short(["800 poissons\ndans 800 mois",
                                    [("l'asymptote", "asymptote"), ("x égale", self.F("x=800", fs=30))],
                                    "à long terme,\nvers 800 poissons"], fs=28)
        cartes.move_to(P(0, -1.45))
        _muet(cartes[0][1][1]), _muet(cartes[2][1][1])   # « 800 » y est redit, dit déjà plus haut : AUDIT-TARD sans objet
        tete, pause, rebours = self.question_short("02-question", t0, cartes, 2, y_tete=0.6)
        self._avant_choix = ()
        # ── 02b : la réponse ──────────────────────────────────────────────
        self.dire("02b-reponse")
        ok = self.q_reponse(cartes, 2, pause, rebours)
        r1 = self.sur_ligne(self.tt("asymptote", 28, VERT_L, True), self.F("y=800", fs=28, color=VERT_L), buff=0.18)
        self.cap(r1).move_to(P(0, -3.55))
        self.montrer(("Et l'asymptote", r1, "pop"))
        self.attendre_voix(marge=0.4)
        # ── 03 : la question en commentaire ───────────────────────────────
        self.dire("03-commentaire")
        self.play(FadeOut(VGroup(lim, tete, q, cartes, ok, r1)), run_time=0.35)
        e1 = self.tt("Et toi ?", 40, ACCENT_FONCE, True).move_to(P(0, 1.8))
        e2 = self.F(r"N(t)=\frac{1200t}{t+5}", fs=34).move_to(P(0, 0.6))
        e3 = self.tt("Vers combien de poissons ?", 30).move_to(P(0, -0.65))
        self.montrer(("Et toi", e1), ("avec 1200", e2, "pop"), ("vers combien", e3))
        appel_c = self.appel_commentaire(-2.0)
        self.attendre_voix(marge=0.4)
        # ── 04 : la fin ───────────────────────────────────────────────────
        self.fin_short("04-abonne", [e1, e2, e3, appel_c])
