# python_seuil_short.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 4 : le SHORT 9:16 (ardoise), ceinture BLEUE.
# « Un seuil au bac » : marche() renvoie 7… 7 quoi ? n compte des dizaines de minutes → 70 minutes.
# Renvoie au paysage python_seuil.py (Karim, plombier-chauffagiste), publié avant lui.
# Voix : manim/voix/terminale-python-seuil-short.json (validée par Frédéric).
#
# Clé de voix → écran :
#   · 00-garde : l'accroche « Tu paries que 7, c'est 7 minutes ? » ;
#   · 01-code : la pièce refroidit, n compte des dizaines de minutes, marche() renvoie 7 ;
#   · 02-question / 02b-reponse : A 7 min, B 17 min, C 70 min → C ;
#   · 03-commentaire : et en quarts d'heure ? « Réponds en commentaire ! » ;
#   · 04-abonne : la fin du 26/11.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/python_seuil_short.py PythonSeuilShort
# HD (par la FILE seulement) : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/python_seuil_short.py PythonSeuilShort -o eleveai-maths-terminale-python-seuil-short --media_dir manim/scripts/terminale/media-python-seuil-short

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from python_commun import _muet  # noqa: E402


def marche():
    n = 0
    u = 20
    while u >= 17:
        u = 0.95 * u + 0.5
        n = n + 1
    return n


assert marche() == 7 and 7 * 10 == 70 and 7 * 15 == 105


