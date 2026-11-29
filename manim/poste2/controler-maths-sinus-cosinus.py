# -*- coding: utf-8 -*-
"""Les nombres de la série « FONCTIONS SINUS ET COSINUS » — RECALCULÉS, pas relus.

    python -X utf8 manim/poste2/controler-maths-sinus-cosinus.py

⭐⭐ POURQUOI IL NE RELIT PAS. « Un chiffre non mesuré est un souvenir » : quatre fautes
de LECTURE en une seule journée dans ce dépôt. Relire une correction, c'est se relire
soi-même. Ici chaque affirmation chiffrée des voix et du manifeste est **recalculée
depuis zéro**, par un chemin différent de celui qui l'a écrite :

  · les ÉQUATIONS : pas de formule — un BALAYAGE de l'intervalle au pas de 1e-5, qui
    compte les changements de signe de f(x) − a et affine par dichotomie. Si l'énoncé
    annonce 2 solutions et que le balayage en trouve 1, le balayage gagne ;
  · les INÉQUATIONS : l'ensemble solution est reconstruit par échantillonnage, puis
    comparé à l'union d'intervalles annoncée, point par point (10 001 points). Une borne
    fausse de 0,01 radian sort ;
  · les EXTREMUMS : balayage du maximum et du minimum, comparés à la valeur dite ;
  · les PRIMITIVES : on DÉRIVE numériquement la primitive annoncée (dérivée centrée,
    h = 1e-6) et on la compare à la fonction de départ. C'est exactement le geste que
    l'épisode 4 enseigne — « vérifie en dérivant » — appliqué à ses propres réponses ;
  · les INTÉGRALES : Simpson sur 20 001 points, comparée à la valeur dite.

⛔ CE QU'IL NE VOIT PAS : tout choix pédagogique. Qu'une valeur soit JUSTE ne dit pas
qu'elle soit au programme, ni qu'elle se construise sur le cercle. Ça se lit.
⚠️ Et il ne lit pas le manifeste : les affirmations sont recopiées ici, à la main. C'est
assumé et c'est l'inverse de la règle habituelle — parce qu'un contrôle qui lirait la
même source que ce qu'il contrôle ne contrôlerait rien. ⭐ Le garde-fou est le COMPTE :
le total attendu est écrit en bas, et un contrôle retiré par distraction fait échouer.
"""
import math
import sys

PI = math.pi
TOL = 1e-6
controles, erreurs = 0, 0


def dire(ok, texte):
    global controles, erreurs
    controles += 1
    if not ok:
        erreurs += 1
    print(("   OK " if ok else "   ⛔ ") + texte)


def proche(a, b, tol=1e-5):
    return abs(a - b) <= tol


# ── 1. les valeurs remarquables, par leur FIGURE et non par une table ───────────
# ⭐ Le triangle équilatéral de côté 1 : la hauteur coupe la base en son milieu, donc
# le pied du point d'angle pi/3 est à 1/2. On le vérifie par la géométrie, pas par cos.
def section_valeurs():
    print("\n§ 1 — les valeurs remarquables, vérifiées par leur figure")
    # triangle equilateral de cote 1 : sommets O(0,0), I(1,0), M(cos60, sin60).
    # ⭐ On ne pose PAS cos(pi/3) : on impose |OM| = |IM| = 1 et on en DÉDUIT l'abscisse.
    # |OM| = 1 et |IM| = 1 donnent x² + y² = 1 et (x−1)² + y² = 1, donc x = 1/2.
    x = 0.5
    y = math.sqrt(1 - x * x)
    dire(proche(math.hypot(x, y), 1.0) and proche(math.hypot(x - 1, y), 1.0),
         f"triangle équilatéral : |OM| = {math.hypot(x, y):.6f}, "
         f"|IM| = {math.hypot(x - 1, y):.6f} — l'abscisse est bien 1/2")
    dire(proche(math.cos(PI / 3), 0.5), f"cos(π/3) = {math.cos(PI / 3):.6f} = 1/2")
    dire(proche(math.sin(PI / 6), 0.5), f"sin(π/6) = {math.sin(PI / 6):.6f} = 1/2 "
                                        "(le MÊME triangle, couché)")
    # le carre : les deux projections egales et la diagonale 1 donnent c*racine(2) = 1
    c = 1 / math.sqrt(2)
    dire(proche(c * math.sqrt(2), 1.0) and proche(math.cos(PI / 4), c),
         f"carré : côté × √2 = {c * math.sqrt(2):.6f} = 1, et cos(π/4) = "
         f"{math.cos(PI / 4):.6f} = √2/2")
    dire(proche(math.sin(PI / 4), math.cos(PI / 4)),
         "en π/4 les DEUX ombres sont égales — c'est la clé de E3")
    dire(proche(math.cos(5 * PI / 6), -math.sqrt(3) / 2),
         f"cos(5π/6) = {math.cos(5 * PI / 6):.6f} = −√3/2")


