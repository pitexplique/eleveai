# manim/poste2/temps-de-lecture-limites.py
# UN BLOC RESTE-T-IL ASSEZ LONGTEMPS POUR ÊTRE LU ? (29/11/2026)
#
# =====================================================================================
# ⛔⛔ DE QUOI CET OUTIL EST RECOPIE, ET POURQUOI IL N'EST PAS PARTAGE
# Recopie de `manim/poste2/temps-de-lecture-derivation.py`, qui sert les SEIZE episodes de la serie
# « derivation et variations » RENDUS EN HD LE 01/12/2026. La convention de terminale
# est de recopier, jamais de modifier l'outil d'une serie deja servie : un outil est
# lu a chaque mesure, et le changer changerait la lecture d'un etat deja rapporte.
# ⭐ Ce qui a change : la table des DOUZE, le dossier de journaux `dry-limites`, et le refus de
#   conclure devant un denominateur nul (les deux modes).
# ⛔⛔ ET LES CHIFFRES DE LA SERIE VOISINE QUI RESTENT CITES ICI (481 blocs,
#   pire 2,52 mots/s, +2,05 s de queue audio) SONT DES PREDICTIONS, PAS DES
#   FAITS : un repere ne se transporte pas sans etre remis a l'epreuve.
#   ⭐ Le SEUIL (3,0 mots/s) et la REGLE d'ecriture (2,6), eux, se
#   transportent : on lit du francais et des lignes de maths dans les deux.
# ⚠️ ET CE QUE SES CHIFFRES VALENT AUJOURD'HUI (01/12/2026) : la serie « limites de
# fonctions » n'a AUCUN episode, AUCUN WAV, AUCUN journal. Cet outil doit donc dire
# « 0 sur 12 » et non tomber, et ses zeros ne temoignent de RIEN tant que le
# denominateur est zero. ⛔ Devant un zero, lire d'abord SUR COMBIEN.
# =====================================================================================
#
#   python -X utf8 manim/poste2/temps-de-lecture-limites.py               # mode PAROLE
#   python -X utf8 manim/poste2/temps-de-lecture-limites.py --bornes      # mode REEL
#   python -X utf8 manim/poste2/temps-de-lecture-limites.py --tous        # tous les blocs
#   python -X utf8 manim/poste2/temps-de-lecture-limites.py --etalonner   # il doit CRIER
#   python -X utf8 manim/poste2/temps-de-lecture-limites.py --etalon-majorants
#
# ⛔⛔ LE MODE DECIDE DU CHIFFRE, ET AUCUN DEBIT NE SE CITE SANS LUI (§ 7 de la note) :
#   · par defaut  = mode PAROLE : une PREDICTION sur un debit constant de 2,529 mots/s.
#     ⛔⛔ LES CHIFFRES DE LA SERIE VOISINE (481 blocs, pire 2,52 mots/s) SONT DES
#     PREDICTIONS ICI, PAS DES FAITS : « un repere ne se transporte pas sans etre
#     remis a l'epreuve » (§ 7, regle 3). Cette serie fera 126 ecrans, pas 196.
#     ⭐ Ecrire sa prediction dans `manim/poste2/.prediction-*.txt` AVANT de
#     mesurer : apres coup, un chiffre semble toujours normal.
#   · `--bornes`   = mode REEL : il lit les bornes `ECRAN` d'un dry run, et depuis que
#     les 16 marques existent ces bornes sont celles du film SONORISE. 465 blocs
#     mesures + 16 MAJORES (le dernier ecran n'a pas de borne de fin), pire 2,20 mots/s
#     et majorant 0,67 sur les 16 — donc 481/481 couverts, 0 au-dessus de la regle.
#   ⚠️ `--muet` est l'ANCIEN nom de `--bornes`, devenu faux le jour des WAV. Accepte,
#      mais il previent.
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
#     le même angle mort que `reperes-logarithme.py` ;
#   · un bloc qui reste à l'écran APRÈS son écran (il n'y en a pas ici : `dire()` ouvre
#     un écran neuf) ;
#   · la LISIBILITÉ au sens graphique — taille, contraste, chevauchement. Ça, c'est la
#     planche.

import ast
import json
import re
import sys
import wave
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

RACINE = Path(__file__).resolve().parents[2]
VOIX = RACINE / "manim" / "voix"
SONS = RACINE / "public" / "sons"
SCENES = RACINE / "manim" / "scripts" / "terminale"
DRY = Path(__file__).resolve().parent / "dry-limites"

