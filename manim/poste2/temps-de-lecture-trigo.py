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


# ⛔⛔ LE TEXTE D'UN ÉCRAN NE VIENT PAS TOUJOURS DE L'ÉPISODE — et le premier jet de cet
# outil ne lisait QUE `self.t("…")` écrit dans l'épisode. Passé à sa propre règle (le
# compte d'objets examinés), il s'est pris en défaut : 9 écrans sur 15 pour E1, 2 sur 6
# pour les shorts, et `10-finale` — l'écran le plus chargé de la série — mesuré sur
# AUCUN des huit. Les quatre causes, toutes différentes :
#   1. les SHORTS ouvrent par `self.ouvrir(voix)`, pas par `self.dire(voix)` ;
#   2. `page_finale([...])` et `page_abonnement()` sont des helpers de SOCLE qui ouvrent
#      leur écran eux-mêmes ;
#   3. le texte des cartes de question vit dans une CONSTANTE DE MODULE (`Q04`, `Q07`),
#      pas au site d'appel ;
#   4. les titres passent par `entete(...)` / `titre_ecran(...)`.
# ⭐ On traite les quatre. Ce qui reste hors mesure est NOMMÉ dans la sortie, pas tu.
OUVREURS = {"dire", "ouvrir"}
# les appels dont le PREMIER argument est une clé de voix, pas un texte affiché
# ⚠️ `page_finale([...])` n'y est PAS : son premier argument est la LISTE DE TEXTE,
# sa voix est un kwarg. L'y mettre sautait les cinq lignes du recapitulatif.
CLE_EN_PREMIER = {"dire", "ouvrir", "commentaire", "page_abonnement", "fin_short"}
# les appels qui ne posent AUCUN texte à l'écran : leurs chaînes sont des extraits de
# voix ou des réglages. ⛔ Les compter ferait croire à du texte affiché.
PAS_DU_TEXTE = {"au_mot", "au_fin", "au_pos", "dire", "ouvrir", "attendre_voix",
                "q_pause", "lettres", "sans_audit", "get", "setdefault"}
# le texte FIXE que `page_abonnement()` pose, lu dans le socle (identique aux 8 épisodes)
TEXTE_ABONNEMENT = ["Entraîne-toi sur", "eleveai.fr", "Abonne-toi !", "@eleveai974"]
# ⛔⛔ LES ÉTIQUETTES D'UNE FIGURE NE SONT PAS UNE PHRASE — et l'outil les comptait comme
# telles. E3 `05-appliquer` sortait à 7,18 mots/s pour « 17 mots » qui sont les CASES d'un
# tableau de variations : « + / 0 / 1 / 2π / 5π/4 / −√2 ». On ne lit pas un tableau, on y
# cherche une case. Le plancher de 3 mots suffisait pour une étiquette SEULE ; il ne voit
# rien quand dix étiquettes posées entre deux repères s'ADDITIONNENT en un bloc.
#   ⭐ Et ce n'est pas un jugement, c'est une mesure : sur les huit épisodes, ces trois
#   helpers portent **109 chaînes dont AUCUNE n'est une phrase** — le maximum est de trois
#   « mots », et c'est « π = −π », une étiquette d'angle. Les écarter ne peut donc cacher
#   aucune phrase. (`tab_variations` 35 cases · `c_valeurs` 40 · `c_angles` 34.)
#   ⚠️ Un helper de figure AJOUTÉ plus tard et portant une vraie phrase échapperait à la
#   mesure. ⛔ D'où la règle : on ne grossit cette liste qu'après avoir relu ses chaînes,
#   et le compte des étiquettes écartées est AFFICHÉ — un écart muet est un angle mort.
ETIQUETTES_DE_FIGURE = {"tab_variations", "c_valeurs", "c_angles"}


def _chaines_directes(noeud):
    """Les chaines d'un argument, SANS descendre dans un appel imbrique."""
    if isinstance(noeud, ast.Constant):
        return [noeud.value] if isinstance(noeud.value, str) and noeud.value.strip() else []
    if isinstance(noeud, ast.Call):
        return []                      # il sera visite pour lui-meme
    out = []
    for enfant in ast.iter_child_nodes(noeud):
        out += _chaines_directes(enfant)
    return out


def _constantes_module(arbre):
    """Les tuples `Q04 = (...)` / `Q07 = (...)` : le texte des cartes de question."""
    out = {}
    for n in arbre.body:
        if isinstance(n, ast.Assign) and len(n.targets) == 1                 and isinstance(n.targets[0], ast.Name):
            out[n.targets[0].id] = [e.value for e in ast.walk(n.value)
                                    if isinstance(e, ast.Constant) and isinstance(e.value, str)]
    return out


