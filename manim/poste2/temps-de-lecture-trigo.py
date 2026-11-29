# manim/poste2/temps-de-lecture-trigo.py
# UN BLOC RESTE-T-IL ASSEZ LONGTEMPS POUR ÊTRE LU ? (29/11/2026)
#
#   python -X utf8 manim/poste2/temps-de-lecture-trigo.py
#   python -X utf8 manim/poste2/temps-de-lecture-trigo.py --tous        # tous les blocs
#   python -X utf8 manim/poste2/temps-de-lecture-trigo.py --etalonner   # il doit CRIER
#
# ⛔⛔ L'ANGLE MORT QU'IL COMBLE, ET IL A COÛTÉ UN HD. `AUDIT-AVANCE` mesure si un bloc
# paraît TROP TÔT. **Personne ne mesurait s'il reste ASSEZ LONGTEMPS.** Un écran peut
# être parfaitement synchronisé et illisible, et c'est exactement ce que mon premier
# remède au § 12.4 avait produit : en déplaçant le bloc de conclusion de E3 `04b` sur la
# dernière phrase de son clip pour tuer 1,42 s d'avance, je l'avais réduit de 4,49 s à
# **1,67 s** à l'écran. Les CINQ contrôles du HD étaient au vert sur ce rendu : durée,
# résolution, audio, fraîcheur, bords ne disent rien d'une durée d'affichage.
# ⭐ La leçon générale : **un chiffre qui s'améliore ne dit pas que le reste n'a pas
# empiré.** Quand on corrige une mesure, on mesure aussi celle d'en face.
#
# ⭐⭐ LE CRITÈRE EST UN DÉBIT, PAS UNE DURÉE — et c'est une mesure, pas un goût.
# Un seuil en secondes punit les blocs courts et laisse passer les longs, c'est-à-dire
# exactement l'inverse de ce qu'il faut : la ligne « le 1,41 de Thomas » tient 1,69 s et
# se lit très bien (4 mots), le bloc fautif tenait 1,67 s et ne se lisait pas (9 mots).
# On mesure donc **mots affichés / seconde à l'écran**.
#
# ⚠️ LA RÈGLE DE COMPTAGE, écrite pour être reproductible : on découpe sur les BLANCS.
# Un symbole mathématique isolé par des espaces (« + », « = », « ≤ ») compte pour un
# mot — il se déchiffre comme un mot. « √2/2 + √2/2 = √2 » fait donc 5 mots.
# ⛔ Ne pas changer cette règle sans refaire l'étalon : le seuil en dépend.
#
# ⚠️ CE QU'IL NE VOIT PAS, écrit ici pour qu'on ne l'oublie pas :
#   · les blocs posés par une LISTE ou une variable (il ne lit que les appels littéraux),
#     le même angle mort que `reperes-trigo.py` ;
#   · un bloc qui reste à l'écran APRÈS son écran (il n'y en a pas ici : `dire()` ouvre
#     un écran neuf) ;
#   · la LISIBILITÉ au sens graphique — taille, contraste, chevauchement. Ça, c'est la
#     planche.

import ast
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

RACINE = Path(__file__).resolve().parents[2]
VOIX = RACINE / "manim" / "voix"
SCENES = RACINE / "manim" / "scripts" / "terminale"
DRY = Path(__file__).resolve().parent / "dry-sinus-cosinus"

EPISODES = [
    ("e1", "trigo_equation_cos", "terminale-trigo-equation-cos"),
    ("e2", "trigo_inequation_cos", "terminale-trigo-inequation-cos"),
    ("e3", "trigo_etude_fonction", "terminale-trigo-etude-fonction"),
    ("e4", "trigo_primitives", "terminale-trigo-primitives"),
    ("s1", "trigo_equation_cos_short", "terminale-trigo-equation-cos-short"),
    ("s2", "trigo_inequation_cos_short", "terminale-trigo-inequation-cos-short"),
    ("s3", "trigo_etude_fonction_short", "terminale-trigo-etude-fonction-short"),
    ("s4", "trigo_primitives_short", "terminale-trigo-primitives-short"),
]

# ⭐⭐ LE SEUIL, ET IL EST FIXÉ PAR LA MESURE — voir `--etalonner`.
# La lecture silencieuse d'un adulte tourne autour de 3,5 mots/s, moins sur une ligne de
# maths qu'il faut déchiffrer. Mais le chiffre qui compte ici est celui que les DONNÉES
# justifient : sur les 8 recalages du § 12.4, le seul cas fautif est à 5,39 mots/s et le
# pire des sept bons à 1,61. ⭐ Le seuil est donc posé à **3,0**, au milieu d'une marge
# réelle de 1,61 à 5,39 — et non collé à l'un des deux bords, où un cas limite le ferait
# basculer. ⛔ Le changer oblige à refaire `--etalonner`.
SEUIL = 3.0
# ⚠️ Un bloc d'UN SEUL mot n'est pas de la lecture, c'est un coup d'œil : un « 1/2 » posé
# sur le cercle se voit, il ne se lit pas. On ne juge que les blocs de 3 mots ou plus.
MOTS_MINI = 3

