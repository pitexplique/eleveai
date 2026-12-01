# -*- coding: utf-8 -*-
# manim/poste2/controler-maths-limites.py
#
# =====================================================================================
# ⛔⛔ DE QUOI CET OUTIL EST RECOPIE, ET POURQUOI IL N'EST PAS PARTAGE
# Recopie de `manim/poste2/controler-maths-derivation.py`, qui sert les SEIZE episodes de la serie
# « derivation et variations » RENDUS EN HD LE 01/12/2026. La convention de terminale
# est de recopier, jamais de modifier l'outil d'une serie deja servie : un outil est
# lu a chaque mesure, et le changer changerait la lecture d'un etat deja rapporte.
# ⭐ Ce qui a change : les TROIS TABLES DE CAS qui repartent VIDES (`PLACE_ATTENDUE`, `TITRES`,
#   `VALEURS_VOIX`) et le corps de `controles_valeurs()` qui est vide avec
#   lui, la table des DOUZE, et la ligne de conclusion qui dit maintenant
#   COMBIEN D'EPISODES SUR 12 chaque table couvre.
# ⛔⛔ CETTE DERNIERE CORRECTION EST LA PLUS IMPORTANTE DU LOT : chez la
#   serie voisine, cet outil concluait « 14 voix ouvertes, 40 valeurs
#   verifiees » alors que sa table ne couvrait que **6 fichiers sur 14**.
#   C'est la forme la plus couteuse d'un BON instrument : 0 faute, en ne
#   lisant pas ce qu'on croit qu'il lit.
# ⚠️ ET CE QUE SES CHIFFRES VALENT AUJOURD'HUI (01/12/2026) : la serie « limites de
# fonctions » n'a AUCUN episode, AUCUN WAV, AUCUN journal. Cet outil doit donc dire
# « 0 sur 12 » et non tomber, et ses zeros ne temoignent de RIEN tant que le
# denominateur est zero. ⛔ Devant un zero, lire d'abord SUR COMBIEN.
# =====================================================================================
#
# LES AFFIRMATIONS CHIFFREES DE LA SERIE DERIVATION, RECALCULEES -- JAMAIS RELUES.
# Recopie de `controler-maths-logarithme.py` : la convention terminale est de recopier,
# jamais d'importer ni de modifier l'outil d'une serie deja servie. Une serie en
# production ne doit pas bouger quand on en ecrit une autre.
#
# POURQUOI IL EXISTE
# Une voix validee n'est pas une voix juste. Le « oui » de Frederic porte sur
# l'ECRITURE ; l'arithmetique se relit a part, et se relire ne marche pas : on lit ce
# qu'on a voulu ecrire. Donc ici rien n'est relu. Chaque nombre est RECALCULE :
#   · les derivees, par difference centree a h = 1e-6, comparees a la formule annoncee ;
#   · les maximums et minimums (E7, E8), par balayage fin de l'intervalle ;
#   · les leurres, DEMONTRES FAUX : on evalue les trois cartes et on verifie qu'elles
#     donnent trois valeurs deux a deux differentes, et que la bonne est celle du
#     manifeste.
#
# ⛔⛔ ET IL EXISTE POUR UNE RAISON DE PLUS, PROPRE A CETTE SERIE
# Le § 4.5 de `manim/REPRISE-limites-terminale.md` annonce « A = 8 · B = 8 · C = 8,
# mesure sur l'etat final ». Ce compte etait, au moment ou ce fichier est ecrit, un
# comptage A LA MAIN presente comme une mesure : l'outil qu'il nommait n'existait pas.
# Celui-ci LIT LES SCENES et RECOMPTE -- et il donne le compte sur le nombre de
# questions REELLEMENT TROUVEES, jamais sur 24 supposees.
#
# ET IL LIT LES VOIX
# Un controleur qui ne lit que son propre tableau mesure son tableau. Celui-ci ouvre les
# JSON de `manim/voix/terminale-lim-*.json` et verifie que chaque valeur approchee
# ANNONCEE A L'ELEVE (« 6 metres par seconde ») est bien celle que le calcul donne. Une
# faute de frappe dans une voix est une faute que l'eleve ENTEND.
#
# ⭐ IL DIT COMBIEN IL A REGARDE, A CHAQUE LIGNE DE CONCLUSION. Un outil de cette serie
# a deja annonce « 0 bloc au-dessus du seuil » en n'ayant rien regarde du tout. Devant
# un zero, la premiere question est « sur combien ? ».
#
# ⭐ LES DIX EPISODES NON ECRITS NE SONT PAS UNE FAUTE : ils sont COMPTES COMME ABSENTS,
# et le denominateur le dit (« 6/16 »). Le jour ou leurs fichiers paraissent, l'outil
# les prend SANS MODIFICATION et le denominateur grandit tout seul.
# ⛔ En revanche un fichier `der_*.py` ou `terminale-lim-*.json` INCONNU du manifeste
# CRIE : un repli silencieux ferait compter « absent » un episode qui est la sous un
# autre nom.
#
#   python -X utf8 manim/poste2/controler-maths-limites.py
#   python -X utf8 manim/poste2/controler-maths-limites.py --etalon
#
# ⛔ IL NE CORRIGE RIEN. Il DIT, et il sort en code non nul. Un outil qui corrige tout
# seul cache ce qu'il a corrige.
import ast
import json
import math
import re
import sys
from pathlib import Path

# ⛔⛔ SANS CES DEUX LIGNES, CET OUTIL MEURT EN IMPRIMANT — et il meurt exactement
# sur la branche qui ANNONCE UNE FAUTE. Mesure du 01/12/2026 sur cette machine :
# `sys.stdout.encoding` vaut `cp1252`, et un `print` de ⏳, ⛔ ou ⭐ leve une
# UnicodeEncodeError. Le rapport de couverture de cet outil s'arretait donc au
# milieu de la ligne « table VIDE », par une trace d'erreur — pas par un verdict.
# ⭐ Un outil qui n'a RIEN a dire survit ; celui qui trouve quelque chose meurt.
# C'est la forme meme des neuf fautes du 01/12 : un instrument qui n'arrive pas a
# dire ce qu'il a vu. ⛔ `PYTHONIOENCODING` NE suffit pas : `python -I` l'ignore.
# ⚠️ Mesure de portee : 51 des 99 outils de `manim/poste2` impriment un glyphe hors
# cp1252 sans cette protection. Ils ne sont PAS corriges ici — plusieurs servent des
# series deja rendues en HD, et la maison recopie un outil au lieu de le modifier.
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

RACINE = Path(__file__).resolve().parents[1]
SCENES = RACINE / "scripts" / "terminale"
VOIX = RACINE / "voix"

E = math.e
ln = math.log
exp = math.exp
rac = math.sqrt

CLES_PAYSAGE = ["00-garde", "01-situation", "02-idee", "03-theoreme", "04-question",
                "04b-reponse", "05-appliquer", "06-piege", "07-question", "07b-reponse",
                "08-rediger", "09-defi", "09b-correction", "10-finale", "11-abonne"]
CLES_SHORT = ["00-accroche", "01-image", "02-question", "02b-reponse", "03-commentaire",
              "04-abonne"]

# ⛔ Les variantes U+2A7D / U+2A7E ne se rendent pas : carre vide, et ni le dry run ni
# l'audit ne voient un tofu. Seuls U+2264 / U+2265 sont admis.
GLYPHES_INTERDITS = {"⩽": "≤", "⩾": "≥"}

# ───────────────────────────────────────────────────────────────────────────
# LE MANIFESTE DES SEIZE, tel que le § 4 de la note le fixe.
# `module` est le fichier de scene, `voix` le JSON. Les dix non ecrits y sont deja :
# c'est ce qui fait grandir le denominateur tout seul.
# ───────────────────────────────────────────────────────────────────────────
EPISODES = [
    # tag, module de scene, base de voix, format
    ("E1", "lim_reference", "terminale-lim-reference", "paysage"),
    ("E2", "lim_operations", "terminale-lim-operations", "paysage"),
    ("E3", "lim_infini", "terminale-lim-infini", "paysage"),
    ("E4", "lim_point", "terminale-lim-point", "paysage"),
    ("E5", "lim_asymptote", "terminale-lim-asymptote", "paysage"),
    ("E6", "lim_defi", "terminale-lim-defi", "paysage"),
    ("S1", "lim_reference_short", "terminale-lim-reference-short", "short"),
    ("S2", "lim_operations_short", "terminale-lim-operations-short", "short"),
    ("S3", "lim_infini_short", "terminale-lim-infini-short", "short"),
    ("S4", "lim_point_short", "terminale-lim-point-short", "short"),
    ("S5", "lim_asymptote_short", "terminale-lim-asymptote-short", "short"),
    ("S6", "lim_defi_short", "terminale-lim-defi-short", "short"),
]
SOCLES = {"lim_ecrans", "lim_ecrans_short"}