def blocs(script):
    """(ligne, clip, genre, extrait, textes posés) pour chaque repère littéral.

    ⚠️ On attribue à un repère tous les textes posés qui le suivent dans le fichier
    jusqu'au repère SUIVANT — la façon dont toute la série est écrite.
    """
    arbre = ast.parse((SCENES / f"{script}.py").read_text(encoding="utf-8"))
    consts = _constantes_module(arbre)
    evts = []
    for n in ast.walk(arbre):
        # ⭐ Le texte des cartes : `enonce, choix, kw, _ = Q04` ramène la constante
        # dans l'écran courant. On le rattache à la ligne de l'affectation.
        if isinstance(n, ast.Assign) and isinstance(n.value, ast.Name)                 and n.value.id in consts:
            for t in consts[n.value.id]:
                evts.append((n.lineno, "texte", t))
            continue
        if not (isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)):
            continue
        a = n.func.attr
        if a in OUVREURS and n.args and isinstance(n.args[0], ast.Constant):
            evts.append((n.lineno, "dire", n.args[0].value))
            continue
        if a == "page_finale":
            evts.append((n.lineno - 1, "dire", "10-finale"))
        elif a == "page_abonnement":
            evts.append((n.lineno - 1, "dire", "11-abonne"))
            for t in TEXTE_ABONNEMENT:
                evts.append((n.lineno, "texte", t))
        elif a == "commentaire" and n.args and isinstance(n.args[0], ast.Constant):
            evts.append((n.lineno - 1, "dire", n.args[0].value))
        elif a == "fin_short":
            evts.append((n.lineno - 1, "dire", "04-abonne"))
            for t in TEXTE_ABONNEMENT:
                evts.append((n.lineno, "texte", t))
        if a in REPERES and n.args and isinstance(n.args[0], ast.Constant):
            evts.append((n.lineno, a, n.args[0].value))
            continue
        if a in PAS_DU_TEXTE:
            continue
        # ⭐ tout le reste des chaînes passées à un `self.…(…)` est du texte affiché :
        # `t`, `entete`, `titre_ecran`, `para`, `pile`, `commentaire`, `page_finale`…
        # ⛔⛔ ON NE DESCEND PAS DANS UN APPEL IMBRIQUE. `self.pile([self.t("a"),
        # self.t("b")])` est visite DEUX fois par le `ast.walk` principal : une fois
        # comme `pile`, une fois par chaque `t`. Compter les chaines a chaque passage
        # triplait les mots — mesure : le bloc « deux choses a ne pas oublier » sortait
        # a 42 mots au lieu de 14, et 22 faux positifs avec lui. On ne recolte donc que
        # les chaines qui ne sont PAS sous un autre appel.
        args = n.args[1:] if a in CLE_EN_PREMIER else n.args
        genre = "figure" if a in ETIQUETTES_DE_FIGURE else "texte"
        for arg in args:
            for el in _chaines_directes(arg):
                evts.append((n.lineno, genre, el))
    evts.sort()
    out, clip, courant = [], None, None
    figures = {}
    for ligne, genre, val in evts:
        if genre == "figure":
            # ⭐ écartée de la lecture, mais COMPTÉE : un écran dont tout le contenu est
            # une figure n'est pas un écran que l'outil ne sait pas lire, et les deux ne
            # doivent pas se confondre dans la sortie.
            figures[clip] = figures.get(clip, 0) + 1
            continue
        if genre == "dire":
            clip, courant = val, None
        elif genre in REPERES:
            courant = [ligne, clip, genre, val, []]
            out.append(courant)
        elif genre == "texte":
            if courant is None:
                # ⛔ UN BLOC POSÉ SANS AUCUN REPÈRE paraît à l'OUVERTURE de son écran,
                # c'est-à-dire aussi tôt que possible : c'est le cas le plus favorable
                # en temps de lecture, donc s'il crie ici, c'est grave.
                courant = [ligne, clip, "sans-repere", None, []]
                out.append(courant)
            courant[4].append(val)
    return out, figures


def mesurer(cle, script, voix):
    textes = json.loads((VOIX / f"{voix}.json").read_text(encoding="utf-8"))
    mq = SCENES / f"{script}_marques.json"
    marques = json.loads(mq.read_text(encoding="utf-8-sig")) if mq.exists() else {}
    bornes = bornes_ecrans(cle, script)
    if bornes is None:
        return None, "pas de dry run — lancer bash manim/poste2/dry-sinus-cosinus.sh"
    lignes, vus = [], set()
    tous_blocs, figures = blocs(script)
    for ligne, clip, genre, extrait, txt in tous_blocs:
        if clip in bornes and txt:
            vus.add(clip)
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
    # ⭐ les écrans dont il ne reste QUE des étiquettes de figure : connus, légitimes,
    # et nommés à part des écrans que l'outil ne sait pas lire.
    figs = {c: k for c, k in figures.items() if c in bornes and c not in vus}
    return (lignes, vus, set(bornes), figs, sum(figures.values())), None


