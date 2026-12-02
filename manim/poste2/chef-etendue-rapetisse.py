# -*- coding: utf-8 -*-
# ⭐⭐ CE N'EST PAS LE COMPTE QUI FAIT LE DEFAUT, C'EST L'ETENDUE.
# Mesure du 01/12 sur les limites : les 6 shorts rapetissent 25 fois, facteurs SERRES
# (0,66-0,85), et 0 defaut -- les trois cartes d'une question rapetissent ENSEMBLE.
# Les 6 paysages rapetissent avec une etendue 0,35-0,85, et les DEUX defauts vus a
# l'oeil sont les DEUX EXTREMES. Un bloc seul rapetisse ne gene personne ; deux blocs
# VOISINS rapetisses DIFFEREMMENT, si -- et c'est la ligne la plus longue, donc celle
# qui porte la raison, qui devient la plus petite.
#
# Cet outil lit les journaux de `chef-sonde-rapetisse.py` et, PAR ECRAN, rapporte
# l'ecart entre le plus et le moins rapetisse des textes.
# ⛔ CE QU'IL SUPPOSE, ET C'EST SA LIMITE : que deux lignes d'un meme ecran ont ete
#    ecrites a la MEME taille de police. Quand c'est faux, un ecart est legitime. Il
#    imprime donc les textes, pour qu'un humain tranche -- famille A LIRE.
# ⛔ Il ne lit QUE les textes (nc>0) : la mascotte et les decors sont ecartes, nommes.
import pathlib, re, sys, collections
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

SEUIL_ECART = 1.35          # ⭐ le seuil de la fille, 2 paires sur 7 au-dessus
LIGNE = re.compile(r"^SONDE (?P<f>[0-9.]+) (?P<axe>larg|haut) (?P<ou>[^ ]+) "
                   r"cle=(?P<cle>[^ ]+) nc=(?P<nc>\d+) saut=\d+ « (?P<t>.*) »\s*$")

if len(sys.argv) < 2:
    sys.exit("usage : chef-etendue-rapetisse.py <dossier de journaux> [<dossier>...]")
fichiers = []
for a in sys.argv[1:]:
    d = pathlib.Path(a)
    fichiers += sorted(d.glob("*.txt")) if d.is_dir() else [d]
fichiers = [f for f in fichiers if not f.name.endswith(".brut.txt")]
print(f"journaux listes : {len(fichiers)}")

lus = 0; sans_sonde = []; total = 0; ecartes_decor = 0
cas = []; par_video = {}
for f in fichiers:
    txt = f.read_text(encoding="utf-8", errors="replace")
    if "SONDE-ARMEE" not in txt:
        sans_sonde.append(f.name); continue
    lus += 1
    ecrans = collections.defaultdict(list)
    for l in txt.splitlines():
        m = LIGNE.match(l)
        if not m:
            continue
        total += 1
        if int(m["nc"]) == 0:
            ecartes_decor += 1; continue
        ecrans[m["cle"]].append((float(m["f"]), m["ou"], m["t"]))
    n = sum(len(v) for v in ecrans.values())
    pires = []
    for cle, v in ecrans.items():
        if len(v) < 2:
            continue
        v.sort()
        bas, haut = v[0], v[-1]
        ecart = haut[0] / bas[0] if bas[0] > 0 else 0
        if ecart >= SEUIL_ECART:
            pires.append((ecart, cle, bas, haut))
    par_video[f.stem] = (n, min((x[0] for v in ecrans.values() for x in v), default=None), len(pires))
    for p in sorted(pires, reverse=True):
        cas.append((p[0], f.stem, p[1], p[2], p[3]))

print(f"journaux LUS (sonde armee) : {lus} / {len(fichiers)}")
if sans_sonde:
    print(f"  SANS sonde armee, donc NON mesures : {len(sans_sonde)} -> {', '.join(sans_sonde[:6])}")
print(f"gestes de rapetissement lus : {total}  |  ecartes car SANS TEXTE (decor) : {ecartes_decor}")
print(f"ECRANS dont l'etendue atteint {SEUIL_ECART}x : {len(cas)}\n")
for e, vid, cle, bas, haut in sorted(cas, reverse=True):
    print(f"  {e:>5.2f}x  {vid}  ecran {cle}")
    print(f"           le PLUS petit  f={bas[0]:.3f}  {bas[1]:<28} « {bas[2][:56]} »")
    print(f"           le moins       f={haut[0]:.3f}  {haut[1]:<28} « {haut[2][:56]} »")
print("\nPAR VIDEO : textes rapetisses · pire facteur · ecrans au-dessus du seuil")
for v in sorted(par_video):
    n, pf, p = par_video[v]
    print(f"  {v:<44} {n:>4}  {('%.3f' % pf) if pf is not None else '   - '}  {p:>3}")
