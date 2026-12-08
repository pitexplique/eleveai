# python_simulation.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 5 (16:9), ceinture BLEUE.
# « Simuler une expérience aléatoire » — Sarah, contrôleuse qualité dans une usine de yaourts (Les maths des métiers ;
# métier MANUEL). 4 % de pots mal scellés, lots de 50.
# Micro du coach : python_simulation_proba (notion algorithmique_python).
# Charte lycée (manim/CHARTE-LYCEE.md), fond ARDOISE. Socle : python_commun.py.
# Voix : manim/voix/terminale-python-simulation.json (validée par Frédéric) ; marques : python_simulation_marques.json.
#
# Clé de voix → écran :
#   · 00-garde : titre, question, échelle (bleue) ;
#   · 01-situation : Sarah, le tapis de pots, 4 %, le lot de 50 ;
#   · 02-random : from random import random ; random() dans [0 ; 1[ ; 0,73, 0,02, 0,41 sur le segment ;
#   · 03-un-pot : if random() < 0.04 ; le segment [0 ; 1], la zone [0 ; 0,04] à l'accent, les points qui tombent ;
#   · 04/04b : probabilité 0,3 → random() < 0.3 (C) ;
#   · 05-lot : def lot(n) (lignes numérotées), lot(50) → 2 puis 4, le lot de 50 pots qui change ;
#   · 06-repeter : 1 000 lots, 141 avec plus de 3 ratés, fréquence 0,141 ; B(50 ; 0,04) : P(X > 3) ≈ 0,139 ;
#     la courbe de la fréquence qui se stabilise (simulée pour de vrai : graine 7 → 141) ;
#   · 07-piege : random() < 4 toujours vrai, lot(50) renvoie 50 — ⭐ LE MARGOUILLAT COURT ICI, une seule fois ;
#   · 08/08b : l'espérance 50 × 0,04 = 2 (A) ;
#   · 09-metier, 10-bac, 11-defi / 11b-correction (la basketteuse : random() < 0.75 ; 20 × 0,75 = 15),
#     12-finale, 13-suite, 14-abonne.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run manim/scripts/terminale/python_simulation.py PythonSimulationTerminale
# Aperçu : bash scripts/ql-equadiff.sh python_simulation PythonSimulationTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/python_simulation.py PythonSimulationTerminale -o eleveai-maths-terminale-python-simulation --media_dir manim/scripts/terminale/media-python-simulation

import random as _rnd
import sys
from math import comb
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from lycee_commun import _muet  # noqa: E402


# ── les valeurs, vérifiées en Python pur ───────────────────────────────────
def lot(n, r):
    d = 0
    for k in range(n):
        if r.random() < 0.04:
            d = d + 1
    return d


def p_plus_de_3(n=50, p=0.04):
    return 1 - sum(comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(4))


_r = _rnd.Random(7)
_SUP3, FREQ = 0, []
for _j in range(1, 1001):
    if lot(50, _r) > 3:
        _SUP3 += 1
    FREQ.append(_SUP3 / _j)

assert _SUP3 == 141 and abs(FREQ[-1] - 0.141) < 1e-12
assert round(p_plus_de_3(), 3) == 0.139
assert abs(50 * 0.04 - 2) < 1e-12 and abs(20 * 0.75 - 15) < 1e-12 and 3 / 4 == 0.75
_r = _rnd.Random(0)
assert all(lot(50, _r) <= 50 for _ in range(50))
assert all(_rnd.random() < 4 for _ in range(10000))          # le piège : toujours vrai
assert abs(1 - 0.3 - 0.7) < 1e-12

LOT = ["def lot(n):", "    d = 0", "    for k in range(n):", "        if random() < 0.04:", "            d = d + 1",
       "    return d"]

# les points qui tombent sur [0 ; 1] (écran 03)
_r = _rnd.Random(5)
CHUTE = [_r.random() for _ in range(60)]
assert sum(x < 0.04 for x in CHUTE) >= 2, sum(x < 0.04 for x in CHUTE)


# ── les dessins ─────────────────────────────────────────────────────────────
def pot(s=1.0, rate=False):
    """Un pot de yaourt : le gobelet, sa bande, l'opercule (rouge et soulevé s'il est mal scellé)."""
    corps = Polygon(P(-0.2, 0.2), P(0.2, 0.2), P(0.15, -0.22), P(-0.15, -0.22), fill_color="#f6b3b3" if rate else "#f4f1e8",
                    fill_opacity=0.95, stroke_color=ROUGE_L if rate else GRIS_L, stroke_width=2.5 if rate else 1.5)
    bande = Rectangle(width=0.34, height=0.1, fill_color=EAU, fill_opacity=0.85, stroke_width=0).move_to(P(0, -0.02))
    if rate:
        op = Rectangle(width=0.46, height=0.1, fill_color=ROUGE_L, fill_opacity=1, stroke_width=0)
        op.rotate(28 * DEGREES).move_to(P(0.08, 0.33))
    else:
        op = Rectangle(width=0.44, height=0.07, fill_color="#c9d3dd", fill_opacity=1, stroke_width=0).move_to(P(0, 0.235))
    return VGroup(corps, bande, op).scale(s)


