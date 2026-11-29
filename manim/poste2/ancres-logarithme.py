# -*- coding: utf-8 -*-
# manim/poste2/ancres-logarithme.py
#
# CHAQUE ANCRE `au_mot` / `au_fin` D'UNE SCENE EXISTE-T-ELLE DANS SA VOIX ?
#
# POURQUOI IL EXISTE
# Le socle LEVE deja une erreur sur une ancre absente -- c'est un bon garde-fou. Mais
# il la leve A L'EXECUTION, donc il en trouve UNE SEULE a la fois : on relance un
# rendu de 40 s par ancre fautive, et on les decouvre en file indienne. Ce script les
# trouve TOUTES d'un coup, en lisant l'AST, sans rien rendre.
# ⭐ Il ne remplace pas le garde-fou du socle : il le devance.
#
# ⚠️ ET IL LIT L'AST, PAS DU TEXTE. Une ancre est un argument litteral de `au_mot` ou
# `au_fin` ; un `grep` tomberait aussi sur les commentaires et sur les docstrings qui
# citent ces noms, et il manquerait les appels ecrits sur deux lignes.
#
#   python -X utf8 manim/poste2/ancres-logarithme.py
#   python -X utf8 manim/poste2/ancres-logarithme.py --etalon
#
# ⛔ Il ne corrige rien. Il DIT, et il sort en code non nul.
import ast
import json
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
SCENES = RACINE / "manim" / "scripts" / "terminale"
VOIX = RACINE / "manim" / "voix"

# scene -> voix. ⛔ Ecrit a la main : c'est la scene qui declare `nom_voix`, et on le
# relit sur elle plutot que de le deviner a partir du nom de fichier.
EPISODES = ["ln_definition", "ln_proprietes", "ln_deriver",
            "ln_equation_inequation", "ln_limite", "ln_defi"]


def nom_voix_de(arbre):
    """Le `nom_voix` declare par la classe de la scene."""
    for n in ast.walk(arbre):
        if isinstance(n, ast.ClassDef):
            for st in n.body:
                if (isinstance(st, ast.Assign) and st.targets
                        and getattr(st.targets[0], "id", None) == "nom_voix"
                        and isinstance(st.value, ast.Constant)):
                    return st.value.value
    return None


def ancres_de(arbre):
    """(fonction, methode, texte) pour chaque au_mot / au_fin a argument litteral.
    ⚠️ Une ancre calculee (variable, f-string) n'est pas verifiable ici : elle est
    rendue a part pour qu'on sache qu'elle echappe au controle."""
    fixes, calculees = [], []
    for fonc in [n for n in ast.walk(arbre) if isinstance(n, ast.FunctionDef)]:
        for n in ast.walk(fonc):
            if (isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)
                    and n.func.attr in ("au_mot", "au_fin") and n.args):
                a = n.args[0]
                if isinstance(a, ast.Constant) and isinstance(a.value, str):
                    fixes.append((fonc.name, n.func.attr, a.value, n.lineno))
                else:
                    calculees.append((fonc.name, n.func.attr, n.lineno))
    return fixes, calculees


def controler(dossier_scenes=SCENES, dossier_voix=VOIX, episodes=None):
    alarmes, n, absents = [], 0, 0
    for nom in (episodes or EPISODES):
        f = Path(dossier_scenes) / f"{nom}.py"
        if not f.exists():
            continue
        arbre = ast.parse(f.read_text(encoding="utf-8"))
        cle = nom_voix_de(arbre)
        if cle is None:
            alarmes.append(f"{nom}.py : aucun `nom_voix` declare")
            continue
        jv = Path(dossier_voix) / f"{cle}.json"
        if not jv.exists():
            alarmes.append(f"{nom}.py : voix {cle}.json introuvable")
            continue
        voix = json.loads(jv.read_text(encoding="utf-8"))
        tout = " ".join(voix.values())
        fixes, calculees = ancres_de(arbre)
        for fonc, quoi, texte, ligne in fixes:
            n += 1
            if texte not in tout:
                absents += 1
                alarmes.append(f"{nom}.py:{ligne}  {quoi}(« {texte} ») "
                               f"ABSENT de {cle}.json  [{fonc}]")
        for fonc, quoi, ligne in calculees:
            print(f"  ⚠️ {nom}.py:{ligne} {quoi}(...) a un argument CALCULE : "
                  f"non verifiable ici [{fonc}]")
    return n, absents, alarmes


def etalon():
    """⭐⭐ Une faute injectee doit sonner, et le parcours doit rendre un code non nul."""
    import tempfile
    import shutil
    ok = []
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        src = SCENES / "ln_definition.py"
        if not src.exists():
            print("ETALON impossible : ln_definition.py absent")
            return 1
        texte = src.read_text(encoding="utf-8")
        # a) une ancre qui n'existe pas dans la voix
        faux = texte.replace('self.dire("00-garde")',
                             'self.dire("00-garde")\n        '
                             'self.au_mot("cette phrase n\'est dans aucune voix")', 1)
        (t / "ln_definition.py").write_text(faux, encoding="utf-8")
        n, absents, alarmes = controler(t, VOIX, ["ln_definition"])
        ok.append(("une ancre absente de la voix", absents >= 1))
        # b) un nom_voix qui ne pointe sur rien
        faux2 = texte.replace('nom_voix = "terminale-ln-definition"',
                              'nom_voix = "terminale-ln-nexiste-pas"', 1)
        (t / "ln_definition.py").write_text(faux2, encoding="utf-8")
        n2, a2, al2 = controler(t, VOIX, ["ln_definition"])
        ok.append(("une voix introuvable", any("introuvable" in x for x in al2)))
        # c) le fichier intact ne doit RIEN sonner -- sinon l'instrument crie a tort
        (t / "ln_definition.py").write_text(texte, encoding="utf-8")
        n3, a3, al3 = controler(t, VOIX, ["ln_definition"])
        ok.append((f"le fichier INTACT ne sonne pas ({n3} ancres)", a3 == 0 and not al3))
    muets = 0
    for nom, vu in ok:
        print(f"  {'ALARME' if vu else 'MUET  '}  {nom}")
        if not vu:
            muets += 1
    print()
    if muets:
        print(f"ETALON ECHOUE : {muets} cas sur {len(ok)}")
        return 1
    print(f"ETALON : {len(ok)} cas sur {len(ok)} -- l'instrument voit, "
          "et il ne crie pas a tort.")
    return 0


def main():
    if "--etalon" in sys.argv:
        return etalon()
    n, absents, alarmes = controler()
    print(f"{n} ancres au_mot/au_fin verifiees contre leur voix.")
    if alarmes:
        print(f"\n⛔ {len(alarmes)} ANCRE(S) FAUTIVE(S) :")
        for a in alarmes:
            print(f"  - {a}")
        print("\n⭐ Une ancre se RECOPIE depuis le JSON de voix, elle ne se retape pas.")
        return 1
    print("Toutes les ancres existent dans leur voix.")
    print("⛔ Ce que ce controle NE dit pas : si l'ancre est au BON endroit du clip.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
