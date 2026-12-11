# lycee_commun.py
# EleveAI — LE SOCLE DU STYLE LYCÉE « carnet d'ingénieur » (05/12/2026).
# Style validé par Frédéric le 05/12 (« c'est excellent pour la terminale ») sur le prototype
# prototypes/lycee-margouillat/primitives-integrales.html. Première série : primitives et
# intégrales, Tle spé (notion `primitive_integrale`).
#
# Ce qui change par rapport à exp_commun.py (dont on garde TOUT le calage sur la voix,
# l'audit de synchro et les questions-pauses) :
#   · le fond : un papier quadrillé clair, plus le noir ;
#   · l'encre : bleu nuit pour tout, UN seul accent orange, le vert pour « c'est juste » ;
#   · Ti Margo devient une SIGNATURE : un margouillat DESSINÉ, posé sur le mur en haut à
#     droite, immobile. Il ne bouge qu'UNE fois par vidéo, à l'instant clé (`margo_court`,
#     puis `margo_rentre`) ;
#   · le fil « Les maths des métiers » : le pied de page nomme le métier.
# ⛔ Exception assumée à REGLES.md (fond noir, couleurs de charte.py, mascotte PNG en bas à
#   droite) : elle ne vaut que pour le lycée, dans ce style.
# ⛔ exp_commun.py n'est PAS modifié (conflit connu avec le poste 2) : on hérite, on surcharge.
#
# Image d'essai (aucune voix) :
#   python -m manim render -ql -s manim/scripts/terminale/lycee_commun.py EssaiStyleLycee

import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

# ⛔⛔ LES MATHS EN VRAI LaTeX (Frédéric, 06/12/2026) : MathTex a besoin de MiKTeX (installé le 06/12,
# `winget install MiKTeX.MiKTeX`). Un terminal ouvert AVANT l'installation (le serveur de la file HD)
# ne l'a pas dans son PATH : on l'ajoute ici.
_MIKTEX = Path(os.environ.get("LOCALAPPDATA", "")) / "Programs" / "MiKTeX" / "miktex" / "bin" / "x64"
if _MIKTEX.is_dir() and str(_MIKTEX) not in os.environ.get("PATH", ""):
    os.environ["PATH"] = str(_MIKTEX) + os.pathsep + os.environ.get("PATH", "")

from exp_commun import *  # noqa: E402,F401,F403
from exp_commun import ExpBase, Graphe, formule  # noqa: E402
from signes_expression_2de import CEINTURES  # noqa: E402

PAPIER = "#f7f3e8"
ENCRE = "#1f3a67"
ACCENT = "#e2711d"
ACCENT_FONCE = "#b4530f"       # l'accent, pour du TEXTE (lisible sur le papier)
GRIS_L = "#6b7890"
VERT_L = "#3f7a22"
ROUGE_L = "#b3261e"
FOND_CARTE_L = "#ffffff"
FOND_JUSTE_L = "#dcebd0"
EAU = "#3b82c4"
MARGO_CORPS, MARGO_TRAIT = "#7f9a4a", "#4d6327"

# ⛔⛔ CHARTE LYCÉE (manim/CHARTE-LYCEE.md) — Frédéric, 07/12/2026 : « A, ardoise ».
# Même carnet (quadrillage, une encre, un accent, margouillat sur le mur), mais CLAIR SUR SOMBRE :
# on projette sans éblouir, c'est reposant le soir, et la chaîne garde son fond sombre.
# Toute NOUVELLE vidéo lycée est en ardoise. La série primitives / intégrales (06/12) a été rendue en
# carnet clair : ses scripts posent STYLE_LYCEE=clair, pour qu'une correction ne change pas de style en cours de série.
STYLE_LYCEE = os.environ.get("STYLE_LYCEE", "ardoise")
if STYLE_LYCEE == "ardoise":
    PAPIER = "#1b2733"          # le fond ardoise
    ENCRE = "#eef2f6"           # la craie
    ACCENT = "#f59e4b"
    ACCENT_FONCE = "#f59e4b"    # sur l'ardoise, l'accent se lit tel quel
    GRIS_L = "#9fb0c3"
    VERT_L = "#7bc96f"
    ROUGE_L = "#ef6b6b"
    FOND_CARTE_L = "#243445"    # une carte, un ton au-dessus de l'ardoise
    FOND_JUSTE_L = "#24402a"
    EAU = "#5aa7e6"
    MARGO_CORPS, MARGO_TRAIT = "#93b25a", "#c7dba0"
