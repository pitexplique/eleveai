# python_boucles_short.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 2 : le SHORT (9:16, ardoise), ceinture VERTE.
# La coach d'athlétisme : for i in range(2, 10): print(i) fait-il 10 sprints ? Non : i = 2 … 9, 8 sprints (A).
# Renvoie au paysage python_boucles.py (publié avant lui). Socle : PythonShort (python_commun.py).
# Voix : manim/voix/terminale-python-boucles-short.json (validée par Frédéric, on ne change pas un mot).
#
# Clé de voix → étape (le short ne vide pas l'écran) :
#   · 00-garde       : la coach, la piste, « Tu paries que sa boucle en fait 10 ? » ;
#   · 01-code        : le code, tapé ; la boucle tourne : on VOIT i défiler (2 … 9), un sprint par tour ;
#   · 02/02b         : combien de sprints ? 8 (A) ;
#   · 03-commentaire : range(5, 20), réponds en commentaire ; 04-abonne : la fin du 26/11.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/python_boucles_short.py PythonBouclesShort
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching -r 1080,1920 manim/scripts/terminale/python_boucles_short.py PythonBouclesShort -o eleveai-maths-terminale-python-boucles-short --media_dir manim/scripts/terminale/media-python-boucles-short

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from python_commun import _muet  # noqa: E402

assert list(range(2, 10)) == [2, 3, 4, 5, 6, 7, 8, 9] and len(range(2, 10)) == 8 == 10 - 2
assert len(range(5, 20)) == 15      # la réponse attendue en commentaire


