# -*- coding: utf-8 -*-
"""Contre-contrôle du MANIFESTE — série « FONCTIONS SINUS ET COSINUS », Tle spé.

    python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py
    python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --etalonner
    python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --longueurs
    python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --voix
    python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --relire

Recopié de `verifier-accroches-continuite-tvi.py` (27/11/2026) — convention de la maison :
un instrument de série est recopié, pas importé, parce qu'il lit un manifeste à lui.

LA RÈGLE QU'IL MESURE (série espace, 26/11/2026) :

    « Une carte de choix ne doit pas être réfutable en se rappelant l'accroche —
      ni le titre — mot pour mot. »

CE QUI EST NEUF DANS CETTE VERSION, et pourquoi
  · ⭐⭐ IL LIT AUSSI LES SHORTS. Les deux défauts connus de la maison
    (« La grande diagonale d'un cube ne fait pas 45° », « En son milieu ? Non. ») sont
    des défauts de SHORT : la version continuité ne mesurait que des paysages, donc elle
    ne couvrait pas la famille où le défaut est né. Ici : 4 paysages × 2 questions +
    4 shorts × 1 question = 12 questions, 36 cartes.
  · ⭐⭐ `--longueurs` RECALCULE la colonne « long. » du manifeste au lieu de la croire,
    et vérifie que la bonne réponse n'est **jamais** la plus longue des trois. Un chiffre
    écrit à la main dans une note est un souvenir ; celui-ci est mesuré à chaque passage.
    ⛔ C'est le seul défaut de devinabilité qu'une machine attrape dans un QCM.

CE QU'IL NE VOIT PAS, ET C'EST ÉCRIT ICI POUR QU'ON NE S'Y FIE PAS
  · ⛔ il compare des MOTS, pas du sens : « aucune solution » et « la droite ne touche
    pas le cercle » ne partagent aucun mot et disent la même chose ;
  · ⛔ il ne vérifie pas que les trois propositions s'EXCLUENT : aucun instrument ne sait
    le faire ;
  · ⛔ il ne vérifie pas que `02-idee` traite un autre cas que les questions ;
  · ⛔ et il ne regarde AUCUNE figure. Pour cette série-ci c'est la limite qui compte :
    un arc épaissi du mauvais côté, une projection qui tombe à côté de sa valeur, un
    triangle qui n'est pas équilatéral à l'écran — rien de tout cela ne se mesure ici.
    Seule la planche `-ql` REGARDÉE le voit.
"""
import hashlib
import io
import re
import sys
import unicodedata
from pathlib import Path

MANIFESTE = Path(__file__).resolve().parents[1] / "REPRISE-sinus-cosinus-terminale.md"
SEUIL = 0.50          # fixé par l'étalon ci-dessous, pas à vue : --etalonner

VIDES = set("""a au aux avec ce cet cette ces dans de des du elle en est et il ils la
le les leur lui ma mais me même mes moi mon ne ni nos notre nous on ou où par pas peu
peut plus pour qu que quel quelle qui sa sans se ses si son sont sur ta te tes toi ton
tu un une vos votre vous y d l n s c j qu'on quand sa être avoir fait font dit disent
on-ne déjà encore aussi alors donc car comme bien tout toute tous toutes rien
""".split())


def plat(mot):
    """sans accent, sans ponctuation, en minuscules — « À » et « a » sont le même mot.
    ⚠️ On garde π, les barres de fraction et les crochets : « [π/6 ; 5π/6] » doit rester
    différent de « [π/3 ; 2π/3] », sinon toutes les cartes de E2 seraient le même mot."""
    m = unicodedata.normalize("NFD", mot.lower())
    m = "".join(c for c in m if unicodedata.category(c) != "Mn")
    return re.sub(r"[^0-9a-zπ√∞<>=+/,.\[\];−-]", "", m)


