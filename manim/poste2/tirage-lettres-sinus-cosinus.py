# manim/poste2/tirage-lettres-sinus-cosinus.py
# LA PLACE DE LA BONNE RÉPONSE, TIRÉE — série « FONCTIONS SINUS ET COSINUS », Tle spé.
#
# ⭐ Pourquoi un tirage et pas un choix : une lettre choisie à la main dérive toujours
# vers A. Recopié de `tirage-lettres-continuite-tvi.py` (graine 2711), avec UNE
# contrainte de plus que `manim/REGLES.md` : celle des COLONNES.
#
# ⛔⛔ CE QUE REGLES.md NE VOIT PAS, et que la série continuité a payé : la règle parle
# de la série entière et de deux questions consécutives — elle ne regarde pas les
# colonnes. Un premier tirage y mettait A en `04` quatre fois sur cinq : un élève qui
# répond toujours A à la première question gagnait 80 %. D'où la contrainte 3.
#
# Les contraintes, toutes vérifiées sur le tirage retenu :
#   1. jamais la même lettre deux fois de suite dans l'ordre de production ;
#   2. deux lettres DIFFÉRENTES dans un même paysage (ses questions 04 et 07) ;
#   3. aucune lettre plus de DEUX fois dans une même colonne (04, 07, short) ;
#   4. les trois lettres servent au moins trois fois chacune sur les 12 questions.
#
# python -X utf8 manim/poste2/tirage-lettres-sinus-cosinus.py

import random

GRAINE = 2911                      # 29/11/2026, le jour du tirage

EPISODES = ["E1 · trigo_equation_cos", "E2 · trigo_inequation_cos",
            "E3 · trigo_etude_fonction", "E4 · trigo_primitives"]
# L'ordre de PRODUCTION, celui qui décide de « deux fois de suite » : on écrit un
# paysage, puis son short, avant de passer au micro suivant.
ORDRE = [(e, c) for e in range(4) for c in ("04", "07", "short")]


def tirer():
    rng = random.Random(GRAINE)
    for essai in range(1, 200001):
        tir = {k: rng.choice("ABC") for k in ORDRE}
        suite = [tir[k] for k in ORDRE]
        if any(a == b for a, b in zip(suite, suite[1:])):
            continue
        if any(tir[(e, "04")] == tir[(e, "07")] for e in range(4)):
            continue
        if any(max(cols.count(L) for L in "ABC") > 2
               for cols in ([tir[(e, c)] for e in range(4)] for c in ("04", "07", "short"))):
            continue
        if any(suite.count(L) < 3 for L in "ABC"):
            continue
        return essai, tir
    raise SystemExit("aucun tirage ne tient les 4 contraintes")


def main():
    essai, tir = tirer()
    suite = [tir[k] for k in ORDRE]
    print(f"TIRAGE série « Fonctions sinus et cosinus » — graine {GRAINE}, "
          f"retenu au {essai}ᵉ essai")
    print()
    print("| épisode | `04` | `07` | short |")
    print("|---|---|---|---|")
    for e, nom in enumerate(EPISODES):
        print(f"| {nom} | **{tir[(e, '04')]}** | **{tir[(e, '07')]}** "
              f"| **{tir[(e, 'short')]}** |")
    print()
    for L in "ABC":
        print(f"  {L} : {suite.count(L)} fois sur 12")
    print()
    for c in ("04", "07", "short"):
        col = [tir[(e, c)] for e in range(4)]
        print(f"  colonne {c:>5} : {' '.join(col)}  "
              f"(max {max(col.count(L) for L in 'ABC')} fois la même)")
    print()
    print("  ordre de production : " + " ".join(suite))
    assert not any(a == b for a, b in zip(suite, suite[1:]))
    print("  ✅ 4 contraintes tenues · 0 répétition consécutive")


if __name__ == "__main__":
    main()