MARGO_PLACE = (5.95, 2.95)      # le mur, en haut à droite
MARGO_ANGLE = 25 * DEGREES
# ⭐ Ti Margo LYCÉE (Frédéric, 11/12) : « ti margo tienne le globe sur sa main gauche et un stylo de la main
# droite », « par petite touche ». Une série déjà rendue sans eux pose MARGO_OBJETS=0 (comme STYLE_LYCEE=clair).
MARGO_OBJETS = os.environ.get("MARGO_OBJETS", "1") != "0"
TITRE_LARG = 10.2              # un titre ne passe jamais sous le margouillat
POLICE = "Segoe UI"            # l'écriture du carnet : une linéale, comme le prototype
Text.set_default(font=POLICE)
_TexteManim = Text


class Text(_TexteManim):  # noqa: F811
    """Le Text de Manim espace mal les petits corps (« Levage :10 », « par6 ») : on compose 4 fois plus
    grand, puis on réduit. Même interface ; l'audit de synchro le lit comme un Text."""

    def __init__(self, text, font_size=48, **kw):
        k = 4
        while True:          # ⚠️ composé trop grand, un long titre passe À LA LIGNE : on vérifie le nombre de lignes
            super().__init__(text, font_size=font_size * k, **kw)
            if k == 1 or self.height < 1.1 * (1 + text.count(chr(10))) * font_size * k / 48:
                break
            k //= 2
        self.scale(1 / k)



K_TEX = 1.45                   # MathTex(font_size = fs × K_TEX) a la hauteur d'un Text(font_size = fs)


def tex(*parts, fs=36, color=ENCRE):
    """⛔⛔ LES MATHS EN VRAI LaTeX (Frédéric, 06/12) : une formule, à l'encre. Plusieurs `parts` =
    plusieurs sous-parties (`m[0]`, `m[1]`…), une par morceau DIT : on montre chacune à son mot.
    L'audit de synchro ne lit pas MathTex : le calage se vérifie sur les images."""
    return MathTex(*parts, color=color, font_size=fs * K_TEX)


def frac_parts(p):
    r"""Les glyphes d'une sous-partie `\frac{…}{…}` → (numérateur, barre + dénominateur) :
    « t au cube » se montre avant « sur 3 »."""
    barre = min(p, key=lambda g: g.height / g.width)
    yb = barre.get_center()[1]
    autres = [g for g in p if g is not barre]
    num = VGroup(*[g for g in autres if g.get_center()[1] > yb])
    den = VGroup(barre, *[g for g in autres if g.get_center()[1] < yb])
    assert len(num) and len(den) > 1, (len(num), len(den))
    return num, den


def integrale_parts(p):
    r"""Les glyphes d'une sous-partie `\int_a^b` (bornes d'UN glyphe) → (signe, borne du bas, borne du haut)."""
    assert len(p) == 3, len(p)
    signe = max(p, key=lambda g: g.height)
    bas, haut = sorted([g for g in p if g is not signe], key=lambda g: g.get_center()[1])
    return signe, bas, haut


def _muet(mob):
    for f in mob.get_family():
        f._pas_audit = True
    return mob


def fond_papier():
    """Le papier quadrillé : petits carreaux (0,25) et grands carreaux (1,25)."""
    L, H = config.frame_width, config.frame_height
    g = VGroup(Rectangle(width=L + 0.2, height=H + 0.2, fill_color=PAPIER, fill_opacity=1, stroke_width=0))
    for pas, op in ((0.25, 0.08), (1.25, 0.13)):
        n = int(L / 2 / pas) + 1
        for k in range(-n, n + 1):
            g.add(Line(P(k * pas, -H / 2), P(k * pas, H / 2), stroke_width=1, color=ENCRE, stroke_opacity=op))
        n = int(H / 2 / pas) + 1
        for k in range(-n, n + 1):
            g.add(Line(P(-L / 2, k * pas), P(L / 2, k * pas), stroke_width=1, color=ENCRE, stroke_opacity=op))
    return _muet(g)