def contenu(texte):
    """les mots de contenu d'un texte : ni vides, ni d'une seule lettre.

    ⛔⛔ LA VIRGULE FINALE A FAIT SOUS-COMPTER LA VERSION CONTINUITÉ DEPUIS SON PREMIER
    PASSAGE : `plat` garde la virgule — il le faut, « 0,13 » est un nombre — donc
    « seule, » et « seule » étaient deux mots différents. On retire la ponctuation aux
    DEUX BOUTS seulement."""
    mots = [plat(m).strip(",.;:!?()«»'’—–-") for m in re.split(r"\s+", texte) if m]
    return {m for m in mots if m and m not in VIDES and (len(m) > 1 or m.isdigit()
                                                         or m == "π")}


# ── LES ARBITRAGES DE FRÉDÉRIC ──────────────────────────────────────────────────
# ⛔⛔ FAIRE TAIRE UN INSTRUMENT EST LA FAÇON LA PLUS SIMPLE DE LE FAIRE MENTIR.
# Celui-ci ne se tait donc pas : il DÉPLACE l'alerte dans une liste à part, la nomme, la
# date, et l'affiche à CHAQUE passage avec la décision qui l'a close.
# ⚠️ La clé est (épisode, question, LETTRE), et la valeur porte l'EMPREINTE du couple
# (titre, accroche) : si l'un des deux change d'un seul caractère, l'arbitrage périme
# tout seul et l'alerte revient en le disant.
# ⏳ Au 29/11/2026 cette table est VIDE : les trois recouvrements volontaires de cette
# série (E1 accroche / E2 accroche / E4 accroche, § 9) sont mesurés SOUS le seuil, donc
# il n'y a rien à arbitrer. Ils restent écrits dans le manifeste parce qu'ils sont des
# choix d'écriture, pas des défauts — et si une réécriture les fait passer au-dessus du
# seuil, c'est ici qu'ils viendront, avec la parole de Frédéric.
ARBITRAGES = {}


def empreinte(titre, accroche):
    """Ce sur quoi un arbitrage porte : le couple (titre, accroche), pas la date."""
    return hashlib.sha1((titre + chr(10) + accroche).encode("utf-8")).hexdigest()[:10]


# ⭐ Le pied de page commun, retiré du texte mesuré — et SEULEMENT lui, à la forme
# exacte. « Deux questions-pauses et un défi corrigé » clôt toutes les accroches de
# toutes les séries : son « Deux » faisait crier une carte « exactement deux » dans la
# série continuité, l'instrument lisant un nombre de questions comme un nombre de
# solutions. ⛔ Retirer du texte mesuré ce qui dérange est la façon la plus simple de
# faire mentir un instrument : la coupe est donc à forme fixe, et elle s'affiche.
PIEDS = (r"\n?(Une|Deux|Trois) questions?-pauses[^\n]*\n?",
         r"\n?Entraîne-toi sur eleveai\.fr\n?")