EPISODES = [
    ("e1", "lim_reference", "terminale-lim-reference"),
    ("e2", "lim_operations", "terminale-lim-operations"),
    ("e3", "lim_infini", "terminale-lim-infini"),
    ("e4", "lim_point", "terminale-lim-point"),
    ("e5", "lim_asymptote", "terminale-lim-asymptote"),
    ("e6", "lim_defi", "terminale-lim-defi"),
    ("s1", "lim_reference_short", "terminale-lim-reference-short"),
    ("s2", "lim_operations_short", "terminale-lim-operations-short"),
    ("s3", "lim_infini_short", "terminale-lim-infini-short"),
    ("s4", "lim_point_short", "terminale-lim-point-short"),
    ("s5", "lim_asymptote_short", "terminale-lim-asymptote-short"),
    ("s6", "lim_defi_short", "terminale-lim-defi-short"),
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
# le texte FIXE que `page_abonnement()` pose, lu dans le socle (identique aux 6 épisodes)
TEXTE_ABONNEMENT = ["Entraîne-toi sur", "eleveai.fr", "ou sur YouTube", "@eleveai974"]
# ⛔⛔ ET CETTE LISTE EST UNE COPIE A LA MAIN A COTE DE SA SOURCE — l'accident le plus
# repete de la maison. Elle disait « Abonne-toi ! » jusqu'au 06/12/2026, trois jours
# apres que le socle l'ait change : l'outil mesurait alors le temps de lecture d'un
# texte QUI N'EST PLUS A L'ECRAN, et il le faisait sans une alarme.
# ⭐⭐ DONC PAS UNE QUATRIEME NOTE, UN REFUS : on relit le socle et on s'arrete si la
# copie a derive. Six lignes, et la derive devient impossible au lieu d'etre deconseillee.
# ⚠️ On cherche la chaine entre guillemets (`"Abonne-toi !"`), pas la chaine nue : sans
# les guillemets, un libelle cite dans un COMMENTAIRE suffirait a faire passer le
# controle -- et le socle en cite justement l'ancien, pour expliquer la correction.
_SOCLES = [Path(__file__).resolve().parent.parent / "scripts" / "terminale" / n
           for n in ("lim_ecrans.py", "lim_ecrans_short.py")]
for _s in _SOCLES:
    _src = _s.read_text(encoding="utf-8")
    _absents = [t for t in TEXTE_ABONNEMENT if f'"{t}"' not in _src]
    if _absents:
        raise SystemExit(
            f"⛔⛔ TEXTE_ABONNEMENT a DERIVE de son socle. {_s.name} n'ecrit plus : "
            f"{_absents}. Relire l'ecran de fin et corriger la liste ci-dessus — "
            f"⛔ ne pas desarmer ce controle : sans lui l'outil mesure un ecran mort."
        )
# ⛔⛔ LES ETIQUETTES D'UNE FIGURE NE SONT PAS UNE PHRASE. Les cases d'un tableau de
# variations et les noms poses sur une courbe sont du texte AFFICHE, mais on ne les LIT
# pas : on y cherche une case. Les compter comme une phrase fait crier l'outil sur des
# ecrans justes -- c'est la famille de faux positifs annoncee par la note de reprise
# (§ 19.5), qui en nomme deux : E6 `02-idee` et E6 `07b-reponse`.
#
# ⭐⭐ LA LISTE EST MESUREE, PAS RECOPIEE. Celle de la serie sinus
# (`tab_variations`, `c_valeurs`, `c_angles`) n'est PAS transportable : `c_valeurs` et
# `c_angles` sont les helpers du CERCLE trigonometrique, et ils n'existent pas ici. Le
# socle du logarithme a ses propres helpers de figure. Mesure sur les 12 episodes, le
# 30/11/2026 : ces neuf helpers portent **67 chaines dont AUCUNE n'est une phrase**, le
# maximum etant de 3 « mots » et c'est « (0 ; 1) », une etiquette de point.
#   tab_variations 18 chaines (max 2 mots : « 1+ln 2 ») · m_etiq_courbe 20 (max 1 :
#   « exp ») · m_valeur_axe 16 (max 1) · m_asymptote 4 (max 1) · m_frontiere 3 (max 1)
#   · m_pt_nomme 3 (max 3 : « (0 ; 1) ») · m_triangle_pente 2 (max 1) · m_rebond 1
#   (max 1). `m_pt`, `m_demi_droite`, `m_bout_a_bout`, `m_reflechir` et `m_effacer` ne
#   portent AUCUNE chaine : les lister ne peut donc rien cacher.
# ⭐ Les ecarter ne peut cacher aucune phrase, et c'est ca qui autorise a les ecarter.
# ⚠️ Un helper de figure AJOUTE plus tard et portant une vraie phrase echapperait a la
# mesure. ⛔ D'ou la regle : on ne grossit cette liste qu'apres avoir RELU ses chaines,
# et le compte des etiquettes ecartees est AFFICHE -- un ecart muet est un angle mort.
# ⛔⛔⛔ ET CETTE LISTE A ETE CORRIGEE A LA RECOPIE, PARCE QU'ELLE ETAIT FAUSSE DES
# DEUX COTES — c'est la forme « une liste tenue a la main a cote d'un registre », que
# ce projet a payee trois fois :
#   · elle nommait `g_tangente`, `g_secante` et `g_triangle_pente`, TROIS methodes
#     JETEES du socle de cette serie. Trois noms qui n'ecartent plus rien : sans
#     consequence, mais ils font croire que la liste a ete relue ;
#   · et il lui manquait les CINQ objets NEUFS. Celui qui coute : `g_marcheur` pose
#     DEUX etiquettes de valeur par pas (« 2 », « 2,667 »), et un marcheur de quatre
#     pas en pose huit. Non ecartees, ces huit valeurs se comptaient comme du TEXTE A
#     LIRE : le debit de l'ecran montait, et l'instrument aurait crie sur un ecran
#     parfaitement lisible. ⛔ Un instrument qui crie a tort ne se lit plus.
# ⭐ `_controler_liste_figures()`, juste en dessous, confronte maintenant cette liste
# au SOCLE. Un `g_*` ajoute au socle et absent des deux listes fait CRIER : la
# protection ne vient plus d'une relecture qu'on espere, elle vient d'une comparaison.
ETIQUETTES_DE_FIGURE = {"graphe", "plan_axes", "courbe", "pointilles", "bande",
                        "niveau", "tab_variations", "g_etiq_courbe", "g_valeur_axe",
                        "g_pt_nomme", "g_pt", "g_frontiere", "g_effacer",
                        # ⭐ les cinq neufs de la serie
                        "g_marcheur", "g_couloir", "g_mur", "g_fleche_infini",
                        "tab_limites",
                        # ⚠️ heritage : `piste` vient d'un socle voisin, garde au cas
                        # ou un episode l'emprunte. Il n'ecarte rien ici.
                        "piste"}
# ⛔ `tab_limites` Y EST, ET C'EST UN ARBITRAGE. Ses cases (« L + L′ », « ∞ − ∞ ») sont
# du texte qu'on LIT vraiment — mais ce sont des FORMULES posees dans une grille, pas
# un bloc de phrase, et l'instrument ne sait pas mesurer le temps de lecture d'une
# table. ⚠️ Donc la table de l'episode 2 N'EST PAS couverte par cette mesure, et c'est
# a dire, pas a taire : son temps de lecture se juge A L'IMAGE, sur la planche.

# ⭐⭐ LE GARDE QUI REMPLACE LA RELECTURE : la liste ci-dessus contre le SOCLE.
# ⛔ Il ne corrige rien et il ne devine rien : il CRIE un nom, et c'est a un humain de
# decider si ce nom pose des etiquettes de figure ou du texte a lire.
def _controler_liste_figures(socle=None):
    """Rend la liste des methodes `g_*` / `tab_*` du socle qui ne sont NI dans
    `ETIQUETTES_DE_FIGURE` NI declarees comme du texte. Rend [] quand tout est rangé."""
    socle = Path(socle or (SCENES / "lim_ecrans.py"))
    if not socle.exists():
        return ["⛔ socle introuvable : %s — la liste des figures n'a ete confrontee "
                "a RIEN" % socle]
    arbre = ast.parse(socle.read_text(encoding="utf-8"))
    noms = set()
    for n in ast.walk(arbre):
        if isinstance(n, ast.FunctionDef) and (
                n.name.startswith("g_") or n.name.startswith("tab_")):
            noms.add(n.name)
    # ⚠️ les PRIVEES (`_g_etiq`, `_m_etiq`, `_g_inscrire`) ne sont jamais appelees par
    # un episode : elles n'ont rien a faire dans la liste, et leur absence n'est pas
    # une faute.
    dehors = sorted(n for n in noms
                    if n not in ETIQUETTES_DE_FIGURE and not n.startswith("_"))
    return ["⛔⛔ `%s` existe dans le socle et n'est NI dans ETIQUETTES_DE_FIGURE NI "
            "declaree comme du texte a lire : ses chaines sont comptees comme du texte."
            % n for n in dehors]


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
    # ⛔⛔ UN INSTRUMENT QUI MEURT SUR UN FICHIER MANQUANT ARRETE DE MESURER LES AUTRES.
    # Mesure du 01/12 : avec E1 seul ecrit, l'outil levait FileNotFoundError sur la
    # voix de E2 et n'imprimait donc RIEN pour les quatorze suivants -- alors qu'il
    # venait de trouver un bloc a 13,30 mots/s sur E1. ⭐ Un manque se DIT et se
    # compte ; il n'interrompt pas la mesure.
    jv = VOIX / f"{voix}.json"
    if not jv.exists():
        return None, f"pas de voix ({voix}.json)"
    if not (SCENES / f"{script}.py").exists():
        return None, "pas de scene"
    textes = json.loads(jv.read_text(encoding="utf-8"))
    mq = SCENES / f"{script}_marques.json"
    marques = json.loads(mq.read_text(encoding="utf-8-sig")) if mq.exists() else {}
    bornes = bornes_ecrans(cle, script)
    if bornes is None:
        return None, "pas de dry run — lancer bash manim/poste2/dry-limites.sh <script>"
    lignes, vus, bornes_hautes = [], set(), []
    marges = marges_par_clip(script)
    tous_blocs, figures = blocs(script)
    for ligne, clip, genre, extrait, txt in tous_blocs:
        if clip in bornes and txt:
            vus.add(clip)
        if clip is None or clip not in bornes or not txt:
            continue
        deb, fin = bornes[clip]
        if fin is None:
            # ⛔⛔ LE DERNIER ÉCRAN D'UN ÉPISODE N'A PAS DE BORNE DE FIN : la ligne
            # `ECRAN` suivante n'existe pas. Ses blocs sont donc SAUTÉS — et le
            # 01/12 l'outil les sautait EN SILENCE. Mesure : mode PAROLE 481 blocs,
            # mode réel 465, soit **16 blocs** jamais regardés (un par épisode, le
            # `11-abonne` / `04-abonne`), pendant que la ligne de conclusion annonçait
            # « 0 bloc au-dessus du seuil sur 465 blocs ».
            # ⭐ C'est la règle de la maison : un instrument dit COMBIEN il a regardé,
            # ou son zéro ne vaut rien. On les compte, et `main` les imprime.
            #
            # ⛔⛔ ET NON, ON NE LES MODÉLISE PAS. Les WAV existent depuis le 01/12,
            # donc `fin = deb + durée du WAV + marge + RESPIRATION` est tentant. Je l'ai
            # ÉTALONNÉ contre les 152 écrans dont les DEUX bornes existent : médiane
            # +0,020 s, mais **32 écrans sur 152 au-delà de 1 s d'écart**, jusqu'à
            # **−5,005 s**. La cause est lisible : un `self.play(...)` posé APRÈS
            # `attendre_voix` allonge l'écran, et la formule ne le voit pas.
            # ⭐ Un calcul qui MODÉLISE le socle au lieu de le lui demander est une
            # seconde implémentation, et deux implémentations divergent en silence
            # (§ 10.8, leçon n° 6).
            #
            # ⭐⭐ MAIS LE SIGNE DE L'ÉCART SAUVE LA MESURE, et c'est ça qui compte ici :
            # l'écart `prédiction − réel` va de **−5,005 à +0,370 s** sur ces 152
            # écrans. Il est donc presque toujours NÉGATIF — la formule tombe AVANT la
            # vraie fin — et il ne dépasse **+0,370 s** dans l'autre sens. Autrement
            # dit `WAV + marge + RESPIRATION − 0,370` est une **borne INFÉRIEURE sûre**
            # de la durée à l'écran, donc `mots / cette durée` est une **borne
            # SUPÉRIEURE sûre du débit**.
            # ⭐ Et une borne supérieure suffit pour la seule question qu'on pose :
            # « ce bloc dépasse-t-il 2,6 mots/s ? ». Mesuré le 01/12 sur les 16 :
            # **0,67 mots/s au MAXIMUM** (ce sont les pages d'abonnement, 6 mots en
            # plus de 9 s), donc 0 bloc peut dépasser la règle.
            # ⛔ On n'écrit donc PAS un débit pour ces blocs : on écrit un MAJORANT, et
            # la ligne de sortie le dit avec ce mot.
            n = sum(mots(x) for x in txt)
            if n < MOTS_MINI:
                continue
            w = SONS / voix / f"{clip}.wav"
            if not w.exists():
                # ⛔ Pas de WAV : on ne majore rien, et on le DIT (None).
                bornes_hautes.append((clip, ligne, n, None, None,
                                      " / ".join(txt)[:46]))
                continue
            with wave.open(str(w)) as ww:
                d_wav = ww.getnframes() / float(ww.getframerate())
            duree_mini = d_wav + marges.get(clip, RESPIRATION) + RESPIRATION - SUR_ESTIME
            bornes_hautes.append((clip, ligne, n, duree_mini, n / duree_mini,
                                  " / ".join(txt)[:46]))
            continue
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
    return (lignes, vus, set(bornes), figs, sum(figures.values()),
            bornes_hautes), None


# ⭐⭐ LE MODE PAROLE — ET C'EST LE SEUL QUI REPONDE A LA QUESTION AVANT LES WAV.
#
# ⛔⛔ LE MODE PAR DEFAUT (ci-dessus) LIT LES BORNES `ECRAN` D'UN DRY RUN, ET SANS WAV
# CES BORNES NE DECRIVENT AUCUN FILM. Sans voix, `_duree_voix` est nul : `au_mot`
# n'attend rien, et un ecran dure la SOMME DE SES ANIMATIONS -- 4 s la ou le film
# sonorise en durera 40. Mesure du 01/12 sur E1 : `10-finale` sort a 13,30 mots/s,
# alors que sa voix dit 90 mots, soit ~36 s de parole, donc ~1,5 mots/s dans le film.
# ⭐ Le chiffre du mode muet n'est pas faux : il mesure autre chose. Il faut donc dire
# son mode, et ne jamais le comparer au seuil de 3,0 qui a ete etalonne sur des films
# SONORISES. C'est la regle de la maison : « jamais un chiffre sans son mode ».
#
# ⭐⭐ CE MODE-CI NE PREDIT PAS LA DUREE A PARTIR DE RIEN : IL LA CALCULE SUR UN DEBIT
# DE PAROLE MESURE. Les 12 fichiers de marques de la serie du logarithme existent, ils
# ont ete faits a `-Debit -6` -- le meme reglage que celui qui servira ici -- et ils
# datent chaque caractere. Mesure du 01/12, sur les 126 clips :
#     7 721 mots / 3 052,7 s de parole = 2,529 mots/s, et de 1,84 a 3,54 par clip.
# ⚠️ C'est la DERNIERE MARQUE du clip qui borne la parole, pas la fin du WAV : le
# debit sort donc legerement SURESTIME, les durees predites legerement trop courtes,
# et l'outil crie un peu trop. Dans ce sens-la, c'est le bon.
# ⛔ Et ca reste une PREDICTION : le jour des WAV, on remesure en mode muet... non, en
# mode REEL (dry run avec marques), et c'est CE chiffre-la qui decide.
DEBIT_PAROLE = 2.529

# ⭐ LA RESPIRATION DU SOCLE (`lim_ecrans.py:162`), posee le 30/11 par decision de
# Frederic. ⛔ Recopiee ici en CONSTANTE NOMMEE et non glissee en « 0.7 » au milieu
# d'un calcul : un nombre nu dans une formule ne dit pas de quoi il vient.
RESPIRATION = 0.7

# ⭐⭐ LE PIRE SUR-DIMENSIONNEMENT MESURE de la formule « deb + WAV + marge +
# RESPIRATION » contre la vraie borne de fin du dry run, sur les **152 ecrans dont les
# DEUX bornes existent** (01/12/2026) : l'ecart `prediction - reel` va de -5,005 s a
# **+0,370 s**. On retire ce +0,370 pour obtenir une borne INFERIEURE sure de la duree.
# ⚠️ A REMESURER si le socle change sa respiration ou si un episode change ses marges.
SUR_ESTIME = 0.370

# ⛔⛔ LE SEUIL DE L'OUTIL N'EST PAS LA REGLE D'ECRITURE (§ 7 de la note) : il crie a
# 3,0 et la regle est ≤ 2,6. Entre les deux il y a une bande de 0,4 ou l'outil affiche
# un ✅ sur un bloc hors regle. On nomme donc la regle, pour pouvoir en parler.
SEUIL_REGLE = 2.6


def marges_par_clip(script):
    """La marge de fin de chaque ecran, lue dans l'episode (`attendre_voix(marge=)`).

    ⚠️ Elle s'AJOUTE a la respiration de la serie : le socle fait
    `super().attendre_voix(marge = marge + RESPIRATION)`, donc un ecran reste
    `marge + 0,7` seconde apres la derniere syllabe.
    """
    arbre = ast.parse((SCENES / f"{script}.py").read_text(encoding="utf-8"))
    out = {}
    for fonc in [n for n in ast.walk(arbre) if isinstance(n, ast.FunctionDef)]:
        appels = sorted([n for n in ast.walk(fonc)
                         if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)],
                        key=lambda n: (n.lineno, n.col_offset))
        clip = None
        for n in appels:
            a = n.func.attr
            if a in ("dire", "ouvrir", "commentaire") and n.args \
                    and isinstance(n.args[0], ast.Constant):
                clip = n.args[0].value
            if a == "attendre_voix" and clip is not None and clip not in out:
                m = 0.7
                for kw in n.keywords:
                    if kw.arg == "marge" and isinstance(kw.value, ast.Constant):
                        m = float(kw.value.value)
                out[clip] = m
    return out