class PythonSeuilShort(PythonShort):
    fichier_marques = "python_seuil_short_marques.json"
    nom_voix = "terminale-python-seuil-short"
    ceinture = "bleue"
    titre_short = "Un seuil au bac"
    identite = "Algorithmique et Python · épisode 4 · Maths Tle spé"
    metier = "Karim, plombier-chauffagiste"
    _avant_choix = ()

    def q_montrer_choix(self, cartes):
        """La ligne de question, dite entre « Question ! » et « A : », puis les cartes."""
        self.montrer(*self._avant_choix)
        super().q_montrer_choix(cartes)

    def thermometre(self, x, y_bas, h=1.7, t_haut=20.0, tmin=8.0, tmax=22.0):
        tube = RoundedRectangle(width=0.3, height=h, corner_radius=0.15, stroke_color=ENCRE, stroke_width=3,
                                fill_color=CODE_FOND, fill_opacity=1).move_to(P(x, y_bas + 0.22 + h / 2))
        bulbe = Circle(radius=0.26, stroke_color=ENCRE, stroke_width=3, fill_color=ROUGE_L, fill_opacity=1).move_to(P(x, y_bas + 0.22))
        y0 = y_bas + 0.4
        Y = lambda T: y0 + (T - tmin) / (tmax - tmin) * (h - 0.4)  # noqa: E731
        colonne = Rectangle(width=0.14, height=Y(t_haut) - (y_bas + 0.22), fill_color=ROUGE_L, fill_opacity=1,
                            stroke_width=0).align_to(P(0, y_bas + 0.22), DOWN).set_x(x)
        g = VGroup(tube, colonne, bulbe)
        g.Y, g.colonne, g.bas = Y, colonne, y_bas + 0.22
        return g

    def construct(self):
        self.decor()
        self.entete()
        xg = -LS / 2
        # ── 00 : l'accroche ────────────────────────────────────────────────
        self.nouvel_ecran_short("00-garde")
        a1 = self.tt("Tu paries que", 36, ENCRE, True).move_to(P(0, 1.6))
        a2 = self.tt("7, c'est 7 minutes ?", 40, ACCENT_FONCE, True).move_to(P(0, 0.85))
        th0 = self.thermometre(0, -2.6, h=2.2)
        self.au_mot("Un seuil")
        self.play(FadeIn(th0), run_time=0.4)
        self.montrer(("Tu paries", a1), ("7, c'est", a2, "pop"))
        self.attendre_voix(marge=0.3)
        # ── 01 : la pièce refroidit, marche() renvoie 7 ───────────────────
        self.nouvel_ecran_short("01-code")
        self.play(FadeOut(VGroup(a1, a2, th0)), run_time=0.3)
        th = self.thermometre(0, -3.35, h=1.2)        # en bas (à droite, il cachait le texte) ; court : « se rallume. » le touchait
        l1 = self.tt("Une pièce refroidit.", 30).move_to(P(0, 1.95)).align_to(P(xg, 0), LEFT)
        self.montrer(("Une pièce", VGroup(l1, th)))
        self.au_mot("refroidit")
        self.play(th.colonne.animate.stretch_to_fit_height(th.Y(16.8) - th.bas, about_edge=DOWN), run_time=1.0)
        l2 = VGroup(VGroup(Text("n", font="Consolas", font_size=32, color=EAU, weight=BOLD), self.tt("compte des", 30)).arrange(RIGHT, buff=0.15),
                    self.tt("dizaines de minutes.", 30)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        l2.move_to(P(0, 1.05)).align_to(P(xg, 0), LEFT)
        self.montrer(("n compte", l2))
        appel = Text("marche()", font="Consolas", font_size=32, color=ENCRE).move_to(P(0, -0.1)).align_to(P(xg, 0), LEFT)   # plus bas : collait à « minutes. »
        self.montrer(("Le programme marche", appel))
        sortie = self.console("7", fs=32).next_to(appel, RIGHT, buff=0.3)
        self.montrer(("7 : c'est", sortie, "pop"))
        l3 = VGroup(self.tt("c'est quand le chauffage", 30), self.tt("se rallume.", 30, ACCENT_FONCE, True)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        l3.move_to(P(0, -1.1)).align_to(P(xg, 0), LEFT)
        self.montrer(("c'est quand", l3))
        self.attendre_voix(marge=0.3)
        # ── 02 : la question ──────────────────────────────────────────────
        t0 = self.nouvel_ecran_short("02-question")
        haut = VGroup(appel, sortie)
        self.play(FadeOut(VGroup(l1, th, l2, l3)), haut.animate.move_to(P(0, 2.1)), run_time=0.4)
        q = VGroup(self.tt("Le chauffage se rallume", 30, ENCRE, True), self.tt("au bout de :", 30, ENCRE, True)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        q.move_to(P(0, 0.7)).align_to(P(xg, 0), LEFT)
        self._avant_choix = [("Le chauffage", q)]
        cartes = self.cartes_short(["7 minutes", "17 minutes", "70 minutes"])
        cartes.move_to(P(0, -1.25))
        tete, pause, rebours = self.question_short("02-question", t0, cartes, 2, y_tete=1.45)
        self._avant_choix = ()
        # ── 02b : la réponse ──────────────────────────────────────────────
        self.dire("02b-reponse")
        ok = self.q_reponse(cartes, 2, pause, rebours)
        r1 = self.sur_ligne(self.F(r"7\times 10=70", fs=32), self.tt("minutes", 32, VERT_L, True))
        self.cap(r1, 3.6).move_to(P(0, -2.95))
        self.montrer(("70 minutes", r1, "pop"))
        r2 = self.tt("On relit ce que compte n !", 28, ACCENT_FONCE, True).move_to(P(0, -3.45))
        self.montrer(("on relit", r2))
        self.attendre_voix(marge=0.4)
        # ── 03 : la question en commentaire ───────────────────────────────
        self.dire("03-commentaire")
        self.play(FadeOut(VGroup(haut, tete, q, cartes, ok, r1, r2)), run_time=0.35)
        e1 = self.tt("Et toi ?", 40, ACCENT_FONCE, True).move_to(P(0, 1.8))
        self.montrer(("Et toi", e1))
        e2 = VGroup(self.tt("Si n comptait des", 32), self.tt("quarts d'heure,", 32, ENCRE, True)).arrange(DOWN, buff=0.1).move_to(P(0, 0.75))
        self.montrer(("si n comptait", e2))
        e3 = self.tt("combien de minutes", 32).move_to(P(0, -0.12))   # écarts réguliers
        self.montrer(("combien de minutes", e3))
        e4 = self.tt("ferait 7 ?", 40, ACCENT_FONCE, True).move_to(P(0, -0.85))
        self.montrer(("7 ?", e4, "pop"))
        appel_c = self.appel_commentaire(-2.2)
        self.attendre_voix(marge=0.4)
        # ── 04 : la fin ───────────────────────────────────────────────────
        self.fin_short("04-abonne", [e1, e2, e3, e4, appel_c])