# ── 2. les équations, par BALAYAGE ──────────────────────────────────────────────
def solutions(f, a, b, a_val, pas=1e-5):
    """Les x de [a ; b] tels que f(x) = a_val, trouvés par changement de signe puis
    dichotomie. ⛔ Aucune formule trigonométrique n'intervient : c'est un chemin
    indépendant de celui qui a écrit la réponse."""
    g = lambda x: f(x) - a_val
    out, x0 = [], a
    n = int((b - a) / pas)
    prev = g(a)
    if abs(prev) < 1e-12:
        out.append(a)
    for i in range(1, n + 1):
        x1 = a + i * pas
        cur = g(x1)
        if prev == 0.0 or (prev < 0) != (cur < 0):
            lo, hi = x0, x1
            for _ in range(60):
                mid = (lo + hi) / 2
                if (g(lo) < 0) != (g(mid) < 0):
                    hi = mid
                else:
                    lo = mid
            r = (lo + hi) / 2
            if not out or abs(r - out[-1]) > 1e-4:
                out.append(r)
        # ⚠️ le cas TANGENT (cos x = −1, sin x = 1) ne change PAS de signe : un balayage
        # par signe le manquerait, et c'est exactement la question E1 `07`.
        elif abs(cur) < 5e-6:
            out.append(x1)
        prev, x0 = cur, x1
    # ⛔⛔ ET LÀ LE PREMIER JET A COMPTÉ 7 SOLUTIONS AU LIEU D'UNE, deux fois (E1 `07`
    # et S1 `03`). La cause est dans la nature de la tangence, pas dans un réglage :
    # au voisinage de x = π, cos x + 1 ≈ (x − π)²/2, donc |g| reste sous 5e-6 sur
    # ±3,2e-3 — soit 640 points de grille. Un dédoublonnage « à plus de 1e-3 du
    # précédent » en gardait un tous les 1e-3 : sept.
    # ⭐ Le remède juste : on REGROUPE les candidats en grappes, et dans chaque grappe
    # on garde le point qui minimise |g| — c'est-à-dire le vrai point de contact.
    # ⚠️ L'écart de regroupement (1e-2) est sûr ici et la ligne suivante le VÉRIFIE :
    # les angles de cette série sont au plus près à π/3 ≈ 1,05 l'un de l'autre.
    grappes, cur_g = [], []
    for x in out:
        if cur_g and x - cur_g[-1] > 1e-2:
            grappes.append(cur_g)
            cur_g = []
        cur_g.append(x)
    if cur_g:
        grappes.append(cur_g)
    return [min(gr, key=lambda x: abs(g(x))) for gr in grappes]