class PythonBouclesShort(PythonShort):
    fichier_marques = "python_boucles_short_marques.json"
    nom_voix = "terminale-python-boucles-short"
    ceinture = "verte"
    titre_short = "La boucle for"

    def code_short(self, lignes, y):
        c = self.code(lignes, fs=30, larg=3.8, cadre=False)
        fond = RoundedRectangle(width=4.12, height=c.l.height + 0.36, corner_radius=0.1, stroke_color=GRIS_L,
                                stroke_width=2, fill_color=CODE_FOND, fill_opacity=1).move_to(c.l)
        c.cadre = _muet(fond)
        c.add_to_back(fond)
        c.move_to(P(0, y))
        return c

    def construct(self):
        self.decor()
        entete = self.entete()
        entete[0].align_to(P(-1.95, 0), LEFT)        # le titre à gauche : il ne passe plus sous le margouillat
        # 07/12 (relecture HD) : la queue du margouillat touchait les ceintures brune et noire → corrigé DANS LE SOCLE
        # (python_commun.py : échelle 3,3 calée à gauche, un peu plus bas ; margouillat 0,12 plus à droite).
        # 00 : la coach, la piste, l'affirmation
        self.nouvel_ecran_short("00-garde")
        p = personne(PEAUX[4], "#1f1307", "#c0392b", longs=True, s=0.55)
        nom = VGroup(self.tt("Une coach", 30, ENCRE, True), self.tt("d'athlétisme", 28, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.06)
        coach = VGroup(p, nom).arrange(RIGHT, buff=0.25).move_to(P(0, 1.8))
        self.montrer(("Une coach", coach))
        piste = VGroup(*[Line(P(-1.95, y), P(1.95, y), color=GRIS_L, stroke_width=2) for y in (0.85, 0.25)],
                       Line(P(-1.6, 0.85), P(-1.6, 0.25), color=ENCRE, stroke_width=3),
                       Line(P(1.6, 0.85), P(1.6, 0.25), color=ACCENT, stroke_width=4))
        coureur = Dot(P(-1.6, 0.55), radius=0.13, color=ACCENT)
        self.montrer(("programme les sprints", VGroup(piste, coureur)))
        pari = self.tt("Tu paries ?", 32, ENCRE, True).move_to(P(0, -0.6))
        self.montrer(("Tu paries", pari))
        claim = VGroup(self.tt("Sa boucle fait", 34, ENCRE), self.tt("10 sprints ?", 44, ACCENT_FONCE, True)).arrange(DOWN, buff=0.15).move_to(P(0, -1.65))
        self.montrer(("10 ?", claim, "pop"))
        self.attendre_voix(marge=0.3)
        # 01 : le code, et la boucle qui tourne
        self.nouvel_ecran_short("01-code")
        c = self.code_short(["for i in range(2, 10):", "    print(i)"], 1.85)
        self.au_mot("for i in range")
        self.play(FadeOut(VGroup(coach, pari, claim)), FadeIn(c.cadre), FadeIn(c.l[0], shift=RIGHT * 0.12), run_time=0.3)
        lab = self.tt("on affiche i :", 26, GRIS_L).move_to(P(0, -0.15)).align_to(P(-1.95, 0), LEFT)
        boite = RoundedRectangle(width=4.12, height=0.68, corner_radius=0.1, stroke_color=GRIS_L, stroke_width=2,
                                 fill_color=CODE_FOND, fill_opacity=1).move_to(P(0, -0.75))
        chiffres = VGroup()
        for k, v in enumerate(range(2, 10)):
            n = Text(str(v), font="Consolas", font_size=32, color=VERT_L).move_to(P(-1.62 + 0.463 * k, -0.75))
            if v != 2:
                _muet(n)        # la sortie du programme, qu'on LIT (la voix ne dit que 2 et 9)
            chiffres.add(n)
        self.taper(c, [("À chaque tour", 1)])
        self.play(FadeIn(_muet(lab)), FadeIn(_muet(boite)), run_time=0.25)
        b = None
        for k in range(8):
            b = self.surligner(c, 0, b, rt=0.06)
            self.play(coureur.animate.move_to(P(1.6, 0.55)), run_time=0.18)
            b = self.surligner(c, 1, b, rt=0.05)
            self.play(FadeIn(chiffres[k], scale=1.3), coureur.animate.move_to(P(-1.6, 0.55)), run_time=0.12)
        self.play(FadeOut(b), run_time=0.15)
        self.attendre_voix(marge=0.2)
        # 02 : la question
        t0 = self.nouvel_ecran_short("02-question")
        console = VGroup(boite, chiffres)
        self.play(FadeOut(VGroup(piste, coureur, lab)), console.animate.move_to(P(0, 0.85)), run_time=0.35)
        cartes = self.cartes_short(["8", "10", "9"], fs=30).scale(0.95)     # la bonne grossit de 12 % : elle reste dans le cadre
        cartes.move_to(P(0, 0)).align_to(P(0, -0.35), UP)
        tete, pause, rebours = self.question_short("02-question", t0, cartes, 0, 0.05)
        # 02b : la réponse
        self.dire("02b-reponse")
        ok = self.q_reponse(cartes, 0, pause, rebours)
        self.au_mot("de 2 à 9")
        self.play(boite.animate.set_stroke(VERT_L, width=4), run_time=0.35)
        r = self.tt("10 − 2 = 8 sprints", 34, VERT_L, True).move_to(P(0, -3.2))
        self.montrer(("8 sprints", r, "pop"))
        self.attendre_voix(marge=0.3)
        # 03 : le commentaire
        self.dire("03-commentaire")
        self.play(FadeOut(VGroup(cartes, ok, tete, r, console)), run_time=0.3)
        et = self.tt("Et toi :", 32, ENCRE, True).move_to(P(0, 0.75))
        q = self.tt("combien de sprints ?", 32, ENCRE, True).move_to(P(0, 0.2))
        self.montrer(("Et toi", et), ("combien de sprints", q))
        c2 = self.code_short(["for i in range(5, 20):", "    print(i)"], 1.85)
        self.au_mot("range de 5")
        self.play(FadeOut(c.l), FadeIn(c2.l), run_time=0.35)
        appel = self.appel_commentaire(-0.9)
        self.attendre_voix(marge=0.3)
        # 04 : la fin
        self.fin_short("04-abonne", [m for m in self.mobjects if isinstance(m, VMobject) and m not in (self._fond, self._margo) and m not in entete])
