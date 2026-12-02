# angle_parts_egales.py
# EleveAI — Maths 6e — « Comment obtenir une lumière blanche ? » (02/12/2026), AVEC VOIX. Paysage 16:9,
# CEINTURE VERTE. Short jumeau : 6e-angle-parts-egales-short (dessin animé Ti Margo).
# Le disque de Newton du simulateur /simulateur-lumiere-blanche : l'arc-en-ciel et le prisme séparent les
# couleurs ; le disque qui tourne les rassemble, SI chaque couleur est là, avec la même part (360 ÷ 6 = 60°).
# Intention de Frédéric (mémoire lumiere-blanche-melange) : le mélange donne la lumière blanche, dit
# IMPLICITEMENT ; aucune fête, aucune culture nommée, aucun discours.
# Décor : Nadia, animatrice d'un atelier de sciences, et six enfants. Q1 B (la lumière du soleil), Q2 C (teinte).
# Socle : bissectrice_6e_commun.py (série « 6e fin », lot 2).
# Voix : manim/voix/6e-angle-parts-egales.json (validée le 02/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py angle:parts-egales
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/angle_parts_egales.py AnglePartsEgales6e
# python -m manim render -qh --disable_caching manim/scripts/6e/angle_parts_egales.py AnglePartsEgales6e -o eleveai-maths-6e-angle-parts-egales --media_dir manim/scripts/6e/media-angles-08
# Sortie : manim/sorties/6e/maths/angles/08-parts-egales/eleveai-maths-6e-angle-parts-egales.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from bissectrice_6e_commun import *  # noqa: E402,F403

COULEURS = (("rouge", "#ef4444"), ("orange", "#f97316"), ("jaune", "#facc15"),
            ("vert", "#22c55e"), ("bleu", "#3b82f6"), ("violet", "#8b5cf6"))
HEX = [c for _, c in COULEURS]
BLANC_L = "#f8fafc"
VIDE_C = "#334155"


def roue_newton(c, r, parts, depart=90):
    """Le disque de Newton : parts = [(couleur, degrés), …] à partir de « depart », sens horaire."""
    g = VGroup()
    a = depart
    for coul, deg in parts:
        g.add(AnnularSector(inner_radius=0, outer_radius=r, angle=-deg * DEGREES, start_angle=a * DEGREES,
                            fill_color=coul, fill_opacity=1, stroke_color="#0f172a", stroke_width=2 if deg < 360 else 0,
                            arc_center=c))
        a -= deg
    g.add(Circle(radius=r, color=WHITE, stroke_width=4).move_to(c))
    g.centre = c
    g.rayon = r
    return g


def six(c, r, depart=90):
    return roue_newton(c, r, [(h, 60) for h in HEX], depart)


def tourner(scene, roue, teinte, run_time=1.8, tours=4, halo=False):
    """Le disque tourne très vite : les parts se fondent dans la teinte vue par nos yeux."""
    c, r = roue.centre, roue.rayon
    voile = Circle(radius=r, fill_color=teinte, fill_opacity=0, stroke_width=0).move_to(c)
    scene.add(voile)
    anims = [Rotate(roue, -tours * TAU, about_point=c, rate_func=rate_functions.ease_in_sine),
             voile.animate(rate_func=rate_functions.ease_in_quad).set_fill(opacity=1)]
    scene.play(*anims, run_time=run_time)
    if halo:
        h = VGroup(*[Circle(radius=r * k, fill_color=BLANC_L, fill_opacity=0.10, stroke_width=0).move_to(c)
                     for k in (1.12, 1.25, 1.4)])
        scene.play(FadeIn(h, scale=0.9), run_time=0.4)
        voile.halo = h
    return voile


def ile(y=-2.6):
    """La mer et l'île (une montagne verte), en bas de l'écran."""
    mer_ = RoundedRectangle(width=11.4, height=0.85, corner_radius=0.3, fill_color="#0e7490", fill_opacity=1,
                            stroke_width=0).move_to(P(-0.8, y - 0.38))
    mont = Polygon(P(-6.2, y), P(-4.4, y + 1.5), P(-3.5, y + 2.1), P(-2.4, y + 1.3), P(-0.6, y), fill_color="#15803d",
                   fill_opacity=1, stroke_width=0)
    return VGroup(mer_, mont)


