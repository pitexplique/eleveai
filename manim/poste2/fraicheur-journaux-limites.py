# -*- coding: utf-8 -*-
"""UN JOURNAL N'EST FRAIS QUE S'IL EST PLUS RECENT QUE TOUT CE QUE LE RENDU LIT.

⛔⛔ LA REGLE, ET ELLE A FAILLI COUTER UN RAPPORT FAUX (02/12/2026).
`fraicheur-limites.py` compare chaque journal a SA SCENE et a SA VOIX. Le chef
d'orchestre a mesure la faille : son premier instrument comparait lui aussi journal
contre scene, les douze ressortaient « a jour », et c'etait FAUX POUR LA MOITIE --
le socle partagé avait change entre-temps. **Un fichier partage perime des journaux
dont la scene n'a pas bouge.**

⭐ Donc la fraicheur se calcule contre la FERMETURE des dependances :
   journal  >  sa scene  ET  son socle  ET  le socle de son socle  ET la charte.
⚠️ Ce que cet instrument NE voit pas, et il le dit : les imports indirects qu'il
n'a pas listes (manim lui-meme, les polices), et un fichier touche sans changement
de contenu -- il compare des HORODATAGES, pas des empreintes. Pour la question
« l'image a-t-elle bouge ? », c'est `md5sum` qui repond, pas lui.
"""
import os, sys, time

# ⛔⛔⛔ LA SORTIE AVANT TOUT LE RESTE, ET C'EST MA PROPRE LECON REPAYEE.
# Ce fichier a ete ecrit, commite, puis lance avec `python -X utf8` -- le drapeau
# qui FORCE la sortie en UTF-8. Appele nu, il mourait sur le premier ⛔ :
#     UnicodeEncodeError: 'charmap' codec can't encode character '⛔'
# `sys.stdout.encoding` vaut cp1252 sur ce poste, et les pictogrammes vivent dans
# les lignes de VERDICT. L'instrument ne pouvait donc annoncer ni « perime » ni
# « frais » -- seulement sur une autre machine.
# ⭐ C'est exactement le defaut que le chef avait trouve le matin meme sur
# `controler-maths-limites.py`, que j'avais ecrit dans la note, et que j'ai refait
# six heures plus tard. Un drapeau qui masque une panne la masque aussi pour son
# auteur.
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

# ⛔⛔ ET TROIS CODES DISTINCTS, PAS DEUX. Avant : `1` pour « j'ai mesure, c'est
# perime » ET `1` pour « je suis mort avant de regarder ». Un appelant qui ne lit
# que `$?` ne pouvait pas les distinguer -- et croyait avoir mesure.
#   0 = les journaux sont frais
#   1 = j'ai MESURE, et c'est perime ou absent
#   2 = je n'ai PAS PU mesurer (rien n'a ete regarde)
FRAIS, PERIME, PAS_MESURE = 0, 1, 2

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
os.chdir(RACINE)

# ⛔⛔ LA FERMETURE EST PAR EPISODE, PAS COMMUNE — ET UNE PREMIERE VERSION COMMUNE A
# RENDU SIX FAUSSES PEREMPTIONS. Elle faisait dependre les six PAYSAGES du socle des
# SHORTS, qu'ils n'importent jamais : un geste sur `lim_ecrans_short.py` les declarait
# tous perimes, et j'allais relancer six rendus pour rien.
# ⭐⭐ Une fausse peremption coute des rendus ; une fausse fraicheur coute un rapport
# faux. **Les deux sont des pannes du meme instrument**, et une fermeture trop LARGE
# est aussi fausse qu'une fermeture trop etroite.
# ⚠️ Le sens des imports, verifie dans les fichiers : `lim_ecrans_short.py` importe
# `EcransLim` du socle paysage, donc un SHORT depend des deux ; un PAYSAGE ne depend
# que du sien.
COMMUNS = ["manim/charte.py", "manim/canvas_proportion.py"]
SOCLE_P = "manim/scripts/terminale/lim_ecrans.py"
SOCLE_S = "manim/scripts/terminale/lim_ecrans_short.py"
SOCLES = COMMUNS + [SOCLE_P, SOCLE_S]
TAGS = [("e%d" % i, n) for i, n in enumerate(
    ["lim_reference", "lim_operations", "lim_infini",
     "lim_point", "lim_asymptote", "lim_defi"], 1)]
TAGS += [("s%d" % i, n + "_short") for i, n in enumerate(
    ["lim_reference", "lim_operations", "lim_infini",
     "lim_point", "lim_asymptote", "lim_defi"], 1)]

def mtime(p):
    return os.path.getmtime(p) if os.path.exists(p) else 0.0

def h(t):
    return time.strftime("%H:%M:%S", time.localtime(t)) if t else "(absent)"

