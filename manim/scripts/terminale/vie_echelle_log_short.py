# vie_echelle_log_short.py
# EleveAI — Maths Tle spé — « Ta vie, à l'échelle de l'univers » : le SHORT 9:16 (ardoise), ceinture ORANGE.
# Notions : la limite de 100/T quand T → +∞, le logarithme décimal, l'échelle logarithmique.
# Sur le fil ordinaire de 13,8 milliards d'années, le segment rouge « 100 ans » s'écrase et s'éteint comme une
# étincelle ; sur l'échelle log (graduations 0 → 10), de 1 an à 100 ans il occupe 2 graduations : une flamme.
# Voix (validée par Frédéric, 08/12) : manim/voix/tle-vie-echelle-log-short.json ; WAV : public/sons/tle-vie-echelle-log-short/
# (Julie, -Debit -6) ; marques : vie_echelle_log_short_marques.json (marques_dump.ps1 + 4e/equation_commun.py).
# Charte lycée (manim/CHARTE-LYCEE.md), même socle que les shorts « limites de fonctions » (LimFctShort).
#
# Dry run : AUDIT=1 BORDS=1 python -X utf8 -m manim render --dry_run -r 540,960 manim/scripts/terminale/vie_echelle_log_short.py VieEchelleLogShort
# HD (par la FILE seulement) : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/vie_echelle_log_short.py VieEchelleLogShort -o eleveai-maths-terminale-vie-echelle-log-short --media_dir manim/scripts/terminale/media-vie-echelle-log-short

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from limfct_commun import *  # noqa: E402,F401,F403
from limfct_commun import _muet  # noqa: E402

# Les maths du short, vérifiées
assert abs(math.log10(1.38e10) - 10.14) < 0.01          # l'univers, vers 10,1 (réponse B)
assert math.log10(100) == 2 and math.log10(1000) == 3
assert 100 / 13.8e9 < 1e-8                                # 100 ans sur 13,8 milliards : une étincelle
assert -1.8 < math.log10(7 / 365.25) < -1.6               # le papillon (≈ −1,7) : JAMAIS à l'écran

ROUGE_VIE = "#ff5a45"          # le segment « ta vie »
JAUNE_FLAMME = "#ffd166"
Y = 1.85                       # le fil du temps, sous l'échelle des ceintures


def X(v):
    """L'abscisse de la graduation v (0 → 10) de l'échelle log."""
    return -1.75 + 0.35 * v


def flamme(h=1.6, w=0.95):
    """Une flamme : trois gouttes emboîtées (pointe en haut)."""
    def goutte(hh, ww, couleur):
        pts = [P(ww / 2 * math.sin(t) * math.sin(t / 2) ** 1.4, hh / 2 * math.cos(t)) for t in np.linspace(0, TAU, 80)]
        return Polygon(*pts, fill_color=couleur, fill_opacity=1, stroke_width=0)
    ext = goutte(h, w, ROUGE_VIE)
    mil = goutte(h * 0.72, w * 0.68, ACCENT).align_to(ext, DOWN).shift(UP * 0.04)
    cen = goutte(h * 0.42, w * 0.4, JAUNE_FLAMME).align_to(ext, DOWN).shift(UP * 0.08)
    return _muet(VGroup(ext, mil, cen))


def papillon(s=1.0):
    ailes = VGroup()
    for sx in (-1, 1):
        haut = Ellipse(width=0.62, height=0.5, fill_color=EAU, fill_opacity=0.9, stroke_color=ENCRE, stroke_width=2)
        haut.rotate(sx * 25 * DEGREES).move_to(P(sx * 0.3, 0.16))
        bas = Ellipse(width=0.42, height=0.36, fill_color=ACCENT, fill_opacity=0.9, stroke_color=ENCRE, stroke_width=2)
        bas.rotate(-sx * 30 * DEGREES).move_to(P(sx * 0.22, -0.22))
        ailes.add(haut, bas)
    corps = Ellipse(width=0.1, height=0.62, fill_color=ENCRE, fill_opacity=1, stroke_width=0)
    antennes = VGroup(*[CubicBezier(P(0, 0.28), P(sx * 0.03, 0.42), P(sx * 0.1, 0.5), P(sx * 0.16, 0.52))
                        .set_stroke(ENCRE, width=2) for sx in (-1, 1)])
    return _muet(VGroup(ailes, corps, antennes).scale(s))