def mesurer_parole(cle, script, voix, court):
    """Le debit de lecture de chaque bloc, sur un debit de parole MESURE.
    ⛔ Aucun dry run n'est lu : ce mode marche AVANT le premier rendu."""
    jv = VOIX / f"{voix}.json"
    if not jv.exists():
        return None, f"pas de voix ({voix}.json)"
    if not (SCENES / f"{script}.py").exists():
        return None, "pas de scene"
    textes = json.loads(jv.read_text(encoding="utf-8"))
    marges = marges_par_clip(script)
    tous_blocs, figures = blocs(script)
    lignes, vus = [], set()
    for ligne, clip, genre, extrait, txt in tous_blocs:
        if clip not in textes or not txt:
            continue
        vus.add(clip)
        t = textes[clip]
        if genre == "sans-repere":
            j = 0
        else:
            i = t.find(extrait)
            if i < 0:
                continue
            j = i + len(extrait) if genre == "au_fin" else i
        reste = mots(t[j:])
        # ⭐ le temps que le bloc passe a l'ecran : ce qu'il reste de parole apres son
        # repere, plus la marge de fin de l'ecran, plus la respiration de la serie.
        # ⚠️ Un ecran de question garde en plus son compte a rebours (5 s en paysage,
        # 3 s en short) : c'est du temps PENDANT lequel le bloc est lisible.
        a_lecran = reste / DEBIT_PAROLE + marges.get(clip, 0.7) + 0.7
        if clip.endswith("-question") or clip.endswith("-defi"):
            a_lecran += 3.0 if court else 5.0
        n = sum(mots(x) for x in txt)
        if n < MOTS_MINI or a_lecran <= 0:
            continue
        lignes.append((n / a_lecran, n, a_lecran, clip, ligne, " / ".join(txt)[:46]))
    figs = {c: k for c, k in figures.items() if c in textes and c not in vus}
    return (lignes, vus, set(textes), figs, sum(figures.values())), None


