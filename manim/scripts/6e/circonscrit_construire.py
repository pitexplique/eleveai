# circonscrit_construire.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, CERCLE CIRCONSCRIT CC2 : CONSTRUIRE LE CERCLE CIRCONSCRIT
# (micro circonscrit_construire), AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau :
# 6e-circonscrit-construire-short (le compas piqué « à vue d'œil »).
# Décor et métier : Gabin, PAYSAGISTE (une bordure ronde qui passe par trois rosiers).
# Deux médiatrices → O ; compas piqué en O, écarté jusqu'à un sommet ; le cercle passe par les trois sommets.
# Q1 B (jusqu'à un sommet), Q2 C (OB = 6 cm).
# Voix : manim/voix/6e-circonscrit-construire.json (validée le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py circonscrit:construire
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/circonscrit_construire.py CirconscritConstruire6e
# python -m manim render -qh --disable_caching manim/scripts/6e/circonscrit_construire.py CirconscritConstruire6e -o eleveai-maths-6e-circonscrit-construire --media_dir manim/scripts/6e/media-circonscrit-02
# Sortie : manim/sorties/6e/maths/circonscrit/02-construire/eleveai-maths-6e-circonscrit-construire.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from circonscrit_6e_commun import *  # noqa: E402,F403
from circonscrit_6e_commun import _n, _u  # noqa: E402,F401


