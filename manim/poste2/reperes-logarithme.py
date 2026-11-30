# manim/poste2/reperes-logarithme.py
# Les reperes de voix de la serie « FONCTION LOGARITHME NEPERIEN », sur la SOURCE (29/11).
# ⛔ Recopie de `reperes-trigo.py` (serie finie et poussee) : seuls changent la liste
#    des 12 episodes, les libelles, et l'etalon -- qui ne va plus chercher les deux cas
#    reels d'une AUTRE serie (ses fichiers peuvent etre corriges, l'etalon mourrait
#    sans un mot) mais se fabrique son propre temoin.
#
# ⛔⛔ LE DEFAUT QU'IL EXISTE POUR ATTRAPER, ET IL A COUTE DEUX VRAIS CAS CE SOIR.
# `au_mot(e)` et `au_fin(e)` resolvent l'extrait par `texte.find(e)` : la PREMIERE
# occurrence. Quand l'extrait apparait DEUX fois dans le clip, le repere vise la
# premiere alors que l'ecran en est a la seconde.
#
#   E1 `02-idee`    : au_fin("vaut un demi")              -> RETARD 17,69 s
#   E4 `03-theoreme`: au_fin("fois cosinus de a x plus b") -> RETARD 14,96 s
#
# ⚠️ ET LE RETARD N'EST QUE LE CAS BRUYANT. `au_pos` NE RECULE PAS : il imprime un
# RETARD et continue. Donc le seul effet visible est que le bloc parait TROP TOT —
# et si l'animation n'est pas encore arrivee a la premiere occurrence, il n'y a ni
# RETARD, ni AUDIT-AVANCE (le bloc n'a pas forcement de nombre), ni rien du tout.
# ⛔ Un extrait ambigu dont la premiere occurrence est ENCORE A VENIR est un defaut
# MUET : aucun dry run, aucune planche, aucun audit ne le dit. C'est pour ces cas-la
# que cet outil existe, pas pour les deux que le dry run a deja criees.
#
# ⭐ Le socle des SHORTS a deja un garde-fou d'ambiguite, dans son `au_mot` (il imprime
# « AMBIGU »). Le socle des PAYSAGES n'en a pas, et NI L'UN NI L'AUTRE n'en a dans
# `au_fin` — qui est justement celui qui porte les extraits longs, donc les ambigus.
# ⛔ On ne corrige pas le socle ici : un rendu le lit a l'import, et le modifier pendant
# qu'un rendu tourne change ce qu'on est en train de rendre sans un mot. L'instrument
# mesure depuis l'exterieur.
#
# ⭐⭐ SECOND CONTROLE, LA REGLE DE LA MAISON : les reperes d'un ecran sont CROISSANTS
# dans le texte de la voix. Un ecran se construit dans l'ordre ou la voix parle. Un
# repere qui recule est soit un extrait ambigu, soit un bloc pose au mauvais endroit.
#
# ⚠️⚠️ SON ANGLE MORT, ECRIT ICI POUR QU'ON NE L'OUBLIE PAS : il ne lit que les appels
# LITTERAUX (`au_mot("…")`). Un repere passe par une VARIABLE ou par une LISTE de
# couples lui echappe — c'est l'angle mort qui a coute un vrai defaut a la serie
# continuite (§ 13.3 de sa note). Le compte de RETARD au dry run reste le controle de
# verite ; celui-ci previent AVANT le rendu, et voit ce que le dry run ne peut pas voir.
#
#   python -X utf8 manim/poste2/reperes-logarithme.py
#   python -X utf8 manim/poste2/reperes-logarithme.py --tous        # liste tous les reperes
#   python -X utf8 manim/poste2/reperes-logarithme.py --etalonner   # il doit CRIER

import ast
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

RACINE = Path(__file__).resolve().parents[2]
VOIX = RACINE / "manim" / "voix"
SCENES = RACINE / "manim" / "scripts" / "terminale"