def margouillat(s=1.0, objets=None):
    """Le margouillat vu de dessus, tête vers la droite, long de 1,2 × s. `objets` : le globe (main
    gauche) et le stylo (main droite) de Ti Margo lycée ; par défaut, MARGO_OBJETS."""
    objets = MARGO_OBJETS if objets is None else objets
    patte = lambda x, sy: VGroup(  # noqa: E731
        Line(P(x, 0.09 * sy), P(x + (0.10 if x > 0 else -0.12), 0.22 * sy)),
        *[Line(P(x + (0.10 if x > 0 else -0.12), 0.22 * sy),
               P(x + (0.10 if x > 0 else -0.12) + dx, (0.22 + dy) * sy)) for dx, dy in ((0.06, 0.03), (0, 0.07), (-0.06, 0.04))],
    ).set_stroke(MARGO_TRAIT, width=3.5)
    queue = CubicBezier(P(-0.18, 0), P(-0.44, 0.04), P(-0.58, -0.10), P(-0.76, -0.02)).set_stroke("#6f8a3e", width=7)
    corps = Ellipse(width=0.44, height=0.20, fill_color=MARGO_CORPS, fill_opacity=1, stroke_color=MARGO_TRAIT, stroke_width=2)
    tete = Ellipse(width=0.26, height=0.19, fill_color=MARGO_CORPS, fill_opacity=1, stroke_color=MARGO_TRAIT,
                   stroke_width=2).move_to(P(0.30, 0))
    yeux = VGroup(*[Dot(P(0.35, 0.055 * sy), radius=0.026, color="#1d1c16") for sy in (1, -1)])
    g = VGroup(queue, patte(-0.14, 1), patte(-0.14, -1), patte(0.12, 1), patte(0.12, -1), corps, tete, yeux)
    if objets:
        g.add(globe_lycee(), stylo_lycee())
    return _muet(g.scale(s))


def globe_lycee():
    """⭐ Ti Margo LYCÉE (Frédéric, 11/12) : le globe posé sur sa main GAUCHE (patte avant, côté haut,
    tête vers la droite). Un globe terrestre à la craie : océan, deux parallèles, un méridien, un continent."""
    c, r = P(0.26, 0.385), 0.12
    mer = Circle(radius=r, fill_color=EAU, fill_opacity=0.9, stroke_color=ENCRE, stroke_width=2).move_to(c)
    terre = VGroup(
        Polygon(c + P(-0.06, 0.05), c + P(0.00, 0.08), c + P(0.04, 0.03), c + P(0.00, -0.02), c + P(-0.05, -0.01),
                fill_color=MARGO_CORPS, fill_opacity=1, stroke_width=0),
        Polygon(c + P(0.03, -0.03), c + P(0.07, -0.02), c + P(0.06, -0.07), c + P(0.02, -0.07),
                fill_color=MARGO_CORPS, fill_opacity=1, stroke_width=0),
    )
    lignes = VGroup(
        Ellipse(width=0.09, height=2 * r, stroke_color=ENCRE, stroke_width=1.2, stroke_opacity=0.7).move_to(c),
        *[Line(c + P(-np.sqrt(r * r - y * y), y), c + P(np.sqrt(r * r - y * y), y), stroke_color=ENCRE,
               stroke_width=1.2, stroke_opacity=0.7) for y in (0.045, -0.045)],
    )
    return VGroup(mer, terre, lignes)


def stylo_lycee():
    """⭐ Ti Margo LYCÉE (Frédéric, 11/12) : le stylo dans sa main DROITE (patte avant, côté bas),
    pointe vers l'avant, à l'encre avec l'accent au bout."""
    a, b = P(0.10, -0.36), P(0.38, -0.20)        # le haut du stylo, la pointe
    u = (b - a) / np.linalg.norm(b - a)
    corps = Line(a, b - 0.08 * u, stroke_color=ENCRE, stroke_width=8)
    pointe = Line(b - 0.08 * u, b, stroke_color=ACCENT, stroke_width=6)
    return VGroup(corps, pointe)