# ⭐⭐ L'ETALON, ET IL FABRIQUE SA FAUTE (regle du § 14 de la note voisine : un etalon
# ne se sert JAMAIS d'une serie vivante comme cas de test). Il recopie ce fichier hors
# du depot, lui fait lire un dossier de journaux VIDE, et verifie que le code de sortie
# vaut 2 -- « je n'ai pas pu mesurer » -- et non 1, qui veut dire « j'ai mesure, c'est
# perime ». ⛔ C'est la confusion que cet etalon existe pour empecher de revenir : avant
# le 02/12, les deux rendaient 1, et un appelant qui ne lit que `$?` croyait avoir
# mesure alors que le script etait mort sur un pictogramme.
if "--etalon" in sys.argv:
    import subprocess, tempfile
    d = tempfile.mkdtemp()
    src = open(os.path.abspath(__file__), encoding="utf-8").read()
    src = src.replace("manim/poste2/dry-limites/", d.replace("\\", "/") + "/")
    faux = os.path.join(d, "essai.py")
    open(faux, "w", encoding="utf-8").write(src)
    cas = []
    r = subprocess.run([sys.executable, faux], capture_output=True, text=True,
                       encoding="utf-8", errors="replace", cwd=os.getcwd())
    cas.append(("journaux absents -> code 2 (PAS MESURE), jamais 1", r.returncode == 2))
    r2 = subprocess.run([sys.executable, os.path.abspath(__file__)],
                        capture_output=True, text=True,
                       encoding="utf-8", errors="replace", cwd=os.getcwd())
    cas.append(("appel NU : il parle au lieu de mourir sur un pictogramme",
                "JOURNAUX LUS" in r2.stdout))
    cas.append(("appel NU : son code vaut 0 ou 1, pas 2", r2.returncode in (0, 1)))
    r3 = subprocess.run([sys.executable, "-X", "utf8", os.path.abspath(__file__)],
                        capture_output=True, text=True,
                       encoding="utf-8", errors="replace", cwd=os.getcwd())
    cas.append(("-X utf8 ne CHANGE PAS le verdict", r3.returncode == r2.returncode))
    for nom, ok in cas:
        print(("  ✅ " if ok else "  ⛔ ") + nom)
    print(f"ETALON : {sum(1 for _, o in cas if o)} cas au vert sur {len(cas)}")
    sys.exit(FRAIS if all(o for _, o in cas) else PERIME)

socles = {p: mtime(p) for p in SOCLES if os.path.exists(p)}
print(f"SOCLES LUS : {len(socles)} sur {len(SOCLES)} declares")
for p, t in sorted(socles.items(), key=lambda x: -x[1]):
    print(f"   {h(t)}  {p}")
dernier_socle = max(socles.values(), default=0.0)

# ⛔⛔⛔ L1 — LA PORTE DE COMPLETUDE, ET ELLE MANQUAIT (02/12/2026).
# Cet instrument datait une mesure sans verifier QU'IL Y AVAIT EU MESURE. `e6` est
# sorti a 5 ecrans sur 15 avec 7 lignes d'erreur (cache texte->SVG corrompu par deux
# Manim simultanes), et il etait declare FRAIS : ses horodatages etaient justes.
# ⭐⭐ ET LE TOTAL EN EST DEVENU UN MENSONGE : la somme des douze journaux est passee
# de 53 a 44 alarmes. Un lecteur presse y lit « 9 alarmes corrigees ». La verite est
# que **14 alarmes n'ont pas ete mesurees parce que le rendu est mort**.
# **Dans un total, un plantage ressemble exactement a une correction.**
# ⭐ Trouve par le chef d'orchestre. Ni son audit (encodage, marques, trois codes) ni
# le mien (fermeture trop large) ne l'avaient vu : nous verifions tous les deux que
# le journal etait A JOUR, aucun qu'il etait ALLE AU BOUT.
ERREURS = ("ParseError", "Traceback", "Error", "Exception")
# ⛔⛔ L6 — LE NOMBRE D'ECRANS EST LU SUR LES CLES DE VOIX, PAS ECRIT EN DUR.
# Il valait `6 if _n.endswith("_short") else 15`. Les deux chiffres sont justes
# aujourd'hui (126 au total, verifie), mais c'etait une cote FIXE a cote de quelque
# chose qui bouge -- le defaut meme de cette journee : le `larg=4.1` plus large que
# la bande reelle, le `Y_TITRE` qui centrait un titre devenu plus haut.
# ⭐⭐ ET ELLE PENCHAIT DU MAUVAIS COTE : un episode qui gagnerait un 16e ecran et
# sortirait tronque a 15 serait declare COMPLET. La porte se serait tue dans le cas
# exact qu'elle existe pour attraper. ⛔ Une cote en dur qui se trompe vers le
# silence est pire qu'une cote en dur qui se trompe vers le bruit.
# ⭐ La liste autoritaire des ecrans est le fichier de VOIX : une cle, un ecran.
# ⚠️ Et le denominateur est imprime AVEC SA SOURCE : « lus sur les cles de voix ».
# Savoir d'ou vient un nombre vaut autant que sa valeur.
import json

def _voix_de(scene):
    return "manim/voix/terminale-" + scene.replace("lim_", "lim-").replace("_", "-") + ".json"

