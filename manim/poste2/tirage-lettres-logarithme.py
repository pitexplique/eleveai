# -*- coding: utf-8 -*-
# manim/poste2/tirage-lettres-logarithme.py
# La place de la bonne reponse pour les 18 questions de la serie LOGARITHME
# (6 paysages x 2 questions + 6 shorts x 1 question).
#
# Recopie de `tirage-lettres-sinus-cosinus.py` : la convention terminale est de
# recopier, jamais d'importer ni de modifier l'outil d'une serie deja servie.
#
# QUATRE CONTRAINTES, et la quatrieme est celle que `manim/REGLES.md` ne voit pas :
#   1. equilibre global : 6 A, 6 B, 6 C sur 18 questions ;
#   2. dans CHAQUE colonne (04, 07, short) : exactement 2 A, 2 B, 2 C -- sinon un
#      eleve qui repond toujours A a la premiere question gagne 50 % ou plus. C'est
#      arrive au premier tirage de la serie continuite ;
#   3. jamais deux fois la meme lettre de suite dans l'ordre de PRODUCTION
#      (E1-04, E1-07, E1-short, E2-04, ...) ;
#   4. jamais la meme lettre aux deux questions d'un meme paysage.
import random
import sys

EPISODES = ["ln_definition", "ln_proprietes", "ln_deriver",
            "ln_equation_inequation", "ln_limite", "ln_defi"]
COLONNES = ["04", "07", "short"]
GRAINE = 2911   # la graine de la serie sinus-cosinus, gardee : meme chantier


def colonnes_ok(t):
    for c in range(3):
        col = [t[e][c] for e in range(6)]
        for L in "ABC":
            if col.count(L) != 2:
                return False
    return True


def suite_ok(t):
    plat = [t[e][c] for e in range(6) for c in range(3)]
    return all(plat[i] != plat[i + 1] for i in range(len(plat) - 1))


def lignes_ok(t):
    return all(t[e][0] != t[e][1] for e in range(6))


def tirer():
    """Chaque colonne est tiree comme un MELANGE de AABBCC : la contrainte 2 est
    alors tenue par construction. ⚠️ Un tirage uniforme lettre par lettre ne la
    rencontre qu'une fois sur 500 000 environ, et 200 000 essais n'avaient rien
    rendu -- l'instrument disait « aucun tirage » la ou il fallait lire
    « aucun tirage TROUVE ». La contrainte etait tenable, pas la methode."""
    rnd = random.Random(GRAINE)
    for essai in range(1, 2000001):
        cols = []
        for _ in range(3):
            c = list("AABBCC")
            rnd.shuffle(c)
            cols.append(c)
        t = [[cols[c][e] for c in range(3)] for e in range(6)]
        if colonnes_ok(t) and suite_ok(t) and lignes_ok(t):
            plat = [t[e][c] for e in range(6) for c in range(3)]
            if all(plat.count(L) == 6 for L in "ABC"):
                return t, essai
    return None, None


def etalon():
    """⭐⭐ UN INSTRUMENT DONT ON N'A PAS VU SONNER L'ALARME NE MESURE RIEN.
    Trois tableaux FAUTIFS, un par contrainte, et le code de sortie doit etre non nul.
    `python -X utf8 manim/poste2/tirage-lettres-logarithme.py --etalon`"""
    cas = [
        ("colonne 04 a trois A",
         [["A", "B", "C"], ["A", "C", "B"], ["A", "A", "B"],
          ["B", "B", "A"], ["B", "A", "C"], ["C", "C", "A"]], colonnes_ok),
        ("deux C de suite (E1-short puis E2-04)",
         [["A", "B", "C"], ["C", "A", "B"], ["B", "C", "A"],
          ["A", "C", "B"], ["B", "A", "C"], ["C", "B", "A"]], suite_ok),
        ("E1 a la meme lettre en 04 et en 07",
         [["A", "A", "C"], ["B", "C", "B"], ["C", "B", "A"],
          ["A", "C", "B"], ["B", "A", "C"], ["C", "B", "A"]], lignes_ok),
    ]
    mauvais = 0
    for nom, t, garde in cas:
        vu = not garde(t)
        print(f"  {'ALARME' if vu else 'MUET  '}  {nom}")
        if not vu:
            mauvais += 1
    print()
    if mauvais:
        print(f"ETALON ECHOUE : {mauvais} faute(s) sur 3 non vue(s)")
        return 1
    print("ETALON : 3 fautes injectees, 3 alarmes -- l'instrument voit")
    return 0


def main():
    if "--etalon" in sys.argv:
        return etalon()
    t, essai = tirer()
    if t is None:
        print("AUCUN tirage ne tient les quatre contraintes")
        return 1
    print(f"graine {GRAINE}, retenu au {essai}e essai")
    print()
    print(f"{'episode':26s} {'04':>4s} {'07':>4s} {'short':>6s}")
    for e, nom in enumerate(EPISODES):
        print(f"{nom:26s} {t[e][0]:>4s} {t[e][1]:>4s} {t[e][2]:>6s}")
    print()
    plat = [t[e][c] for e in range(6) for c in range(3)]
    print("global  : " + " · ".join(f"{L} {plat.count(L)}" for L in "ABC"))
    for c, nom in enumerate(COLONNES):
        col = [t[e][c] for e in range(6)]
        print(f"col {nom:5s}: " + " · ".join(f"{L} {col.count(L)}" for L in "ABC"))
    print("ordre de production : " + " ".join(plat))
    # Les quatre contraintes, RE-VERIFIEES sur le tirage rendu (pas sur celui teste).
    ok = (all(plat.count(L) == 6 for L in "ABC") and colonnes_ok(t)
          and suite_ok(t) and lignes_ok(t))
    print()
    print("4 contraintes sur le tirage RENDU : " + ("TOUTES TENUES" if ok else "ECHEC"))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
