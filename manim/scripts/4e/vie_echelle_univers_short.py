# vie_echelle_univers_short.py
# EleveAI — Maths 4e — SHORT « Ta vie, à l'échelle de l'univers » (9:16, Manim), ceinture ORANGE.
# Notion : puissances de 10 (10², 10³, 10⁴, 1,38 × 10¹⁰), en vrai LaTeX (MathTex, REGLES.md 06/12).
# Idée visuelle de Frédéric : fond CLAIR, une droite noire (le temps), un segment ROUGE de 0 à 100 ans
# qui prend 90 % de la largeur ; on « recule » (200 ans → la moitié, 1 000 ans → un dixième,
# 10 000 ans → 1 %, puis 300 000 ans, 3 millions, 66 millions, 13,8 milliards) : le segment rétrécit,
# devient une étincelle et disparaît ; puis on revient, le rouge réapparaît ; la philosophie à la fin.
# Voix VALIDÉE par Frédéric : manim/voix/vie-echelle-univers-short.json (Julie, débit −6) ;
#   WAV : powershell -File scripts/generer-voix.ps1 -Fichier manim/voix/vie-echelle-univers-short.json -Debit -6
#   marques : powershell -File scripts/marques_dump.ps1 -Fichier manim/voix/vie-echelle-univers-short.json
#             -Sortie manim/scripts/4e/vie_echelle_univers_short_marques.json -Debit -6  (⚠️ retirer le BOM)
# Écrans :
#   · 00-garde       : le titre en grand + l'échelle ENTIÈRE des ceintures (orange) ;
#   · 01-ligne       : le fil du temps, le segment rouge 0 → 100 ans (90 %), 100 ans = 10² ans ;
#   · 02-recule      : 200 ans (la moitié), 1 000 ans = 10³ ans (un dixième) ;
#   · 03-question    : la question-pause (3 s) : 10 000 ans = 10⁴ ans → A 1 % (juste), B 10 %, C 5 % ;
#   · 03b-reponse    : A s'allume ; temps × 10, part ÷ 10 = 1 % ; la ligne de 10 000 ans revient ;
#   · 04-zoom        : feu (300 000 ans), volcan = La Réunion (3 millions), dinosaure (66 millions),
#                      galaxie (13,8 milliards = 1,38 × 10¹⁰ ans) ; l'étincelle, puis plus rien ;
#   · 05-retour      : le fil se resserre, l'étincelle grandit, le rouge revient (100 ans) ;
#   · 06-philosophie : le ciel, ton étincelle, celles des autres, le lever de soleil ;
#   · 07-commentaire : la question en commentaire, SANS Ti-Margo (REGLES.md, 17/11) ;
#   · 08-fin         : la fin du 26/11 (« eleveai.fr ou YouTube @eleveai974 »), Ti-Margo revient.
# ⚠️ La fin : `fin_commune.ecran_fin` écrit encore la fin du 05/11 (« Abonne-toi ! », « Un pouce · La
#   cloche ») et ses couleurs sont celles du fond noir ; REGLES.md (26/11) demande de surcharger l'écran
#   de fin : on prend de fin_commune Ti-Margo (`mascotte_fin`) et l'appel « Réponds en commentaire ! »
#   (`appel_commentaire`), et l'écran de fin du 26/11 est posé ici, aux places de fin_commune (short).
# ⚠️ Les nombres sont dits EN MOTS : ils sont écrits en MathTex (l'audit ne lit que les Text) et
#   calés à la main sur le mot dit (au_mot), jamais avant.
#
# Audit : PYTHONIOENCODING=utf-8 AUDIT=1 BORDS=1 python -m manim render --dry_run -r 1080,1920 manim/scripts/4e/vie_echelle_univers_short.py VieEchelleUniversShort
# Aperçu : python -m manim render -ql -r 540,960 --disable_caching manim/scripts/4e/vie_echelle_univers_short.py VieEchelleUniversShort -o eleveai-maths-4e-vie-echelle-univers-short --media_dir manim/scripts/4e/media-vie-echelle-univers-short
# HD    : python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/4e/vie_echelle_univers_short.py VieEchelleUniversShort -o eleveai-maths-4e-vie-echelle-univers-short --media_dir manim/scripts/4e/media-vie-echelle-univers-short

import json
import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "terminale"))
sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from convexite_shorts_commun import *  # noqa: E402,F403
from convexite_shorts_commun import ShortConvexite  # noqa: E402
from signes_expression_2de import CEINTURES, echelle_ceintures  # noqa: E402
from stats_lycee_h2_commun import pastille_pause  # noqa: E402
from fin_commune import appel_commentaire, mascotte_fin  # noqa: E402

# ── les nombres dits par la voix, vérifiés ──────────────────────────────────
VIE = 100
assert VIE / 200 == 0.5                       # 02 : deux cents ans → la moitié
assert VIE / 1000 == 0.1                      # 02 : mille ans → un dixième
assert abs(VIE / 10_000 - 0.01) < 1e-15       # 03 : dix mille ans → un pour cent (réponse A)
assert 10 ** 2 == 100 and 10 ** 3 == 1000 and 10 ** 4 == 10_000
assert abs(1.38e10 - 13.8e9) < 1                # 13,8 milliards = 1,38 × 10¹⁰
assert abs(1.38e10 / VIE - 1.38e8) < 1          # attendu en commentaire : 138 millions de vies

