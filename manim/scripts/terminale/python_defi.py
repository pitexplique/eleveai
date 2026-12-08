# python_defi.py
# EleveAI — Maths Tle spé — « Algorithmique et Python », épisode 6 (16:9), ceinture MARRON.
# « Un exercice type bac : valeur approchée à 10⁻² près » — Chloé, apicultrice (Les maths des métiers ; métier MANUEL).
# Micro du coach : python_defi (notion algorithmique_python).
# Charte lycée (manim/CHARTE-LYCEE.md), fond ARDOISE. Socle : python_commun.py.
# Voix : manim/voix/terminale-python-defi.json (validée par Frédéric) ; marques : python_defi_marques.json.
#
# Le modèle : N(t) = 30 + 20 e^(−0,2t) milliers d'abeilles après t semaines ; fragile sous 35 000.
#
# Clé de voix → écran :
#   · 00-garde : titre, question, échelle (marron), la ruche ;
#   · 01-situation : Chloé, la ruche qui perd ses abeilles, N(t), « fragile sous 35 » ;
#   · 02-modele : la courbe de N, N(0) = 50, asymptote y = 30, droite y = 35, alpha marqué ;
#   · 03/03b : N(0) vaut… (B : 50) ;
#   · 04-programme : le programme du bac NUMÉROTÉ, les pointillés se remplissent au mot ;
#   · 05-resultat : la console 6.9399999999998965 → 6,94 ; encadrement 6,93 < α < 6,94 ;
#   · 06/06b : ce qu'on peut affirmer (A : l'encadrement) ;
#   · 07-exact : la résolution exacte (e^(−0,2t) = 0,25, t = 5 ln 4 ≈ 6,93) ;
#   · 08-piege : seuil 30 = la limite, la boucle ne s'arrête jamais — ⭐ LE MARGOUILLAT COURT ICI, une seule fois ;
#   · 09-metier, 10-bac, 11-defi / 11b-correction (pas 0,001 → 10⁻³ près, 6,932), 12-finale,
#     13-suite (« Tu as fini la notion »), 14-abonne.
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run manim/scripts/terminale/python_defi.py PythonDefiTerminale
# Aperçu : bash scripts/ql-equadiff.sh python_defi PythonDefiTerminale
# HD (par la FILE seulement) : python -m manim render -qh --disable_caching manim/scripts/terminale/python_defi.py PythonDefiTerminale -o eleveai-maths-terminale-python-defi --media_dir manim/scripts/terminale/media-python-defi

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from python_commun import *  # noqa: E402,F401,F403
from python_commun import _muet  # noqa: E402


# ── les valeurs, vérifiées en Python pur (le programme du bac, tel quel) ─────
def N(t):
    return 30 + 20 * math.exp(-0.2 * t)


def alpha(pas=0.01):
    u = 0
    while N(u) > 35:
        u = u + pas
    return u


A_EXACT = 5 * math.log(4)
assert N(0) == 50
assert repr(alpha()) == "6.9399999999998965"                 # 05 : ce que la console affiche VRAIMENT
assert round(alpha(), 2) == 6.94 and N(6.93) > 35 > N(6.94)  # 6,93 < α < 6,94
assert 6.93 < A_EXACT < 6.94 and abs(A_EXACT - 6.9315) < 1e-4 and abs(math.exp(-0.2 * A_EXACT) - 0.25) < 1e-12
assert repr(alpha(0.001)) == "6.93200000000065" and round(alpha(0.001), 3) == 6.932   # 11b
assert all(N(t) > 30 for t in range(0, 150))   # 08 : seuil 30 jamais atteint en maths (⚠️ en flottants, N(u) == 30.0 vers u ≈ 180)

PROGRAMME = ["from math import *", "def N(t):", "    return 30 + 20*exp(-0.2*t)", "def alpha():", "    u = 0",
             "    while ..........:", "        u = ..........", "    return u"]
MIEL, MIEL_T = "#d9a441", "#8a5a1c"


def ruche(s=1.0):
    """Une ruche en paille (cinq bourrelets), sa porte, son support."""
    g = VGroup()
    y = 0
    for w in (1.7, 1.62, 1.45, 1.18, 0.78):
        g.add(RoundedRectangle(width=w, height=0.36, corner_radius=0.17, fill_color=MIEL, fill_opacity=1,
                               stroke_color=MIEL_T, stroke_width=2.5).move_to(P(0, y)))
        y += 0.3
    porte = Ellipse(width=0.42, height=0.3, fill_color="#2a1a0c", fill_opacity=1, stroke_width=0).move_to(P(0, -0.07))
    pied = Rectangle(width=2.1, height=0.14, fill_color="#7a5230", fill_opacity=1, stroke_width=0).move_to(P(0, -0.27))
    return VGroup(*reversed(g), porte, pied).scale(s)


