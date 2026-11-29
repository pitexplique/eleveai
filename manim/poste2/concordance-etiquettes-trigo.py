# -*- coding: utf-8 -*-
"""L'etiquette affichee dit-elle la meme chose que la valeur dessinee ?

⭐⭐ LE TROU QUE CET INSTRUMENT FERME. `controler-maths-sinus-cosinus.py` recalcule
58 affirmations -- mais ses valeurs sont RECOPIEES A LA MAIN depuis les scenes, et il a
ete ecrit a 08:51 quand 7 des 8 scenes ont ete ecrites entre 10:05 et 10:58. Il verifie
donc que « ces valeurs-la sont justes », jamais que « ces valeurs-la sont bien celles qui
sont dans les scenes ». Un `(PI / 3, "π/4")` passe au vert chez lui, passe au vert au dry
run (rien ne depasse du cadre), passe au vert a l'audit -- et arrive a l'eleve comme une
faute du prof.

Ici on lit les SCENES. Pour chaque paire (valeur Python, etiquette affichee) des appels de
figure, on evalue les deux cotes et on les compare. Les angles sont compares MODULO 2π :
`(-PI / 3, "5π/3")` est juste, et c'est meme le propos de l'ecran 08.
"""
import ast, io, math, pathlib, re, sys

PI = math.pi
RACINE = pathlib.Path(__file__).resolve().parents[2]
SCENES = sorted((RACINE / "manim/scripts/terminale").glob("trigo_*.py"))

# Les appels dont le 1er argument est une valeur et le 2e son etiquette.
ANGLE = {"c_angles"}            # compares modulo 2π
VALEUR = {"c_valeurs"}          # compares a l'identique (une abscisse, une ordonnee)

def lire_etiquette(s):
    """« 5π/3 », « −√3/2 », « 1/2 », « −1 », « 2π », « 0 » -> un flottant, ou None.

    ⭐ Une etiquette peut porter DEUX noms du meme point : « 0 = 2π », « π = −π ». C'est
    le propos pedagogique (un point du cercle a une infinite de noms d'angle), pas un
    defaut -- mais il faut alors verifier les DEUX membres, sinon l'instrument les
    declare illisibles et la paire sort du controle sans que personne la relise.
    """
    if "=" in s:
        membres = [lire_etiquette(m) for m in s.split("=")]
        if any(m is None for m in membres): return None
        # ⛔ Les deux noms doivent designer le MEME point du cercle. Une etiquette
        # « π = π/2 » est une faute, pas une illisibilite : si on rendait None ici, elle
        # sortirait en « ?? a lire a l'oeil », le compte d'ecarts resterait a zero et le
        # code de sortie serait 0. Un echec doit DIRE quelque chose. On rend donc la
        # valeur du premier membre et un drapeau, pour que la comparaison la refuse.
        for m in membres[1:]:
            if abs((m - membres[0] + PI) % (2 * PI) - PI) > 1e-3:
                return ("DISCORDE", membres)
        return membres[0]
    t = s.strip().replace("−", "-").replace("–", "-").replace(" ", "")
    if not t: return None
    signe = 1.0
    while t[:1] == "-":
        signe, t = -signe, t[1:]
    num, _, den = t.partition("/")
    def bloc(b):
        if b in ("", "1"): return 1.0
        if b == "π": return PI
        if b == "√2": return math.sqrt(2)
        if b == "√3": return math.sqrt(3)
        m = re.fullmatch(r"(\d+)π", b)
        if m: return int(m.group(1)) * PI
        m = re.fullmatch(r"(\d+)√(2|3)", b)
        if m: return int(m.group(1)) * math.sqrt(int(m.group(2)))
        try: return float(b)
        except ValueError: return None
    hn = bloc(num)
    if hn is None: return None
    if not den: return signe * hn
    hd = bloc(den)
    if hd in (None, 0): return None
    return signe * hn / hd

def valeur_python(noeud):
    """Evalue PI / 4, 3 * PI / 4, -0.866, 0.5 ... sans exec."""
    try:
        return eval(compile(ast.Expression(noeud), "<p>", "eval"), {"PI": PI, "math": math}, {})
    except Exception:
        return None

def paires(chemin):
    arbre = ast.parse(io.open(chemin, encoding="utf-8").read())
    out = []
    for n in ast.walk(arbre):
        if not (isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)): continue
        nom = n.func.attr
        if nom not in ANGLE | VALEUR: continue
        for arg in n.args:
            if not isinstance(arg, (ast.List, ast.Tuple)): continue
            for el in arg.elts:
                if not (isinstance(el, ast.Tuple) and len(el.elts) == 2): continue
                et = el.elts[1]
                if not (isinstance(et, ast.Constant) and isinstance(et.value, str)): continue
                out.append((n.lineno, nom, el.elts[0], et.value))
    return out

def main():
    total = ecarts = illisibles = 0
    fautes = []
    for sc in SCENES:
        ps = paires(sc)
        if not ps: continue
        print(f"\n── {sc.name}  ({len(ps)} paires)")
        for ligne, nom, noeud, etiq in ps:
            v = valeur_python(noeud)
            e = lire_etiquette(etiq)
            brut = ast.unparse(noeud)
            if isinstance(e, tuple) and e and e[0] == "DISCORDE":
                total += 1; ecarts += 1
                noms = " / ".join(f"{x:.6f}" for x in e[1])
                fautes.append(f"{sc.name} l.{ligne} {nom} : l'etiquette « {etiq} » donne "
                              f"deux noms d'angle QUI NE SONT PAS le meme point ({noms})")
                print(f"   ⛔ l.{ligne:<4} {nom:<10} {brut:<20} « {etiq} »  LES DEUX NOMS DIFFERENT")
                continue
            if v is None or e is None:
                illisibles += 1
                print(f"   ?? l.{ligne:<4} {nom:<10} {brut:<20} « {etiq} »  -- non evaluable, A LIRE A L'OEIL")
                continue
            total += 1
            if nom in ANGLE:
                d = abs((v - e + PI) % (2 * PI) - PI)      # ecart modulo 2π
                ok = d < 1e-3
            else:
                ok = abs(v - e) < 2e-3                      # 0.707 pour √2/2, 0.866 pour √3/2
                d = abs(v - e)
            if not ok:
                ecarts += 1
                fautes.append(f"{sc.name} l.{ligne} {nom} : dessine {brut} = {v:.6f}, "
                              f"affiche « {etiq} » = {e:.6f}  (ecart {d:.6f})")
                print(f"   ⛔ l.{ligne:<4} {nom:<10} {brut:<20} « {etiq} »  ECART {d:.6f}")
            else:
                print(f"   OK l.{ligne:<4} {nom:<10} {brut:<20} « {etiq} »")
    print(f"\n{total} paires comparees, {ecarts} ecart(s), {illisibles} non evaluable(s).")
    if fautes:
        print("\n⛔ LES FAUTES :")
        for f in fautes: print("  ", f)
    print("\n⚠️ Un zero ici ne dit RIEN de l'arithmetique des enonces : il dit que ce qui est")
    print("   DESSINE et ce qui est ECRIT a cote disent la meme chose. L'autre moitie du")
    print("   controle est `controler-maths-sinus-cosinus.py`, qui recalcule les solutions.")
    return 1 if ecarts else 0

if __name__ == "__main__":
    sys.exit(main())