ECRANS_ATTENDUS, SOURCE_ATTENDU = {}, {}
for _t, _n in TAGS:
    _v = _voix_de(_n)
    try:
        ECRANS_ATTENDUS[_t] = len(json.load(open(_v, encoding="utf-8")))
        SOURCE_ATTENDU[_t] = "cles de voix"
    except Exception:
        # ⛔ On ne REPLIE PAS en silence sur 15/6 : un repli qui rattrape une mesure
        # cache que la mesure est morte. On le DIT, et la porte refusera.
        ECRANS_ATTENDUS[_t] = 0
        SOURCE_ATTENDU[_t] = f"⛔ VOIX ILLISIBLE ({_v})"

def completude(jr, tag):
    """(complet, nb_ecrans, nb_erreurs) — un journal mort n'est pas une mesure."""
    try:
        txt = open(jr, encoding="utf-8", errors="replace").read()
    except OSError:
        return False, 0, -1
    err = sum(1 for l in txt.splitlines() if any(e in l for e in ERREURS))
    ecr = sum(1 for l in txt.splitlines() if l.startswith("ECRAN "))
    return (err == 0 and ecr == ECRANS_ATTENDUS[tag]), ecr, err

manquantes = [t for t, v in SOURCE_ATTENDU.items() if v.startswith("⛔")]
print(f"ECRANS ATTENDUS : {sum(ECRANS_ATTENDUS.values())} au total, "
      f"lus sur les CLES DE VOIX de {len(TAGS) - len(manquantes)} fichier(s) sur {len(TAGS)}"
      + (f" — ⛔ illisibles : {' '.join(manquantes)}" if manquantes else ""))

lus = perimes = absents = incomplets = 0
plus_ancien = None
for tag, scene in TAGS:
    sc = f"manim/scripts/terminale/{scene}.py"
    jr = f"manim/poste2/dry-limites/{tag}-{scene}.txt"
    if not os.path.exists(jr):
        print(f"   {tag:3s} ⛔ JOURNAL ABSENT — rien n'a ete lu"); absents += 1; continue
    lus += 1
    tj = mtime(jr)
    if plus_ancien is None or tj < plus_ancien[0]:
        plus_ancien = (tj, tag)
    # ⚠️ LES MARQUES ENTRENT DANS LA FERMETURE, ET PAR SCENE -- pas en socle commun.
    # `fichier_marques` est lu AU RENDU par `MotsCales._marques`, dry run compris :
    # un journal posterieur a sa scene et a tous les socles peut etre ANTERIEUR a ses
    # marques, et toutes ses bornes ECRAN seraient alors mortes pendant que cet
    # instrument dirait « frais ». ⭐ Trou signale par le chef d'orchestre ; il ne
    # mordait pas encore (marques 17:14, plus ancien journal 17:24) mais il s'ouvre
    # au premier passage sur la voix.
    mq = f"manim/scripts/terminale/{scene}_marques.json"
    t_mq = mtime(mq)
    # la fermeture DE CET EPISODE, et elle seule
    siens = COMMUNS + ([SOCLE_P, SOCLE_S] if scene.endswith("_short") else [SOCLE_P])
    dernier_socle = max((mtime(x) for x in siens if os.path.exists(x)), default=0.0)
    complet, ecr, err = completude(jr, tag)
    if not complet:
        print(f"   {tag:3s} ⛔ INCOMPLET  {ecr} ecran(s) sur {ECRANS_ATTENDUS[tag]} "
              f"({SOURCE_ATTENDU[tag]}), {err} ligne(s) d'erreur — "
              f"CE JOURNAL N'EST PAS UNE MESURE")
        incomplets += 1
    besoin = max(mtime(sc), dernier_socle, t_mq)
    if tj < besoin:
        qui = ("ses marques" if t_mq == besoin else
               "sa scene" if mtime(sc) == besoin else "un socle QU'IL LIT")
        print(f"   {tag:3s} ⛔ PERIME  journal {h(tj)} < {qui} {h(besoin)}")
        perimes += 1
print(f"\nJOURNAUX LUS : {lus} sur {len(TAGS)} · absents : {absents} · "
      f"PERIMES : {perimes} · INCOMPLETS : {incomplets}")
if plus_ancien:
    print(f"⭐ LE PLUS ANCIEN JOURNAL : {h(plus_ancien[0])} ({plus_ancien[1]}) — "
          f"c'est LUI qui date la mesure, pas le plus recent.")
if incomplets:
    print("⛔⛔ UN JOURNAL MORT N'EST PAS UNE MESURE : tout total qui l'inclut est faux,")
    print("   et un plantage y ressemble a une correction. Refaire ces rendus.")
    sys.exit(PAS_MESURE)
if absents and not lus:
    print("⛔⛔ RIEN N'A ETE REGARDE : aucun journal lu. Ce n'est pas un verdict.")
    sys.exit(PAS_MESURE)
if perimes or absents:
    print("⛔ Un total d'alarmes calcule sur cet etat ne vaut RIEN : refaire les journaux.")
    sys.exit(PERIME)
print("✅ les 12 journaux sont posterieurs a leur scene, a leurs MARQUES et a tous "
      "les socles partages.")
sys.exit(FRAIS)