# =====================================================================================
# ⛔⛔⛔ LES TROIS TABLES DE CAS REPARTENT **VIDES**, ET C'EST UNE DECISION
#
# `PLACE_ATTENDUE`, `TITRES` et (plus bas) `VALEURS_VOIX` nommaient, dans la version
# dont ce fichier est recopie, les HUIT episodes et les HUIT shorts de la serie
# « limites de fonctions », avec leurs titres, leurs accroches, leurs reponses et
# quarante valeurs recalculees. Recopiees ici, chacune de leurs lignes aurait ete un
# CAS QUI NE DESIGNE RIEN : un acquittement sur un episode qui n'existe pas dans cette
# serie, et une couverture annoncee qui n'aurait rien couvert.
#
# ⭐⭐ ET SURTOUT : UNE TABLE HERITEE REND LA COUVERTURE FAUSSE DANS LE BON SENS.
# C'est la faute la plus couteuse que cet outil a commise chez la serie voisine : il
# concluait « 14 voix ouvertes, 40 valeurs verifiees » alors que sa table ne couvrait
# que **6 fichiers sur 14**. Zero faute, en ne lisant pas ce qu'on croyait qu'il
# lisait. ⛔ D'ou le denominateur par FICHIERS de la ligne de conclusion, et d'ou ces
# tables vides : mieux vaut « 0 fichier sur 12 couverts » que « 0 faute ».
#
# ⭐ CHACUNE SE REMPLIT AU FUR ET A MESURE, et le manque est NOMME, pas tu :
#   · un tag absent de `PLACE_ATTENDUE` fait dire « place attendue NON DECLAREE » —
#     la lettre ecrite dans la scene n'est alors confrontee a RIEN, et ca se voit ;
#   · un tag absent de `TITRES` saute le contre-controle du § 4.3 (la reponse dans le
#     titre ou l'accroche), et la ligne de conclusion dit sur combien il a porte ;
#   · une voix presente et absente de `VALEURS_VOIX` CRIE (voir `VOIX_NON_COUVERTES`).
# =====================================================================================

# § 4.5 -- la place de la bonne reponse, telle que le manifeste l'ANNONCE. L'outil la
# confronte a ce que les scenes CONTIENNENT.
# ⚠️ Forme attendue : "E1": ("B", "A") pour un paysage (deux questions), "S1": ("B",)
# pour un short (une seule).
PLACE_ATTENDUE = {
}

# § 4.3 -- les titres, les accroches, et les reponses attendues des deux
# questions-pauses. ⭐ LE CONTRE-CONTROLE : ni le titre ni l'accroche ne contient la
# reponse d'une des questions de son episode.
# ⚠️ Forme attendue : "E1": (titre, accroche, reponse_de_04, reponse_de_07).
TITRES = {
}

alarmes = []
n_controles = 0


def verifier(nom, condition, detail=""):
    global n_controles
    n_controles += 1
    if not condition:
        alarmes.append(f"{nom} -- {detail}")
    return bool(condition)


def proche(a, b, tol=1e-6):
    return abs(a - b) <= tol * max(1.0, abs(a), abs(b))


def derivee(f, x, h=1e-6):
    """Derivee NUMERIQUE par difference centree. ⛔ C'est elle qui juge la formule
    annoncee, et pas l'inverse."""
    return (f(x + h) - f(x - h)) / (2 * h)


def extremum(f, a, b, n=200000):
    """Le minimum et le maximum par BALAYAGE FIN -- pas par la formule qu'on veut
    verifier. Rend (xmin, fmin, xmax, fmax)."""
    pas = (b - a) / n
    xs = [a + pas * i for i in range(1, n)]
    vals = [(f(x), x) for x in xs]
    vmin, xmin = min(vals)
    vmax, xmax = max(vals)
    return xmin, vmin, xmax, vmax


def formule_juste(f, fp, xs, tol=1e-5):
    """La formule annoncee f' est-elle la derivee de f, sur TOUT un echantillon de
    points et pas en un seul ? Un leurre peut coincider en un point."""
    return all(proche(derivee(f, x), fp(x), tol) for x in xs)


def leurre_faux(f, fl, xs, tol=1e-5):
    """⛔ DEMONTRE FAUX : le leurre doit differer de la vraie derivee en AU MOINS un
    point de l'echantillon. Un leurre qui coincide partout n'est pas un leurre."""
    return any(not proche(derivee(f, x), fl(x), tol) for x in xs)


# ───────────────────────────────────────────────────────────────────────────
# 1. LES DERIVEES, LES EXTREMUMS ET LES LEURRES DU MANIFESTE, RECALCULES
#    ⭐ Ces controles ne dependent PAS de l'existence des fichiers : ils portent sur ce
#    que le manifeste (§ 4.3, § 4.4) ANNONCE a l'eleve pour les seize episodes. Les dix
#    non ecrits sont donc deja sous surveillance arithmetique.
# ───────────────────────────────────────────────────────────────────────────

n_derivees = 0


def ctrl_derivee(nom, f, fp, xs, leurres=()):
    """Une formule annoncee + ses leurres, en un geste. Compte les derivees
    recalculees, parce que le denominateur fait partie du resultat."""
    global n_derivees
    n_derivees += len(xs) * (1 + len(leurres))
    verifier(f"{nom} : la formule annoncee EST la derivee", formule_juste(f, fp, xs),
             "difference centree a h = 1e-6 sur "
             + ", ".join(f"x={x:g}" for x in xs))
    for i, fl in enumerate(leurres):
        verifier(f"{nom} : leurre {i + 1} DEMONTRE FAUX", leurre_faux(f, fl, xs),
                 "ce leurre coincide avec la vraie derivee sur tout l'echantillon")


def controles_valeurs():
    """LES AFFIRMATIONS CHIFFREES DU MANIFESTE, RECALCULEES — ⏳ et elle est VIDE.

    ⛔⛔ POURQUOI ELLE EST VIDE, ET POURQUOI CE N'EST PAS UN OUBLI. Dans la version
    dont ce fichier est recopie, cette fonction faisait 400 lignes : les derivees de
    la serie « limites de fonctions », ses maximums, ses leurres demontres faux.
    Chaque ligne nommait un episode (`E1 04 (x⁵)′ = 5x⁴`) qui n'existe pas ici.
    Recopiee, elle aurait rendu « 180 controles, 0 faute » sur une serie dont PAS UN
    SEUL nombre n'aurait ete regarde — la forme la plus pure du faux temoin.

    ⭐ CE QU'ELLE DOIT CONTENIR POUR CETTE SERIE, quand les episodes seront ecrits :
    chaque valeur que le manifeste affirme, RECALCULEE et non relue. Pour des limites,
    ce sont des controles de la forme :
      · une limite annoncee, verifiee par evaluation en des points qui s'approchent
        (`f(10)`, `f(100)`, `f(1000)` tendent-ils vers L ?) ;
      · une asymptote verticale : `f(a + h)` explose-t-il bien quand h -> 0 ?
      · une forme indeterminee : les DEUX branches donnent-elles bien deux limites
        differentes ? (c'est ce qui PROUVE qu'elle est indeterminee) ;
      · un leurre DEMONTRE FAUX : il doit donner une valeur differente de la bonne.
    ⚠️ Les helpers sont deja la et ne demandent rien de plus : `proche`, `derivee`,
    `extremum`, `formule_juste`, `leurre_faux`, `ctrl_derivee`, `verifier`.
    ⛔ Une ligne ici se MESURE, elle ne se relit pas : « on lit ce qu'on a voulu
    ecrire ».
    """
    # ═══ § 4.5 · LE COMPTE DU TABLEAU, ADDITIONNE ════════════════════════════
    # ⭐ Avant de confronter le tableau aux scenes, on ADDITIONNE le tableau lui-meme :
    # une somme fausse dans le manifeste ferait croire a un desequilibre que les scenes
    # n'ont pas, ou l'inverse. ⛔ Ce controle ne depend d'aucun fichier.
    # ⚠️ ET IL NE PORTE QUE SUR CE QUI EST DECLARE : avec une table vide il dit « 0 sur
    # 18 attendues » et ne conclut rien. ⛔ Un « le tableau porte bien 18 questions »
    # ecrit en dur serait rouge tous les jours jusqu'au dernier episode, et un
    # instrument toujours rouge ne se lit plus.
    t45 = [L for lettres in PLACE_ATTENDUE.values() for L in lettres]
    attendu_total = sum(2 if t.startswith("E") else 1 for t, _m, _v, _f in EPISODES)
    print("  · § 4.5 (place de la bonne reponse) : %d place(s) declaree(s) sur %d "
          "attendues au total, pour %d/%d episode(s) declare(s)"
          % (len(t45), attendu_total, len(PLACE_ATTENDUE), len(EPISODES)))
    if PLACE_ATTENDUE:
        verifier("§ 4.5 : chaque paysage declare DEUX places et chaque short UNE",
                 all(len(v) == (2 if k.startswith("E") else 1)
                     for k, v in PLACE_ATTENDUE.items()),
                 "formes trouvees : %s"
                 % {k: len(v) for k, v in PLACE_ATTENDUE.items()})
        # ⭐ L'EQUILIBRE A/B/C ne se juge que sur un tableau COMPLET : sur six places
        # declarees, « A = 2 » ne dit rien. On l'imprime, on ne le verifie qu'a la fin.
        print("    A = %d · B = %d · C = %d sur les %d declarees"
              % (t45.count("A"), t45.count("B"), t45.count("C"), len(t45)))
        if len(t45) == attendu_total:
            for L in "ABC":
                verifier("§ 4.5 : le tableau COMPLET equilibre %s" % L,
                         abs(t45.count(L) - attendu_total / 3) <= 1,
                         "%s = %d sur %d places, soit plus d'un ecart au tiers"
                         % (L, t45.count(L), attendu_total))
    else:
        print("    ⏳ table VIDE : la lettre ecrite dans une scene ne sera confrontee "
              "a RIEN tant qu'elle le reste.")


# ───────────────────────────────────────────────────────────────────────────
# 2. LES VALEURS ANNONCEES A L'ELEVE DANS LES VOIX
#    ⛔ Deux controles en un : le fragment est-il BIEN DANS la voix (donc la valeur est
#    bien annoncee), et la valeur est-elle JUSTE ? Une faute de frappe echoue au
#    premier, une faute de calcul au second.
# ───────────────────────────────────────────────────────────────────────────

VALEURS_VOIX = [
    # (base de voix, cle de clip, fragment litteral, le recalcul)
    # ⏳ VIDE : voir le bloc « LES TROIS TABLES DE CAS REPARTENT VIDES » plus haut.
    # ⭐ Exemple de la forme attendue, pour que la premiere ligne ne s'invente pas :
    #   ("terminale-lim-infini", "05-appliquer", "tend vers 2",
    #    lambda: proche((2 * 1e6 + 1) / (1e6 + 3), 2.0, 1e-5)),
    # ⛔ Le fragment doit etre le texte EXACT de la voix : l'outil verifie D'ABORD
    # qu'il y est (une faute de frappe echoue la), PUIS que la valeur est juste.
]