class CirconscritConstruire6e(PaysageCirconscrit6e):
    nom_voix = "6e-circonscrit-construire"
    fichier_marques = "circonscrit_construire_marques.json"
    ceinture = "verte"

    # la figure des écrans 02 → 04 : O (−3,5 ; −0,6), rayon 2,3 (le compas ne sort pas en haut : h = 1,0)
    def fig(self):
        # triangle QUELCONQUE (198°, −18°, 102° : angles 60°, 48°, 72°, O bien dedans et loin des côtés) : presque équilatéral, chaque rayon OA, OB, OC se cachait sous une médiatrice
        o, r = P(-3.5, -0.75), 2.2
        a, b, c = sur_cercle(o, r, 198), sur_cercle(o, r, -18), sur_cercle(o, r, 102)
        return a, b, c, o, r

    def rosiers(self, a, b, c, s=0.75, noms=True, fs=34):
        g = VGroup(*[rosier(s).move_to(x) for x in (a, b, c)])
        if noms:
            g.add(*[hors_audit(Text(n, font_size=fs, color=WHITE, weight=BOLD)).next_to(x, d, buff=0.22)
                    for n, x, d in (("A", a, DL), ("B", b, DR), ("C", c, UP))])
        return g

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Le cercle circonscrit à un triangle", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Le cercle circonscrit")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        o, r = P(3.1, 0.05), 1.55
        a, b, c = sur_cercle(o, r, 205), sur_cercle(o, r, -25), sur_cercle(o, r, 100)
        tri = triangle(a, b, c)
        q = self.bloc(["Un cercle qui passe", "par les trois sommets."], 38)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        self.play(Create(tri), run_time=0.4)
        self.au_mot("Un cercle qui passe")
        self.play(FadeIn(q[0], shift=UP * 0.2), Create(bord(o, r, sw=6), run_time=0.8))
        self.au_mot("par les trois sommets")
        self.play(FadeIn(q[1], shift=UP * 0.2), *[Flash(x, color=CERC_C, line_length=0.2, num_lines=10)
                                                   for x in (a, b, c)], run_time=0.6)
        self.attendre_voix(marge=0.6)

    # ── 01 : Gabin, paysagiste ──────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        gb = gabin(1.3).move_to(P(-4.9, -0.4))
        self.au_mot("Voici Gabin")
        nom = self.t("Gabin", 40, BLEU_CALCUL).next_to(gb, UP, buff=0.35)
        self.play(FadeIn(gb, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est paysagiste")
        met = self.t("paysagiste", 30, BLEU_CALCUL).next_to(gb, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        a, b, c = P(-1.6, -1.9), P(4.4, -1.4), P(1.7, 1.9)
        herbe = Rectangle(width=8.0, height=6.2, fill_color="#166534", fill_opacity=0.5, stroke_width=0).move_to(P(1.4, -0.3))
        self.au_mot("Trois rosiers")
        rs = VGroup(*[rosier(1.1).move_to(x) for x in (a, b, c)])
        self.play(FadeIn(herbe), LaggedStart(*[GrowFromCenter(x) for x in rs], lag_ratio=0.3), run_time=0.8)
        self.au_mot("A, B et C")
        noms = VGroup(*[hors_audit(Text(n, font_size=36, color=WHITE, weight=BOLD)).next_to(x, d, buff=0.25)
                        for n, x, d in (("A", a, DL), ("B", b, DR), ("C", c, UL))])
        self.play(LaggedStart(*[FadeIn(x) for x in noms], lag_ratio=0.3), run_time=0.6)
        self.au_mot("une bordure ronde")
        l1 = self.t("une bordure ronde ?", 34, CERC_C).move_to(P(1.4, -0.1))
        self.play(FadeIn(l1, scale=1.2), run_time=0.4)
        self.au_mot("par les trois rosiers")
        self.play(*[Indicate(x, color=CERC_C, scale_factor=1.25) for x in rs], run_time=0.6)
        self.attendre_voix()

    # ── 02 : étapes 1 et 2 : deux médiatrices, O ────────────────────────────
    def ecran_mediatrices(self):
        self.ecran("02-mediatrices")
        a, b, c, o, r = self.fig()
        self.add(self.rosiers(a, b, c), triangle(a, b, c, sw=4))
        xl = -0.6
        self.au_mot("Étape 1")
        l1 = self.bloc(["Étape 1 : on trace", "deux médiatrices,", "celle de [AB] et celle de [BC]."], 32)
        self.col(l1, 2.45, xl)
        self.play(FadeIn(l1[0:2], shift=UP * 0.1), run_time=0.35)
        self.au_mot("celle de A B")
        m1 = med_par(o, a, b, 1.0, 1.3)
        self.play(FadeIn(l1[2], shift=UP * 0.1), Create(m1), run_time=0.6)
        self.au_mot("celle de B C")
        m2 = med_par(o, b, c, 1.0, 1.3, MED2_C)
        self.play(Create(m2), Indicate(l1[2], color=MED2_C, scale_factor=1.04), run_time=0.6)
        self.au_mot("Étape 2")
        l2 = self.t("Étape 2 : elles se coupent en O.", 32)
        self.col(l2, 0.95, xl)
        po = centre_o(o, np.array([0.97, -0.25, 0]), 36)  # pas DR : O est près de [AB]
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        self.au_mot("elles se coupent en O")
        self.play(FadeIn(po, scale=1.8), Flash(o, color=WHITE, line_length=0.25, num_lines=10), run_time=0.5)
        self.au_mot("C'est le centre du cercle")
        l3 = self.t("C'est le centre du cercle.", 38, JAUNE_TITRE)
        self.col(l3, -0.1, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.4)
        self.attendre_voix()

    # ── 03 : étapes 3 et 4 : le compas ──────────────────────────────────────
    def ecran_compas(self):
        self.ecran("03-compas")
        a, b, c, o, r = self.fig()
        self.add(self.rosiers(a, b, c), triangle(a, b, c, sw=4), med_par(o, a, b, 1.0, 1.3),
                 med_par(o, b, c, 1.0, 1.3, MED2_C), centre_o(o, np.array([0.97, -0.25, 0]), 36))
        xl = -0.6
        ang_a = np.arctan2(a[1] - o[1], a[0] - o[0])
        self.au_mot("Étape 3")
        l1 = self.bloc(["Étape 3 : on pique", "le compas en O,", "et on l'écarte jusqu'à", "un sommet, A."], 32)
        self.col(l1, 2.3, xl)
        cp = compas(r, 1.0, ang_a).shift(o)
        self.play(FadeIn(l1[0:2], shift=UP * 0.1), FadeIn(cp, shift=DOWN * 0.3), run_time=0.45)
        self.au_mot("et on l'écarte")
        self.play(FadeIn(l1[2:4], shift=UP * 0.1), run_time=0.35)
        self.au_mot("Ce rayon")
        oa = segment(o, a, RAY_C, 6)
        l2 = self.ligne([("Ce rayon, OA, mesure", WHITE), ("4 m.", RAY_C)], 32)
        self.col(l2, 0.7, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), Create(oa), run_time=0.4)
        self.au_mot("4 mètres")
        e4 = etiquette_seg("4 m", o, a, 28, RAY_C, cote=-1, buff=0.15)  # au-dessus de OA : la médiatrice de [BC] passe dessous
        self.play(FadeIn(l2[1], shift=UP * 0.1), FadeIn(e4), run_time=0.3)
        self.au_mot("Étape 4")
        l3 = self.t("Étape 4 : on trace le cercle.", 32, CERC_C)
        self.col(l3, -0.2, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), FadeOut(cp), run_time=0.3)
        tracer_au_compas(self, o, r, CERC_C, run_time=1.6, sw=7, h=1.0, depart=ang_a)
        self.au_mot("Il passe par A")
        l4 = self.t("Il passe par A, par B et par C.", 32, VERT_OK)
        self.col(l4, -1.05, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), Flash(a, color=VERT_OK, line_length=0.2, num_lines=10), run_time=0.4)
        self.au_mot("par B")
        self.play(Flash(b, color=VERT_OK, line_length=0.2, num_lines=10), run_time=0.35)
        self.au_mot("et par C")
        self.play(Flash(c, color=VERT_OK, line_length=0.2, num_lines=10), run_time=0.35)
        self.attendre_voix()

    # ── 04 : le nom ─────────────────────────────────────────────────────────
    def ecran_nom(self):
        self.ecran("04-nom")
        a, b, c, o, r = self.fig()
        cerc = bord(o, r, CERC_C, 7)
        self.add(self.rosiers(a, b, c), triangle(a, b, c, sw=4), cerc, centre_o(o, np.array([0.98, 0.2, 0]), 36))  # O à droite : entre OB et la médiatrice de [BC]
        xl = 0.3
        self.au_mot("Ce cercle s'appelle")
        l1 = self.t("Ce cercle s'appelle le", 32)
        l2 = self.t("cercle circonscrit", 46, CERC_C)
        l3 = self.t("au triangle ABC.", 32)
        self.col(l1, 2.6, xl)
        self.col(l2, 1.9, xl)
        self.col(l3, 1.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("cercle circonscrit")
        self.play(GrowFromCenter(l2), Indicate(cerc, color=CERC_C, scale_factor=1.04), run_time=0.5)
        self.au_mot("au triangle A B C")
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Son centre O")
        l4 = self.bloc(["Son centre O est le point", "commun des médiatrices."], 32, MED_C)
        self.col(l4, 0.15, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), Create(med_par(o, a, b, 0.6, 0.7)),
                  Create(med_par(o, b, c, 0.6, 0.7, MED2_C)), Create(med_par(o, a, c, 0.6, 0.7, MED3_C)), run_time=0.7)
        self.au_mot("Son rayon est O A")
        l5 = self.bloc(["Son rayon est OA,", "égal à OB et à OC."], 34, RAY_C)
        self.col(l5, -1.2, xl)
        self.play(FadeIn(l5[0], shift=UP * 0.1), Create(segment(o, a, RAY_C, 6)), run_time=0.4)
        self.au_mot("égal à O B")
        self.play(FadeIn(l5[1], shift=UP * 0.1), Create(segment(o, b, RAY_C, 6)), Create(segment(o, c, RAY_C, 6)),
                  run_time=0.45)
        self.play(*[Create(codage_seg(o, x, 1, RAY_C)) for x in (a, b, c)], run_time=0.3)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        o, r = P(-4.0, 0.85), 1.75
        a, b, c = sur_cercle(o, r, 198), sur_cercle(o, r, -18), sur_cercle(o, r, 102)
        tri = tri_nomme(a, b, c, DL, DR, UL, 30)
        meds = VGroup(med_par(o, a, b, 0.35, 0.45), med_par(o, b, c, 0.35, 0.45, MED2_C))
        po = centre_o(o, np.array([0.97, -0.25, 0]), 30)

        def h0(sc):
            sc.play(FadeIn(tri), Create(meds), FadeIn(po), run_time=0.5)

        def apres(sc):
            sc.play(Create(segment(o, a, RAY_C, 5)), run_time=0.3)
            tracer_au_compas(sc, o, r, CERC_C, run_time=1.0, sw=6, h=0.6, depart=np.radians(198))

        self.question_cercle("05-question", "05b-reponse",
                             ["Le centre O est trouvé.", "Jusqu'où écarte-t-on", "le compas ?"],
                             [self.choixn(["jusqu'au milieu", "d'un côté"]),
                              self.choixn(["jusqu'à un sommet", "du triangle"]),
                              self.choixn(["de la longueur", "d'un côté"])], 1,
                             ["Le cercle doit passer par les", "sommets : le rayon va du",
                              "centre O jusqu'à un sommet."],
                             -1.15, mot_q="Le centre O", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (le compas piqué au hasard rate C) ────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        o, r = P(-3.5, -0.9), 2.1
        a, b, c = sur_cercle(o, r, 212), sur_cercle(o, r, -32), sur_cercle(o, r, 97)
        xl = -0.7
        self.au_mot("Le centre n'est pas")
        tri = tri_nomme(a, b, c, DL, DR, RIGHT, 32)
        l1 = self.bloc(["Le centre n'est pas un", "point pris au hasard", "dans le triangle."], 32)
        self.col(l1, 1.6, xl)
        self.play(Create(tri[0]), FadeIn(tri[1:]), FadeIn(l1, shift=UP * 0.1), run_time=0.6)
        # un point P pris « à vue d'œil », près de A : le cercle de rayon PA passe par A, et rate B et C (bien loin)
        p_ = P(-4.3, -1.3)
        rp = np.linalg.norm(a - p_)
        self.au_mot("Si on pique le compas ailleurs")
        l2 = self.bloc(["Si on pique le compas", "ailleurs qu'en O,"], 32, FAUX_C)
        self.col(l2, 0.1, xl)
        # (relecture HD) le « ? » se place contre la CROIX (pas contre son centre) : il collait aux branches
        cr = croix(p_, FAUX_C)
        pp = VGroup(cr, hors_audit(Text("?", font_size=30, color=FAUX_C, weight=BOLD)).next_to(cr, UR, buff=0.1))
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(pp, scale=1.5), run_time=0.3)
        tracer_au_compas(self, p_, rp, FAUX_C, run_time=0.6, sw=6, h=0.9, depart=np.arctan2(a[1] - p_[1], a[0] - p_[0]))
        self.au_mot("le cercle rate")
        l3 = self.bloc(["le cercle rate", "au moins un sommet."], 34, FAUX_C)
        self.col(l3, -1.2, xl)
        rates = VGroup(*[Circle(radius=0.32, color=FAUX_C, stroke_width=6).move_to(x) for x in (b, c)])
        self.play(FadeIn(l3, shift=UP * 0.1), Create(rates), run_time=0.45)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        # (relecture HD 03/12) figure agrandie, triangle 225/-45/110 : avec 205/-25, chaque « 6 cm » touchait un côté
        # (25° entre rayon et côté) ; une seule étiquette, sous [OA] (0,28 de marge) ; la phrase écrit « 6 cm » pour OB
        o, r = P(-4.25, 0.95), 2.0
        a, b, c = sur_cercle(o, r, 225), sur_cercle(o, r, -45), sur_cercle(o, r, 110)
        fig = VGroup(bord(o, r, CERC_C, 5), tri_nomme(a, b, c, DL, DR, UL, 26), centre_o(o, UP, 26))
        oa = segment(o, a, RAY_C, 5)

        def h0(sc):
            sc.play(FadeIn(fig), run_time=0.4)

        def h1(sc):
            sc.play(Create(oa), FadeIn(etiquette_cote("6 cm", o, a, 24, RAY_C, cote=1, ecart=0.08, pos=0.4)),
                    run_time=0.35)

        def apres(sc):
            sc.play(Create(segment(o, b, RAY_C, 5)), run_time=0.45)

        self.question_cercle("07-question", "07b-reponse",
                             ["Le rayon du cercle", "circonscrit au triangle", "ABC mesure 6 cm.", "Combien mesure OB ?"],
                             [self.choix("3 cm"), self.choix("12 cm"), self.choix("6 cm")], 2,
                             ["B est sur le cercle :", "OB est un rayon, 6 cm."],
                             -1.3, mot_q="Le rayon", hooks={0: h0, 2: h1}, autres_r=apres)

    # ── 08 : le défi (l'allée) ──────────────────────────────────────────────
    def fig_defi(self):
        o, r = P(-3.5, -0.65), 2.15
        a, b, c = sur_cercle(o, r, 220), sur_cercle(o, r, -40), sur_cercle(o, r, 95)
        herbe = Circle(radius=r, fill_color="#166534", fill_opacity=0.5, stroke_width=0).move_to(o)
        g = VGroup(herbe, bord(o, r, CERC_C, 9), *[rosier(0.55).move_to(x) for x in (a, b, c)], centre_o(o, DOWN, 30))
        p1, p2 = sur_cercle(o, r, 160), sur_cercle(o, r, -20)
        allee = Line(p1, p2, stroke_color="#d6a76c", stroke_width=22)
        return o, r, a, p1, p2, g, allee

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        o, r, a, p1, p2, g, allee = self.fig_defi()
        xl = -0.7
        self.play(FadeIn(g), run_time=0.4)
        self.au_mot("Le rayon de la bordure")
        l0 = self.t("Le rayon de la bordure", 32)
        l1 = self.ligne([("mesure", WHITE), ("4 m.", RAY_C)], 32)
        self.col(l0, 2.3, xl)
        self.col(l1, 1.75, xl)
        hb = sur_cercle(o, r, 90 + 25)
        self.play(FadeIn(l0, shift=UP * 0.1), FadeIn(l1[0], shift=UP * 0.1), Create(segment(o, hb, RAY_C, 6)),
                  run_time=0.4)
        self.au_mot("4 mètres")
        self.play(FadeIn(l1[1], shift=UP * 0.1), FadeIn(etiquette_seg("4 m", o, hb, 26, RAY_C, cote=-1, buff=0.12)),
                  run_time=0.3)
        self.au_mot("Gabin trace une allée")
        l2 = self.bloc(["Gabin trace une allée droite", "d'un bord à l'autre,", "en passant par le centre O."], 32)
        self.col(l2, 0.5, xl)
        self.play(FadeIn(l2[0], shift=UP * 0.1), run_time=0.3)
        self.au_mot("d'un bord à l'autre")
        self.play(FadeIn(l2[1], shift=UP * 0.1), run_time=0.3)
        self.au_mot("en passant")
        self.play(FadeIn(l2[2], shift=UP * 0.1), Create(allee), run_time=0.6)
        self.bring_to_front(g[-1])
        self.au_mot("Combien mesure l'allée")
        q = self.t("Combien mesure l'allée ?", 36, JAUNE_TITRE)
        self.col(q, -0.75, xl)
        qm = hors_audit(Text("?", font_size=44, color=JAUNE_TITRE, weight=BOLD)).move_to(
            (p1 + o) / 2 + _n(p1, p2) * 0.42)
        self.play(FadeIn(q, shift=UP * 0.1), FadeIn(qm, scale=1.5), run_time=0.4)
        self.pause_defi(y=-1.45)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        o, r, a, p1, p2, g, allee = self.fig_defi()
        self.add(g, allee)
        self.bring_to_front(g[-1])
        xl = -0.7
        self.au_mot("L'allée passe par le centre")
        l1 = self.t("L'allée passe par le centre :", 34)
        self.col(l1, 2.1, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), Indicate(g[-1], scale_factor=1.4), run_time=0.4)
        self.au_mot("c'est un diamètre")
        l2 = self.t("c'est un diamètre.", 40, DIAM_C)
        self.col(l2, 1.2, xl)
        d = Line(p1, p2, stroke_color=DIAM_C, stroke_width=8)
        self.play(FadeIn(l2, shift=UP * 0.1), Create(d), run_time=0.45)
        # (relecture HD) O repasse devant le diamètre (il était caché dessous) ; les « 4 m » à côté de l'allée
        self.bring_to_front(g[-1])
        self.play(FadeIn(etiquette_cote("4 m", p1, o, 26, RAY_C, cote=1, ecart=0.2)),
                  FadeIn(etiquette_cote("4 m", o, p2, 26, RAY_C, cote=1, ecart=0.2)), run_time=0.3)
        self.au_mot("2 fois 4")
        l3 = self.ligne([("2 × 4", BLEU_D), ("= 8 m", VERT_OK)], 52, buff=0.35)
        self.col(l3, -0.1, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("8 mètres")
        self.play(FadeIn(l3[1], shift=UP * 0.1), run_time=0.3)
        self.insister(l3[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        o, r = P(0, -0.1), 1.45
        a, b, c = sur_cercle(o, r, 198), sur_cercle(o, r, -18), sur_cercle(o, r, 102)
        fig = VGroup(triangle(a, b, c), VGroup(med_par(o, a, b, 0.3, 0.4), med_par(o, b, c, 0.3, 0.4, MED2_C)),
                     Dot(o, radius=0.09), segment(o, a, RAY_C, 5), bord(o, r, CERC_C, 6))
        lignes = self.finale_gauche(fig, textes=[
            ("Deux médiatrices : leur point", "commun O est le centre."),
            ("On écarte le compas de O", "jusqu'à un sommet, et on trace."),
            ("Le cercle circonscrit passe", "par les trois sommets.")],
            fs=30, xl=-2.3)
        self.add(fig[0])
        self.au_mot("Deux médiatrices")
        self.montrer_ligne(lignes[0], Create(fig[1]), FadeIn(fig[2], scale=2))
        self.au_mot("On écarte le compas")
        self.montrer_ligne(lignes[1], Create(fig[3]))
        self.au_mot("Le cercle circonscrit passe")
        self.montrer_ligne(lignes[2], Create(fig[4]))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_mediatrices()
        self.ecran_compas()
        self.ecran_nom()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