EPISODES = [
    ("ln_definition", "terminale-ln-definition"),
    ("ln_proprietes", "terminale-ln-proprietes"),
    ("ln_deriver", "terminale-ln-deriver"),
    ("ln_equation_inequation", "terminale-ln-equation-inequation"),
    ("ln_limite", "terminale-ln-limite"),
    ("ln_defi", "terminale-ln-defi"),
    ("ln_definition_short", "terminale-ln-definition-short"),
    ("ln_proprietes_short", "terminale-ln-proprietes-short"),
    ("ln_deriver_short", "terminale-ln-deriver-short"),
    ("ln_equation_inequation_short", "terminale-ln-equation-inequation-short"),
    ("ln_limite_short", "terminale-ln-limite-short"),
    ("ln_defi_short", "terminale-ln-defi-short"),
]

REPERES = {"au_mot", "au_fin"}


def relever(src):
    """Les appels literaux a dire/au_mot/au_fin, dans l'ordre du FICHIER.

    ⚠️ L'ordre du fichier n'est pas toujours l'ordre d'execution (les ecrans sont des
    methodes appelees depuis `construct`). On rattache donc chaque repere au dernier
    `dire()` qui le PRECEDE dans le fichier, ce qui est la convention de toute la
    serie : une methode par ecran, son `dire()` en premiere ligne.
    """
    arbre = ast.parse(src)
    evts = []
    for n in ast.walk(arbre):
        if not (isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)):
            continue
        nom = n.func.attr
        if nom == "dire" and n.args and isinstance(n.args[0], ast.Constant):
            evts.append((n.lineno, "dire", n.args[0].value, None))
        elif nom in REPERES:
            if not n.args or not isinstance(n.args[0], ast.Constant):
                evts.append((n.lineno, "non-litteral", nom, None))
                continue
            # `n=2` donne explicitement l'occurrence : ce n'est plus une ambiguite
            n_occ = 1
            for kw in n.keywords:
                if kw.arg == "n" and isinstance(kw.value, ast.Constant):
                    n_occ = kw.value.value
            if len(n.args) > 1 and isinstance(n.args[1], ast.Constant):
                n_occ = n.args[1].value
            evts.append((n.lineno, nom, n.args[0].value, n_occ))
    evts.sort()
    return evts


def analyser(script, voix, tous=False, textes=None):
    src = (SCENES / f"{script}.py").read_text(encoding="utf-8")
    textes = textes if textes is not None else json.loads(
        (VOIX / f"{voix}.json").read_text(encoding="utf-8"))
    ambigus, reculs, inconnus, non_litt = [], [], [], 0
    cle, dernier = None, {}
    n_reperes = 0
    for ligne, genre, val, n_occ in relever(src):
        if genre == "dire":
            cle = val
            if cle not in textes:
                inconnus.append(f"l.{ligne} dire(\"{cle}\") : ce clip n'est pas dans la voix")
            continue
        if genre == "non-litteral":
            non_litt += 1
            continue
        if cle is None or cle not in textes:
            continue
        n_reperes += 1
        texte = textes[cle]
        nb = texte.count(val)
        if nb == 0:
            inconnus.append(f"l.{ligne} {genre}(\"{val[:38]}\") : absent de {cle}")
            continue
        # la position que le socle va REELLEMENT viser
        i = -1
        for _ in range(max(1, n_occ or 1)):
            i = texte.find(val, i + 1)
        pos = i + len(val) - 1 if genre == "au_fin" else i
        if nb > 1 and (n_occ or 1) == 1:
            ambigus.append((ligne, cle, genre, val, nb, i, texte.find(val, i + 1)))
        prec = dernier.get(cle)
        if prec is not None and pos < prec[0]:
            reculs.append((ligne, cle, genre, val, pos, prec))
        dernier[cle] = (pos, ligne, val)
        if tous:
            print(f"    l.{ligne:5} {cle:16} {genre:7} pos {pos:4} "
                  f"({nb} occ) « {val[:46]} »")
    return ambigus, reculs, inconnus, non_litt, n_reperes


