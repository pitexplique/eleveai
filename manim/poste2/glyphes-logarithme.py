# -*- coding: utf-8 -*-
"""LES GLYPHES QUI NE SE RENDENT PAS — série « fonction logarithme népérien », Tle spé.

⛔⛔ L'ANGLE MORT QU'IL COMBLE, ET IL EST DÉJÀ PAYÉ DEUX FOIS DANS CETTE MAISON.
« ⩽ » (U+2A7D) et « ⩾ » (U+2A7E) sortent en CARRÉ VIDE dans la police de Manim. Le dry
run ne dit rien (rien ne dépasse du cadre), l'audit ne dit rien (ce n'est pas un nombre),
`SERRE` ne dit rien (rien ne se touche). Les deux ont été trouvés **à l'œil, sur une
planche**, et le socle porte depuis une liste de DEUX interdits — écrite à la main, donc
fermée sur ce qu'on avait vu ce jour-là. Un troisième glyphe mort passerait aujourd'hui
exactement comme les deux premiers sont passés.

⭐ CE QUE CELUI-CI MESURE, ET IL N'INVENTE RIEN. Un glyphe absent d'une police est rendu
par Pango en `.notdef` : une BOÎTE, toujours la MÊME, quelle que soit sa cause. On mesure
donc la boîte englobante de chaque caractère à travers `Text` — c'est-à-dire par le même
chemin que la vidéo — et on la compare à celle d'un caractère dont on SAIT qu'il est
absent.

⭐⭐ L'ÉTALON EST RECALCULÉ À CHAQUE EXÉCUTION, il n'est pas écrit en dur : on rend un
caractère de la zone d'usage privé (U+E000+), qui n'est dans aucune police de texte, et
sa boîte DEVIENT la signature du tofu. Le jour où la police change, l'étalon change avec
elle. ⛔ Une signature codée en dur vieillirait en silence — c'est exactement la faute
que la série a payée deux fois aujourd'hui sur les durées.

⚠️ CE QU'IL NE MESURE PAS, et il le dit :
  · un glyphe qui se rend MAL (trop petit, mal aligné) : il se rend, donc il passe ;
  · un caractère écrit dans un commentaire ou une docstring : ils n'atteignent pas
    l'écran, et ils sont exclus exprès ;
  · le TEXTE DES VOIX (`manim/voix/*.json`) : il part au TTS, pas à l'image.

Usage :
    python -X utf8 manim/poste2/glyphes-logarithme.py
    python -X utf8 manim/poste2/glyphes-logarithme.py --etalon
"""

import ast
import sys
import unicodedata
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
SCRIPTS = RACINE / "manim" / "scripts" / "terminale"
MOTIF = "ln_*.py"

# ⭐ Les caractères que la série écrit DANS SON CODE sans jamais les envoyer à l'écran.
# Ils ne sont pas exclus : ils ne sont tout simplement jamais rencontrés, puisque les
# docstrings et les commentaires ne sont pas lus. Rien n'est sur liste blanche ici —
# une liste blanche est précisément ce qui a laissé passer les deux premiers tofus.


# ⛔⛔ LES TROIS FAMILLES DE CHAÎNES QUI N'ATTEIGNENT JAMAIS L'ÉCRAN, et il a fallu
# faire tourner l'instrument une première fois pour les voir — il a sorti TROIS
# alarmes, toutes les trois vraies au sens littéral (ces caractères ne se rendent
# pas) et aucune n'étant un défaut :
#   · `print(...)` et `raise ...` : la console Windows, pas l'image. Le socle y écrit
#     « ⚠️ SANS MARQUES … », et le ⚠ (U+26A0) n'est effectivement pas dans la police
#     de Manim — mais personne ne le verra jamais sur une vidéo ;
#   · la table `GLYPHES_INTERDITS` du socle : elle CONTIENT les deux tofus connus,
#     par construction. Les signaler, c'est signaler le garde-fou lui-même.
# ⭐ C'est la leçon symétrique du § 14.11 de la série sinus : après avoir trop peu
# regardé, un instrument regarde trop. Dans les deux cas c'est le COMPTE qui le dit —
# ici, trois alarmes dont deux pointaient la ligne 118 du socle.
# ⚠️ On ne met rien sur liste blanche : on écarte des EMPLACEMENTS (la console, la
# table), jamais des caractères. Une liste blanche de caractères est précisément ce
# qui a laissé passer les deux premiers tofus.
SANS_ECRAN = {"GLYPHES_INTERDITS"}