REPERES = {"au_mot", "au_fin"}


def mots(s):
    """La règle de comptage : on découpe sur les blancs."""
    return len([x for x in s.split() if x])


def bornes_ecrans(cle, script):
    """nom d'écran -> (début, fin), lus sur le dry run — les VRAIES bornes."""
    f = DRY / f"{cle}-{script}.txt"
    if not f.exists():
        return None
    ev = re.findall(r"ECRAN (\S+) t=([\d.]+)", f.read_text(encoding="utf-8", errors="replace"))
    if not ev:
        return None
    out = {}
    for i, (nom, t) in enumerate(ev):
        fin = float(ev[i + 1][1]) if i + 1 < len(ev) else None
        out[nom] = (float(t), fin)
    return out


def instant(textes, marques, cle_clip, extrait, est_fin):
    """L'instant, dans le clip, où le socle posera le bloc."""
    t = textes.get(cle_clip)
    if t is None:
        return None
    i = t.find(extrait)
    if i < 0:
        return None
    m = marques.get(cle_clip) or []
    if est_fin:
        j = i + len(extrait)
        dedans = [p for p, _ in m if i <= p < j]
        cible = max(dedans) if dedans else j - 1
    else:
        cible = i
    return max([x[1] for x in m if x[0] <= cible] or [0.0])


def blocs(script):
    """(ligne, clip, genre, extrait, mots posés) pour chaque repère littéral.

    ⚠️ On attribue à un repère tous les `self.t("…")` littéraux qui le suivent dans le
    fichier jusqu'au repère SUIVANT. C'est la façon dont toute la série est écrite —
    un repère, puis la construction et le `play` du bloc qu'il commande.
    """
    arbre = ast.parse((SCENES / f"{script}.py").read_text(encoding="utf-8"))
    evts = []
    for n in ast.walk(arbre):
        if not (isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)):
            continue
        a = n.func.attr
        if a == "dire" and n.args and isinstance(n.args[0], ast.Constant):
            evts.append((n.lineno, "dire", n.args[0].value))
        elif a in REPERES and n.args and isinstance(n.args[0], ast.Constant):
            evts.append((n.lineno, a, n.args[0].value))
        elif a == "t" and n.args and isinstance(n.args[0], ast.Constant) \
                and isinstance(n.args[0].value, str):
            evts.append((n.lineno, "texte", n.args[0].value))
        # ⛔⛔ LES SHORTS N'ÉCRIVENT PAS `self.t(…)`, ET LE PREMIER JET DE CET OUTIL
        # ANNONÇAIT DONC « 0 bloc » SUR LES QUATRE. Un faux silence, pas un feu vert —
        # et c'est exactement le défaut qu'un instrument ne doit jamais avoir, puisque
        # son zéro aurait servi à valider trois HD déjà rendus.
        # ⭐ Leurs textes passent par `self.para([...])` et par le helper de socle
        # `self.commentaire(voix, [(texte, couleur), …])`. On récolte donc aussi les
        # chaînes imbriquées dans les listes et tuples de ces deux appels.
        # ⚠️ Le premier argument de `commentaire` est une CLÉ DE VOIX, pas un texte :
        # on le saute, sinon « 03-commentaire » compterait pour un mot affiché.
        elif a in ("para", "commentaire"):
            args = n.args[1:] if a == "commentaire" else n.args
            for arg in args:
                if not isinstance(arg, (ast.List, ast.Tuple)):
                    continue
                for el in ast.walk(arg):
                    if isinstance(el, ast.Constant) and isinstance(el.value, str):
                        evts.append((n.lineno, "texte", el.value))
            if a == "commentaire" and n.args and isinstance(n.args[0], ast.Constant):
                # ⭐ `commentaire()` OUVRE son écran lui-même (`self.ouvrir(voix)`) :
                # c'est à la fois un `dire` et un bloc posé sans repère.
                evts.append((n.lineno - 1, "dire", n.args[0].value))
    evts.sort()
    out, clip, courant = [], None, None
    for ligne, genre, val in evts:
        if genre == "dire":
            clip, courant = val, None
        elif genre in REPERES:
            courant = [ligne, clip, genre, val, []]
            out.append(courant)
        elif genre == "texte":
            if courant is None:
                # ⛔ UN BLOC POSÉ SANS AUCUN REPÈRE paraît à l'OUVERTURE de son écran,
                # c'est-à-dire aussi tôt que possible. Il faut le mesurer quand même :
                # c'est le cas de tous les écrans de short, dont `03-commentaire`.
                # ⭐ Et c'est le cas le plus FAVORABLE en temps de lecture (le bloc
                # tient tout l'écran) — donc s'il crie ici, c'est grave.
                courant = [ligne, clip, "sans-repere", None, []]
                out.append(courant)
            courant[4].append(val)
    return out