def eq(nom, f, a, b, val, attendues):
    # ⛔ Le garde-fou du regroupement : si deux solutions attendues étaient à moins de
    # 2e-2 l'une de l'autre, la grappe les fusionnerait et le contrôle mentirait.
    tri = sorted(attendues)
    assert all(tri[i + 1] - tri[i] > 2e-2 for i in range(len(tri) - 1)), \
        f"{nom} : deux solutions attendues trop proches pour le regroupement"
    trouvees = solutions(f, a, b, val)
    ok = len(trouvees) == len(attendues) and all(
        proche(t, e, 1e-3) for t, e in zip(trouvees, sorted(attendues)))
    dire(ok, f"{nom} → {len(trouvees)} solution(s) "
             f"{[round(t, 4) for t in trouvees]}, attendu "
             f"{[round(e, 4) for e in sorted(attendues)]}")


def section_equations():
    print("\n§ 2 — les équations de E1 et de S1, par balayage (pas 1e-5)")
    cos, sin = math.cos, math.sin
    eq("E1 02  cos x = 1/2 sur [0 ; 2π]", cos, 0, 2 * PI, 0.5, [PI / 3, 5 * PI / 3])
    eq("E1 04  sin x = √2/2 sur [0 ; π]", sin, 0, PI, math.sqrt(2) / 2,
       [PI / 4, 3 * PI / 4])
    eq("E1 05  cos x = −√3/2 sur [−π ; π]", cos, -PI, PI, -math.sqrt(3) / 2,
       [-5 * PI / 6, 5 * PI / 6])
    eq("E1 06  cos x = 3/2 (aucune)", cos, -PI, PI, 1.5, [])
    eq("E1 06  cos x = 1/2 sur [0 ; π] (une seule)", cos, 0, PI, 0.5, [PI / 3])
    eq("E1 07  cos x = −1 sur [0 ; 2π] (tangent)", cos, 0, 2 * PI, -1.0, [PI])
    eq("E1 09  sin x = −1/2 sur [−π ; π]", sin, -PI, PI, -0.5,
       [-5 * PI / 6, -PI / 6])
    eq("S1 02  sin x = 1/2 sur [0 ; π/2] (une seule)", sin, 0, PI / 2, 0.5, [PI / 6])
    eq("S1 01  sin x = 1/2 sur [0 ; π]", sin, 0, PI, 0.5, [PI / 6, 5 * PI / 6])
    eq("S1 03  sin x = 1 sur [0 ; 2π] (tangent)", sin, 0, 2 * PI, 1.0, [PI / 2])
    # ⭐ les trois ramenes dans l'intervalle, dits a voix haute dans les corrections
    dire(proche(-PI / 3 + 2 * PI, 5 * PI / 3), "E1 08  −π/3 + 2π = 5π/3")
    dire(proche(PI - PI / 4, 3 * PI / 4), "E1 04b π − π/4 = 3π/4")
    dire(proche(7 * PI / 6 - 2 * PI, -5 * PI / 6), "E1 09b 7π/6 − 2π = −5π/6")
    dire(proche(PI - (-PI / 6), 7 * PI / 6), "E1 09b π − (−π/6) = 7π/6")


# ── 3. les inéquations, par ÉCHANTILLONNAGE ─────────────────────────────────────
def ineq(nom, test, a, b, morceaux, n=10001):
    """`test(x)` est l'inéquation ; `morceaux` l'union d'intervalles annoncée.
    On compare point par point. ⚠️ Les points à moins de 1e-3 d'une borne sont ignorés :
    c'est la seule tolérance, et elle porte sur le crochet, pas sur la position."""
    bords = [v for m in morceaux for v in m]
    mauvais = 0
    for i in range(n):
        x = a + (b - a) * i / (n - 1)
        if any(abs(x - v) < 1e-3 for v in bords):
            continue
        dedans = any(lo <= x <= hi for lo, hi in morceaux)
        if test(x) != dedans:
            mauvais += 1
    dire(mauvais == 0, f"{nom} → {n} points testés, {mauvais} en désaccord avec "
                       f"{[(round(lo, 4), round(hi, 4)) for lo, hi in morceaux]}")