def _a_ecarter(arbre):
    """Les `Constant` qui n'atteignent pas l'écran : docstrings, `print`, `raise`,
    et les tables nommées dans `SANS_ECRAN`."""
    hors = set()

    def marquer(n):
        for x in ast.walk(n):
            if isinstance(x, ast.Constant) and isinstance(x.value, str):
                hors.add(id(x))

    for n in ast.walk(arbre):
        if isinstance(n, (ast.Module, ast.FunctionDef, ast.AsyncFunctionDef,
                          ast.ClassDef)) and n.body:
            p = n.body[0]
            if (isinstance(p, ast.Expr) and isinstance(p.value, ast.Constant)
                    and isinstance(p.value.value, str)):
                hors.add(id(p.value))
        if isinstance(n, ast.Raise):
            marquer(n)
        if (isinstance(n, ast.Call) and isinstance(n.func, ast.Name)
                and n.func.id == "print"):
            marquer(n)
        if isinstance(n, (ast.Assign, ast.AnnAssign)):
            cibles = n.targets if isinstance(n, ast.Assign) else [n.target]
            if any(isinstance(c, ast.Name) and c.id in SANS_ECRAN for c in cibles):
                marquer(n)
    return hors


def chaines(chemin):
    """Les chaînes du module qui peuvent atteindre l'écran.

    ⭐ On ne cherche PAS à deviner lesquelles sont des `self.t(...)`. Une ancre
    `au_mot` est recopiée de la voix : un glyphe mort y serait tout aussi fatal
    (l'ancre ne retrouverait plus son extrait). Tout garder sauf les trois familles
    ci-dessus donne zéro faux négatif.
    ⭐ Rend aussi le nombre de chaînes ÉCARTÉES : un instrument dit combien il a
    regardé, et aussi ce qu'il a décidé de ne pas regarder."""
    arbre = ast.parse(chemin.read_text(encoding="utf-8"), filename=str(chemin))
    hors = _a_ecarter(arbre)
    out, ecartees = [], 0
    for n in ast.walk(arbre):
        if isinstance(n, ast.Constant) and isinstance(n.value, str):
            if id(n) in hors:
                ecartees += 1
            else:
                out.append((getattr(n, "lineno", 0), n.value))
    return out, ecartees


def signatures(caracteres):
    """La boîte englobante de chaque caractère, rendue par le même Pango que la vidéo."""
    from manim import Text

    out = {}
    for c in caracteres:
        t = Text(c, font_size=48)
        out[c] = (round(float(t.width), 4), round(float(t.height), 4))
    return out