def main_parole(tous=False):
    print("=== LE TEMPS DE LECTURE DES BLOCS \u2014 MODE PAROLE ===")
    print(f"    duree d'un bloc a l'ecran = (mots de voix restants / "
          f"{DEBIT_PAROLE} mots/s) + marge de l'ecran + 0,7 s de respiration")
    print(f"    \u26a0\ufe0f debit de parole MESURE sur les 126 clips de la serie du "
          "logarithme (-Debit -6)")
    print(f"    regle : mots decoupes sur les blancs \u00b7 seuil {SEUIL} mots/s \u00b7 "
          f"blocs de {MOTS_MINI} mots et plus\n")
    total, fautes = 0, []
    ecrans_vus, ecrans_tot, manques, etiquettes, figures_seules = 0, 0, [], 0, []
    for cle, script, voix in EPISODES:
        res, err = mesurer_parole(cle, script, voix, cle.startswith("s"))
        if err:
            print(f"\u26d4 {cle} {script:34} {err}")
            continue
        lignes, vus, tous_ecrans, figs, n_fig = res
        muets = sorted(tous_ecrans - vus - set(figs))
        ecrans_vus += len(vus); ecrans_tot += len(tous_ecrans); etiquettes += n_fig
        if figs:
            figures_seules.append((cle, sorted(figs)))
        if muets:
            manques.append((cle, muets))
        lignes.sort(reverse=True)
        total += len(lignes)
        mauvais = [l for l in lignes if l[0] > SEUIL]
        fautes += [(cle, *l) for l in mauvais]
        pire = lignes[0] if lignes else None
        etat = "\u2705" if not mauvais else f"\u26d4 {len(mauvais)}"
        tete = (f"{etat:5} {cle} {script:34} {len(vus):2}/{len(tous_ecrans)} ecrans "
                f"\u00b7 {len(lignes):3} blocs")
        print(f"{tete} \u00b7 pire debit {pire[0]:5.2f} mots/s" if pire
              else f"{tete} \u00b7 AUCUN BLOC")
        for d, n, sec, clip, l, txt in (lignes if tous else mauvais):
            print(f"     \u26d4 {clip:16} {n:3} mots en {sec:6.2f} s = {d:5.2f} mots/s "
                  f"\u00b7 l.{l} \u00ab {txt} \u00bb")
    print()
    couv = ecrans_vus + sum(len(f) for _, f in figures_seules)
    print(f"EXAMINE : {ecrans_vus}/{ecrans_tot} ecrans portent un bloc de texte \u00b7 "
          f"{total} blocs de {MOTS_MINI} mots ou plus.")
    print(f"          {etiquettes} etiquettes de figure ECARTEES de la lecture.")
    for alarme in _controler_liste_figures():
        print("  " + alarme)
    for cle, fs in figures_seules:
        print(f"  \u00b7 {cle} : {len(fs)} ecran(s) de FIGURE SEULE, sans texte a lire "
              f"\u2014 {', '.join(fs)}")
    print(f"          COUVERTURE : {couv}/{ecrans_tot} ecrans rendus compte.")
    for cle, muets in manques:
        print(f"  \u26a0\ufe0f {cle} : {len(muets)} ecran(s) SANS AUCUN TEXTE MESURE "
              f"\u2014 {', '.join(muets)}")
    # ⛔⛔ DEVANT UN DENOMINATEUR NUL, ON NE CONCLUT PAS. « 0 bloc au-dessus du
    # seuil » sur 0 bloc lu est un acquittement qui ne regarde rien, et c'est l'etat
    # NORMAL de cette serie au 01/12 : aucun episode ecrit. La regle n° 1 du § 7 :
    # un instrument dit COMBIEN il a regarde AVANT de dire ce qu'il a vu.
    if total == 0:
        print("⛔ AUCUN BLOC LU (0 bloc, 0 ecran sur %d episodes declares) : il n'y a "
              "RIEN" % len(EPISODES))
        print("   a conclure de ce zero. C'est l'etat NORMAL avant le premier episode.")
        return 0
    if fautes:
        print(f"\u26d4 {len(fautes)} bloc(s) au-dessus de {SEUIL} mots/s.")
        return 1
    print(f"\u2705 0 bloc au-dessus de {SEUIL} mots/s, sur {total} blocs et "
          f"{couv}/{ecrans_tot} ecrans.")
    return 0