def lire_episodes(src):
    """Découpe le manifeste : 4 paysages (`## 9.N E<d> · `id``) et 4 shorts
    (`### S<d> · `id``). ⛔ Il CRIE s'il ne retrouve pas sa structure : un parseur qui
    rend une liste vide ferait passer ce contrôle pour un succès."""
    blocs = re.split(r"\n#{2,3} (?:9\.\d+ )?([ES]\d) · `([a-z0-9-]+)`\n", src)
    if len(blocs) < 4:
        sys.exit("⛔ aucun épisode trouvé : le manifeste a changé de forme")
    episodes = []
    for i in range(1, len(blocs), 3):
        num, ident, corps = blocs[i], blocs[i + 1], blocs[i + 2]
        t = re.search(r"\*\*Titre\*\* : \*(.+?)\*\n", corps)
        a = re.search(r"\*\*Accroche\*\* :\n\n((?:> ?.*\n)+)", corps)
        if not t or not a:
            sys.exit(f"⛔ {num} : titre ou accroche introuvable")
        accroche = "\n".join(l.lstrip("> ").rstrip() for l in a.group(1).splitlines())
        for pied in PIEDS:
            accroche = re.sub(pied, "\n", accroche)
        questions = []
        # ⛔⛔ `[^\n]*\n(\|` NE MARCHE PAS, ET IL ÉCHOUE EN SILENCE. Entre l'en-tête de
        # question et son tableau il y a une LIGNE VIDE (markdown l'exige pour que le
        # tableau se rende). La première version de ce parseur a donc rendu 0 question
        # sur 12, et le mode `--longueurs` a affiché « 0 cartes mesurées · 0 question
        # devinable » — un vert parfait, qui ne mesurait rien. ⭐ C'est exactement « un
        # instrument qui sous-compte se tait » : d'où le garde-fou de `main()`, qui
        # EXIGE 2 questions par paysage et 1 par short, et qui sort en erreur sinon.
        # ⛔⛔ ET `[^\n]*` NE SUFFIT PAS NON PLUS : deux énoncés de E3 font plus de 90
        # caractères et sont donc COUPÉS SUR DEUX LIGNES dans la note. Le parseur en a
        # perdu les deux questions — 30 cartes au lieu de 36 — et seul le garde-fou du
        # compte l'a dit. ⭐ On accepte donc un en-tête multiligne (`.*?` en re.S) et on
        # s'arrête à la ligne vide qui précède le tableau.
        for q in re.finditer(r"\*\*Question(?: \d)? \(`(\d\d)`\).*?\n\n(\|.+?\n)\n",
                             corps, re.S):
            cartes = []
            for ligne in q.group(2).splitlines():
                m = re.match(r"\| (\*\*)?([ABC])(\*\*)? \| (.+?) \| *(\d+) \|(.*)\|",
                             ligne)
                if m:
                    cartes.append((m.group(2), m.group(4).strip(), int(m.group(5)),
                                   "✅" in m.group(6)))
            questions.append((q.group(1), cartes))
        episodes.append((num, ident, t.group(1), accroche, questions))
    return episodes


def segments(texte):
    """⭐⭐ LA MESURE SE FAIT SEGMENT PAR SEGMENT, ET C'EST TOUT LE SUJET.

    Comparer une carte à l'accroche ENTIÈRE fait crier sur des coïncidences : trois mots
    dans trois phrases différentes ne réfutent rien, personne ne se souvient d'une
    accroche en vrac. Une carte réfutable l'est par UNE phrase. On coupe aux points, aux
    points-virgules, aux deux-points et aux puces, et on garde le pire segment."""
    return [s for s in re.split(r"[.;:!?\n•]", texte) if s.strip()]


def part(carte, texte):
    """la part des mots de la carte que le PIRE segment du texte contient."""
    mots = contenu(carte)
    if not mots:
        return 0.0, set()
    pire, vus = 0.0, set()
    for seg in segments(texte):
        dedans = mots & contenu(seg)
        if len(dedans) / len(mots) > pire:
            pire, vus = len(dedans) / len(mots), dedans
    return pire, vus


# ── L'ÉTALON ────────────────────────────────────────────────────────────────────
# ⭐⭐ « Un instrument sans étalon ne mesure rien. » Les quatre cas ci-dessous sont RÉELS,
# pris dans manim/REPRISE-espace-terminale.md : deux défauts constatés à la relecture
# (avant correction) et les deux réécritures que Frédéric a validées. Le seuil doit les
# séparer. ⛔ Ce ne sont pas des données de production : c'est la règle graduée.
# ⚠️ ET LA MARGE EST NULLE DU CÔTÉ « DOIT CRIER » : les deux défauts connus tombent
# exactement SUR le seuil. Un mot de plus dans une de ces cartes et l'instrument se tait.
# Donc il CONFIRME, il n'innocente pas.
ETALON = [
    ("E10 espace, AVANT", "La grande diagonale d'un cube ne fait pas 45°", "45 degrés", True),
    ("E12 short, AVANT", "En son milieu ? Non.", "au milieu de [AG]", True),
    ("E10 short, APRÈS", "Beaucoup de copies se trompent", "45 degrés", False),
    ("E12 short, APRÈS", "Pas là où on le croit.", "au milieu de [AG]", False),
]