# ── la charte du fond clair ─────────────────────────────────────────────────
PAPIER = "#f7f3e8"
ENCRE = "#1f2937"          # la droite et les textes : presque noir
TITRE = "#b4530f"          # l'accent foncé (le jaune ne se lit pas sur le papier)
ROUGE_VIE = "#d62828"
VERT_F = "#2f7a1f"
BLEU_F = "#1d4ed8"
FOND_JUSTE = "#dcebd0"
GRIS_F = "#6b7280"
NUIT = "#0f1b33"

LARG = 3.9                 # la largeur utile (4,5 moins 3 % de chaque côté, et un peu d'air)
X0, X1, Y_L = -1.75, 1.85, -0.3   # le fil du temps
LONG = X1 - X0
D0 = VIE / 0.9             # au départ, la vie prend 90 % de la ligne
Y_LA_LIGNE, Y_GRAND, Y_DESSIN, Y_LEG = 2.25, 1.72, 0.72, 0.22
Y_C1, Y_C2, Y_C3 = -1.35, -1.9, -2.45


def _muet(m):
    for f in m.get_family():
        f._pas_audit = True
    return m


def flamme(h, couleur):
    pts = [P(0, h), P(0.32 * h, 0.35 * h), P(0.4 * h, 0.0), P(0.0, -0.32 * h), P(-0.4 * h, 0.0),
           P(-0.32 * h, 0.35 * h), P(0, h)]
    f = VMobject(fill_color=couleur, fill_opacity=1, stroke_width=0)
    f.set_points_smoothly(pts)
    return f


def feu():
    buches = VGroup(Line(P(-0.42, -0.42), P(0.42, -0.24)), Line(P(-0.42, -0.24), P(0.42, -0.42)))
    buches.set_stroke("#7c4a1e", width=14)
    f1 = flamme(0.62, "#e85d04").shift(DOWN * 0.12)
    f2 = flamme(0.42, "#faa307").shift(DOWN * 0.2)
    f3 = flamme(0.22, "#ffdd57").shift(DOWN * 0.26)
    return VGroup(buches, f1, f2, f3)


def volcan():
    mont = Polygon(P(-1.0, -0.45), P(-0.28, 0.42), P(0.28, 0.42), P(1.0, -0.45),
                   fill_color="#6b4f3a", fill_opacity=1, stroke_color="#4a3426", stroke_width=2)
    vert = Polygon(P(-0.9, -0.33), P(-0.55, 0.05), P(-0.25, -0.1), P(0.2, 0.0), P(0.6, -0.12), P(0.9, -0.33),
                   fill_color="#4d8b31", fill_opacity=1, stroke_width=0)
    lave = Polygon(P(-0.22, 0.42), P(0.22, 0.42), P(0.1, 0.2), P(0.02, 0.3), P(-0.08, 0.16),
                   fill_color="#e63946", fill_opacity=1, stroke_width=0)
    fumee = VGroup(*[Circle(radius=r, fill_color="#9ca3af", fill_opacity=0.7, stroke_width=0).move_to(P(x, y))
                     for x, y, r in ((0.0, 0.62, 0.12), (0.16, 0.78, 0.1), (0.3, 0.92, 0.08))])
    return VGroup(mont, vert, lave, fumee)


def mer(larg=2.8):
    return Rectangle(width=larg, height=0.34, fill_color="#3b82c4", fill_opacity=1, stroke_width=0).move_to(P(0, -0.42))


def dinosaure(couleur="#4d9b3a"):
    corps = Ellipse(width=1.0, height=0.48, fill_color=couleur, fill_opacity=1, stroke_width=0)
    cou = VMobject(stroke_color=couleur, stroke_width=20)
    cou.set_points_smoothly([P(0.3, 0.08), P(0.52, 0.32), P(0.66, 0.6)])
    tete = Ellipse(width=0.3, height=0.17, fill_color=couleur, fill_opacity=1, stroke_width=0).move_to(P(0.74, 0.64))
    oeil = Dot(P(0.79, 0.67), radius=0.025, color=ENCRE)
    queue = Polygon(P(-0.42, 0.1), P(-1.02, -0.12), P(-0.42, -0.1), fill_color=couleur, fill_opacity=1, stroke_width=0)
    pattes = VGroup(*[Rectangle(width=0.13, height=0.36, fill_color=couleur, fill_opacity=1, stroke_width=0)
                      .move_to(P(x, -0.3)) for x in (-0.3, -0.12, 0.14, 0.32)])
    return VGroup(queue, pattes, corps, cou, tete, oeil).move_to(ORIGIN)


def galaxie(r=0.5, graine=3):
    rnd = random.Random(graine)
    disque = Circle(radius=r, fill_color=NUIT, fill_opacity=1, stroke_color="#334155", stroke_width=2)
    points = VGroup()
    for bras in (0, 1):
        for k in range(38):
            th = k * 0.19 + bras * PI
            rr = 0.05 + r * 0.8 * k / 38
            c = rnd.choice([WHITE, "#c4b5fd", "#fde68a"])
            points.add(Dot(P(rr * math.cos(th), rr * math.sin(th)), radius=0.012 + 0.012 * rnd.random(), color=c))
    coeur = Dot(ORIGIN, radius=0.07, color="#fff3b0")
    return VGroup(disque, points, coeur)


def etincelle():
    halo = Circle(radius=0.15, fill_color="#ffb703", fill_opacity=0.45, stroke_width=0)
    rayons = VGroup(*[Line(0.1 * np.array([math.cos(a), math.sin(a), 0]), 0.24 * np.array([math.cos(a), math.sin(a), 0]))
                      for a in np.arange(0, TAU, TAU / 8)]).set_stroke("#f77f00", width=3)
    coeur = Dot(ORIGIN, radius=0.065, color=ROUGE_VIE)
    return VGroup(halo, rayons, coeur)