def main(tous=False):
    print("=== LE TEMPS DE LECTURE DES BLOCS — serie des LIMITES, mode REEL ===")
    print(f"    regle : mots decoupes sur les blancs · seuil {SEUIL} mots/s · "
          f"blocs de {MOTS_MINI} mots et plus\n")
    total, fautes = 0, []
    ecrans_vus, ecrans_tot, manques = 0, 0, []
    etiquettes, figures_seules = 0, []
    # ⛔⛔ CE QUE CE MODE NE REGARDE PAS, et qu'il taisait jusqu'au 01/12 : les blocs du
    # DERNIER écran de chaque épisode, qui n'a pas de borne de fin. Voir le long
    # commentaire dans `mesurer`. On les compte pour pouvoir le DIRE.
    toutes_bornes, n_bornes = [], 0
    for cle, script, voix in EPISODES:
        res, err = mesurer(cle, script, voix)
        if err:
            print(f"⛔ {cle} {script:28} {err}")
            continue
        lignes, vus, tous_ecrans, figs, n_fig, b_hautes = res
        muets = sorted(tous_ecrans - vus - set(figs))
        n_ec, n_tot = len(vus), len(tous_ecrans)
        if b_hautes:
            toutes_bornes.append((cle, b_hautes))
            n_bornes += len(b_hautes)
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
    for alarme in _controler_liste_figures():
        print("  " + alarme)
    for cle, fs in figures_seules:
        print(f"  · {cle} : {len(fs)} ecran(s) de FIGURE SEULE, sans texte a lire — "
              f"{', '.join(fs)}")
    print(f"          COUVERTURE : {couv}/{ecrans_tot} ecrans rendus compte "
          f"(texte mesure ou figure seule).")
    # ⛔⛔ ET CE QU'IL N'A PAS REGARDE, DIT AVEC SON COMPTE. Sans cette ligne, le
    # « 0 bloc au-dessus du seuil sur 465 blocs » du 01/12 cachait 16 blocs jamais lus,
    # et l'ecart avec les 481 blocs du mode PAROLE n'avait aucune explication ecrite.
    # ⭐⭐ LES BLOCS DU DERNIER ECRAN : MAJORES, PAS SAUTES, ET PAS NON PLUS
    # MESURES. Le dernier ecran d'un episode n'a pas de borne de fin (la ligne `ECRAN`
    # suivante n'existe pas), donc son debit ne se MESURE pas. Jusqu'au 01/12 l'outil
    # les sautait EN SILENCE : « 0 bloc au-dessus du seuil sur 465 blocs » cachait
    # 16 blocs jamais regardes, et l'ecart avec les 481 du mode PAROLE n'avait aucune
    # explication ecrite.
    # ⭐ Ce qu'on en dit maintenant est un MAJORANT sur, et le mot compte : la formule
    # « WAV + marge + RESPIRATION - SUR_ESTIME » est une borne INFERIEURE de la duree,
    # donc mots / duree est une borne SUPERIEURE du debit. Et un majorant suffit a
    # repondre a la seule question posee : ce bloc depasse-t-il 2,6 mots/s ?
    if n_bornes:
        majores = [b for _, bl in toutes_bornes for b in bl if b[4] is not None]
        sans_wav = [(c, b) for c, bl in toutes_bornes for b in bl if b[4] is None]
        pire_maj = max((b[4] for b in majores), default=None)
        print(f"          ⛔ {n_bornes} bloc(s) NON MESURABLE(S) sur "
              f"{len(toutes_bornes)} episode(s) : DERNIER ecran, pas de borne de fin.")
        if majores:
            print(f"             ⭐ MAJORES, et c'est suffisant : debit maximal "
                  f"possible {pire_maj:.2f} mots/s sur les {len(majores)},")
            print(f"             donc {sum(1 for b in majores if b[4] > SEUIL_REGLE)} "
                  f"peut depasser la REGLE de {SEUIL_REGLE} (et "
                  f"{sum(1 for b in majores if b[4] > SEUIL)} le seuil de {SEUIL}).")
            print("             majorant = mots / (WAV + marge + RESPIRATION - "
                  f"{SUR_ESTIME} s), la derniere valeur etant le pire")
            print("             sur-dimensionnement MESURE de cette formule contre les "
                  "152 ecrans a deux bornes.")
            pire = max(majores, key=lambda b: b[4])
            print(f"             le pire : {pire[0]} {pire[2]} mots en >= "
                  f"{pire[3]:.2f} s « {pire[5]} »")
        for cle, b in sans_wav:
            print(f"             ⛔ {cle} {b[0]} : AUCUN WAV, donc meme pas majore "
                  "-- ce bloc n'est pas couvert.")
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
    # ⛔⛔ DEVANT UN DENOMINATEUR NUL, ON NE CONCLUT PAS. « 0 bloc au-dessus du
    # seuil » sur 0 bloc lu est un acquittement qui ne regarde rien, et c'est l'etat
    # NORMAL de cette serie au 01/12 : aucun episode ecrit. La regle n° 1 du § 7 :
    # un instrument dit COMBIEN il a regarde AVANT de dire ce qu'il a vu.
    if total == 0:
        print("⛔ AUCUN BLOC LU (0 bloc, 0 ecran sur %d episodes declares) : il n'y a "
              "RIEN" % len(EPISODES))
        print("   a conclure de ce zero. C'est l'etat NORMAL avant le premier episode.")
        return 0
    if fautes:
        print(f"⛔ {len(fautes)} bloc(s) au-dessus de {SEUIL} mots/s — trop vite pour "
              f"etre lus{reserve}.")
        return 1
    print(f"✅ 0 bloc au-dessus de {SEUIL} mots/s{reserve}.")
    return 0