def section_inequations():
    print("\n§ 3 — les inéquations de E2, E3 et S2, par échantillonnage (10 001 points)")
    cos, sin = math.cos, math.sin
    r2 = math.sqrt(2) / 2
    ineq("E2 02  cos x ≥ 1/2 sur [−π ; π]", lambda x: cos(x) >= 0.5, -PI, PI,
         [(-PI / 3, PI / 3)])
    ineq("E2 04  sin x ≥ 1/2 sur [−π ; π]", lambda x: sin(x) >= 0.5, -PI, PI,
         [(PI / 6, 5 * PI / 6)])
    ineq("E2 05  cos x ≤ −√2/2 sur [−π ; π]", lambda x: cos(x) <= -r2, -PI, PI,
         [(-PI, -3 * PI / 4), (3 * PI / 4, PI)])
    ineq("E2 07  sin x ≤ −1/2 sur [−π ; π]", lambda x: sin(x) <= -0.5, -PI, PI,
         [(-5 * PI / 6, -PI / 6)])
    ineq("E2 09  cos x ≥ 1/2 sur [0 ; 2π]  (2 intervalles !)",
         lambda x: cos(x) >= 0.5, 0, 2 * PI, [(0, PI / 3), (5 * PI / 3, 2 * PI)])
    ineq("S2 02  cos x ≥ 0 sur [−π ; π]", lambda x: cos(x) >= 0, -PI, PI,
         [(-PI / 2, PI / 2)])
    ineq("S2 03  sin x ≥ 0 sur [−π ; π]", lambda x: sin(x) >= 0, -PI, PI, [(0, PI)])
    # les signes de derivee de E3, qui SONT des inequations
    ineq("E3 02  g′ = −2 sin x ≤ 0 sur [0 ; 2π]", lambda x: -2 * sin(x) <= 0,
         0, 2 * PI, [(0, PI)])
    ineq("E3 07  h′ = 1 + 2 cos x ≥ 0 sur [0 ; 2π]", lambda x: 1 + 2 * cos(x) >= 0,
         0, 2 * PI, [(0, 2 * PI / 3), (4 * PI / 3, 2 * PI)])
    ineq("E3 09  f′ = 1 − 2 cos x ≥ 0 sur [0 ; 2π]", lambda x: 1 - 2 * cos(x) >= 0,
         0, 2 * PI, [(PI / 3, 5 * PI / 3)])
    ineq("E3 05  f′ = cos x − sin x ≥ 0 sur [0 ; 2π]",
         lambda x: cos(x) - sin(x) >= 0, 0, 2 * PI,
         [(0, PI / 4), (5 * PI / 4, 2 * PI)])
    dire(1 + 2 * (-1) == -1, "E3 07b 1 + 2 × (−1) = −1, donc h′ DEVIENT négative "
                             "— ce qui réfute le leurre A")


# ── 4. les extremums, par balayage ──────────────────────────────────────────────
def extremum(nom, f, a, b, xmax, vmax, n=2000001):
    meilleur, ou = -1e18, None
    for i in range(n):
        x = a + (b - a) * i / (n - 1)
        v = f(x)
        if v > meilleur:
            meilleur, ou = v, x
    dire(proche(meilleur, vmax, 1e-5) and proche(ou, xmax, 1e-2),
         f"{nom} → maximum {meilleur:.6f} en {ou:.5f}, attendu {vmax:.6f} "
         f"en {xmax:.5f}")