def soleil_levant(y_horizon=-3.5, r=0.42):
    horizon = Line(P(-1.9, y_horizon), P(1.9, y_horizon), stroke_color=GRIS_L, stroke_width=3)
    disque = Sector(radius=r, angle=PI, start_angle=0, fill_color=ACCENT, fill_opacity=1, stroke_width=0)
    disque.move_to(P(0, y_horizon + r / 2))
    rayons = VGroup(*[Line(P(0, y_horizon) + (r + 0.1) * np.array([math.cos(a), math.sin(a), 0]),
                           P(0, y_horizon) + (r + 0.3) * np.array([math.cos(a), math.sin(a), 0]),
                           stroke_color=JAUNE_FLAMME, stroke_width=3) for a in np.linspace(0.25, PI - 0.25, 7)])
    return _muet(VGroup(horizon, disque, rayons))


class VieEchelleLogShort(LimFctShort):
    fichier_marques = "vie_echelle_log_short_marques.json"
    nom_voix = "tle-vie-echelle-log-short"
    titre_short = "Échelle logarithmique"
    ceinture = "orange"
    identite = "Logarithme décimal · Maths Tle spé"
    metier = ""

    # ── petits outils ─────────────────────────────────────────────────────
    def m(self, *parts, fs=30, color=ENCRE):
        return _muet(self.F(*parts, fs=fs, color=color))

    def echelle_log(self, y=Y, vmin=0):
        """Le fil, ses graduations vmin → 10 et leurs nombres (données d'une figure : sans audit).
        vmin = −3 pour le papillon (08/12, coordinateur) : sa réponse (≈ −1,7) doit tomber SUR l'échelle."""
        xg = X if vmin == 0 else (lambda v: -1.9 + 3.8 * (v - vmin) / (10 - vmin))
        fil = Line(P(-1.85 if vmin == 0 else -2.0, y), P(1.85 if vmin == 0 else 2.0, y), stroke_color=ENCRE, stroke_width=4)
        ks = range(vmin, 11)
        ticks = VGroup(*[Line(P(xg(k), y - 0.09), P(xg(k), y + 0.09), stroke_color=ENCRE, stroke_width=3) for k in ks])
        nums = VGroup(*[self.m(str(k), fs=17 if vmin == 0 else 13, color=GRIS_L).move_to(P(xg(k), y - 0.27)) for k in ks])
        return _muet(fil), _muet(ticks), nums

    def margo_rentre_short(self):
        """Le retour sur le mur du short (margo_rentre vise la place du paysage)."""
        m = self._margo
        chez = P(1.67, 3.5)
        d = chez - m.get_center()
        cap = np.arctan2(d[1], d[0])
        self.play(Rotate(m, cap - self._margo_cap, about_point=m.get_center()), run_time=0.2)
        self.play(m.animate(rate_func=smooth).move_to(chez + DOWN * 0.4), run_time=0.8)   # debout, il dépasserait du haut
        self.play(Rotate(m, MARGO_ANGLE - cap, about_point=m.get_center()), run_time=0.2)
        self.play(m.animate.move_to(chez), run_time=0.2)

    def q_montrer_choix(self, cartes):
        self.au_mot("Sur cette échelle")
        self.play(Indicate(VGroup(self.fil, self.ticks), color=ACCENT, scale_factor=1.04), run_time=0.6)
        self.au_mot("où se place")
        self.play(FadeIn(self.q1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("un virgule trente")
        self.play(FadeIn(self.q2, shift=UP * 0.1), run_time=0.35)
        super().q_montrer_choix(cartes)

    def construct(self):
        self.decor()
        self.entete()
        # ── 00 : l'accroche ────────────────────────────────────────────────
        self.nouvel_ecran_short("00-garde")
        etoiles = _muet(VGroup(*[Star(5, outer_radius=r, fill_color=ENCRE, fill_opacity=0.85, stroke_width=0).move_to(P(x, y))
                                 for x, y, r in ((-1.6, 1.9, 0.07), (-0.7, 2.25, 0.05), (1.5, 1.6, 0.06), (0.9, 2.2, 0.045),
                                                 (-1.4, -1.2, 0.05), (1.6, -0.9, 0.07), (0.3, -1.6, 0.04), (-0.5, -2.2, 0.06))]))
        g1 = self.tt("Ta vie,", 46, ENCRE, True).move_to(P(0, 1.0))
        g2 = self.lignes("à l'échelle", "de l'univers", fs=40, color=ACCENT_FONCE, bold=True).move_to(P(0, -0.05))
        self.play(FadeIn(etoiles), run_time=0.1)
        self.montrer(("Ta vie", g1, "pop"), ("à l'échelle", g2))
        self.attendre_voix(marge=0.3)

        # ── 01 : le fil ordinaire, la vie s'éteint ────────────────────────
        self.nouvel_ecran_short("01-lineaire")
        fil = _muet(Line(P(-1.85, Y), P(1.85, Y), stroke_color=ENCRE, stroke_width=4))
        bouts = _muet(VGroup(*[Line(P(x, Y - 0.1), P(x, Y + 0.1), stroke_color=ENCRE, stroke_width=3) for x in (-1.85, 1.85)]))
        zero = self.m("0", fs=20, color=GRIS_L).move_to(P(-1.85, Y - 0.3))
        lab13 = _muet(self.tt("13,8 milliards d'années", 22, ENCRE, True))
        lab13.move_to(P(0, Y - 0.32)).align_to(P(1.95, 0), RIGHT)
        lab_age = self.tt("l'âge de l'univers", 22, GRIS_L).move_to(P(0, Y - 0.64)).align_to(P(1.95, 0), RIGHT)
        seg = Line(P(-1.85, Y), P(-0.55, Y), stroke_color=ROUGE_VIE, stroke_width=12)
        lab100 = _muet(self.tt("100 ans", 24, ROUGE_VIE, True).move_to(P(-1.2, Y + 0.3)))   # à GAUCHE, sur le segment (08/12)
        self.au_mot("Sur le fil")
        self.play(FadeOut(VGroup(g1, g2, etoiles)), Create(fil), FadeIn(bouts), run_time=0.6)
        self.au_mot("treize virgule")
        self.play(FadeIn(zero), FadeIn(lab13, shift=UP * 0.1), run_time=0.4)
        self.au_mot("l'âge de l'univers")
        self.play(FadeIn(lab_age, shift=UP * 0.1), run_time=0.35)
        self.au_mot("cent ans")
        self.play(Create(seg), FadeIn(lab100, shift=DOWN * 0.1), run_time=0.4)
        self.au_mot("ne pèsent rien")
        self.play(seg.animate.put_start_and_end_on(P(-1.85, Y), P(-1.82, Y)), lab100.animate.move_to(P(-1.95 + lab100.width / 2, Y + 0.3)),
                  run_time=1.2)
        f_lim = self.F(r"\lim_{T\to+\infty}", r"\frac{100}{T}", r"=0", fs=40).move_to(P(0, 0.15))
        self.au_mot("Cent divisé")
        self.play(FadeIn(f_lim[1], shift=UP * 0.1), run_time=0.4)
        self.au_mot("vers zéro")
        self.play(FadeIn(f_lim[2], shift=LEFT * 0.1), run_time=0.35)
        self.au_mot("quand T tend")
        self.play(FadeIn(f_lim[0], shift=RIGHT * 0.1), run_time=0.4)
        cad = SurroundingRectangle(f_lim, color=ACCENT, buff=0.15, stroke_width=3, corner_radius=0.08)
        self.play(Create(cad), run_time=0.4)
        e1 = self.tt("Ta vie s'est éteinte", 30, ENCRE, True).move_to(P(0, -1.35))
        e2 = self.tt("comme une étincelle.", 30, ROUGE_VIE, True).move_to(P(0, -1.85))
        etinc = Dot(P(-1.85, Y), radius=0.06, color=JAUNE_FLAMME)
        self.montrer(("Ta vie s'est", e1))
        self.au_mot("étincelle")
        self.add(etinc)
        self.play(FadeIn(e2, shift=UP * 0.1), Flash(P(-1.85, Y), color=JAUNE_FLAMME, line_length=0.18, flash_radius=0.15),
                  run_time=0.5)
        self.play(FadeOut(etinc), FadeOut(seg), lab100.animate.set_opacity(0.35), run_time=0.5)
        self.attendre_voix(marge=0.3)

        # ── 02 : l'échelle logarithmique ──────────────────────────────────
        self.nouvel_ecran_short("02-log")
        _, ticks, nums = self.echelle_log()
        self.fil, self.ticks = fil, ticks
        l1 = self.tt("Astronomes et géologues :", 28, ENCRE, True).move_to(P(0, 0.75))
        l2a = self.tt("on place", 28)
        l2b = self.F(r"\log(\text{temps})", fs=28, color=ACCENT_FONCE)
        l2 = self.cap(self.sur_ligne(l2a, l2b, buff=0.15)).move_to(P(0, 0.25))
        self.au_mot("Les astronomes")
        self.play(FadeOut(VGroup(zero, lab13, lab_age, lab100, f_lim, cad, e1, e2, bouts)), FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("ils placent")
        self.play(FadeIn(l2a), run_time=0.3)
        self.au_mot("logarithme décimal")
        self.play(FadeIn(l2b, shift=UP * 0.1), run_time=0.35)
        self.au_mot("du temps")
        self.play(LaggedStart(*[AnimationGroup(Create(t), FadeIn(n)) for t, n in zip(ticks, nums)], lag_ratio=0.12), run_time=1.1)
        f100 = self.F(r"\log 100", r"=2", fs=34).move_to(P(0, -0.65))
        f1000 = self.F(r"\log 1000", r"=3", fs=34).move_to(P(0, -1.4))
        f1000.shift(RIGHT * (f100[1][0].get_x() - f1000[1][0].get_x()))     # les « = » l'un sous l'autre
        p2 = Dot(P(X(2), Y), radius=0.08, color=ACCENT)
        p3 = Dot(P(X(3), Y), radius=0.08, color=ACCENT)
        self.au_mot("Log de cent")
        self.play(FadeIn(f100[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("vaut deux")
        self.play(FadeIn(f100[1]), GrowFromCenter(p2), nums[2].animate.set_color(ACCENT_FONCE).scale(1.3), run_time=0.4)
        self.au_mot("Log de mille")
        self.play(FadeIn(f1000[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("vaut trois")
        self.play(FadeIn(f1000[1]), GrowFromCenter(p3), nums[3].animate.set_color(ACCENT_FONCE).scale(1.3), run_time=0.4)
        arcs = _muet(VGroup(*[ArcBetweenPoints(P(X(k), Y + 0.12), P(X(k + 1), Y + 0.12), angle=-PI * 0.7,
                                               stroke_color=ACCENT, stroke_width=3) for k in range(10)]))
        c1 = self.tt("Chaque puissance de dix", 28, ENCRE, True).move_to(P(0, -2.3))
        c2 = self.tt("prend la même place.", 28, ACCENT_FONCE, True).move_to(P(0, -2.78))
        self.au_mot("Chaque puissance")
        self.play(FadeIn(c1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("prend la même")
        self.play(FadeIn(c2, shift=UP * 0.1), LaggedStart(*[Create(a) for a in arcs], lag_ratio=0.15), run_time=1.0)
        self.attendre_voix(marge=0.3)

        # ── 03 : la question ──────────────────────────────────────────────
        t0 = self.nouvel_ecran_short("03-question")
        self.play(FadeOut(VGroup(l1, l2, f100, f1000, c1, c2, arcs, p2, p3)),
                  nums[2].animate.set_color(GRIS_L).scale(1 / 1.3), nums[3].animate.set_color(GRIS_L).scale(1 / 1.3), run_time=0.25)
        self.q1 = self.tt("Où se place l'âge de l'univers,", 26, ENCRE, True).move_to(P(0, 0.42))
        self.q2 = self.m(r"1{,}38\times10^{10}\ \text{ans}\ ?", fs=28).move_to(P(0, -0.02))

        def choix(src):
            return _muet(self.sur_ligne(self.tt("vers", 30), self.F(src, fs=30), buff=0.15))
        cartes = self.cartes_short([choix(r"13{,}8"), choix(r"10"), choix(r"100")])
        cartes.move_to(P(0, -1.52))
        tete, pause, rebours = self.question_short("03-question", t0, cartes, 1, y_tete=1.02)

        # ── 03b : la réponse ──────────────────────────────────────────────
        self.dire("03b-reponse")
        ok = self.q_reponse(cartes, 1, pause, rebours)
        r1 = self.F(r"\log(1{,}38\times10^{10})", r"\approx10{,}1", fs=26)
        self.cap(r1).move_to(P(0, -3.25))
        univ = Star(5, outer_radius=0.12, fill_color=JAUNE_FLAMME, fill_opacity=1, stroke_width=0).move_to(P(X(10.14), Y))
        lab_u = self.tt("univers", 20, JAUNE_FLAMME, True).move_to(P(0, Y + 0.3)).align_to(P(1.95, 0), RIGHT)
        self.au_mot("Le logarithme")
        self.play(FadeIn(r1[0], shift=UP * 0.1), run_time=0.4)
        self.au_mot("environ dix virgule")
        self.play(FadeIn(r1[1], shift=LEFT * 0.1), GrowFromCenter(univ), FadeIn(lab_u), run_time=0.45)
        self.play(Indicate(univ, color=JAUNE_FLAMME, scale_factor=1.6), run_time=0.5)
        self.attendre_voix(marge=0.4)

        # ── 04 : retour à ta vie : la flamme ──────────────────────────────
        self.dire("04-retour")
        self.play(FadeOut(VGroup(tete, self.q1, self.q2, cartes, ok, r1)), run_time=0.3)
        self.au_mot("règle graduée")
        self.play(Indicate(VGroup(fil, ticks), color=ACCENT, scale_factor=1.04), run_time=0.5)
        self.au_mot("de zéro à dix")
        self.play(Indicate(nums[0], color=ACCENT, scale_factor=1.6), Indicate(nums[10], color=ACCENT, scale_factor=1.6), run_time=0.5)
        vie = Line(P(X(0), Y), P(X(2), Y), stroke_color=ROUGE_VIE, stroke_width=12)
        lab1 = _muet(self.tt("1 an", 20, ROUGE_VIE, True).move_to(P(0, Y + 0.3)).align_to(P(-1.95, 0), LEFT))
        lab2 = _muet(self.tt("→ 100 ans", 20, ROUGE_VIE, True))
        self.sur_ligne(lab1, lab2, buff=0.12)        # « 1 an100 ans » se chevauchaient (planche -ql du 08/12)
        self.au_mot("de un an")
        self.play(FadeIn(lab1, shift=DOWN * 0.1), run_time=0.3)
        self.au_mot("à cent ans")
        self.play(Create(vie), FadeIn(lab2, shift=DOWN * 0.1), run_time=0.5)
        d1 = _muet(self.tt("2 graduations sur 10", 30, ENCRE, True).move_to(P(0, 0.85)))
        self.au_mot("deux graduations")
        self.play(FadeIn(d1, shift=UP * 0.1), nums[1].animate.set_color(ROUGE_VIE), nums[2].animate.set_color(ROUGE_VIE),
                  run_time=0.4)
        self.margo_court(P(1.3, -0.75), run_time=1.0)       # l'instant clé : il vient voir la flamme
        etinc = Dot(P(0, -1.6), radius=0.07, color=JAUNE_FLAMME)
        fl = flamme().move_to(P(0, -0.95))
        b1 = self.tt("L'étincelle est redevenue", 30, ENCRE, True).move_to(P(0, -2.6))
        b2 = self.tt("une flamme !", 36, ACCENT_FONCE, True).move_to(P(0, -3.2))
        self.au_mot("L'étincelle")
        self.play(FadeIn(etinc), Flash(etinc.get_center(), color=JAUNE_FLAMME, line_length=0.15, flash_radius=0.15),
                  FadeIn(b1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("une flamme")
        self.play(ReplacementTransform(etinc, fl), FadeIn(b2, scale=0.8), vie.animate.set_stroke(width=16), run_time=0.6)
        self.play(fl.animate.scale(1.06, about_edge=DOWN), run_time=0.25)
        self.play(fl.animate.scale(1 / 1.06, about_edge=DOWN), run_time=0.25)
        self.attendre_voix(marge=0.2)
        self.margo_rentre_short()

        # ── 05 : la philosophie ───────────────────────────────────────────
        self.dire("05-philosophie")
        h1 = self.tt("Tout dépend de l'échelle.", 32, ACCENT_FONCE, True).move_to(P(0, 2.0))
        self.au_mot("Tout dépend")
        self.play(FadeOut(VGroup(fil, ticks, nums, univ, lab_u, vie, lab1, lab2, d1, fl, b1, b2)), FadeIn(h1, shift=DOWN * 0.1),
                  run_time=0.4)
        cieux = _muet(VGroup(*[Star(5, outer_radius=r, fill_color=ENCRE, fill_opacity=0.85, stroke_width=0).move_to(P(x, y))
                               for x, y, r in ((-1.75, 1.35, 0.05), (1.75, 1.45, 0.06), (1.3, 1.66, 0.035), (-1.35, 1.63, 0.04))]))
        h2 = self.tt("Vue des étoiles,", 28, ENCRE).move_to(P(0, 1.3))
        h3 = self.tt("une vie est une étincelle.", 28, ROUGE_VIE, True).move_to(P(0, 0.88))
        h4 = self.tt("Vue de près,", 28, ENCRE).move_to(P(0, 0.2))
        h5 = self.tt("elle remplit tout le ciel.", 28, ACCENT_FONCE, True).move_to(P(0, -0.22))
        h6 = self.tt("Elle est courte : respecte-la,", 28, ENCRE, True).move_to(P(0, -0.95))
        h7 = self.tt("la tienne et celle des autres.", 28, ENCRE, True).move_to(P(0, -1.37))
        h8 = self.tt("Profite de chaque jour.", 28, VERT_L, True).move_to(P(0, -2.1))
        sol = soleil_levant(-3.45)
        self.au_mot("Vue des étoiles")
        self.play(FadeIn(h2, shift=UP * 0.1), FadeIn(cieux), run_time=0.4)
        self.montrer(("une vie est une", h3), ("Vue de près", h4), ("elle remplit", h5), ("Elle est courte", h6),
                     ("la tienne", h7), ("Et profite", h8))
        self.au_mot("lever de soleil")
        self.play(Create(sol[0]), GrowFromEdge(sol[1], DOWN), run_time=0.5)
        self.play(LaggedStart(*[Create(r) for r in sol[2]], lag_ratio=0.1), run_time=0.5)
        self.attendre_voix(marge=0.4)

        # ── 06 : la question en commentaire ───────────────────────────────
        self.dire("06-commentaire")
        pap = papillon(1.1).move_to(P(0, 1.55))
        k1 = self.tt("Un papillon vit", 30, ENCRE, True).move_to(P(0, 0.62))
        k2 = self.tt("environ une semaine.", 30, ACCENT_FONCE, True).move_to(P(0, 0.17))
        self.au_mot("Un papillon")
        self.play(FadeOut(VGroup(h1, h2, h3, h4, h5, h6, h7, h8, cieux, sol)), FadeIn(pap, scale=0.7), FadeIn(k1, shift=UP * 0.1),
                  run_time=0.4)
        self.montrer(("environ une semaine", k2))
        fil6, ticks6, nums6 = self.echelle_log(-1.55, vmin=-3)
        k3 = self.tt("Où se place sa vie ?", 30, ENCRE, True).move_to(P(0, -0.65))
        self.au_mot("Sur cette échelle")
        self.play(Create(fil6), FadeIn(ticks6), FadeIn(nums6), run_time=0.5)
        self.montrer(("où se place", k3))
        appel_c = self.appel_commentaire(-2.75)
        self.attendre_voix(marge=0.4)

        # ── 07 : la fin ───────────────────────────────────────────────────
        self.fin_short("07-fin", [pap, k1, k2, k3, fil6, ticks6, nums6, appel_c])
