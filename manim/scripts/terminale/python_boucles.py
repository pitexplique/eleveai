# python_boucles.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 2 (16:9), ceinture VERTE.
# « Variables, boucles, listes et sommes » — Lina, développeuse de jeux vidéo (Les maths des métiers) :
# un sort frappe plusieurs fois, 100 points puis 80 % du coup précédent ; elle veut les dégâts cumulés.
# Micro du coach : python_variable_boucle (notion algorithmique_python). Centres : technologie-ia, jeux.
# Charte lycée (manim/CHARTE-LYCEE.md), fond ARDOISE. Socle : python_commun.py.
# Voix : manim/voix/terminale-python-boucles.json (validée par Frédéric, on ne change pas un mot).
#
# Clé de voix → écran :
#   · 00-garde     : titre, question « Que contient la liste renvoyée ? », échelle (verte) ;
#   · 01-situation : Lina, le boss, les coups qui faiblissent (100, puis 80 %) ;
#   · 02-variable  : u = 100, u = 0.8*u : le = de Python « prend la valeur » (on calcule la droite, puis on range) ;
#   · 03-range     : for i in range(p) (i = 0 … p − 1) ; range(2, 10) : i = 2 … 9 ;
#   · 04/04b       : range(2, 10) fait 8 tours (B) ;
#   · 05-programme : def termes(p), tapé ligne par ligne, lignes numérotées comme au bac ;
#   · 06-suivi     : tableau de suivi de termes(3) : S = 100, 180, 244 ; u = 80, 64 ; L = [100, 180, 244] ;
#   · 07-piege     : u mis à jour AVANT S : on ajoute 80 au lieu de 100 — ⭐ LE MARGOUILLAT COURT ICI, une seule fois ;
#   · 08/08b       : termes(2) = [100, 180] (C) ;
#   · 09-metier    : 244 points après 3 coups ; 10-bac : somme, liste, range(a, b) ;
#   · 11-defi / 11b-correction : les coraux, range(1, 5) : 30, 40, 50, 60 → affiche 180 ;
#   · 12-finale, 13-suite (épisode 3), 14-abonne.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run manim/scripts/terminale/python_boucles.py PythonBouclesTerminale
# Aperçu : bash scripts/ql-equadiff.sh python_boucles PythonBouclesTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/python_boucles.py PythonBouclesTerminale -o eleveai-maths-terminale-python-boucles --media_dir manim/scripts/terminale/media-python-boucles

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from python_commun import _muet  # noqa: E402


# ── les valeurs dites par la voix, vérifiées en Python pur ──────────────────
def termes(p):
    u = 100
    S = 0
    L = []
    for i in range(p):
        S = S + u
        u = 0.8 * u
        L.append(S)
    return L


def termes_piege(p):
    u = 100
    S = 0
    L = []
    for i in range(p):
        u = 0.8 * u
        S = S + u
        L.append(S)
    return L


def suivi(p):
    """(i, S, u) à la fin de chaque tour."""
    u, S, out = 100, 0, []
    for i in range(p):
        S = S + u
        u = 0.8 * u
        out.append((i, S, u))
    return out


def coraux():
    S = 0
    for i in range(1, 5):
        S = S + 20 + 10 * i
    return S


proche = lambda a, b: all(abs(x - y) < 1e-9 for x, y in zip(a, b)) and len(a) == len(b)  # noqa: E731
assert 0.8 * 100 == 80
assert list(range(2, 10)) == [2, 3, 4, 5, 6, 7, 8, 9] and len(range(2, 10)) == 8 == 10 - 2
assert proche(termes(3), [100, 180, 244]) and proche(termes(2), [100, 180]) and proche(termes(1), [100])
assert proche([s for _, s, _ in suivi(3)], [100, 180, 244]) and proche([u for _, _, u in suivi(3)][:2], [80, 64])
assert abs(suivi(3)[2][2] - 51.2) < 1e-9
assert abs(termes_piege(1)[0] - 80) < 1e-9          # le piège : on ajoute 80 au premier tour, au lieu de 100
assert [20 + 10 * i for i in range(1, 5)] == [30, 40, 50, 60] and coraux() == 180 and list(range(1, 5)) == [1, 2, 3, 4]

TERMES = ["def termes(p):", "    u = 100", "    S = 0", "    L = []", "    for i in range(p):",
          "        S = S + u", "        u = 0.8*u", "        L.append(S)", "    return L"]