def abeille(s=1.0):
    corps = Ellipse(width=0.26, height=0.16, fill_color="#f2c230", fill_opacity=1, stroke_color="#2a1a0c", stroke_width=1.5)
    raies = VGroup(*[Line(P(x, -0.07), P(x, 0.07), color="#2a1a0c", stroke_width=2.5) for x in (-0.03, 0.05)])
    ailes = VGroup(*[Ellipse(width=0.14, height=0.1, fill_color=WHITE, fill_opacity=0.75, stroke_width=0).move_to(P(dx, 0.1))
                     for dx in (-0.04, 0.06)])
    return VGroup(ailes, corps, raies).scale(s)


class PythonDefiTerminale(PythonBase):
    fichier_marques = "python_defi_marques.json"
    nom_voix = "terminale-python-defi"
    ceinture = "marron"
    titre = "Un exercice type bac"
    identite = "Algorithmique et Python · épisode 6 · Maths Tle spé"
    metier = "Chloé, apicultrice"

    # ── outils ─────────────────────────────────────────────────────────────
    def formule_N(self, fs=36):
        return self.F("N(t)=", "30", "+20e^{-0{,}2t}", fs=fs)

    def graphe_N(self, bg, hd, tmax=16.5, grad_t=range(2, 17, 2), fs=24):
        g = self.repere((0, tmax), (0, 56), bg, hd)
        ax = g.axes(sw=3, color=ENCRE)
        grad = VGroup(*[g.graduation(x, str(x), fs=fs, color=GRIS_L) for x in grad_t])
        for y in (10, 20, 30, 40, 50):
            tr = Line(g.G(0, y) + LEFT * 0.08, g.G(0, y) + RIGHT * 0.08, stroke_width=2, color=GRIS_L)
            grad.add(tr, Text(str(y), font_size=fs, color=GRIS_L).next_to(tr, LEFT, buff=0.08))
        noms = VGroup(Text("t (semaines)", font_size=fs, color=GRIS_L).next_to(g.G(tmax, 0), UP, buff=0.12).align_to(g.G(tmax, 0), RIGHT),
                      Text("N (milliers)", font_size=fs, color=GRIS_L).next_to(g.G(0, 56), RIGHT, buff=0.15))
        return g, self.sans_audit(VGroup(ax, grad, noms))

    # ── 00 ─────────────────────────────────────────────────────────────────
    def fig_garde(self):
        r = ruche(1.25).move_to(P(-3.9, -0.2))
        bs = VGroup(*[abeille(1.3).move_to(r.get_center() + P(dx, dy)) for dx, dy in ((1.3, 0.9), (-1.35, 0.5), (1.1, -0.3))])
        self.play(FadeIn(r, shift=UP * 0.1), FadeIn(bs), run_time=0.4)

    # ── 01 ─────────────────────────────────────────────────────────────────
    def ecran_situation(self):
        self.nouvel_ecran("01-situation")
        p = personne(PEAUX[3], "#5a3418", "#c98a1b", longs=True, s=0.85)
        nom = VGroup(Text("Chloé", font_size=36, color=ENCRE, weight=BOLD), self.t("apicultrice", 30, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        bloc = VGroup(p, nom).arrange(RIGHT, buff=0.3).move_to(P(-4.0, 1.9))
        self.montrer(("Voici Chloé", bloc))
        r = ruche(1.2).move_to(P(-4.2, -1.0))
        pos = [(1.35, 0.9), (-1.4, 0.6), (1.5, -0.1), (-1.2, 1.3), (0.4, 1.55), (-1.55, -0.3)]
        bs = VGroup(*[abeille(1.2).move_to(r.get_center() + P(dx, dy)) for dx, dy in pos])
        self.au_mot("apicultrice")
        self.play(FadeIn(r, shift=UP * 0.1), FadeIn(bs), run_time=0.45)
        flocons = VGroup(*[Text("❄", font_size=34, color=GRIS_L).move_to(P(x, y)) for x, y in ((-5.9, 0.6), (-2.4, 0.3), (-2.8, -2.4))])
        self.au_mot("En hiver")
        self.play(FadeIn(flocons, shift=DOWN * 0.2), run_time=0.35)
        self.au_mot("perd des abeilles")
        self.play(*[FadeOut(b, shift=UP * 0.5 + RIGHT * 0.3) for b in bs[3:]], run_time=0.7)
        f = self.formule_N(44)
        f.move_to(P(2.3, 1.2))
        leg = self.t("en milliers d'abeilles, après t semaines", 30, GRIS_L)
        self.col(leg, 0.45, xl=f.get_left()[0])
        self.montrer(("en milliers", leg), ("N de t égale", f[0]), ("30, plus", f[1]), ("20 fois", f[2]))
        fr = self.sur_ligne(Text("Ruche fragile si", font_size=36, color=ENCRE), self.F(r"N(t)<35", fs=36, color=ACCENT_FONCE), buff=0.25)
        fr.move_to(P(0, -0.75)).align_to(f, LEFT)
        self.montrer(("En dessous de 35", fr))
        q = Text("Quand ?", font_size=40, color=ACCENT_FONCE, weight=BOLD).next_to(fr, DOWN, buff=0.55).align_to(f, LEFT)
        self.montrer(("veut savoir quand", q, "pop"))
        self.attendre_voix(marge=0.8)

    # ── 02 ─────────────────────────────────────────────────────────────────
    def ecran_modele(self):
        self.nouvel_ecran("02-modele")
        g, deco = self.graphe_N((-5.6, -2.6), (1.2, 2.5))
        self.add(deco)
        self.play(FadeIn(deco), run_time=0.3)
        f0 = self.F("N(0)", "=30+20", "=50", fs=38)
        self.col(f0, 1.7)
        d0 = Dot(g.G(0, 50), radius=0.09, color=ACCENT)
        self.montrer(("N de 0", f0[0]), ("30 plus", f0[1]))
        self.au_mot("50 000")
        self.play(FadeIn(f0[2], shift=RIGHT * 0.1), FadeIn(d0, scale=1.6), run_time=0.35)
        dep = self.sans_audit(self.t("50 000 abeilles au départ", 30, GRIS_L))
        self.col(dep, 1.05)
        self.play(FadeIn(dep, shift=RIGHT * 0.1), run_time=0.3)
        c = g.courbe(N, 0, 16, ENCRE, 5)
        self.au_mot("La fonction décroît")
        self.play(Create(c), run_time=1.1)
        asy = DashedLine(g.G(0, 30), g.G(16.5, 30), color=GRIS_L, stroke_width=3, dash_length=0.12)
        la = self.F("y=30", fs=30, color=GRIS_L).next_to(g.G(16.5, 30), DOWN, buff=0.12).align_to(g.G(16.5, 0), RIGHT)
        dec = self.t("N décroît vers 30", 32)
        self.col(dec, 0.15)
        self.au_mot("30. On")
        self.play(Create(asy), FadeIn(la), FadeIn(dec, shift=RIGHT * 0.1), run_time=0.45)
        a = A_EXACT
        pa = Dot(g.G(a, 35), radius=0.09, color=ACCENT)
        va = DashedLine(g.G(a, 35), g.G(a, 0), color=ACCENT, stroke_width=3, dash_length=0.1)
        lab = self.F(r"\alpha", fs=36, color=ACCENT_FONCE).next_to(g.G(a, 0) + UP * 0.1, UR, buff=0.1)   # 07/12 HD : sous l'axe, il touchait le pied de page
        s35 = Line(g.G(0, 35), g.G(16.5, 35), color=ACCENT, stroke_width=3)
        l35 = self.F("y=35", fs=30, color=ACCENT_FONCE).next_to(g.G(16.5, 35), UP, buff=0.12).align_to(g.G(16.5, 0), RIGHT)
        cherche = VGroup(self.t("On cherche", 32), self.F(r"\alpha", fs=34, color=ACCENT_FONCE), self.t("tel que", 32)).arrange(RIGHT, buff=0.18)
        self.col(cherche, -0.75)
        fa = self.F(r"N(\alpha)=35", fs=40, color=ACCENT_FONCE)
        self.col(fa, -1.6)
        self.montrer(("On cherche", cherche))
        self.au_mot("le nombre alpha")
        self.play(FadeIn(pa, scale=1.6), Create(va), FadeIn(lab), run_time=0.45)
        self.au_mot("35.")
        self.play(Create(s35), FadeIn(l35), FadeIn(fa, scale=1.2), run_time=0.45)
        self.bring_to_front(c, pa)
        self.attendre_voix(marge=0.8)

    # ── 04 ─────────────────────────────────────────────────────────────────
    def ecran_programme(self):
        self.nouvel_ecran("04-programme")
        self.tit("Le programme du bac", "Au bac")
        c = self.code(PROGRAMME, fs=30, numeros=True)
        c.move_to(P(0, -0.35)).align_to(P(-6.3, 0), LEFT)
        self.au_mot("ce programme")
        self.poser_code(c)
        self.taper(c, [(None, list(range(8)))], rt=0.3)
        self.au_mot("pointillés")
        self.play(Indicate(VGroup(c.l[5], c.l[6]), color=ACCENT, scale_factor=1.08), run_time=0.6)
        b = None
        for ext, k in (("from math", 0), ("def N, de t", 1), ("return 30", 2), ("def alpha", 3), ("u égale 0", 4), ("Tant que", 5)):
            self.au_mot(ext)
            b = self.surligner(c, k, b)
        self.au_mot("35 :")
        self.remplir(c, 5, "    while N(u) > 35:", accent="N(u) > 35", rt=0.4)
        self.au_mot("u égale u plus")
        b = self.surligner(c, 6, b)
        self.au_mot("0,01. return")
        self.remplir(c, 6, "        u = u + 0.01", accent="u + 0.01", rt=0.4)
        self.au_mot("return u")
        b = self.surligner(c, 7, b)
        x0 = 2.0
        bal = Text("Un balayage", font_size=38, color=ACCENT_FONCE, weight=BOLD)
        self.col(bal, 1.6, xl=x0)
        self.montrer(("balayage", bal))
        av = VGroup(self.t("u avance de 0,01", 32), self.t("en 0,01", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.col(av, 0.6, xl=x0)
        self.au_mot("0,01 en")
        b = self.surligner(c, 6, b)
        self.play(FadeIn(av, shift=RIGHT * 0.1), run_time=0.35)
        st = self.t("et s'arrête dès que", 32)
        self.col(st, -0.55, xl=x0)
        cond = self.F(r"N(u)\leq 35", fs=38, color=ACCENT_FONCE)
        self.col(cond, -1.3, xl=x0)
        self.au_mot("on s'arrête")
        b = self.surligner(c, 5, b, color=VERT_L)
        self.play(FadeIn(st, shift=RIGHT * 0.1), run_time=0.35)
        self.montrer(("35 ou moins", cond, "pop"))
        self.attendre_voix(marge=0.8)

    # ── 05 ─────────────────────────────────────────────────────────────────
    def ecran_resultat(self):
        self.nouvel_ecran("05-resultat")
        self.tit("Ce que Python affiche", "Python affiche")
        con = self.console("alpha()", fs=32, color=ENCRE)
        con.move_to(P(0, 1.75)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(con), run_time=0.3)
        res = self.sans_audit(Text("6.9399999999998965", font="Consolas", font_size=34, color=VERT_L))
        res.next_to(con, DOWN, buff=0.3).align_to(con[1][1], LEFT)
        self.au_mot("6,9399999")
        self.play(FadeIn(res, shift=RIGHT * 0.1), run_time=0.4)
        arr = VGroup(MathTex(r"\approx", font_size=40 * K_TEX, color=ACCENT_FONCE),
                     Text("6,94", font_size=40, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.2)
        arr.next_to(res, RIGHT, buff=0.35)
        self.montrer(("6,94 :", arr, "pop"))
        err = VGroup(self.t("petites erreurs d'arrondi", 28, GRIS_L), self.t("en ajoutant 0,01", 28, GRIS_L)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)   # 07/12 HD : sur une ligne, il collait à N(6,93)
        err.next_to(res, DOWN, buff=0.3).align_to(res, LEFT)
        self.montrer(("0,01. Donc", err))
        # la droite graduée du balayage
        xa, xb, va, vb = -5.6, 0.6, 6.90, 6.96
        X = lambda v: xa + (v - va) / (vb - va) * (xb - xa)  # noqa: E731
        yd = -1.35
        axe = Line(P(xa - 0.2, yd), P(xb + 0.2, yd), color=ENCRE, stroke_width=3)
        tics = VGroup()
        for k in range(7):
            v = va + k / 100
            tr = Line(P(X(v), yd - 0.1), P(X(v), yd + 0.1), color=GRIS_L, stroke_width=2)
            tics.add(tr, Text(f"6,9{k}", font_size=24, color=GRIS_L).next_to(tr, DOWN, buff=0.12))
        droite = self.sans_audit(VGroup(axe, tics))
        n1 = self.sur_ligne(self.F(r"N(6{,}93)", fs=36), self.F(r">35", fs=36), buff=0.15)
        n2 = self.sur_ligne(self.F(r"N(6{,}94)", fs=36), self.F(r"<35", fs=36), buff=0.15)
        self.col(n1, 0.6)
        self.col(n2, -0.25)
        d1 = Dot(P(X(6.93), yd), radius=0.1, color=ACCENT)
        d2 = Dot(P(X(6.94), yd), radius=0.1, color=VERT_L)
        self.au_mot("Donc N")
        self.play(FadeIn(droite), run_time=0.35)
        self.au_mot("6,93 est")
        self.play(FadeIn(n1[0], shift=RIGHT * 0.1), FadeIn(d1, scale=1.6), run_time=0.35)
        self.montrer(("35, et", n1[1]))
        self.au_mot("6,94 est")
        self.play(FadeIn(n2[0], shift=RIGHT * 0.1), FadeIn(d2, scale=1.6), run_time=0.35)
        self.montrer(("dessous", n2[1]))
        enc = self.F(r"6{,}93", r"<\alpha<", r"6{,}94", fs=44, color=ACCENT_FONCE)
        if enc.width > 4.0:
            enc.scale_to_fit_width(4.0)
        self.col(enc, -1.3)
        seg = Line(P(X(6.93), yd), P(X(6.94), yd), color=ACCENT, stroke_width=9)
        pa = Dot(P(X(A_EXACT), yd), radius=0.07, color=ENCRE)
        la = self.F(r"\alpha", fs=34, color=ACCENT_FONCE).next_to(pa, UP, buff=0.18)
        self.au_mot("alpha est entre")
        self.play(Create(seg), FadeIn(pa, scale=1.5), FadeIn(la), run_time=0.4)
        t1 = Text("6,94", font_size=34, color=VERT_L, weight=BOLD)
        t2 = Text("est une valeur approchée de", font_size=34)
        al = self.F(r"\alpha", fs=34)
        a_ = Text("à", font_size=34)
        dix = self.F(r"10^{-2}", fs=34, color=VERT_L)
        pr = Text("près", font_size=34)
        fin = self.sur_ligne((t1, t1[0]), (t2, t2[0]), (al, al[0][0]), (a_, a_[0]), (dix, dix[0][0]), (pr, pr[1]), buff=0.2)
        fin.move_to(P(-0.4, -2.65))
        self.montrer(("6,93 et", VGroup(enc[0], enc[1])), ("6,94 : 6,94", VGroup(enc[2], t1)))
        self.encadrer(enc, ACCENT)
        self.montrer(("est une valeur", VGroup(t2, al)), ("10 puissance moins 2 près", VGroup(a_, dix, pr)))
        self.attendre_voix(marge=0.8)

    # ── 07 ─────────────────────────────────────────────────────────────────
    def ecran_exact(self):
        self.nouvel_ecran("07-exact")
        self.tit("Vérifier par le calcul", "On peut vérifier")
        x0 = -5.6
        l1 = self.F("30+20e^{-0{,}2t}", "=35", fs=44)
        l2 = self.F("e^{-0{,}2t}", "=0{,}25", fs=44)
        l3 = self.F("t", "=5\\ln 4", r"\approx 6{,}93", fs=44)
        for l, y in ((l1, 1.4), (l2, 0.25), (l3, -0.9)):
            l.move_to(P(0, y)).align_to(P(x0, 0), LEFT)
        for l in (l2, l3):           # les signes « = » alignés
            l.shift(RIGHT * (l1[1][0].get_x() - l[1][0].get_x()))
        self.montrer(("30 plus", l1[0]), ("35 donne", l1[1]), (("e puissance", 2), l2[0]), ("0,25", l2[1]),
                     ("donc t égale", l3[0]), ("5 ln 4", l3[1]), ("6,93.", l3[2], "pop"))
        self.encadrer(l3, ACCENT)
        ok = VGroup(self.coche(VERT_L, 0.26), Text("Le programme avait raison.", font_size=36, color=VERT_L, weight=BOLD)).arrange(RIGHT, buff=0.3)
        ok.move_to(P(0, -2.3)).align_to(P(x0, 0), LEFT)
        self.montrer(("Le programme avait raison", ok))
        self.attendre_voix(marge=0.8)

    # ── 08 : le piège ──────────────────────────────────────────────────────
    def ecran_piege(self):
        self.nouvel_ecran("08-piege")
        self.tit("Le piège : un seuil jamais atteint", "Voilà le piège")
        c = self.code(["while N(u) > 35:", "    u = u + 0.01"], fs=32).move_to(P(0, 1.45)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(c), run_time=0.35)
        self.au_mot("remplace 35")
        b = self.surligner(c, 0)
        self.au_mot("30 ?")
        self.remplir(c, 0, "while N(u) > 30:", accent="30", rt=0.4)
        g, deco = self.graphe_N((0.95, -2.2), (6.0, 1.9), tmax=26, grad_t=range(5, 26, 5))
        cb = g.courbe(N, 0, 25.5, ENCRE, 5)
        self.au_mot("N de t reste")
        self.play(FadeIn(deco), Create(cb), run_time=0.8)
        asy = DashedLine(g.G(0, 30), g.G(26, 30), color=ROUGE_L, stroke_width=4, dash_length=0.12)
        la = self.F("y=30", fs=30, color=ROUGE_L).next_to(g.G(26, 30), DOWN, buff=0.15).align_to(g.G(26, 0), RIGHT)
        lim = self.t("30 : la limite", 32, ROUGE_L)
        lim.next_to(c, DOWN, buff=0.45).align_to(c, LEFT)
        self.au_mot("30, sa limite")
        self.play(Create(asy), FadeIn(la), FadeIn(lim, shift=RIGHT * 0.1), run_time=0.45)
        vrai = VGroup(self.F(r"N(u)>30", fs=34), self.t("toujours vrai", 32, ROUGE_L)).arrange(RIGHT, buff=0.3)
        vrai.next_to(lim, DOWN, buff=0.4).align_to(c, LEFT)
        self.au_mot("La condition")
        b = self.surligner(c, 0, b, color=ROUGE_L)
        self.montrer(("toujours vraie", vrai))
        jam = Text("La boucle ne s'arrête jamais.", font_size=34, color=ROUGE_L, weight=BOLD)
        jam.next_to(vrai, DOWN, buff=0.45).align_to(c, LEFT)
        self.montrer(("la boucle ne", jam, "pop"))
        self.margo_court(g.G(23, 30) + UP * 0.55, run_time=1.1)   # ⭐ l'instant clé : il court le long de l'asymptote
        con = Text("Avant de chercher un seuil, regarde la limite.", font_size=34, color=ACCENT_FONCE, weight=BOLD).move_to(P(0, -3.0))
        self.montrer(("Avant de chercher", con))
        self.margo_rentre(run_time=0.9)
        self.attendre_voix(marge=0.8)
        del b

    # ── 09, 10 ─────────────────────────────────────────────────────────────
    def ecran_metier(self):
        self.nouvel_ecran("09-metier")
        self.tit("La réponse de Chloé", "Chloé a sa réponse")
        x0 = -6.0
        a = VGroup(self.t("Au bout d'environ", 36), Text("6,94 semaines", font_size=38, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.2)
        a.move_to(P(0, 1.5)).align_to(P(x0, 0), LEFT)
        self.montrer(("au bout d'environ", a[0]), ("6,94 semaines", a[1], "pop"))
        p7 = self.t("presque 7 semaines,", 32, GRIS_L).next_to(a, DOWN, buff=0.25).align_to(P(x0, 0), LEFT)
        self.montrer(("7 semaines", p7))
        s = self.sans_audit(VGroup(self.t("la ruche passe sous", 36), Text("35 000 abeilles.", font_size=38, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.2))
        s.next_to(p7, DOWN, buff=0.35).align_to(P(x0, 0), LEFT)
        self.montrer(("la ruche passe", s[0]), ("35 000", s[1]))
        r = ruche(1.1).move_to(P(3.9, -1.2))
        pot = VGroup(RoundedRectangle(width=0.55, height=0.62, corner_radius=0.1, fill_color=MIEL, fill_opacity=0.9, stroke_color=ENCRE, stroke_width=2),
                     Rectangle(width=0.6, height=0.14, fill_color=GRIS_L, fill_opacity=1, stroke_width=0)).arrange(DOWN, buff=0).move_to(P(5.6, -1.6))
        pot[1].next_to(pot[0], UP, buff=0)
        nour = self.t("Elle prévoit de la nourrir avant.", 34, VERT_L).move_to(P(0, -1.3)).align_to(P(x0, 0), LEFT)
        self.au_mot("Elle prévoit")
        self.play(FadeIn(r, shift=UP * 0.1), FadeIn(nour, shift=RIGHT * 0.1), run_time=0.4)
        self.montrer(("nourrir", pot, "pop"))
        self.attendre_voix(marge=0.8)

    def ecran_bac(self):
        self.nouvel_ecran("10-bac")
        self.tit("La rédaction au bac", "La rédaction")
        x0 = -6.0
        l1 = VGroup(self.pastille_num(1, ACCENT), self.t("Compléter : la condition du while, et le pas.", 34)).arrange(RIGHT, buff=0.3)
        l2 = VGroup(self.pastille_num(2, ACCENT), self.t("Donner la valeur renvoyée, et ce qu'elle signifie :", 34)).arrange(RIGHT, buff=0.3)
        sa = Text("une valeur approchée de", font_size=34, color=ACCENT_FONCE)
        al = self.F(r"\alpha", fs=34, color=ACCENT_FONCE)
        a_ = Text("à", font_size=34, color=ACCENT_FONCE)
        dix = self.F(r"10^{-2}", fs=34, color=ACCENT_FONCE)
        pr = Text("près", font_size=34, color=ACCENT_FONCE)
        sous = self.sur_ligne((sa, sa[0]), (al, al[0][0]), (a_, a_[0]), (dix, dix[0][0]), (pr, pr[1]), buff=0.2)
        al.align_to(sa[1], DOWN)
        l3 = VGroup(self.pastille_num(3, ACCENT), self.t("Vérifier que le seuil est atteignable (la limite).", 34)).arrange(RIGHT, buff=0.3)
        l1.move_to(P(0, 1.6)).align_to(P(x0, 0), LEFT)
        l2.move_to(P(0, 0.55)).align_to(P(x0, 0), LEFT)
        sous.move_to(P(0, -0.2)).align_to(P(x0 + 0.78, 0), LEFT)
        l3.move_to(P(0, -1.3)).align_to(P(x0, 0), LEFT)
        self.montrer(("On complète", l1), ("On donne la valeur", l2), ("une valeur approchée", VGroup(sa, al)),
                     ("10 puissance moins 2", VGroup(a_, dix, pr)), ("Et on vérifie", l3))
        self.attendre_voix(marge=0.8)

    # ── 11 : le défi ───────────────────────────────────────────────────────
    def defi(self):
        # 07/12 HD : le cadre est taillé pour la ligne FINALE (0.001), sinon elle débordait ; on pose ensuite le 0.01
        cd = self.code(["def alpha():", "    u = 0", "    while N(u) > 35:", "        u = u + 0.001", "    return u"], fs=30)
        cd.move_to(P(0, 0.2)).align_to(P(-6.2, 0), LEFT)
        cd.l.submobjects[3] = cd.ligne_neuve(3, "        u = u + 0.01")
        cd.src[3] = "        u = u + 0.01"

        def figure():
            self.au_mot("Dans alpha")
            self.poser_code(cd)
            self.play(*[FadeIn(l, shift=RIGHT * 0.12) for l in cd.l], run_time=0.35)
            b = self.surligner(cd, 3)
            self.au_mot("0,001.")
            self.remplir(cd, 3, "        u = u + 0.001", accent="0.001", rt=0.4)
            del b

        x1 = -0.3
        d1 = VGroup(self.pastille_num(1, ACCENT), self.t("Quelle précision obtient-on ?", 34)).arrange(RIGHT, buff=0.25)
        d1.move_to(P(0, 1.0)).align_to(P(x1, 0), LEFT)
        d2 = VGroup(self.pastille_num(2, ACCENT), self.t("Sachant que", 34), self.F(r"\alpha\approx 6{,}9315", fs=34)).arrange(RIGHT, buff=0.25)
        d2.move_to(P(0, -0.1)).align_to(P(x1, 0), LEFT)
        d2[2].align_to(d2[1][0], DOWN)
        d3 = VGroup(self.t("que renvoie", 34), Text("alpha()", font="Consolas", font_size=34, color=ENCRE), self.t("?", 34)).arrange(RIGHT, buff=0.2)
        d3.next_to(d2, DOWN, buff=0.3).align_to(d2[1], LEFT)
        d2a = VGroup(d2[0], d2[1])
        for d in (d1, d2a, d2[2], d3):
            d._fixe = True
        self.ecran_defi("11", [("Première étape", d1), ("Deuxième étape", d2a), ("6,9315", d2[2]),
                               ("quelle valeur", d3)], figure=figure)

    def correction(self):
        x0 = -6.1
        l1 = VGroup(self.t("Pas de", 34), Text("0,001", font_size=34, color=ACCENT_FONCE, weight=BOLD), self.t(": valeur approchée", 34)).arrange(RIGHT, buff=0.2)
        a_ = Text("à", font_size=34)
        dix = self.F(r"10^{-3}", fs=34, color=VERT_L)
        pr = Text("près.", font_size=34)
        l1b = self.sur_ligne((a_, a_[0]), (dix, dix[0][0]), (pr, pr[1]), buff=0.2)
        l1b.next_to(l1, RIGHT, buff=0.2).align_to(l1[2], DOWN)
        lg1 = VGroup(l1, l1b)
        lg1.move_to(P(0, 1.55)).align_to(P(x0, 0), LEFT)
        l2 = self.t("Le balayage s'arrête au premier multiple de 0,001 après", 32)
        al = self.F(r"\alpha", fs=32).next_to(l2, RIGHT, buff=0.2).align_to(l2[0], DOWN)
        lg2 = VGroup(l2, al)
        lg2.move_to(P(0, 0.55)).align_to(P(x0, 0), LEFT)
        con = self.console("alpha()", fs=32, color=ENCRE)
        con.move_to(P(0, -0.55)).align_to(P(x0, 0), LEFT)
        res = self.sans_audit(Text("6.93200000000065", font="Consolas", font_size=34, color=VERT_L))
        res.next_to(con, DOWN, buff=0.25).align_to(con[1][1], LEFT)
        arr = VGroup(MathTex(r"\approx", font_size=40 * K_TEX, color=VERT_L), Text("6,932", font_size=40, color=VERT_L, weight=BOLD)).arrange(RIGHT, buff=0.2)
        arr.next_to(res, RIGHT, buff=0.4)
        adp, ra = VGroup(a_, dix, pr), VGroup(res, arr)
        for m in (l1, adp, lg2, con, ra):
            m._fixe = True
        self.ecran_correction("11", [("0,001, on", l1), ("10 puissance moins 3", adp), ("0,001 après", lg2),
                                     ("après alpha", con), ("6,932", ra)])

    def construct(self):
        gras = lambda s, fs=32: Text(s, font_size=fs, color=ENCRE, weight=BOLD)  # noqa: E731
        q2 = VGroup(Text("à", font_size=38, color=ACCENT_FONCE, weight=BOLD), self.F(r"10^{-2}", fs=38, color=ACCENT_FONCE),
                    Text("près", font_size=38, color=ACCENT_FONCE, weight=BOLD))
        self.sur_ligne((q2[0], q2[0][0]), (q2[1], q2[1][0][0]), (q2[2], q2[2][1]), buff=0.2)
        self.question_garde = ["Une valeur approchée", q2]
        self.ecran_garde("Un exercice type bac", ["une valeur approchée", "10 puissance"], figure=self.fig_garde)
        self.ecran_situation()
        self.ecran_modele()
        # 03 : N(0)
        r1 = self.F(r"e^{0}=1", fs=38)
        r2 = self.F("N(0)", "=30+20", "=50", fs=38)
        r3 = self.sans_audit(VGroup(Text("50 000", font_size=34, color=VERT_L, weight=BOLD), self.t("abeilles au départ", 32)).arrange(RIGHT, buff=0.2))
        for m, y in ((r1, 1.25), (r2, 0.3), (r3, -0.6)):
            m.move_to(P(0, y)).align_to(P(-6.2, 0), LEFT)
        self.fixes([(None, r1), (None, r2[0]), (None, r2[1]), (None, r2[2]), (None, r3)])
        self.ecran_question("03", [gras("N(0) vaut :")], ["20", "50", "30"], 1, ["0 vaut"],
                            [("e puissance 0", r1), ("N de 0", r2[0]), ("30 plus 20", r2[1]), ("50. Donc", r2[2]), ("50 000", r3, "pop")],
                            figure=self._fig_formule)
        self.ecran_programme()
        self.ecran_resultat()
        # 06 : ce qu'on peut affirmer
        qa = VGroup(Text("alpha()", font="Consolas", font_size=32, color=ENCRE), gras("renvoie environ 6,94.")).arrange(RIGHT, buff=0.2)
        fa = self.F(r"6{,}93<\alpha", r"<6{,}94", fs=32)
        fb = self.F(r"\alpha=", r"6{,}94", fs=32)
        fc = self.F(r"N(6{,}94)", r"=35", fs=32)
        s1 = self.t("Le pas est de 0,01 :", 32)
        s2 = VGroup(self.t("il s'arrête juste APRÈS", 32), self.F(r"\alpha", fs=32)).arrange(RIGHT, buff=0.2)
        s3 = self.t("Un encadrement d'amplitude 0,01,", 32, VERT_L)
        s4 = self.t("pas la valeur exacte.", 32, ROUGE_L)
        self.ecran_question("06", [qa, gras("On peut affirmer :")],
                            [self.dits(["6,93", "6,94"], fa), self.dits(["alpha égale", "6,94"], fb), self.dits(["6,94", "35"], fc)],
                            0, ["6,94. On", "On peut affirmer"],
                            [("0,01 : il", s1), ("il s'arrête", s2), ("0,01, pas", s3), ("pas la valeur", s4)],
                            figure=self._fig_alpha)
        self.ecran_exact()
        self.ecran_piege()
        self.ecran_metier()
        self.ecran_bac()
        self.defi()
        self.correction()
        l4 = VGroup(self.t("Le pas donne la précision :", 36), self._ligne_pas()).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.ecran_appris([
            ("Un balayage avance", "Un balayage avance pas à pas (boucle while)\net s'arrête juste après la solution."),
            ("0,01 pour", l4),
            ("Python fait de petites", "Python fait de petites erreurs d'arrondi."),
            ("Et si le seuil", "Si le seuil est au-delà de la limite,\nla boucle ne s'arrête jamais.")], cle="12-finale")
        self.ecran_suite("13-suite", ["Tu as fini", "Algorithmique et Python", "Entraîne-toi avec le coach"],
                         [Text("Tu as fini la notion", font_size=36, color=GRIS_L, weight=BOLD),
                          Text("Algorithmique et Python", font_size=48, color=ENCRE, weight=BOLD),
                          Text("Entraîne-toi avec le coach.", font_size=36, color=ACCENT_FONCE, weight=BOLD)])
        self.ecran_fin_lycee("14-abonne")

    def _ligne_pas(self):
        a = Text("un pas de 0,01 : à", font_size=36)
        dix = self.F(r"10^{-2}", fs=36)
        pr = Text("près.", font_size=36)
        return self.sur_ligne((a, a[0]), (dix, dix[0][0]), (pr, pr[1]), buff=0.2)

    def _fig_formule(self):
        f = self.formule_N(38)
        f.move_to(P(0, 2.4)).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(f), run_time=0.35)
        return f.get_bottom()[1]

    def _fig_alpha(self):
        c = self.code(["def alpha():", "    u = 0", "    while N(u) > 35:", "        u = u + 0.01", "    return u"], fs=26)
        c.align_to(P(0, 2.6), UP).align_to(P(-6.2, 0), LEFT)
        self.play(FadeIn(c), run_time=0.35)
        return c.get_bottom()[1]
