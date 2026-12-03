# symetrie_axe.py
# EleveAI — Maths 6e — série « 6e fin », lot 3, SYMÉTRIE S2 : LES AXES DE SYMÉTRIE D'UNE FIGURE (micro sym_axe),
# AVEC VOIX. Paysage 16:9, CEINTURE VERTE. Short jumeau : 6e-symetrie-axe-short (la serviette pliée en diagonale).
# Décor et métier : Jules, VITRAILLISTE (les pièces de verre : carré, rectangle, triangle équilatéral, disque).
# Q1 C (carré : 4 axes), Q2 B (rectangle pas carré : 2 axes). Piège : la diagonale du rectangle (2 coins dépassent).
# Voix : manim/voix/6e-symetrie-axe.json (validée le 03/12, Julie, débit −6) ;
# marques : python manim/scripts/6e/aire_surface_marques.py symetrie:axe
# Audit : AUDIT=1 BORDS=1 python -m manim render --dry_run manim/scripts/6e/symetrie_axe.py SymetrieAxe6e
# HD (par la file) : bash <notes>/symetrie-paysage-hd.sh axe SymetrieAxe6e 02
# Sortie : manim/sorties/6e/maths/symetrie/02-axe/eleveai-maths-6e-symetrie-axe.mp4

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from symetrie_6e_commun import *  # noqa: E402,F403
from symetrie_6e_commun import _u  # noqa: E402

PLOMB = "#1f2937"   # le plomb qui sertit le verre


def vitre(pts, couleur, op=0.75, sw=8):
    """Une pièce de verre : la couleur, sertie de plomb."""
    return Polygon(*[np.array(p, dtype=float) for p in pts], fill_color=couleur, fill_opacity=op, stroke_color=PLOMB,
                   stroke_width=sw)


def carre_v(c, a, couleur="#38bdf8"):
    c = np.array(c, dtype=float)
    h = a / 2
    return vitre([c + P(-h, -h), c + P(h, -h), c + P(h, h), c + P(-h, h)], couleur)


def rect_v(c, w, h, couleur="#a78bfa"):
    c = np.array(c, dtype=float)
    return vitre([c + P(-w / 2, -h / 2), c + P(w / 2, -h / 2), c + P(w / 2, h / 2), c + P(-w / 2, h / 2)], couleur)


def tri_v(c, a, couleur="#fbbf24"):
    """Le triangle équilatéral de côté a, pointe en haut, centre de gravité en c."""
    c = np.array(c, dtype=float)
    h = a * np.sqrt(3) / 2
    return vitre([c + P(-a / 2, -h / 3), c + P(a / 2, -h / 3), c + P(0, 2 * h / 3)], couleur)


def disque_v(c, r, couleur="#f87171"):
    return Circle(radius=r, fill_color=couleur, fill_opacity=0.75, stroke_color=PLOMB, stroke_width=8) \
        .move_to(np.array(c, dtype=float))


def ligne_axe(a, b, couleur=AXE_C, sw=6, deborde=0.35):
    """Un axe : la droite par a et b, qui dépasse un peu de la pièce."""
    a, b = np.array(a, dtype=float), np.array(b, dtype=float)
    u = _u(a, b)
    return DashedLine(a - u * deborde, b + u * deborde, color=couleur, stroke_width=sw, dash_length=0.16)


def axes_carre(c, a, deborde=0.35, couleur=AXE_C, sw=6):
    c = np.array(c, dtype=float)
    h = a / 2
    return VGroup(ligne_axe(c + P(0, -h), c + P(0, h), couleur, sw, deborde),
                  ligne_axe(c + P(-h, 0), c + P(h, 0), couleur, sw, deborde),
                  ligne_axe(c + P(-h, -h), c + P(h, h), couleur, sw, deborde),
                  ligne_axe(c + P(-h, h), c + P(h, -h), couleur, sw, deborde))


def axes_rect(c, w, h, deborde=0.35, couleur=AXE_C, sw=6):
    c = np.array(c, dtype=float)
    return VGroup(ligne_axe(c + P(0, -h / 2), c + P(0, h / 2), couleur, sw, deborde),
                  ligne_axe(c + P(-w / 2, 0), c + P(w / 2, 0), couleur, sw, deborde))