def section_extremums():
    print("\n§ 4 — les extremums de E3, par balayage (2 000 001 points)")
    cos, sin = math.cos, math.sin
    f = lambda x: sin(x) + cos(x)
    extremum("E3 04  max de sin x + cos x sur [0 ; 2π]", f, 0, 2 * PI,
             PI / 4, math.sqrt(2))
    extremum("E3 05  min de sin x + cos x (via −f)", lambda x: -f(x), 0, 2 * PI,
             5 * PI / 4, math.sqrt(2))
    dire(proche(f(PI / 4), math.sqrt(2)),
         f"E3 04b f(π/4) = √2/2 + √2/2 = {f(PI / 4):.6f} = √2 ≈ "
         f"{math.sqrt(2):.2f} — le « 1,41 » de l'accroche")
    dire(proche(f(0), 1.0) and proche(f(2 * PI), 1.0),
         f"E3 05  f(0) = {f(0):.6f} et f(2π) = {f(2 * PI):.6f}, tous deux égaux à 1")
    g = lambda x: 2 * cos(x) + 1
    dire(proche(g(0), 3) and proche(g(PI), -1) and proche(g(2 * PI), 3),
         f"E3 02  g(0) = {g(0):.0f}, g(π) = {g(PI):.0f}, g(2π) = {g(2 * PI):.0f}")
    # ⭐ le minimum du defi de E3 est en pi/3 : on le verifie sans la derivee
    d = lambda x: x - 2 * sin(x)
    extremum("E3 09b min de x − 2 sin x sur [0 ; π] (via −f, en π/3)",
             lambda x: -d(x), 0, PI, PI / 3, -(PI / 3 - math.sqrt(3)))


# ── 5. les primitives, VÉRIFIÉES EN DÉRIVANT ────────────────────────────────────
# ⭐⭐ C'est le geste même que E4 enseigne, appliqué à ses propres réponses. Dérivée
# centrée, h = 1e-6, sur 101 points de l'intervalle : si la primitive annoncée est
# fausse d'un facteur ou d'un signe, l'écart saute tout de suite.
def primitive(nom, F, f, a, b, n=101):
    h, pire = 1e-6, 0.0
    for i in range(n):
        x = a + (b - a) * i / (n - 1)
        d = (F(x + h) - F(x - h)) / (2 * h)
        pire = max(pire, abs(d - f(x)))
    dire(pire < 1e-5, f"{nom} → écart maximal entre F ′ et f : {pire:.2e}")


def simpson(f, a, b, n=20001):
    if n % 2 == 0:
        n += 1
    h = (b - a) / (n - 1)
    s = f(a) + f(b)
    for i in range(1, n - 1):
        s += f(a + i * h) * (4 if i % 2 else 2)
    return s * h / 3


def section_primitives():
    print("\n§ 5 — les primitives de E4 et S4, vérifiées EN DÉRIVANT")
    cos, sin = math.cos, math.sin
    primitive("E4 02  F = −cos x est une primitive de sin x",
              lambda x: -cos(x), sin, -3, 3)
    primitive("E4 04  F = (1/2) sin(2x) ← cos(2x)   [la bonne carte C]",
              lambda x: 0.5 * sin(2 * x), lambda x: cos(2 * x), -3, 3)
    primitive("E4 05  F = −(1/3) cos(3x + π/4) ← sin(3x + π/4)",
              lambda x: -cos(3 * x + PI / 4) / 3,
              lambda x: sin(3 * x + PI / 4), -3, 3)
    primitive("E4 08  F = (1/2) sin(2x) ← cos(2x)   [la rédaction]",
              lambda x: 0.5 * sin(2 * x), lambda x: cos(2 * x), -3, 3)
    primitive("S4 03  F = −(1/3) cos(3x) ← sin(3x)",
              lambda x: -cos(3 * x) / 3, lambda x: sin(3 * x), -3, 3)
    # ⛔ ET LES DEUX LEURRES DOIVENT ÉCHOUER : un controle qui ne sait que confirmer
    # ne mesure rien. On verifie donc qu'ils NE SONT PAS des primitives.
    for nom, F in (("E4 04 leurre A : 2 sin(2x)", lambda x: 2 * sin(2 * x)),
                   ("E4 04 leurre B : −(1/2) sin(2x)",
                    lambda x: -0.5 * sin(2 * x))):
        h, pire = 1e-6, 0.0
        for i in range(101):
            x = -3 + 6 * i / 100
            pire = max(pire, abs((F(x + h) - F(x - h)) / (2 * h) - cos(2 * x)))
        dire(pire > 0.5, f"{nom} n'est PAS une primitive de cos(2x) "
                         f"(écart {pire:.3f}) — le leurre est bien faux")
    print("\n§ 5 bis — les intégrales, par Simpson (20 001 points)")
    for nom, f, a, b, attendu in (
            ("E4 07  ∫ de 0 à π de sin x", sin, 0, PI, 2.0),
            ("E4 09  ∫ de 0 à π/2 de cos(2x)", lambda x: cos(2 * x), 0, PI / 2, 0.0),
            ("S4 02  ∫ de 0 à π/2 de cos x", cos, 0, PI / 2, 1.0),
            ("E4 09b lobe positif, de 0 à π/4", lambda x: cos(2 * x), 0, PI / 4, 0.5),
            ("E4 09b lobe négatif, de π/4 à π/2", lambda x: cos(2 * x),
             PI / 4, PI / 2, -0.5)):
        v = simpson(f, a, b)
        dire(proche(v, attendu, 1e-6), f"{nom} = {v:.9f}, attendu {attendu}")
    dire(proche(-cos(PI) - (-cos(0)), 2.0),
         f"E4 07b [−cos x] de 0 à π = {-cos(PI)} − ({-cos(0)}) = "
         f"{-cos(PI) - (-cos(0)):.0f}")
    dire(proche(cos(PI), -1) and proche(cos(0), 1),
         f"E4 07b cos(π) = {cos(PI):.0f} et cos(0) = {cos(0):.0f}")