def etalonner():
    print(f"ÉTALON — seuil {SEUIL:.0%}\n")
    faux = 0
    for nom, source, carte, doit_crier in ETALON:
        p, _mots = part(carte, source)
        crie = p >= SEUIL
        etat = "OK " if crie == doit_crier else "⛔ "
        faux += crie != doit_crier
        attendu = "doit crier" if doit_crier else "doit se taire"
        print(f"  {etat}{nom:20s} {p:4.0%}  ({attendu})  « {carte} » / « {source} »")
    print(f"\n{len(ETALON)} cas, {faux} désaccord(s).")
    if faux:
        print("⛔ Le seuil ne sépare plus les cas connus : ne pas se fier aux alertes.")
    return 1 if faux else 0


# ── LA DEVINABILITÉ PAR LA LONGUEUR (--longueurs) ───────────────────────────────
# ⭐⭐ LE SEUL DÉFAUT DE DEVINABILITÉ QU'UNE MACHINE ATTRAPE. Si la bonne réponse est la
# plus longue des trois, un élève gagne sans rien savoir — mesuré dans ce dépôt sur la
# 6e et le cycle 3. Ici on fait DEUX choses :
#   1. on RECALCULE la colonne « long. » du manifeste et on crie si elle a dérivé (un
#      chiffre écrit à la main dans une note est un souvenir) ;
#   2. on crie si la bonne réponse est STRICTEMENT la plus longue des trois.
# ⚠️ Une égalité ne crie pas : deux cartes de même longueur ne donnent aucun indice.
# ⛔ Et ce que ça ne voit pas : la PLAUSIBILITÉ. Un leurre court et absurde reste un
# mauvais leurre même quand la longueur est bonne.
def longueurs():
    src = io.open(MANIFESTE, encoding="utf-8").read()
    episodes = lire_episodes(src)
    ecarts, crie, vues = 0, 0, 0
    # ⛔ LE GARDE-FOU, et il a servi dès le premier passage : sans lui ce mode a affiché
    # « 0 cartes mesurées · 0 question devinable » parce que son parseur ne trouvait
    # aucun tableau. Un mode de mesure qui ne mesure rien doit CRIER, pas rendre zéro.
    attendu = sum(1 if e[0].startswith("S") else 2 for e in episodes)
    trouve = sum(len(q[1]) for e in episodes for q in e[4])
    if trouve != 3 * attendu:
        sys.exit(f"⛔ {trouve} cartes lues, il en faut {3 * attendu} "
                 f"({attendu} questions × 3) : le manifeste a changé de forme")
    for num, ident, _t, _a, questions in episodes:
        for cle, cartes in questions:
            vraies = {l: len(t) for l, t, _n, _b in cartes}
            for lettre, texte, declaree, _bonne in cartes:
                vues += 1
                if vraies[lettre] != declaree:
                    ecarts += 1
                    print(f"   ⛔ {num} {cle} carte {lettre} — le manifeste déclare "
                          f"{declaree} caractères, il y en a {vraies[lettre]} "
                          f"(« {texte} »)")
            bonne, tb = next((l, t) for l, t, _n, b in cartes if b)
            maxi = max(vraies.values())
            autres = max(v for l, v in vraies.items() if l != bonne)
            if vraies[bonne] == maxi and vraies[bonne] > autres:
                crie += 1
                print(f"   ⛔ {num} {cle} — la BONNE réponse ({bonne}, "
                      f"{vraies[bonne]} car.) est la PLUS LONGUE des trois "
                      f"(la suivante : {autres}). Devinable sans savoir : « {tb} »")
            else:
                ex = "à égalité" if vraies[bonne] == maxi else f"{maxi} ailleurs"
                print(f"   OK {num} {cle} — bonne réponse {bonne} à "
                      f"{vraies[bonne]} car., plus longue {ex}")
    print(f"\n{vues} cartes mesurées · {ecarts} longueur(s) fausse(s) dans le manifeste "
          f"· {crie} question(s) devinable(s) par la longueur.")
    print("⛔ Ce mode ne juge pas la PLAUSIBILITÉ d'un leurre : un leurre court et "
          "absurde reste mauvais.")
    return 1 if (ecarts or crie) else 0