# ⛔⛔ CE QUE LA TABLE NE COUVRE PAS, NOMME. Un trou nomme vaut mieux qu'un trou comble
# au hasard. ⛔ On n'invente PAS une valeur qui n'est pas recalculable depuis le
# manifeste : on ECRIT ici pourquoi elle ne l'est pas.
# ⚠️ ET UNE RAISON DE MANQUE PERIME PLUS VITE QUE LE MANQUE : chez la serie voisine,
# cette table a porte « terminale-lim-defi : E8 pas encore ecrit » pendant une heure,
# et E8 a ete ecrit le jour meme. Donc la raison se relit quand la voix parait.
# ⭐ Elle est VIDE aujourd'hui, et c'est juste : il n'y a AUCUNE voix, donc aucun trou
# a declarer. Toute voix qui paraitra sans entree dans `VALEURS_VOIX` ni ici CRIERA,
# au lieu de grossir un denominateur en silence.
VOIX_NON_COUVERTES = {}


# ───────────────────────────────────────────────────────────────────────────
# 3. LES FICHIERS : LES SCENES ET LES VOIX, LUS ET RECOMPTES
# ───────────────────────────────────────────────────────────────────────────

def _cles_litterales(noeud):
    """Les chaines litterales d'un sous-arbre, sans les cles de clip ni les miettes."""
    out = []
    for n in ast.walk(noeud):
        if isinstance(n, ast.Constant) and isinstance(n.value, str):
            s = n.value.strip()
            if len(s) >= 2 and not re.match(r"^\d\d[a-z]?-[a-z]", s):
                out.append(s)
    return out


def lire_scene(chemin, format_):
    """⛔ LECTURE PAR AST, PAS PAR IMPORT : importer une scene importerait Manim, et un
    Manim de plus dans ce depot corrompt le cache texte→SVG d'une autre session.

    Rend {"questions": [...], "garde": [textes de l'ecran de garde]}, ou None si le
    fichier ne se lit pas. Chaque question porte :
      cle ("04"/"07"/"02"), choix (les textes des trois cartes), lettre (le 4e membre
      du tuple Qxx), lettre_pause (celle passee a q_pause), index_reponse (celui
      passe a q_reponse).
    """
    src = chemin.read_text(encoding="utf-8")
    arbre = ast.parse(src, filename=str(chemin))

    # a) les tuples Q04 / Q07 / Q02, au niveau du module
    tuples = {}
    for n in arbre.body:
        if isinstance(n, ast.Assign) and len(n.targets) == 1 \
                and isinstance(n.targets[0], ast.Name) \
                and re.fullmatch(r"Q\d\d", n.targets[0].id):
            try:
                tuples[n.targets[0].id[1:]] = ast.literal_eval(n.value)
            except ValueError:
                tuples[n.targets[0].id[1:]] = None

    # b) les appels q_pause(..., "04", t0, "B") et q_reponse(cartes, 1, ...)
    pauses, reponses = {}, []
    for n in ast.walk(arbre):
        if not isinstance(n, ast.Call) or not isinstance(n.func, ast.Attribute):
            continue
        if n.func.attr == "q_pause" and len(n.args) >= 5:
            cle, bonne = n.args[2], n.args[4]
            if isinstance(cle, ast.Constant) and isinstance(bonne, ast.Constant):
                pauses[cle.value] = (bonne.value, n.lineno)
        if n.func.attr == "q_reponse" and len(n.args) >= 2 \
                and isinstance(n.args[1], ast.Constant):
            reponses.append((n.lineno, n.args[1].value))
    reponses.sort()

    # c) l'ecran de garde / d'accroche, pour le contre-controle du titre
    garde = []
    for n in ast.walk(arbre):
        if isinstance(n, ast.FunctionDef) and n.name == "page_de_garde":
            garde = _cles_litterales(n)
        if isinstance(n, ast.FunctionDef) and n.name == "construct" \
                and format_ == "short":
            bornes = {}
            for c in ast.walk(n):
                if isinstance(c, ast.Call) and isinstance(c.func, ast.Attribute) \
                        and c.func.attr == "ouvrir" and c.args \
                        and isinstance(c.args[0], ast.Constant):
                    bornes[c.args[0].value] = c.lineno
            deb = bornes.get("00-accroche", n.lineno)
            fin = bornes.get("01-image", deb + 40)
            garde = [s.value.strip() for s in ast.walk(n)
                     if isinstance(s, ast.Constant) and isinstance(s.value, str)
                     and deb <= getattr(s, "lineno", -1) < fin
                     and len(s.value.strip()) >= 2
                     and not re.match(r"^\d\d[a-z]?-[a-z]", s.value.strip())]

    # d) ⛔ LES CHAINES, PAS LA SOURCE BRUTE. Un commentaire n'est jamais rendu : les
    # deux socles portent justement un commentaire qui CITE « ⩽ » pour l'interdire, et
    # un controle sur la source brute crierait dessus. Ce qui atteint l'ecran, c'est
    # une chaine litterale -- et c'est la seule chose qu'on regarde.
    chaines = [n.value for n in ast.walk(arbre)
               if isinstance(n, ast.Constant) and isinstance(n.value, str)]

    questions = []
    for i, cle in enumerate(sorted(tuples)):
        t = tuples[cle]
        if not (isinstance(t, tuple) and len(t) == 4):
            questions.append({"cle": cle, "choix": None, "lettre": None,
                              "lettre_pause": pauses.get(cle, (None, 0))[0],
                              "index_reponse": None})
            continue
        choix = [" ".join(c) if isinstance(c, (tuple, list)) else str(c)
                 for c in t[1]]
        questions.append({
            "cle": cle, "choix": choix, "lettre": t[3],
            "lettre_pause": pauses.get(cle, (None, 0))[0],
            "index_reponse": reponses[i][1] if i < len(reponses) else None,
        })
    return {"questions": questions, "garde": garde, "source": src,
            "chaines": chaines}


def _mot_entier(aiguille, botte):
    """L'aiguille est-elle dans la botte, AUX FRONTIERES DE MOT ? Sans les frontieres,
    « 12 » se trouverait dans « 120 » et le contre-controle crierait pour rien."""
    return re.search(r"(?<![0-9A-Za-zÀ-ſ])" + re.escape(aiguille)
                     + r"(?![0-9A-Za-zÀ-ſ])", botte) is not None


def _normal(s):
    return re.sub(r"\s+", " ", s).strip().lower()


class Compte:
    """Les denominateurs. ⭐ Un instrument dit COMBIEN il a regarde."""

    def __init__(self):
        self.scenes = 0
        self.voix = 0
        self.questions = 0
        self.lettres = {"A": 0, "B": 0, "C": 0}
        self.valeurs = 0
        self.cartes_contre = 0
        self.cartes_trop_courtes = 0
        self.absents = []
        # ⭐⭐ LA COUVERTURE. « 40 valeurs verifiees » se lit « les 14 voix sont
        # verifiees » alors que la table n'en touchait que 6 : c'est la forme la plus
        # couteuse d'un bon instrument, 0 faute en ne lisant pas ce qu'on croit qu'il
        # lit. Donc on compte les FICHIERS couverts, pas seulement les entrees.
        self.voix_couvertes = set()
        self.voix_trouvees = set()
        self.glyphes = 0
        self.glyphes_fichiers = 0
        # ⭐⭐ LES DEUX MANQUES DE TABLE, COMPTES ET NOMMES. Un episode PRESENT dont
        # la place attendue n'est pas declaree au § 4.5 voit sa lettre confrontee a
        # RIEN ; un episode absent de `TITRES` saute le contre-controle du § 4.3. Les
        # deux sont des trous, pas des fautes -- donc ils ne lèvent pas d'alarme, mais
        # ils SONT DITS avec leur denominateur. C'est exactement ce qui manquait a la
        # version voisine, qui concluait « 40 valeurs verifiees » sur 6 fichiers / 14.
        self.place_non_declaree = []
        self.titres_non_declares = []


