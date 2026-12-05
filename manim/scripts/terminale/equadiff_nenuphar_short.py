# equadiff_nenuphar_short.py
# EleveAI — Maths Tle spé — short S2 « Le nénuphar qui double » (9:16, Manim), ceinture ORANGE.
# Micro du coach : equadiff_y_prime_ay (publié APRÈS la paysage E2). Centre : nature-ecologie.
# Voix : manim/voix/terminale-equadiff-nenuphar-short.json (validée par Frédéric le 05/12),
# source manim/SCRIPTS-tle-equations-differentielles.md ; marques : equadiff_nenuphar_short_marques.json.
# Modèle : equadiff_cafe_short.py (S1). Socle : convexite_shorts_commun.py (cadre 4,5 × 8,
# question-pause 3 s, cartes, Ti-Margo en bas).
#   · 00-accroche  : l'étang, un petit nénuphar ; « double chaque jour » ; « jour 30 : tout l'étang » ;
#                    « La moitié : quel jour ? » ;
#   · 01-image     : S′ = a S → S(t) = C e^{at}, e^{a} = 2 ; le nénuphar grandit pendant que la
#                    courbe se trace : presque rien jusqu'au jour 25, puis tout (jours 25 à 30 en ambre) ;
#   · 02-question  : A jour 29 (juste), B jour 15, C jour 28 ; 3 s ;
#   · 02b-reponse  : A s'allume ; deux étangs : jour 29 à moitié, × 2, jour 30 couvert ;
#   · 03-commentaire : le quart de l'étang, SANS Ti-Margo (règle du 17/11) ;
#   · 04-abonne    : la fin du 26/11 (« eleveai.fr ou YouTube @eleveai974 »), Ti-Margo revient.
# Code couleur : vert = le nénuphar, bleu = l'étang, ambre = les jours.
#
# ⚠️ sans_audit : « 30 » (dit en 00, pas en 02b), « 1/2 », « × 2 » (« moitié », « double » : dits
#   en mots), les graduations du graphe.
#
# Aperçu : bash scripts/ql-equadiff.sh equadiff_nenuphar_short EquadiffNenupharShort "-r 540,960"
# python -m manim render -qh -r 1080,1920 --disable_caching manim/scripts/terminale/equadiff_nenuphar_short.py EquadiffNenupharShort -o eleveai-maths-terminale-equadiff-nenuphar-short --media_dir manim/scripts/terminale/media-equadiff-nenuphar-short

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from convexite_shorts_commun import *  # noqa: E402,F403
from exp_commun import Graphe, formule  # noqa: E402

# ── les valeurs dites par la voix, vérifiées ────────────────────────────────
J_TOUT = 30                                       # jour 30 : tout l'étang
A_LN = math.log(2)                                # e^{a} = 2 (a = ln 2, non dit)


def surface(t):
    """La part de l'étang couverte au jour t : S(t) = C e^{at}, S(30) = 1."""
    return math.exp(A_LN * (t - J_TOUT))


assert abs(math.exp(A_LN) - 2) < 1e-12                          # e^{a} = 2
for _t in (0.0, 10.0, 25.0, 29.0):
    assert abs(surface(_t + 1) - 2 * surface(_t)) < 1e-12       # la surface double chaque jour
    d = (surface(_t + 1e-6) - surface(_t)) / 1e-6
    assert abs(d - A_LN * surface(_t)) < 1e-6                   # S′ = a S
assert abs(surface(30) - 1) < 1e-12                             # jour 30 : tout l'étang
assert abs(surface(29) - 0.5) < 1e-12                           # 02b : jour 29 = la moitié
assert abs(surface(28) - 0.25) < 1e-12                          # 03 : jour 28 = le quart (attendu en commentaire)
assert surface(15) < 1e-4                                       # B : au jour 15, presque rien

NENU, NENU_BORD, ETANG, JOURS = "#22c55e", "#15803d", "#1d4ed8", JAUNE_TITRE
ETANG_TXT = "#60a5fa"
W_ETANG, H_ETANG = 3.8, 2.3


def etang(s=1.0):
    return Ellipse(width=W_ETANG * s, height=H_ETANG * s, fill_color=ETANG, fill_opacity=0.6,
                   stroke_color="#60a5fa", stroke_width=3)


def feuille(part, s=1.0, mini=0.12):
    """Le nénuphar qui couvre `part` de l'étang (à l'échelle s de l'étang) ; jamais plus petit que mini."""
    k = max(mini, math.sqrt(part))
    if part >= 0.999:
        f = Ellipse(width=W_ETANG * s * 0.97, height=H_ETANG * s * 0.97, fill_color=NENU, fill_opacity=1,
                    stroke_color=NENU_BORD, stroke_width=2)
        return f
    f = Sector(radius=1.0, angle=TAU - 0.45, start_angle=0.2, fill_color=NENU, fill_opacity=1,
               stroke_color=NENU_BORD, stroke_width=2)
    f.stretch_to_fit_width(W_ETANG * s * 0.97 * k).stretch_to_fit_height(H_ETANG * s * 0.97 * k)
    return f