# ── LA VOIX CONTRE LE MANIFESTE (--voix) ────────────────────────────────────────
# ⭐⭐ Le défaut cherché : l'écran affiche « 2 », la voix dit « deux », et le `au_mot` du
# script Manim ira chercher un mot absent des marques. Ou pire : la voix reformule une
# proposition, et l'élève lit autre chose que ce qu'il entend.
# ⚠️ Il ne vaut QUE pour les épisodes déjà écrits dans VOIX-sinus-cosinus.md : ceux qui
# manquent sont annoncés « voix pas encore écrite », JAMAIS comptés comme bons.

VOIX = Path(__file__).resolve().parent / "VOIX-sinus-cosinus.md"

CHIFFRES = {
    "zero": "0", "un": "1", "une": "1", "deux": "2", "trois": "3", "quatre": "4",
    "cinq": "5", "six": "6", "sept": "7", "huit": "8", "neuf": "9", "dix": "10",
    "onze": "11", "douze": "12", "treize": "13", "quatorze": "14", "quinze": "15",
    "seize": "16", "vingt": "20", "trente": "30", "pi": "π",
}

SYMBOLES = set("ℝ∞[]{}()<>=√≈≠⩽⩾≤≥∪∩/−–+°π∫")

# ⭐⭐ LES ABRÉVIATIONS SONT LA MÊME FAMILLE QUE LES SYMBOLES, et il a fallu deux écarts
# pour le voir. L'instrument a d'abord crié sur E4 `04` carte A (« 2 sin(2x) ») et S3
# `02` carte B (« sin x ») : deux cartes pourtant JUSTES, dont la voix dit « 2 sinus de
# 2 x » et « sinus de x ». L'écran d'un cours de maths abrège `sin`, `cos`, `dx` — la
# voix, elle, est LUE, donc elle les développe. Les deux sont justes, et aucune machine
# ne peut dire qu'ils désignent la même chose.
# ⛔ On ne fait donc PAS taire l'instrument : on le fait CLASSER, comme pour les
# symboles, et la carte part dans la liste « à relire ».
# ⚠️ Et il faut en tirer la conséquence au lieu de l'enterrer : dans CETTE série, 23 des
# 36 cartes sont inclassables par la machine (contre 7 sur 30 dans la série continuité),
# parce que presque toute carte porte un π, un crochet ou un `sin`. **`--voix` ne couvre
# donc qu'un tiers des cartes ici**, et les 23 autres sont relues à l'œil — c'est écrit
# dans la note, § 10.2, avec le résultat de cette relecture.
ABREVIATIONS = ("sin", "cos", "tan", "ln", "dx", "d x", "exp")


def symbolique(texte):
    """un texte d'écran qu'une voix ne peut PAS prononcer tel quel : un symbole, ou une
    abréviation de fonction que la voix développe."""
    if any(c in SYMBOLES for c in texte):
        return True
    bas = texte.lower()
    return any(a in bas for a in ABREVIATIONS)


def mots_compares(texte):
    """les mots d'un texte, nombres écrits en lettres remis en chiffres.
    ⭐ « f(1) » devient « f de 1 », parce que c'est ce que la voix prononce."""
    texte = re.sub(r"([a-zA-Zα-ω])\s*\(\s*(-?[\d,]+)\s*\)", r"\1 de \2", texte)
    bruts = [plat(m) for m in re.split(r"[\s'’]+", texte) if m]
    sortis = []
    for m in bruts:
        m = m.strip(",.;:!?()[]")
        if m:
            sortis.append(CHIFFRES.get(m, m))
    return sortis


