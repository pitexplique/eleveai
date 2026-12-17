# python_commun.py
# EleveAI — Maths Tle spé — notion « Algorithmique et Python » (07/12/2026) : le socle du lot.
# Charte lycée (manim/CHARTE-LYCEE.md), fond ARDOISE (défaut de lycee_commun.py, rien à poser).
# Ce qu'il ajoute à LyceeBase :
#   · le CODE à l'écran (REGLES.md « Code Python à l'écran ») : Consolas, une ligne = un Text, l'indentation
#     rendue par un décalage (Text mange les espaces de tête), les mots-clés en bleu, le POINT décimal gardé ;
#   · la ligne surlignée (le programme qui « tourne »), le tableau de suivi, la console ;
#   · le défi « À toi de jouer » et sa correction, à l'encre ;
#   · PythonShort : le short 9:16 (4,5 × 8) sur la même ardoise, question 3 s, fin du 26/11.
# ⚠️ Audit de synchro : un nombre écrit avec un POINT (0.9) n'est jamais « dit » tel quel (la voix dit 0,9) :
#   ces lignes de code sont sans audit, et se montrent quand même au mot (calage vérifié sur les images).

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

__import__("os").environ.setdefault("MARGO_LYCEE", "dessin")  # série rendue avec le margouillat dessiné (07-08/12) : voir CHARTE-LYCEE.md
from lycee_commun import *  # noqa: E402,F401,F403
from lycee_commun import _muet  # noqa: E402

MOTS_CLES = ("def ", "for ", "while ", "if ", "elif ", "else", "return ", " in ", "range", "import ", "from ")
CODE_FOND = "#141e28" if STYLE_LYCEE == "ardoise" else "#ffffff"


class Code(VGroup):
    """Un bloc de code : `lignes` (indentation par espaces), police Consolas.
    `self.l[k]` = la k-ième ligne (un Text, ou un VGroup vide pour une ligne blanche).
    `numeros=True` : les numéros de ligne à gauche, en gris, comme les captures du bac (« Recopier et compléter
    les lignes 4, 5 et 6 ») ; `self.nums[k]`. Une ligne peut porter des POINTILLÉS (« while ........: ») :
    `remplir(k, src)` la remplace, au même endroit, par la ligne complétée."""

    def __init__(self, lignes, fs=30, larg=None, cadre=True, audit=False, numeros=False, **kw):
        super().__init__(**kw)
        self.fs, self.audit = fs, audit
        self.cw = Text("M" * 20, font="Consolas", font_size=fs).width / 20
        pas = Text("|", font="Consolas", font_size=fs).height * 1.25
        self.pas0 = pas
        self.src = list(lignes)
        self.l = VGroup(*[self._ligne(src, k) for k, src in enumerate(lignes)])
        self.nums = VGroup()
        if numeros:
            for k in range(len(lignes)):
                nb = Text(str(k + 1), font="Consolas", font_size=fs * 0.8, color=GRIS_L)
                nb.move_to(P(-1.5 * self.cw, -k * pas)).align_to(P(-1.1 * self.cw, 0), RIGHT)   # 07/12 : à -0,7 le « 1 » touchait « def »
                self.nums.add(_muet(nb))
            self.add(self.nums)
        self.add(self.l)
        self.k0 = 1.0
        self.pas = pas
        if larg and self.width > larg:
            self.k0 = larg / self.width
            self.scale(self.k0)
            self.pas = pas * self.k0
        if cadre:
            corps = VGroup(self.nums, self.l) if numeros else self.l
            self.cadre = RoundedRectangle(width=corps.width + 0.6, height=self.l.height + 0.5, corner_radius=0.12,
                                          stroke_color=GRIS_L, stroke_width=2, fill_color=CODE_FOND, fill_opacity=1)
            self.cadre.move_to(corps)
            self.add_to_back(self.cadre)
            _muet(self.cadre)

    def _ligne(self, src, k):
        cw, pas, fs = self.cw, self.pas0, self.fs
        n = len(src) - len(src.lstrip(" "))
        s = src.strip()
        if not s:
            return _muet(Dot(P(n * cw, -k * pas), radius=0.001, fill_opacity=0))
        # « | » en tête : un repère de MÊME hauteur sur toutes les lignes (ligne de base commune) et
        # centré dans sa case (monospace) : il donne la colonne. On le retire ensuite.
        m = Text("|" + s, font="Consolas", font_size=fs, color=ENCRE, disable_ligatures=True)
        plein = len(m) == 1 + len(s)          # les espaces sont-ils des glyphes ?
        assert plein or len(m) == 1 + len(s.replace(" ", "")), (s, len(m))
        g = (lambda i: 1 + i) if plein else (lambda i: 1 + len(s[:i].replace(" ", "")))
        for mo in re.finditer(r"\b(def|for|while|if|elif|else|return|in|range|import|from|print)\b", s):
            m[g(mo.start()):g(mo.start()) + len(mo.group())].set_color(EAU)
        for mo in re.finditer(r"\.{3,}", s):     # les pointillés à compléter : à l'accent
            m[g(mo.start()):g(mo.start()) + len(mo.group())].set_color(ACCENT)
        barre = m[0]
        m.shift(P((n - 0.5) * cw, -k * pas) - barre.get_center())
        m.remove(barre)
        m.add(Dot(barre.get_center(), radius=0.001, fill_opacity=0, stroke_width=0))   # m[-1] : le repère de la ligne
        m.g = g
        if not self.audit or ("." in s and any(c.isdigit() for c in s)):
            _muet(m)     # le code est une figure qu'on LIT (REGLES : « données d'une figure ») ; le point décimal n'est jamais dit
        return m

    def ligne_neuve(self, k, src, accent=None):
        """La ligne k réécrite (`src`), posée exactement à la place de l'ancienne ; `accent` : la sous-chaîne
        complétée, colorée à l'accent."""
        m = self._ligne(src, k)
        m.scale(self.k0, about_point=m[-1].get_center())
        m.shift(self.l[k][-1].get_center() - m[-1].get_center())
        if accent:
            s = src.strip()
            i = s.index(accent)
            m[m.g(i) - 1:m.g(i) - 1 + len(accent.replace(" ", "") if len(m) - 1 != len(s) else accent)].set_color(ACCENT)
        return m

    def barre(self, k, color=ACCENT):
        """Le surlignage de la ligne k (toute la largeur du cadre)."""
        m = self.l[k]
        larg = (self.cadre.width - 0.2) if hasattr(self, "cadre") else self.l.width + 0.3
        r = Rectangle(width=larg, height=self.pas * 0.92, stroke_width=0, fill_color=color, fill_opacity=0.22)
        r.move_to(P(self.get_x() if hasattr(self, "cadre") else self.l.get_x(), m[-1].get_y() if len(m) else m.get_y()))
        return _muet(r)


