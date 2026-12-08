# python_lire.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 1 (16:9), ceinture VERTE.
# « Lire et comprendre un programme » — Mathis, maraîcher (Les maths des métiers ; métier MANUEL) :
# tomates sous serre, capteur d'humidité du sol.
# Micro du coach : python_lire_algorithme (notion algorithmique_python). Centres : nature-ecologie, technologie-ia.
# Charte lycée (manim/CHARTE-LYCEE.md), fond ARDOISE. Socle : python_commun.py.
# Voix : manim/voix/terminale-python-lire.json (validée par Frédéric, 07/12) ; marques : python_lire_marques.json.
# Short associé : python_lire_short.py (la technicienne de piscine et le pH).
#
# Le programme est écrit AU FORMAT DU BAC (lignes numérotées) :
#   1 from math import *     │  6 def seuil(s):
#   3 def h(t):              │  7     t = 0
#   4     return 60*exp(-0.1*t)  8     while h(t) > s:
#                            │  9         t = t + 1
#                            │ 10     return t
#
# Clé de voix → écran :
#   · 00-garde : titre, question, échelle (verte) ;
#   · 01-situation : Mathis, la serre, l'arrosage coupé, le sol qui sèche, le capteur ;
#   · 02-math : ligne 1, from math import * : exp → e^x, log → ln (à l'accent), x**2 → x² ;
#   · 03/03b : log(x) désigne… → C (ln x) ;
#   · 04-fonction : def h(t) → h(t) = 60 e^{-0,1t} (LaTeX), l'humidité en %, t en heures ;
#   · 05-seuil : def seuil(s), tableau de suivi pour s = 30 : h(0) = 60, h(6) ≈ 32,9, h(7) ≈ 29,8 → 7 ;
#   · 06-interpreter : ⭐ LE CŒUR : la phrase-réponse, avec ses unités ;
#   · 07-piege : un rang, pas une humidité — ⭐ LE MARGOUILLAT COURT ICI, une seule fois ;
#   · 08/08b : seuil(50) renvoie 2 → A (h(1) ≈ 54,3 ; h(2) ≈ 49,1) ;
#   · 09-metier, 10-bac, 11-defi / 11b-correction (la coureuse de trail : v(x) = 12 − 2 ln x, v(1) = 12 km/h),
#     12-finale, 13-suite, 14-abonne.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run manim/scripts/terminale/python_lire.py PythonLireTerminale
# Aperçu : bash scripts/ql-equadiff.sh python_lire PythonLireTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/python_lire.py PythonLireTerminale -o eleveai-maths-terminale-python-lire --media_dir manim/scripts/terminale/media-python-lire

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from python_commun import _muet  # noqa: E402


# ── les valeurs dites par la voix, vérifiées en Python pur ──────────────────
def h(t):
    return 60 * math.exp(-0.1 * t)


def seuil(s):
    t = 0
    while h(t) > s:
        t = t + 1
    return t


def v(x):
    return 12 - 2 * math.log(x)


assert h(0) == 60 and seuil(30) == 7 and seuil(50) == 2
assert f"{h(6):.1f}" == "32.9" and f"{h(7):.1f}" == "29.8" and h(6) > 30 >= h(7)
assert f"{h(1):.1f}" == "54.3" and f"{h(2):.1f}" == "49.1" and h(1) > 50 >= h(2)
assert v(1) == 12 and abs(math.log(math.e ** 2) - 2) < 1e-12

PROG = ["from math import *", "", "def h(t):", "    return 60*exp(-0.1*t)", "", "def seuil(s):", "    t = 0",
        "    while h(t) > s:", "        t = t + 1", "    return t"]


def cons(s, fs=32, color=ENCRE, audit=False):
    """Un bout de code dans une phrase (Consolas). Muet par défaut : le code se LIT."""
    m = Text(s, font="Consolas", font_size=fs, color=color)
    return m if audit else _muet(m)


def serre_tomates():
    serre = VGroup(Arc(radius=2.2, start_angle=0, angle=PI, color=ENCRE, stroke_width=4),
                   *[Line(P(x, 0), P(x * 0.55, 1.75), color=ENCRE, stroke_width=1.5, stroke_opacity=0.4) for x in (-1.6, 1.6)])
    sol = Rectangle(width=4.6, height=0.32, fill_color="#5b3a1e", fill_opacity=1, stroke_width=0).move_to(P(0, -0.16))
    plants = VGroup()
    for x in (-1.2, 0, 1.2):
        tige = Line(P(x, 0), P(x, 1.1), color=VERT_L, stroke_width=4)
        fruits = VGroup(*[Circle(radius=0.12, fill_color=ROUGE_L, fill_opacity=1, stroke_width=0).move_to(P(x + dx, y))
                          for dx, y in ((-0.18, 0.55), (0.17, 0.8), (-0.1, 1.0))])
        plants.add(VGroup(tige, fruits))
    g = VGroup(sol, serre, plants)
    g.sol = sol
    return g


