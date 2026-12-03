# symetrie_reconnaitre.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, SYMÉTRIE S1 : RECONNAÎTRE UNE SYMÉTRIE AXIALE (micro sym_reconnaitre),
# AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-symetrie-reconnaitre-short (les chaussures).
# Décor et métier : Iris, GRAPHISTE (le logo papillon plié le long de son axe).
# Q1 B (elles se superposent au pliage), Q2 A (un sommet décalé : non).
# Voix : manim/voix/6e-symetrie-reconnaitre.json (validée le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py symetrie:reconnaitre
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/symetrie_reconnaitre.py SymetrieReconnaitre6e
# HD (par la file) : bash <notes>/symetrie-paysage-hd.sh reconnaitre SymetrieReconnaitre6e 01
# Sortie : manim/sorties/6e/maths/symetrie/01-reconnaitre/eleveai-maths-6e-symetrie-reconnaitre.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from symetrie_6e_commun import *  # noqa: E402,F403
import symetrie_6e_commun as _socle  # noqa: E402


def _base_sans_ligature(t):
    """(HD du 03/12) Ligne de base pour `regulariser_lignes` du socle, qui saute une ligne dont le nombre de glyphes
    diffère du nombre de lettres : une ligature (« fi » de « figure(s) », « ffi » de « suffit ») la fait retomber sur
    le BAS de la boîte, jambage compris, et l'interligne devient irrégulier. Ici on lit la première lettre sans jambage
    AVANT tout « f » (avant une ligature, glyphes et lettres se correspondent)."""
    parts = [t] if isinstance(t, Text) else [m for m in t.submobjects if isinstance(m, Text)]
    for p in parts:
        lettres = [c for c in getattr(p, "text", "") if not c.isspace()]
        for m, c in zip(p.submobjects, lettres):
            if c == "f":
                break
            if c not in "gjpqyçQ,;()[]/|'’":
                return m.get_bottom()[1]
    return t.get_bottom()[1]


_socle._base_ligne = _base_sans_ligature   # (dans CET épisode seulement : le socle n'est pas modifié)


def papillon(c, s=1.0, droite_haut=0.0, gauche_c=FIG_C, droite_c=IMG_C):
    """Le logo papillon : aile gauche (bleue), aile droite = son image (orange), montée de droite_haut si ≠ 0."""
    c = np.array(c, dtype=float)
    g = aile(c, s, gauche_c, -1)
    d = image_mob(g, c, 90).set_fill(droite_c).set_stroke(WHITE)
    for k in (2, 3):
        d[k].set_fill("#fde047")
    d.shift(UP * droite_haut)
    return g, d