def etalonner():
    """⛔ Un zero ne vaut rien si on n'a jamais vu l'instrument crier.

    ⛔⛔ L'ETALON DE LA SERIE DU LOGARITHME N'EST PAS TRANSPORTABLE, ET C'EST MESURE :
    il a besoin de SES marques, et il n'y a AUCUNE marque ici. Recopie tel quel, il
    annonce « pas de marques, cas saute » trois fois puis sort en code 1 -- c'est-a-dire
    qu'il ne garde rien tout en ayant l'air de travailler.
    Le SEUIL, lui, se transporte : 3,0 mots/s a ete fixe sur des recalages reels, et
    rien dans la derivation ne le deplace -- on lit du francais et des lignes de maths
    dans les deux cas.

    ⭐⭐ L'ETALON D'ICI PREND UN BLOC REEL ET LE DEPLACE : le meme texte, sur le meme
    ecran, pose a deux instants. A sa vraie place il doit se TAIRE ; pose sur le DERNIER
    mot de son clip -- la ou il ne reste plus une syllabe de voix apres lui -- il doit
    CRIER. C'est le defaut qu'on cherche, reproduit sur les donnees qu'on mesure, et non
    un cas emprunte a une autre serie.
    ⚠️ Si aucun bloc n'est mesurable, l'etalon le DIT au lieu de se taire.
    """
    print("=== ETALON : un bloc reel de la serie, deplace, doit CRIER ===")
    print()
    vus, ok = 0, True
    for cle, script, voix in EPISODES:
        if not (SCENES / f"{script}.py").exists():
            continue
        if not (VOIX / f"{voix}.json").exists():
            continue
        textes = json.loads((VOIX / f"{voix}.json").read_text(encoding="utf-8"))
        marges = marges_par_clip(script)
        tous_blocs, _ = blocs(script)
        # le bloc de PLUS DE MOTS qu'on sait mesurer : un placement tardif s'y voit le
        # mieux.
        choisi = None
        for ligne, clip, genre, extrait, txt in tous_blocs:
            if clip not in textes or not txt or genre not in REPERES:
                continue
            t = textes[clip]
            i = t.find(extrait)
            if i < 0:
                continue
            j = i + len(extrait) if genre == "au_fin" else i
            n = sum(mots(x) for x in txt)
            if n < MOTS_MINI:
                continue
            if choisi is None or n > choisi[0]:
                choisi = (n, clip, mots(t[j:]), marges.get(clip, 0.7), ligne)
        if choisi is None:
            print(f"  ATTENTION {cle} : aucun bloc mesurable, cas saute")
            continue
        n, clip, reste, marge, ligne = choisi
        vus += 1
        court = cle.startswith("s")
        tardif = clip.endswith("-question") or clip.endswith("-defi")
        bonus = (3.0 if court else 5.0) if tardif else 0.0
        for nom, r, doit_crier in (("tel qu'il est", reste, False),
                                   ("pose sur le DERNIER mot", 0, True)):
            sec = r / DEBIT_PAROLE + marge + 0.7 + bonus
            d = n / sec if sec > 0 else float("inf")
            crie = d > SEUIL
            juste = "OK     " if crie == doit_crier else "L'INSTRUMENT SE TROMPE"
            verdict = "CRIE   " if crie else "silence"
            print(f"  {juste} {cle} {clip:16} {nom:24} {n:3} mots en {sec:6.2f} s "
                  f"= {d:6.2f} mots/s  {verdict}")
            ok = ok and (crie == doit_crier)
        print()
    print(f"  seuil = {SEUIL} mots/s . debit de parole {DEBIT_PAROLE} mots/s "
          f". {vus} cas reels examines")
    if vus == 0:
        print("AUCUN cas examine : un etalon qui ne regarde rien ne garde rien.")
        return 1
    if ok:
        print("OK : l'instrument crie sur le bloc deplace et se tait sur sa vraie place.")
        return 0
    print("L'ETALON NE PASSE PAS : ne pas se fier au zero de cet instrument.")
    return 1


