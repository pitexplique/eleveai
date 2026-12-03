# circonscrit_defi.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, CERCLE CIRCONSCRIT CC3 : DÉFIS (micro circonscrit_defi),
# AVEC VOIX. Paysage 16:9, CEINTURE BLEUE. Short jumeau : 6e-circonscrit-defi-short (les trois cailloux alignés).
# Décor et métier : Romane, PUISATIÈRE (un puits à égale distance de trois maisons).
# Le point à égale distance de 3 points = le centre du cercle circonscrit ; 3 points alignés : médiatrices
# parallèles, pas de centre, pas de cercle.
# Q1 A (au point commun des médiatrices), Q2 B (non, jamais).
# Voix : manim/voix/6e-circonscrit-defi.json (validée le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py circonscrit:defi
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/circonscrit_defi.py CirconscritDefi6e
# python -m manim render -qh --disable_caching manim/scripts/6e/circonscrit_defi.py CirconscritDefi6e -o eleveai-maths-6e-circonscrit-defi --media_dir manim/scripts/6e/media-circonscrit-03
# Sortie : manim/sorties/6e/maths/circonscrit/03-defi/eleveai-maths-6e-circonscrit-defi.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from circonscrit_6e_commun import *  # noqa: E402,F403
from circonscrit_6e_commun import _n, _u  # noqa: E402,F401


