# -*- coding: utf-8 -*-
# manim/poste2/fraicheur-derivation.py
#
# UN JOURNAL DE DRY RUN PLUS VIEUX QUE SA SCENE DECRIT UN SOUVENIR.
#
# POURQUOI IL EXISTE
# Le 01/12/2026, les 28 journaux de la serie derivation ont ete dates un par un a la
# main : DEUX etaient perimes. `e6` avait sa scene modifiee 30 s APRES son dry run, et
# `s2` sa voix modifiee 15 s apres. Leurs « 15/15 ecrans, 0 BORD » decrivaient donc des
# fichiers qui n'existaient plus. Et les marges des douze autres allaient de 7 a 1107 s :
# tout le monde lance le dry run, puis continue d'editer.
#
# AUCUN AUTRE INSTRUMENT NE LE VOIT. `dry-derivation.sh` imprime le recapitulatif des
# journaux presents sans regarder leur age ; `temps-de-lecture-derivation.py` relit les
# scenes et ignore les journaux ; `controler-maths-derivation.py` relit les scenes et les
# voix. Un journal perime passe donc pour une mesure, et il est au vert.
#
# C'est la meme regle que la fraicheur du § 10.4 etape G (un HD compare a une planche
# perimee est compare a un souvenir), un cran plus tot : AVANT les planches et les HD.
#
#   python -X utf8 manim/poste2/fraicheur-derivation.py
#   python -X utf8 manim/poste2/fraicheur-derivation.py --etalon
#
# IL NE CORRIGE RIEN et il ne relance aucun rendu. Il DIT quel tag est a remesurer, et
# il sort en code non nul. Relancer un Manim tout seul serait un deuxieme Manim dans le
# dossier d'une autre session, et ce piege a deja coute un episode a 5 ecrans sur 15.
import contextlib
import datetime
import glob
import io
import os
import shutil
import sys
import tempfile
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
JOURNAUX = RACINE / "manim" / "poste2" / "dry-derivation"
SCENES = RACINE / "manim" / "scripts" / "terminale"
VOIX = RACINE / "manim" / "voix"

# (tag, base de scene, base de voix) -- les SEIZE, pas seulement les ecrits.
SERIE = [
    ("e1", "der_formules", "terminale-der-formules"),
    ("e2", "der_somme_produit_quotient", "terminale-der-somme-produit-quotient"),
    ("e3", "der_composee_ecrire", "terminale-der-composee-ecrire"),
    ("e4", "der_composee", "terminale-der-composee"),
    ("e5", "der_variation", "terminale-der-variation"),
    ("e6", "der_tangente", "terminale-der-tangente"),
    ("e7", "der_optimisation", "terminale-der-optimisation"),
    ("e8", "der_defi", "terminale-der-defi"),
    ("s1", "der_formules_short", "terminale-der-formules-short"),
    ("s2", "der_somme_produit_quotient_short",
     "terminale-der-somme-produit-quotient-short"),
    ("s3", "der_composee_ecrire_short", "terminale-der-composee-ecrire-short"),
    ("s4", "der_composee_short", "terminale-der-composee-short"),
    ("s5", "der_variation_short", "terminale-der-variation-short"),
    ("s6", "der_tangente_short", "terminale-der-tangente-short"),
    ("s7", "der_optimisation_short", "terminale-der-optimisation-short"),
    ("s8", "der_defi_short", "terminale-der-defi-short"),
]

# Les deux SOCLES comptent aussi : une scene est fraiche par rapport a son socle, ou son
# journal decrit un socle qui n'est plus celui qui rendra. Ils sont geles, donc ce
# controle doit rester muet -- et il CRIERA le jour ou quelqu'un les degele sans
# remesurer les seize.
SOCLES = ["der_ecrans.py", "der_ecrans_short.py"]


def h(t):
    return datetime.datetime.fromtimestamp(t).strftime("%H:%M:%S")


def examiner(journaux=None, scenes=None, voix=None, socles=None):
    """Rend (perimes, a_jour, absents, lignes). Les chemins sont injectables pour que
    l'etalon fabrique un etat fautif sans toucher au depot."""
    journaux = Path(journaux or JOURNAUX)
    scenes = Path(scenes or SCENES)
    voix = Path(voix or VOIX)
    socles = SOCLES if socles is None else socles

    t_socle, nom_socle = 0.0, None
    for s in socles:
        p = scenes / s
        if p.exists() and p.stat().st_mtime > t_socle:
            t_socle, nom_socle = p.stat().st_mtime, s

    perimes, a_jour, absents, lignes = [], [], [], []
    for tag, base, vbase in SERIE:
        j = sorted(glob.glob(str(journaux / ("%s-*.txt" % tag))))
        sc, vx = scenes / ("%s.py" % base), voix / ("%s.json" % vbase)
        if not sc.exists() or not vx.exists():
            absents.append(tag)
            lignes.append("  %-3s --  pas encore ecrit (scene ou voix absente)" % tag)
            continue
        if not j:
            perimes.append(tag)
            lignes.append("  %-3s PERIME : AUCUN JOURNAL -- ecrit mais jamais mesure"
                          % tag)
            continue
        tj = os.path.getmtime(j[0])
        causes = []
        if sc.stat().st_mtime > tj:
            causes.append(("scene", sc.stat().st_mtime))
        if vx.stat().st_mtime > tj:
            causes.append(("voix", vx.stat().st_mtime))
        if t_socle > tj:
            causes.append(("socle %s" % nom_socle, t_socle))
        if causes:
            perimes.append(tag)
            quoi = ", ".join("%s %s (+%.0f s)" % (q, h(t), t - tj) for q, t in causes)
            lignes.append("  %-3s PERIME · journal %s · %s" % (tag, h(tj), quoi))
        else:
            marge = tj - max(sc.stat().st_mtime, vx.stat().st_mtime, t_socle)
            a_jour.append(tag)
            lignes.append("  %-3s a jour · journal %s · %.0f s apres le dernier fichier"
                          % (tag, h(tj), marge))
    return perimes, a_jour, absents, lignes


