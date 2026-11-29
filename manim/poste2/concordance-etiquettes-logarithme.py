# -*- coding: utf-8 -*-
"""L'ÉTIQUETTE AFFICHÉE DIT-ELLE LA MÊME CHOSE QUE LA VALEUR DESSINÉE ?
Série « fonction logarithme népérien », Tle spé. Recopié de
`concordance-etiquettes-trigo.py` — convention terminale : on recopie, on ne modifie
pas l'instrument d'une série déjà servie.

⭐⭐ LE TROU QU'IL FERME, ET IL N'EST PAS CELUI DE `controler-maths-logarithme.py`.
Celui-là recalcule 420 affirmations — mais ses valeurs sont RECOPIÉES À LA MAIN depuis
les scènes. Il vérifie donc que « ces valeurs-là sont justes », jamais que « ces
valeurs-là sont bien celles que les scènes dessinent ». Un `m_valeur_axe(M, "x", 2, "3")`
passe au vert chez lui, passe au vert au dry run (rien ne dépasse), passe au vert à
l'audit (le nombre est marqué `lettres`) — et arrive à l'élève comme une faute du prof.

Ici on lit les SCÈNES, par l'AST. Trois familles de paires (valeur dessinée, étiquette
écrite) dans cette série :
  · `m_pt_nomme(M, x, y, "(x ; y)")`   — un point et son nom ;
  · `m_valeur_axe(M, axe, v, "v")`     — une valeur posée sur un axe ;
  · `plan_axes(..., grad_x=((v, "v"),))` — une graduation qui porte un texte.

⭐ LA TOLÉRANCE SUIT LA PRÉCISION AFFICHÉE, et ce n'est pas une facilité : la série
écrit « 1,10 » pour ln 3 = 1,0986. Une étiquette à deux décimales est comparée à
±0,005, une étiquette entière à ±1e-6. ⛔ Une tolérance fixe aurait soit crié sur
l'arrondi légitime, soit laissé passer un écart réel sur un entier.

⚠️ CE QU'IL NE VOIT PAS : les étiquettes d'un `tab_variations` (elles n'ont pas de
valeur Python en face — ce sont des textes), et tout ce qui est écrit dans un
`self.t(...)` libre. Ça, c'est la passe d'arithmétique et la planche.

    python -X utf8 manim/poste2/concordance-etiquettes-logarithme.py
    python -X utf8 manim/poste2/concordance-etiquettes-logarithme.py --etalon
"""
import ast
import io
import math
import pathlib
import re
import sys

E = math.e
PI = math.pi
RACINE = pathlib.Path(__file__).resolve().parents[2]
SCENES = sorted((RACINE / "manim/scripts/terminale").glob("ln_*.py"))

# position de la valeur et de l'étiquette dans les arguments positionnels
#   m_pt_nomme(self, M, x, y, texte, …)   -> args[1], args[2], args[3]
#   m_valeur_axe(self, M, axe, v, texte)  -> args[2], args[3]
POINTS = {"m_pt_nomme"}
VALEURS = {"m_valeur_axe"}
GRADUATIONS = {"grad_x", "grad_y"}

UNITES = ("m²", "m2", " m", "€", "%")


def lire_etiquette(s):
    """« 1,10 », « e », « 1/e », « ln 2 », « 500 € », « 1 000 000 m » -> (valeur, tol).

    Rend None quand l'étiquette n'est pas un nombre (« +∞ », « x », « ln »). ⭐ La
    seconde composante est la TOLÉRANCE déduite du nombre de décimales écrites : c'est
    ce qui autorise « 1,10 » pour 1,0986 sans autoriser « 2 » pour 3."""
    t = s.strip()
    for u in UNITES:
        if t.endswith(u):
            t = t[: -len(u)].strip()
    t = t.replace(" ", "").replace(" ", "").replace(" ", "")
    t = t.replace("−", "-").replace("–", "-")
    if not t or t in ("+∞", "-∞", "∞"):
        return None
    signe = 1.0
    while t[:1] == "-":
        signe, t = -signe, t[1:]

    def bloc(b):
        if b in ("", "1"):
            return 1.0, 0
        if b == "e":
            return E, 0
        if b == "π":
            return PI, 0
        m = re.fullmatch(r"ln(\d+(?:,\d+)?)", b)
        if m:
            return math.log(float(m.group(1).replace(",", "."))), 0
        m = re.fullmatch(r"(\d+)e", b)
        if m:
            return int(m.group(1)) * E, 0
        if re.fullmatch(r"\d+(,\d+)?", b):
            dec = len(b.split(",")[1]) if "," in b else 0
            return float(b.replace(",", ".")), dec
        return None, 0

    num, _, den = t.partition("/")
    hn, dn = bloc(num)
    if hn is None:
        return None
    if not den:
        return signe * hn, 0.5 * 10 ** (-dn) if dn else 1e-6
    hd, dd = bloc(den)
    if hd in (None, 0):
        return None
    # ⚠️ Un quotient écrit tel quel (« 1/e ») est EXACT : la tolérance d'arrondi ne
    # s'applique qu'aux décimales réellement écrites.
    tol = 0.5 * 10 ** (-max(dn, dd)) if max(dn, dd) else 1e-6
    return signe * hn / hd, tol


def valeur_python(noeud):
    """Évalue 1, 0.5, E, LN(3.0), 1 / E … sans exec de code arbitraire."""
    try:
        return float(eval(compile(ast.Expression(noeud), "<p>", "eval"),
                          {"E": E, "PI": PI, "LN": math.log, "math": math,
                           "np": None}, {}))
    except Exception:
        return None