def axes_tri(c, a, deborde=0.3, couleur=AXE_C, sw=6):
    """Les 3 axes du triangle équilatéral : de chaque sommet au milieu du côté opposé."""
    t = tri_v(c, a)
    s = [t.get_vertices()[k] for k in range(3)]
    return VGroup(*[ligne_axe(s[k], (s[(k + 1) % 3] + s[(k + 2) % 3]) / 2, couleur, sw, deborde) for k in range(3)])


def axes_disque(c, r, n=12, deborde=0.3, couleur=AXE_C, sw=4):
    c = np.array(c, dtype=float)
    return VGroup(*[ligne_axe(c + (r) * np.array([np.cos(a), np.sin(a), 0]), c - r * np.array([np.cos(a), np.sin(a), 0]),
                              couleur, sw, deborde) for a in np.linspace(0, PI, n, endpoint=False)])


class SymetrieAxe6e(PaysageSymetrie6e):
    nom_voix = "6e-symetrie-axe"
    fichier_marques = "symetrie_axe_marques.json"
    ceinture = "verte"

    # ── 00 : page de garde ──────────────────────────────────────────────────
    def page_de_garde(self):
        self.clear()
        self.add_mascotte(scale=0.8)
        self.dire("00-garde")
        titre, ident, ech = self.garde("Les axes de symétrie d'une figure", self.identite, self.ceinture, y_ech=-2.45)
        self.au_mot("Les axes")
        self.play(Write(titre), FadeIn(ident, shift=DOWN * 0.2), FadeIn(ech), run_time=0.7)
        c = P(3.7, 0.35)
        sq = carre_v(c, 2.4)
        ax = axes_carre(c, 2.4, 0.3)
        q = self.bloc(["Une droite qui partage", "la figure en deux moitiés", "qui se superposent."], 36)
        q.move_to(P(0, 0.3)).align_to(P(-6.2, 0), LEFT)
        q[2].set_color(VERT_OK)
        self.au_mot("Une droite")
        self.play(FadeIn(q[0], shift=UP * 0.2), FadeIn(sq), Create(ax[0]), run_time=0.45)
        self.au_mot("la figure en deux moitiés")
        self.play(FadeIn(q[1], shift=UP * 0.2), Create(ax[1]), run_time=0.35)
        self.au_mot("qui se superposent")
        self.play(FadeIn(q[2], shift=UP * 0.2), Create(ax[2]), Create(ax[3]), run_time=0.4)
        self.attendre_voix(marge=0.6)

    # ── 01 : Jules, vitrailliste ────────────────────────────────────────────
    def vitrail(self, c):
        """Le vitrail de Jules : une fenêtre en arc, quatre pièces (carré, triangle, rectangle, disque)."""
        c = np.array(c, dtype=float)
        cadre = VGroup(Rectangle(width=5.2, height=3.6, stroke_color="#78350f", stroke_width=10).move_to(c + DOWN * 0.4),
                       Arc(radius=2.6, start_angle=0, angle=PI, arc_center=c + UP * 1.4, stroke_color="#78350f", stroke_width=10))
        fond = VGroup(Rectangle(width=5.2, height=3.6, fill_color="#0c4a6e", fill_opacity=0.5, stroke_width=0).move_to(c + DOWN * 0.4),
                      Sector(radius=2.6, start_angle=0, angle=PI, arc_center=c + UP * 1.4, fill_color="#0c4a6e",
                             fill_opacity=0.5, stroke_width=0))
        pieces = VGroup(carre_v(c + P(-1.4, 0.4), 1.6), tri_v(c + P(1.4, 0.35), 1.9), rect_v(c + P(0, -1.45), 3.6, 1.2),
                        disque_v(c + P(0, 2.45), 0.75))
        return VGroup(fond, cadre), pieces

    def ecran_situation(self):
        self.ecran("01-situation")
        ju = jules(1.3).move_to(P(-5.2, -0.4))
        self.au_mot("Voici Jules")
        nom = self.t("Jules", 40, BLEU_CALCUL).next_to(ju, UP, buff=0.35)
        self.play(FadeIn(ju, shift=UP * 0.3), FadeIn(nom), run_time=0.45)
        self.au_mot("Il est vitrailliste")
        met = self.t("vitrailliste", 30, BLEU_CALCUL).next_to(ju, DOWN, buff=0.18)
        self.play(FadeIn(met, shift=DOWN * 0.1), run_time=0.35)
        cadre, pieces = self.vitrail(P(1.6, -0.6))
        self.au_mot("il assemble des vitraux")
        self.play(FadeIn(cadre), run_time=0.4)
        self.au_mot("en verre de couleur")
        self.play(LaggedStart(*[FadeIn(p, scale=0.8) for p in pieces], lag_ratio=0.25), run_time=0.9)
        self.au_mot("comment plier chaque pièce")
        ax = ligne_axe(pieces[0].get_top(), pieces[0].get_bottom(), deborde=0.25)
        self.play(Create(ax), Indicate(pieces[0], color=WHITE, scale_factor=1.08), run_time=0.6)
        self.au_mot("deux moitiés pareilles")
        self.play(Indicate(pieces[0], color=VERT_OK, scale_factor=1.08), run_time=0.6)
        self.attendre_voix()

    # ── 02 : la définition ──────────────────────────────────────────────────
    def ecran_definition(self):
        self.ecran("02-definition")
        c = P(-3.6, -0.2)
        # une pièce en forme de maison (pentagone), son axe vertical
        pts_g = [c + P(0, -1.8), c + P(-1.7, -1.8), c + P(-1.7, 0.4), c + P(0, 2.0)]
        pts_d = [refl_x(p, c[0]) for p in pts_g]
        g = vitre(pts_g, FIG_C)
        d = vitre(pts_d, IMG_C)
        self.add(d, g)
        xl = 0.9
        self.au_mot("Une droite est un axe de symétrie")
        l1 = self.bloc(["Une droite est un axe", "de symétrie d'une figure"], 38, AXE_C)
        self.col(l1, 2.5, xl)
        ax = axe_v(c[0], c[1] - 2.3, c[1] + 2.6, nom="")
        self.play(FadeIn(l1, shift=UP * 0.1), Create(ax), run_time=0.5)
        self.au_mot("en pliant le long")
        l2 = self.bloc(["si, en pliant le long", "de cette droite,"], 38)
        self.col(l2, 1.0, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        plier_axe(self, g, c, 90, run_time=0.9)
        self.au_mot("les deux moitiés se superposent")
        l3 = self.bloc(["les deux moitiés", "se superposent exactement."], 38, VERT_OK)
        self.col(l3, -0.5, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Indicate(d, color=VERT_OK, scale_factor=1.04), run_time=0.5)
        plier_axe(self, g, c, 90, run_time=0.7)
        self.bring_to_front(ax)
        self.attendre_voix()

    # ── 03 : le rectangle ───────────────────────────────────────────────────
    def ecran_rectangle(self):
        self.ecran("03-rectangle")
        c, w, h = P(-2.6, 0.2), 5.6, 3.2
        r = rect_v(c, w, h)
        self.add(r)
        mil = VGroup(codage_seg(c + P(-w / 2, h / 2), c + P(w / 2, h / 2), 1, EGAL_C),
                     codage_seg(c + P(-w / 2, -h / 2), c + P(w / 2, -h / 2), 1, EGAL_C),
                     codage_seg(c + P(-w / 2, -h / 2), c + P(-w / 2, h / 2), 2, EGAL_C),
                     codage_seg(c + P(w / 2, -h / 2), c + P(w / 2, h / 2), 2, EGAL_C))
        ax = axes_rect(c, w, h, 0.45)
        xl = 1.5
        self.au_mot("Le rectangle a 2 axes")
        l0 = self.ligne([("Le rectangle a", WHITE), ("2 axes", AXE_C)], 44, buff=0.25)
        l0.move_to(P(0, 2.85))
        self.play(FadeIn(l0, shift=UP * 0.1), run_time=0.4)
        self.au_mot("la droite qui passe par les milieux des longueurs")
        l1 = self.bloc(["par les milieux", "des longueurs"], 34, AXE_C)
        l1.next_to(r, DOWN, buff=0.2).align_to(c + RIGHT * 0.35, LEFT)   # à droite de l'axe vertical, pas dessus
        self.play(Create(mil[0]), Create(mil[1]), run_time=0.3)
        self.play(Create(ax[0]), FadeIn(l1, shift=UP * 0.1), run_time=0.5)
        self.au_mot("et celle qui passe par les milieux des largeurs")
        l2 = self.bloc(["par les milieux", "des largeurs"], 34, AXE_C)
        l2.next_to(r, RIGHT, buff=0.75)
        self.play(Create(mil[2]), Create(mil[3]), run_time=0.3)
        self.play(Create(ax[1]), FadeIn(l2, shift=UP * 0.1), run_time=0.5)
        self.attendre_voix()

    # ── 04 : le carré, le triangle équilatéral, le cercle ───────────────────
    def ecran_carre(self):
        self.ecran("04-carre")
        cs, ct, cc = P(-4.6, 0.7), P(-0.6, 0.45), P(3.4, 0.7)
        sq, ax_s = carre_v(cs, 2.5), axes_carre(cs, 2.5, 0.3)
        tr, ax_t = tri_v(ct, 2.9), axes_tri(ct, 2.9, 0.3)
        di, ax_d = disque_v(cc, 1.3), axes_disque(cc, 1.3, 12, 0.3)
        self.au_mot("Le carré en a 4")
        n4 = self.t("4 axes", 44, AXE_C).move_to(cs + DOWN * 2.15)
        self.play(FadeIn(sq), FadeIn(n4, shift=UP * 0.1), run_time=0.35)
        self.au_mot("les 2 droites des milieux")
        self.play(Create(ax_s[0]), Create(ax_s[1]), run_time=0.45)
        self.au_mot("et les 2 diagonales")
        self.play(Create(ax_s[2]), Create(ax_s[3]), run_time=0.45)
        self.au_mot("Le triangle équilatéral en a 3")
        n3 = self.t("3 axes", 44, AXE_C).move_to(ct + DOWN * 1.9)
        nt = self.bloc(["triangle", "équilatéral"], 28, GRAY_B).move_to(ct + DOWN * 2.85)
        self.play(FadeIn(tr), FadeIn(nt), run_time=0.35)
        self.play(LaggedStart(*[Create(a) for a in ax_t], lag_ratio=0.3), FadeIn(n3, shift=UP * 0.1), run_time=0.7)
        self.au_mot("Le cercle en a une infinité")
        ninf = self.bloc(["une", "infinité"], 40, AXE_C).move_to(cc + DOWN * 2.35)
        self.play(FadeIn(di), run_time=0.3)
        self.play(LaggedStart(*[Create(a) for a in ax_d], lag_ratio=0.12), FadeIn(ninf, shift=UP * 0.1), run_time=0.9)
        self.au_mot("toutes les droites qui passent par son centre")
        ctr = Dot(cc, radius=0.12, color=JAUNE_TITRE)
        self.play(FadeIn(ctr, scale=2), Rotate(ax_d, PI / 12, about_point=cc), run_time=0.7)
        self.attendre_voix()

    # ── 05 : QUESTION 1 (réponse C) ─────────────────────────────────────────
    def ecran_question1(self):
        self.clear()
        self.add_mascotte()
        c = P(-4.3, 1.3)
        sq = carre_v(c, 2.0)
        qm = hors_audit(Text("?", font_size=50, color=JAUNE_TITRE, weight=BOLD)).move_to(c + P(1.75, 0.6))
        ax = axes_carre(c, 2.0, 0.28)

        def h0(sc):
            sc.play(FadeIn(sq), FadeIn(qm), run_time=0.35)

        def apres(sc):
            sc.play(FadeOut(qm), Create(ax[0]), Create(ax[1]), run_time=0.45)
            sc.play(Create(ax[2]), Create(ax[3]), run_time=0.45)

        self.question_cercle("05-question", "05b-reponse",
                             ["Combien d'axes de symétrie", "a un carré ?"],
                             [self.choix("2 axes"), self.choix("1 seul axe"), self.choix("4 axes")], 2,
                             ["Les 2 droites qui passent", "par les milieux des côtés,", "et les 2 diagonales."],
                             -0.35, mot_q="Combien", hooks={0: h0}, autres_r=apres)

    # ── 06 : le piège (la diagonale du rectangle) ───────────────────────────
    def ecran_piege(self):
        self.ecran("06-piege")
        self.titre_haut("Attention au piège !", ROUGE_ERREUR, mot="Attention")
        c, w, h = P(-3.6, -0.5), 4.6, 2.4
        A, B, C, D = c + P(-w / 2, -h / 2), c + P(w / 2, -h / 2), c + P(w / 2, h / 2), c + P(-w / 2, h / 2)
        bas = vitre([A, B, C], IMG_C, 0.6)
        haut = vitre([A, C, D], FIG_C, 0.7)
        self.add(bas, haut)
        xl = 1.2
        self.au_mot("Les diagonales d'un rectangle")
        l1 = self.bloc(["Les diagonales d'un rectangle", "ne sont pas des axes", "de symétrie."], 34, WHITE)
        self.col(l1, 2.1, xl)
        diag = ligne_axe(A, C, FAUX_S, 6, 0.4)
        self.play(FadeIn(l1, shift=UP * 0.1), Create(diag), run_time=0.5)
        self.au_mot("On plie le long d'une diagonale")
        l2 = self.bloc(["On plie le long", "d'une diagonale :"], 34, WHITE)
        self.col(l2, 0.35, xl)
        self.play(FadeIn(l2, shift=UP * 0.1), run_time=0.35)
        deg = np.degrees(np.arctan2(C[1] - A[1], C[0] - A[0]))
        plier_axe(self, haut, A, deg, run_time=0.7)
        self.bring_to_front(diag)
        self.au_mot("les deux moitiés ne se superposent pas")
        D2 = refl(D, A, deg)
        coins = VGroup(Circle(radius=0.32, stroke_color=ROUGE_ERREUR, stroke_width=6).move_to(D2),
                       Circle(radius=0.32, stroke_color=ROUGE_ERREUR, stroke_width=6).move_to(B))
        l3 = self.bloc(["les deux moitiés ne", "se superposent pas."], 36, ROUGE_ERREUR)
        self.col(l3, -1.3, xl)
        self.play(FadeIn(l3, shift=UP * 0.1), Create(coins), run_time=0.5)
        self.play(Indicate(coins, color=ROUGE_ERREUR, scale_factor=1.3), run_time=0.5)
        self.attendre_voix()

    # ── 07 : QUESTION 2 (réponse B) ─────────────────────────────────────────
    def ecran_question2(self):
        self.clear()
        self.add_mascotte()
        c, w, h = P(-4.2, 1.25), 3.0, 1.6
        r = rect_v(c, w, h)
        qm = hors_audit(Text("?", font_size=50, color=JAUNE_TITRE, weight=BOLD)).move_to(c + P(2.0, 0.7))
        ax = axes_rect(c, w, h, 0.3)
        A, B, C, D = c + P(-w / 2, -h / 2), c + P(w / 2, -h / 2), c + P(w / 2, h / 2), c + P(-w / 2, h / 2)

        def h0(sc):
            sc.play(FadeIn(r), FadeIn(qm), run_time=0.35)

        def apres(sc):
            sc.play(FadeOut(qm), Create(ax), run_time=0.45)
            barres = VGroup(Line(A, C, stroke_color=FAUX_S, stroke_width=4), Line(B, D, stroke_color=FAUX_S, stroke_width=4))
            sc.play(Create(barres), run_time=0.4)

        self.question_cercle("07-question", "07b-reponse",
                             ["Combien d'axes de symétrie", "a un rectangle", "qui n'est pas un carré ?"],
                             [self.choix("4 axes"), self.choix("2 axes"), self.choix("0 axe")], 1,
                             ["Les 2 droites des milieux.", "Pas les diagonales."],
                             -0.2, mot_q="Combien", hooks={0: h0}, autres_r=apres)

    # ── 08 : le défi (carré + triangle + rectangle) ─────────────────────────
    def pieces_defi(self):
        cs, ct, cr = P(-4.9, -0.2), P(-1.6, -0.45), P(2.0, -0.2)
        return (cs, ct, cr), VGroup(carre_v(cs, 2.1), tri_v(ct, 2.6), rect_v(cr, 3.0, 1.7))

    def ecran_defi(self):
        self.ecran("08-defi", 0.65)
        self.au_mot("À toi de jouer")
        tit = self.t("À toi de jouer !", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.4)
        _, pcs = self.pieces_defi()
        self.au_mot("Jules a 3 pièces de verre")
        l1 = self.t("Jules a 3 pièces de verre :", 38, WHITE).move_to(P(-1.6, 2.15))
        self.play(FadeIn(l1, shift=UP * 0.1), run_time=0.35)
        self.au_mot("un carré")
        self.play(FadeIn(pcs[0], scale=0.8), run_time=0.3)
        self.au_mot("un triangle équilatéral")
        self.play(FadeIn(pcs[1], scale=0.8), run_time=0.3)
        self.au_mot("et un rectangle")
        self.play(FadeIn(pcs[2], scale=0.8), run_time=0.3)
        self.au_mot("Combien d'axes")
        q = self.bloc(["Combien d'axes", "de symétrie en tout ?"], 38, JAUNE_TITRE).move_to(P(-1.6, -2.4))
        self.play(FadeIn(q, shift=UP * 0.1), run_time=0.4)
        self.pause_defi(y=-1.7)   # sous le rectangle, pas dessus (aperçu du 03/12)

    def ecran_correction(self):
        self.ecran("08b-correction", 0.65)
        tit = self.t("Correction", 50, JAUNE_TITRE).move_to(P(0, 3.15))
        self.play(Write(tit), run_time=0.35)
        (cs, ct, cr), pcs = self.pieces_defi()
        self.add(pcs)
        self.au_mot("Le carré en a 4")
        a4 = axes_carre(cs, 2.1, 0.25)
        n4 = self.t("4", 56, AXE_C).move_to(cs + UP * 1.75)
        self.play(*[Create(a) for a in a4], FadeIn(n4, scale=1.3), run_time=0.5)
        self.au_mot("le triangle équilatéral 3")
        a3 = axes_tri(ct, 2.6, 0.25)
        n3 = self.t("3", 56, AXE_C).move_to(ct + UP * 2.0)
        self.play(*[Create(a) for a in a3], FadeIn(n3, scale=1.3), run_time=0.5)
        self.au_mot("le rectangle 2")
        a2 = axes_rect(cr, 3.0, 1.7, 0.25)
        n2 = self.t("2", 56, AXE_C).move_to(cr + UP * 1.6)
        self.play(*[Create(a) for a in a2], FadeIn(n2, scale=1.3), run_time=0.5)
        self.au_mot("4 plus 3 plus 2")
        l = self.ligne([("4 + 3 + 2", BLEU_D), ("= 9 axes", VERT_OK)], 50, buff=0.3).move_to(P(-1.4, -2.55))
        self.play(FadeIn(l[0], shift=UP * 0.1), run_time=0.35)
        self.au_mot("9 axes")
        self.play(FadeIn(l[1], shift=UP * 0.1), run_time=0.35)
        self.insister(l[1], 1.15, 0.25)
        self.attendre_voix()

    # ── 09 : ce que tu as appris ────────────────────────────────────────────
    def ecran_finale(self):
        self.ecran("09-finale", 0.65)
        c = ORIGIN
        sq = carre_v(c, 2.0)
        fig = VGroup(sq, axes_carre(c, 2.0, 0.25))
        lignes = self.finale_gauche(fig, textes=[
            ("Un axe de symétrie partage", "une figure en deux moitiés"),
            ("qui se superposent", "par pliage."),
            ("Rectangle : 2.", "Carré : 4."),
            ("Triangle équilatéral : 3.", "Cercle : une infinité.")],
            fs=30, xl=-2.3)
        self.add(fig)
        self.au_mot("Un axe de symétrie partage")
        self.montrer_ligne(lignes[0], Indicate(fig[1][0], scale_factor=1.05))
        self.au_mot("qui se superposent")
        self.montrer_ligne(lignes[1], Indicate(sq, color=VERT_OK, scale_factor=1.05))
        self.au_mot("Rectangle")
        self.montrer_ligne(lignes[2], Indicate(fig[1], scale_factor=1.05))
        self.au_mot("Triangle équilatéral")
        self.montrer_ligne(lignes[3], Indicate(fig[1][2], scale_factor=1.05))
        self.attendre_voix(marge=1.0)

    def construct(self):
        self.page_de_garde()
        self.ecran_situation()
        self.ecran_definition()
        self.ecran_rectangle()
        self.ecran_carre()
        self.ecran_question1()
        self.ecran_piege()
        self.ecran_question2()
        self.ecran_defi()
        self.ecran_correction()
        self.ecran_finale()
        self.ecran_fin_2611("10-abonne")