def soleil(c, r=0.55):
    g = VGroup(Circle(radius=r, fill_color="#fde047", fill_opacity=1, stroke_width=0).move_to(c))
    for k in range(8):
        a = k * TAU / 8
        d = np.array([np.cos(a), np.sin(a), 0])
        g.add(Line(c + d * r * 1.25, c + d * r * 1.7, color="#fde047", stroke_width=5))
    return g


def arc_en_ciel(c, r0=3.0, pas=0.16, sw=12, angle=PI):
    return VGroup(*[Arc(radius=r0 - k * pas, start_angle=0, angle=angle, color=h, stroke_width=sw, arc_center=c)
                    for k, h in enumerate(HEX)])


def prisme(c, s=1.0):
    return Triangle(fill_color="#bae6fd", fill_opacity=0.35, stroke_color="#e0f2fe", stroke_width=5).scale(
        1.25 * s).move_to(c)


def rayons(depart, x_fin, y_haut, y_bas, sw=7):
    return VGroup(*[Line(depart, P(x_fin, y_haut + (y_bas - y_haut) * k / 5), color=h, stroke_width=sw)
                    for k, h in enumerate(HEX)])


def nadia(s=1.0):
    """Nadia, animatrice d'un atelier de sciences : blouse blanche, cheveux longs."""
    p = personne(peau="#c68642", tenue="#e2e8f0", cheveux="#111827", longs=True, s=s)
    return p


def enfant(couleur, peau, s=0.42, longs=False):
    return personne(peau=peau, tenue=couleur, cheveux="#1f2937", longs=longs, s=s)


PEAUX6 = ("#f1c27d", "#8d5524", "#e0ac69", "#c68642", "#ffdbac", "#a0522d")


def six_enfants(x0=-6.0, y=-2.0, pas=0.95):
    return VGroup(*[enfant(h, PEAUX6[k], longs=k % 2 == 1).move_to(P(x0 + k * pas, y)) for k, h in enumerate(HEX)])