class Rebours(VGroup):
    """L'anneau du compte à rebours (3 s), chiffres à l'encre pour le fond clair."""

    def __init__(self, duree=3, r=0.24, fs=26, **kw):
        super().__init__(**kw)
        self.duree, self.r, self.fs = duree, r, fs
        self.fond = Circle(radius=r, stroke_color="#d6cfbd", stroke_width=8)
        self.anneau = Arc(radius=r, start_angle=PI / 2, angle=-TAU * 0.9999, stroke_color=ORANGE_RETENUE, stroke_width=8)
        self.chiffre = _muet(Text(str(duree), font_size=fs, color=ENCRE, weight=BOLD))
        self.add(self.fond, self.anneau, self.chiffre)

    def jouer(self, scene):
        c = self.fond.get_center()
        r = self.fond.width / 2
        for k in range(self.duree, 0, -1):
            self.chiffre.become(Text(str(k), font_size=self.fs, color=ENCRE, weight=BOLD).scale(r / self.r).move_to(c))
            debut = k / self.duree

            def maj(m, a, debut=debut):
                frac = max(1e-4, debut - a / self.duree)
                m.become(Arc(radius=r, start_angle=PI / 2, angle=-TAU * frac, arc_center=c,
                             stroke_color=ORANGE_RETENUE, stroke_width=8))

            scene.play(UpdateFromAlphaFunc(self.anneau, maj, rate_func=linear),
                       Indicate(self.chiffre, scale_factor=1.25, color=ORANGE_RETENUE), run_time=1.0)
        self.chiffre.become(Text("0", font_size=self.fs, color=ENCRE, weight=BOLD).scale(r / self.r).move_to(c))