class PythonBouclesTerminale(PythonBase):
    fichier_marques = "python_boucles_marques.json"
    nom_voix = "terminale-python-boucles"
    ceinture = "verte"
    titre = "Variables, boucles, listes et sommes"
    identite = "Algorithmique et Python · épisode 2 · Maths Tle spé"
    metier = "Lina, développeuse de jeux vidéo"

    def code(self, lignes, fs=30, larg=None, cadre=True, audit=False, numeros=False):
        c = super().code(lignes, fs=fs, larg=larg, cadre=cadre, audit=audit, numeros=numeros)
        # (07/12 : l'écart des numéros de ligne est maintenant dans le socle)
        return c

    def consolas(self, s, fs=32, color=ENCRE, muet=False):
        m = Text(s, font="Consolas", font_size=fs, color=color)
        return _muet(m) if muet else m

    # ── 01 ─────────────────────────────────────────────────────────────────
    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        p = personne(PEAUX[1], "#2b1a0e", "#7c4dbe", longs=True, s=0.85)
        nom = VGroup(Text("Lina", font_size=36, color=ENCRE, weight=BOLD),
                     self.t("développeuse de jeux vidéo", 28, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = VGroup(p, nom).arrange(RIGHT, buff=0.3).move_to(P(-3.6, 1.7))
        self.montrer(("Voici Lina", bloc))
        # le boss et le sort
        corps = RoundedRectangle(width=1.8, height=1.5, corner_radius=0.6, stroke_color=ENCRE, stroke_width=3,
                                 fill_color=FOND_CARTE_L, fill_opacity=1)
        yeux = VGroup(*[Dot(radius=0.09, color=ENCRE).move_to(corps.get_center() + P(dx, 0.2)) for dx in (-0.35, 0.35)])
        cornes = VGroup(*[Triangle(stroke_color=ENCRE, stroke_width=3, fill_color=FOND_CARTE_L, fill_opacity=1).scale(0.2)
                          .move_to(corps.get_top() + P(dx, 0.08)) for dx in (-0.5, 0.5)])
        bouche = Arc(radius=0.3, start_angle=PI + 0.5, angle=PI - 1.0, color=ENCRE, stroke_width=3).move_to(corps.get_center() + DOWN * 0.3)
        boss = VGroup(cornes, corps, yeux, bouche).move_to(P(-2.4, -1.5))
        etoile = Star(n=5, outer_radius=0.42, inner_radius=0.18, fill_color=EAU, fill_opacity=1, stroke_width=0).move_to(P(-5.3, -1.5))
        eclairs = VGroup(*[Arrow(etoile.get_right(), boss.get_left() + UP * dy, buff=0.15, color=EAU, stroke_width=4,
                                 max_tip_length_to_length_ratio=0.12) for dy in (0.4, 0, -0.4)])
        self.montrer(("un sort frappe plusieurs fois", VGroup(boss, etoile)))
        self.play(LaggedStart(*[GrowArrow(e) for e in eclairs], lag_ratio=0.3), run_time=0.7)
        # les coups qui faiblissent
        base_y, x0 = -1.62, 1.0
        haut = [2.6 * 0.8 ** k for k in range(5)]
        barres = VGroup(*[Rectangle(width=0.62, height=h, stroke_width=0, fill_color=ACCENT if k == 0 else EAU,
                                    fill_opacity=0.85).move_to(P(x0 + 0.9 * k, base_y + h / 2)) for k, h in enumerate(haut)])
        sol = Line(P(x0 - 0.5, base_y), P(x0 + 0.9 * 4 + 0.5, base_y), color=GRIS_L, stroke_width=2)
        lab = Text("dégâts par coup", font_size=28, color=GRIS_L).next_to(sol, DOWN, buff=0.15)
        self.montrer(("le premier coup", VGroup(sol, lab, barres[0])))
        c100 = Text("100", font_size=30, color=ACCENT_FONCE, weight=BOLD).next_to(barres[0], UP, buff=0.1)
        self.montrer(("100 points", c100, "pop"))
        self.au_mot("chaque coup suivant")
        self.play(LaggedStart(*[GrowFromEdge(b, DOWN) for b in barres[1:]], lag_ratio=0.25), run_time=0.9)
        p80 = Text("80 % du précédent", font_size=28, color=EAU, weight=BOLD).next_to(barres[1], UP, buff=0.12).align_to(barres[1], LEFT)
        self.montrer(("80 %", p80))
        q = VGroup(self.t("Les dégâts cumulés,", 32, ACCENT_FONCE),
                   self.consolas("L = [ ?, ?, ? ]", 32, ACCENT_FONCE)).arrange(RIGHT, buff=0.3).move_to(P(1.6, -2.75))
        q[0].set(weight=BOLD)
        self.montrer(("la liste des dégâts cumulés", q))
        self.attendre_voix(marge=0.6)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def ecran_variable(self):
        self.nouvel_ecran("02-variable")
        self.tit("Le signe = de Python : « prend la valeur »", "D'abord, les variables")
        c = self.code(["u = 100", "u = 0.8*u"], fs=40)
        c.move_to(P(0, 1.2)).align_to(P(-6.0, 0), LEFT)
        self.poser_code(c)
        self.taper(c, [("u égale 100", 0)])
        case = Square(side_length=1.3, stroke_color=ENCRE, stroke_width=3, fill_color=CODE_FOND, fill_opacity=1).move_to(P(3.6, 1.0))
        nom = self.consolas("u", 34, EAU).next_to(case, LEFT, buff=0.25)
        v100 = self.consolas("100", 34).move_to(case)
        self.montrer(("on range 100", VGroup(case, nom, v100)))
        self.taper(c, [("Puis u égale 0,8", 1)])
        fm = self.F("u=0{,}8\\,u", fs=40)
        maths = VGroup(self.t("En maths :", 32, GRIS_L), fm).arrange(RIGHT, buff=0.3).move_to(P(0, -0.5)).align_to(P(-6.0, 0), LEFT)
        croix = Line(fm.get_corner(DL), fm.get_corner(UR), color=ROUGE_L, stroke_width=5)
        faux = self.t("faux !", 32, ROUGE_L).next_to(maths, RIGHT, buff=0.3)
        self.montrer(("En maths", maths))
        self.au_mot("ce serait faux")
        self.play(Create(croix), FadeIn(faux), run_time=0.4)
        regle = VGroup(Text("=", font="Consolas", font_size=44, color=ACCENT_FONCE, weight=BOLD),
                       self.t("en Python veut dire « prend la valeur »", 34, ACCENT_FONCE)).arrange(RIGHT, buff=0.3)
        regle[1].set(weight=BOLD)
        regle.move_to(P(0, -1.75)).align_to(P(-6.0, 0), LEFT)
        self.montrer(("prend la valeur", regle))
        # on calcule la droite…
        l1 = c.l[1]
        s = c.src[1].strip()
        i = s.index("0.8*u")
        droite = l1[l1.g(i) - 1:l1.g(i) - 1 + len("0.8*u")]
        cadre_d = SurroundingRectangle(droite, color=ACCENT, buff=0.08, stroke_width=3)
        self.au_mot("On calcule la droite")
        self.play(Create(cadre_d), run_time=0.35)
        calc = self.F("0{,}8\\times 100", "=80", fs=40).move_to(P(3.0, -1.0))
        self.montrer(("0,8 fois 100", calc[0]))
        fl = Arrow(calc.get_top() + RIGHT * 0.6, case.get_bottom(), buff=0.12, color=ACCENT, stroke_width=4)
        self.au_mot("puis on range")
        self.play(GrowArrow(fl), run_time=0.35)
        v80 = self.consolas("80", 34, ACCENT_FONCE).move_to(case)
        self.au_mot("80.")
        self.play(FadeIn(calc[1]), FadeOut(v100, shift=UP * 0.3), FadeIn(v80, shift=UP * 0.3), run_time=0.4)
        self.insister(v80, 1.25)
        self.attendre_voix(marge=0.6)

    # ── 03 ─────────────────────────────────────────────────────────────────
    def ecran_range(self):
        self.nouvel_ecran("03-range")
        self.tit("La boucle for", "Ensuite, la boucle for")
        c1 = self.code(["for i in range(p):"], fs=36).move_to(P(0, 1.75)).align_to(P(-6.0, 0), LEFT)
        self.poser_code(c1)
        self.taper(c1, [("for i in range de p", 0)])
        tours = self.t("→  p tours", 36, ACCENT_FONCE).next_to(c1, RIGHT, buff=0.4)
        self.montrer(("fait p tours", tours))
        fi = self.F("i=0", ",\\ 1", ",\\ \\dots", ",\\ p-1", fs=40)
        fi.move_to(P(0, 0.75)).align_to(P(-5.7, 0), LEFT)
        self.montrer(("i égale 0", fi[0]), ("1, et", fi[1]), ("et ainsi de suite", fi[2]), ("p moins 1", fi[3]))
        bac = self.t("Au bac :", 32, GRIS_L)
        c2 = self.code(["for i in range(2, 10):"], fs=36)
        VGroup(bac, c2).arrange(RIGHT, buff=0.35).move_to(P(0, -0.45)).align_to(P(-6.0, 0), LEFT)
        self.montrer(("Au bac", bac))
        self.poser_code(c2)
        self.taper(c2, [("range de 2 virgule 10", 0)])
        # les valeurs de i, des cases
        cases = VGroup()
        for k, v in enumerate(range(2, 11)):
            sq = RoundedRectangle(width=0.82, height=0.72, corner_radius=0.08, stroke_color=ROUGE_L if v == 10 else ACCENT,
                                  stroke_width=3, fill_color=CODE_FOND, fill_opacity=1).move_to(P(-5.4 + 0.98 * k, -1.85))
            n = self.consolas(str(v), 32, ROUGE_L if v == 10 else ENCRE, muet=4 <= v <= 8).move_to(sq)
            cases.add(VGroup(sq, n))
        nom_i = self.consolas("i :", 32, EAU).next_to(cases[0], LEFT, buff=0.2)
        self.montrer(("2 et s'arrête", VGroup(nom_i, cases[0])))
        croix = VGroup(Line(cases[8].get_corner(DL), cases[8].get_corner(UR)), Line(cases[8].get_corner(UL), cases[8].get_corner(DR))).set_stroke(ROUGE_L, 5)
        self.au_mot("10. Il")
        self.play(FadeIn(cases[8]), run_time=0.3)
        self.play(Create(croix), run_time=0.3)
        self.montrer(("3, jusqu'à", cases[1]))
        self.au_mot("9.")
        self.play(LaggedStart(*[FadeIn(x, shift=RIGHT * 0.1) for x in cases[2:8]], lag_ratio=0.25), run_time=0.8)
        self.attendre_voix(marge=0.6)

    # ── 05 et 06 ───────────────────────────────────────────────────────────
    def ecran_programme(self):
        self.nouvel_ecran("05-programme")
        self.tit("Le programme de Lina", "Voici le programme")
        c = self.code(TERMES, fs=30, numeros=True)
        c.move_to(P(0, -0.25)).align_to(P(-6.2, 0), LEFT)
        self.poser_code(c)
        self.taper(c, [("def termes", 0), ("u égale 100", 1), ("S égale 0", 2)])
        x_n = c.get_right()[0] + 0.45
        a1 = self.t("S : la somme, elle démarre à 0", 30, ACCENT_FONCE).move_to(P(0, c.l[2][-1].get_y())).align_to(P(x_n, 0), LEFT)
        self.montrer(("S est la somme", a1))
        self.taper(c, [("L égale crochets", 3)])
        a2 = self.t("L : une liste vide", 30, ACCENT_FONCE).move_to(P(0, c.l[3][-1].get_y())).align_to(P(x_n, 0), LEFT)
        self.montrer(("une liste vide", a2))
        self.taper(c, [("Pour i dans range", 4), ("S égale S plus u", 5), ("u égale 0,8 étoile", 6), ("L point append", 7)])
        a3 = self.t("ajoute S au bout de la liste", 30, ACCENT_FONCE).move_to(P(0, c.l[7][-1].get_y())).align_to(P(x_n, 0), LEFT)
        self.montrer(("on ajoute S au bout", a3))
        self.taper(c, [("Et return L", 8)])
        self.attendre_voix(marge=0.5)
        # 06 : le tableau de suivi de termes(3)
        self.dire("06-suivi")
        self.play(FadeOut(VGroup(a1, a2, a3)), run_time=0.3)
        appel = self.consolas("termes(3)", 32, ACCENT_FONCE).move_to(P(2.75, 1.95))
        tab = self.tableau(["tour i", "S", "u"], 4, larg_col=1.65, haut=0.56, fs=30).move_to(P(2.75, 0.3))
        self.montrer(("Suivons termes de 3", tab), ("3. Tour", appel))
        dep = VGroup(self.valeur(tab, 1, 0, "départ", GRIS_L, audit=False),
                     self.valeur(tab, 1, 1, "0", GRIS_L, audit=False), self.valeur(tab, 1, 2, "100", GRIS_L, audit=False))
        self.play(FadeIn(dep), run_time=0.3)
        # la liste L : une vraie liste, qui grandit
        plein = self.consolas("L = [100, 180, 244]", 34)
        plein.move_to(P(0, -1.75)).align_to(P(0.75, 0), LEFT)
        txt = plein.original_text
        pl = len(plein) == len(txt)
        g = (lambda k: k) if pl else (lambda k: k - txt[:k].count(" "))
        cw = c.cw

        def morceau(sc, debut):
            i = txt.index(sc, debut)
            ref = plein[g(i):g(i + len(sc))]
            m = self.consolas(sc, 34)
            if sc.endswith("244"):
                m[-3:].set_color(ACCENT_FONCE)
            m.shift(ref[-1].get_center() - m[-1].get_center())
            return m, ref, i + len(sc)
        tete_l, _, j = morceau("L = [", 0)
        _muet(tete_l)
        m100, r100, j = morceau("100", j)
        m180, r180, j = morceau(", 180", j)
        m244, r244, j = morceau(", 244", j)
        crochet = _muet(self.consolas("]", 34))
        y_cr = plein[-1].get_y()
        pas_c = plein[-1].get_center()[0] - r244[-1].get_center()[0]
        crochet.move_to(P(r100[-1].get_center()[0] + pas_c, y_cr))
        b = None
        lignes = (("Tour 0", "100, u", "80, et", ("100. Tour", m100, r100)),
                  ("Tour 1", "180, u", "64, la", ("180. Tour", m180, r180)),
                  ("Tour 2", "244. termes", None, None))
        for r, (ext_i, ext_s, ext_u, liste) in enumerate(lignes, start=2):
            s_val = ("100", "180", "244")[r - 2]
            vi = self.valeur(tab, r, 0, str(r - 2))
            vs = self.valeur(tab, r, 1, s_val, ACCENT_FONCE if r == 4 else ENCRE)
            self.au_mot(ext_i)
            b = self.surligner(c, 4, b)
            self.play(FadeIn(vi), run_time=0.2)
            self.au_mot(ext_s)
            b = self.surligner(c, 5, b)
            self.play(FadeIn(vs, scale=1.2), run_time=0.25)
            if ext_u:
                vu = self.valeur(tab, r, 2, ("80", "64")[r - 2])
                self.au_mot(ext_u)
                b = self.surligner(c, 6, b)
                self.play(FadeIn(vu, scale=1.2), run_time=0.25)
            else:
                vu = self.valeur(tab, r, 2, "51,2", GRIS_L, audit=False)     # calculé, jamais dit : à l'encre grise
                b = self.surligner(c, 6, b)
                self.play(FadeIn(vu), run_time=0.25)
            if liste:
                ext_l, m, ref = liste
                self.au_mot(ext_l)
                b = self.surligner(c, 7, b)
                if r == 2:
                    self.play(FadeIn(tete_l), FadeIn(m, shift=DOWN * 0.15), FadeIn(crochet), run_time=0.35)
                else:
                    self.play(FadeIn(m, shift=DOWN * 0.15),
                              crochet.animate.move_to(P(ref[-1].get_center()[0] + pas_c, y_cr)), run_time=0.35)
        # la fin : append de 244, return
        self.au_mot("renvoie la liste")
        b = self.surligner(c, 7, b)
        self.play(crochet.animate.move_to(P(r244[-1].get_center()[0] + pas_c, y_cr)), run_time=0.3)
        self.au_mot("244 : les")
        b = self.surligner(c, 8, b, color=VERT_L)
        self.play(FadeIn(m244, shift=DOWN * 0.15), run_time=0.3)
        liste = VGroup(tete_l, m100, m180, m244, crochet)
        cad = SurroundingRectangle(liste, color=VERT_L, buff=0.15, stroke_width=3, corner_radius=0.08)
        self.play(Create(cad), run_time=0.3)
        note = self.t("après 1, 2 et 3 coups", 28, GRIS_L).next_to(cad, DOWN, buff=0.2).align_to(cad, LEFT)
        self.montrer(("3 coups", note))
        self.attendre_voix(marge=0.6)
        del cw

    # ── 07 : le piège ──────────────────────────────────────────────────────
    def ecran_piege(self):
        self.nouvel_ecran("07-piege")
        self.tit("Le piège : l'ordre des lignes", "Voilà le piège")
        corps_bon = ["for i in range(p):", "    S = S + u", "    u = 0.8*u", "    L.append(S)"]
        corps_mal = ["for i in range(p):", "    u = 0.8*u", "    S = S + u", "    L.append(S)"]
        bon = self.code(corps_bon, fs=30).move_to(P(-3.3, 0.8))
        mal = self.code(corps_mal, fs=30).move_to(P(2.9, 0.8))
        e_bon = self.t("juste", 30, VERT_L).next_to(bon, UP, buff=0.15).align_to(bon, LEFT)
        e_mal = self.t("faux", 30, ROUGE_L).next_to(mal, UP, buff=0.15).align_to(mal, LEFT).align_to(e_bon, UP)
        self.au_mot("L'ordre des lignes")
        self.play(FadeIn(bon), FadeIn(e_bon), run_time=0.4)
        self.au_mot("Si on écrit")
        self.play(FadeIn(mal), FadeIn(e_mal), run_time=0.4)
        self.au_mot("AVANT S égale")
        b2 = self.surligner(mal, 1, color=ROUGE_L)
        self.margo_court(P(6.05, mal.l[1][-1].get_y()), run_time=0.75)   # ⭐ l'instant clé
        n1 = VGroup(self.t("1er tour :", 30), self.F("S=0+80", fs=34, color=ROUGE_L)).arrange(RIGHT, buff=0.25)
        n1.next_to(mal, DOWN, buff=0.35).align_to(mal, LEFT)
        _muet(n1[0])
        self.montrer(("on ajoute 80", n1))
        n2 = self.t("au lieu de 100", 30, ROUGE_L).next_to(n1, DOWN, buff=0.15).align_to(n1, LEFT)
        self.montrer(("100 : toute", n2))
        n0 = VGroup(self.t("1er tour :", 30), self.F("S=0+100", fs=34, color=VERT_L)).arrange(RIGHT, buff=0.25)
        _muet(n0[0])
        n0.next_to(bon, DOWN, buff=0.35).align_to(bon, LEFT)
        self.play(FadeIn(n0), run_time=0.3)
        n3 = self.t("toute la liste est fausse", 30, ROUGE_L).next_to(n2, DOWN, buff=0.15).align_to(n2, LEFT)
        self.montrer(("toute la liste est fausse", n3))
        self.margo_rentre(run_time=0.8)
        regle = Text("D'abord ajouter le terme actuel, puis passer au suivant.", font_size=32, color=ACCENT_FONCE, weight=BOLD)
        if regle.width > 12:
            regle.scale_to_fit_width(12)
        regle.move_to(P(0, -2.72))
        self.montrer(("on ajoute d'abord", regle))
        self.attendre_voix(marge=0.6)
        del b2

    # ── 09 et 10 ───────────────────────────────────────────────────────────
    def ecran_metier(self):
        self.nouvel_ecran("09-metier")
        self.tit("La réponse de Lina", "Lina a sa réponse")
        a = VGroup(self.t("Après 3 coups,", 36), self.t("le sort a fait", 36),
                   Text("244 points", font_size=40, color=ACCENT_FONCE, weight=BOLD), self.t("de dégâts.", 36))
        a.arrange(RIGHT, buff=0.22)
        if a.width > 12:
            a.scale_to_fit_width(12)
        a.move_to(P(0, 1.3))
        # les dégâts cumulés : trois segments, un par coup (100, 80, 64), à la même échelle
        k = 7.3 / 244
        segs = VGroup(*[Rectangle(width=d * k, height=0.5, stroke_color=PAPIER, stroke_width=3, fill_color=ACCENT if j == 2 else EAU,
                                  fill_opacity=0.85) for j, d in enumerate((100, 80, 64))]).arrange(RIGHT, buff=0).move_to(P(0.6, 0.0))
        nom = self.t("dégâts cumulés", 28, GRIS_L).next_to(segs, LEFT, buff=0.3)
        self.montrer(("3 coups", VGroup(a[0], a[1])))
        self.play(FadeIn(nom), LaggedStart(*[GrowFromEdge(sg, LEFT) for sg in segs], lag_ratio=0.6), run_time=0.6)
        self.montrer(("244 points", a[2], "pop"), ("de dégâts", a[3]))
        b = self.t("Elle règle la puissance du sort :", 34)
        b2 = self.t("le boss doit tenir le bon nombre de coups.", 34)
        VGroup(b, b2).arrange(DOWN, aligned_edge=LEFT, buff=0.12).move_to(P(0, -1.75))
        self.montrer(("Elle peut régler", b), ("pour que le boss", b2))
        self.attendre_voix(marge=0.7)

    def ecran_bac(self):
        self.nouvel_ecran("10-bac")
        self.tit("Au bac, retiens", "Au bac")
        X = -5.4
        lignes = []
        # 1. la somme
        p1 = self.pastille_num(1, ACCENT)
        l1 = self.sur_ligne(self.t("Une somme démarre à 0 :", 34), self.consolas("S = 0", 32, muet=True), buff=0.3)
        l1b = self.sur_ligne(self.consolas("S = S + terme", 32, muet=True), self.t("dans la boucle", 30, GRIS_L), buff=0.35)
        # 2. la liste
        p2 = self.pastille_num(2, ACCENT)
        l2 = self.sur_ligne(self.t("Une liste démarre vide :", 34), self.consolas("L = []", 32, muet=True), buff=0.3)
        l2b = self.sur_ligne(self.consolas("L.append(valeur)", 32, muet=True), self.t("à chaque tour", 30, GRIS_L), buff=0.35)
        # 3. range(a, b)
        p3 = self.pastille_num(3, ACCENT)
        r_code = self.consolas("range(a, b)", 32, EAU, muet=True)
        r_txt = self.t(": de a jusqu'à", 34)
        r_f = self.F("b-1", fs=34)
        l3 = self.sur_ligne(r_code, r_txt, r_f, buff=0.25)
        y = 1.75
        for p, a, bb in ((p1, l1, l1b), (p2, l2, l2b), (p3, l3, None)):
            a.move_to(P(0, y)).align_to(P(X, 0), LEFT)
            p.move_to(P(-6.0, a.get_y()))
            p[1]._pas_audit = True
            if bb is not None:
                bb.next_to(a, DOWN, buff=0.22).align_to(P(X + 0.4, 0), LEFT)
                y = bb.get_bottom()[1] - 0.6
        self.montrer(("Une somme démarre", p1), ("0, puis", VGroup(l1[0], l1[1])), ("puis S égale S plus", l1b),
                     ("Une liste démarre", VGroup(p2, l2)), ("L point append", l2b),
                     ("range de a virgule b", VGroup(p3, r_code)), ("va de a jusqu'à", r_txt), ("b moins 1", r_f))
        lignes.clear()
        self.attendre_voix(marge=0.7)

    def construct(self):
        gras = lambda s, fs=32: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        self.question_garde = ["Que contient", "la liste renvoyée ?"]
        self.ecran_garde("Variables, boucles", ["Que contient", "la liste renvoyée"])
        self.ecran_situation()
        self.ecran_variable()
        self.ecran_range()
        # 04 : range(2, 10)
        r1 = self.F("i=2,\\ 3,\\ \\dots,\\ 9", fs=40)
        r2 = self.t("10 − 2 = 8 tours", 34, VERT_L)
        r3 = self.t("Le 10 n'est jamais atteint.", 32, GRIS_L)
        self.ecran_question("04", [self.consolas("for i in range(2, 10):", 26, muet=True), gras("Combien de tours ?")], ["10", "8", "9"], 1,
                            ["for i in range", "combien de tours"],
                            [("9 : 10", r1), ("8 tours", r2), ("Le 10 n'est", r3)])
        self.ecran_programme()
        self.ecran_piege()
        # 08 : termes(2)
        s2 = self.t("Deux tours : d'abord 100, puis 180", 32, VERT_L)
        s3 = self.t("Des sommes cumulées, pas les termes.", 32, ACCENT_FONCE)
        self.ecran_question("08", [gras("Que renvoie"), self.consolas("termes(2) ?", 32)],
                            [[("80. B", self.consolas("[100, 80]", 32))], [("100. C", self.consolas("[100]", 32))],
                             [("180. Mets", self.consolas("[100, 180]", 32))]], 2,
                            ["Que renvoie", "2 ? A"],
                            [("180. Ce", s2), ("Ce sont des sommes", s3)],
                            figure=lambda: self._fig_code(TERMES, 22))
        self.ecran_metier()
        self.ecran_bac()
        # 11 : le défi des coraux
        ctx = self.t("Une biologiste marine replante du corail.", 32)
        ctx.move_to(P(0, 2.25)).align_to(P(-6.1, 0), LEFT)
        mois = self.sur_ligne(self.t("Le mois i, elle replante", 32), self.F("20+10\\times i", fs=32), self.t("boutures.", 32), buff=0.2)
        mois.move_to(P(0, 1.6)).align_to(P(-6.1, 0), LEFT)
        cd = self.code(["S = 0", "for i in range(1, 5):", "    S = S + 20 + 10*i", "print(S)"], fs=30)
        cd.move_to(P(0, 0)).align_to(P(-6.1, 0), LEFT).align_to(P(0, 1.05), UP)
        d1 = VGroup(self.pastille_num(1, ACCENT), self.t("Quelles valeurs prend i ?", 32)).arrange(RIGHT, buff=0.25)
        d2 = VGroup(self.pastille_num(2, ACCENT), VGroup(self.t("Qu'affiche le programme ?", 32),
                                                         self.t("Que représente ce nombre ?", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)).arrange(RIGHT, buff=0.25, aligned_edge=UP)
        for d in (d1, d2):
            d[0][1]._pas_audit = True
        dd = VGroup(d1, d2).arrange(DOWN, aligned_edge=LEFT, buff=0.45)
        if dd.width > 5.9:
            dd.scale_to_fit_width(5.9)
        dd.move_to(P(0, 0.05)).align_to(P(0.3, 0), LEFT)
        for m in (ctx, mois, cd, d1, d2):
            m._fixe = True
        self.ecran_defi("11", [("Une biologiste", ctx), ("elle replante 20", mois),
                               ([("S égale 0", 0), ("for i in range de 1", 1), ("S égale S plus 20", 2), ("print de S", 3)], cd),
                               ("Première étape", d1), ("Deuxième étape", d2)])
        # 11b : la correction
        c1 = self.consolas("i = 1, 2, 3, 4", 34, ENCRE)
        c1.move_to(P(0, 1.9)).align_to(P(-6.1, 0), LEFT)
        c2 = self.t("le 5 n'est pas atteint", 30, GRIS_L).next_to(c1, RIGHT, buff=0.45)
        tab = self.tableau(["i", "boutures"], 4, larg_col=2.3, haut=0.52, fs=30)
        tab.move_to(P(0, 0)).align_to(P(-6.1, 0), LEFT).align_to(P(0, 1.25), UP)
        lignes = [("i prend les valeurs", tab), ("4 : le", c1), ("5 n'est", c2)]
        for r, (ext, val) in enumerate((("30, puis", "30"), ("40, puis", "40"), ("50, puis", "50"), ("60 boutures", "60")), start=1):
            g = VGroup(self.valeur(tab, r, 0, str(r)), self.valeur(tab, r, 1, val))
            lignes.append((ext, g))
        cons = self.console("180", fs=34).move_to(P(2.6, 0.6))
        tot = VGroup(self.t("En 4 mois :", 32), Text("180 boutures", font_size=34, color=VERT_L, weight=BOLD),
                     self.t("de corail replantées.", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        tot.next_to(cons, DOWN, buff=0.4).align_to(cons, LEFT)
        lignes += [("180 :", cons), ("4 mois", tot[0]), ("180 boutures", VGroup(tot[1], tot[2]))]
        for _, m in lignes:
            m._fixe = True
        self.ecran_correction("11", lignes)
        # 12 : ce que tu as appris
        l2a = self.t("range(p) fait p tours ;", 36)
        l2b = self.sur_ligne(self.t("range(a, b) va de a à", 36), self.F("b-1", fs=36), buff=0.2)
        p2 = VGroup(l2a, l2b).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.ecran_appris([
            ("Le signe égal de Python", "Le = de Python range une valeur :\non calcule la droite, puis on range."),
            ("range de p fait", p2),
            ("0, une", "Une somme démarre à 0, une liste démarre vide\net grandit avec append."),
            ("l'ordre des lignes", "L'ordre des lignes dans la boucle compte.")], cle="12-finale")
        self.ecran_suite("13-suite", ["l'épisode suivant", "programmer les termes"],
                         [self.sans_audit(Text("Épisode 3", font_size=34, color=GRIS_L, weight=BOLD)),
                          Text("Programmer les termes d'une suite", font_size=44, color=ENCRE, weight=BOLD)])
        self.ecran_fin_lycee("14-abonne")

    def _fig_code(self, lignes, fs):
        c = self.code(lignes, fs=fs, larg=7.6, numeros=True)
        c.move_to(P(-2.4, 0)).align_to(P(0, 2.6), UP).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(c), run_time=0.4)
        return c.get_bottom()[1]