def verifier_voix():
    if not VOIX.exists():
        print("⚠️ pas de VOIX-sinus-cosinus.md : rien à comparer")
        return 0
    src = io.open(MANIFESTE, encoding="utf-8").read()
    voix = io.open(VOIX, encoding="utf-8").read()
    ecarts, vus, ecrits = 0, 0, 0
    arelire = []
    for num, ident, _titre, _accroche, questions in lire_episodes(src):
        entete = "\n# " + num + " · `" + ident + "`\n"
        if entete not in voix:
            print("   ⏳ " + num + " · " + ident + " — voix pas encore écrite")
            continue
        ecrits += 1
        corps = voix.split(entete, 1)[1].split("\n# ", 1)[0]
        souci = 0
        for cle, cartes in questions:
            cq = re.search(r"\*\*" + cle + r"-question\*\* : (.+)", corps)
            cr = re.search(r"\*\*" + cle + r"b-reponse\*\* : (.+)", corps)
            if not cq or not cr:
                print("   ⛔ " + num + " " + cle + " : clip de question ou de réponse absent")
                ecarts += 1
                souci += 1
                continue
            dits = mots_compares(cq.group(1))
            for lettre, texte, _n, _bonne in cartes:
                vus += 1
                attendus = mots_compares(texte)
                trouve = any(dits[i:i + len(attendus)] == attendus
                             for i in range(len(dits) - len(attendus) + 1))
                if not trouve and symbolique(texte):
                    # ⭐⭐ FAMILLE CONNUE, ET STRUCTURELLE — pas un défaut. L'écran d'un
                    # cours de maths écrit « [π/6 ; 5π/6] » ; la voix, elle, est LUE.
                    # Les deux sont justes, et aucune machine ne peut dire qu'ils
                    # désignent la même chose. ⛔ On ne fait donc PAS taire l'instrument :
                    # on le fait dire autre chose, et la ligne demande une relecture.
                    arelire.append(num + " " + cle + " carte " + lettre + " : « " +
                                   texte + " »")
                elif not trouve:
                    ecarts += 1
                    souci += 1
                    print("   ⛔ " + num + " " + cle + " carte " + lettre +
                          " — l'écran dit « " + texte + " », la voix ne le reprend pas "
                          "mot pour mot")
            bonne = next(l for l, _t, _n, b in cartes if b)
            if not cr.group(1).startswith("Réponse " + bonne + "."):
                ecarts += 1
                souci += 1
                print("   ⛔ " + num + " " + cle + "b — la voix n'annonce pas « Réponse "
                      + bonne + ". »")
            if "Mets pause, et choisis !" not in cq.group(1):
                ecarts += 1
                souci += 1
                print("   ⛔ " + num + " " + cle + " — la voix ne finit pas par "
                      "« Mets pause, et choisis ! »")
        if not souci:
            symb = sum(1 for l in arelire if l.startswith(num + " "))
            tot = sum(len(c) for _k, c in questions)
            print("   OK " + num + " · " + ident + " — " + str(len(questions)) +
                  " question(s), " + str(tot - symb) + " carte(s) reprise(s) mot pour "
                  "mot, " + str(symb) + " en symboles (à relire)")
    print("\n" + str(ecrits) + " épisode(s) mis en voix, " + str(vus) +
          " cartes comparées, " + str(ecarts) + " écart(s).")
    if arelire:
        print("\n⚠️ " + str(len(arelire)) + " carte(s) écrite(s) en SYMBOLES à l'écran : "
              "la voix les dit en toutes lettres, et aucune machine ne peut vérifier "
              "qu'elle dit la même chose. À RELIRE une par une :")
        for ligne in arelire:
            print("   · " + ligne)
    return 1 if ecarts else 0


# ── LA FICHE DE RELECTURE (--relire) ────────────────────────────────────────────
# ⭐⭐ Elle est GÉNÉRÉE depuis le manifeste, jamais recopiée à côté. Une liste tenue à la
# main à côté d'un registre est l'accident déjà arrivé trois fois dans ce dépôt.
FICHE = MANIFESTE.parent / "RELECTURE-sinus-cosinus.md"

