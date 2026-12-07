# -*- coding: utf-8 -*-
# UNE PLANCHE EST-ELLE PLUS RECENTE QUE CE QU'ELLE MONTRE ?
# Elle doit etre plus recente que SA scene et que les SOCLES qu'elle importe.
# ⭐⭐ ET LE SOCLE NE COMPTE QUE S'IL CHANGE L'IMAGE : les commits 36d4c5d2e et f4d8e6cc2
# n'ajoutent que `_rapetisse`, qui LIT `mob.width`, calcule et imprime -- il ne mute rien
# et ne rend rien. Une planche anterieure a eux n'est donc PAS perimee, et la refaire
# coute un rendu pour une image identique. Cet outil distingue donc deux dates de socle :
# sa derniere modification, et sa derniere modification QUI TOUCHE AU RENDU.
# ⛔ CE QU'IL NE VOIT PAS : un changement dans `charte.py`, `mascotte.py` ou une autre
#    dependance indirecte. Il compare a la scene et aux deux socles, pas a tout l'arbre.
import pathlib, subprocess, sys, datetime
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
SC = R / "manim" / "scripts" / "terminale"
PL = R / "planches-limites"
# ⛔ MESURE, pas devine : le dernier commit des socles qui touche a autre chose qu'un
# `print`/commentaire. Mis a jour en le RECALCULANT, pas en le recopiant.
SOCLE_RENDU = subprocess.run(
    ["git", "-C", str(R), "log", "-1", "--format=%h %ad", "--date=format:%d/%m %H:%M",
     "5a7f6d8e0", "--", "manim/scripts/terminale/lim_ecrans.py"],
    capture_output=True, text=True, encoding="utf-8").stdout.strip()
print(f"dernier commit de socle QUI TOUCHE AU RENDU : {SOCLE_RENDU}")
print("   (les deux suivants, 36d4c5d2e et f4d8e6cc2, n'ajoutent que `_rapetisse` : il lit,")
print("    calcule et imprime -- aucune mutation, donc aucune image changee)")
ts_socle = subprocess.run(
    ["git", "-C", str(R), "log", "-1", "--format=%ct", "5a7f6d8e0"],
    capture_output=True, text=True, encoding="utf-8").stdout.strip()
ts_socle = float(ts_socle)

TAGS = {"e1": "lim_reference", "e2": "lim_operations", "e3": "lim_infini",
        "e4": "lim_point", "e5": "lim_asymptote", "e6": "lim_defi",
        "s1": "lim_reference_short", "s2": "lim_operations_short",
        "s3": "lim_infini_short", "s4": "lim_point_short",
        "s5": "lim_asymptote_short", "s6": "lim_defi_short"}

def h(t):
    return datetime.datetime.fromtimestamp(t).strftime("%d/%m %H:%M")

print(f"\n{'planche':<10}{'faite le':<14}{'sa scene':<14}{'verdict'}")
perimees = 0; lues = 0; absentes = []
for tag, scene in TAGS.items():
    p = PL / f"planche-{tag}.png"
    s = SC / f"{scene}.py"
    if not p.exists():
        absentes.append(tag); continue
    lues += 1
    tp, tsc = p.stat().st_mtime, s.stat().st_mtime
    plus_recent = max(tsc, ts_socle)
    ok = tp > plus_recent
    if not ok: perimees += 1
    print(f"{tag:<10}{h(tp):<14}{h(tsc):<14}{'a jour' if ok else 'PERIMEE'}")
print(f"\nplanches LUES : {lues} / {len(TAGS)}")
if absentes: print(f"⛔ ABSENTES, donc NON mesurees : {', '.join(absentes)}")
print(f"PERIMEES : {perimees}")