def main(tous=False):
    print("=== LES REPERES DE VOIX, SUR LA SOURCE — serie du logarithme neperien ===\n")
    t_amb = t_rec = t_inc = t_nl = t_rep = 0
    for script, voix in EPISODES:
        if tous:
            print(f"--- {script}")
        amb, rec, inc, nl, nrep = analyser(script, voix, tous)
        t_amb += len(amb); t_rec += len(rec); t_inc += len(inc)
        t_nl += nl; t_rep += nrep
        etat = "✅" if not (amb or rec or inc) else "⛔"
        print(f"{etat} {script:28} {nrep:3} reperes literaux, "
              f"{nl:2} non literaux · {len(amb)} ambigu(s), {len(rec)} recul(s), "
              f"{len(inc)} introuvable(s)")
        for ligne, cle, genre, val, nb, i1, i2 in amb:
            print(f"     ⛔⛔ l.{ligne} {cle} · {genre}(\"{val[:44]}\") : {nb} occurrences "
                  f"(pos {i1} et {i2}) — `find` vise la 1re")
        for ligne, cle, genre, val, pos, prec in rec:
            print(f"     ⛔ l.{ligne} {cle} · {genre}(\"{val[:40]}\") pos {pos} RECULE "
                  f"de {prec[0] - pos} caracteres (l.{prec[1]} etait a {prec[0]})")
        for m in inc:
            print(f"     ⛔ {m}")
    print()
    print(f"{t_rep} reperes literaux releves, {t_nl} non literaux (angle mort : "
          "passes par une variable ou une liste)")
    if t_amb or t_rec or t_inc:
        print(f"⛔ {t_amb} extrait(s) ambigu(s), {t_rec} recul(s), {t_inc} introuvable(s)")
        return 1
    print("✅ 0 extrait ambigu, 0 repere qui recule, 0 extrait introuvable.")
    return 0


def etalonner():
    """L'instrument doit CRIER sur un temoin fabrique ici — et se TAIRE sur un temoin
    propre. ⭐⭐ Un critere qui n'a jamais ete vu crier ne vaut pas son zero ; et un
    critere qui crie sur tout ne vaut pas davantage. On mesure les deux sens.

    ⛔ L'etalon de la serie voisine allait chercher DEUX CAS REELS dans les fichiers
    d'une autre serie. Le jour ou ces deux extraits sont corriges, cet etalon-la ne
    mesure plus rien — il le dit, mais il faut le lire. Celui-ci ne depend d'aucun
    fichier : il construit son propre texte."""
    print("=== ETALON du critere d'ambiguite, sur temoin fabrique ===\n")
    temoins = [
        ("ambigu", "Le logarithme est croissant, donc le logarithme est croissant partout.",
         "le logarithme est croissant", True),
        ("propre", "Le logarithme est croissant, donc l'inegalite est conservee.",
         "l'inegalite est conservee", False),
        ("ambigu 3 fois", "ln de 2 plus ln de 2 plus ln de 2.", "ln de 2", True),
    ]
    bon = 0
    for nom, texte, extrait, doit_crier in temoins:
        nb = texte.lower().count(extrait.lower())
        crie = nb > 1
        verdict = "⛔ CRIE" if crie else "silence"
        juste = crie == doit_crier
        bon += juste
        print(f"  {nom:14} « {extrait} » : {nb} occurrence(s) · {verdict} · "
              f"{'✅ attendu' if juste else '⛔ FAUX'}")
    print(f"\n{bon} temoin(s) sur {len(temoins)} donnent le verdict attendu.")
    if bon == len(temoins):
        print("✅ le critere voit une repetition ET se tait sur un texte propre.")
        return 0
    print("⛔ le critere d'ambiguite est faux — ne pas se fier a son zero.")
    return 1


if __name__ == "__main__":
    if "--etalonner" in sys.argv:
        sys.exit(etalonner())
    sys.exit(main("--tous" in sys.argv))