class CirconscritDefi6e(PaysageCirconscrit6e):
    nom_voix = "6e-circonscrit-defi"
    fichier_marques = "circonscrit_defi_marques.json"
    ceinture = "bleue"

    def maisons(self, a, b, c, s=0.6, noms=True, fs=34, sens=(DL, DR, UL)):
        g = VGroup(*[maison(s).move_to(x, aligned_edge=DOWN) for x in (a, b, c)])
        if noms:
            g.add(point(a, "A", sens[0], fs), point(b, "B", sens[1], fs), point(c, "C", sens[2], fs))
        return g

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Défis du cercle circonscrit", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Défis")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        o, r = P(3.0, 0.35), 1.3
        a, b, c = sur_cercle(o, r, 215), sur_cercle(o, r, -35), sur_cercle(o, r, 100)
        q = self.bloc(["Trois points à égale distance,", "et des points alignés."], 36)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        self.au_mot("Trois points")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(VGroup(*[Dot(x, radius=0.09) for x in (a, b, c)])), run_time=0.4)
        self.play(Create(bord(o, r, CERC_C, 6)), FadeIn(Dot(o, radius=0.08, color=WHITE)), run_time=0.6)
        self.au_mot("des points alignés")
        al = VGroup(*[Dot(P(x, -1.35), radius=0.09) for x in (1.9, 3.0, 4.1)])
        self.play(FadeIn(q[1], shift=UP * 0.2), FadeIn(al), Create(DashedLine(P(1.5, -1.35), P(4.5, -1.35),
                                                                            color=FAUX_C, stroke_width=3)), run_time=0.5)
        self.attendre_voix(marge=0.6)

    # ── 01 : Romane, puisatière ─────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        rm = romane(1.3).move_to(P(-4.9, -0.4))
        self.au_mot("Voici Romane")
        nom = self.t("Romane", 40, BLEU_CALCUL).next_to(rm, UP, buff=0.35)
        self.play(FadeIn(rm, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est puisatière")
        met = self.t("puisatière", 30, BLEU_CALCUL).next_to(rm, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        self.au_mot("elle creuse des puits")
        pu = puits(1.2).move_to(P(1.4, -0.9), aligned_edge=DOWN)
        champ = Rectangle(width=8.0, height=6.2, fill_color="#166534", fill_opacity=0.35, stroke_width=0).move_to(P(1.4, -0.3))
        self.play(FadeIn(champ), FadeIn(pu, shift=DOWN * 0.3), run_time=0.45)
        a, b, c = P(-1.9, -2.2), P(4.6, -1.7), P(1.5, 1.7)
        self.au_mot("Trois maisons")
        mg = self.maisons(a, b, c, 0.8, noms=False)
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in mg], lag_ratio=0.3), run_time=0.7)
        self.au_mot("A, B et C")
        pts = VGroup(point(a, "A", DL, 36), point(b, "B", DR, 36), point(c, "C", UL, 36))
        self.play(LaggedStart(*[FadeIn(x) for x in pts], lag_ratio=0.3), run_time=0.6)
        self.au_mot("à la même distance")
        qm = hors_audit(Text("?", font_size=52, color=JAUNE_TITRE, weight=BOLD)).next_to(pu, RIGHT, buff=0.15)
        self.play(FadeIn(qm, scale=1.5), *[Create(pointille(pu.get_bottom(), x, JAUNE_TITRE, 3)) for x in (a, b, c)],
                  run_time=0.5)
        self.attendre_voix()

    # ── la figure des écrans 02 → 03 ────────────────────────────────────────
    def fig(self):
        # triangle QUELCONQUE (198°, −18°, 102° : angles 60°, 48°, 72°, O bien dedans et loin des côtés) : avec 215/−30/100, le rayon OA se cachait sous la médiatrice de [BC]
        o, r = P(-3.5, -0.55), 2.2
        return sur_cercle(o, r, 198), sur_cercle(o, r, -18), sur_cercle(o, r, 102), o, r

    # ── 02 : la méthode ─────────────────────────────────────────────────────
    def ecran_methode(self):
        self.ecran("02-methode")
        a, b, c, o, r = self.fig()
        self.add(self.maisons(a, b, c))
        xl = -0.6
        self.au_mot("À égale distance de A et de B")
        l1 = self.bloc(["À égale distance", "de A et de B :", "sur la médiatrice de [AB]."], 32, MED_C)
        self.col(l1, 2.45, xl)
        self.play(FadeIn(l1[0:2], shift=UP * 0.1), Create(DashedLine(a, b, color=TRI_C, stroke_width=4)), run_time=0.45)
        self.au_mot("sur la médiatrice de A B")
        self.play(FadeIn(l1[2], shift=UP * 0.1), Create(med_par(o, a, b, 0.9, 1.3)), run_time=0.6)
        self.au_mot("À égale distance de B et de C")
        l2 = self.bloc(["À égale distance", "de B et de C :", "sur la médiatrice de [BC]."], 32, MED2_C)
        self.col(l2, 0.55, xl)
        self.play(FadeIn(l2[0:2], shift=UP * 0.1), Create(DashedLine(b, c, color=TRI_C, stroke_width=4)), run_time=0.45)
        self.au_mot("sur la médiatrice de B C")
        self.play(FadeIn(l2[2], shift=UP * 0.1), Create(med_par(o, b, c, 0.9, 1.3, MED2_C)), run_time=0.6)
        self.au_mot("Romane creuse")
        l3 = VGroup(self.t("Romane creuse", 32),
                    self.ligne([("au point commun,", WHITE), ("O.", JAUNE_TITRE)], 32))
        l3.arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.col(l3, -1.05, xl)
        pu = puits(0.55).move_to(o + DOWN * 0.05, aligned_edge=DOWN)
        self.play(FadeIn(l3[0], shift=UP * 0.1), FadeIn(l3[1][0], shift=UP * 0.1), FadeIn(pu, scale=0.5), run_time=0.45)
        self.play(FadeIn(l3[1][1]), FadeIn(point(o, "O", np.array([0.4, -0.92, 0]), 36, buff=0.25)), run_time=0.3)
        self.attendre_voix()

    # ── 03 : le cercle circonscrit ; 30 m ───────────────────────────────────
    def ecran_cercle(self):
        self.ecran("03-cercle")
        a, b, c, o, r = self.fig()
        self.add(self.maisons(a, b, c), med_par(o, a, b, 0.9, 1.3), med_par(o, b, c, 0.9, 1.3, MED2_C),
                 puits(0.55).move_to(o + DOWN * 0.05, aligned_edge=DOWN), point(o, "O", np.array([0.4, -0.92, 0]), 36, buff=0.25))
        xl = -0.6
        self.au_mot("Les trois maisons")
        l1 = self.bloc(["Les trois maisons sont alors", "sur un même cercle", "de centre O :"], 32)
        self.col(l1, 2.45, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("sur un même cercle")
        self.play(FadeIn(l1[1:], shift=UP * 0.1), run_time=0.3)
        self.au_mot("le cercle circonscrit")
        l2 = self.bloc(["le cercle circonscrit", "au triangle ABC."], 38, CERC_C)
        self.col(l2, 0.6, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(bord(o, r, CERC_C, 7), rate_func=linear), run_time=0.7)
        self.au_mot("au triangle")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(triangle(a, b, c, sw=4)), run_time=0.4)
        self.au_mot("Le puits est à 30 mètres")
        l3 = VGroup(self.ligne([("Le puits est à", WHITE), ("30 m", RAY_C)], 32), self.t("de chaque maison.", 32))
        l3.arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.col(l3, -0.95, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), *[Create(segment(o, x, RAY_C, 5)) for x in (a, b, c)],
                  FadeIn(etiquette_cote("30 m", o, a, 24, RAY_C, cote=-1, ecart=0.2)), run_time=0.5)  # (relecture HD) à côté de OA, plus sur son codage
        self.play(*[Create(codage_seg(o, x, 1, RAY_C)) for x in (a, b, c)], run_time=0.3)
        self.attendre_voix()

    # ── 04 : trois maisons alignées ─────────────────────────────────────────
    def ecran_alignes(self):
        self.ecran("04-alignes")
        a, b, c = P(-6.0, -0.6), P(-4.2, -0.6), P(-2.0, -0.6)
        xl = -0.7
        self.au_mot("Et si les trois maisons")
        mg = self.maisons(a, b, c, 0.55, sens=(DOWN, DOWN, DOWN))
        ligne_ = Line(P(-6.4, -0.6), P(-1.5, -0.6), stroke_color=TRI_C, stroke_width=4)
        l1 = self.bloc(["Et si les trois maisons", "sont alignées ?"], 34)
        self.col(l1, 2.3, xl)
        self.play(Create(ligne_), FadeIn(mg), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.au_mot("Les médiatrices de A B")
        m1 = med_droite(a, b, 2.5, MED_C, 6)
        m2 = med_droite(b, c, 2.5, MED2_C, 6)
        l2 = self.bloc(["Les médiatrices de [AB]", "et de [BC] sont parallèles."], 32, MED_C)
        self.col(l2, 1.0, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(m1), run_time=0.5)
        self.au_mot("de B C sont parallèles")
        self.play(FadeIn(l2[1], shift=UP * 0.1), Create(m2), run_time=0.5)
        self.au_mot("Elles ne se coupent jamais")
        l3 = self.t("Elles ne se coupent jamais :", 32, FAUX_C)
        self.col(l3, -0.15, xl)
        fl = DoubleArrow(m1.get_end() + RIGHT * 0.06 + DOWN * 0.5, m2.get_end() + LEFT * 0.06 + DOWN * 0.5,
                         color=FAUX_C, buff=0, stroke_width=4, tip_length=0.15)
        self.play(FadeIn(l3, shift=UP * 0.1), GrowFromCenter(fl), run_time=0.45)
        self.au_mot("aucun point")
        l4 = self.bloc(["aucun point n'est à égale", "distance des trois."], 32, FAUX_C)
        self.col(l4, -1.2, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse A) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        o, r = P(-4.0, 1.0), 1.75
        a, b, c = sur_cercle(o, r, 198), sur_cercle(o, r, -18), sur_cercle(o, r, 102)
        mg = self.maisons(a, b, c, 0.55, fs=30)

        def h0(sc):
            sc.play(FadeIn(mg), run_time=0.4)

        def apres(sc):
            sc.play(Create(med_par(o, a, b, 0.55, 0.65)), Create(med_par(o, b, c, 0.55, 0.65, MED2_C)), run_time=0.6)
            sc.play(FadeIn(puits(0.45).move_to(o + DOWN * 0.03, aligned_edge=DOWN), scale=0.5), run_time=0.3)

        self.question_cercle("05-question", "05b-reponse",
                             ["Trois maisons ne sont", "pas alignées. Où creuser", "le puits, à égale",
                              "distance des trois ?"],
                             [self.choixn(["au point commun", "des médiatrices"]),
                              self.choixn(["au milieu", "de [AB]"]),
                              self.choixn(["n'importe où", "dans le triangle"])], 0,
                             ["Le point commun des", "médiatrices est à égale",
                              "distance des trois sommets."],
                             -0.95, mot_q="Trois maisons", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (trois points alignés : pas de cercle) ────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        a, b, c = P(-5.6, -1.3), P(-3.6, -1.3), P(-1.2, -1.3)
        xl = -0.2
        self.au_mot("Trois points alignés")
        pts = VGroup(point(a, "A", DOWN, 32), point(b, "B", DOWN, 32), point(c, "C", DOWN, 32))
        dr = Line(P(-6.3, -1.3), P(-0.5, -1.3), stroke_color=TRI_C, stroke_width=4)
        l1 = self.bloc(["Trois points alignés n'ont", "pas de cercle circonscrit."], 34)
        self.col(l1, 2.1, xl)
        self.play(Create(dr), FadeIn(pts), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        self.au_mot("Un cercle ne peut pas")
        l2 = self.bloc(["Un cercle ne peut", "pas passer par trois", "points d'une même droite."], 32, FAUX_C)
        self.col(l2, 0.45, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.4)
        # un cercle qui passe par A et B : il recoupe la droite en A et B seulement, C reste bien dehors
        oc = P(-4.6, 0.1)
        r1 = np.linalg.norm(a - oc)
        tracer_au_compas(self, oc, r1, FAUX_C, run_time=1.2, sw=6, h=0.8, depart=np.arctan2(a[1] - oc[1], a[0] - oc[0]))
        rate = Circle(radius=0.3, color=FAUX_C, stroke_width=6).move_to(c)
        x_ = hors_audit(Text("raté", font_size=30, color=FAUX_C, weight=BOLD)).next_to(rate, UP, buff=0.1)
        self.play(Create(rate), FadeIn(x_), run_time=0.4)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        a, b, c = P(-5.8, 1.5), P(-4.2, 1.5), P(-2.4, 1.5)
        dr = Line(P(-6.3, 1.5), P(-1.9, 1.5), stroke_color=TRI_C, stroke_width=4)
        bornes = VGroup(*[RoundedRectangle(width=0.22, height=0.42, corner_radius=0.06, fill_color="#d6d3d1",
                                           fill_opacity=1, stroke_color="#57534e", stroke_width=2)
                          .move_to(x + UP * 0.21) for x in (a, b, c)])
        noms = VGroup(*[hors_audit(Text(n, font_size=26, color=WHITE, weight=BOLD)).next_to(x, DOWN, buff=0.14)
                        for n, x in (("A", a), ("B", b), ("C", c))])

        def h0(sc):
            sc.play(Create(dr), FadeIn(bornes), FadeIn(noms), run_time=0.45)

        def apres(sc):
            sc.play(Create(med_droite(a, b, 1.1, MED_C, 5)), Create(med_droite(b, c, 1.1, MED2_C, 5)), run_time=0.6)

        self.question_cercle("07-question", "07b-reponse",
                             ["Trois bornes A, B et C sont", "sur une même ligne droite.",
                              "Peut-on tracer un cercle", "qui passe par les trois ?"],
                             [self.choix("oui, toujours"), self.choix("non, jamais"),
                              self.choixn(["oui, si B est", "au milieu"])], 1,
                             ["Les médiatrices de [AB]", "et de [BC] sont parallèles :",
                              "il n'y a pas de centre,", "donc pas de cercle."],
                             -0.65, mot_q="Trois bornes", hooks={0: h0}, autres_r=apres)

    # ── 08 : le défi (la clôture du triangle OAB) ───────────────────────────
    def fig_defi(self):
        # OA = OB = 30 m et AB = 40 m : A à 228°, B à −48° (AB = 2 × 30 × cos 48° ≈ 40), la figure est juste
        o, r = P(-3.5, -0.2), 2.3
        a, b = sur_cercle(o, r, 228), sur_cercle(o, r, -48)
        c = sur_cercle(o, r, 95)
        g = VGroup(self.maisons(a, b, c, 0.5, fs=30, sens=(LEFT, RIGHT, UL)),
                   puits(0.5).move_to(o + DOWN * 0.03, aligned_edge=DOWN), point(o, "O", RIGHT, 30))  # O à droite : le puits est dessus
        return o, a, b, c, g

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        o, a, b, c, g = self.fig_defi()
        xl = 0.4
        self.play(FadeIn(g), run_time=0.4)
        self.au_mot("Le puits O")
        l1 = VGroup(self.t("Le puits O est à", 32), self.ligne([("30 m", RAY_C), ("de chaque maison.", WHITE)], 32))
        l1.arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("30 mètres")
        # (relecture HD) décollées FRANCHEMENT de OA et OB (et de la clôture épaisse qui passe dessus)
        e_oa = etiquette_cote("30 m", o, a, 26, RAY_C, cote=-1, ecart=0.28)
        e_ob = etiquette_cote("30 m", o, b, 26, RAY_C, cote=1, ecart=0.28)
        self.play(FadeIn(l1[1], shift=UP * 0.1), Create(segment(o, a, RAY_C, 6)), Create(segment(o, b, RAY_C, 6)),
                  FadeIn(e_oa), FadeIn(e_ob), run_time=0.45)
        self.au_mot("A B mesure 40 mètres")
        l2 = self.ligne([("AB mesure", WHITE), ("40 m.", TRI_C)], 34)
        self.col(l2, 1.1, xl)
        e_ab = etiquette_seg("40 m", a, b, 26, TRI_C, cote=-1, buff=0.24)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(segment(a, b, TRI_C, 6)), FadeIn(e_ab), run_time=0.45)
        self.au_mot("Romane pose une clôture")
        l3 = self.bloc(["Romane pose une clôture", "autour du triangle OAB."], 32)
        self.col(l3, 0.05, xl)
        clo = Polygon(o, a, b, stroke_color="#a16207", stroke_width=12, fill_opacity=0)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        self.play(Create(clo), run_time=0.6)
        self.bring_to_front(g, e_oa, e_ob, e_ab)
        self.au_mot("Quelle est sa longueur")
        q = self.t("Quelle est sa longueur ?", 36, JAUNE_TITRE)
        self.col(q, -0.8, xl)
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-1.5)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        o, a, b, c, g = self.fig_defi()
        clo = Polygon(o, a, b, stroke_color="#a16207", stroke_width=12, fill_opacity=0)
        self.add(clo, g, etiquette_seg("40 m", a, b, 26, TRI_C, cote=-1, buff=0.24))
        xl = 0.4
        self.au_mot("O A et O B")
        l1 = VGroup(self.t("OA et OB mesurent", 32), self.ligne([("30 m", RAY_C), ("chacun.", WHITE)], 32))
        l1.arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        self.col(l1, 1.95, xl)
        self.play(FadeIn(l1[0], shift=UP * 0.1), Create(segment(o, a, RAY_C, 6)), Create(segment(o, b, RAY_C, 6)),
                  run_time=0.4)
        self.au_mot("30 mètres chacun")
        self.play(FadeIn(l1[1:], shift=UP * 0.1), FadeIn(etiquette_cote("30 m", o, a, 26, RAY_C, cote=-1, ecart=0.28)),
                  FadeIn(etiquette_cote("30 m", o, b, 26, RAY_C, cote=1, ecart=0.28)), run_time=0.3)
        self.au_mot("30 plus 30")
        l3 = self.ligne([("30 + 30 + 40", BLEU_D), ("= 100 m", VERT_OK)], 42, buff=0.3)
        self.col(l3, 0.6, -0.4)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("100 mètres")
        self.play(FadeIn(l3[1], shift=UP * 0.1), Indicate(clo, color=VERT_OK, scale_factor=1.03), run_time=0.4)
        self.insister(l3[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        o, r = P(0, 0.4), 1.15
        a, b, c = sur_cercle(o, r, 210), sur_cercle(o, r, -30), sur_cercle(o, r, 100)
        haut = VGroup(VGroup(*[Dot(x, radius=0.08) for x in (a, b, c)]), bord(o, r, CERC_C, 5),
                      Dot(o, radius=0.08, color=WHITE))
        bas = VGroup(Line(P(-1.4, -1.7), P(1.4, -1.7), stroke_color=TRI_C, stroke_width=3),
                     VGroup(*[Dot(P(x, -1.7), radius=0.08) for x in (-1.0, 0.0, 1.0)]))
        fig = VGroup(haut, bas)
        lignes = self.finale_gauche(fig, textes=[
            ("Le point à égale distance de trois", "points est le point commun des", "médiatrices : le centre",
             "du cercle circonscrit."),
            ("Si les trois points sont alignés,", "ce point n'existe pas.")],
            fs=30, xl=-2.3)
        self.add(haut[0], bas[1])
        self.au_mot("Le point à égale distance")
        self.montrer_ligne(lignes[0], Create(haut[1]), FadeIn(haut[2], scale=2))
        self.au_mot("Si les trois points sont alignés")
        self.montrer_ligne(lignes[1], Create(bas[0]))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_methode()
        self.ecran_cercle()
        self.ecran_alignes()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