class PythonLireTerminale(PythonBase):
    fichier_marques = "python_lire_marques.json"
    nom_voix = "terminale-python-lire"
    ceinture = "verte"
    titre = "Lire et comprendre un programme"
    identite = "Algorithmique et Python · épisode 1 · Maths Tle spé"
    metier = "Mathis, maraîcher"

    # ── le programme du bac, à gauche ──────────────────────────────────────
    def programme(self, deja=()):
        """Le cadre numéroté posé d'un coup, avec les lignes `deja` (lues sur un écran précédent)."""
        c = self.code(PROG, fs=28, numeros=True)
        c.move_to(P(0, -0.05)).align_to(P(-6.35, 0), LEFT)
        self.add(c.cadre, c.nums, *[c.l[k] for k in deja])
        return c

    # ── la question-pause : cartes LARGES à gauche (phrases longues), réponse à droite ──
    _larg_cartes = 6.4

    def q_tete(self, question, choix):
        tete = VGroup(pastille_pause(0.34, ACCENT), Text("PAUSE · À TOI", font_size=30, color=ACCENT_FONCE, weight=BOLD))
        tete.arrange(RIGHT, buff=0.22).move_to(P(0, 3.0)).align_to(P(-5.95, 0), LEFT)
        rebours = CompteAReboursClair(5).next_to(tete, RIGHT, buff=0.35)
        q = VGroup(*question).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        q.move_to(P(0, 0)).align_to(P(-5.95, 0), LEFT).align_to(P(0, tete.get_bottom()[1] - 0.3), UP)
        cartes = VGroup(*[self.carte_choix(l, c, largeur=self._larg_cartes, fs=30) for l, c in zip("ABC", choix)])
        cartes.arrange(DOWN, buff=0.16).align_to(P(-5.95, 0), LEFT).align_to(P(0, q.get_bottom()[1] - 0.35), UP)
        pause = Text("Mets pause, et choisis !", font_size=30, color=ACCENT_FONCE, weight=BOLD)
        pause.next_to(cartes, DOWN, buff=0.3).align_to(cartes, LEFT)
        return tete, q, cartes, pause, rebours

    # ── 01 ─────────────────────────────────────────────────────────────────
    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        p = personne(PEAUX[2], "#2b1a0e", "#3f6b2a", s=0.85)
        nom = VGroup(Text("Mathis", font_size=36, color=ENCRE, weight=BOLD), self.t("maraîcher", 30, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = VGroup(p, nom).arrange(RIGHT, buff=0.3).move_to(P(-4.0, 1.9))
        self.montrer(("Voici Mathis", bloc))
        dessin = serre_tomates().move_to(P(-3.6, -1.2))
        self.montrer(("cultive des tomates", dessin))
        # l'arrosage, coupé
        ys = dessin.sol.get_top()[1]
        yr = ys + 0.3
        # tout DEHORS de la serre (07/12 : il traversait l'arc et barrait un plant) ; le tuyau s'arrête au pied de l'arc
        tuyau = Line(P(-6.5, yr), P(-5.88, yr), color=EAU, stroke_width=6)
        robinet = VGroup(tuyau, Circle(radius=0.16, color=ENCRE, stroke_width=4).move_to(P(-6.2, yr)),
                         Line(P(-6.2, yr + 0.16), P(-6.2, yr + 0.4), color=ENCRE, stroke_width=4))
        croix = Cross(robinet, stroke_color=ROUGE_L, stroke_width=5).scale(0.7)
        self.au_mot("coupe l'arrosage")
        self.play(FadeIn(robinet), run_time=0.3)
        self.play(Create(croix), run_time=0.3)
        yc = dessin.sol.get_center()[1]
        fissures = VGroup(*[Line(P(x, yc + 0.1), P(x + 0.15, yc - 0.1), color="#d9c09a", stroke_width=2) for x in (-5.3, -4.4, -3.1, -2.2)])
        self.au_mot("le sol sèche")
        self.play(dessin.sol.animate.set_fill("#a07a4f"), FadeIn(fissures), run_time=0.5)
        # le capteur et son boîtier
        sonde = VGroup(Line(P(-1.75, ys + 0.5), P(-1.75, yc - 0.05), color=ENCRE, stroke_width=9),
                       RoundedRectangle(width=0.3, height=0.2, corner_radius=0.05, fill_color=ENCRE, fill_opacity=1,
                                        stroke_width=0).move_to(P(-1.75, ys + 0.55)))   # la sonde, bien visible
        boitier = RoundedRectangle(width=4.2, height=1.7, corner_radius=0.12, stroke_color=ENCRE, stroke_width=3,
                                   fill_color=CODE_FOND, fill_opacity=1).move_to(P(3.3, 0.7))
        ecran = VGroup(cons("from math import *", 24, EAU), cons("def h(t):", 24, EAU), cons("def seuil(s):", 24, EAU))
        ecran.arrange(DOWN, aligned_edge=LEFT, buff=0.1).move_to(boitier)
        fil = Line(sonde.get_top(), boitier.get_left() + DOWN * 0.4, color=GRIS_L, stroke_width=3)
        lbl = self.t("capteur d'humidité", 30, GRIS_L).next_to(boitier, UP, buff=0.2)
        self.au_mot("capteur d'humidité")
        self.play(FadeIn(sonde), Create(fil), FadeIn(boitier), FadeIn(lbl), run_time=0.5)
        self.montrer(("petit programme Python", ecran))
        bac = self.t("écrit comme au bac", 30, GRIS_L).next_to(boitier, DOWN, buff=0.25)
        self.montrer(("comme ceux du bac", bac))
        q = Text("Que calcule ce programme ?", font_size=36, color=ACCENT_FONCE, weight=BOLD)
        q.move_to(P(3.2, -1.7))
        self.montrer(("veut savoir", q))
        self.attendre_voix(marge=0.8)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def ecran_math(self):
        self.nouvel_ecran("02-math")
        self.tit("La première ligne : les outils de maths", "Première ligne")
        c = self.programme()
        self.taper(c, [("from math import", 0)])
        b = self.surligner(c, 0)
        tete = VGroup(self.t("en Python", 30, GRIS_L).move_to(P(1.7, 1.85)), self.t("en maths", 30, GRIS_L).move_to(P(4.9, 1.85)))
        self.montrer(("fonctions de maths", tete))
        rangs = []
        for y, src, f in ((1.15, "exp(x)", self.F("e^{x}", fs=40)), (-0.45, "log(x)", self.F(r"\ln x", fs=40, color=ACCENT_FONCE)),
                          (-2.05, "x**2", self.F("x^{2}", fs=40))):
            a = cons(src, 34, EAU if src != "log(x)" else ACCENT_FONCE).move_to(P(1.7, y))
            fl = Arrow(P(2.85, y), P(3.95, y), color=GRIS_L, stroke_width=4, buff=0, max_tip_length_to_length_ratio=0.25)
            f.move_to(P(4.9, y))
            rangs.append((a, fl, f))
        self.montrer(("exp, pour", rangs[0][0]))
        self.montrer(("exponentielle", VGroup(rangs[0][1], rangs[0][2])))
        self.montrer(("et log", rangs[1][0]))
        att = Text("Attention !", font_size=30, color=ACCENT_FONCE, weight=BOLD).move_to(P(0, 0.35)).align_to(rangs[1][0], LEFT)
        self.montrer(("Attention", att, "pop"))
        nep = self.t("népérien", 28, GRIS_L).next_to(rangs[1][2], DOWN, buff=0.12)
        self.montrer(("logarithme népérien", VGroup(rangs[1][1], nep)))
        self.montrer(("ln. Et", rangs[1][2], "pop"))
        self.encadrer(VGroup(rangs[1][0], rangs[1][2], nep), ACCENT)
        self.montrer(("x étoile étoile 2", rangs[2][0]))
        self.montrer(("x au carré", VGroup(rangs[2][1], rangs[2][2])))
        self.attendre_voix(marge=0.7)
        del b

    # ── 04 ─────────────────────────────────────────────────────────────────
    def ecran_fonction(self):
        self.nouvel_ecran("04-fonction")
        self.tit("Une fonction de maths, en Python", "Ensuite")
        c = self.programme(deja=(0,))
        self.taper(c, [("def h, de t", 2), ("return 60", 3)])
        b = self.surligner(c, 3)
        l1 = self.t("C'est une fonction de maths,", 32).move_to(P(0, 1.8)).align_to(P(0.5, 0), LEFT)
        l2 = self.t("écrite en Python.", 32).next_to(l1, DOWN, buff=0.12).align_to(l1, LEFT)
        self.montrer(("C'est une fonction de maths", l1), ("écrite en Python", l2))
        em = self.t("En maths :", 32, GRIS_L).move_to(P(0, 0.6)).align_to(P(0.5, 0), LEFT)
        f = self.F("h(t)=", "60", r"\,e^{-0{,}1t}", fs=48, color=ACCENT_FONCE).move_to(P(0, -0.5)).align_to(P(0.7, 0), LEFT)
        self.montrer(("En maths", em), ("h de t égale", f[0]), ("60 fois", f[1]), ("e puissance", f[2], "pop"))
        self.encadrer(f, ACCENT)
        d1 = self.sur_ligne(self.F("h(t)", fs=30), self.t(": l'humidité du sol, en %", 30), buff=0.15)
        d1.move_to(P(0, -1.55)).align_to(P(0.5, 0), LEFT)
        d2 = self.sur_ligne(self.F("t", fs=30), self.t(": en heures, après la coupure", 30), buff=0.15)
        d2.move_to(P(0, -2.2)).align_to(P(0.5, 0), LEFT)
        self.montrer(("l'humidité du sol", d1), ("t heures après", d2))
        self.attendre_voix(marge=0.7)
        del b

    # ── 05 ─────────────────────────────────────────────────────────────────
    def val(self, tab, r, c, texte, color=ENCRE, audit=True, bold=False):
        m = Text(texte, font_size=28, color=color, weight=BOLD if bold else NORMAL).move_to(tab.case(r, c))
        return m if audit else _muet(m)

    def ecran_seuil(self):
        self.nouvel_ecran("05-seuil")
        self.tit("Une boucle while, dans un tableau de suivi", "La deuxième fonction")
        c = self.programme(deja=(0, 2, 3))
        self.taper(c, [("def seuil", 5), ("t égale 0", 6), ("Tant que", 7), ("t égale t plus 1", 8), ("return t.", 9)])
        appel = self.console("seuil(30)", fs=30, color=ENCRE)
        appel.val._pas_audit = False
        appel.move_to(P(0, 1.75)).align_to(P(0.5, 0), LEFT)
        self.montrer(("30, dans", appel))
        tab = self.tableau(["t", "h(t)", "> 30 ?"], 4, larg_col=1.9, haut=0.58, fs=28).move_to(P(0, -0.35)).align_to(P(0.5, 0), LEFT)
        self.montrer(("tableau de suivi", tab))
        b = None
        # t = 0
        self.au_mot("0 vaut 60")
        b = self.surligner(c, 7)
        self.play(FadeIn(self.val(tab, 1, 0, "0")), run_time=0.25)
        self.au_mot("60 : on")
        self.play(FadeIn(self.val(tab, 1, 1, "60")), FadeIn(self.val(tab, 1, 2, "vrai", VERT_L, bold=True)), run_time=0.3)
        b = self.surligner(c, 8, b)
        # … puis t = 6
        pts = VGroup(*[self.val(tab, 2, k, "…", GRIS_L, audit=False) for k in range(3)])
        self.au_mot("6 vaut")
        b = self.surligner(c, 7, b)
        self.play(FadeIn(pts), FadeIn(self.val(tab, 3, 0, "6")), run_time=0.3)
        self.au_mot("32,9")
        self.play(FadeIn(self.val(tab, 3, 1, "≈ 32,9")), FadeIn(self.val(tab, 3, 2, "vrai", VERT_L, bold=True)), run_time=0.3)
        # t = 7
        self.au_mot("7 vaut")
        self.play(FadeIn(self.val(tab, 4, 0, "7", ACCENT_FONCE, bold=True)), run_time=0.25)
        self.au_mot("29,8")
        self.play(FadeIn(self.val(tab, 4, 1, "≈ 29,8")), run_time=0.3)
        self.au_mot("la condition devient fausse")
        b = self.surligner(c, 7, b, color=ROUGE_L)
        self.play(FadeIn(self.val(tab, 4, 2, "faux", ROUGE_L, bold=True), scale=1.2), run_time=0.3)
        self.au_mot("La boucle s'arrête")
        b = self.surligner(c, 9, b, color=VERT_L)
        res = VGroup(self.t("renvoie", 30), Text("7", font_size=44, color=VERT_L, weight=BOLD)).arrange(RIGHT, buff=0.2)
        res.next_to(appel, RIGHT, buff=0.35)
        self.montrer(("7.", res, "pop"))
        self.attendre_voix(marge=0.7)

    # ── 06 : le cœur ───────────────────────────────────────────────────────
    def ecran_interpreter(self):
        self.nouvel_ecran("06-interpreter")
        self.tit("Interpréter la valeur renvoyée", "Au bac")
        rappel = self.console("seuil(30)", fs=30, color=ENCRE)
        rappel = self.sans_audit(VGroup(rappel, self.t("renvoie", 30), Text("7", font_size=40, color=VERT_L, weight=BOLD)).arrange(RIGHT, buff=0.25))
        rappel.move_to(P(0, 1.95)).align_to(P(-6.1, 0), LEFT)
        self.montrer(("la question qui suit", rappel))
        cit = self.t("« Interpréter cette valeur dans le contexte de l'exercice. »", 30, GRIS_L)
        cit.move_to(P(0, 1.05)).align_to(P(-6.1, 0), LEFT)
        self.montrer(("interpréter cette valeur", cit))
        il = Text("Il faut une phrase, avec les unités :", font_size=34, color=ENCRE, weight=BOLD)
        il.move_to(P(0, 0.2)).align_to(P(-6.1, 0), LEFT)
        self.montrer(("Il faut une phrase", il))
        acc = dict(color=ACCENT_FONCE, weight=BOLD)
        l1 = self.sur_ligne(Text("7 heures", font_size=38, **acc), self.t("après la coupure de l'arrosage,", 38), buff=0.22)
        l2 = self.sur_ligne(self.t("l'humidité du sol passe", 38), (lambda m: (m, m[1]))(Text("pour la première fois", font_size=38, **acc)), buff=0.22)
        l3 = self.sur_ligne(self.t("à", 38), Text("30 %", font_size=38, **acc), self.t("ou moins.", 38), buff=0.2)
        phr = VGroup(l1, l2, l3).arrange(DOWN, aligned_edge=LEFT, buff=0.22).move_to(P(0, -1.45)).align_to(P(-5.6, 0), LEFT)
        self.montrer(("7 heures après", l1), ("l'humidité du sol passe", l2[0]), ("pour la première fois", l2[1]),
                     ("30 % ou moins", l3))
        self.encadrer(phr, ACCENT)
        self.attendre_voix(marge=0.8)

    # ── 07 : le piège ──────────────────────────────────────────────────────
    def ecran_piege(self):
        self.nouvel_ecran("07-piege")
        self.tit("Le piège : un rang, pas une humidité", "Voilà le piège")
        x0 = -6.1
        l1 = self.sur_ligne(cons("seuil(30)", 34, EAU), self.t("renvoie un rang : un nombre d'heures.", 34), buff=0.25)
        l1.move_to(P(0, 1.85)).align_to(P(x0, 0), LEFT)
        self.montrer(("un rang", l1))
        l2 = self.sur_ligne(Text("7 heures", font_size=46, color=ACCENT_FONCE, weight=BOLD),
                            (lambda m: (m, m[1]))(self.t("pas une humidité !", 38)), buff=0.4)
        l2.move_to(P(0, 0.85)).align_to(P(x0, 0), LEFT)
        self.montrer(("7. Pas", l2[0], "pop"), ("Pas une humidité", l2[1]))
        self.margo_court(P(4.2, 0.8), angle=PI, run_time=0.9)   # sous la ligne 1 (il ne la traverse pas), tête vers « pas une humidité »   # ⭐ l'instant clé, une seule fois
        nj = self.t("Ne réponds jamais :", 32, GRIS_L).move_to(P(0, -0.2)).align_to(P(x0, 0), LEFT)
        faux = self.t("« L'humidité vaut 7. »", 34, ROUGE_L).next_to(nj, RIGHT, buff=0.3)
        self.montrer(("Ne réponds jamais", nj), ("7. Et", faux))
        cx = Cross(Square(0.36), stroke_color=ROUGE_L, stroke_width=6).next_to(faux, RIGHT, buff=0.3)   # le texte reste lisible
        self.play(Create(cx), run_time=0.3)
        pf = Text("Pour la première fois :", font_size=34, color=ACCENT_FONCE, weight=BOLD).move_to(P(0, -1.3)).align_to(P(x0, 0), LEFT)
        l5 = self.sur_ligne(self.t("à 6 heures,", 34), self.t("on était encore au-dessus de 30.", 34), buff=0.22)
        l5.move_to(P(0, -2.05)).align_to(P(x0, 0), LEFT)
        self.montrer(("pour la première fois", pf), ("6 heures, on", l5[0]), ("30.", l5[1]))
        self.margo_rentre(run_time=1.0)
        self.attendre_voix(marge=0.6)

    # ── 09 ─────────────────────────────────────────────────────────────────
    def ecran_metier(self):
        self.nouvel_ecran("09-metier")
        self.tit("La réponse de Mathis", "Mathis a sa réponse")
        p = personne(PEAUX[2], "#2b1a0e", "#3f6b2a", s=0.75)
        dessin = VGroup(serre_tomates().scale(0.85), p).move_to(P(-4.3, -0.4))
        p.next_to(dessin[0], LEFT, buff=-0.2).align_to(dessin[0], DOWN).shift(UP * 0.1)
        dessin.move_to(P(-4.2, -0.6))
        self.play(FadeIn(dessin), run_time=0.4)
        lune = Difference(Circle(radius=0.36), Circle(radius=0.36).shift(RIGHT * 0.2 + UP * 0.1),
                          fill_color="#f3e3a1", fill_opacity=1, stroke_width=0).move_to(P(-5.6, 1.9))
        r1 = self.t("Arrosage coupé le soir :", 34).move_to(P(0, 1.7)).align_to(P(-1.3, 0), LEFT)
        self.au_mot("coupe l'arrosage le soir")
        self.play(FadeIn(r1, shift=RIGHT * 0.15), FadeIn(lune), run_time=0.35)
        r2a = self.t("il doit le relancer moins de", 34).move_to(P(0, 0.95)).align_to(P(-1.3, 0), LEFT)
        r2 = self.sur_ligne(Text("7 heures", font_size=38, color=ACCENT_FONCE, weight=BOLD), self.t("plus tard,", 34), buff=0.2)
        r2.move_to(P(0, 0.35)).align_to(P(-1.3, 0), LEFT)
        self.montrer(("il doit le relancer", r2a), ("7 heures plus tard", r2))
        r3 = self.t("avant que le sol descende", 34).move_to(P(0, -0.4)).align_to(P(-1.3, 0), LEFT)
        r4 = self.t("sous 30 % d'humidité.", 34).next_to(r3, DOWN, buff=0.15).align_to(r3, LEFT)
        self.montrer(("avant que le sol", r3), ("30 % d'humidité", r4))
        cad = SurroundingRectangle(VGroup(r1, r2a, r2, r3, r4), color=ACCENT, buff=0.3, stroke_width=3)
        self.play(Create(cad), run_time=0.35)
        self.attendre_voix(marge=0.8)

    # ── 10 ─────────────────────────────────────────────────────────────────
    def ecran_bac(self):
        self.nouvel_ecran("10-bac")
        self.tit("Au bac : lire un programme", "Au bac")
        x = -5.4
        e1 = self.sur_ligne(self.t("Repérer ce que donne", 32), cons("from math import *", 30, EAU), buff=0.25)
        e1b = self.sur_ligne(cons("log", 30, ACCENT_FONCE), (lambda m: (m, m[0][1]))(self.F(r"=\ln", fs=32, color=ACCENT_FONCE)), buff=0.15)
        e2 = self.sur_ligne(self.t("Traduire chaque", 32), cons("def", 30, EAU), self.t("en écriture mathématique.", 32), buff=0.2)
        e3 = self.t("Faire un tableau de suivi de la boucle.", 32)
        e4 = self.t("Interpréter la valeur renvoyée :", 32)
        e4b = self.t("une phrase, avec les unités.", 32, ACCENT_FONCE)
        ys = (1.75, 1.15, 0.2, -0.75, -1.7, -2.3)
        for m, y in zip((e1, e1b, e2, e3, e4, e4b), ys):
            m.move_to(P(0, y)).align_to(P(x, 0), LEFT)
        nums = [self.pastille_num(k, ACCENT).move_to(P(x - 0.55, y)) for k, y in zip((1, 2, 3, 4), (ys[0], ys[2], ys[3], ys[4]))]
        for n in nums:
            n[1]._pas_audit = True
        self.montrer(("repère ce que donne", VGroup(nums[0], e1)), ("avec log égale ln", e1b),
                     ("Traduis chaque def", VGroup(nums[1], e2)), ("Fais un tableau", VGroup(nums[2], e3)),
                     ("interprète la valeur", VGroup(nums[3], e4)), ("par une phrase", e4b))
        self.attendre_voix(marge=0.8)

    # ── la vidéo ───────────────────────────────────────────────────────────
    def construct(self):
        gras = lambda s, fs=32: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        self.question_garde = ["Que veut dire", "la valeur renvoyée ?"]
        self.ecran_garde("Lire et comprendre", ["Que veut dire", "la valeur renvoyée"])
        self.ecran_situation()
        self.ecran_math()
        # 03 : log(x) en Python
        self._larg_cartes = 6.4
        q03 = self.dits(["En Python", "log de x désigne"],
                        [gras("En Python,", 34), VGroup(cons("log(x)", 34, EAU), gras("désigne :", 34))])
        q03[1].arrange(RIGHT, buff=0.2)
        q03.arrange(RIGHT, buff=0.2)
        rx = 1.0
        r1 = self.t("Dans le module math :", 32).move_to(P(0, 1.2)).align_to(P(rx, 0), LEFT)
        r2 = self.sur_ligne(cons("log", 36, EAU), (lambda m: (m, m[0][1]))(self.F(r"=\ln", fs=40, color=VERT_L)), buff=0.15)
        r2.move_to(P(0, 0.4)).align_to(P(rx + 0.4, 0), LEFT)
        r3 = Text("Le piège classique du bac !", font_size=32, color=ACCENT_FONCE, weight=BOLD).move_to(P(0, -0.5)).align_to(P(rx, 0), LEFT)
        self.ecran_question("03", [q03], ["le logarithme décimal", self.F("e^{x}", fs=32), self.F(r"\ln x", fs=32)], 2,
                            [None], self.fixes([("Dans le module math", r1), ("log, c'est ln", r2), ("le piège classique", r3)]))
        self.ecran_fonction()
        self.ecran_seuil()
        self.ecran_interpreter()
        self.ecran_piege()
        # 08 : seuil(50) renvoie 2
        self._larg_cartes = 8.6     # × 1,12 quand la bonne carte grossit : reste dans le cadre
        q08 = self.sur_ligne(self.t("L'appel", 32), cons("seuil(50)", 32, EAU), self.t("renvoie 2. Ça veut dire :", 32), buff=0.2)
        q08[2]._pas_audit = False
        qa = self.dits(["2 heures, l'humidité", "50 % ou moins"],
                       [self.t("au bout de 2 heures, l'humidité passe", 28), self.t("pour la première fois à 50 % ou moins", 28)])   # 28 : la coche ne mord pas « moins »
        qa.arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        ch = [qa, [("l'humidité vaut", "l'humidité vaut"), ("2 %. C", "2 %")], [("il faut", "il faut"), ("50 heures", "50 heures")]]
        sx = 3.4
        s1 = self.F(r"h(1)\approx 54{,}3", fs=34).move_to(P(0, 1.25)).align_to(P(sx, 0), LEFT)
        s2 = self.F(r"h(2)\approx 49{,}1", fs=34).move_to(P(0, 0.45)).align_to(P(sx, 0), LEFT)
        s3 = self.t("À 2 heures :", 32).move_to(P(0, -0.35)).align_to(P(sx, 0), LEFT)
        s3b = self.t("sous 50 %", 32, VERT_L).next_to(s3, DOWN, buff=0.1).align_to(s3, LEFT)
        s4 = VGroup(Text("un temps,", font_size=32, color=ACCENT_FONCE, weight=BOLD), self.t("en heures.", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        s4.move_to(P(0, -1.75)).align_to(P(sx, 0), LEFT)
        self.ecran_question("08", [q08], ch, 0, ["2. Ça"],
                            self.fixes([("54,3", s1), ("49,1", s2), ("2 heures que", s3), ("50 %. Le", s3b), ("un temps", s4)]))
        self.ecran_metier()
        self.ecran_bac()
        # 11 : le défi de la coureuse de trail
        x0 = -6.1
        d0 = self.t("Une coureuse de trail ralentit au fil des heures.", 32).move_to(P(0, 2.2)).align_to(P(x0, 0), LEFT)
        d0b = self.t("Sa vitesse, en km/h, est donnée par :", 32).move_to(P(0, 1.55)).align_to(P(x0, 0), LEFT)
        cd = self.code(["from math import *", "def v(x):", "    return 12 - 2*log(x)"], fs=30)
        cd.move_to(P(0, 0.15)).align_to(P(x0, 0), LEFT)
        dx = self.sur_ligne(self.F("x", fs=32), self.t(": le temps de course, en heures", 32), buff=0.15)
        dx.move_to(P(0, -1.3)).align_to(P(x0, 0), LEFT)
        d1 = VGroup(self.pastille_num(1, ACCENT), self.sur_ligne(self.t("Écris", 34), self.F("v(x)", fs=34), self.t("en maths.", 34), buff=0.18)).arrange(RIGHT, buff=0.25)
        d2 = VGroup(self.pastille_num(2, ACCENT), VGroup(self.sur_ligne(self.t("Que renvoie", 34), (lambda m: (m, m[0][0]))(self.F("v(1)", fs=34)), self.t("?", 34), buff=0.18),
                                                         self.t("Que signifie ce nombre ?", 34)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)).arrange(RIGHT, buff=0.25, aligned_edge=UP)
        for d in (d1, d2):
            d[0][1]._pas_audit = True
        VGroup(d1, d2).arrange(DOWN, aligned_edge=LEFT, buff=0.45).move_to(P(0, 0.0)).align_to(P(0.6, 0), LEFT)
        for m in (d0, d0b, cd, dx, d1, d2):
            m._fixe = True
        self.ecran_defi("11", [("Une coureuse", d0), ("Sa vitesse", d0b), ([("def v, de x", [0, 1]), ("return 12", 2)], cd),
                               ("où x est le temps", dx), ("Première étape", d1), ("Deuxième étape", d2)])
        # 11b : la correction
        x0 = -6.1
        c0 = self.sur_ligne(cons("log", 36, EAU), (lambda m: (m, m[0][1]))(self.F(r"=\ln", fs=40)), buff=0.15)
        c0.move_to(P(0, 2.0)).align_to(P(x0, 0), LEFT)
        c1 = self.F("v(x)=", r"12-2\ln x", fs=44).move_to(P(0, 1.0)).align_to(P(x0, 0), LEFT)
        c2 = self.F("v(1)=", r"12-2\ln 1", r"=12-2\times 0", "=12", fs=44).move_to(P(0, -0.2)).align_to(P(x0, 0), LEFT)
        nl = self.F(r"\ln 1=0", fs=40, color=ACCENT_FONCE).next_to(c2[1], DOWN, buff=0.3).align_to(c2[1], LEFT)
        c3 = Text("Au bout d'une heure de course, elle court à 12 km/h.", font_size=34, color=VERT_L, weight=BOLD)
        c3.move_to(P(0, -2.1)).align_to(P(x0, 0), LEFT)
        lignes = [("log, c'est ln", c0), ("v de x égale", c1[0]), ("12 moins 2 ln x", c1[1]), ("v de 1 égale", c2[0]),
                  ("12 moins 2 fois", c2[1]), ("Comme ln 1", nl), ("0, v de 1", c2[2]), ("12 : au bout", c2[3]), ("12 kilomètres", c3)]
        for _, m in lignes:
            m._fixe = True
        self.ecran_correction("11", lignes)
        self.ecran_appris([
            ("from math import donne", VGroup(self.sur_ligne(cons("from math import *", 29, EAU), self.t("donne exp et log ;", 31), buff=0.2),
                                              self.sur_ligne(self.t("en Python,", 31), cons("log", 29, ACCENT_FONCE),
                                                             (lambda m: (m, m[0][1]))(self.F(r"=\ln", fs=31, color=ACCENT_FONCE)), buff=0.18)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)),
            ("Les puissances", self.sur_ligne(self.t("Les puissances :", 31), cons("x**2", 29, EAU), (lambda m: (m, m[0][1]))(self.F("=x^{2}", fs=31)), buff=0.2)),
            ("On traduit chaque fonction", VGroup(self.t("Chaque fonction se traduit en maths ;", 31),
                                                  self.t("une boucle se suit dans un tableau.", 31)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)),
            ("on interprète", VGroup(self.t("La valeur renvoyée s'interprète", 31),
                                     self.t("par une phrase, avec les unités.", 31)).arrange(DOWN, aligned_edge=LEFT, buff=0.12))], cle="12-finale")
        self.ecran_suite("13-suite", ["l'épisode suivant", "variables, boucles"],
                         [self.sans_audit(Text("Épisode 2", font_size=34, color=GRIS_L, weight=BOLD)),
                          Text("Variables, boucles, listes et sommes", font_size=44, color=ENCRE, weight=BOLD)])
        self.ecran_fin_lycee("14-abonne")