class CompteAReboursClair(VGroup):
    """L'anneau du compte à rebours, à l'encre (même principe que CompteARebours)."""

    def __init__(self, duree=5, r=0.34, fs=32, **kw):
        super().__init__(**kw)
        self.duree, self.r, self.fs = duree, r, fs
        self.fond = Circle(radius=r, stroke_color=ENCRE, stroke_width=8, stroke_opacity=0.15)
        self.anneau = Arc(radius=r, start_angle=PI / 2, angle=-TAU * 0.9999, stroke_color=ACCENT, stroke_width=8)
        self.chiffre = Text(str(duree), font_size=fs, color=ENCRE, weight=BOLD)
        self.add(self.fond, self.anneau, self.chiffre)
        _muet(self)

    def jouer(self, scene):
        c, r = self.fond.get_center(), self.fond.width / 2
        for k in range(self.duree, 0, -1):
            self.chiffre.become(_muet(Text(str(k), font_size=self.fs, color=ENCRE, weight=BOLD).scale(r / self.r).move_to(c)))
            debut = k / self.duree

            def maj(m, a, debut=debut):
                frac = max(1e-4, debut - a / self.duree)
                m.become(Arc(radius=r, start_angle=PI / 2, angle=-TAU * frac, arc_center=c,
                             stroke_color=ACCENT, stroke_width=8))

            scene.play(UpdateFromAlphaFunc(self.anneau, maj), run_time=1, rate_func=linear)
        scene.play(FadeOut(self.anneau), run_time=0.15)