class EquadiffNenupharShort(ShortConvexite):
    fichier_marques = "equadiff_nenuphar_short_marques.json"
    nom_voix = "terminale-equadiff-nenuphar-short"
    titre_short = "Le nénuphar qui double"
    ceinture = "orange"

    def jusqua(self, extrait, n=1, marge=0.1, mini=0.4):
        """La durée d'une animation qui doit finir juste avant `extrait`."""
        i = -1
        for _ in range(n):
            i = self._texte_voix.find(extrait, i + 1)
        assert i >= 0, extrait
        m = self._marques().get(self._cle_voix) or []
        t = self._debut_voix + max([x[1] for x in m if x[0] <= i] or [0.0])
        return max(mini, t - self.renderer.time - marge)

    def F(self, src, fs=30, color=WHITE, c_exp=None):
        return self.cap(formule(src, fs, color, c_exp))

    def construct(self):
        self.entete()

        # ── 00 : l'étang et le petit nénuphar ──
        self.dire("00-accroche")
        c_et = P(0, 1.25)
        et = etang().move_to(c_et)
        nenu = feuille(surface(0)).move_to(c_et)
        self.au_mot("Un nénuphar")
        self.play(FadeIn(et), FadeIn(nenu, scale=0.5), run_time=0.5)
        self.au_mot("double sa surface")
        a1 = self.t("il double chaque jour", 32, NENU).move_to(P(0, -0.4))
        self.play(FadeIn(a1, shift=UP * 0.1), Indicate(nenu, color=NENU, scale_factor=1.4), run_time=0.5)
        self.au_mot("30 jours")
        j30 = self.t("jour 30 :", 32, JOURS).move_to(P(0, -1.0))
        self.play(FadeIn(j30, shift=UP * 0.1), run_time=0.3)
        self.au_mot("il couvre tout")
        j30b = self.cap(VGroup(j30.copy(), self.t("tout l'étang", 32, ETANG_TXT)).arrange(RIGHT, buff=0.15)).move_to(P(0, -1.0))
        self.play(ReplacementTransform(j30, j30b[0]), FadeIn(j30b[1], shift=LEFT * 0.1), run_time=0.35)
        self.au_mot("Quand en couvrait")
        a3 = self.t("La moitié :", 40, JAUNE_TITRE).move_to(P(0, -1.75))
        self.play(FadeIn(a3, scale=1.2), run_time=0.35)
        self.au_mot("la moitié")
        a4 = self.t("quel jour ?", 40, JAUNE_TITRE).move_to(P(0, -2.4))
        self.play(FadeIn(a4, scale=1.3), run_time=0.35)
        self.attendre_voix(marge=0.2)

        # ── 01 : l'équation, la croissance et la courbe ──
        self.dire("01-image")
        s_p = 0.5
        c_p = P(0, 1.78)
        self.play(FadeOut(VGroup(a1, j30b, a3, a4)), et.animate.scale(s_p).move_to(c_p),
                  nenu.animate.scale(s_p).move_to(c_p), run_time=0.4)
        self.au_mot("S prime égale a S")
        e1 = self.F("S′ = a S", 32).move_to(P(0, 0.82))
        self.play(FadeIn(e1, scale=1.2), run_time=0.35)
        self.au_mot("Donc S de t")
        e2 = self.F("S(t) = C e^{at}", 32, NENU).move_to(P(0, 0.3))
        self.play(FadeIn(e2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("2 : la surface")
        e3a = self.F("e^{a} = 2", 30, JOURS)
        e3b = self.t(": double chaque jour", 26, NENU)
        e3 = VGroup(e3a, e3b).arrange(RIGHT, buff=0.15)
        self.cap(e3, 3.6).move_to(P(0, -0.22))   # 0,3 au moins du bord
        self.play(FadeIn(e3a, scale=1.2), run_time=0.3)
        self.au_mot("double chaque jour")
        self.play(FadeIn(e3b, shift=LEFT * 0.1), run_time=0.3)
        g = Graphe((0, J_TOUT), (0, 1.08), (-1.75, -2.6), (1.5, -0.65))
        ax = g.axes()
        lt = self.t("jours", 20, GREY_A, audit=False).next_to(g.G(15, 0), DOWN, buff=0.08)
        ls = self.t("surface", 20, GREY_A, audit=False).next_to(g.G(0, 1.08), RIGHT, buff=0.1)
        g30 = g.graduation(J_TOUT, "30", fs=20, color=JOURS)
        g25 = g.graduation(25, "25", fs=20, color=JOURS)
        gr = VGroup(ax, lt, ls, g30, g25)
        for f in gr.get_family():
            f._pas_audit = True
        self.au_mot("Regarde")
        self.play(Create(ax), FadeIn(VGroup(lt, ls)), run_time=0.4)
        c1 = g.courbe(surface, 0, 25, NENU, 5)
        c2 = g.courbe(surface, 25, J_TOUT, JOURS, 6)

        def grandir(t0, t1):
            def maj(m, a):
                m.become(feuille(surface(t0 + (t1 - t0) * a), s_p).move_to(c_p))
            return UpdateFromAlphaFunc(nenu, maj, rate_func=linear)

        self.au_mot("presque rien")
        self.play(Create(c1, rate_func=linear), grandir(0, 25), FadeIn(g25),
                  run_time=self.jusqua("puis tout", mini=0.8))
        self.au_mot("puis tout")
        self.play(Create(c2, rate_func=linear), grandir(25, J_TOUT), FadeIn(g30), run_time=1.0)
        self.play(Indicate(c2, color=JOURS, scale_factor=1.05), run_time=0.5)
        self.attendre_voix(marge=0.2)

        # ── 02 : la question-pause (3 s) ──
        self.dire("02-question")
        t0 = self.renderer.time
        tete, rebours = self.tete_question(2.25)
        self.au_mot("Question")
        self.play(FadeOut(VGroup(et, nenu, e1, e2, e3, gr, c1, c2)), FadeIn(tete, shift=DOWN * 0.15), run_time=0.4)
        self.au_mot("Quel jour")
        q1 = self.t("Quel jour couvrait-il", 32).move_to(P(0, 1.55))
        self.play(FadeIn(q1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("la moitié")
        q2 = self.t("la moitié de l'étang ?", 32, JAUNE_TITRE).move_to(P(0, 1.05))
        self.play(FadeIn(q2, shift=UP * 0.1), run_time=0.3)
        cartes = VGroup(*[self.carte(c, 2.9, L, 30) for c, L in zip(["jour 29", "jour 15", "jour 28"], "ABC")])
        cartes.arrange(DOWN, buff=0.14).move_to(P(0, -0.45))
        voix = self._texte_voix
        for c, L, n in zip(cartes, "ABC", ("29", "15", "28")):
            i = voix.find(f"{L} : ")
            self.au_pos(i)
            self.play(FadeIn(c[0]), FadeIn(c[1][0], shift=RIGHT * 0.1), run_time=0.2)
            self.au_pos(voix.find(n, i))
            self.play(FadeIn(c[1][1], shift=RIGHT * 0.1), run_time=0.2)
        self.au_mot("Mets pause")
        pause = self.t("Mets pause, et choisis !", 30, ORANGE_RETENUE).move_to(P(0, -1.95))
        self.play(FadeIn(pause, scale=0.8), FadeIn(rebours, scale=0.6), run_time=0.35)
        self.attendre_voix(marge=0.1)
        self.compte(rebours, "02-question", t0, 0)

        # ── 02b : A s'allume ; la moitié la veille, puis tout ──
        self.dire("02b-reponse")
        cA, cB, cC = cartes
        self.allumer(cA, [cB, cC], [FadeOut(pause), FadeOut(rebours)])
        ok = self.coche(VERT_OK, 0.16).next_to(cA[1], RIGHT, buff=0.15)
        assert ok.get_right()[0] <= cA[0].get_right()[0] - 0.08, "✓ hors de la carte"  # le ✓ ne touche ni « 29 » ni le cadre
        self.play(Create(ok), run_time=0.2)
        rangee = VGroup(cA, cB, cC, ok)
        self.au_mot("Il double en un jour")
        dbl = self.t("il double en un jour", 28, NENU).move_to(P(0, 1.0))
        self.play(FadeOut(VGroup(tete, q1, q2)), rangee.animate.scale(0.55).move_to(P(0, 1.95)),
                  FadeIn(dbl, shift=UP * 0.1), run_time=0.5)
        s2 = 0.4
        cg, cd = P(-1.15, -0.1), P(1.15, -0.1)
        et_g, et_d = etang(s2).move_to(cg), etang(s2).move_to(cd)
        moitie = feuille(0.5, s2).move_to(cg)
        demi = self.t("1/2", 24, WHITE, audit=False).move_to(cg)
        l29 = self.t("jour 29", 26, JOURS).next_to(et_g, DOWN, buff=0.15)
        self.au_mot("la moitié la veille")
        self.play(FadeIn(et_g), GrowFromCenter(moitie), FadeIn(demi), FadeIn(l29), run_time=0.5)
        self.au_mot("puis tout l'étang")
        fl = Arrow(P(-0.3, -0.1), P(0.3, -0.1), buff=0, color=JOURS, stroke_width=5, max_tip_length_to_length_ratio=0.35)
        x2 = self.t("× 2", 22, JOURS, audit=False).next_to(fl, UP, buff=0.08)
        plein = feuille(1.0, s2).move_to(cd)
        tout = self.t("tout", 24, WHITE).move_to(cd)
        l30 = self.t("jour 30", 26, JOURS, audit=False).next_to(et_d, DOWN, buff=0.15)
        self.play(GrowArrow(fl), FadeIn(x2), FadeIn(et_d), GrowFromCenter(plein), FadeIn(tout), FadeIn(l30),
                  run_time=0.6)
        self.au_mot("La réponse B")
        xB = Cross(cB, stroke_color=ROUGE_ERREUR, stroke_width=4).scale(0.5)
        eB = self.t("B : la croissance n'est pas régulière", 26, ROUGE_ERREUR, larg=99)
        k_e = min(1.0, 3.9 / eB.width)                      # B et C à la MÊME taille, la plus grande qui tient
        eB.scale(k_e).move_to(P(0, -1.65))
        self.play(Create(xB), FadeIn(eB, shift=UP * 0.1), run_time=0.35)
        self.au_mot("La réponse C")
        xC = Cross(cC, stroke_color=ROUGE_ERREUR, stroke_width=4).scale(0.5)
        eC = self.t("C : un jour de trop", 26, ROUGE_ERREUR, larg=99).scale(k_e).move_to(P(0, -2.1))
        self.play(Create(xC), FadeIn(eC, shift=UP * 0.1), run_time=0.35)
        self.attendre_voix(marge=0.3)

        # ── 03 : la question en commentaire, SANS Ti-Margo (17/11) ──
        self.clear()
        self.add(self.titre, self.badge)
        self.dire("03-commentaire")
        self.au_mot("Et le quart")
        et_c = etang(0.5).move_to(P(0, 1.75))
        quart = feuille(0.25, 0.5).move_to(P(0, 1.75))
        et2 = self.t("Et toi ?", 30, JAUNE_TITRE).move_to(P(0, 3.62))   # 36 touchait l'échelle des ceintures
        b1 = self.t("Le quart de l'étang :", 32, NENU).move_to(P(0, 0.6))
        self.play(ReplacementTransform(self.titre, et2), FadeIn(et_c), GrowFromCenter(quart),
                  FadeIn(b1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("quel jour")
        b2 = self.t("quel jour ?", 40, JAUNE_TITRE).move_to(P(0, -0.1))
        self.play(FadeIn(b2, scale=1.2), run_time=0.3)
        appel = self.appel_commentaire(-1.3)
        self.attendre_voix(marge=0.5)

        # ── 04 : la fin du 26/11, Ti-Margo revient ──
        self.fin_2611_short("04-abonne", [et2, self.badge, et_c, quart, b1, b2, appel])

    def fin_2611_short(self, voix, a_effacer):
        """« Entraîne-toi sur » / « eleveai.fr » encadré / « ou sur YouTube » / « @eleveai974 »
        (règle du 26/11, paysage ET short) ; tailles de fin_short (style du 24/10)."""
        self.dire(voix)
        self.play(FadeOut(VGroup(*a_effacer)), run_time=0.3)
        self.margo_bas()
        entraine = self.t("Entraîne-toi sur", 40, JAUNE_TITRE).move_to(P(0, 2.4))
        site = self.t("eleveai.fr", 54, BLEU_CALCUL).move_to(P(0, 1.45))
        cadre = SurroundingRectangle(site, color=BLEU_CALCUL, buff=0.2, stroke_width=3)
        ytb = self.t("ou sur YouTube", 40, VERT_OK).move_to(P(0, 0.05))
        poignee = self.t("@eleveai974", 44, VERT_OK, audit=False).move_to(P(0, -0.8))
        self.au_mot("Entraîne-toi")
        self.play(Write(entraine), run_time=0.4)
        self.au_mot("éleveai")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.5)
        self.au_mot("ou sur YouTube")
        self.play(FadeIn(ytb, shift=UP * 0.15), run_time=0.35)
        self.au_mot("éleveai", n=2)
        self.play(GrowFromCenter(poignee), run_time=0.4)
        self.play(Indicate(poignee, color=VERT_OK, scale_factor=1.12), run_time=0.5)
        self.attendre_voix(marge=1.0)