def etalon_majorants():
    """⛔⛔ LE « 0 PEUT DEPASSER LA REGLE » DU MODE REEL EST UN VERDICT, DONC IL DOIT
    ETRE VU BASCULER. Il porte sur les 16 blocs du dernier ecran, ceux qu'on ne mesure
    pas mais qu'on MAJORE (voir `mesurer`). Un verdict qu'on n'a jamais vu tomber de
    l'autre cote ne se distingue pas d'une ligne decorative.

    ⭐ On ne fabrique AUCUNE fausse mesure : on deplace le SEUIL de la regle sous le
    majorant reel (0,67 mots/s), et la ligne doit compter les 16. Puis on retire les
    WAV de vue, et elle doit dire qu'elle ne majore plus rien -- l'autre moitie du
    verdict, celle qui dit « ce bloc n'est PAS couvert » au lieu de se taire.
    """
    import contextlib
    import io
    global SEUIL_REGLE, SONS
    ok = rate = 0

    def cas(libelle, motif, present=True):
        nonlocal ok, rate
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            main(False)
        vu = motif in buf.getvalue()
        if vu == present:
            ok += 1
            print(f"  ✅ {libelle}")
        else:
            rate += 1
            print(f"  ⛔ {libelle} — motif « {motif} » "
                  f"{'absent' if present else 'present'}")

    print("=== ETALON DES MAJORANTS DU DERNIER ECRAN ===\n")
    print("--- 1. l'etat reel : le majorant est sous la regle, et la ligne le dit ---")
    cas("les 16 sont annonces NON MESURABLES", "16 bloc(s) NON MESURABLE(S)")
    cas("et MAJORES, avec leur pire majorant", "debit maximal possible 0.67 mots/s")
    cas("et le verdict est 0 au-dessus de la regle", "donc 0 peut depasser la REGLE")

    print("\n--- 2. REGLE abaissee sous le majorant reel : le verdict doit BASCULER ---")
    garde_regle = SEUIL_REGLE
    SEUIL_REGLE = 0.5          # 0,67 > 0,5, donc les 16 deviennent suspects
    try:
        cas("le verdict compte maintenant les 16", "donc 16 peut depasser la REGLE")
        cas("et il ne dit plus 0", "donc 0 peut depasser la REGLE", present=False)
    finally:
        SEUIL_REGLE = garde_regle

    print("\n--- 3. WAV hors de vue : il doit REFUSER de majorer, et le DIRE ---")
    garde_sons = SONS
    SONS = RACINE / "public" / "sons-qui-n-existe-pas"
    try:
        cas("il nomme les blocs non couverts", "AUCUN WAV, donc meme pas majore")
        cas("et il n'annonce plus de majorant", "debit maximal possible", present=False)
    finally:
        SONS = garde_sons

    print("\n--- 4. CONTRE-EPREUVE : tout est revenu en place ---")
    cas("le majorant reel est de nouveau 0.67", "debit maximal possible 0.67 mots/s")
    cas("et le verdict est de nouveau 0", "donc 0 peut depasser la REGLE")

    print(f"\nETALON : {ok} cas au vert sur {ok + rate}")
    if rate:
        print("⛔ L'ETALON NE PASSE PAS : ne pas se fier au « 0 peut depasser » de cet "
              "instrument.")
    return 0 if rate == 0 else 1