class LyceeBase(ExpBase):
    identite = "Maths Tle spé — EleveAI"
    metier = ""                # « Technicienne de l'eau »
    serie = "LES MATHS DES MÉTIERS"

    # ── le décor : papier, pied de page, margouillat ───────────────────────
    def decor(self):
        self.camera.background_color = PAPIER
        if getattr(self, "_fond", None) is None:
            self._fond = fond_papier()
        self.add(self._fond)
        pied = VGroup(Text(self.serie, font_size=18, color=ENCRE, weight=BOLD),
                      Text("· " + self.metier if self.metier else "", font_size=18, color=GRIS_L)).arrange(RIGHT, buff=0.15)
        pied.move_to(P(0, -3.42)).align_to(P(-6.6, 0), LEFT)
        self.add(_muet(pied))
        if getattr(self, "_margo", None) is None:
            self._margo = margouillat().rotate(MARGO_ANGLE).move_to(P(*MARGO_PLACE))
        self.add(self._margo)
        self.bring_to_front(self._margo)

    def _bords(self):
        """Le quadrillage dépasse du cadre exprès : on le retire le temps du contrôle des bords."""
        fond = getattr(self, "_fond", None)
        la = fond is not None and fond in self.mobjects
        if la:
            self.mobjects.remove(fond)
        try:
            super()._bords()
        finally:
            if la:
                self.mobjects.insert(0, fond)

    def add_mascotte(self, scale=0.5):
        self.decor()
        return self._margo

    def margo_court(self, vers, angle=None, run_time=1.4):
        """L'instant clé : le margouillat court se poser près de `vers` (un point)."""
        m = self._margo
        self.bring_to_front(m)
        d = np.array(vers) - m.get_center()
        cap = np.arctan2(d[1], d[0]) if angle is None else angle
        self.play(m.animate.shift(0.45 * d / np.linalg.norm(d)), run_time=0.15)   # il quitte le coin avant de tourner (la queue ne sort pas du cadre)
        self.play(Rotate(m, cap - MARGO_ANGLE, about_point=m.get_center()), run_time=0.2)
        self.play(m.animate(rate_func=smooth).move_to(vers), run_time=run_time)
        for a in (0.16, -0.32, 0.16):          # il s'arrête, la queue bat une fois
            self.play(Rotate(m, a, about_point=m.get_center()), run_time=0.12)
        self._margo_cap = cap

    def margo_rentre(self, run_time=1.2):
        m = self._margo
        d = np.array(P(*MARGO_PLACE)) - m.get_center()
        cap = np.arctan2(d[1], d[0])
        self.play(Rotate(m, cap - self._margo_cap, about_point=m.get_center()), run_time=0.25)
        self.play(m.animate(rate_func=smooth).move_to(P(*MARGO_PLACE)), run_time=run_time)
        self.play(Rotate(m, MARGO_ANGLE - cap, about_point=m.get_center()), run_time=0.25)

    # ── l'encre ────────────────────────────────────────────────────────────
    def t(self, texte, fs=36, color=ENCRE, larg=None):
        t = Text(texte, font_size=fs, color=ENCRE if color is WHITE else color)
        if larg and t.width > larg:
            t.scale_to_fit_width(larg)
        return t

    def F(self, *parts, fs=36, color=ENCRE):
        """Une formule en vrai LaTeX (`tex`) : `self.F("F(t)=", "3t^2", fs=42)`."""
        return tex(*parts, fs=fs, color=color)

    def fixes(self, items):
        """Des morceaux DÉJÀ placés (sous-parties d'un MathTex) dans les lignes de réponse d'une
        question : `ecran_question` ne les range pas."""
        for it in items:
            it[1]._fixe = True
        return list(items)

    def sur_ligne(self, *mobs, buff=0.2):
        """Des Text et des MathTex à la suite, posés sur la MÊME ligne de base. La ligne de base de
        chacun est le bas de son premier glyphe (Text : `m[0]` ; MathTex : `m[0][0]`), qui ne doit donc
        être ni une lettre à jambage, ni un signe ; sinon passer (mobjet, glyphe de référence)."""
        def ref(m):
            if isinstance(m, tuple):
                return m
            return (m, m[0][0] if isinstance(m, MathTex) else m[0])
        paires = [ref(m) for m in mobs]
        (m0, g0) = paires[0]
        for (m, g), (prec, _) in zip(paires[1:], paires):
            m.next_to(prec, RIGHT, buff=buff)
            m.shift(UP * (g0.get_bottom()[1] - g.get_bottom()[1]))
        return VGroup(*[m for m, _ in paires])

    def dits(self, extraits, parts):
        """Le contenu d'une carte (ou d'une ligne de question) dit EN PLUSIEURS FOIS : des morceaux déjà
        placés les uns par rapport aux autres (sous-parties d'un MathTex, numérateur puis dénominateur),
        chacun montré à son extrait."""
        g = VGroup(*parts)
        assert len(extraits) == len(g), (extraits, len(g))
        g._etapes = list(extraits)
        return g

    def encadrer(self, mob, color=VERT_L):
        return super().encadrer(mob, color)

    def pastille_num(self, k, color=ENCRE, r=0.24):
        n = _muet(Text(str(k), font_size=30, color=PAPIER, weight=BOLD))  # la couleur du fond : lisible en clair ET en ardoise
        return VGroup(Circle(radius=r, fill_color=color, fill_opacity=1, stroke_width=0), n)

    def morceaux(self, ligne, parts, color=None, weight=NORMAL):
        """Une ligne de TEXTE dite EN PLUSIEURS FOIS (pour les maths : `F` et ses sous-parties).
        `ligne` : un Text déjà PLACÉ (jamais
        ajoutée à la scène) ; parts : [(extrait, sous-chaîne[, mode])], dans l'ordre, sans espace au
        bord. Renvoie les items de `montrer` : un Text par morceau, posé sur ses glyphes (l'audit
        de synchro les voit donc un par un). `_fixe` : ecran_question ne les range pas."""
        t = ligne[0] if hasattr(ligne, "_base") else ligne
        base = getattr(ligne, "_base", None) or t.original_text
        plein = len(t) == len(base)            # un glyphe par caractère, espaces compris ?
        assert plein or len(t) == len(base.replace(" ", "")), (base, len(t))
        g = (lambda k: k) if plein else (lambda k: k - base[:k].count(" "))
        items, i = [], 0
        for p in parts:
            sc = p[1]
            i = base.index(sc, i)
            ref = t[g(i):g(i + len(sc))]
            m = Text(sc, color=color or ref[0].get_fill_color(), weight=weight, disable_ligatures=True)
            m.scale_to_fit_height(ref.height).move_to(ref)
            m._fixe = True
            items.append((p[0], m) + tuple(p[2:]))
            i += len(sc)
        return items

    def repere(self, xr, yr, bg, hd):
        return Graphe(xr, yr, bg, hd)

    def titre_ecran(self, texte, extrait, color=ENCRE, fs=44):
        tit = Text(texte, font_size=fs, color=color, weight=BOLD)
        if tit.width > TITRE_LARG:
            tit.scale_to_fit_width(TITRE_LARG)
        tit.to_edge(UP, buff=0.45)
        trait = Line(LEFT, RIGHT, color=ACCENT, stroke_width=5).scale_to_fit_width(min(3.6, tit.width)).next_to(tit, DOWN, buff=0.14)
        self.au_mot(extrait)
        self.play(FadeIn(tit, shift=DOWN * 0.15), Create(trait), run_time=0.6)
        return VGroup(tit, trait)

    # ── la question-pause, à l'encre ───────────────────────────────────────
    def carte_choix(self, lettre, corps, largeur=4.1, fs=32):
        l = Text(lettre, font_size=fs, color=ENCRE, weight=BOLD)
        if isinstance(corps, (list, tuple)):
            etapes = [e for e, _ in corps]
            corps = VGroup(*[m if isinstance(m, Mobject) else Text(m, font_size=fs, color=ENCRE)
                             for _, m in corps]).arrange(RIGHT, buff=0.14)
            corps._etapes = etapes
        c = corps if isinstance(corps, Mobject) else Text(corps, font_size=fs, color=ENCRE)
        ligne = VGroup(VGroup(l), c).arrange(RIGHT, buff=0.3)
        if ligne.width > largeur - 1.15:
            ligne.scale_to_fit_width(largeur - 1.15)
        cadre = RoundedRectangle(width=largeur, height=max(0.72, ligne.height + 0.28), corner_radius=0.1,
                                 stroke_color=ENCRE, stroke_width=3, fill_color=FOND_CARTE_L, fill_opacity=1)
        ligne.move_to(cadre).align_to(cadre.get_left() + RIGHT * 0.25, LEFT)
        return VGroup(cadre, ligne)

    def q_tete(self, question, choix):
        tete = VGroup(pastille_pause(0.34, ACCENT), Text("PAUSE · À TOI", font_size=30, color=ACCENT_FONCE, weight=BOLD))
        tete.arrange(RIGHT, buff=0.22)
        self.col(tete, 2.1)                        # sous le margouillat
        rebours = CompteAReboursClair(5).next_to(tete, RIGHT, buff=0.35)
        q = VGroup(*[x if isinstance(x, Mobject) else Text(x, font_size=32, color=ENCRE, weight=BOLD) for x in question])
        k = min([1.0] + [(BORD_X - XL) / x.width for x in q])     # toutes les lignes à la MÊME taille
        for x in q:
            x.scale(k)
        q.arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        self.col(q, 0)
        q.align_to(P(0, tete.get_bottom()[1] - 0.25), UP)
        cartes = VGroup(*[self.carte_choix(l, c) for l, c in zip("ABC", choix)]).arrange(DOWN, buff=0.16)
        self.col(cartes, 0)
        cartes.align_to(P(0, q.get_bottom()[1] - 0.3), UP)
        pause = self.col(Text("Mets pause, et choisis !", font_size=30, color=ACCENT_FONCE, weight=BOLD),
                         cartes.get_bottom()[1] - 0.42)
        return tete, q, cartes, pause, rebours

    def q_reponse(self, cartes, bonne, pause, rebours):
        b = cartes[bonne]
        anims = [b[0].animate.set_stroke(VERT_L, width=6).set_fill(FOND_JUSTE_L, 1), b[1][0].animate.set_color(VERT_L)]
        anims += [cartes[j].animate.set_opacity(0.3) for j in range(len(cartes)) if j != bonne]
        self.play(*anims, FadeOut(rebours), FadeOut(pause), run_time=0.25)
        ok = self.coche(VERT_L, 0.2).move_to(b[0].get_right() + LEFT * 0.35)
        self.play(b.animate.scale(1.12), Create(ok), run_time=0.25)
        self.play(b.animate.scale(1 / 1.12), ok.animate.scale(1 / 1.12, about_point=b.get_center()), run_time=0.25)
        return ok

    def ecran_question(self, cle, question, choix, bonne, extraits_q, lignes_reponse, figure=None,
                       croix=(), y_rep=None):
        """La question-pause d'ExpBase, avec en plus : une ligne de question dite en plusieurs fois
        (la ligne est un `dits(...)`, son extrait vaut None)."""
        t0 = self.nouvel_ecran(f"{cle}-question")
        tete, q, cartes, pause, rebours = self.q_tete(question, choix)
        self.au_mot("Question")
        self.play(FadeIn(tete, shift=DOWN * 0.2), run_time=0.4)
        bas = figure() if figure else 3.3
        for ligne, ext in zip(q, extraits_q):
            for e, part in (zip(ligne._etapes, ligne) if ext is None else [(ext, ligne)]):
                self.au_mot(e)
                self.play(FadeIn(part, shift=UP * 0.1), run_time=0.3)
        self.q_montrer_choix(cartes)
        self.q_pause(pause, rebours, f"{cle}-question", t0, bonne)
        self.dire(f"{cle}b-reponse")
        self.q_reponse(cartes, bonne, pause, rebours)
        y = (bas - 0.45) if y_rep is None else y_rep
        for it in lignes_reponse:
            mob = it[1]
            if getattr(mob, "_fixe", False):
                continue
            if mob.width > XL - 0.3 - GAUCHE:
                mob.scale_to_fit_width(XL - 0.3 - GAUCHE)
            mob.move_to(P(0, y - mob.height / 2)).align_to(P(GAUCHE, 0), LEFT)
            y -= mob.height + 0.28
        assert y > -3.75, f"{cle} : la réponse descend trop bas ({y:.2f})"
        for it in lignes_reponse:
            if it[1] is not None:
                self.montrer(it)
            for ext_c, k in croix:
                if ext_c == it[0]:
                    if it[1] is None:
                        self.au_mot(ext_c)
                    cx = Cross(cartes[k], stroke_color=ROUGE_L, stroke_width=5).scale(0.55)
                    self.play(Create(cx), run_time=0.3)
        self.attendre_voix(marge=0.8)

    # ── la page de garde ───────────────────────────────────────────────────
    def ecran_garde(self, extrait_titre, extraits_question, figure=None):
        """Titre, identité, question (à l'accent), l'échelle des ceintures ; `figure` :
        fonction qui pose un dessin à gauche (aucun nombre non dit)."""
        self.nouvel_ecran("00-garde")
        ech = echelle_ceintures(self.ceinture).move_to(P(0, 0)).align_to(P(0, -3.2), DOWN)
        noms = [n for n, _ in CEINTURES]
        for n, b in zip(noms, ech[0]):              # sur le papier : un contour à l'encre (la blanche se voit)
            b.set_stroke(ENCRE, width=1.5, opacity=1 if n == self.ceinture else 0.45)
        if self.ceinture in ("blanche", "jaune", "noire"):
            ech[1].set_color(ENCRE)
        self.add(_muet(ech))
        titre = Text(self.titre, font_size=50, color=ENCRE, weight=BOLD)
        if titre.width > TITRE_LARG:
            titre.scale_to_fit_width(TITRE_LARG)
        titre.to_edge(UP, buff=0.55)
        self.au_mot(extrait_titre)
        self.play(FadeIn(titre, shift=DOWN * 0.15), run_time=0.7)
        ident = _muet(self.t(self.identite, 26, GRIS_L).next_to(titre, DOWN, buff=0.18))
        self.play(FadeIn(ident), run_time=0.3)
        if figure:
            figure()
        lq = VGroup(*[x if isinstance(x, Mobject) else Text(x, font_size=38, color=ACCENT_FONCE, weight=BOLD)
                      for x in self.question_garde]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
        larg = 6.4 if figure else 11
        if lq.width > larg:
            lq.scale_to_fit_width(larg)
        lq.move_to(P(0, 0.2))
        if figure:
            lq.align_to(P(-0.2, 0), LEFT)
        for ligne, ext in zip(lq, extraits_question):
            self.au_mot(ext)
            self.play(FadeIn(ligne, shift=UP * 0.1), run_time=0.45)
        self.attendre_voix(marge=0.9)

    # ── ce que tu as appris (titre EN HAUT ET CENTRÉ) ──────────────────────
    def ecran_appris(self, points, fs=36, cle="10-finale"):
        self.nouvel_ecran(cle)
        self.au_mot("Ce que tu as appris")
        tit = Text("Ce que tu as appris", font_size=46, color=ENCRE, weight=BOLD).to_edge(UP, buff=0.45)
        trait = Line(LEFT * 1.8, RIGHT * 1.8, color=ACCENT, stroke_width=5).next_to(tit, DOWN, buff=0.14)
        self.play(FadeIn(tit, shift=DOWN * 0.15), Create(trait), run_time=0.7)
        rangs = VGroup()
        for ext, contenu in points:
            if isinstance(contenu, Mobject):
                corps = contenu
            else:
                morceaux = contenu.split("\n")
                corps = VGroup(*[self.t(s, fs) for s in morceaux]).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
                # interligne CONSTANT (ligne de base à ligne de base) : sans cela, une ligne sans jambage
                # se rapproche de la suivante. Ligne de base = bas du premier glyphe (s'il n'a pas de jambage).
                if len(morceaux) > 1 and not any(s[:1] in "gjpqyç(«,;" for s in morceaux):
                    pas = self.t("Éj", fs).height + 0.1
                    base = corps[0][0].get_bottom()[1]
                    for i, l in enumerate(corps):
                        l.shift(UP * (base - i * pas - l[0].get_bottom()[1]))
            rangs.add(VGroup(self.coche(VERT_L), corps).arrange(RIGHT, buff=0.3, aligned_edge=UP))
        rangs.arrange(DOWN, aligned_edge=LEFT, buff=0.42)
        if rangs.width > 11.0:
            rangs.scale_to_fit_width(11.0)
        if rangs.height > 5.0:
            rangs.scale_to_fit_height(5.0)
        rangs.move_to(P(0, -0.45))
        for (ext, _), r in zip(points, rangs):
            self.au_mot(ext) if isinstance(ext, str) else self.au_mot(*ext)
            self.play(Create(r[0]), FadeIn(r[1], shift=RIGHT * 0.2), run_time=0.45)
        self.attendre_voix(marge=0.8)

    # ── la fin du 26/11, sur le papier ─────────────────────────────────────
    def ecran_fin_lycee(self, voix="11-abonne"):
        self.nouvel_ecran(voix)
        entraine = Text("Entraîne-toi sur", font_size=46, color=ENCRE, weight=BOLD).move_to(P(0, 2.2))
        site = Text("eleveai.fr", font_size=62, color=ACCENT_FONCE, weight=BOLD).move_to(P(0, 1.1))
        cadre = SurroundingRectangle(site, color=ACCENT, buff=0.26, stroke_width=4, corner_radius=0.1)
        ytb = Text("ou sur YouTube", font_size=44, color=ENCRE).move_to(P(0, -0.5))
        poignee = _muet(Text("@eleveai974", font_size=48, color=ENCRE, weight=BOLD).move_to(P(0, -1.45)))
        self.au_mot("Entraîne-toi")
        self.play(FadeIn(entraine, shift=DOWN * 0.15), run_time=0.5)
        self.au_mot("éleveai")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.6)
        self.au_mot("ou sur YouTube")
        self.play(FadeIn(ytb, shift=UP * 0.15), run_time=0.4)
        self.au_mot("éleveai", n=2)
        self.play(GrowFromCenter(poignee), run_time=0.4)
        self.play(Indicate(poignee, color=ACCENT_FONCE, scale_factor=1.1), run_time=0.5)
        self.attendre_voix(marge=1.4)


