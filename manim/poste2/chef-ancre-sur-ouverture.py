# -*- coding: utf-8 -*-
# LA TROISIEME CAUSE DE `RETARD`, COMPTEE COMME UNE CLASSE.
# Trouvee a l'unite sur e5-lim_asymptote/02-idee : une ancre posee sur les PREMIERS
# mots d'un clip, derriere des animations d'ouverture, demande un instant DEJA PASSE.
# Aucune marque ne manque : la marque de la position 0 existe (0,101 s). C'est une
# faute d'ECRITURE, et tout ecran qui ouvre par un titre puis une figure la refera.
#
# Ce que cet instrument mesure, par clip :
#   . le temps des `play(run_time=...)` ecrits entre `dire()` et la PREMIERE ancre ;
#   . l'instant de la marque visee par cette ancre ;
#   . le retard = l'un moins l'autre, quand il est positif.
# ⛔ CE QU'IL NE VOIT PAS : un `play` sans `run_time` (Manim en met 1,0 par defaut,
#    non ecrit), le temps entre deux animations, et une ancre posee dans une boucle.
#    Il SOUS-ESTIME donc, et c'est pour ca qu'il imprime son propre comptage.
import ast, json, pathlib, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
SC, MQ, VX = R / "manim" / "scripts" / "terminale", R / "manim" / "scripts" / "terminale", R / "manim" / "voix"
DEFAUT_PLAY = 1.0   # run_time implicite de Manim, quand il n'est pas ecrit

fichiers = sorted(p for p in SC.glob("lim_*.py") if not p.name.startswith("lim_ecrans"))
print(f"fichiers de scene listes : {len(fichiers)}")
lus = 0; clips = 0; sans_play = 0; cas = []; implicites = 0; pb = []
for p in fichiers:
    slug = p.stem
    mq = MQ / (slug + "_marques.json")
    vx = VX / ("terminale-lim-" + slug[len("lim_"):].replace("_", "-") + ".json")
    if not mq.exists() or not vx.exists():
        pb.append(f"{p.name} : marques ou voix absentes"); continue
    marques = json.loads(mq.read_text(encoding="utf-8"))
    textes = json.loads(vx.read_text(encoding="utf-8"))
    arbre = ast.parse(p.read_text(encoding="utf-8"))
    lus += 1
    # tous les appels interessants, dans l'ordre de la SOURCE
    suite = []
    for n in ast.walk(arbre):
        if not isinstance(n, ast.Call) or not isinstance(n.func, ast.Attribute):
            continue
        nom = n.func.attr
        if nom == "dire" and n.args and isinstance(n.args[0], ast.Constant):
            suite.append((n.lineno, "dire", n.args[0].value))
        elif nom == "play":
            rt = next((k.value.value for k in n.keywords
                       if k.arg == "run_time" and isinstance(k.value, ast.Constant)), None)
            suite.append((n.lineno, "play", rt))
        elif nom in ("au_mot", "au_fin") and n.args and isinstance(n.args[0], ast.Constant):
            suite.append((n.lineno, nom, n.args[0].value))
    suite.sort()
    cle = None; cumul = 0.0; vu = False; eut_play = False
    for _, genre, val in suite:
        if genre == "dire":
            cle, cumul, vu, eut_play = val, 0.0, False, False
            clips += 1
            continue
        if cle is None or vu:
            continue
        if genre == "play":
            eut_play = True
            if val is None: implicites += 1; cumul += DEFAUT_PLAY
            else: cumul += float(val)
            continue
        vu = True                      # premiere ancre du clip
        if not eut_play:
            sans_play += 1; continue
        txt = textes.get(cle, "")
        pos = txt.find(val)
        if pos < 0: pb.append(f"{p.name}:{cle} ancre « {val[:34]} » absente du texte"); continue
        if genre == "au_fin": pos += len(val)
        plus_proche = min(marques.get(cle, []), key=lambda m: abs(m[0] - pos), default=None)
        if plus_proche is None: pb.append(f"{p.name}:{cle} : pas de marques"); continue
        retard = cumul - float(plus_proche[1])
        if retard > 0.05:
            cas.append((retard, f"{p.name}:{cle}", cumul, float(plus_proche[1]), val[:30]))

print(f"fichiers LUS : {lus} / {len(fichiers)}  |  clips a `dire(\"...\")` litteral LUS : {clips}")
# ⛔⛔ ET VOICI CE QUE CE 84 N'EST PAS : les 126 clips de la serie. Les 42 autres sont
# joues par les DEUX SOCLES, avec un `self.dire(voix)` dont l'argument est une VARIABLE
# -- hors de portee d'une lecture statique. 13 `dire` litteraux par paysage sur 15 clips,
# 1 par short sur 6. Un instrument qui aurait annonce « 84 clips » sans ce compte aurait
# rendu un zero sur les deux tiers du travail.
# ⭐ Ces 42 sont couverts par un AUTRE instrument, de portee complementaire : les journaux
# de dry run, qui mesurent les 126 clips a l'execution et ne signalent AUCUN `RETARD` sur
# un ecran de socle (4 au total, tous dans des ecrans ecrits a l'episode).
attendus = 6 * 15 + 6 * 6
print(f"   portee : {clips} clips sur {attendus} que compte la serie ; les {attendus - clips} autres"
      f" viennent des 2 socles (`dire(voix)` variable) et sont mesures par les journaux de dry run")
print(f"clips dont la premiere ancre ne suit AUCUN `play` : {sans_play} (hors de cause)")
print(f"`play` sans run_time ecrit, comptes a {DEFAUT_PLAY} s : {implicites}")
print(f"\nCLIPS OU LA PREMIERE ANCRE EST DEJA PASSEE : {len(cas)}")
for r, ou, c, m, t in sorted(cas, reverse=True):
    print(f"  {ou:<34} ouverture {c:>5.2f}s  ancre a {m:>6.3f}s  -> retard {r:>5.2f}s   « {t} »")
print(f"\nanomalies de lecture : {len(pb)}")
for x in pb: print("  FAUTE", x)