def controles_fichiers(scenes=SCENES, voix=VOIX, compte=None):
    c = compte or Compte()

    # ⛔ UN FICHIER INCONNU CRIE. Un repli silencieux ferait compter « absent » un
    # episode present sous un autre nom -- la faute la plus chere de ce depot.
    connus_scene = {m for _, m, _, _ in EPISODES} | SOCLES
    # ⛔⛔ `lim_*`, ET C'ETAIT `der_*` A LA RECOPIE. Ce glob est ce qui attrape un
    # fichier de scene INCONNU du manifeste ; reste sur `der_*`, il n'aurait trouve
    # AUCUN fichier de cette serie et son zero aurait acquitte sans rien regarder.
    # ⚠️ Un prefixe de fichier est une forme de liste tenue a la main : il ne fait
    # crier personne quand il est faux, il se tait.
    for p in sorted(scenes.glob("lim_*.py")):
        verifier("scene inconnue du manifeste", p.stem in connus_scene,
                 f"{p.name} n'est ni un episode du § 4 ni un socle : le manifeste de "
                 f"cet outil doit etre complete, sinon l'episode est compte ABSENT")
    connus_voix = {v for _, _, v, _ in EPISODES}
    for p in sorted(voix.glob("terminale-lim-*.json")):
        verifier("voix inconnue du manifeste", p.stem in connus_voix,
                 f"{p.name} n'est pas une voix du § 4")

    for tag, module, base, format_ in EPISODES:
        p_scene = scenes / f"{module}.py"
        p_voix = voix / f"{base}.json"
        if not p_scene.exists() and not p_voix.exists():
            c.absents.append(tag)
            continue

        # ⛔⛔ `.get`, PAS `[...]` : avec une table de cas encore vide, un
        # `PLACE_ATTENDUE[tag]` leve un KeyError et l'outil TOMBE au lieu de mesurer
        # les onze autres controles de l'episode. ⭐ Et le manque est NOMME : la
        # lettre ecrite dans la scene n'est alors confrontee a rien, et ca se dit.
        attendue = PLACE_ATTENDUE.get(tag)
        if attendue is None:
            c.place_non_declaree.append(tag)
        cles_q = ["04", "07"] if format_ == "paysage" else ["02"]

        # ── LA SCENE ────────────────────────────────────────────────────────
        sc = None
        if p_scene.exists():
            c.scenes += 1
            sc = lire_scene(p_scene, format_)
            textes = " ".join(sc["chaines"])
            for mauvais, bon in GLYPHES_INTERDITS.items():
                verifier(f"{tag} {p_scene.name} : glyphe {mauvais!r} absent des "
                         f"TEXTES ({len(sc['chaines'])} chaines)",
                         mauvais not in textes,
                         f"ecrire {bon!r} -- U+2A7D/U+2A7E sortent en carre vide, et "
                         f"ni le dry run ni l'audit ne voient un tofu")
            trouvees = {q["cle"]: q for q in sc["questions"]}
            verifier(f"{tag} : les questions attendues sont la",
                     sorted(trouvees) == cles_q,
                     f"attendu {cles_q}, trouve {sorted(trouvees)}")
            for i, cle in enumerate(cles_q):
                q = trouvees.get(cle)
                if q is None:
                    continue
                c.questions += 1
                # ⛔⛔ TROIS propositions, jamais quatre : `zip(\"ABC\", choix)` tronque
                # la quatrieme EN SILENCE, elle ne serait jamais affichee.
                verifier(f"{tag} Q{cle} : EXACTEMENT trois propositions",
                         q["choix"] is not None and len(q["choix"]) == 3,
                         f"trouve {len(q['choix']) if q['choix'] else 'illisible'} "
                         f"-- zip('ABC', choix) tronque en silence")
                if q["choix"] and len(q["choix"]) == 3:
                    verifier(f"{tag} Q{cle} : les trois cartes sont deux a deux "
                             f"differentes",
                             len({_normal(x) for x in q["choix"]}) == 3,
                             f"{q['choix']}")
                # ⭐ LA PLACE DE LA BONNE REPONSE, RECOMPTEE SUR LA SCENE
                lettre = q["lettre"]
                if lettre in c.lettres:
                    c.lettres[lettre] += 1
                verifier(f"{tag} Q{cle} : la lettre du tuple est dans ABC",
                         lettre in ("A", "B", "C"), f"trouve {lettre!r}")
                if attendue is not None and i < len(attendue):
                    verifier(f"{tag} Q{cle} : la lettre = le tableau du § 4.5",
                             lettre == attendue[i],
                             f"la scene dit {lettre}, le § 4.5 dit {attendue[i]}")
                verifier(f"{tag} Q{cle} : q_pause annonce la MEME lettre",
                         q["lettre_pause"] == lettre,
                         f"tuple {lettre}, q_pause {q['lettre_pause']}")
                verifier(f"{tag} Q{cle} : q_reponse vise la MEME carte",
                         q["index_reponse"] == "ABC".find(lettre) if lettre else False,
                         f"lettre {lettre} = index {'ABC'.find(lettre or '?')}, "
                         f"q_reponse recoit {q['index_reponse']}")
                # ⭐ LE CONTRE-CONTROLE, SUR LES DEUX SOURCES : la bonne reponse, lue
                # dans la scene, n'est ni dans le titre ni dans l'accroche, lus eux
                # aussi dans la scene.
                bonne = (q["choix"]["ABC".find(lettre)]
                         if q["choix"] and lettre in ("A", "B", "C")
                         and len(q["choix"]) == 3 else None)
                if bonne and len(bonne.strip()) >= 2:
                    c.cartes_contre += 1
                    for g in sc["garde"]:
                        verifier(f"{tag} Q{cle} : la reponse n'est pas dans l'ecran "
                                 f"de garde",
                                 not _mot_entier(_normal(bonne), _normal(g)),
                                 f"« {bonne} » parait dans « {g} » -- regle 6 du § 3")
                elif bonne is not None:
                    c.cartes_trop_courtes += 1

        # ── LA VOIX ─────────────────────────────────────────────────────────
        if not verifier(f"{tag} : la voix {p_voix.name} est la", p_voix.exists(),
                        "une scene sans sa voix ne rend pas"
                        if p_scene.exists() else "absente"):
            continue
        c.voix += 1
        d = json.loads(p_voix.read_text(encoding="utf-8"))
        cles = CLES_PAYSAGE if format_ == "paysage" else CLES_SHORT
        verifier(f"{tag} {p_voix.name} : les cles, dans l'ordre", list(d) == cles,
                 f"attendu {cles}, trouve {list(d)}")
        texte = " ".join(d.values())
        for mauvais, bon in GLYPHES_INTERDITS.items():
            verifier(f"{tag} {p_voix.name} : glyphe {mauvais!r} absent",
                     mauvais not in texte,
                     f"ecrire {bon!r} -- il sort en carre vide, et aucun instrument "
                     f"de rendu ne le voit")
        for cle in [k for k in d if k.endswith("-question")]:
            t = d[cle]
            for L in "ABC":
                verifier(f"{tag} {p_voix.name} {cle} : carte {L}", f"{L} : " in t,
                         "q_montrer_choix cherche litteralement 'A : ', 'B : ', 'C : '")
            for L in "DEF":
                verifier(f"{tag} {p_voix.name} {cle} : pas de carte {L}",
                         f"{L} : " not in t,
                         "zip('ABC', choix) tronquerait la 4e EN SILENCE, et "
                         "q_montrer_choix ne la chercherait jamais")
            verifier(f"{tag} {p_voix.name} {cle} : finit par "
                     f"'Mets pause, et choisis !'",
                     t.rstrip().endswith("Mets pause, et choisis !"), t[-40:])
        if "09-defi" in d:
            verifier(f"{tag} {p_voix.name} 09-defi : finit par "
                     f"'Mets pause, et cherche !'",
                     d["09-defi"].rstrip().endswith("Mets pause, et cherche !"),
                     d["09-defi"][-40:])
        # La lettre annoncee par la voix = celle du § 4.5, et celle de la scene.
        col = {"04b-reponse": 0, "07b-reponse": 1, "02b-reponse": 0}
        for cle, i in col.items():
            # ⛔⛔ `attendue` PEUT ETRE None : la table du § 4.5 repart vide pour cette
            # serie, et un `len(None)` faisait TOMBER l'outil au premier episode ecrit
            # -- donc il n'aurait mesure AUCUN des autres controles de la voix. Le
            # garde contre la lettre du § 4.5 est saute (et dit, voir
            # `place_non_declaree`), mais les controles « annonce une lettre » et
            # « lettre = la SCENE » tiennent sans la table.
            if cle not in d:
                continue
            if attendue is not None and i >= len(attendue):
                continue
            m = re.match(r"\s*R[eé]ponse ([ABC])\b", d[cle])
            if not verifier(f"{tag} {p_voix.name} {cle} : annonce une lettre",
                            m is not None, d[cle][:40]):
                continue
            if attendue is not None and i < len(attendue):
                verifier(f"{tag} {p_voix.name} {cle} : lettre = § 4.5",
                         m.group(1) == attendue[i],
                         f"la voix dit {m.group(1)}, le § 4.5 dit {attendue[i]}")
            if sc is not None:
                q = {x["cle"]: x for x in sc["questions"]}.get(cle[:2])
                if q and q["lettre"]:
                    verifier(f"{tag} {p_voix.name} {cle} : lettre = la SCENE",
                             m.group(1) == q["lettre"],
                             f"la voix dit {m.group(1)}, la scene dit {q['lettre']}")
        # ⛔ Le contre-controle du § 4.3, sur la voix de garde : la reponse annoncee
        # par le manifeste n'est ni dans le titre ni dans l'accroche.
        # ⚠️ Un tag absent de `TITRES` SAUTE ce controle, et le compte le dit.
        if tag not in TITRES:
            c.titres_non_declares.append(tag)
        if tag in TITRES:
            titre, accroche, r04, r07 = TITRES[tag]
            for ou, txt in (("titre", titre), ("accroche", accroche)):
                for quelle, rep in (("04", r04), ("07", r07)):
                    verifier(f"{tag} § 4.3 : la reponse de {quelle} n'est pas dans "
                             f"le {ou}",
                             not _mot_entier(_normal(rep), _normal(txt)),
                             f"« {rep} » parait dans « {txt} »")
            cle_garde = "00-garde" if format_ == "paysage" else "00-accroche"
            if cle_garde in d:
                for quelle, rep in (("04", r04), ("07", r07)):
                    verifier(f"{tag} § 4.3 : la reponse de {quelle} n'est pas dans la "
                             f"voix de {cle_garde}",
                             not _mot_entier(_normal(rep), _normal(d[cle_garde])),
                             f"« {rep} » parait dans « {d[cle_garde][:90]} »")

    # ── LES VALEURS ANNONCEES DANS LES VOIX ─────────────────────────────────
    c.voix_trouvees = {p.stem for p in voix.glob("terminale-lim-*.json")}
    for base, cle, fragment, calcul in VALEURS_VOIX:
        p = voix / f"{base}.json"
        if not p.exists():
            continue
        d = json.loads(p.read_text(encoding="utf-8"))
        if cle not in d:
            verifier(f"valeur de voix : {base} {cle} existe", False, "clip absent")
            continue
        c.valeurs += 1
        c.voix_couvertes.add(base)
        verifier(f"voix {base} {cle} : « {fragment} » est bien ANNONCE",
                 fragment.lower() in _normal(d[cle]),
                 "le fragment a change dans la voix : soit la valeur a bouge, soit "
                 "ce controle ne porte plus sur rien")
        verifier(f"voix {base} {cle} : « {fragment} » est JUSTE", calcul(),
                 "le calcul ne donne pas ce que la voix annonce a l'eleve")
    # ⛔ Une voix presente que la table ne touche pas DOIT etre nommee, sinon le 0 de
    # la ligne de conclusion porte sur un echantillon qu'on croit plus large qu'il est.
    for base in sorted(c.voix_trouvees - c.voix_couvertes):
        verifier(f"voix {base}.json : couverte par la table des valeurs, "
                 f"ou nommee comme trou", base in VOIX_NON_COUVERTES,
                 "aucune valeur annoncee a l'eleve n'y est recalculee, et ce trou "
                 "n'est pas declare dans VOIX_NON_COUVERTES")
    return c