class SymetrieReconnaitre6e(PaysageSymetrie6e):
    nom_voix = "6e-symetrie-reconnaitre"
    fichier_marques = "symetrie_reconnaitre_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Reconnaître une symétrie axiale", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Reconnaître")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        c = P(3.6, 0.35)
        g, d = papillon(c, 0.85)
        ax = pli_v(c[0], c[1] - 1.6, c[1] + 1.7)
        q = self.bloc(["Deux figures", "qui se superposent", "par pliage."], 38)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        q[2].set_color(AXE_C)
        self.au_mot("Deux figures")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(g), FadeIn(d), run_time=0.45)
        self.au_mot("qui se superposent")
        self.play(FadeIn(q[1], shift=UP * 0.2), run_time=0.3)
        self.au_mot("par pliage")
        self.play(FadeIn(q[2], shift=UP * 0.2), Create(ax), run_time=0.4)
        plier_axe(self, g, c, 90, run_time=0.8)
        plier_axe(self, g, c, 90, run_time=0.6)
        self.attendre_voix(marge=0.6)

    # ── 01 : Iris, graphiste ────────────────────────────────────────────────
    def ecran_situation(self):
        self.ecran("01-situation")
        ir = iris(1.3).move_to(P(-5.2, -0.4))
        self.au_mot("Voici Iris")
        nom = self.t("Iris", 40, BLEU_CALCUL).next_to(ir, UP, buff=0.35)
        self.play(FadeIn(ir, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Elle est graphiste")
        met = self.t("graphiste", 30, BLEU_CALCUL).next_to(ir, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        c = P(1.4, -0.1)
        ecran_ = RoundedRectangle(width=7.4, height=5.6, corner_radius=0.25, fill_color="#0f172a", fill_opacity=1,
                                  stroke_color=GRAY_B, stroke_width=4).move_to(c + UP * 0.25)
        g, d = papillon(c, 1.25)
        corps = corps_papillon(c, 1.0)
        ax = axe_v(c[0], c[1] - 2.35, c[1] + 2.55, nom="")
        self.au_mot("Elle dessine un logo")
        self.play(FadeIn(ecran_), run_time=0.4)
        self.play(Create(ax), run_time=0.45)
        self.au_mot("une aile à gauche")
        self.play(FadeIn(g, shift=RIGHT * 0.3), run_time=0.45)
        self.au_mot("une aile à droite")
        self.play(FadeIn(d, shift=LEFT * 0.3), run_time=0.45)
        self.play(FadeIn(corps), run_time=0.3)
        self.attendre_voix()

    # ── 02 : le pliage ──────────────────────────────────────────────────────
    def ecran_pliage(self):
        self.ecran("02-pliage")
        c = P(-2.6, -0.2)
        fe_g = feuille(c + LEFT * 1.6, 3.2, 5.4)
        fe_d = feuille(c + RIGHT * 1.6, 3.2, 5.4)
        g, d = papillon(c, 1.25)
        gauche_ = VGroup(fe_g, g)
        self.add(fe_d, d, gauche_)
        xl = 1.9
        self.au_mot("On plie la feuille")
        l1 = self.bloc(["On plie la feuille", "le long de la droite :"], 36)
        self.col(l1, 2.6, xl)
        pli = pli_v(c[0], c[1] - 2.7, c[1] + 2.7)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(pli), run_time=0.5)
        plier_axe(self, gauche_, c, 90, run_time=0.8)
        self.au_mot("les deux ailes se superposent")
        l2 = self.bloc(["les deux ailes", "se superposent", "exactement."], 36, VERT_OK)
        self.col(l2, 0.95, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), Indicate(d, color=VERT_OK, scale_factor=1.04), run_time=0.6)
        self.au_mot("Elles sont symétriques")
        l3 = self.bloc(["Elles sont symétriques", "par rapport", "à cette droite."], 36, JAUNE_TITRE)
        self.col(l3, -0.95, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.45)
        plier_axe(self, gauche_, c, 90, run_time=0.8)
        self.bring_to_front(pli)
        self.au_mot("La droite s'appelle")
        ax = axe_v(c[0], c[1] - 2.7, c[1] + 2.7, nom="")
        l4 = self.bloc(["La droite s'appelle", "l'axe de symétrie."], 40, AXE_C)
        self.col(l4, -2.6, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), Transform(pli, ax[0]), run_time=0.5)
        self.insister(l4[1], 1.1, 0.3)
        self.attendre_voix()

    # ── 03 : comme dans un miroir ───────────────────────────────────────────
    def ecran_miroir(self):
        self.ecran("03-miroir")
        c = P(-2.6, -0.2)
        g, d = papillon(c, 1.25)
        ax = axe_v(c[0], c[1] - 2.7, c[1] + 2.7, nom="")
        verre = Rectangle(width=0.22, height=5.4, fill_color="#bae6fd", fill_opacity=0.35, stroke_width=0).move_to(c)
        self.add(g, ax)
        xl = 1.9
        self.au_mot("L'aile de droite est retournée")
        l1 = self.bloc(["L'aile de droite", "est retournée,"], 38, IMG_C)
        self.col(l1, 2.6, xl)
        reflet = g.copy()
        self.add(reflet)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.play(Transform(reflet, d), run_time=0.6)
        self.au_mot("comme dans un miroir")
        l2 = self.t("comme dans un miroir.", 38, WHITE)
        self.col(l2, 1.45, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeIn(verre), run_time=0.4)
        self.au_mot("Même forme")
        l3 = self.t("Même forme,", 38, VERT_OK)
        self.col(l3, 0.45, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(VGroup(g[0], reflet[0]), color=VERT_OK, scale_factor=1.03), run_time=0.45)
        self.au_mot("même taille")
        l4 = self.t("même taille,", 38, VERT_OK)
        self.col(l4, -0.4, xl)
        self.play(FadeIn(l4, shift=UP * 0.1), run_time=0.3)
        self.au_mot("à la même distance")
        l5 = self.bloc(["à la même distance", "de l'axe."], 38, EGAL_C)
        self.col(l5, -1.55, xl)
        pt = c + P(-1.75, 1.55) * 1.25
        pt2 = refl_x(pt, c[0])
        h = P(c[0], pt[1])
        cod = VGroup(perp_pointillee(pt, pt2), codage_seg(pt, h, 2, EGAL_C), codage_seg(h, pt2, 2, EGAL_C),
                     Dot(pt, radius=0.09, color=WHITE), Dot(pt2, radius=0.09, color=WHITE))
        self.play(FadeIn(l5, shift=UP * 0.1), Create(cod), run_time=0.6)
        self.attendre_voix()

    # ── 04 : ce n'est pas une symétrie ──────────────────────────────────────
    def ecran_non(self):
        self.ecran("04-non")
        c = P(-2.6, -0.5)
        g, d = papillon(c, 1.15, droite_haut=0.0)
        ax = axe_v(c[0], c[1] - 2.5, c[1] + 3.3, nom="")
        self.add(ax, g)
        xl = 1.9
        self.au_mot("l'aile de droite est montée")
        l1 = self.bloc(["Ici, l'aile de droite", "est montée plus haut."], 36, IMG_C)
        self.col(l1, 2.6, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), FadeIn(d), run_time=0.4)
        fl = Arrow(c + P(2.6, 0.2), c + P(2.6, 1.15), color=IMG_C, buff=0, stroke_width=6)
        self.play(d.animate.shift(UP * 0.9), GrowArrow(fl), run_time=0.5)
        self.au_mot("Au pliage")
        l2 = self.bloc(["Au pliage, elle ne", "se superpose pas :"], 36, WHITE)
        self.col(l2, 1.1, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), FadeOut(fl), run_time=0.3)
        plier_axe(self, g, c, 90, run_time=0.6)
        x = croix_rouge(c + P(1.3, 0.4), 0.5)
        self.au_mot("ce n'est pas une symétrie")
        l3 = self.bloc(["ce n'est pas", "une symétrie axiale."], 42, ROUGE_ERREUR)
        self.col(l3, -0.5, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(x), run_time=0.45)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse B) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c = P(-3.6, 1.2)
        tri = poly([c + P(-2.2, -0.75), c + P(-0.45, -0.75), c + P(-0.45, 1.15)], FIG_C)
        tri2 = image_mob(tri, c, 90).set_color(IMG_C).set_fill(IMG_C, 0.45)
        ax = pli_v(c[0], c[1] - 0.95, c[1] + 1.55)   # bas à 0,25 : l axe ne touche plus « long » (HD du 03/12)
        qm = hors_audit(Text("?", font_size=50, color=JAUNE_TITRE, weight=BOLD)).move_to(c + P(2.5, 1.0))

        def h0(sc):
            sc.play(FadeIn(tri), FadeIn(tri2), run_time=0.35)

        def h2(sc):
            sc.play(Create(ax), FadeIn(qm), run_time=0.35)

        def apres(sc):
            sc.play(FadeOut(qm), run_time=0.2)
            plier_axe(sc, tri, c, 90, run_time=0.9)
            sc.play(Indicate(tri2, color=VERT_OK, scale_factor=1.05), run_time=0.4)

        self.question_cercle("05-question", "05b-reponse",
                             ["Comment savoir", "si deux figures sont", "symétriques par rapport", "à une droite ?"],
                             [self.choixn(["elles ont la", "même couleur"], 28),
                              self.choixn(["elles se superposent", "quand on plie le", "long de la droite"], 28),
                              self.choixn(["elles ont le même", "nombre de côtés"], 28)], 1,
                             ["On plie le long de l'axe :", "si les deux figures", "se superposent exactement,",
                              "elles sont symétriques."],
                             -0.1, mot_q="Comment savoir", hooks={0: h0, 2: h2}, autres_r=apres)

    # ── 06 : le piège (glissée, pas retournée) ──────────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        c = P(-3.2, -0.6)
        g = aile(c, 1.0, FIG_C, -1)
        ax = axe_v(c[0], c[1] - 2.3, c[1] + 2.6, nom="")
        self.add(ax, g)
        xl = 1.0
        self.au_mot("Deux figures identiques")
        l1 = self.bloc(["Deux figures identiques", "ne sont pas toujours", "symétriques."], 34, WHITE)
        self.col(l1, 2.1, xl)
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.45)
        self.au_mot("la même aile est juste glissée")
        gl = g.copy()
        self.add(gl)
        l2 = self.bloc(["La même aile,", "juste glissée,", "sans être retournée."], 34, IMG_C)
        self.col(l2, 0.25, xl)
        self.play(gl.animate.shift(RIGHT * 2.15).set_fill(IMG_C).set_stroke(WHITE), FadeIn(l2[0], shift=UP * 0.1),
                  FadeIn(l2[1], shift=UP * 0.1), run_time=0.6)
        for k in (2, 3):
            gl[k].set_fill("#fde047")
        self.au_mot("sans être retournée")
        self.play(FadeIn(l2[2], shift=UP * 0.1), run_time=0.3)
        self.au_mot("Au pliage")
        l3 = self.bloc(["Au pliage, elles ne", "se superposent pas."], 34, WHITE)
        self.col(l3, -1.55, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), run_time=0.35)
        plier_axe(self, g, c, 90, run_time=0.9)
        x = croix_rouge(c + P(1.2, 0.2), 0.5)
        self.play(Create(x), run_time=0.35)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse A) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        a = 0.42
        x0, y0 = -6.1, 0.1
        gr = quadrillage(x0, y0, 12, 6, a)
        xa = x0 + 6 * a
        ax = axe_v(xa, y0, y0 + 6 * a + 0.1, nom="")   # bas au bord du quadrillage (HD du 03/12)
        ptsb = [P(x0 + 2 * a, y0 + a), P(x0 + 5 * a, y0 + a), P(x0 + 4 * a, y0 + 5 * a)]
        bleu = poly(ptsb, FIG_C, 0.4, 4)
        ptsr = [refl_x(p, xa) for p in ptsb]
        ptsr[2] = ptsr[2] + RIGHT * a   # un sommet décalé d'un carreau
        rouge = poly(ptsr, "#ef4444", 0.4, 4)
        vrai = refl_x(ptsb[2], xa)

        def h0(sc):
            sc.play(FadeIn(gr), Create(ax), run_time=0.35)

        def h1(sc):
            sc.play(FadeIn(bleu), FadeIn(rouge), run_time=0.35)

        def h2(sc):
            sc.play(Indicate(rouge, color="#ef4444", scale_factor=1.06), run_time=0.4)

        def apres(sc):
            bon = Circle(radius=0.14, stroke_color=VERT_OK, stroke_width=5).move_to(vrai)
            fl = Arrow(ptsr[2], vrai, color=ROUGE_ERREUR, buff=0.05, stroke_width=5, max_tip_length_to_length_ratio=0.5)
            sc.play(Create(bon), GrowArrow(fl), run_time=0.4)
            plier_axe(sc, bleu, P(xa, 0), 90, run_time=0.9)

        self.question_cercle("07-question", "07b-reponse",
                             ["Une figure rouge ressemble", "à l'image d'une figure bleue,",
                              "mais un sommet est décalé", "d'un carreau. Est-ce une symétrie ?"],
                             [self.choixn(["non, tous les points", "doivent se", "superposer"], 27),
                              self.choixn(["oui, presque tout", "se superpose"], 27),
                              self.choixn(["oui, si les couleurs", "vont bien"], 27)], 0,
                             ["Un seul point décalé suffit :", "au pliage, la figure", "ne se superpose pas.",
                              "Ce n'est pas une symétrie."],
                             -0.2, mot_q="Une figure rouge", hooks={0: h0, 1: h1, 2: h2}, autres_r=apres)

    # ── 08 : le défi (A, F, H, M, S) ────────────────────────────────────────
    def lettres(self):
        xs = [-5.7, -4.35, -3.0, -1.65, -0.3]
        y = -0.6
        g = VGroup()
        for x, s in zip(xs, "AFHMS"):
            t = hors_audit(Text(s, font_size=110, color=FIG_C, weight=BOLD, font="Arial")).move_to(P(x, y))
            ax = DashedLine(P(x, y - 1.0), P(x, y + 1.0), color=AXE_C, stroke_width=5, dash_length=0.12)
            g.add(VGroup(t, ax))
        return g

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        lt = self.lettres()
        self.au_mot("Iris dessine 5 lettres")
        l1 = self.t("Iris dessine 5 lettres :", 38, WHITE).move_to(P(-2.4, 2.1))
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        for k, m in zip(range(5), ["A, F", "F, H", "H, M", "M et S", "et S"]):
            self.au_mot(m)
            self.play(FadeIn(lt[k][0], scale=1.2), run_time=0.25)
        self.au_mot("Pour combien de lettres")
        q = self.bloc(["Pour combien de lettres", "les moitiés gauche", "et droite se", "superposent-elles ?"], 32, JAUNE_TITRE)
        q.move_to(P(3.85, 0.3))
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.45)
        self.au_mot("en pliant le long")
        self.play(*[Create(m[1]) for m in lt], run_time=0.5)
        self.pause_defi(y=-2.3)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        lt = self.lettres()
        self.add(lt)
        oui = [lt[0], lt[2], lt[3]]
        non = [lt[1], lt[4]]
        self.au_mot("A, H et M")
        ok = VGroup(*[hors_audit(Text("✓", font_size=56, color=VERT_OK, weight=BOLD)).next_to(m, UP, buff=0.15) for m in oui])
        self.play(*[m[0].animate.set_color(VERT_OK) for m in oui], FadeIn(ok), run_time=0.5)
        self.au_mot("F et S")
        ko = VGroup(*[hors_audit(Text("✗", font_size=56, color=ROUGE_ERREUR, weight=BOLD)).next_to(m, UP, buff=0.15) for m in non])
        self.play(*[m[0].animate.set_color(ROUGE_ERREUR) for m in non], FadeIn(ko), run_time=0.5)
        self.au_mot("3 lettres")
        r = self.t("3 lettres", 60, VERT_OK).move_to(P(3.6, -0.6))
        cadre = SurroundingRectangle(r, color=VERT_OK, buff=0.22, stroke_width=4)
        self.play(FadeIn(r, scale=1.2), Create(cadre), run_time=0.45)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        c = ORIGIN
        g, d = papillon(c, 0.72)
        fig = VGroup(pli_v(0, -1.35, 1.45), g, d)
        lignes = self.finale_gauche(fig, textes=[
            ("Deux figures sont symétriques", "par rapport à une droite"),
            ("si elles se superposent quand", "on plie le long de cette droite."),
            ("Cette droite est", "l'axe de symétrie.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("Deux figures sont symétriques")
        self.montrer_ligne(lignes[0], Indicate(VGroup(g, d), scale_factor=1.05))
        self.au_mot("si elles se superposent")
        self.montrer_ligne(lignes[1], Indicate(d, color=VERT_OK, scale_factor=1.08))
        self.au_mot("Cette droite est l'axe")
        self.montrer_ligne(lignes[2], Indicate(fig[0], color=AXE_C, scale_factor=1.1))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_pliage()
        self.ecran_miroir()
        self.ecran_non()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