A_TRANCHER = """## Ce qu'il y a à trancher

1. **Les 8 titres et les 8 accroches** ci-dessous. La question pour chacun : *est-ce
   qu'un élève qui se souvient de cette phrase peut éliminer une carte sans réfléchir ?*
   L'instrument mesure les mots, il ne mesure pas le sens.
2. **Trois recouvrements VOULUS** (⛔ ce ne sont pas des défauts), tous mesurés sous le
   seuil :
   · E1, l'accroche dit « repasse deux fois par la même hauteur » — et `07` est
     exactement le cas où ça n'arrive pas. Elle rend le leurre A **tentant** ;
   · E2, la puce ⚠️ annonce « deux intervalles » — et `07` est le cas où l'arc n'en donne
     qu'un. Même mécanique ;
   · E4, la puce « le 1/a … et pourquoi ce n'est pas un a » **élimine le leurre A** de
     `04`. C'est le plus fort des trois : il ne reste qu'un choix à deux sur le signe.
3. **S3, son titre** : « Le moins, tu peux le voir au lieu de l'apprendre » — la bonne
   carte est `−sin x`, et la carte C porte aussi un moins. Variante prête si le titre
   paraît trop bavard : « Pourquoi cette dérivée est négative · Tle spé ».
4. **Les cartes écrites en symboles** (marquées ⚠ ci-dessous) : l'écran écrit
   « [π/6 ; 5π/6] », la voix dit « pi sur six, cinq pi sur six, crochets fermés ». Les
   deux sont justes, et aucune machine ne peut vérifier qu'elles disent la même chose.
   ⚠️ Dans cette série la famille est énorme : presque toute carte porte un π.
"""