# ───────────────────────────────────────────────────────────────────────────
# 3 bis. LES GLYPHES : UN TOFU SE MESURE, IL NE SE LISTE PAS
#
# ⭐⭐ Mesure de la session E4/E5 (sa note : side-session-notes/
# local_329243d2-.../glyphes-un-tofu-sort-en-cinq-submobjects.md), reproduite ici :
# un TOFU n'est pas un glyphe manquant, c'est un glyphe de REMPLACEMENT que la police
# dessine comme un rectangle contenant les quatre chiffres hexadecimaux du code. Il
# rend donc PLUSIEURS submobjects, un vrai glyphe en rend UN.
#
#   ⩽ U+2A7D -> 5 submobjects : [20, 88, 52, 32, 64]  (le cadre, puis 2 A 7 D)
#   ≤ U+2264 -> 1 submobject  : [52]
#
# ⛔⛔ LE COMPTE DE POINTS NE SUFFIT PAS : le rectangle du tofu fait 20 points, et
# « ⁻ » (U+207B), qui est BON, en fait 20 aussi. Le critere sur est le NOMBRE DE
# SUBMOBJECTS. ⚠️ Et le compte des points n'est meme pas stable d'une mesure a l'autre
# (ℝ a donne 64 chez E4/E5 et 228 ici) : raison de plus de ne pas s'y fier.
# ⛔ Et on teste UN CARACTERE A LA FOIS : Text("eᵘ") rend 2 submobjects pour 2
# caracteres, ce qui a l'air bon -- mais Text("e⩽") en rendrait 6 pour 2, et on ne le
# voit qu'en comparant 6 a 2.
#
# ⭐ CE QUE CA REMPLACE : `GLYPHES_INTERDITS` est une liste de DEUX entrees tenue a la
# main, et la liste des glyphes AUTORISES vit dans un commentaire du socle. Ce controle
# ne liste rien : il interroge la police sur CHAQUE caractere que la serie ecrit
# vraiment, y compris ceux que personne n'a encore pense a autoriser.
# ⛔ Il ne va PAS dans le socle : `lim_ecrans.py` et `lim_ecrans_short.py` sont geles,
# quatorze episodes y sont mesures, et une correction de socle perimerait toutes leurs
# planches. Decision du chef d'orchestre, 01/12/2026. Un controle qui mesure appartient
# a un instrument.
#
# ⚠️⚠️ ET LE MEDIA_DIR EST A LUI SEUL. Construire un `Text` fait tourner Manim et
# touche le cache texte->SVG. Deux Manim dans le MEME media_dir corrompent ce cache
# (`ParseError: no element found`, et un episode sort a 5 ecrans sur 15 -- un echec
# franc qu'on prend pour un defaut du code). `media-lim`, `media-lim-a` et
# `media-lim-b` sont pris par la serie et ses deux filles d'ecriture : celui-ci ecrit
# dans `media-lim-ctrl`, et nulle part ailleurs.
# ───────────────────────────────────────────────────────────────────────────

MEDIA_CTRL = SCENES / "media-lim-ctrl"


def _ids_docstrings(arbre):
    """Les docstrings, a EXCLURE : un docstring n'est pas plus rendu qu'un
    commentaire. C'est la meme raison qui fait lire les chaines et pas la source."""
    out = set()
    for n in ast.walk(arbre):
        corps = getattr(n, "body", None)
        if isinstance(n, (ast.Module, ast.ClassDef, ast.FunctionDef,
                          ast.AsyncFunctionDef)) and corps \
                and isinstance(corps[0], ast.Expr) \
                and isinstance(corps[0].value, ast.Constant) \
                and isinstance(corps[0].value.value, str):
            out.add(id(corps[0].value))
    return out


def recolter_glyphes(scenes=SCENES, voix=VOIX):
    """Tous les caracteres non-ASCII que la serie ECRIT VRAIMENT, et dans quels
    fichiers. ⛔ Les chaines litterales des scenes (hors docstrings) et les valeurs des
    voix : c'est ce qui atteint l'ecran et l'oreille, rien d'autre."""
    chars, fichiers = {}, set()
    # ⛔⛔ `lim_*`, ET C'ETAIT `der_*` A LA RECOPIE. Ce glob est ce qui attrape un
    # fichier de scene INCONNU du manifeste ; reste sur `der_*`, il n'aurait trouve
    # AUCUN fichier de cette serie et son zero aurait acquitte sans rien regarder.
    # ⚠️ Un prefixe de fichier est une forme de liste tenue a la main : il ne fait
    # crier personne quand il est faux, il se tait.
    for p in sorted(scenes.glob("lim_*.py")):
        if p.stem in SOCLES:
            continue
        fichiers.add(p.name)
        arbre = ast.parse(p.read_text(encoding="utf-8"), filename=str(p))
        docs = _ids_docstrings(arbre)
        for n in ast.walk(arbre):
            if isinstance(n, ast.Constant) and isinstance(n.value, str) \
                    and id(n) not in docs:
                for c in n.value:
                    if ord(c) > 127:
                        chars.setdefault(c, set()).add(p.name)
    for p in sorted(voix.glob("terminale-lim-*.json")):
        fichiers.add(p.name)
        for v in json.loads(p.read_text(encoding="utf-8")).values():
            for c in v:
                if ord(c) > 127:
                    chars.setdefault(c, set()).add(p.name)
    return chars, fichiers


def controles_glyphes(scenes=SCENES, voix=VOIX, compte=None):
    """⭐ Interroge la police, caractere par caractere. Rend (n_caracteres, n_fichiers)
    -- et ⛔ un 0 ici est une ALARME, pas un succes : un detecteur qui n'a rien
    construit n'a rien mesure."""
    chars, fichiers = recolter_glyphes(scenes, voix)
    # ⛔⛔ « 0 CARACTERE » VEUT DIRE DEUX CHOSES DIFFERENTES, ET LES CONFONDRE REND CET
    # OUTIL TOUJOURS ROUGE. S'il y a des FICHIERS et aucun caractere non-ASCII, le
    # detecteur n'a rien mesure alors qu'il aurait du : c'est une ALARME, et c'est ce
    # que disait la version dont ce fichier est recopie. Mais s'il n'y a AUCUN
    # FICHIER -- l'etat de cette serie au 01/12 -- il n'y avait rien a mesurer, et
    # alarmer la-dessus ferait une ligne rouge chaque jour jusqu'au premier episode.
    # ⭐ On distingue, et on dit le denominateur dans les deux cas.
    if not fichiers:
        print("  ⏳ glyphes : 0 fichier de scene ou de voix a lire — le detecteur "
              "n'a RIEN regarde, et ce zero ne temoigne de rien.")
        return 0, 0
    if not verifier("glyphes : il y a des caracteres a regarder", bool(chars),
                    f"aucun caractere non-ASCII recolte sur {len(fichiers)} fichier(s) "
                    "LUS : le detecteur n'a RIEN mesure, ce n'est pas un succes"):
        return 0, len(fichiers)
    try:
        MEDIA_CTRL.mkdir(parents=True, exist_ok=True)
        from manim import config
        from manim import Text
        config.media_dir = str(MEDIA_CTRL)
    except Exception as exc:                                      # noqa: BLE001
        # ⛔ PAS DE REPLI SILENCIEUX. Sans Manim, ce controle n'a rien mesure, et il
        # le DIT : un « 0 faute » obtenu en n'important rien est la faute que cette
        # serie paie en boucle.
        verifier("glyphes : Manim est importable", False,
                 f"{exc!r} -- les {len(chars)} caracteres n'ont PAS ete mesures")
        return 0, len(fichiers)
    vus = 0
    for c in sorted(chars):
        try:
            t = Text(c, font_size=48)
            n_sub = len(t.submobjects)
        except Exception as exc:                                  # noqa: BLE001
            verifier(f"glyphe U+{ord(c):04X} : construit", False, repr(exc))
            continue
        vus += 1
        verifier(f"glyphe U+{ord(c):04X} {c!r} : UN seul submobject",
                 n_sub <= 1,
                 f"{n_sub} submobjects -- c'est un TOFU (un rectangle + les chiffres "
                 f"hexa du code). Il sort en carre vide, et ni le dry run ni "
                 f"BORDS=1 ni l'audit ne le voient. Ecrit dans "
                 f"{', '.join(sorted(chars[c]))}")
    verifier("glyphes : tous les caracteres recoltes ont ete construits",
             vus == len(chars), f"{vus} construits sur {len(chars)} recoltes")
    return vus, len(fichiers)


# ───────────────────────────────────────────────────────────────────────────
# 4. L'ETALON -- un instrument dont on n'a pas vu sonner l'alarme ne mesure rien
# ───────────────────────────────────────────────────────────────────────────

