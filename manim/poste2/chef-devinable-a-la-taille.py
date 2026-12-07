# -*- coding: utf-8 -*-
# ⛔⛔⛔ LA BONNE REPONSE SE DEVINE-T-ELLE A LA TAILLE DE SA CARTE ?
# Deux bonnes decisions qui se combinent mal : le § 4.6 fait DELIBEREMENT de la bonne
# reponse la plus COURTE (un leurre qui porte sa fausse justification est un meilleur
# leurre), et `carte_choix()` RAPETISSE silencieusement le texte qui depasse la carte.
# La carte courte reste en grand : la bonne reponse devient la seule grande de l'ecran.
#
# ⭐ CET OUTIL MESURE DEUX CHOSES, ET LA SECONDE EST LA VRAIE :
#   1. la LONGUEUR en caracteres des trois propositions, lue a l'`ast` ;
#   2. la TAILLE RENDUE de chaque carte, lue dans les journaux de `chef-sonde-rapetisse`.
# ⛔ La longueur n'est qu'un indice ; c'est la taille rendue qui decide. Une carte qui
#    n'apparait PAS dans un journal n'a pas ete rapetissee : elle est a pleine taille.
# ⛔ CE QU'IL NE VOIT PAS : si l'ecart de taille est VISIBLE a l'oeil. Il rend des
#    pixels, et un ecart se regarde.
import ast, pathlib, re, sys, collections
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

R = pathlib.Path(__file__).resolve().parents[2]
SC = R / "manim" / "scripts" / "terminale"
SERIES = {"derivation": "der_", "limites": "lim_", "logarithme": "ln_"}

# ── 1. la longueur des propositions, a l'ast ────────────────────────────────
def lire(prefixe):
    out = []
    for p in sorted(SC.glob(prefixe + "*.py")):
        if "_ecrans" in p.name:
            continue
        try:
            arbre = ast.parse(p.read_text(encoding="utf-8-sig"))
        except Exception as e:
            print(f"  FAUTE {p.name} illisible : {type(e).__name__}"); continue
        for n in arbre.body:
            if not isinstance(n, ast.Assign):
                continue
            for c in n.targets:
                if not (isinstance(c, ast.Name) and len(c.id) > 1
                        and c.id[0] == "Q" and c.id[1:].isdigit()):
                    continue
                v = n.value
                if not isinstance(v, (ast.Tuple, ast.List)) or len(v.elts) != 4:
                    continue
                choix = v.elts[1]
                lettre = v.elts[3].value if isinstance(v.elts[3], ast.Constant) else None
                longueurs = []
                for ch in choix.elts:
                    t = " ".join(x.value for x in ast.walk(ch)
                                 if isinstance(x, ast.Constant) and isinstance(x.value, str))
                    longueurs.append(len(t))
                out.append((p.name, c.id, lettre, longueurs))
    return out

print("1) LA LONGUEUR DES TROIS PROPOSITIONS (indice, pas verdict)")
print(f"{'serie':<14}{'questions':>10}{'bonne = la + COURTE':>22}{'%':>7}   ecarts")
for nom, pfx in SERIES.items():
    qs = lire(pfx)
    seule = 0; ecarts = []
    for f, q, l, lg in qs:
        if l is None or len(lg) != 3:
            continue
        i = "ABC".index(l)
        bonne = lg[i]; autres = [x for k, x in enumerate(lg) if k != i]
        if bonne < min(autres):
            seule += 1
        ecarts.append((bonne, min(autres), max(autres)))
    n = len(qs)
    pc = (100.0 * seule / n) if n else 0
    mb = sum(e[0] for e in ecarts) / len(ecarts) if ecarts else 0
    ma = sum((e[1] + e[2]) / 2 for e in ecarts) / len(ecarts) if ecarts else 0
    print(f"{nom:<14}{n:>10}{seule:>22}{pc:>6.0f}%   bonne {mb:.0f} car. · leurres {ma:.0f} car.")

# ── 2. LA TAILLE RENDUE, dans les journaux de la sonde ──────────────────────
print("\n2) LA TAILLE RENDUE DE CHAQUE CARTE  ⭐ c'est elle qui decide")
L = re.compile(r"^SONDE (?P<f>[0-9.]+) \w+ (?P<ou>[^ ]+) cle=(?P<cle>[^ ]+) nc=\d+ "
               r"saut=\d+ fs=(?P<fs>[0-9.?]+) fs_apres=(?P<ap>[0-9.?]+) « (?P<t>.*) »\s*$")
D = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
if D is None or not D.is_dir():
    sys.exit("⛔ donne le dossier des journaux de la sonde (avec fs/fs_apres)")
fichiers = [p for p in sorted(D.glob("*.txt")) if not p.name.endswith(".brut.txt")]
petites = collections.defaultdict(dict)   # (video, ecran) -> {lettre: px}
lus = 0
for p in fichiers:
    txt = p.read_text(encoding="utf-8", errors="replace")
    if "SONDE-ARMEE" not in txt:
        continue
    lus += 1
    for l in txt.splitlines():
        m = L.match(l)
        if not m or "carte_choix" not in m["ou"] or m["ap"] == "?":
            continue
        t = m["t"].strip()
        if t[:1] in "ABC":
            petites[(p.stem, m["cle"])][t[:1]] = float(m["ap"])
print(f"journaux lus : {lus} / {len(fichiers)}  |  ecrans de question avec au moins "
      f"une carte rapetissee : {len(petites)}")
print("⛔ une carte ABSENTE de ce relevé n'a pas été rapetissée : elle est a pleine taille.")
print(f"\n{'video':<40}{'ecran':<14}{'cartes rapetissees'}")
for (vid, ecr), d in sorted(petites.items()):
    print(f"{vid:<40}{ecr:<14}" + "  ".join(f"{k}={v:.1f}px" for k, v in sorted(d.items()))
          + ("   ⛔ une seule a pleine taille" if len(d) == 2 else ""))