def analyser(textes, etalon_sup=()):
    """Rend (nb caractères examinés, liste des morts). `etalon_sup` injecte des
    caractères supplémentaires, pour l'étalonnage."""
    from manim import Text

    # ⭐⭐ L'ÉTALON, RECALCULÉ ICI : un caractère de la zone d'usage privé, absent de
    # toute police de texte. Sa boîte est la signature du `.notdef`.
    temoin = Text("", font_size=48)
    sig_tofu = (round(float(temoin.width), 4), round(float(temoin.height), 4))

    # ⚠️ Contrôle NÉGATIF de l'étalon : un caractère banal ne doit PAS avoir la
    # signature du tofu. Sans lui, une police qui rendrait tout en boîtes ferait
    # passer l'instrument pour muet au lieu de le faire crier.
    sain = Text("A", font_size=48)
    if (round(float(sain.width), 4), round(float(sain.height), 4)) == sig_tofu:
        raise SystemExit("ÉTALON CASSÉ : « A » a la signature du tofu. L'instrument "
                         "ne peut rien distinguer, il ne doit pas rendre 0.")

    cars = {}
    for fichier, lno, s in textes:
        for c in s:
            if ord(c) > 127:
                cars.setdefault(c, []).append((fichier, lno))
    for c in etalon_sup:
        cars.setdefault(c, []).append(("(étalon)", 0))

    morts = []
    for c, ou in sorted(cars.items()):
        t = Text(c, font_size=48)
        if (round(float(t.width), 4), round(float(t.height), 4)) == sig_tofu:
            morts.append((c, ou))
    return sig_tofu, cars, morts


def main():
    etalon = "--etalon" in sys.argv
    fichiers = sorted(SCRIPTS.glob(MOTIF))
    if not fichiers:
        raise SystemExit(f"AUCUN fichier {MOTIF} dans {SCRIPTS} — l'instrument n'a "
                         "rien regardé, et un zéro ne voudrait rien dire.")

    textes, par_fichier, hors_total = [], {}, 0
    for f in fichiers:
        cs, ec = chaines(f)
        par_fichier[f.name] = (len(cs), ec)
        hors_total += ec
        textes += [(f.name, l, s) for l, s in cs]

    # ⭐ Les trois fautes injectées : les DEUX tofus connus du socle, plus un caractère
    # privé. Un instrument dont on n'a pas vu sonner l'alarme ne mesure rien.
    injectes = ("⩽", "⩾", "") if etalon else ()
    sig, cars, morts = analyser(textes, injectes)

    print("=== GLYPHES — série logarithme ===")
    print(f"signature du tofu, MESURÉE sur U+E001 : {sig[0]} × {sig[1]}")
    print(f"fichiers lus : {len(fichiers)}")
    for nom in sorted(par_fichier):
        lues, ec = par_fichier[nom]
        print(f"    {nom:38s} {lues:4d} lue(s)   {ec:4d} écartée(s)")
    print(f"chaînes LUES : {len(textes)}   —   ÉCARTÉES (docstring, print, raise, "
          f"table d'interdits) : {hors_total}")
    print(f"caractères non-ASCII distincts EXAMINÉS : {len(cars)}")
    if not cars:
        raise SystemExit("0 caractère examiné : c'est une PANNE de l'instrument, pas "
                         "une bonne nouvelle. Un épisode écrit forcément des « → ».")

    if etalon:
        attendus = set(injectes)
        trouves = {c for c, _ in morts}
        print(f"\n--- ÉTALON : {len(attendus)} faute(s) injectée(s) ---")
        for c in sorted(attendus):
            etat = "SONNE" if c in trouves else "⛔ MUET"
            print(f"    U+{ord(c):04X}  {unicodedata.name(c, '?'):40s} {etat}")
        faux = trouves - attendus
        for c, ou in morts:
            if c in faux:
                print(f"    ⛔ FAUX POSITIF  U+{ord(c):04X} « {c} »  {ou[:3]}")
        ok = attendus <= trouves and not faux
        print(f"--- étalon : {'OK' if ok else 'ÉCHEC'} ---")
        return 0 if ok else 1

    reels = [(c, ou) for c, ou in morts]
    if reels:
        print(f"\n⛔ {len(reels)} GLYPHE(S) QUI NE SE RENDENT PAS :")
        for c, ou in reels:
            lieux = ", ".join(f"{f}:{l}" for f, l in ou[:4])
            print(f"    U+{ord(c):04X}  « {c} »  {unicodedata.name(c, '?')}")
            print(f"              {lieux}")
        return 1
    print(f"\n✅ 0 glyphe mort sur {len(cars)} caractères non-ASCII examinés.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