class VieEchelleUniversShort(ShortConvexite):
    nom_voix = "vie-echelle-univers-short"
    fichier_marques = "vie_echelle_univers_short_marques.json"
    titre_short = "Ta vie, à l'échelle de l'univers"
    ceinture = "orange"
    identite = "Maths 4e — EleveAI"

    # ── outils (fond clair) ─────────────────────────────────────────────────

    def _marques(self):
        if not hasattr(self, "_cache_marques"):
            ch = Path(__file__).resolve().parent / self.fichier_marques
            self._cache_marques = json.loads(ch.read_text(encoding="utf-8"))
        return self._cache_marques

    def t(self, texte, fs=30, color=ENCRE, larg=LARG, audit=True):
        t = Text(texte, font_size=fs, color=color, weight=BOLD)
        if t.width > larg:
            t.scale_to_fit_width(larg)
        if not audit:
            _muet(t)
        return t

    def M(self, tex, fs=40, color=ENCRE, larg=LARG):
        m = MathTex(tex, font_size=fs, color=color)
        return self.cap(m, larg)

    def jusqua(self, extrait, marge=0.1, mini=0.4):
        """La durée d'une animation qui doit finir juste avant `extrait`."""
        i = self._texte_voix.find(extrait)
        assert i >= 0, extrait
        m = self._marques().get(self._cle_voix) or []
        t = self._debut_voix + max([x[1] for x in m if x[0] <= i] or [0.0])
        return max(mini, t - self.renderer.time - marge)

    def echelle(self):
        e = echelle_ceintures(self.ceinture)
        for (n, _), b in zip(CEINTURES, e[0]):   # sur le papier : un contour à l'encre (la blanche se voit)
            b.set_stroke(ENCRE, width=1.5, opacity=1 if n == self.ceinture else 0.45)
        e[1].set_color("#c2410c")
        return e

    def carte(self, corps, larg=2.6, lettre=None, fs=30):
        rond = Circle(radius=0.2, fill_color=BLEU_F, fill_opacity=1, stroke_width=0)
        lt = Text(lettre, font_size=24, color=WHITE, weight=BOLD).move_to(rond)
        ligne = VGroup(VGroup(rond, lt), corps).arrange(RIGHT, buff=0.3)
        cadre = RoundedRectangle(width=larg, height=0.66, corner_radius=0.12, stroke_color=BLEU_F, stroke_width=3,
                                 fill_color=WHITE, fill_opacity=1)
        ligne.move_to(cadre).align_to(cadre.get_left() + RIGHT * 0.15, LEFT)
        return VGroup(cadre, ligne)

    def allumer(self, bonne, autres=(), extra=()):
        self.play(bonne[0].animate.set_stroke(VERT_F, width=6).set_fill(FOND_JUSTE, 1),
                  *[a.animate.set_opacity(0.3) for a in autres], *extra, run_time=0.25)
        self.insister(bonne, 1.15)

    def changer(self, ancien, nouveau, run_time=0.4):
        """Une étiquette en remplace une autre (l'ancienne part, la nouvelle monte)."""
        anims = [FadeIn(nouveau, shift=UP * 0.12)]
        if ancien is not None:
            anims.append(FadeOut(ancien, shift=UP * 0.12))
        self.play(*anims, run_time=run_time)
        return nouveau

    # ── le fil du temps ─────────────────────────────────────────────────────

    def fil(self):
        self.logD = ValueTracker(math.log10(D0))
        self.pousse = ValueTracker(0.0)
        fleche = Arrow(P(X0, Y_L), P(X1 + 0.17, Y_L), buff=0, color=ENCRE, stroke_width=5,
                       tip_length=0.18, max_tip_length_to_length_ratio=0.1, max_stroke_width_to_length_ratio=10)
        trait0 = Line(P(X0, Y_L - 0.13), P(X0, Y_L + 0.13), color=ENCRE, stroke_width=5)
        self.ligne = VGroup(fleche, trait0)

        self.seg = self._nouveau_seg()
        self.zero = self.M("0", 30).move_to(P(X0, Y_L - 0.48))
        self.etin = etincelle().move_to(P(X0, Y_L))
        return self.ligne

    def reculer(self, d, run_time=1.0, *extra):
        self.play(self.logD.animate.set_value(math.log10(d)), *extra, run_time=run_time, rate_func=smooth)

    # ── le film ─────────────────────────────────────────────────────────────

    def construct(self):
        self.camera.background_color = PAPIER
        self.margo_bas()

        # ── 00 : la page de garde ──
        self.dire("00-garde")
        g1 = self.t("Ta vie,", 54, TITRE)
        g2 = self.t("à l'échelle", 54, TITRE)
        g3 = self.t("de l'univers", 54, TITRE)
        VGroup(g1, g2, g3).arrange(DOWN, buff=0.22).move_to(P(0, 1.35))
        ech = self.echelle().scale_to_fit_width(config.frame_width * 0.7).move_to(P(0, -0.75))
        self.au_mot("Ta vie")
        self.play(FadeIn(g1, shift=DOWN * 0.15), FadeIn(ech), run_time=0.4)
        self.au_mot("l'échelle")
        self.play(FadeIn(g2, shift=DOWN * 0.15), run_time=0.35)
        self.au_mot("de l'univers")
        self.play(FadeIn(g3, shift=DOWN * 0.15), run_time=0.35)
        self.attendre_voix(marge=0.3)
        self.titre = self.t(self.titre_short, 32, TITRE).move_to(P(0, 3.5))
        self.badge = self.echelle().scale_to_fit_width(config.frame_width * 0.7).move_to(P(0, 2.95))
        self.play(ReplacementTransform(VGroup(g1, g2, g3), self.titre), ReplacementTransform(ech, self.badge),
                  run_time=0.6)

        # ── 01 : le fil du temps et la vie en rouge ──
        self.dire("01-ligne")
        ligne = self.fil()
        self.au_mot("Voici")
        self.play(GrowFromEdge(ligne, LEFT), run_time=0.6)
        self.au_mot("le fil du temps")
        lf = self.t("le fil du temps", 28).move_to(P(0, Y_DESSIN))
        self.play(FadeIn(lf, shift=UP * 0.1), run_time=0.3)
        self.au_mot("En rouge")
        self.add(self.seg)
        self.play(self.pousse.animate.set_value(1.0), run_time=0.7, rate_func=smooth)
        self.au_mot("une vie entière")
        ve = self.t("une vie entière", 32, ROUGE_VIE).move_to(P(0, Y_DESSIN))
        self.play(FadeOut(lf, shift=UP * 0.1), FadeIn(ve, shift=UP * 0.1), run_time=0.35)
        self.au_mot("zéro")
        self.play(FadeIn(self.zero, scale=1.2), run_time=0.25)
        self.au_mot("cent ans")
        fin_seg = X0 + LONG * 0.9
        cent = self.M(r"100\text{ ans}", 30, ROUGE_VIE).move_to(P(fin_seg - 0.25, Y_L - 0.48))
        grand = self.M(r"100\text{ ans} = 10^{2}\text{ ans}", 42).move_to(P(0, Y_GRAND))
        self.play(FadeIn(cent, scale=1.2), FadeIn(grand, shift=UP * 0.12), run_time=0.4)
        self.au_mot("des rires")
        c1 = self.t("des rires,", 28).move_to(P(0, Y_C1))
        self.play(FadeIn(c1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("des premiers pas")
        c2 = self.t("des premiers pas,", 28).move_to(P(0, Y_C2))
        self.play(FadeIn(c2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("des premières fois")
        c3 = self.t("des premières fois.", 28).move_to(P(0, Y_C3))
        self.play(FadeIn(c3, shift=UP * 0.1), run_time=0.3)
        self.attendre_voix(marge=0.3)

        # ── 02 : on recule : 200 ans, 1 000 ans ──
        self.dire("02-recule")
        leg = self.t("ta vie", 26, ROUGE_VIE).move_to(P(0, Y_LEG)).align_to(P(X0 - 0.05, 0), LEFT)
        self.play(FadeOut(VGroup(c1, c2, c3, ve)), FadeOut(cent), FadeIn(leg), run_time=0.3)
        self.au_mot("Deux cents ans")
        la_ligne = self.t("la ligne :", 26, GRIS_F).move_to(P(0, Y_LA_LIGNE))
        g200 = self.M(r"200\text{ ans}", 42).move_to(P(0, Y_GRAND))
        self.reculer(200, 0.9, FadeOut(grand, shift=UP * 0.12), FadeIn(g200, shift=UP * 0.12), FadeIn(la_ligne))
        grand = g200
        self.au_mot("la moitié")
        m1 = self.t("la moitié", 32, ROUGE_VIE).move_to(P(0, Y_C1))
        m2 = self.M(r"\tfrac{1}{2} = 50\,\%", 40, ROUGE_VIE).move_to(P(0, Y_C2 - 0.05))
        self.play(FadeIn(m1, shift=UP * 0.1), FadeIn(m2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("Mille ans")
        g1000 = self.M(r"1\,000\text{ ans} = 10^{3}\text{ ans}", 42).move_to(P(0, Y_GRAND))
        self.reculer(1000, 0.55, FadeOut(grand, shift=UP * 0.12), FadeIn(g1000, shift=UP * 0.12),
                     FadeOut(VGroup(m1, m2)))
        grand = g1000
        self.au_mot("un dixième")
        d1 = self.t("un dixième", 32, ROUGE_VIE).move_to(P(0, Y_C1))
        d2 = self.M(r"\tfrac{1}{10} = 10\,\%", 40, ROUGE_VIE).move_to(P(0, Y_C2 - 0.05))
        self.play(FadeIn(d1, shift=UP * 0.1), FadeIn(d2, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix(marge=0.3)

        # ── 03 : la question-pause (3 s) — réponse A ──
        self.dire("03-question")
        t0 = self.renderer.time
        tete = VGroup(pastille_pause(0.3), self.t("Question !", 32, ORANGE_RETENUE)).arrange(RIGHT, buff=0.18)
        rebours = Rebours(3)
        VGroup(tete, rebours).arrange(RIGHT, buff=0.35).move_to(P(0, 2.2))
        self.au_mot("Question")
        self.seg.clear_updaters()
        self.play(FadeOut(VGroup(ligne, self.seg, self.zero, leg, grand, la_ligne, d1, d2)),
                  FadeIn(tete, shift=DOWN * 0.15), run_time=0.4)
        self.remove(self.seg)
        self.au_mot("Dix mille ans")
        q1 = self.M(r"10\,000\text{ ans} = 10^{4}\text{ ans}", 40).move_to(P(0, 1.5))
        self.play(FadeIn(q1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("quelle part")
        q2 = self.t("quelle part de la ligne", 30, BLEU_F).move_to(P(0, 0.92))
        q3 = self.t("prend ta vie ?", 30, BLEU_F).move_to(P(0, 0.46))
        self.play(FadeIn(q2, shift=UP * 0.1), FadeIn(q3, shift=UP * 0.1), run_time=0.35)
        valeurs = [r"1\,\%", r"10\,\%", r"5\,\%"]
        cartes = VGroup(*[self.carte(self.M(v, 38), 2.6, L) for v, L in zip(valeurs, "ABC")])
        cartes.arrange(DOWN, buff=0.16).move_to(P(0, -1.07))
        voix = self._texte_voix
        for c, L, mot in zip(cartes, "ABC", ("un pour cent", "dix pour cent", "cinq pour cent")):
            i = voix.find(f"{L} : ")
            self.au_pos(i)
            self.play(FadeIn(c[0]), FadeIn(c[1][0], shift=RIGHT * 0.1), run_time=0.2)
            self.au_pos(voix.find(mot, i))
            self.play(FadeIn(c[1][1], shift=RIGHT * 0.1), run_time=0.2)
        self.au_mot("Mets pause")
        pause = self.t("Mets pause !", 32, ORANGE_RETENUE).move_to(P(0, -2.62))
        self.play(FadeIn(pause, scale=0.8), FadeIn(rebours, scale=0.6), run_time=0.35)
        self.attendre_voix(marge=0.1)
        self.compte(rebours, "03-question", t0, 0)

        # ── 03b : A s'allume ; temps × 10, part ÷ 10 ──
        self.dire("03b-reponse")
        cA, cB, cC = cartes
        self.allumer(cA, [cB, cC], [FadeOut(pause), FadeOut(rebours)])
        ok = self.coche(VERT_F, 0.18).set_stroke(width=7).next_to(cA[1], RIGHT, buff=0.4)
        assert ok.get_right()[0] <= cA[0].get_right()[0] - 0.1, "✓ hors de la carte"
        self.play(Create(ok), run_time=0.2)
        rangee = VGroup(cA, ok)
        self.au_mot("Le temps")
        e1a = self.t("le temps", 30)
        e1b = self.M(r"\times 10", 42, BLEU_F)
        VGroup(e1a, e1b).arrange(RIGHT, buff=0.3).move_to(P(0, 1.32))
        e2a = self.t("ta part", 30, ROUGE_VIE)
        e2b = self.M(r"\div 10", 42, ROUGE_VIE)
        e2c = self.M(r"= 1\,\%", 42, ROUGE_VIE)
        VGroup(e2a, e2b, e2c).arrange(RIGHT, buff=0.25).move_to(P(0, 0.76))
        self.play(FadeOut(VGroup(tete, q1, q2, q3, cB, cC)), rangee.animate.scale(0.8).move_to(P(0, 2.08)),
                  FadeIn(e1a, shift=UP * 0.1), run_time=0.45)
        self.au_mot("par dix")
        self.play(FadeIn(e1b, scale=1.3), run_time=0.3)
        self.au_mot("ta part")
        self.play(FadeIn(e2a, shift=UP * 0.1), run_time=0.3)
        self.au_mot("par dix", n=2)
        self.play(FadeIn(e2b, scale=1.3), run_time=0.3)
        self.au_mot("un pour cent")
        self.logD.set_value(4.0)
        self.seg = self._nouveau_seg()
        self.play(FadeIn(e2c, scale=1.3), FadeIn(ligne), FadeIn(self.zero), FadeIn(self.seg), FadeIn(leg),
                  run_time=0.4)
        self.play(Indicate(e2c, color=ROUGE_VIE, scale_factor=1.15), run_time=0.45)
        self.attendre_voix(marge=0.3)

        # ── 04 : on recule jusqu'à l'univers ──
        self.dire("04-zoom")
        self.play(FadeOut(VGroup(rangee, e1a, e1b, e2a, e2b, e2c)), run_time=0.1)
        self.au_mot("Trois cent mille ans")
        g = self.M(r"300\,000\text{ ans}", 42).move_to(P(0, Y_GRAND))
        self.reculer(3e5, 1.0, FadeIn(g, shift=UP * 0.12), FadeIn(la_ligne), FadeIn(self.etin, scale=0.3))
        grand = g
        self.au_mot("Homo sapiens")
        f = feu().move_to(P(0, Y_DESSIN))
        h1 = self.t("Homo sapiens", 30).move_to(P(0, Y_C1))
        self.play(FadeIn(f, shift=UP * 0.15), FadeIn(h1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("allume le feu")
        h2 = self.t("allume le feu", 30, "#e85d04").move_to(P(0, Y_C2))
        self.play(FadeIn(h2, shift=UP * 0.1), Wiggle(f[1:], scale_value=1.15), run_time=0.7)

        self.au_mot("Trois millions")
        g = self.M(r"3\text{ millions d'années}", 40).move_to(P(0, Y_GRAND))
        self.reculer(3e6, 0.9, FadeOut(grand, shift=UP * 0.12), FadeIn(g, shift=UP * 0.12),
                     FadeOut(VGroup(f, h1, h2)))
        grand = g
        self.au_mot("un volcan")
        vo = volcan().scale(0.68)
        vo.move_to(P(0, 1.03))
        eau = mer(2.2).stretch_to_fit_height(0.3).move_to(P(0, vo[0].get_bottom()[1] + 0.1))
        eau.set_z_index(2)
        base = vo.copy()
        vo.stretch(0.05, 1, about_edge=DOWN).shift(DOWN * 0.12)
        v1 = self.t("un volcan sort de la mer", 30).move_to(P(0, Y_C1))
        self.play(FadeIn(eau), run_time=0.2)
        self.play(Transform(vo, base), FadeIn(v1, shift=UP * 0.1), run_time=0.9)
        self.au_mot("c'est La Réunion")
        v2 = self.t("c'est La Réunion !", 32, VERT_F).move_to(P(0, Y_C2))
        self.play(FadeIn(v2, scale=1.2), run_time=0.35)

        self.au_mot("Soixante-six millions")
        g = self.M(r"66\text{ millions d'années}", 40).move_to(P(0, Y_GRAND))
        self.reculer(6.6e7, 0.9, FadeOut(grand, shift=UP * 0.12), FadeIn(g, shift=UP * 0.12),
                     FadeOut(VGroup(vo, eau, v1, v2)))
        grand = g
        self.au_mot("les dinosaures")
        dino = dinosaure().scale(0.78).move_to(P(0, 0.9))
        n1 = self.t("les dinosaures", 30).move_to(P(0, Y_C1))
        self.play(FadeIn(dino, shift=RIGHT * 0.3), FadeIn(n1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("s'endorment")
        n2 = self.t("s'endorment pour toujours", 30, GRIS_F).move_to(P(0, Y_C2))
        zz = self.t("z z z", 24, GRIS_F, audit=False).next_to(dino, UR, buff=-0.05)
        self.play(dino.animate.set_color("#9ca3af"), FadeIn(n2, shift=UP * 0.1), FadeIn(zz, shift=UP * 0.15),
                  run_time=0.7)

        self.au_mot("Treize virgule huit")
        g = self.M(r"13{,}8\text{ milliards d'années}", 38).move_to(P(0, Y_GRAND + 0.15))
        g2 = self.M(r"= 1{,}38 \times 10^{10}\text{ ans}", 40, BLEU_F).move_to(P(0, Y_GRAND - 0.42))
        self.reculer(1.38e10, 1.0, FadeOut(grand, shift=UP * 0.12), FadeIn(g, shift=UP * 0.12),
                     FadeIn(g2, shift=UP * 0.12), FadeOut(VGroup(dino, zz, n1, n2)))
        grand = VGroup(g, g2)
        self.au_mot("l'univers")
        gal = galaxie(0.37).move_to(P(0, 0.62))
        u1 = self.t("l'univers", 32, BLEU_F).move_to(P(0, Y_C1))
        self.play(FadeIn(gal, scale=0.5), FadeIn(u1, shift=UP * 0.1), run_time=0.5)
        self.play(Rotate(gal[1], angle=PI / 2), run_time=self.jusqua("Ta vie n'est plus", mini=0.5))
        self.au_mot("Ta vie n'est plus")
        u2 = self.t("ta vie n'est plus", 30, ROUGE_VIE).move_to(P(0, Y_C2))
        self.play(FadeIn(u2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("qu'une étincelle")
        u3 = self.t("qu'une étincelle…", 30, ROUGE_VIE).move_to(P(0, Y_C3))
        self.play(FadeIn(u3, shift=UP * 0.1), self.etin.animate.scale(1.4), run_time=0.35)
        self.play(self.etin.animate.scale(1 / 1.4), run_time=0.3)
        self.au_mot("puis plus rien")
        self.play(FadeOut(u2), FadeOut(u3), run_time=0.2)
        u4 = self.t("… puis plus rien.", 30, GRIS_F).move_to(P(0, Y_C2))
        self.play(FadeIn(u4, shift=UP * 0.1), FadeOut(self.etin, scale=0.1), run_time=0.6)
        self.attendre_voix(marge=0.5)

        # ── 05 : on revient ──
        self.dire("05-retour")
        self.au_mot("Alors on revient")
        rv = self.t("Alors, on revient.", 34, TITRE).move_to(P(0, Y_GRAND))
        self.play(FadeOut(VGroup(grand, la_ligne, gal, u1, u4)), FadeIn(rv, shift=UP * 0.12), run_time=0.45)
        self.au_mot("Le fil se resserre")
        r1 = self.t("le fil se resserre,", 30).move_to(P(0, Y_C1))
        self.play(FadeIn(r1, shift=UP * 0.1), run_time=0.3)
        self.reculer(1e5, self.jusqua("l'étincelle grandit", mini=0.6))
        self.au_mot("l'étincelle grandit")
        r2 = self.t("l'étincelle grandit,", 30, "#e85d04").move_to(P(0, Y_C2))
        self.etin.scale(0.4)
        self.play(FadeIn(r2, shift=UP * 0.1), FadeIn(self.etin), run_time=0.3)
        self.reculer(3000, self.jusqua("le rouge revient", mini=0.6), self.etin.animate.scale(1 / 0.4 * 1.3))
        self.au_mot("le rouge revient")
        r3 = self.t("et le rouge revient :", 30, ROUGE_VIE).move_to(P(0, Y_C3))
        self.reculer(D0, 0.8, FadeIn(r3, shift=UP * 0.1), FadeOut(self.etin), FadeOut(leg))
        self.au_mot("cent ans")
        g = self.M(r"100\text{ ans} = 10^{2}\text{ ans}", 42).move_to(P(0, Y_GRAND))
        cent = self.M(r"100\text{ ans}", 30, ROUGE_VIE).move_to(P(fin_seg - 0.25, Y_L - 0.48))
        self.play(FadeOut(rv, shift=UP * 0.12), FadeIn(g, shift=UP * 0.12), FadeIn(cent, scale=1.2),
                  FadeOut(VGroup(r1, r2)), run_time=0.4)
        self.au_mot("ta vie entière")
        ve = self.t("ta vie entière", 34, ROUGE_VIE).move_to(P(0, Y_DESSIN))
        self.play(FadeIn(ve, scale=1.2), run_time=0.35)
        self.insister(ve, 1.15)
        self.attendre_voix(marge=0.4)

        # ── 06 : la philosophie ──
        self.dire("06-philosophie")
        self.seg.clear_updaters()
        self.play(FadeOut(VGroup(ligne, self.seg, self.zero, cent, g, ve, r3)), run_time=0.1)
        self.remove(self.seg)
        ciel = RoundedRectangle(width=3.9, height=1.85, corner_radius=0.15, fill_color=NUIT, fill_opacity=1,
                                stroke_width=0).move_to(P(0, 1.45))
        rnd = random.Random(7)
        etoiles = VGroup(*[Dot(P(rnd.uniform(-1.75, 1.75), rnd.uniform(0.65, 2.25)), radius=rnd.uniform(0.012, 0.03),
                               color=rnd.choice([WHITE, "#fde68a", "#c7d2fe"])) for _ in range(45)])
        self.au_mot("Vue des étoiles")
        p1 = self.t("Vue des étoiles,", 30).move_to(P(0, 0.05))
        self.play(FadeIn(ciel), LaggedStart(*[FadeIn(e, scale=0.3) for e in etoiles], lag_ratio=0.02),
                  FadeIn(p1, shift=UP * 0.1), run_time=0.7)
        self.au_mot("une vie est une étincelle")
        p2 = VGroup(self.t("une vie est", 30), self.t("une étincelle.", 30)).arrange(DOWN, buff=0.14).move_to(P(0, -0.68))
        moi = etincelle().move_to(P(0, 1.45))
        self.play(FadeIn(p2, shift=UP * 0.1), GrowFromCenter(moi), run_time=0.45)
        self.au_mot("Mais cette étincelle")
        p3 = self.t("Mais cette étincelle,", 30).move_to(P(0, -1.5))
        self.play(FadeIn(p3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("c'est la tienne")
        p4 = self.t("c'est la tienne.", 34, ROUGE_VIE).move_to(P(0, -2.08))
        self.play(FadeIn(p4, scale=1.2), moi.animate.scale(1.6), run_time=0.4)
        self.play(moi.animate.scale(1 / 1.6), run_time=0.3)
        self.au_mot("Elle est courte")
        p5 = self.t("Elle est courte :", 30).move_to(P(0, 0.05))
        self.play(FadeOut(VGroup(p1, p2, p3, p4)), FadeIn(p5, shift=UP * 0.1), run_time=0.35)
        self.au_mot("respecte-la")
        p6 = self.t("respecte-la,", 34, ROUGE_VIE).move_to(P(0, -0.55))
        self.play(FadeIn(p6, scale=1.2), run_time=0.3)
        self.au_mot("la tienne et celle")
        p7 = self.t("la tienne", 30).move_to(P(0, -1.15))
        self.play(FadeIn(p7, shift=UP * 0.1), Indicate(moi, color=ROUGE_VIE, scale_factor=1.4), run_time=0.4)
        self.au_mot("celle des autres")
        p8 = self.t("et celle des autres.", 30).move_to(P(0, -1.7))
        autres = VGroup(*[etincelle().scale(0.7).move_to(P(x, y)) for x, y in
                          ((-1.3, 1.95), (-0.8, 0.95), (1.0, 2.0), (1.4, 1.0), (-1.5, 1.2), (0.6, 0.85))])
        self.play(FadeIn(p8, shift=UP * 0.1), LaggedStart(*[GrowFromCenter(a) for a in autres], lag_ratio=0.12),
                  run_time=0.7)
        self.au_mot("Et profite")
        p9 = VGroup(self.t("Et profite", 32), self.t("de chaque jour,", 32)).arrange(DOWN, buff=0.14).move_to(P(0, -0.2))
        aube = RoundedRectangle(width=3.9, height=1.85, corner_radius=0.15, fill_color="#f4a261", fill_opacity=1,
                                stroke_width=0).move_to(ciel)
        soleil = Circle(radius=0.32, fill_color="#ffd23f", fill_opacity=1, stroke_color="#f77f00",
                        stroke_width=3).move_to(P(0, 0.95))
        ocean = Rectangle(width=3.9, height=0.62, fill_color="#3b82c4", fill_opacity=1, stroke_width=0)
        ocean.align_to(ciel, DOWN).set_z_index(3)
        soleil.set_z_index(2)
        aube.set_z_index(1)
        self.play(FadeOut(VGroup(p5, p6, p7, p8, etoiles, moi, autres)), FadeIn(aube), FadeIn(ocean),
                  FadeIn(p9, shift=UP * 0.1), run_time=0.6)
        self.add(soleil)
        self.au_mot("comme d'un lever")
        p10 = VGroup(self.t("comme d'un lever", 32, TITRE), self.t("de soleil.", 32, TITRE)).arrange(DOWN, buff=0.14).move_to(P(0, -1.35))
        rayons = VGroup(*[Line(0.42 * np.array([math.cos(a), math.sin(a), 0]), 0.6 * np.array([math.cos(a), math.sin(a), 0]))
                          for a in np.linspace(0.2, PI - 0.2, 7)]).set_stroke("#ffd23f", width=4)
        rayons.shift(P(0, 1.55)).set_z_index(2)
        self.play(FadeIn(p10, shift=UP * 0.1), soleil.animate.move_to(P(0, 1.55)), run_time=1.4)
        self.play(FadeIn(rayons, scale=0.7), run_time=0.4)
        self.attendre_voix(marge=0.6)

        # ── 07 : la question en commentaire, SANS Ti-Margo (17/11) ──
        self.clear()
        self.dire("07-commentaire")
        et = self.t("Et toi ?", 52, TITRE).move_to(P(0, 2.75))
        # les quatre lignes à la MÊME taille, la plus grande qui tient
        kq = [self.t(x, 38, c, larg=99) for x, c in (("Combien de vies", ENCRE), ("de 100 ans", ROUGE_VIE),
                                                      ("tiennent dans l'âge", BLEU_F), ("de l'univers ?", BLEU_F))]
        k_q = min(1.0, LARG / max(x.width for x in kq))
        for x, y in zip(kq, (1.85, 1.25, 0.65, 0.05)):
            x.scale(k_q).move_to(P(0, y))
        _muet(kq[1])
        self.au_mot("Combien")
        k1 = kq[0]
        self.play(FadeIn(et, shift=DOWN * 0.1), FadeIn(k1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("cent ans")
        k2 = kq[1]
        self.play(FadeIn(k2, shift=UP * 0.1), run_time=0.3)
        self.au_mot("tiennent")
        k3 = VGroup(kq[2], kq[3])
        self.play(FadeIn(k3, shift=UP * 0.1), run_time=0.3)
        appel = appel_commentaire(self, y=-1.25, couleur=VERT_F)
        self.attendre_voix(marge=0.5)

        # ── 08 : la fin du 26/11, Ti-Margo revient ──
        self.fin_2611_short("08-fin", [et, k1, k2, k3, appel])

    def _nouveau_seg(self):
        def seg():
            l = self.pousse.get_value() * LONG * VIE / 10 ** self.logD.get_value()
            s = Line(P(X0, Y_L), P(X0 + max(l, 1e-4), Y_L), stroke_color=ROUGE_VIE, stroke_width=16)
            s.set_stroke(opacity=1 if l > 0.01 else 0)
            return s
        return always_redraw(seg)

    def fin_2611_short(self, voix, a_effacer):
        """« Entraîne-toi sur » / « eleveai.fr » encadré / « ou sur YouTube » / « @eleveai974 »
        (règle du 26/11, paysage ET short) ; places et tailles de fin_commune (short), couleurs du papier."""
        self.dire(voix)
        self.play(FadeOut(VGroup(*a_effacer)), run_time=0.3)
        self.add(mascotte_fin("short"))
        entraine = self.t("Entraîne-toi sur", 40, TITRE).move_to(P(0, 2.5))
        site = self.t("eleveai.fr", 54, BLEU_F, larg=3.4).move_to(P(0, 1.55))
        cadre = SurroundingRectangle(site, color=BLEU_F, buff=0.2, stroke_width=3)
        ytb = self.t("ou sur YouTube", 40, ENCRE).move_to(P(0, 0.1))
        poignee = self.t("@eleveai974", 44, VERT_F, audit=False).move_to(P(0, -0.72))
        self.au_mot("Entraîne-toi")
        self.play(Write(entraine), run_time=0.4)
        self.au_mot("éleveai")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.5)
        self.au_mot("ou sur YouTube")
        self.play(FadeIn(ytb, shift=UP * 0.15), run_time=0.35)
        self.au_mot("éleveai", n=2)
        self.play(GrowFromCenter(poignee), run_time=0.4)
        self.play(Indicate(poignee, color=VERT_F, scale_factor=1.12), run_time=0.5)
        self.attendre_voix(marge=1.0)