class AnglePartsEgales6e(PaysageBissectrice6e):
    nom_voix = "6e-angle-parts-egales"
    fichier_marques = "angle_parts_egales_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Comment obtenir une lumière blanche ?", self.identite, self.ceinture,
                                       y_ech=-2.45)
        self.au_mot("Comment obtenir")
        c = P(3.6, 0.1)
        rn = six(c, 1.5)
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), FadeIn(rn, scale=0.8), run_time=0.7)
        self.au_mot("lumière blanche")
        tourner(self, rn, BLANC_L, run_time=1.4, halo=True)
        self.attendre_voix(marge=0.6)

    # ── 01 : l'arc-en-ciel sur l'île ────────────────────────────────────────
    def ecran_arc(self):
        self.ecran("01-arc")
        fond = ile()
        so = soleil(P(-5.6, 2.6))
        pluie = VGroup(*[Line(P(x, y), P(x - 0.12, y - 0.4), color="#7dd3fc", stroke_width=4)
                         for x, y in ((-1.0, 2.4), (0.2, 1.9), (1.4, 2.6), (2.6, 2.0), (3.8, 2.5), (0.8, 1.2),
                                      (2.0, 1.4), (3.2, 1.0), (4.4, 1.6), (-0.4, 1.5))])
        self.au_mot("Après la pluie")
        self.play(FadeIn(fond), FadeIn(pluie, shift=DOWN * 0.3), run_time=0.5)
        self.au_mot("le soleil revient")
        self.play(FadeOut(pluie, shift=DOWN * 0.4), FadeIn(so, scale=0.6), run_time=0.6)
        self.au_mot("un arc-en-ciel apparaît")
        arc = arc_en_ciel(P(1.4, -2.6), 3.5, 0.17, 13)
        self.play(LaggedStart(*[Create(a) for a in arc], lag_ratio=0.15), run_time=1.0)
        mots = VGroup(*[self.t(mot, 34, h) for mot, h in COULEURS]).arrange(RIGHT, buff=0.4).move_to(P(1.0, 3.2))
        for k, (mot, h) in enumerate(COULEURS):
            m = mots[k]
            self.au_mot(mot)
            self.play(FadeIn(m, shift=DOWN * 0.15), Indicate(arc[k], color=h, scale_factor=1.03), run_time=0.3)
        self.attendre_voix()

    # ── 02 : Nadia et le prisme ─────────────────────────────────────────────
    def ecran_prisme(self):
        self.ecran("02-prisme")
        nd = nadia(1.2).move_to(P(-5.0, -0.4))
        self.au_mot("Voici Nadia")
        nom = self.t("Nadia", 40, BLEU_CALCUL).next_to(nd, UP, buff=0.35)
        self.play(FadeIn(nd, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("atelier de sciences")
        met = self.bloc(["atelier", "de sciences"], 28, BLEU_CALCUL).next_to(nd, DOWN, buff=0.15)
        enf = VGroup(*[enfant(h, PEAUX6[k], s=0.3, longs=k % 2 == 0) for k, h in enumerate(HEX)]).arrange(
            RIGHT, buff=0.12).move_to(P(-2.2, -2.75))
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.3)
        self.au_mot("avec des enfants")
        self.play(LaggedStart(*[FadeIn(e, shift=UP * 0.2) for e in enf], lag_ratio=0.12), run_time=0.6)
        so = soleil(P(-2.6, 2.7), 0.45)
        pr = prisme(P(1.0, 0.6), 1.2)
        self.au_mot("un prisme de verre")
        self.play(FadeIn(so, scale=0.6), DrawBorderThenFill(pr), run_time=0.6)
        entree = pr.get_vertices()[1] * 0.5 + pr.get_vertices()[0] * 0.5
        sortie = pr.get_vertices()[2] * 0.5 + pr.get_vertices()[0] * 0.5
        self.au_mot("La lumière blanche entre")
        faisceau_ = Line(P(-2.1, 2.2), entree, color=WHITE, stroke_width=9)
        lb = self.bloc(["lumière", "blanche"], 30).move_to(P(-0.9, 2.6))
        self.play(Create(faisceau_), FadeIn(lb), run_time=0.6)
        self.au_mot("ressort en couleurs")
        dedans = Line(entree, sortie, color=WHITE, stroke_width=6)
        ry = rayons(sortie, 5.0, 1.3, -1.6)
        self.play(Create(dedans), run_time=0.25)
        self.play(LaggedStart(*[Create(x) for x in ry], lag_ratio=0.1), run_time=0.8)
        lc = self.t("couleurs", 32, JAUNE_TITRE).move_to(P(4.2, 1.9))
        self.play(FadeIn(lc, shift=LEFT * 0.1), run_time=0.3)
        self.au_mot("comme l'arc-en-ciel")
        self.play(Indicate(ry, scale_factor=1.04), run_time=0.6)
        self.attendre_voix()

    # ── 03 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c = P(-3.4, 0.3)
        arc = arc_en_ciel(c, 2.0, 0.13, 10)
        so = soleil(P(-5.7, 2.6), 0.35)

        def h0(sc):
            sc.play(FadeIn(so, scale=0.6), LaggedStart(*[Create(a) for a in arc], lag_ratio=0.12), run_time=0.7)

        def apres(sc):
            pr = prisme(P(-3.4, 0.85), 0.42)
            sc.play(FadeIn(pr), run_time=0.3)

        self.question_cercle("03-question", "03b-reponse",
                             ["D'où viennent les couleurs", "de l'arc-en-ciel ?"],
                             [self.choix2("La pluie", "les fabrique."), self.choix2("Elles sont déjà dans",
                                                                                  "la lumière du soleil."),
                              self.choix("Le ciel les peint.")], 1,
                             ["La lumière blanche du soleil", "contient toutes les couleurs.",
                              "Les gouttes de pluie, comme", "le prisme, les séparent."],
                             -0.5, mot_q="D'où viennent", hooks={0: h0}, autres_r=apres)

    # ── 04 : le disque des six enfants ──────────────────────────────────────
    def ecran_disque(self):
        self.ecran("04-disque")
        self.au_mot("Et dans l'autre sens")
        tit = self.t("Et dans l'autre sens ?", 46, JAUNE_TITRE)
        gauche(tit, -6.2, 3.05)
        self.play(Write(tit), run_time=0.4)
        c, r = P(3.0, 0.2), 2.0
        rn = six(c, r)
        vide = Circle(radius=r, fill_color=VIDE_C, fill_opacity=1, stroke_color=WHITE, stroke_width=4).move_to(c)
        self.au_mot("Nadia donne un disque")
        self.play(FadeIn(vide, scale=0.8), run_time=0.4)
        enf = six_enfants(-5.8, -1.7, 0.9)
        self.au_mot("à six enfants")
        self.play(LaggedStart(*[FadeIn(e, shift=UP * 0.2) for e in enf], lag_ratio=0.1), run_time=0.6)
        self.au_mot("Chacun choisit une couleur")
        self.play(LaggedStart(*[Indicate(e, scale_factor=1.12) for e in enf], lag_ratio=0.1), run_time=0.7)
        self.au_mot("peint sa part")
        self.play(LaggedStart(*[FadeIn(rn[k]) for k in range(6)], lag_ratio=0.2), FadeIn(rn[6]), run_time=1.2)
        self.remove(vide)
        self.au_mot("Six couleurs")
        l1 = self.t("Six couleurs,", 42).move_to(P(-4.2, 1.4))
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("six parts égales")
        l2 = self.t("six parts égales.", 42, VERT_OK).next_to(l1, DOWN, buff=0.3).align_to(l1, LEFT)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(rn, scale_factor=1.04), run_time=0.45)
        self.attendre_voix()

    # ── 05 : une seule couleur, deux couleurs ───────────────────────────────
    def ecran_une_seule(self):
        self.ecran("05-une-seule")
        c1, c2, r = P(-3.4, 0.4), P(2.4, 0.4), 1.6
        rouge = roue_newton(c1, r, [(HEX[0], 360)])
        deux = roue_newton(c2, r, [(HEX[0], 180), (HEX[3], 180)])
        self.au_mot("D'abord")
        self.play(FadeIn(rouge, scale=0.8), run_time=0.4)
        self.au_mot("un disque tout rouge")
        self.play(Indicate(rouge, color=HEX[0], scale_factor=1.06), run_time=0.4)
        self.au_mot("il reste rouge")
        tourner(self, rouge, HEX[0], run_time=1.0)
        e1 = self.t("rouge", 38, HEX[0]).next_to(rouge, DOWN, buff=0.4)
        self.play(FadeIn(e1), run_time=0.3)
        self.au_mot("Avec deux couleurs")
        self.play(FadeIn(deux, scale=0.8), run_time=0.4)
        self.au_mot("il ne devient pas blanc")
        tourner(self, deux, "#b5a642", run_time=1.0)
        e2 = self.t("pas blanc", 38, ROUGE_ERREUR).next_to(deux, DOWN, buff=0.4)
        self.play(FadeIn(e2, scale=1.2), run_time=0.3)
        self.attendre_voix()

    # ── 06 : les six couleurs en équilibre ──────────────────────────────────
    def ecran_toutes(self):
        self.ecran("06-toutes")
        c, r = P(-3.0, 0.2), 2.1
        rn = six(c, r)
        self.au_mot("Maintenant")
        self.play(FadeIn(rn, scale=0.8), run_time=0.45)
        self.au_mot("les six couleurs")
        self.play(Indicate(rn, scale_factor=1.05), run_time=0.4)
        xl = 0.9
        self.au_mot("chacune avec la même place")
        l1 = self.bloc(["Chaque couleur :", "la même place."], 38)
        self.col(l1, 2.2, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.4)
        self.au_mot("en équilibre")
        l2 = self.t("Équilibre", 50, VERT_OK)
        self.col(l2, 0.6, xl)
        self.play(GrowFromCenter(l2), run_time=0.4)
        self.au_mot("Le disque tourne très vite")
        v = tourner(self, rn, BLANC_L, run_time=2.2, tours=6, halo=True)
        self.au_mot("il paraît blanc")
        l3 = self.t("Blanc !", 56, WHITE)
        self.col(l3, -0.9, xl)
        self.play(GrowFromCenter(l3), Indicate(v, color=WHITE, scale_factor=1.05), run_time=0.5)
        self.attendre_voix()

    # ── 06b : il manque une couleur ─────────────────────────────────────────
    def ecran_manque(self):
        self.ecran("06b-manque")
        enf = six_enfants(-6.0, -2.2, 0.85)
        c, r = P(3.0, 0.4), 1.9
        parts = [(h if k != 3 else VIDE_C, 60) for k, h in enumerate(HEX)]
        rn = roue_newton(c, r, parts)
        self.au_mot("Le lendemain")
        self.play(FadeIn(enf), run_time=0.4)
        self.au_mot("un enfant est absent")
        self.play(FadeOut(enf[3], shift=UP * 0.3), run_time=0.5)
        self.au_mot("il manque le vert")
        l1 = self.ligne([("Il manque", WHITE), ("le vert.", HEX[3])], 40)
        l1.move_to(P(-3.6, 1.6))
        self.play(FadeIn(rn, scale=0.8), FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.play(Indicate(rn[3], color=HEX[3], scale_factor=1.08), run_time=0.4)
        self.au_mot("Le disque tourne")
        tourner(self, rn, "#d8a7cf", run_time=1.4)
        self.au_mot("il n'est pas blanc")
        l2 = self.t("Pas blanc.", 42, ROUGE_ERREUR).next_to(l1, DOWN, buff=0.35).align_to(l1, LEFT)
        self.play(FadeIn(l2, scale=1.2), run_time=0.3)
        self.au_mot("chaque couleur est nécessaire")
        l3 = self.bloc(["Chaque couleur", "est nécessaire."], 40, VERT_OK).next_to(l2, DOWN, buff=0.35).align_to(
            l1, LEFT)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.45)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse C) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        c, r = P(-3.7, 1.15), 1.2
        egal = six(c, r)
        grand = roue_newton(c, r, [(HEX[4], 180)] + [(h, 36) for k, h in enumerate(HEX) if k != 4])
        moitie = self.t("la moitié", 30, HEX[4]).move_to(c + UP * (r + 0.4))

        def h0(sc):
            sc.play(FadeIn(egal, scale=0.8), run_time=0.3)

        def h1(sc):
            sc.play(ReplacementTransform(egal, grand), FadeIn(moitie), run_time=0.5)

        def apres(sc):
            tourner(sc, grand, "#a9c8f5", run_time=1.2)

        self.question_cercle("07-question", "07b-reponse",
                             ["Un enfant agrandit sa part :", "sa couleur prend la moitié", "du disque.",
                              "Le disque tourne."],
                             [self.choix("Il devient noir."), self.choix("Il reste blanc."),
                              self.choix2("Il prend la couleur", "de cette part.")], 2,
                             ["Le disque se teinte de cette", "couleur : l'équilibre est rompu.",
                              "Pour obtenir le blanc,", "chaque couleur compte autant."],
                             -0.5, mot_q="Un enfant", hooks={0: h0, 1: h1}, autres_r=apres)

    # ── 08 : 360 ÷ 6 = 60° ──────────────────────────────────────────────────
    def ecran_parts(self):
        self.ecran("08-parts")
        c, r = P(-3.3, -0.1), 2.0
        rn = six(c, r)
        self.au_mot("Six parts égales")
        self.play(FadeIn(rn, scale=0.8), run_time=0.45)
        xl = 0.9
        l1 = self.t("Six parts égales", 40)
        self.col(l1, 2.3, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.3)
        self.au_mot("Un tour complet")
        fin = (90 - 340) * DEGREES
        bout = c + (r + 0.35) * np.array([np.cos(fin), np.sin(fin), 0])
        pointe = Triangle(fill_color=JAUNE_TITRE, fill_opacity=1, stroke_width=0).scale(0.16).move_to(bout)
        pointe.rotate(fin - PI / 2 + PI)
        tour = VGroup(Arc(radius=r + 0.35, start_angle=90 * DEGREES, angle=-340 * DEGREES, color=JAUNE_TITRE,
                          stroke_width=6, arc_center=c), pointe)
        self.play(Create(tour), run_time=0.7)
        self.au_mot("c'est 360 degrés")
        l2 = self.ligne([("Un tour complet :", WHITE), ("360°", JAUNE_TITRE)], 40)
        self.col(l2, 1.2, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.15)
        self.au_mot("360 divisé par 6")
        l3 = self.ligne([("360 ÷ 6", BLEU_D), ("= 60°", VERT_OK)], 50, buff=0.35)
        self.col(l3, -0.1, xl)
        self.play(FadeIn(l3[0], scale=1.2), run_time=0.3)
        self.au_mot("60 degrés pour chaque couleur")
        etiqs = VGroup()
        for k in range(6):
            a = (90 - 30 - 60 * k) * DEGREES
            e = self.t("60°", 28, WHITE).move_to(c + 0.62 * r * np.array([np.cos(a), np.sin(a), 0]))
            e.add_background_rectangle(color="#0f172a", opacity=0.55, buff=0.05)
            etiqs.add(e)
        l4 = self.t("pour chaque couleur", 36, VERT_OK)
        self.col(l4, -1.25, xl)
        self.play(FadeIn(l3[1], shift=UP * 0.1), LaggedStart(*[FadeIn(e, scale=1.3) for e in etiqs], lag_ratio=0.1),
                  FadeIn(l4), run_time=0.8)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        o = ORIGIN
        fig = six(o, 1.4)
        lignes = self.finale_gauche(fig, textes=[
            ("La lumière blanche est faite", "de toutes les couleurs."),
            ("Le prisme et les gouttes de pluie", "les séparent."),
            ("Le disque qui tourne", "les rassemble."),
            ("Le blanc naît de l'équilibre :", "toutes, chacune la même part.")],
            fs=28, xl=-2.4)
        self.add(fig)
        self.au_mot("La lumière blanche est faite")
        self.montrer_ligne(lignes[0], Indicate(fig, scale_factor=1.05))
        self.au_mot("Le prisme")
        self.montrer_ligne(lignes[1])
        self.au_mot("Le disque qui tourne")
        self.montrer_ligne(lignes[2], Rotate(fig, -TAU, about_point=fig.get_center()))
        self.au_mot("Le blanc naît")
        self.montrer_ligne(lignes[3], Indicate(fig, color=WHITE, scale_factor=1.05))
        self.attendre_voix(marge=1.0)

    # ── 09b : l'accroche, au calme ──────────────────────────────────────────
    def ecran_accroche(self):
        self.ecran("09b-accroche")
        c = P(0, -1.4)
        arc = arc_en_ciel(P(0, -3.3), 3.0, 0.17, 13)
        lignes = self.bloc(["À La Réunion,", "toutes les couleurs se mélangent :",
                            "ensemble, elles font la lumière blanche."], 40)
        lignes.move_to(P(0, 2.2))
        self.au_mot("À La Réunion")
        self.play(FadeIn(lignes[0], shift=UP * 0.1), LaggedStart(*[Create(a) for a in arc], lag_ratio=0.1),
                  run_time=0.8)
        self.au_mot("toutes les couleurs se mélangent")
        self.play(FadeIn(lignes[1], shift=UP * 0.1), run_time=0.4)
        self.au_mot("ensemble")
        rn = six(c + DOWN * 0.6, 0.85)
        self.play(FadeIn(lignes[2], shift=UP * 0.1), FadeIn(rn, scale=0.8), run_time=0.45)
        self.au_mot("la lumière blanche")
        tourner(self, rn, BLANC_L, run_time=1.2, halo=True)
        self.attendre_voix(marge=1.2)

    def construct(self):
        self.page_de_garde()
        self.ecran_arc()
        self.ecran_prisme()
        self.ecran_question1()
        self.ecran_disque()
        self.ecran_une_seule()
        self.ecran_toutes()
        self.ecran_manque()
        self.ecran_question2()
        self.ecran_parts()
        self.ecran_finale()
        self.ecran_accroche()
        self.ecran_fin_2611("10-abonne")