def paires(chemin, injecter=None):
    """(ligne, famille, nœud de valeur, étiquette) pour chaque paire de la scène."""
    src = io.open(chemin, encoding="utf-8").read()
    if injecter:
        src = src.replace(injecter[0], injecter[1], 1)
    arbre = ast.parse(src)
    out = []
    for n in ast.walk(arbre):
        if not (isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)):
            continue
        nom = n.func.attr
        if nom in POINTS and len(n.args) >= 4 and isinstance(n.args[3], ast.Constant):
            et = n.args[3].value
            membres = [m.strip() for m in et.strip("()").split(";")]
            if len(membres) == 2:
                out.append((n.lineno, "point x", n.args[1], membres[0]))
                out.append((n.lineno, "point y", n.args[2], membres[1]))
            continue
        if nom in VALEURS and len(n.args) >= 4 and isinstance(n.args[3], ast.Constant):
            out.append((n.lineno, "axe", n.args[2], n.args[3].value))
            continue
        for kw in n.keywords:
            if kw.arg in GRADUATIONS and isinstance(kw.value, (ast.Tuple, ast.List)):
                for el in kw.value.elts:
                    if (isinstance(el, ast.Tuple) and len(el.elts) == 2
                            and isinstance(el.elts[1], ast.Constant)
                            and isinstance(el.elts[1].value, str)):
                        out.append((n.lineno, kw.arg, el.elts[0], el.elts[1].value))
    return out


def passer(injecter=None):
    total = ecarts = illisibles = 0
    fautes, vus = [], 0
    for sc in SCENES:
        ps = paires(sc, injecter if injecter and injecter[2] == sc.name else None)
        if not ps:
            continue
        vus += 1
        print(f"\n-- {sc.name}  ({len(ps)} paires)")
        for ligne, fam, noeud, etiq in ps:
            v = valeur_python(noeud)
            lu = lire_etiquette(etiq)
            brut = ast.unparse(noeud)
            if v is None or lu is None:
                illisibles += 1
                print(f"   ?? l.{ligne:<4} {fam:<9} {brut:<12} « {etiq} »"
                      "  -- non evaluable, A LIRE A L'OEIL")
                continue
            e, tol = lu
            total += 1
            d = abs(v - e)
            if d > tol:
                ecarts += 1
                fautes.append(f"{sc.name} l.{ligne} {fam} : dessine {brut} = {v:.6f}, "
                              f"affiche « {etiq} » = {e:.6f} (ecart {d:.6f} > {tol})")
                print(f"   !! l.{ligne:<4} {fam:<9} {brut:<12} « {etiq} »"
                      f"  ECART {d:.6f}")
            else:
                print(f"   OK l.{ligne:<4} {fam:<9} {brut:<12} « {etiq} »"
                      f"  (tol {tol:g})")
    return total, ecarts, illisibles, fautes, vus


def main():
    print("=== CONCORDANCE VALEUR DESSINEE / ETIQUETTE AFFICHEE — serie logarithme ===")
    total, ecarts, illisibles, fautes, vus = passer()
    # ⭐⭐ LE COMPTE AVANT LE VERDICT (manim/REGLES.md) : un zero qui vient de n'avoir
    # rien regarde est pire qu'une alerte fausse, parce qu'il clot le sujet.
    print(f"\nEXAMINE : {vus} scene(s) porteuses de paires sur {len(SCENES)} fichiers "
          f"ln_*.py · {total} paire(s) comparee(s) · {illisibles} non evaluable(s).")
    if total == 0:
        print("0 paire comparee : c'est une PANNE de l'instrument, pas une bonne "
              "nouvelle. Les scenes nomment forcement des points.")
        return 1
    if fautes:
        print(f"\n!! {ecarts} ECART(S) :")
        for f in fautes:
            print("   ", f)
        return 1
    print(f"OK {total} paires concordent.")
    print("\n⚠️ Un zero ici ne dit RIEN de l'arithmetique des enonces : il dit que ce "
          "qui est\n   DESSINE et ce qui est ECRIT a cote disent la meme chose.")
    return 0


def etalon():
    """⛔ Un instrument dont on n'a pas vu sonner l'alarme ne mesure rien."""
    print("=== ETALON : une faute injectee, puis le fichier intact ===\n")
    cas = [('self.m_valeur_axe(M, "x", 6, "6"',
            'self.m_valeur_axe(M, "x", 6, "7"', "ln_proprietes.py",
            "une valeur 6 etiquetee 7"),
           ('self.m_pt_nomme(M, 1, 0, "(1 ; 0)"',
            'self.m_pt_nomme(M, 1, 0, "(1 ; 1)"', "ln_equation_inequation.py",
            "un point (1 ; 0) nomme (1 ; 1)")]
    ok = True
    for avant, apres, fichier, quoi in cas:
        _, ecarts, _, _, _ = passer((avant, apres, fichier))
        sonne = ecarts > 0
        print(f"\n  {'OK' if sonne else '!! MUET'}  {quoi:34} -> {ecarts} ecart(s)")
        ok = ok and sonne
    _, ecarts, _, _, _ = passer()
    print(f"\n  {'OK' if ecarts == 0 else '!! CRIE A TORT'}  "
          f"le fichier INTACT ne doit PAS sonner -> {ecarts} ecart(s)")
    ok = ok and ecarts == 0
    print(f"\n--- etalon : {'OK' if ok else 'ECHEC'} ---")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(etalon() if "--etalon" in sys.argv else main())
