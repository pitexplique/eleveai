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
import glob, os, sys, time

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
os.chdir(RACINE)

SOCLES = ["manim/scripts/terminale/lim_ecrans.py",
          "manim/scripts/terminale/lim_ecrans_short.py",
          "manim/charte.py", "manim/canvas_proportion.py"]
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

socles = {p: mtime(p) for p in SOCLES if os.path.exists(p)}
print(f"SOCLES LUS : {len(socles)} sur {len(SOCLES)} declares")
for p, t in sorted(socles.items(), key=lambda x: -x[1]):
    print(f"   {h(t)}  {p}")
dernier_socle = max(socles.values(), default=0.0)

lus = perimes = absents = 0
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
    besoin = max(mtime(sc), dernier_socle)
    if tj < besoin:
        qui = "sa scene" if mtime(sc) > dernier_socle else "un socle partage"
        print(f"   {tag:3s} ⛔ PERIME  journal {h(tj)} < {qui} {h(besoin)}")
        perimes += 1
print(f"\nJOURNAUX LUS : {lus} sur {len(TAGS)} · absents : {absents} · PERIMES : {perimes}")
if plus_ancien:
    print(f"⭐ LE PLUS ANCIEN JOURNAL : {h(plus_ancien[0])} ({plus_ancien[1]}) — "
          f"c'est LUI qui date la mesure, pas le plus recent.")
if perimes or absents:
    print("⛔ Un total d'alarmes calcule sur cet etat ne vaut RIEN : refaire les journaux.")
    sys.exit(1)
print("✅ les 12 journaux sont posterieurs a leur scene ET a tous les socles partages.")