def lot_grille(s=0.72, px=0.38, py=0.42, rates=()):
    """Le lot de 50 pots : 5 rangées de 10."""
    g = VGroup()
    for i in range(50):
        p = pot(s, rate=i in rates)
        p.shift(P((i % 10) * px, -(i // 10) * py) - p[0].get_center())
        g.add(p)
    return g


def cons(s, fs=30, color=ENCRE):
    """Du code en ligne (Consolas), muet pour l'audit (le point décimal n'est jamais « dit »)."""
    return _muet(Text(s, font="Consolas", font_size=fs, color=color))


def cons_apres(s, fs=30, color=ENCRE, buff=0.14):
    """Le 2e morceau d'un choix en deux morceaux : précédé d'une vraie espace Consolas
    (carte_choix ne met que buff entre les morceaux : « random() >0.3 » collé, HD 07/12)."""
    m = cons(s, fs, color)
    esp = cons("a a", fs).width - cons("aa", fs).width - buff
    cale = Rectangle(width=max(esp, 0.01), height=0.01, stroke_width=0, fill_opacity=0)
    return _muet(VGroup(cale, m).arrange(RIGHT, buff=0))


class PythonSimulationTerminale(PythonBase):
    fichier_marques = "python_simulation_marques.json"
    nom_voix = "terminale-python-simulation"
    ceinture = "bleue"
    titre = "Simuler une expérience aléatoire"
    identite = "Algorithmique et Python · épisode 5 · Maths Tle spé"
    metier = "Sarah, contrôleuse qualité"

    def marquer(self, grille, idx, rate=True, rt=0.3):
        anims = []
        for i in idx:
            v = grille[i]
            n = pot(0.72, rate=rate)
            n.shift(v[0].get_center() - n[0].get_center())
            anims.append(Transform(v, n))
        self.play(*anims, run_time=rt)

    def segment(self, x0, x1, y, grad=True, fs=28):
        """Le segment [0 ; 1] : un trait, deux graduations lues (sans audit)."""
        seg = Line(P(x0, y), P(x1, y), color=ENCRE, stroke_width=5)
        g = VGroup(seg)
        if grad:
            for x, s in ((x0, "0"), (x1, "1")):
                tr = Line(P(x, y + 0.14), P(x, y - 0.14), color=ENCRE, stroke_width=4)
                lb = Text(s, font_size=fs, color=GRIS_L).next_to(tr, DOWN, buff=0.1)
                g.add(tr, self.sans_audit(lb))
        return g

    # ── 00 ─────────────────────────────────────────────────────────────────
    def fig_garde(self):
        rang = VGroup(*[pot(1.6, rate=(i == 3)) for i in range(5)]).arrange(RIGHT, buff=0.35)
        rang.move_to(P(-3.7, 0.1))
        tapis = Line(P(-6.2, -0.45), P(-1.0, -0.45), color=GRIS_L, stroke_width=6)
        self.play(FadeIn(tapis), LaggedStart(*[FadeIn(p, shift=RIGHT * 0.3) for p in rang], lag_ratio=0.15), run_time=1.0)

    # ── 01 ─────────────────────────────────────────────────────────────────
    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        p = personne(PEAUX[1], "#2b1a0e", "#e8eef4", longs=True, s=0.85)
        nom = VGroup(Text("Sarah", font_size=36, color=ENCRE, weight=BOLD),
                     self.t("contrôleuse qualité", 28, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = VGroup(p, nom).arrange(RIGHT, buff=0.3).move_to(P(-4.0, 1.9))
        self.montrer(("Voici Sarah", bloc))
        tapis = VGroup(Line(P(-6.2, -0.75), P(-0.8, -0.75), color=GRIS_L, stroke_width=6),
                       *[Circle(radius=0.09, color=GRIS_L, stroke_width=2).move_to(P(x, -0.92)) for x in np.arange(-6.0, -0.8, 0.6)])
        pots = VGroup(*[pot(1.15, rate=(i == 4)) for i in range(7)]).arrange(RIGHT, buff=0.32)
        pots.move_to(P(-3.5, 0)).align_to(P(0, -0.72), DOWN)
        self.montrer(("usine de yaourts", VGroup(tapis, pots)))
        q4 = VGroup(Text("4 %", font_size=40, color=ACCENT_FONCE, weight=BOLD), self.t("des pots : mal scellés", 34)).arrange(RIGHT, buff=0.2)
        q4.move_to(P(0, -1.75)).align_to(P(-6.1, 0), LEFT)
        self.au_mot("4 %")
        cercle = Circle(radius=0.48, color=ROUGE_L, stroke_width=4).move_to(pots[4])
        self.play(FadeIn(q4, shift=RIGHT * 0.15), Create(cercle), run_time=0.45)
        grille = lot_grille().move_to(P(3.3, 0.95))
        lab = VGroup(self.t("Un lot de", 32), Text("50 pots", font_size=34, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.18)
        lab.next_to(grille, UP, buff=0.3)
        self.au_mot("50.")
        self.play(FadeIn(lab, shift=DOWN * 0.1), LaggedStart(*[FadeIn(x, scale=0.6) for x in grille], lag_ratio=0.02), run_time=0.8)
        q1 = VGroup(Text("Combien de pots ratés", font_size=34, color=ACCENT_FONCE, weight=BOLD),
                    Text("par lot ?", font_size=34, color=ACCENT_FONCE, weight=BOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        q2 = Text("Souvent plus de 3 ?", font_size=34, color=ACCENT_FONCE, weight=BOLD)
        VGroup(q1, q2).arrange(DOWN, aligned_edge=LEFT, buff=0.3).move_to(P(0, -1.45)).align_to(P(1.4, 0), LEFT)
        self.montrer(("combien de pots", q1), ("3 ?", q2))
        self.attendre_voix(marge=0.8)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def ecran_random(self):
        self.nouvel_ecran("02-random")
        self.tit("Le hasard en Python : random()", "Python a un outil")
        imp = self.code(["from random import random"], fs=30).move_to(P(-3.3, 1.75))
        self.au_mot("from random")
        self.poser_code(imp)
        self.taper(imp, [(None, 0)], rt=0.3)
        con = self.code([">>> random()", "0.73…", ">>> random()", "0.02…", ">>> random()", "0.41…"], fs=28)
        con.move_to(P(-3.3, -0.85)).align_to(imp, LEFT)
        for k in (1, 3, 5):
            con.l[k].set_color(VERT_L)
        self.au_mot("random de rien")
        self.poser_code(con)
        self.taper(con, [(None, 0)], rt=0.3)
        x0, x1, y = 1.0, 5.6, -0.2
        seg = self.segment(x0, x1, y)
        ligne = VGroup(Text("random()", font="Consolas", font_size=34, color=ENCRE), self.F(r"\in[0\,;\,1[", fs=38))
        ligne.arrange(RIGHT, buff=0.2).move_to(P(0, 1.1)).align_to(P(x0, 0), LEFT)
        self.au_mot("1.")
        self.play(Create(seg), FadeIn(ligne, shift=RIGHT * 0.15), run_time=0.5)
        for (ext, v, txt), k in zip((("0,73", 0.73, "0,73"), ("0,02", 0.02, "0,02"), ("0,41", 0.41, "0,41")), (1, 3, 5)):
            pt = Dot(P(x0 + v * (x1 - x0), y), radius=0.1, color=ACCENT)
            lb = Text(txt, font_size=28, color=ACCENT_FONCE).next_to(pt, UP, buff=0.18)
            self.au_mot(ext)
            anims = [FadeIn(con.l[k], shift=RIGHT * 0.12), FadeIn(pt, shift=DOWN * 0.5), FadeIn(lb)]
            if k > 1:
                anims.append(FadeIn(con.l[k - 1]))
            self.play(*anims, run_time=0.4)
        ch = VGroup(self.t("Chaque appel :", 32), self.t("un nouveau nombre.", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        ch.move_to(P(0, -1.75)).align_to(P(x0, 0), LEFT)
        self.montrer(("Chaque appel", ch))
        self.attendre_voix(marge=0.8)

    # ── 03 ─────────────────────────────────────────────────────────────────
    def ecran_un_pot(self):
        self.nouvel_ecran("03-un-pot")
        self.tit("Simuler un seul pot", "Pour simuler")
        c = self.code(["if random() < 0.04:", "    # le pot est raté"], fs=32).move_to(P(-3.2, 1.45))
        self.poser_code(c)
        self.taper(c, [("si random", 0), ("le pot est raté", 1)])
        pq = Text("Pourquoi ça marche ?", font_size=36, color=ACCENT_FONCE, weight=BOLD).move_to(P(2.6, 1.45))
        self.montrer(("Pourquoi", pq))
        x0, x1, y = -5.6, 5.6, -0.75
        seg = self.segment(x0, x1, y)
        self.au_mot("1,")
        self.play(Create(seg), run_time=0.5)
        xz = x0 + 0.04 * (x1 - x0)
        zone = Line(P(x0, y), P(xz, y), color=ACCENT, stroke_width=16)
        lz = Text("0,04", font_size=30, color=ACCENT_FONCE, weight=BOLD).move_to(P(x0 + 0.5, y + 0.55))
        self.au_mot("0,04 occupe")
        self.play(Create(zone), FadeIn(lz), run_time=0.4)
        pts = VGroup(*[Dot(P(x0 + v * (x1 - x0), y + 0.22), radius=0.07, color=ACCENT if v < 0.04 else ENCRE,
                           fill_opacity=1 if v < 0.04 else 0.6) for v in CHUTE])
        self.play(LaggedStart(*[FadeIn(d, shift=DOWN * 0.9) for d in pts], lag_ratio=0.03), run_time=1.0)
        q = VGroup(self.t("La zone occupe", 34), Text("4 %", font_size=36, color=ACCENT_FONCE, weight=BOLD),
                   self.t("de l'intervalle.", 34)).arrange(RIGHT, buff=0.18)
        q.move_to(P(0, -1.75)).align_to(P(x0, 0), LEFT)
        self.montrer(("4 %", q))
        f = self.F(r"P(\texttt{random()}<0{,}04)=0{,}04", fs=40, color=VERT_L).move_to(P(0, -2.65)).align_to(P(x0, 0), LEFT)
        self.montrer(("0,04.", f, "pop"))
        self.attendre_voix(marge=0.8)

    # ── 04 : la figure de la question ──────────────────────────────────────
    def fig_q04(self):
        x0, x1, y = -5.6, 1.0, 1.9
        self._seg04 = (x0, x1, y)
        seg = self.segment(x0, x1, y)
        self.play(Create(seg), run_time=0.4)
        return y - 0.55

    # ── 05 ─────────────────────────────────────────────────────────────────
    def ecran_lot(self):
        self.nouvel_ecran("05-lot")
        self.tit("Un lot entier : une boucle", "Maintenant")
        c = self.code(LOT, fs=30, numeros=True).move_to(P(-3.0, 0.45))
        self.poser_code(c)
        self.taper(c, [("def lot", 0), ("d égale 0", 1), ("Pour k dans range", 2), ("0,04,", 3), ("d égale d plus 1", 4),
                       ("return d", 5)])
        grille = lot_grille().move_to(P(3.25, 1.15))
        con = self.code([">>> lot(50)", "2", ">>> lot(50)", "4"], fs=28).move_to(P(3.7, -1.55))
        con.l[1].set_color(VERT_L)
        con.l[3].set_color(VERT_L)
        self.au_mot("50 compte")
        self.play(LaggedStart(*[FadeIn(x, scale=0.6) for x in grille], lag_ratio=0.015), FadeIn(con.cadre), FadeIn(con.l[0]), run_time=0.7)
        self.au_mot("2.")
        self.play(FadeIn(con.l[1], scale=1.3), run_time=0.3)
        self.marquer(grille, (7, 31))
        self.au_mot("relance")
        self.play(FadeIn(con.l[2]), run_time=0.3)
        self.au_mot("4.")
        self.play(FadeIn(con.l[3], scale=1.3), run_time=0.3)
        self.marquer(grille, (7, 31), rate=False, rt=0.2)
        self.marquer(grille, (2, 18, 25, 44), rt=0.25)
        h = Text("Ça change à chaque fois : le hasard.", font_size=30, color=ACCENT_FONCE, weight=BOLD)
        h.move_to(P(0, -2.75)).align_to(P(-6.1, 0), LEFT)
        self.montrer(("change à chaque", h))
        self.attendre_voix(marge=0.8)

    # ── 06 ─────────────────────────────────────────────────────────────────
    def ecran_repeter(self):
        self.nouvel_ecran("06-repeter")
        self.tit("Répéter la simulation", "Une seule")
        c = self.code(["c = 0", "for j in range(1000):", "    if lot(50) > 3:", "        c = c + 1", "print(c / 1000)"], fs=28)
        c.move_to(P(-3.5, 1.35))
        # le graphique : la fréquence après n lots (n de 0 à 1 000, fréquence de 0 à 0,3)
        X0, X1, Y0, Y1 = 1.0, 5.1, -2.3, 1.3
        G = lambda n, f: P(X0 + n / 1000 * (X1 - X0), Y0 + min(f, 0.3) / 0.3 * (Y1 - Y0))  # noqa: E731
        ax = VGroup(Arrow(G(0, 0), G(1060, 0), buff=0, stroke_width=2.5, color=GRIS_L, tip_length=0.16),
                    Arrow(G(0, 0), G(0, 0.33), buff=0, stroke_width=2.5, color=GRIS_L, tip_length=0.16))
        grad = VGroup(Text("0", font_size=26, color=GRIS_L).next_to(G(0, 0), DOWN, buff=0.12),
                      Text("1 000", font_size=26, color=GRIS_L).next_to(G(1000, 0), DOWN, buff=0.12),
                      Text("lots", font_size=26, color=GRIS_L).next_to(G(1060, 0), UP, buff=0.12),
                      Text("fréquence", font_size=26, color=GRIS_L).next_to(G(0, 0.33), RIGHT, buff=0.15))
        self.sans_audit(grad)
        self.au_mot("1 000 lots")
        self.poser_code(c)
        self.play(*[FadeIn(c.l[k], shift=RIGHT * 0.12) for k in (0, 1)], FadeIn(ax), FadeIn(grad), run_time=0.4)
        self.au_mot("3 pots")
        self.play(*[FadeIn(c.l[k], shift=RIGHT * 0.12) for k in (2, 3)], run_time=0.3)
        courbe = VMobject(stroke_color=EAU, stroke_width=3.5)
        courbe.set_points_as_corners([G(n, FREQ[n - 1]) for n in range(8, 1001, 4)])
        self.play(Create(courbe), run_time=1.5)
        l1 = self.sur_ligne(Text("141", font_size=34, color=ACCENT_FONCE, weight=BOLD), self.t("lots sur", 34), self.F(r"1\,000", fs=34))
        l1.move_to(P(0, -0.5)).align_to(P(-6.1, 0), LEFT)
        self.au_mot("141 :")
        self.play(FadeIn(l1, shift=RIGHT * 0.15), FadeIn(c.l[4], shift=RIGHT * 0.12), run_time=0.35)
        l2 = VGroup(self.t("fréquence :", 34), Text("0,141", font_size=36, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.2)
        l2.move_to(P(0, -1.12)).align_to(P(-6.1, 0), LEFT)
        bout = Dot(G(1000, FREQ[-1]), radius=0.08, color=ACCENT)
        self.au_mot("0,141.")
        self.play(FadeIn(l2, shift=RIGHT * 0.15), FadeIn(bout, scale=1.5), run_time=0.35)
        f1 = self.F(r"X\sim\mathcal{B}(50\,;\,0{,}04)", fs=34).move_to(P(0, -1.82)).align_to(P(-6.1, 0), LEFT)
        self.montrer(("0,04,", f1))
        f2 = self.F(r"P(X>3)\approx 0{,}139", fs=40, color=VERT_L).move_to(P(0, -2.6)).align_to(P(-6.1, 0), LEFT)
        ref = DashedLine(G(0, 0.139), G(1000, 0.139), color=VERT_L, stroke_width=3, dash_length=0.12)
        lref = Text("0,139", font_size=26, color=VERT_L).next_to(G(1000, 0.139), RIGHT, buff=0.12).shift(DOWN * 0.22)
        self.au_mot("0,139.")
        self.play(FadeIn(f2, scale=1.2), Create(ref), FadeIn(lref), run_time=0.5)
        st = Text("La fréquence se stabilise.", font_size=30, color=ACCENT_FONCE, weight=BOLD).move_to(P(3.3, 1.85))
        self.au_mot("Plus on simule")
        self.play(FadeIn(st, shift=DOWN * 0.1), Indicate(courbe, color=ACCENT, scale_factor=1.0), run_time=0.8)
        self.attendre_voix(marge=0.8)

    # ── 07 : le piège ──────────────────────────────────────────────────────
    def ecran_piege(self):
        self.nouvel_ecran("07-piege")
        self.tit("Le piège", "Voilà le piège")
        eg = VGroup(Text("4 %", font_size=40, color=ACCENT_FONCE, weight=BOLD), self.F("=", fs=40, color=ACCENT_FONCE),
                    Text("0,04", font_size=40, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.22)
        eg.move_to(P(0, 2.0)).align_to(P(-6.1, 0), LEFT)
        self.montrer(("4 %,", eg[0]), ("0,04.", VGroup(eg[1], eg[2])))
        bon = self.code(["if random() < 0.04:"], fs=30).move_to(P(0, 1.0)).align_to(P(-6.1, 0), LEFT)
        bon.cadre.set_stroke(VERT_L, width=3)
        ok = self.coche(VERT_L, 0.22).next_to(bon, RIGHT, buff=0.3)
        self.play(FadeIn(bon), Create(ok), run_time=0.35)
        mal = self.code(["if random() < 4:"], fs=30).move_to(P(0, -0.1)).align_to(P(-6.1, 0), LEFT)
        mal.cadre.set_stroke(ROUGE_L, width=3)
        self.au_mot("4,")
        self.play(FadeIn(mal), run_time=0.35)
        tv = Text("toujours vrai !", font_size=34, color=ROUGE_L, weight=BOLD).next_to(mal, RIGHT, buff=0.4)
        self.montrer(("toujours vrai", tv))
        # la droite de 0 à 4 : random() reste dans [0 ; 1[
        u, xa, y = 1.45, -5.8, -2.2
        droite = Line(P(xa, y), P(xa + 4.3 * u, y), color=GRIS_L, stroke_width=3)
        rouge = Line(P(xa, y), P(xa + 4 * u, y), color=ROUGE_L, stroke_width=12, stroke_opacity=0.55)
        gr = VGroup(*[VGroup(Line(P(xa + k * u, y + 0.12), P(xa + k * u, y - 0.12), color=GRIS_L, stroke_width=3),
                             Text(str(k), font_size=26, color=GRIS_L).move_to(P(xa + k * u, y - 0.38))) for k in range(5)])
        self.sans_audit(gr)
        ici = Line(P(xa, y), P(xa + u, y), color=ENCRE, stroke_width=8)
        acc = Brace(ici, UP, color=ENCRE, buff=0.12)
        lab = Text("random() est ici", font="Consolas", font_size=28, color=ENCRE).next_to(acc, UP, buff=0.08).align_to(P(xa, 0), LEFT)
        lab4 = Text("< 4 : partout", font="Consolas", font_size=28, color=ROUGE_L).next_to(P(xa + 4.3 * u, y), RIGHT, buff=0.25)
        self.sans_audit(VGroup(lab, lab4))
        self.au_mot("dépasse")
        self.play(FadeIn(droite), FadeIn(gr), Create(rouge), FadeIn(lab4), run_time=0.5)
        self.play(Create(ici), GrowFromCenter(acc), FadeIn(lab), run_time=0.45)
        con = self.code([">>> lot(50)", "50"], fs=30).move_to(P(4.0, -0.75))
        con.l[1].set_color(ROUGE_L)
        self.au_mot("Tous les pots")
        self.margo_court(P(4.6, -2.15), run_time=1.1)          # ⭐ l'instant clé
        self.au_mot("50 renverrait")
        self.play(FadeIn(con.cadre), FadeIn(con.l[0]), run_time=0.3)
        self.au_mot("50 à")
        self.play(FadeIn(con.l[1], scale=1.4), run_time=0.3)
        self.margo_rentre(run_time=1.0)
        self.attendre_voix(marge=0.8)

    # ── 09, 10 ─────────────────────────────────────────────────────────────
    def ecran_metier(self):
        self.nouvel_ecran("09-metier")
        self.tit("La réponse de Sarah", "Sarah a sa réponse")
        grille = lot_grille(rates=(7, 31)).move_to(P(3.75, 0.55))
        l1 = VGroup(self.t("En moyenne :", 34), Text("2 pots ratés", font_size=36, color=ACCENT_FONCE, weight=BOLD),
                    self.t("par lot.", 34)).arrange(RIGHT, buff=0.18)
        l1.move_to(P(0, 1.7)).align_to(P(-6.1, 0), LEFT)
        self.au_mot("2 pots")
        self.play(FadeIn(l1, shift=RIGHT * 0.15), LaggedStart(*[FadeIn(x, scale=0.6) for x in grille], lag_ratio=0.01), run_time=0.6)
        l2 = VGroup(self.t("Environ 14 lots", 34), self.t("sur 100", 34)).arrange(RIGHT, buff=0.2)
        l2.move_to(P(0, 0.55)).align_to(P(-6.1, 0), LEFT)
        l3 = Text("en ont plus de 3 : c'est normal.", font_size=34, color=VERT_L, weight=BOLD).move_to(P(0, -0.05)).align_to(P(-6.1, 0), LEFT)
        self.montrer(("14 lots", l2[0]), ("100 en", l2[1]), ("3 :", l3))
        l4 = Text("Beaucoup plus ?", font_size=34, color=ROUGE_L, weight=BOLD).move_to(P(0, -1.25)).align_to(P(-6.1, 0), LEFT)
        l5 = Text("La machine se dérègle !", font_size=34, color=ROUGE_L, weight=BOLD).move_to(P(0, -1.85)).align_to(P(-6.1, 0), LEFT)
        alerte = VGroup(Triangle(color=ROUGE_L, stroke_width=5).scale(0.5),
                        Text("!", font_size=40, color=ROUGE_L, weight=BOLD)).move_to(P(3.75, -1.6))
        alerte[1].move_to(alerte[0].get_center() + DOWN * 0.08)
        self.montrer(("beaucoup plus", l4))
        self.au_mot("machine")
        self.play(FadeIn(l5, shift=RIGHT * 0.15), FadeIn(alerte, scale=1.3), run_time=0.4)
        self.attendre_voix(marge=0.8)

    def ecran_bac(self):
        self.nouvel_ecran("10-bac")
        self.tit("Au bac", "Au bac")
        q1 = self.t("« Complète la ligne du hasard. »", 32, GRIS_L)
        q2 = self.t("« Que renvoie ce programme de simulation ? »", 32, GRIS_L)
        VGroup(q1, q2).arrange(DOWN, aligned_edge=LEFT, buff=0.12).move_to(P(0, 1.75)).align_to(P(-6.0, 0), LEFT)
        self.montrer(("compléter la ligne", q1), ("d'expliquer", q2))
        ret = Text("Retiens :", font_size=36, color=ACCENT_FONCE, weight=BOLD).move_to(P(0, 0.6)).align_to(P(-6.0, 0), LEFT)
        self.montrer(("Retiens", ret))
        etapes = [("random inférieur à p", VGroup(Text("random() < p", font="Consolas", font_size=32, color=ACCENT_FONCE),
                                                   self.t("simule un événement de probabilité p.", 32)).arrange(RIGHT, buff=0.25)),
                  ("Un compteur", self.t("Un compteur dans une boucle compte les succès.", 32)),
                  ("Et sur beaucoup", self.t("Beaucoup de simulations : la fréquence approche la probabilité.", 32))]
        y = -0.25
        for k, (ext, s) in enumerate(etapes, start=1):
            ligne = VGroup(self.pastille_num(k, ACCENT), s).arrange(RIGHT, buff=0.3)
            if ligne.width > 12.2:
                ligne.scale_to_fit_width(12.2)
            ligne.move_to(P(0, y)).align_to(P(-6.0, 0), LEFT)
            self.montrer((ext, ligne))
            y -= 0.85
        self.attendre_voix(marge=0.8)

    # ── 11 : le défi et sa correction ──────────────────────────────────────
    def fig_panier(self):
        planche = Rectangle(width=1.7, height=1.15, stroke_color=ENCRE, stroke_width=4).move_to(P(4.3, 0.6))
        carre = Rectangle(width=0.6, height=0.45, stroke_color=ENCRE, stroke_width=3).move_to(planche.get_bottom() + UP * 0.38)
        cercle = Line(P(3.85, -0.05), P(4.75, -0.05), color=ACCENT, stroke_width=6)
        filet = VGroup(*[Line(P(3.85 + 0.18 * i, -0.05), P(3.97 + 0.13 * i, -0.75), color=ENCRE, stroke_width=2, stroke_opacity=0.7)
                         for i in range(6)])
        ballon = VGroup(Circle(radius=0.3, fill_color=ACCENT, fill_opacity=1, stroke_color="#7a3d0c", stroke_width=2),
                        Line(P(-0.3, 0), P(0.3, 0), color="#7a3d0c", stroke_width=2),
                        Line(P(0, -0.3), P(0, 0.3), color="#7a3d0c", stroke_width=2)).move_to(P(2.9, 0.9))
        fig = VGroup(planche, carre, cercle, filet, ballon)
        fig.shift(P(5.0, 0.45) - planche.get_center())
        self.au_mot("basketteuse")
        self.play(FadeIn(VGroup(planche, carre, cercle, filet)), FadeIn(ballon, shift=UP * 0.3), run_time=0.5)

    def ecran_correction_defi(self):
        self.nouvel_ecran("11b-correction")
        tit = Text("Correction", font_size=44, color=VERT_L, weight=BOLD).to_edge(UP, buff=0.45).align_to(P(-6.1, 0), LEFT)
        self.au_mot("Correction")
        self.play(FadeIn(tit, shift=DOWN * 0.15), run_time=0.4)
        f1 = self.F(r"\dfrac{3}{4}", r"=0{,}75", fs=40)
        f1.move_to(P(0, 1.85)).align_to(P(-6.1, 0), LEFT)
        self.au_mot("trois sur quatre")
        self.play(FadeIn(f1[0], shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("0,75 :")
        self.play(FadeIn(f1[1], shift=RIGHT * 0.1), run_time=0.35)
        c = self.code(["if ..........:", "    paniers = paniers + 1"], fs=32).move_to(P(0, 0.05)).align_to(P(-6.1, 0), LEFT)
        self.au_mot("si random")
        self.poser_code(c)
        self.play(*[FadeIn(x, shift=RIGHT * 0.12) for x in c.l], run_time=0.35)
        self.au_mot("0,75,")
        self.remplir(c, 0, "if random() < 0.75:", accent="random() < 0.75")
        self.au_mot("le panier est marqué")
        self.surligner(c, 1, color=VERT_L)
        f2 = self.F(r"20\times 0{,}75", r"=15", fs=42, color=VERT_L).move_to(P(0, -1.75)).align_to(P(-6.1, 0), LEFT)
        moy = self.t("paniers en moyenne", 34, VERT_L)
        self.sur_ligne(f2, (moy, moy[1]), buff=0.3)     # « a » : sans jambage
        self.au_mot("20 fois")
        self.play(FadeIn(f2[0], shift=RIGHT * 0.1), run_time=0.35)
        self.au_mot("15 paniers")
        self.play(FadeIn(f2[1], scale=1.3), run_time=0.35)
        self.au_mot("en moyenne.")
        self.play(FadeIn(moy, shift=RIGHT * 0.1), run_time=0.35)
        self.encadrer(VGroup(f2, moy), VERT_L)
        self.attendre_voix(marge=0.8)

    def construct(self):
        gras = lambda s, fs=32: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        self.question_garde = ["Combien de pots ratés", "dans un lot ?"]
        self.ecran_garde("Simuler", ["Combien de pots", "dans un lot"], figure=self.fig_garde)
        self.ecran_situation()
        self.ecran_random()
        self.ecran_un_pot()
        # 04 : probabilité 0,3
        x0, x1, y = -5.6, 1.0, 1.9
        xz = x0 + 0.3 * (x1 - x0)
        zone = Line(P(x0, y), P(xz, y), color=VERT_L, stroke_width=16)
        lz = self.F(r"0{,}3", fs=30, color=VERT_L).move_to(P(xz, y + 0.42))
        zg = VGroup(zone, lz)
        zg._fixe = True
        r1 = VGroup(cons("random() < 0.3", 30, VERT_L), self.t(": probabilité 0,3", 30, VERT_L)).arrange(RIGHT, buff=0.2)
        r2 = VGroup(cons("random() > 0.3", 30), self.t(": probabilité 0,7", 30)).arrange(RIGHT, buff=0.2)
        r3 = VGroup(cons("random() == 0.3", 30), self.t(": presque jamais", 30)).arrange(RIGHT, buff=0.2)
        ch = [[("random", cons("random() >", 32)), ("0,3", cons_apres("0.3", 32))],
              [("random", cons("random() ==", 32)), ("0,3", cons_apres("0.3", 32))],
              [("random", cons("random() <", 32)), ("0,3", cons_apres("0.3", 32))]]
        self.ecran_question("04", [gras("Pour simuler un événement"), gras("de probabilité 0,3, on teste :")], ch, 2,
                            ["Pour simuler", "0,3,"],
                            [("zone", zg), ("0,3.", r1), ("0,7.", r2), ("presque jamais", r3)],
                            figure=self.fig_q04)
        self.ecran_lot()
        self.ecran_repeter()
        self.ecran_piege()
        # 08 : l'espérance
        l1 = self.dits(["On lance", "50 un"], [gras("On lance"), Text("lot(50)", font="Consolas", font_size=32, color=ENCRE)])
        l1.arrange(RIGHT, buff=0.22)
        e1 = self.F(r"E(X)=n\times p", fs=40)
        e2 = self.F(r"=50\times 0{,}04=2", fs=40, color=VERT_L)
        e3 = VGroup(self.t("En moyenne :", 32), Text("2 pots ratés par lot", font_size=34, color=VERT_L, weight=BOLD)).arrange(RIGHT, buff=0.2)
        self.ecran_question("08", [l1, gras("un très grand nombre de fois."), gras("En moyenne, il renvoie environ :")],
                            ["2", "4", "0,04"], 0, [None, "très grand", "En moyenne"],
                            [("n fois", e1), ("égale 2", e2), ("2 pots", e3)],
                            figure=lambda: self._fig_code(LOT, 24))
        self.ecran_metier()
        self.ecran_bac()
        # 11 : le défi
        d0 = VGroup(self.t("Une basketteuse réussit", 34), Text("3 lancers francs", font_size=34, color=ACCENT_FONCE, weight=BOLD),
                    Text("sur 4.", font_size=34, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.18)
        d1 = VGroup(self.pastille_num(1, ACCENT), self.t("Quelle ligne simule un lancer réussi ?", 32)).arrange(RIGHT, buff=0.25)
        cd = self.code(["if ..........:", "    paniers = paniers + 1"], fs=30)
        d2 = VGroup(self.pastille_num(2, ACCENT), self.t("En moyenne, combien de paniers sur 20 lancers ?", 32)).arrange(RIGHT, buff=0.25)
        for d in (d1, d2):
            d[0][1]._pas_audit = True
        d0.move_to(P(0, 1.55)).align_to(P(-6.1, 0), LEFT)
        d1.move_to(P(0, 0.75)).align_to(P(-6.1, 0), LEFT)
        cd.move_to(P(0, -0.25)).align_to(P(-5.5, 0), LEFT)
        d2.move_to(P(0, -1.4)).align_to(P(-6.1, 0), LEFT)
        d0a, d0b = VGroup(d0[0], d0[1]), d0[2]
        for m in (d0a, d0b, d1, cd, d2):
            m._fixe = True
        self.ecran_defi("11", [("3 lancers", d0a), ("4.", d0b), ("Première étape", d1), ([("quelle ligne", [0, 1])], cd), ("20 lancers", d2)],
                        figure=self.fig_panier)
        self.ecran_correction_defi()
        self.ecran_appris([
            ("1.", "random() donne un nombre au hasard\nentre 0 et 1."),
            ("Le test random", "Le test random() < p est vrai\navec la probabilité p."),
            ("Une boucle et un compteur", "Une boucle et un compteur\nsimulent une loi binomiale."),
            ("Et en répétant", "En répétant la simulation, la fréquence\ns'approche de la probabilité.")], cle="12-finale")
        self.ecran_suite("13-suite", ["l'épisode suivant", "exercice type bac"],
                         [self.sans_audit(Text("Épisode 6", font_size=34, color=GRIS_L, weight=BOLD)),
                          Text("Un exercice type bac : balayage et Python", font_size=44, color=ENCRE, weight=BOLD)])
        self.ecran_fin_lycee("14-abonne")

    def _fig_code(self, lignes, fs):
        c = self.code(lignes, fs=fs, larg=7.6, numeros=True)
        c.align_to(P(0, 2.6), UP).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(c), run_time=0.4)
        return c.get_bottom()[1]