class PythonBase(LyceeBase):
    identite = "Algorithmique et Python · Maths Tle spé"

    # ── le code ────────────────────────────────────────────────────────────
    def code(self, lignes, fs=30, larg=None, cadre=True, audit=False, numeros=False):
        return Code(lignes, fs=fs, larg=larg, cadre=cadre, audit=audit, numeros=numeros)

    def taper(self, code, items, rt=0.35):
        """items : [(extrait, k), …] : la ligne k apparaît au mot (k peut être une liste)."""
        for ext, k in items:
            ks = k if isinstance(k, (list, tuple)) else [k]
            if ext:
                self.au_mot(*ext) if isinstance(ext, tuple) else self.au_mot(ext)
            self.play(*[FadeIn(code.l[j], shift=RIGHT * 0.12) for j in ks], run_time=rt)

    def surligner(self, code, k, ancien=None, color=ACCENT, rt=0.25):
        b = code.barre(k, color)
        if ancien is not None:
            self.play(Transform(ancien, b), run_time=rt)
            return ancien
        self.add(b)
        self.bring_to_back(b)
        self.bring_to_back(code.cadre)
        if getattr(self, "_fond", None) is not None:
            self.bring_to_back(self._fond)
        self.play(FadeIn(b), run_time=rt)
        return b

    def remplir(self, code, k, src, accent=None, rt=0.5):
        """Les pointillés de la ligne k se remplissent : la ligne devient `src` (au même endroit)."""
        neuve = code.ligne_neuve(k, src, accent)
        self.play(FadeOut(code.l[k], shift=UP * 0.08), FadeIn(neuve, shift=UP * 0.08), run_time=rt)
        self.remove(code.l[k])
        code.l.submobjects[k] = neuve
        code.src[k] = src
        return neuve

    def poser_code(self, code, avec_cadre=True):
        anims = []
        if hasattr(code, "cadre") and avec_cadre:
            anims.append(FadeIn(code.cadre))
        if len(code.nums):
            anims.append(FadeIn(code.nums))
        if anims:
            self.play(*anims, run_time=0.3)

    # ── le tableau de suivi ────────────────────────────────────────────────
    def tableau(self, entetes, nlignes, larg_col=1.7, haut=0.55, fs=28):
        """Une grille vide : `t.case(r, c)` = le centre d'une case (r = 0 : les en-têtes)."""
        nc = len(entetes)
        g = VGroup()
        L, H = nc * larg_col, (nlignes + 1) * haut
        g.add(Rectangle(width=L, height=H, stroke_color=GRIS_L, stroke_width=2, fill_color=CODE_FOND, fill_opacity=1))
        for c in range(1, nc):
            g.add(Line(P(-L / 2 + c * larg_col, H / 2), P(-L / 2 + c * larg_col, -H / 2), stroke_color=GRIS_L, stroke_width=1.5))
        for r in range(1, nlignes + 1):
            g.add(Line(P(-L / 2, H / 2 - r * haut), P(L / 2, H / 2 - r * haut), stroke_color=GRIS_L,
                       stroke_width=2.5 if r == 1 else 1, stroke_opacity=1 if r == 1 else 0.5))
        tete = VGroup(*[Text(e, font="Consolas", font_size=fs, color=EAU, weight=BOLD).move_to(P(-L / 2 + (c + 0.5) * larg_col, H / 2 - haut / 2))
                        for c, e in enumerate(entetes)])
        _muet(g)
        tab = VGroup(g, _muet(tete))
        tab.case = lambda r, c: tab[0][0].get_corner(UL) + RIGHT * (c + 0.5) * larg_col * tab.width / L + DOWN * (r + 0.5) * haut * tab.height / H
        tab.fs = fs
        return tab

    def valeur(self, tab, r, c, texte, color=ENCRE, audit=True):
        m = Text(texte, font="Consolas", font_size=tab.fs, color=color)
        m.move_to(tab.case(r, c))
        return m if audit else _muet(m)

    # ── la console ─────────────────────────────────────────────────────────
    def console(self, texte, fs=30, color=VERT_L):
        inv = _muet(Text(">>>", font="Consolas", font_size=fs, color=GRIS_L))
        val = Text(texte, font="Consolas", font_size=fs, color=color)
        ligne = VGroup(inv, val).arrange(RIGHT, buff=0.2)
        fond = _muet(RoundedRectangle(width=ligne.width + 0.6, height=ligne.height + 0.4, corner_radius=0.1,
                                      fill_color=CODE_FOND, fill_opacity=1, stroke_color=GRIS_L, stroke_width=2))
        ligne.move_to(fond)
        g = VGroup(fond, ligne)
        g.val = val
        return g

    # ── un titre d'écran court, à gauche du margouillat ────────────────────
    def tit(self, texte, extrait, fs=40):
        return self.titre_ecran(texte, extrait, fs=fs)

    # ── le défi et sa correction ───────────────────────────────────────────
    def ecran_defi(self, cle, lignes, figure=None, y0=2.0, x=-6.1):
        """lignes : [(extrait, mobjet)] posées l'une sous l'autre (à x), ou déjà placées (`_fixe`)."""
        t0 = self.nouvel_ecran(f"{cle}-defi")
        self.au_mot("À toi de jouer")
        tete = VGroup(pastille_pause(0.42, ACCENT), Text("À toi de jouer !", font_size=44, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.25)
        tete.to_edge(UP, buff=0.45).align_to(P(-6.1, 0), LEFT)
        self.play(FadeIn(tete, shift=DOWN * 0.2), run_time=0.45)
        if figure:
            figure()
        y = y0
        for ext, mob in lignes:
            if not getattr(mob, "_fixe", False):
                mob.move_to(P(0, y - mob.height / 2)).align_to(P(x, 0), LEFT)
                y -= mob.height + 0.3
        assert y > -2.2, f"{cle}-defi : trop de lignes ({y:.2f})"
        for it in lignes:
            if isinstance(it[1], Code):
                self.poser_code(it[1])
                self.taper(it[1], it[0] if isinstance(it[0], list) else [(it[0], list(range(len(it[1].l))))])
            else:
                self.montrer(it)
        pause = VGroup(pastille_pause(0.36, ACCENT), Text("Mets pause, et cherche !", font_size=34, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.22)
        pause.move_to(P(-1.0, -2.75))
        rebours = CompteAReboursClair(5).next_to(pause, RIGHT, buff=0.4)
        self.au_mot("Mets pause")
        self.play(FadeIn(pause, scale=0.8), FadeIn(rebours, scale=0.6), run_time=0.4)
        self.attendre_voix(marge=0.2)
        rebours.jouer(self)
        print(f"QUESTION {cle}-defi t={int(t0 // 60):02d}:{int(t0 % 60):02d} ({t0:.2f})", flush=True)
        self.wait(0.4)

    def ecran_correction(self, cle, lignes, x=-6.1, y0=1.9, titre="Correction"):
        self.nouvel_ecran(f"{cle}b-correction")
        tit = Text(titre, font_size=44, color=VERT_L, weight=BOLD).to_edge(UP, buff=0.45).align_to(P(x, 0), LEFT)
        self.au_mot("Correction")
        self.play(FadeIn(tit, shift=DOWN * 0.15), run_time=0.4)
        y = y0
        for ext, mob in lignes:
            if not getattr(mob, "_fixe", False):
                mob.move_to(P(0, y - mob.height / 2)).align_to(P(x, 0), LEFT)
                y -= mob.height + 0.28
        assert y > -3.3, f"{cle}b-correction : trop bas ({y:.2f})"
        self.montrer(*lignes)
        self.attendre_voix(marge=0.8)

    # ── l'écran « épisode suivant » ────────────────────────────────────────
    def ecran_suite(self, cle, extraits, lignes):
        self.nouvel_ecran(cle)
        g = VGroup(*lignes).arrange(DOWN, buff=0.3).move_to(P(0, 0.4))
        for m in g:
            if m.width > 11:
                m.scale_to_fit_width(11)
        self.montrer(*[(e, m) for e, m in zip(extraits, g)])
        self.attendre_voix(marge=0.8)


# ═══════════════════════════════════════════════════════════════════════════
# Le SHORT 9:16 sur l'ardoise
# ═══════════════════════════════════════════════════════════════════════════

LS = 3.9          # largeur utile du short (cadre 4,5 ; marge 3 % de chaque côté, et un peu plus)


class PythonShort(PythonBase):
    titre_short = ""

    def __init__(self, **kwargs):
        config.frame_height = 8.0
        config.frame_width = 4.5
        super().__init__(**kwargs)

    def decor(self):
        self.camera.background_color = PAPIER
        if getattr(self, "_fond", None) is None:
            self._fond = fond_papier()
        self.add(self._fond)
        if getattr(self, "_margo", None) is None:
            self._margo = margouillat(0.8).rotate(MARGO_ANGLE).move_to(P(1.67, 3.5))   # 1,55 : la queue touchait les ceintures (HD 07/12)
        self.add(self._margo)
        self.bring_to_front(self._margo)

    def cap(self, m, larg=LS):
        if m.width > larg:
            m.scale_to_fit_width(larg)
        return m

    def tt(self, texte, fs=30, color=ENCRE, bold=False, larg=LS):
        return self.cap(Text(texte, font_size=fs, color=color, weight=BOLD if bold else NORMAL), larg)

    def entete(self):
        """Le titre du short et l'échelle des ceintures, en haut (sous le margouillat à droite)."""
        tit = self.tt(self.titre_short, 30, ENCRE, True, larg=3.0).move_to(P(-0.4, 3.45))
        ech = echelle_ceintures(self.ceinture).scale_to_fit_width(3.3).move_to(P(0, 2.81)).align_to(P(-1.95, 0), LEFT)  # 3,6 centrée : brune et noire sous le margouillat (HD 07/12)
        for b in ech[0]:
            b.set_stroke(ENCRE, width=1.2, opacity=0.6)
        if self.ceinture in ("blanche", "jaune", "noire"):
            ech[1].set_color(ENCRE)
        self.add(_muet(tit), _muet(ech))
        return VGroup(tit, ech)

    def nouvel_ecran_short(self, cle, garder=()):
        """Le short ne vide pas l'écran entre deux clips : on retire ce qu'on ne garde pas."""
        self.dire(cle)
        return self.renderer.time

    def cartes_short(self, choix, fs=30):
        cartes = VGroup(*[self.carte_choix(l, c, largeur=LS, fs=fs) for l, c in zip("ABC", choix)]).arrange(DOWN, buff=0.14)
        return cartes

    def q_reponse(self, cartes, bonne, pause, rebours):
        """Celle de LyceeBase, grossie à 1,05 seulement : à 1,12, une carte de 3,9 sort du cadre de 4,5 (BORD)."""
        b = cartes[bonne]
        anims = [b[0].animate.set_stroke(VERT_L, width=6).set_fill(FOND_JUSTE_L, 1), b[1][0].animate.set_color(VERT_L)]
        anims += [cartes[j].animate.set_opacity(0.3) for j in range(len(cartes)) if j != bonne]
        self.play(*anims, FadeOut(rebours), FadeOut(pause), run_time=0.25)
        ok = self.coche(VERT_L, 0.2).move_to(b[0].get_right() + LEFT * 0.35)
        self.play(b.animate.scale(1.05), Create(ok), run_time=0.25)
        self.play(b.animate.scale(1 / 1.05), ok.animate.scale(1 / 1.05, about_point=b.get_center()), run_time=0.25)
        return ok

    def question_short(self, cle, t0, cartes, bonne, y_tete):
        """La question-pause du short : tête + rebours de 3 s, cartes dites une à une."""
        tete = VGroup(pastille_pause(0.26, ACCENT), Text("Question !", font_size=30, color=ACCENT_FONCE, weight=BOLD)).arrange(RIGHT, buff=0.16)
        rebours = CompteAReboursClair(3, r=0.26, fs=26)
        VGroup(tete, rebours).arrange(RIGHT, buff=0.35).move_to(P(0, y_tete))
        self.au_mot("Question")
        self.play(FadeIn(tete, shift=DOWN * 0.15), run_time=0.35)
        self.q_montrer_choix(cartes)
        pause = self.tt("Mets pause, et choisis !", 28, ACCENT_FONCE, True).next_to(cartes, DOWN, buff=0.25)
        self.au_mot("Mets pause")
        self.play(FadeIn(pause, scale=0.8), FadeIn(rebours, scale=0.6), run_time=0.35)
        self.attendre_voix(marge=0.2)
        rebours.jouer(self)
        print(f"QUESTION {cle} t={int(t0 // 60):02d}:{int(t0 % 60):02d} ({t0:.2f}) reponse={bonne}", flush=True)
        return tete, pause, rebours

    def appel_commentaire(self, y):
        self.au_mot("Réponds en commentaire")
        appel = self.tt("Réponds en commentaire !", 32, VERT_L, True).move_to(P(0, y))
        self.play(FadeIn(appel, scale=0.7), run_time=0.4)
        self.insister(appel, 1.08)
        return appel

    def fin_short(self, voix, a_effacer):
        for m in a_effacer:
            m.clear_updaters()
        self.dire(voix)
        self.play(FadeOut(VGroup(*a_effacer)), run_time=0.3)
        entraine = self.tt("Entraîne-toi sur", 36, ENCRE, True).move_to(P(0, 2.0))
        site = self.tt("eleveai.fr", 50, ACCENT_FONCE, True).move_to(P(0, 1.05))
        cadre = SurroundingRectangle(site, color=ACCENT, buff=0.2, stroke_width=3, corner_radius=0.1)
        ytb = self.tt("ou sur YouTube", 34, ENCRE).move_to(P(0, -0.3))
        poignee = _muet(self.tt("@eleveai974", 40, ENCRE, True).move_to(P(0, -1.15)))
        self.au_mot("Entraîne-toi")
        self.play(FadeIn(entraine, shift=DOWN * 0.15), run_time=0.4)
        self.au_mot("éleveai")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.5)
        self.au_mot("ou sur YouTube")
        self.play(FadeIn(ytb, shift=UP * 0.15), run_time=0.4)
        self.au_mot("éleveai", n=2)
        self.play(GrowFromCenter(poignee), run_time=0.4)
        self.play(Indicate(poignee, color=ACCENT_FONCE, scale_factor=1.1), run_time=0.5)
        self.attendre_voix(marge=1.0)
