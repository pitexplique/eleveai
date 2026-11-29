# manim/poste2/lire-avance-trigo.py
# Les AUDIT-AVANCE de la serie « FONCTIONS SINUS ET COSINUS », relus par LIGNE d'ecran.
# ⛔ Recopie de l'idee de manim/poste2/lire-avance-tvi.py (serie en production).
#
# ⭐⭐ POURQUOI RELIRE PAR LIGNE, ET PAS PAR NOMBRE. L'unite de CORRECTION est la ligne :
# « −1 ≤ cos x ≤ 1 » parait d'un coup, et ses deux « 1 » sortent donc deux alertes pour
# un seul geste. Compter les nombres gonfle le chiffre et cache le travail reel.
#
# ⭐⭐ ET LE PARTAGE QUI REND LE CHIFFRE LISIBLE — c'est la lecon du 27/11, et elle vaut
# telle quelle ici :
#   · ecrans de QUESTION (`04-question`, `07-question`, `02-question`) : la colonne porte
#     l'ENONCE, montre en entier des la premiere seconde. ⭐ C'EST VOULU : la regle de la
#     serie est « la question dit a l'ecran exactement ce que la voix dit », et l'eleve
#     lit pendant qu'on lit. Un enonce qui s'assemble est plus dur, pas plus clair.
#     ⛔⛔ A NE PAS CHASSER, et surtout a ne pas faire taire avec `sans_audit` : c'est une
#     avance d'ecran de question qui a trouve le seul vrai defaut d'ecriture de la serie
#     continuite (une colonne qui affichait sa propre reponse).
#   · ecrans d'EXPOSITION (tous les autres) : la, un resultat parait avant d'etre
#     explique. C'est la cible, et c'est ce que `au_fin` corrige.
#
# ⚠️ Il LIT DES JOURNAUX : relancer `bash manim/poste2/dry-sinus-cosinus.sh` d'abord,
# sinon il relit une mesure perimee.
#
#   python -X utf8 manim/poste2/lire-avance-trigo.py
#   python -X utf8 manim/poste2/lire-avance-trigo.py --detail

import re
import sys
from collections import defaultdict
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

DRY = Path(__file__).resolve().parent / "dry-sinus-cosinus"
LIGNE = re.compile(r"AUDIT-AVANCE (\S+) « (.*?) » \((.*?)\) ([\d.]+) s")

# ⭐⭐ LES ECRANS DE QUESTION, ET POURQUOI `03-commentaire` EN EST UN.
# Les trois premiers sont les ecrans de question evidents : une question, une pause,
# trois cartes. `03-commentaire` est celui d'un SHORT, et j'ai d'abord compte ses
# avances comme des defauts — a tort. C'est une question, et le socle le dit lui-meme
# dans la docstring de son helper : « la question dont la reponse N'EST PAS affichee :
# on repond en commentaire ». Ses trois lignes sont l'ENONCE (« sin x = 1 » / « sur
# [0 ; 2pi] » / « combien de solutions ? »), montre en entier pendant que la voix le
# lit — exactement la colonne de gauche d'un ecran de question de paysage. Les avances
# mesurees (2,18 a 4,05 s) sont la duree de lecture de l'enonce, ce qui confirme la
# lecture : l'enonce est la des le debut, par construction.
# ⛔⛔ ET ON NE LES FAIT PAS TAIRE POUR AUTANT. Aucun `sans_audit` n'est pose sur ces
# ecrans : c'est une avance d'ecran de question, 14,94 s, qui a trouve le seul vrai
# defaut d'ECRITURE de la serie continuite (une colonne qui affichait sa propre
# reponse). On les CLASSE, on ne les eteint pas — elles doivent rester lisibles.
QUESTION = ("04-question", "07-question", "02-question", "03-commentaire")


def main(detail=False):
    if not DRY.exists():
        sys.exit("⛔ aucun journal : lancer d'abord bash manim/poste2/dry-sinus-cosinus.sh")
    par_episode = {}
    tot = {"question": [0, 0], "exposition": [0, 0]}   # [nombres, lignes]
    for f in sorted(DRY.glob("*.txt")):
        lignes = defaultdict(list)       # (ecran, ligne d'ecran) -> [delais]
        for m in LIGNE.finditer(f.read_text(encoding="utf-8", errors="replace")):
            ecran, nombre, ligne, delai = m.group(1), m.group(2), m.group(3), float(m.group(4))
            lignes[(ecran, ligne)].append((delai, nombre))
        par_episode[f.stem] = lignes
        for (ecran, _), v in lignes.items():
            fam = "question" if ecran in QUESTION else "exposition"
            tot[fam][0] += len(v)
            tot[fam][1] += 1

    print("=== LES AUDIT-AVANCE, RELUS PAR LIGNE D'ECRAN ===\n")
    print(f"{'episode':30} {'QUESTION (voulu)':>18} {'EXPOSITION (cible)':>20}")
    for nom, lignes in par_episode.items():
        q = [(e, l, v) for (e, l), v in lignes.items() if e in QUESTION]
        x = [(e, l, v) for (e, l), v in lignes.items() if e not in QUESTION]
        print(f"{nom:30} {sum(len(v) for *_, v in q):4} nb / {len(q):2} lignes"
              f"   {sum(len(v) for *_, v in x):4} nb / {len(x):2} lignes")
        if x:
            for e, l, v in sorted(x, key=lambda z: -max(d for d, _ in z[2])):
                pire = max(v)
                print(f"     ⛔ {e:16} « {l[:44]:44} » {pire[0]:6.2f} s "
                      f"({len(v)} nombre(s))")
        if detail and q:
            for e, l, v in sorted(q, key=lambda z: -max(d for d, _ in z[2])):
                print(f"     · {e:16} « {l[:44]:44} » {max(v)[0]:6.2f} s  (voulu)")
    print()
    print(f"QUESTION   : {tot['question'][0]:3} nombres sur {tot['question'][1]:3} lignes "
          "— ⭐ VOULU, a ne pas chasser")
    print(f"EXPOSITION : {tot['exposition'][0]:3} nombres sur {tot['exposition'][1]:3} lignes "
          "— ⛔ la cible")
    print(f"TOTAL      : {tot['question'][0] + tot['exposition'][0]:3} AUDIT-AVANCE")
    return 0


if __name__ == "__main__":
    sys.exit(main("--detail" in sys.argv))