def dire(perimes, a_jour, absents, lignes):
    for ligne in lignes:
        print(ligne)
    regardes = len(perimes) + len(a_jour)
    print()
    print("EXAMINE : %d paire(s) journal/scene/voix sur les 16 de la serie "
          "(%d pas encore ecrite(s))." % (regardes, len(absents)))
    if perimes:
        print("%d journal(aux) PERIME(S) sur %d regarde(s) : %s"
              % (len(perimes), regardes, " ".join(perimes)))
        print("   Leurs ecrans, BORD, SERRE et AUDIT decrivent des fichiers qui ont")
        print("   change depuis. A REMESURER par un dry run -- un seul a la fois, et")
        print("   dans le MEDIA_SUFFIXE de la session qui le lance.")
        return 1
    print("0 journal perime, sur %d regarde(s)." % regardes)
    return 0


def etalon():
    """Fabrique chaque faute dans un dossier jetable, et verifie qu'elle SONNE."""
    base = Path(tempfile.mkdtemp(prefix="fraicheur-etalon-"))
    cas = []
    try:
        j, sc, vx = base / "j", base / "sc", base / "vx"
        for d in (j, sc, vx):
            d.mkdir()
        (sc / "der_formules.py").write_text("x", encoding="utf-8")
        (vx / "terminale-der-formules.json").write_text("{}", encoding="utf-8")
        (sc / "der_ecrans.py").write_text("socle", encoding="utf-8")
        (j / "e1-der_formules.txt").write_text("ECRAN", encoding="utf-8")
        vieux, neuf = 1_700_000_000.0, 1_700_000_100.0
        for p in (sc / "der_formules.py", vx / "terminale-der-formules.json",
                  sc / "der_ecrans.py"):
            os.utime(p, (vieux, vieux))
        os.utime(j / "e1-der_formules.txt", (neuf, neuf))

        def etat():
            return examiner(j, sc, vx)

        perimes, a, _absents, _l = etat()
        cas.append(("SILENCE sur l'etat intact", perimes == [] and a == ["e1"]))

        os.utime(sc / "der_formules.py", (neuf + 30, neuf + 30))
        cas.append(("une SCENE modifiee apres le dry run", etat()[0] == ["e1"]))
        os.utime(sc / "der_formules.py", (vieux, vieux))

        os.utime(vx / "terminale-der-formules.json", (neuf + 15, neuf + 15))
        cas.append(("une VOIX modifiee apres le dry run", etat()[0] == ["e1"]))
        os.utime(vx / "terminale-der-formules.json", (vieux, vieux))

        os.utime(sc / "der_ecrans.py", (neuf + 5, neuf + 5))
        cas.append(("un SOCLE degele apres le dry run", etat()[0] == ["e1"]))
        os.utime(sc / "der_ecrans.py", (vieux, vieux))

        (sc / "der_variation.py").write_text("x", encoding="utf-8")
        (vx / "terminale-der-variation.json").write_text("{}", encoding="utf-8")
        cas.append(("un episode ECRIT mais JAMAIS mesure", "e5" in etat()[0]))

        perimes, _a, absents, _l = etat()
        cas.append(("un episode NON ECRIT reste muet",
                    "e8" in absents and "e8" not in perimes))

        with contextlib.redirect_stdout(io.StringIO()):
            code_faute = dire(*etat())
            (sc / "der_variation.py").unlink()
            (vx / "terminale-der-variation.json").unlink()
            code_ok = dire(*etat())
        cas.append(("le code de sortie : non nul en faute, 0 sinon",
                    code_faute == 1 and code_ok == 0))
    finally:
        shutil.rmtree(base, ignore_errors=True)

    print("ETALON -- %d cas, dont une faute par famille que l'outil pretend voir :"
          % len(cas))
    for nom, ok in cas:
        print("  %-7s %s" % ("VU" if ok else "RATE", nom))
    bons = sum(1 for _, ok in cas if ok)
    print()
    print("ETALON : %d cas sur %d." % (bons, len(cas)))
    return 0 if bons == len(cas) else 1


if __name__ == "__main__":
    if "--etalon" in sys.argv:
        sys.exit(etalon())
    sys.exit(dire(*examiner()))