def fiche_relecture():
    src = io.open(MANIFESTE, encoding="utf-8").read()
    episodes = lire_episodes(src)
    out = ["# RELECTURE — série « FONCTIONS SINUS ET COSINUS », terminale spé",
           "",
           "> ⛔ **FICHIER GÉNÉRÉ. Ne pas l'éditer.** On corrige",
           "> `manim/REPRISE-sinus-cosinus-terminale.md` (§ 9), puis on relance :",
           "> `python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --relire`",
           "",
           "Les titres et les accroches des 4 paysages et des 4 shorts, chacun **en face",
           "des cartes qu'il annonce**. Rien ici n'est recopié : tout est relu dans le",
           "manifeste.",
           "",
           A_TRANCHER,
           "---", ""]
    for num, ident, titre, accroche, questions in episodes:
        out += [f"## {num} · `{ident}`", "",
                "### Titre", "", f"> **{titre}**", "",
                "### Accroche", ""]
        out += ["> " + l if l.strip() else ">" for l in accroche.splitlines()]
        out += ["", "### Les cartes que ce titre et cette accroche annoncent", "",
                "| | proposition | | long. | titre | accroche |",
                "|---|---|---|---|---|---|"]
        for cle, cartes in questions:
            for lettre, texte, _n, bonne in cartes:
                pt, _ = part(texte, titre)
                pa, _ = part(texte, accroche)
                marque = "✅" if bonne else ""
                symb = " ⚠" if symbolique(texte) else ""
                out.append(f"| `{cle}` **{lettre}** | {texte}{symb} | {marque} | "
                           f"{len(texte)} | {pt:.0%} | {pa:.0%} |")
        out += ["", "⭐ Le pourcentage est la part des mots d'une carte que contient **un",
                "seul segment** du titre ou de l'accroche. Au-delà de 50 %, l'instrument",
                "crie (seuil étalonné sur les deux titres fautifs de la série espace).",
                "⚠ = carte écrite en symboles : non vérifiable par la machine.",
                "", "---", ""]
    io.open(FICHE, "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(f"fiche écrite : {FICHE}")
    print(f"{len(episodes)} épisodes, "
          f"{sum(len(q[1]) for e in episodes for q in e[4])} cartes.")
    return 0


def main():
    if "--etalonner" in sys.argv:
        return etalonner()
    if "--longueurs" in sys.argv:
        return longueurs()
    if "--voix" in sys.argv:
        return verifier_voix()
    if "--relire" in sys.argv:
        return fiche_relecture()
    src = io.open(MANIFESTE, encoding="utf-8").read()
    episodes = lire_episodes(src)
    alertes, cartes_vues = 0, 0
    arbitres = []
    for num, ident, titre, accroche, questions in episodes:
        print(f"\n{num} · {ident}")
        print(f"   titre : {titre}")
        attendu = 1 if num.startswith("S") else 2
        if len(questions) != attendu:
            sys.exit(f"⛔ {num} : {len(questions)} question(s), il en faut {attendu}")
        for cle, cartes in questions:
            if len(cartes) != 3:
                sys.exit(f"⛔ {num} {cle} : {len(cartes)} carte(s), il en faut 3")
            if sum(1 for _l, _t, _n, bonne in cartes if bonne) != 1:
                sys.exit(f"⛔ {num} {cle} : il faut exactement une bonne réponse")
            for lettre, texte, _n, bonne in cartes:
                cartes_vues += 1
                for source, nom in ((titre, "titre"), (accroche, "accroche")):
                    p, mots = part(texte, source)
                    if p >= SEUIL and (num, cle, lettre) in ARBITRAGES:
                        quand, pourquoi, emp = ARBITRAGES[(num, cle, lettre)]
                        vraie = empreinte(titre, accroche)
                        if vraie != emp:
                            alertes += 1
                            print(f"   ⛔ {cle} carte {lettre} — {p:.0%}, et "
                                  f"l'ARBITRAGE DU {quand} EST PÉRIMÉ : le titre ou "
                                  f"l'accroche ont changé depuis ({emp} → {vraie}). "
                                  f"À reprendre.")
                            continue
                        arbitres.append((num, cle, lettre, nom, p, quand, pourquoi))
                        print(f"   ⚖️  {cle} carte {lettre} — le {nom} à {p:.0%}, "
                              f"ARBITRÉ le {quand}")
                        continue
                    if p >= SEUIL:
                        alertes += 1
                        # ⚠️ « DÉSIGNE », et pas « ÉLIMINE » : sur un LEURRE, un titre
                        # qui le reprend mot pour mot peut aussi bien le faire écarter
                        # (« c'est trop évident ») que le rendre ATTIRANT. L'instrument
                        # voit le recouvrement ; le SENS de l'effet se lit, et c'est une
                        # décision d'écriture.
                        quoi = "DONNE LA RÉPONSE" if bonne else "DÉSIGNE UN LEURRE"
                        print(f"   ⛔ {cle} carte {lettre} — le {nom} {quoi} "
                              f"({p:.0%} de ses mots : {' '.join(sorted(mots))})")
            bonne = next(l for l, _t, _n, b in cartes if b)
            pire = max(max(part(t, titre)[0], part(t, accroche)[0])
                       for _l, t, _n, _b in cartes)
            print(f"   {cle} : 3 cartes, bonne réponse {bonne} — "
                  f"recouvrement max {pire:.0%}")
    paysages = sum(1 for e in episodes if e[0].startswith("E"))
    shorts = len(episodes) - paysages
    print(f"\n{paysages} paysage(s) + {shorts} short(s), "
          f"{sum(len(q[1]) for e in episodes for q in e[4])} cartes mesurées, "
          f"{alertes} alerte(s) OUVERTE(S) au-dessus de {SEUIL:.0%}, "
          f"{len(arbitres)} arbitrée(s).")
    if arbitres:
        print("\n⚖️  CE QUI A ÉTÉ TRANCHÉ, et qui crierait sans cela :")
        vus = set()
        for num, cle, lettre, _nom, _p, quand, pourquoi in arbitres:
            if (num, cle, lettre) in vus:
                continue
            vus.add((num, cle, lettre))
            print(f"   · {num} `{cle}` carte {lettre} — {quand}\n     {pourquoi}")
        print("   ⛔ Un arbitrage ne couvre QUE sa carte. Si le titre ou l'accroche "
              "changent, il est à reprendre.")
    print("⚠️ Un zéro ici ne veut pas dire « les cartes sont bonnes » : l'exclusion "
          "mutuelle, le « autre cas que l'idée » et les FIGURES se relisent à la main.")
    return 1 if alertes else 0


if __name__ == "__main__":
    sys.exit(main())