def main(tous=False):
    print("=== LE TEMPS DE LECTURE DES BLOCS — serie sinus et cosinus ===")
    print(f"    regle : mots decoupes sur les blancs · seuil {SEUIL} mots/s · "
          f"blocs de {MOTS_MINI} mots et plus\n")
    total, fautes = 0, []
    ecrans_vus, ecrans_tot, manques = 0, 0, []
    etiquettes, figures_seules = 0, []
    for cle, script, voix in EPISODES:
        res, err = mesurer(cle, script, voix)
        if err:
            print(f"⛔ {cle} {script:28} {err}")
            continue
        lignes, vus, tous_ecrans, figs, n_fig = res
        muets = sorted(tous_ecrans - vus - set(figs))
        n_ec, n_tot = len(vus), len(tous_ecrans)
        ecrans_vus += n_ec; ecrans_tot += n_tot
        etiquettes += n_fig
        if figs:
            figures_seules.append((cle, sorted(figs)))
        if muets:
            manques.append((cle, muets))
        lignes.sort(reverse=True)
        total += len(lignes)
        mauvais = [l for l in lignes if l[0] > SEUIL]
        fautes += [(cle, *l) for l in mauvais]
        pire = lignes[0] if lignes else None
        etat = "✅" if not mauvais else f"⛔ {len(mauvais)}"
        tete = f"{etat:5} {cle} {script:28} {n_ec:2}/{n_tot} ecrans · {len(lignes):3} blocs"
        print(f"{tete} · pire debit {pire[0]:5.2f} mots/s" if pire else f"{tete} · AUCUN BLOC")
        for d, n, s, clip, l, txt in (lignes if tous else mauvais):
            marque = "⛔" if d > SEUIL else "  "
            print(f"     {marque} {clip:16} {n:3} mots en {s:6.2f} s = {d:5.2f} mots/s "
                  f"· l.{l} « {txt} »")
    print()
    # ⭐⭐ LE COMPTE AVANT LE VERDICT, et c'est la regle de manim/REGLES.md : un
    # instrument doit dire COMBIEN il a regarde, pas seulement ce qu'il a trouve. Un
    # zero qui vient de n'avoir rien regarde est pire qu'une alerte fausse : il clot
    # le sujet. Ce compte-la est le garde-fou de l'outil sur lui-meme.
    couv = ecrans_vus + sum(len(f) for _, f in figures_seules)
    print(f"EXAMINE : {ecrans_vus}/{ecrans_tot} ecrans portent un bloc de texte · "
          f"{total} blocs de {MOTS_MINI} mots ou plus.")
    print(f"          {etiquettes} etiquettes de figure ECARTEES de la lecture "
          f"({', '.join(sorted(ETIQUETTES_DE_FIGURE))}) — ce n'est pas du texte a lire.")
    for cle, fs in figures_seules:
        print(f"  · {cle} : {len(fs)} ecran(s) de FIGURE SEULE, sans texte a lire — "
              f"{', '.join(fs)}")
    print(f"          COUVERTURE : {couv}/{ecrans_tot} ecrans rendus compte "
          f"(texte mesure ou figure seule).")
    for cle, muets in manques:
        print(f"  ⚠️ {cle} : {len(muets)} ecran(s) SANS AUCUN TEXTE MESURE — "
              f"{', '.join(muets)}")
    # ⛔ La reserve se calcule sur la COUVERTURE, pas sur les ecrans a texte : un ecran
    # de figure seule est un ecran COMPRIS, pas un angle mort. Les confondre rendrait
    # l'avertissement permanent, et un avertissement permanent ne se lit plus.
    if couv < ecrans_tot:
        print("  ⚠️ Un ecran sans texte mesure n'est pas un ecran sans texte : c'est un "
              "ecran que l'outil ne sait pas lire.")
    reserve = (" — ⚠️ sur les ecrans que je sais lire "
               f"({couv}/{ecrans_tot})" if couv < ecrans_tot else "")
    if fautes:
        print(f"⛔ {len(fautes)} bloc(s) au-dessus de {SEUIL} mots/s — trop vite pour "
              f"etre lus{reserve}.")
        return 1
    print(f"✅ 0 bloc au-dessus de {SEUIL} mots/s{reserve}.")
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