# =====================================================================================
# ⭐⭐⭐ LA FIXTURE DE L'ETALON EST **FABRIQUEE**, ET C'EST LA DIFFERENCE DE FOND AVEC
# L'ETALON DONT CELUI-CI EST RECOPIE
#
# `controler-maths-derivation.py` copiait les VRAIS episodes de sa serie et injectait
# ses fautes dedans par `str.replace` sur des phrases precises (« 6 metres par
# seconde » -> « 7 metres par seconde », « (x⁵)′ = 5x⁴ » ...). Deux consequences :
#   · le jour ou quelqu'un reecrit une de ces phrases, le `replace` ne remplace plus
#     rien, la copie part INTACTE, et le cas passe au VERT sans avoir rien teste. Un
#     etalon couple a son decor ment dans le sens le plus dangereux ;
#   · et ici il serait purement IMPOSSIBLE : la serie « limites » n'a AUCUN episode au
#     01/12. Les dix injections seraient tombees sur des fichiers absents, donc
#     l'etalon n'aurait jamais tourne pendant toute l'ecriture de la serie — exactement
#     les jours ou il sert.
#
# ⭐ Donc `_copier` fabrique un episode de REFERENCE (une scene + sa voix) quand le
# vrai n'existe pas. Il porte la forme EXACTE qu'un paysage de la maison doit avoir —
# `nom_voix`, les quinze cles de clip, deux tuples `Qxx` de trois cartes, deux
# `q_pause` / `q_reponse`, un `page_de_garde` — et c'est tout : rien de la serie
# voisine, et aucune valeur a recalculer.
# ⛔ ET CHAQUE INJECTION EST VERIFIEE (`_muter`) : un `replace` qui ne trouve pas sa
# cible LEVE au lieu de laisser la copie intacte. C'est la seule chose qui empeche la
# faute ci-dessus de revenir sous une autre forme.
# ⚠️ Le jour ou un vrai `lim_*.py` existe, `_copier` prend le VRAI et la fixture n'est
# plus fabriquee que pour les episodes manquants. Les injections, elles, visent
# toujours `lim_reference` : si le vrai E1 ne porte pas la phrase visee, `_muter` LEVE
# et on le voit, au lieu d'un cas qui verdit tout seul.
# =====================================================================================

# la scene de reference, FABRIQUEE. ⛔ Aucune de ces valeurs n'a besoin d'etre
# recalculee : la limite de 1/x en +∞ est 0, celle de x² est +∞. Ce sont des faits de
# cours, choisis pour que la fixture ne demande AUCUNE table de valeurs.
_SCENE_ETALON = '''# FIXTURE DE L'ETALON de controler-maths-limites.py — ⛔ ce fichier n'est jamais
# rendu : il est ecrit dans un dossier jetable et relu par AST.
from lim_ecrans import EcransLim

Q04 = (["La limite de 1/x en plus l'infini vaut :"],
       [("1",), ("zéro",), ("plus l'infini",)],
       {"fs_enonce": 32}, "B")

Q07 = (["La limite de x au carré en plus l'infini vaut :"],
       [("plus l'infini",), ("zéro",), ("2",)],
       {"fs_enonce": 32}, "A")


class LimReference(EcransLim):
    nom_voix = "terminale-lim-reference"

    def page_de_garde(self):
        self.dire("00-garde")
        self.t("Ou va la courbe, tout au bout ?")
        self.t("une courbe, un bout, un seul nombre")

    def situation(self):
        self.dire("01-situation")
        self.t("On regarde ce qui arrive")

    def question_04(self):
        self.dire("04-question")
        tete, q, cartes, pause, rebours = self.q_tete(Q04[0], Q04[1])
        self.q_pause(pause, rebours, "04", 0.0, "B")

    def reponse_04(self):
        self.dire("04b-reponse")
        self.q_reponse(None, 1, None, None)

    def piege(self):
        self.dire("06-piege")
        self.t("Attention")

    def question_07(self):
        self.dire("07-question")
        tete, q, cartes, pause, rebours = self.q_tete(Q07[0], Q07[1])
        self.q_pause(pause, rebours, "07", 0.0, "A")

    def reponse_07(self):
        self.dire("07b-reponse")
        self.q_reponse(None, 0, None, None)
'''

# la voix de reference, FABRIQUEE : les QUINZE cles d'un paysage, et pas une
# de plus. ⛔ `04b-reponse` et `07b-reponse` commencent par « Réponse X » :
# c'est la forme que l'outil cherche pour confronter la lettre de la voix a
# celle de la scene, et une fixture qui ne la porte pas n'exercerait pas ce
# controle.
_VOIX_ETALON = {'00-garde': 'Ou va la courbe, tout au bout ? Une courbe, un bout, un seul nombre.',
                 '01-situation': 'On regarde ce qui arrive quand x devient tres grand.',
                 '02-idee': 'Plus x grandit, plus un sur x devient petit.',
                 '03-theoreme': 'Un sur x se rapproche de zero, et il ne s en eloigne plus.',
                 '04-question': 'A : un. B : zero. C : plus l infini. Mets pause, et choisis !',
                 '04b-reponse': 'Réponse B : zero. Un sur mille fait zero virgule zero zero un.',
                 '05-appliquer': 'Sur cet exemple, un sur x tend vers 0 quand x grandit.',
                 '06-piege': 'Attention, se rapprocher n est pas atteindre.',
                 '07-question': 'A : plus l infini. B : zero. C : deux. Mets pause, et choisis !',
                 '07b-reponse': 'Réponse A : plus l infini. x au carre grandit sans limite.',
                 '08-rediger': 'On ecrit : limite de un sur x quand x tend vers plus l infini.',
                 '09-defi': 'A toi : ou va deux sur x plus trois, tout au bout ? Mets pause, et cherche !',
                 '09b-correction': 'Elle va vers trois, parce que deux sur x s en va.',
                 '10-finale': 'Une limite, c est ce qui arrive quand on s approche.',
                 '11-abonne': 'Entraine-toi sur eleveai point fr, et abonne-toi !'}


def _copier(dst_scenes, dst_voix):
    """Une copie de travail. ⭐ Les episodes REELS sont copies tels quels ; quand
    l'episode de reference (`lim_reference`) n'existe pas encore, il est FABRIQUE —
    voir le bloc ci-dessus. Les AUTRES absents restent absents : l'etalon ne reve pas
    un etat, il complete le minimum dont ses cas ont besoin."""
    import shutil
    for _, module, base, _ in EPISODES:
        for src, dst in ((SCENES / f"{module}.py", dst_scenes / f"{module}.py"),
                         (VOIX / f"{base}.json", dst_voix / f"{base}.json")):
            if src.exists():
                shutil.copy2(src, dst)
    for s in SOCLES:
        if (SCENES / f"{s}.py").exists():
            shutil.copy2(SCENES / f"{s}.py", dst_scenes / f"{s}.py")
    # la fixture, si et seulement si le vrai episode de reference manque
    if not (dst_scenes / "lim_reference.py").exists():
        (dst_scenes / "lim_reference.py").write_text(_SCENE_ETALON,
                                                     encoding="utf-8")
    if not (dst_voix / "terminale-lim-reference.json").exists():
        (dst_voix / "terminale-lim-reference.json").write_text(
            json.dumps(_VOIX_ETALON, ensure_ascii=False, indent=2),
            encoding="utf-8")


def _muter(chemin, avant, apres):
    """Un `replace` VERIFIE. ⛔⛔ Sans cette verification, un etalon dont la fixture a
    bouge laisse la copie INTACTE et son cas passe au vert sans rien tester — la faute
    exacte de l'etalon dont celui-ci est recopie."""
    t = chemin.read_text(encoding="utf-8")
    if avant not in t:
        raise AssertionError(
            "fixture de l'etalon : %r a disparu de %s — le cas qui s'appuie dessus "
            "ne testerait PLUS RIEN" % (avant[:60], chemin.name))
    chemin.write_text(t.replace(avant, apres, 1), encoding="utf-8")


def _muter_voix(chemin, cle, avant, apres):
    """Le meme, dans une voix."""
    d = json.loads(chemin.read_text(encoding="utf-8"))
    if cle not in d or avant not in d[cle]:
        raise AssertionError(
            "fixture de l'etalon : %r absent du clip %s de %s"
            % (avant[:40], cle, chemin.name))
    d[cle] = d[cle].replace(avant, apres, 1)
    chemin.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")