# ── l'image d'essai du style (sans voix) ────────────────────────────────────

class EssaiStyleLycee(LyceeBase):
    metier = "Technicienne de l'eau"

    def construct(self):
        self.decor()
        tit = Text("Le débit de la pompe", font_size=44, color=ENCRE, weight=BOLD).to_edge(UP, buff=0.45)
        self.add(tit, Line(LEFT * 1.8, RIGHT * 1.8, color=ACCENT, stroke_width=5).next_to(tit, DOWN, buff=0.14))
        g = Graphe((0, 6.6), (0, 10), (-6.0, -2.9), (1.2, 2.2))
        f = lambda t: 6 * t - t * t  # noqa: E731
        rects = VGroup()
        for k in range(6):
            a, b = g.G(k, 0), g.G(k + 1, f(k))
            if f(k) > 0:
                rects.add(Polygon(a, P(b[0], a[1]), b, P(a[0], b[1]), fill_color=ACCENT, fill_opacity=0.2,
                                  stroke_color=ACCENT_FONCE, stroke_width=1.5))
        c = g.courbe(f, 0, 6, ENCRE, 5)
        self.add(rects, g.axes(sw=3, color=ENCRE), c, *[g.graduation(x, str(x), color=GRIS_L) for x in range(1, 7)])
        self.add(self.F("f(t)=6t-t^2", fs=34).move_to(g.G(5.6, 8.2)))
        tete, q, cartes, pause, rebours = self.q_tete(["Le volume vaut…"], [self.F("F(0)-F(6)", fs=32), self.F("F(6)+F(0)", fs=32), self.F("F(6)-F(0)", fs=32)])
        self.add(tete, q, cartes, rebours)
        b = cartes[2]
        b[0].set_stroke(VERT_L, width=6).set_fill(FOND_JUSTE_L, 1)
        self.add(self.coche(VERT_L, 0.2).move_to(b[0].get_right() + LEFT * 0.35))
        cartes[0].set_opacity(0.3)
        cartes[1].set_opacity(0.3)
        self.add(self.col(Text("L'arrivée moins le départ.", font_size=30, color=VERT_L, weight=BOLD), cartes.get_bottom()[1] - 0.45))
        self._margo.rotate(-115 * DEGREES).move_to(b[0].get_right() + RIGHT * 0.32 + UP * 0.25)