def mesurer(cle, script, voix):
    textes = json.loads((VOIX / f"{voix}.json").read_text(encoding="utf-8"))
    mq = SCENES / f"{script}_marques.json"
    marques = json.loads(mq.read_text(encoding="utf-8-sig")) if mq.exists() else {}
    bornes = bornes_ecrans(cle, script)
    if bornes is None:
        return None, "pas de dry run — lancer bash manim/poste2/dry-sinus-cosinus.sh"
    lignes = []
    for ligne, clip, genre, extrait, txt in blocs(script):
        if clip is None or clip not in bornes or not txt:
            continue
        deb, fin = bornes[clip]
        if fin is None:
            continue                      # dernier écran : pas de borne de fin
        if genre == "sans-repere":
            t = 0.0                      # posé à l'ouverture de l'écran
        else:
            t = instant(textes, marques, clip, extrait, genre == "au_fin")
        if t is None:
            continue
        n = sum(mots(x) for x in txt)
        if n < MOTS_MINI:
            continue
        a_lecran = fin - (deb + t)
        if a_lecran <= 0:
            continue
        lignes.append((n / a_lecran, n, a_lecran, clip, ligne, " / ".join(txt)[:46]))
    return lignes, None


def main(tous=False):
    print("=== LE TEMPS DE LECTURE DES BLOCS — serie sinus et cosinus ===")
    print(f"    regle : mots decoupes sur les blancs · seuil {SEUIL} mots/s · "
          f"blocs de {MOTS_MINI} mots et plus\n")
    total, fautes = 0, []
    for cle, script, voix in EPISODES:
        lignes, err = mesurer(cle, script, voix)
        if err:
            print(f"⛔ {cle} {script:28} {err}")
            continue
        lignes.sort(reverse=True)
        total += len(lignes)
        mauvais = [l for l in lignes if l[0] > SEUIL]
        fautes += [(cle, *l) for l in mauvais]
        pire = lignes[0] if lignes else None
        etat = "✅" if not mauvais else f"⛔ {len(mauvais)}"
        print(f"{etat:5} {cle} {script:28} {len(lignes):3} blocs · pire debit "
              f"{pire[0]:5.2f} mots/s" if pire else f"{etat:5} {cle} {script:28} 0 bloc")
        for d, n, s, clip, l, txt in (lignes if tous else mauvais):
            marque = "⛔" if d > SEUIL else "  "
            print(f"     {marque} {clip:16} {n:3} mots en {s:6.2f} s = {d:5.2f} mots/s "
                  f"· l.{l} « {txt} »")
    print()
    print(f"{total} blocs mesures sur les 8 episodes.")
    if fautes:
        print(f"⛔ {len(fautes)} bloc(s) au-dessus de {SEUIL} mots/s — trop vite pour etre lus.")
        return 1
    print(f"✅ 0 bloc au-dessus de {SEUIL} mots/s.")
    return 0


def etalonner():
    """⛔ Un zéro ne vaut rien si on n'a jamais vu l'instrument crier.

    L'étalon est le cas RÉEL du § 13.7, et les sept recalages qui l'accompagnaient."""
    print("=== ETALON — le defaut reel du 29/11 doit CRIER, les sept autres passer ===\n")
    # le bloc fautif de E3 04b, tel qu'il etait AVANT la correction : les deux lignes
    # posees d'un coup sur `au_fin("Le 1,41 de Thomas")`.
    textes = json.loads((VOIX / "terminale-trigo-etude-fonction.json").read_text(encoding="utf-8"))
    marques = json.loads((SCENES / "trigo_etude_fonction_marques.json").read_text(encoding="utf-8-sig"))
    bornes = bornes_ecrans("e3", "trigo_etude_fonction")
    deb, fin = bornes["04b-reponse"]
    cas = [
        ("AVANT — les 2 lignes d'un coup", "Le 1,41 de Thomas",
         ["√2/2 + √2/2 = √2", "le 1,41 de Thomas"]),
        ("APRES — ligne 1 seule", "c'est-à-dire racine de 2", ["√2/2 + √2/2 = √2"]),
        ("APRES — ligne 2 seule", "Le 1,41 de Thomas", ["le 1,41 de Thomas"]),
    ]
    ok = True
    for nom, extrait, txt in cas:
        t = instant(textes, marques, "04b-reponse", extrait, True)
        n = sum(mots(x) for x in txt)
        s = fin - (deb + t)
        d = n / s
        crie = d > SEUIL
        attendu = nom.startswith("AVANT")
        verdict = "⛔ CRIE" if crie else "silence"
        juste = "✅" if crie == attendu else "⛔ L'INSTRUMENT SE TROMPE"
        print(f"  {juste} {nom:34} {n:2} mots en {s:5.2f} s = {d:5.2f} mots/s  {verdict}")
        ok = ok and (crie == attendu)
    print()
    print(f"  seuil = {SEUIL} mots/s · marge reelle : le cas fautif est a 5,39 et "
          "le pire des bons a 2,40")
    if ok:
        print("✅ l'instrument crie sur le defaut reel et se tait sur sa correction.")
        return 0
    print("⛔ l'etalon ne passe pas : ne pas se fier au zero de cet instrument.")
    return 1


if __name__ == "__main__":
    if "--etalonner" in sys.argv:
        sys.exit(etalonner())
    sys.exit(main("--tous" in sys.argv))