def etalon():
    """⭐⭐ IL FABRIQUE CHAQUE FAUTE QUE L'OUTIL PRETEND VOIR, et il verifie qu'il
    sonne sur chacune -- ET QU'IL SE TAIT SUR LES FICHIERS INTACTS. Un instrument dont
    on n'a pas vu l'etalon crier n'a pas de silence qui vaille quelque chose."""
    global alarmes, n_controles
    import tempfile
    cas = []

    def injecter(nom, patch):
        """Copie l'etat reel, applique `patch(scenes, voix)`, relit tout, et exige au
        moins une alarme."""
        global alarmes, n_controles
        alarmes, n_controles = [], 0
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            (t / "s").mkdir()
            (t / "v").mkdir()
            _copier(t / "s", t / "v")
            patch(t / "s", t / "v")
            try:
                controles_fichiers(t / "s", t / "v")
            except Exception as exc:                      # noqa: BLE001
                alarmes.append(f"exception : {exc!r}")
        cas.append((nom, len(alarmes) > 0, len(alarmes)))

    # a) UNE DERIVEE FAUSSE -- la formule annoncee n'est pas la derivee
    alarmes, n_controles = [], 0
    verifier("faute injectee : (x⁵)′ = 5x³",
             formule_juste(lambda x: x ** 5, lambda x: 5 * x ** 3, (0.4, 2.0)),
             "doit sonner")
    cas.append(("une derivee fausse", len(alarmes) == 1, len(alarmes)))

    # b) UN LEURRE EGAL A LA BONNE REPONSE -- il n'est plus un leurre
    alarmes, n_controles = [], 0
    verifier("faute injectee : leurre 5x⁴ sur (x⁵)′",
             leurre_faux(lambda x: x ** 5, lambda x: 5 * x ** 4, (0.4, 1.0, 2.0)),
             "doit sonner")
    cas.append(("un leurre egal a la bonne reponse", len(alarmes) == 1, len(alarmes)))

    # c) UNE MAUVAISE PLACE DE BONNE REPONSE (le compte A/B/C du § 4.5)
    # ⚠️ Ce cas a besoin que `PLACE_ATTENDUE` DECLARE l'episode : la table repart vide
    # pour cette serie, donc l'etalon la pose lui-meme, le temps du cas. ⭐ C'est le
    # garde-fou de la TABLE qu'on exerce, pas son contenu.
    def avec_place(tag_place):
        garde = dict(PLACE_ATTENDUE)
        PLACE_ATTENDUE.update(tag_place)
        return garde

    garde_place = avec_place({"E1": ("B", "A")})
    try:
        def p_place(s, v):
            _muter(s / "lim_reference.py", '{"fs_enonce": 32}, "B")',
                   '{"fs_enonce": 32}, "C")')
        injecter("la bonne reponse deplacee de B en C (§ 4.5)", p_place)

        # ⭐ et la CONTRE-EPREUVE du meme garde : la table juste, il se tait.
        # ⚠️ ET LA FIXTURE DECLARE SON TROU, comme une vraie serie le ferait :
        # `VALEURS_VOIX` est vide, donc la voix de reference n'est couverte par
        # AUCUNE valeur -- et le garde de couverture le CRIE, a juste titre (cas j).
        # Pour exercer CE cas-ci, on declare donc le trou dans `VOIX_NON_COUVERTES`
        # avec sa raison, exactement comme on le ferait pour une voix reelle.
        VOIX_NON_COUVERTES["terminale-lim-reference"] = (
            "fixture de l'etalon : aucune valeur a recalculer, par construction")
        alarmes, n_controles = [], 0
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            (t / "s").mkdir()
            (t / "v").mkdir()
            _copier(t / "s", t / "v")
            controles_fichiers(t / "s", t / "v")
        cas.append(("⭐ la place DECLAREE et JUSTE ne fait pas crier",
                    not alarmes, len(alarmes)))
    finally:
        PLACE_ATTENDUE.clear()
        PLACE_ATTENDUE.update(garde_place)
        VOIX_NON_COUVERTES.pop("terminale-lim-reference", None)

    # c-bis) ⭐⭐ ET LE MANQUE DE DECLARATION EST NOMME. Avec la table vide, la lettre
    # ecrite dans la scene n'est confrontee a RIEN -- et c'est precisement le genre de
    # trou que cet outil a paye chez la serie voisine (6 fichiers sur 14 couverts).
    # ⛔ Un trou qui ne se dit pas est pire qu'une alarme.
    alarmes, n_controles = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        (t / "s").mkdir()
        (t / "v").mkdir()
        _copier(t / "s", t / "v")
        c_sans = controles_fichiers(t / "s", t / "v")
    cas.append(("⭐⭐ un episode present et NON DECLARE au § 4.5 est NOMME",
                "E1" in c_sans.place_non_declaree, len(c_sans.place_non_declaree)))
    cas.append(("⭐⭐ et son titre non declare au § 4.3 est NOMME aussi",
                "E1" in c_sans.titres_non_declares, len(c_sans.titres_non_declares)))

    # d) UNE QUATRIEME PROPOSITION -- `zip("ABC", choix)` la tronquerait EN SILENCE
    def p_quatre(s, v):
        _muter(s / "lim_reference.py", '("plus l\'infini",)]',
               '("plus l\'infini",), ("moins l\'infini",)]')
        _muter_voix(v / "terminale-lim-reference.json", "04-question",
                    "Mets pause", "D : moins l'infini. Mets pause")
    injecter("une QUATRIEME proposition (scene + voix)", p_quatre)

    # e) UN GLYPHE MORT ⩽ (U+2A7D), dans la voix ET dans la scene
    def p_glyphe(s, v):
        _muter_voix(v / "terminale-lim-reference.json", "06-piege",
                    "Attention", "Attention, pour x ⩽ 2")
        # ⭐ Dans une CHAINE, pas dans un commentaire : c'est la chaine qui est rendue.
        _muter(s / "lim_reference.py", '"On regarde ce qui arrive"',
               '"On regarde ce qui arrive, x ⩾ 0"')
    injecter("un glyphe mort ⩽ / ⩾ (voix + scene, dans des CHAINES)", p_glyphe)

    # f) LA REPONSE DANS L'ECRAN DE GARDE -- le contre-controle du § 3, regle 6
    def p_titre(s, v):
        _muter(s / "lim_reference.py", '"Ou va la courbe, tout au bout ?"',
               '"Elle va vers 0, tout au bout ?"')
    injecter("la reponse de 04 ecrite dans l'ecran de garde", p_titre)

    # g) ⭐⭐ UNE VALEUR DE VOIX FAUSSE -- une faute de frappe que l'eleve ENTEND.
    # ⚠️ `VALEURS_VOIX` repart VIDE pour cette serie : l'etalon pose donc UNE entree,
    # le temps du cas. ⭐ C'est le MECANISME qu'on exerce (le fragment est-il dans la
    # voix ? la valeur est-elle juste ?), pas une valeur de la serie.
    global VALEURS_VOIX
    sauve = VALEURS_VOIX
    try:
        VALEURS_VOIX = sauve + [
            ("terminale-lim-reference", "05-appliquer", "tend vers 0",
             lambda: proche(1.0 / 1e9, 0.0, 1e-6)),
        ]

        def p_valeur(s, v):
            _muter_voix(v / "terminale-lim-reference.json", "05-appliquer",
                        "tend vers 0", "tend vers 1")
        injecter("un FRAGMENT absent de la voix (la table le cherche et ne le "
                 "trouve plus)", p_valeur)

        # ⭐ et une valeur FAUSSE que le recalcul demonte, fragment present
        VALEURS_VOIX = sauve + [
            ("terminale-lim-reference", "05-appliquer", "tend vers 0",
             lambda: proche(1.0 / 1e9, 7.0, 1e-6)),
        ]
        alarmes, n_controles = [], 0
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            (t / "s").mkdir()
            (t / "v").mkdir()
            _copier(t / "s", t / "v")
            controles_fichiers(t / "s", t / "v")
        cas.append(("⭐ une valeur de voix FAUSSE, demontee par le recalcul",
                    bool(alarmes), len(alarmes)))
    finally:
        VALEURS_VOIX = sauve

    # h) LA LETTRE DE LA VOIX QUI NE SUIT PLUS LA SCENE
    def p_lettre(s, v):
        _muter_voix(v / "terminale-lim-reference.json", "07b-reponse",
                    "Réponse A", "Réponse C")
    injecter("la voix annonce une autre lettre que la scene", p_lettre)

    # i) UN FICHIER LIM_* INCONNU DU MANIFESTE -- ⛔ pas de repli silencieux
    def p_inconnu(s, v):
        (s / "lim_mystere.py").write_text('Q04 = ([], [], {}, "A")\n',
                                          encoding="utf-8")
    injecter("un fichier lim_* inconnu du manifeste", p_inconnu)

    # j) ⭐⭐ LE GARDE-FOU DE COUVERTURE LUI-MEME. C'est le cœur du trou que le chef a
    # mesure chez la serie voisine : la table ne touchait que 6 des 14 voix, et
    # « 40 valeurs verifiees » laissait croire qu'elle les touchait toutes. On met donc
    # une voix PRESENTE hors de la table, et on exige que l'outil le CRIE.
    # ⛔ Un etalon qui n'injecte la faute que dans les DONNEES ne teste jamais le
    # garde-fou qui porte sur l'INSTRUMENT.
    sauve = VALEURS_VOIX
    alarmes, n_controles = [], 0
    try:
        VALEURS_VOIX = []            # la voix de reference existera, non couverte
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            (t / "s").mkdir()
            (t / "v").mkdir()
            _copier(t / "s", t / "v")
            controles_fichiers(t / "s", t / "v")
        vu_trou = any("couverte par la table" in a for a in alarmes)
    finally:
        VALEURS_VOIX = sauve
    cas.append(("⭐⭐ une voix PRESENTE que la table ne couvre pas, non declaree",
                vu_trou, len(alarmes)))

    # l) ⭐⭐ UN TOFU DANS UNE SCENE, VU SANS L'AIDE D'AUCUNE LISTE. Le detecteur ne
    # connait pas « ⩽ » : il interroge la police caractere par caractere.
    alarmes, n_controles = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        (t / "s").mkdir()
        (t / "v").mkdir()
        _copier(t / "s", t / "v")
        _muter(t / "s" / "lim_reference.py", '"On regarde ce qui arrive"',
               '"On regarde ce qui arrive, x ⩽ 9"')
        vus_tofu, _ = controles_glyphes(t / "s", t / "v")
        tofu_vu = any("2A7D" in a for a in alarmes)
    cas.append((f"⭐ un TOFU ⩽ dans une scene, vu SANS liste "
                f"({vus_tofu} caracteres interroges)", tofu_vu, len(alarmes)))

    # m) ⭐ ET LE DETECTEUR DE GLYPHES SE TAIT SUR LA FIXTURE INTACTE.
    # ⛔⛔ IL PORTE SUR LA FIXTURE, PAS SUR `SCENES` : avec zero episode reel,
    # `controles_glyphes()` recolte ZERO caractere -- et le code dit lui-meme qu'un
    # zero y est une ALARME, pas un succes. Le cas aurait donc ete MUET tous les
    # jours, sur une bonne raison.
    alarmes, n_controles = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        (t / "s").mkdir()
        (t / "v").mkdir()
        _copier(t / "s", t / "v")
        vus_ok, fich_ok = controles_glyphes(t / "s", t / "v")
    cas.append((f"⭐ les glyphes de la fixture intacte sont tous bons "
                f"({vus_ok} caracteres, {fich_ok} fichiers)",
                not alarmes and vus_ok > 0, len(alarmes)))

    # n) ⭐⭐ ET LE SILENCE SUR L'ETAT INTACT. Un instrument qui crie sur tout ne dit
    # rien. On rejoue le PARCOURS COMPLET sur la fixture, et on exige ZERO alarme.
    # ⚠️ `PLACE_ATTENDUE` et `TITRES` sont poses le temps du cas : sans eux l'outil
    # NOMME deux manques (c'est voulu, cas c-bis), ce qui n'est pas une alarme mais
    # rendrait ce cas-ci illisible.
    garde_place = avec_place({"E1": ("B", "A")})
    garde_titres = dict(TITRES)
    VOIX_NON_COUVERTES["terminale-lim-reference"] = (
        "fixture de l'etalon : aucune valeur a recalculer, par construction")
    TITRES["E1"] = ("Ou va la courbe, tout au bout ?",
                    "une courbe, un bout, un seul nombre",
                    "zero", "plus l'infini")
    alarmes, n_controles = [], 0
    try:
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            (t / "s").mkdir()
            (t / "v").mkdir()
            _copier(t / "s", t / "v")
            controles_valeurs()
            c_intact = controles_fichiers(t / "s", t / "v")
            n_intact, muettes = n_controles, list(alarmes)
    finally:
        PLACE_ATTENDUE.clear()
        PLACE_ATTENDUE.update(garde_place)
        TITRES.clear()
        TITRES.update(garde_titres)
        VOIX_NON_COUVERTES.pop("terminale-lim-reference", None)
    cas.append((f"⭐ SILENCE sur la fixture intacte ({n_intact} controles, "
                f"{c_intact.scenes} scene(s), {c_intact.voix} voix)",
                not muettes, len(muettes)))

    # o) ⭐⭐ LE CODE DE SORTIE. Une alarme qui s'imprime et un code 0 laissent passer
    # la faute : un script appelant ne lit pas la sortie, il lit le code.
    alarmes, n_controles = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        (t / "s").mkdir()
        (t / "v").mkdir()
        _copier(t / "s", t / "v")
        _muter_voix(t / "v" / "terminale-lim-reference.json", "07b-reponse",
                    "Réponse A", "Réponse C")
        controles_valeurs()
        controles_fichiers(t / "s", t / "v")
        code = 1 if alarmes else 0
    cas.append((f"le PARCOURS COMPLET rend un code non nul ({code}) sur un etat "
                f"fautif", code != 0, code))

    muettes = locals().get("muettes", [])
    print(f"ETALON -- {len(cas)} cas, dont une faute par famille que l'outil "
          f"pretend voir :")
    muets = 0
    for nom, vu, n in cas:
        marque = "VU    " if vu else "MUET  "
        print(f"  {marque}  {nom}  [{n}]")
        if not vu:
            muets += 1
    print()
    if muets:
        print(f"ETALON ECHOUE : {muets} cas sur {len(cas)} non vu(s)")
        if muettes:
            print("   alarmes parasites sur l'etat intact :")
            for a in muettes[:10]:
                print(f"     - {a}")
        return 1
    print(f"ETALON : {len(cas)} cas sur {len(cas)}. Chaque faute a sonne, l'etat "
          f"intact est reste muet,")
    print("et le parcours complet rend bien un code non nul quand une faute est la.")
    return 0