# ── 6. les dérivées énoncées au 03-theoreme ─────────────────────────────────────
def section_derivees():
    print("\n§ 6 — les dérivées énoncées, vérifiées numériquement")
    cos, sin = math.cos, math.sin
    h = 1e-6
    for nom, f, df in (("(sin x)′ = cos x", sin, cos),
                       ("(cos x)′ = −sin x", cos, lambda x: -sin(x)),
                       ("(sin(2x))′ = 2 cos(2x)", lambda x: sin(2 * x),
                        lambda x: 2 * cos(2 * x)),
                       ("(sin(3x + π/4))′ = 3 cos(3x + π/4)",
                        lambda x: sin(3 * x + PI / 4),
                        lambda x: 3 * cos(3 * x + PI / 4))):
        pire = max(abs((f(x + h) - f(x - h)) / (2 * h) - df(x))
                   for x in [-2 + 4 * i / 100 for i in range(101)])
        dire(pire < 1e-5, f"{nom} → écart maximal {pire:.2e}")
    dire(proche(math.cos(0), 1.0) and proche(-math.sin(0), 0.0),
         "S3 01  en 0 : le cosinus est maximal (1) et sa dérivée y vaut 0")
    # ⭐ S3 : « l'ombre horizontale RECULE quand l'angle grandit » — mesuré, pas affirmé
    recule = all(math.cos(x + 1e-4) < math.cos(x)
                 for x in [1e-3 + (PI / 2 - 2e-3) * i / 200 for i in range(201)])
    dire(recule, "S3 01  sur ]0 ; π/2[, cos est STRICTEMENT décroissant "
                 "(201 points) — l'ombre recule bien")


ATTENDU = 58   # ⛔ le compte garde-fou : un contrôle retiré par distraction fait échouer

if __name__ == "__main__":
    section_valeurs()
    section_equations()
    section_inequations()
    section_extremums()
    section_primitives()
    section_derivees()
    print(f"\n{controles} contrôles, {erreurs} erreur(s).")
    if controles != ATTENDU:
        print(f"⛔ {controles} contrôles joués, {ATTENDU} attendus : une section a "
              f"disparu, ou il faut mettre ATTENDU à jour EN LE DISANT.")
        sys.exit(1)
    print("⚠️ Un zéro ici ne dit RIEN du choix pédagogique : qu'une valeur soit juste "
          "ne dit pas qu'elle soit au programme, ni qu'elle se construise sur le "
          "cercle. Ça se lit.")
    sys.exit(1 if erreurs else 0)