if __name__ == "__main__":
    if "--etalon-majorants" in sys.argv:
        sys.exit(etalon_majorants())
    if "--etalonner" in sys.argv:
        sys.exit(etalonner())
    # ⭐⭐ `--bornes` EST LE NOM JUSTE DEPUIS LE 01/12, ET `--muet` ETAIT DEVENU FAUX.
    # Ce mode lit les bornes `ECRAN` d'un dry run. Il s'appelait `--muet` parce qu'avant
    # les WAV ces bornes ne decrivaient aucun film sonorise : sans voix, `_duree_voix`
    # est nul, `au_mot` n'attend rien, et un ecran durait la somme de ses animations.
    # ⛔ Depuis que les 16 marques sont posees, c'est EXACTEMENT L'INVERSE : ce mode est
    # le seul qui mesure le film reel, et c'est le mode PAROLE (par defaut) qui est une
    # prediction sur un debit constant. Garder le nom `--muet` pour le mode REEL etait
    # un contresens, et un nom faux coute le temps du lecteur suivant.
    # ⚠️ `--muet` reste ACCEPTE, et il n'est pas silencieux : il dit qu'il est perime.
    #    Il est cite dans des commentaires, dans la note de reprise et dans des briefs
    #    de sessions ; le retirer d'un coup ferait echouer une commande recopiee.
    if "--bornes" in sys.argv or "--muet" in sys.argv:
        if "--muet" in sys.argv:
            print("⚠️ « --muet » est PERIME : ce mode lit les bornes d'un dry run, et "
                  "depuis les WAV")
            print("   ces bornes sont celles du film SONORISE — il n'a plus rien de "
                  "muet. Dire « --bornes ».\n")
        sys.exit(main("--tous" in sys.argv))
    sys.exit(main_parole("--tous" in sys.argv))