def main():
    if "--etalon" in sys.argv:
        return etalon()

    controles_valeurs()
    c = controles_fichiers()
    c.glyphes, c.glyphes_fichiers = controles_glyphes()
    # ⛔⛔ `len(EPISODES)`, ET C'ETAIT **16** ECRIT EN DUR. Sur une serie de douze,
    # il annoncait « 4/12 episodes presents » alors qu'il n'y en a AUCUN -- un
    # numerateur faux qui rend toute la ligne fausse sans qu'aucun garde le dise.
    # ⭐ Un chiffre non mesure est un souvenir : celui-la etait le souvenir de 16.
    ecrits = len(EPISODES) - len(c.absents)
    total_q = sum(c.lettres.values())

    # ⭐ LE DENOMINATEUR FAIT PARTIE DU RESULTAT. « 0 faute » sans « sur combien ? »
    # est la phrase qu'un outil de cette serie a deja prononcee en ne regardant rien.
    print(f"{n_controles} controles RECALCULES sur la serie des LIMITES.")
    print(f"  · {n_derivees} derivees recalculees par difference centree (h = 1e-6), "
          f"formules annoncees ET leurres")
    print(f"  · {c.questions} questions examinees dans les scenes "
          f"({c.cartes_contre} bonnes reponses passees au contre-controle du titre, "
          f"{c.cartes_trop_courtes} ecartee(s) comme trop courte(s))")
    # ⭐⭐ LE DENOMINATEUR HONNETE, PAS LE FLATTEUR. « 14 voix ouvertes, 40 valeurs
    # verifiees » se lit « les 14 voix sont verifiees » : faux. La table des valeurs ne
    # touche qu'une partie des fichiers, et c'est CE chiffre-la qui compte.
    n_trouvees = len(c.voix_trouvees)
    n_couv = len(c.voix_couvertes)
    trous = sorted(c.voix_trouvees - c.voix_couvertes)
    print(f"  · {c.voix} voix ouvertes et controlees en STRUCTURE "
          f"(cles, glyphes, trois cartes, lettre)")
    print(f"  · {c.valeurs} valeurs annoncees a l'eleve RECALCULEES, dans "
          f"{n_couv}/{n_trouvees} fichier(s) de voix TROUVE(S) couvert(s) par la "
          f"table, sur {len(EPISODES)} voix declarees au manifeste")
    # ⛔⛔ ET LA PHRASE QUI MANQUAIT : « n valeurs verifiees » ne dit RIEN de la
    # couverture. Chez la serie voisine, « 14 voix ouvertes, 40 valeurs verifiees »
    # couvrait 6 fichiers sur 14 -- 0 faute en ne lisant pas ce qu'on croyait.
    if n_trouvees and n_couv < n_trouvees:
        print(f"    ⛔ la table des valeurs ne couvre que {n_couv} des {n_trouvees} "
              f"voix TROUVEES : les {n_trouvees - n_couv} autres ne sont PAS mesurees "
              f"en arithmetique, quoi que dise le nombre d'alarmes.")
    elif not n_trouvees:
        print(f"    ⏳ 0 voix trouvee sur {len(EPISODES)} declarees : la table des "
              f"valeurs n'a RIEN a couvrir, et son zero ne temoigne de rien.")
    if trous:
        print(f"    ⛔ non couverts, donc NON mesures : "
              f"{', '.join(t + '.json' for t in trous)}")
    print(f"  · {c.glyphes} caracteres non-ASCII distincts interroges un a un dans la "
          f"police (submobjects), sur {c.glyphes_fichiers} fichiers")
    print(f"  · {c.scenes} scenes lues, sur {ecrits}/{len(EPISODES)} episodes "
          f"presents ({len(c.absents)} absents : "
          f"{' '.join(c.absents) or 'aucun'})")
    # ⛔⛔ LES DEUX TABLES DE CAS, AVEC LEUR DENOMINATEUR. C'est la faute la plus
    # couteuse de la version dont cet outil est recopie : elle concluait « 14 voix
    # ouvertes, 40 valeurs verifiees » alors que sa table ne couvrait que 6 fichiers
    # sur 14. Un bon instrument qui ne dit pas ce qu'il n'a pas lu rend un zero plus
    # dangereux qu'une alarme fausse.
    print(f"  · § 4.5 (place de la bonne reponse) : "
          f"{len(PLACE_ATTENDUE)}/{len(EPISODES)} episode(s) DECLARE(S) dans la "
          f"table ; {len(c.place_non_declaree)} episode(s) PRESENT(S) dont la place "
          f"n'est confrontee a RIEN"
          + (f" : {' '.join(c.place_non_declaree)}" if c.place_non_declaree else ""))
    print(f"  · § 4.3 (titre / accroche) : {len(TITRES)}/{len(EPISODES)} episode(s) "
          f"DECLARE(S) ; {len(c.titres_non_declares)} episode(s) PRESENT(S) dont le "
          f"contre-controle est SAUTE"
          + (f" : {' '.join(c.titres_non_declares)}" if c.titres_non_declares else ""))
    print(f"  · place de la bonne reponse, RECOMPTEE sur les scenes : "
          f"A = {c.lettres['A']} · B = {c.lettres['B']} · C = {c.lettres['C']}, "
          f"sur {total_q} questions trouvees")
    t45 = [L for lettres in PLACE_ATTENDUE.values() for L in lettres]
    print(f"    le tableau du § 4.5, ADDITIONNE : A = {t45.count('A')} · "
          f"B = {t45.count('B')} · C = {t45.count('C')}, sur {len(t45)} places "
          f"annoncees")
    print(f"    ⛔ les deux comptes ne se comparent PAS terme a terme : "
          f"{total_q} questions ecrites contre {len(t45)} annoncees. Chaque lettre "
          f"ecrite a ete confrontee une a une a sa case du § 4.5.")

    if alarmes:
        print(f"\n{len(alarmes)} ALARME(S) :")
        for a in alarmes:
            print(f"  - {a}")
        return 1
    print("\nToutes les affirmations chiffrees LUES sont justes.")
    print("⛔ Ce que ce controleur NE voit PAS : la plausibilite d'un leurre, le fait")
    print("   qu'une FIGURE ne donne pas sa propre reponse, qu'un enonce dit ce que le")
    # ⛔ Ce nombre est CALCULE. Il a ete ecrit « dix » en dur, et il est devenu un
    # souvenir des le lendemain : un chiffre non mesure est un souvenir.
    print(f"   manifeste dit, les valeurs des {len(trous)} voix non couvertes, et les")
    print(f"   {len(c.absents)} episodes qui ne sont pas encore ecrits "
          f"({' '.join(c.absents) or 'aucun'}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
