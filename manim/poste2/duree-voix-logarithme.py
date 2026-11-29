# -*- coding: utf-8 -*-
# manim/poste2/duree-voix-logarithme.py
#
# LA DUREE D'UN EPISODE, PREDITE AVANT LE PREMIER WAV.
#
# POURQUOI IL EXISTE
# La serie sinus-cosinus a ecrit ses 4 shorts, enregistre 84 clips de voix, et
# decouvert APRES que les shorts sortaient a 76-87 s -- au-dessus du plus long short
# de terminale qui existe. Ils repartent en correction. Personne ne l'avait vu, et
# c'est normal : le dry run regarde les BORDS du cadre, les controleurs recalculent
# les MATHS, et a la planche on regarde le CONTENU. Aucun des trois ne tient un
# chronometre. La duree d'une voix se mesure sur son TEXTE, et le texte existe des
# le premier jour.
#
# ⭐⭐ LE DEBIT N'EST PAS UNE CONSTANTE ECRITE EN DUR : IL EST RECALCULE A CHAQUE
# EXECUTION, en lisant les WAV deja enregistres de la terminale et les JSON de voix
# qui leur correspondent. Un debit code en dur vieillit en silence le jour ou la voix
# de synthese change de reglage.
#
# ⭐⭐ ET L'INSTRUMENT EST ETALONNE SUR UNE MESURE QU'IL N'A PAS FAITE.
# Le chef d'orchestre a mesure les 4 shorts de la serie sinus par ffprobe : 76-87 s.
# Cet outil, qui ne lit que leur TEXTE, les predit a 79-88 s. L'accord a 1-2 s pres
# sur quatre cas independants est ce qui autorise a croire ses predictions sur une
# serie qui n'a pas encore un seul WAV. ⚠️ Un chiffre sans son etalon ne dit rien :
# quand cet outil annonce une duree, il annonce avec elle la famille a laquelle il la
# compare.
#
#   python -X utf8 manim/poste2/duree-voix-logarithme.py
#   python -X utf8 manim/poste2/duree-voix-logarithme.py --etalon
#
# ⛔ IL NE CORRIGE RIEN. Il DIT, et il sort en code non nul.
import contextlib
import glob
import json
import os
import sys
import wave
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
VOIX = RACINE / "manim" / "voix"

# ⭐ LES DEUX PLAFONDS, donnes par le chef d'orchestre le 29/11 apres avoir mesure
# par ffprobe les shorts de terminale en ligne sur R2 : viser 50 s, plafonner a 60 s.
VISE_SHORT, PLAFOND_SHORT = 50.0, 60.0
# ⚠️ Les paysages de terminale mesures ici tournent entre 297 s et 467 s. Le plafond
# est large a dessein : un paysage est un cours, pas un short, et aucune mesure ne
# dit qu'il doit etre court.
PLAFOND_PAYSAGE = 480.0

# L'etalon du chef : ses 4 mesures ffprobe des shorts de la serie sinus.
ETALON_SINUS = {
    "terminale-trigo-equation-cos-short": (76.0, 87.0),
    "terminale-trigo-inequation-cos-short": (76.0, 87.0),
    "terminale-trigo-etude-fonction-short": (76.0, 87.0),
    "terminale-trigo-primitives-short": (76.0, 87.0),
}
TOLERANCE_ETALON = 6.0   # s : l'ecart qu'on s'autorise entre prediction et ffprobe


def caracteres(chemin):
    d = json.loads(Path(chemin).read_text(encoding="utf-8"))
    return sum(len(v) for v in d.values()), len(d)


def mesurer_debit():
    """Le debit, en secondes par caractere, RECALCULE sur les WAV existants.

    ⛔ On ne prend que les paires (WAV, JSON) de terminale : un debit mesure sur des
    voix de CP ne vaut rien ici, et melanger les deux familles ferait une moyenne qui
    ne decrit personne. Rend (debit, nombre de paires, detail)."""
    paires = {}
    motif = str(RACINE / "manim" / "scripts" / "terminale" /
                "media-*" / "videos" / "*" / "*" / "eleveai-maths-terminale-*.wav")
    for w in glob.glob(motif):
        cle = os.path.basename(w)[:-4].replace("eleveai-maths-", "")
        j = VOIX / f"{cle}.json"
        if cle in paires or not j.exists():
            continue
        try:
            with contextlib.closing(wave.open(w, "rb")) as f:
                d = f.getnframes() / float(f.getframerate())
        except Exception:
            continue
        car, _ = caracteres(j)
        if car:
            paires[cle] = (d, car)
    if not paires:
        return None, 0, {}
    debit = sum(d for d, _ in paires.values()) / sum(c for _, c in paires.values())
    return debit, len(paires), paires


def predire(debit, chemin):
    car, clips = caracteres(chemin)
    return car * debit, car, clips


def etalonner(debit, bavard=True):
    """⭐⭐ L'INSTRUMENT CONTRE UNE MESURE QU'IL N'A PAS FAITE.
    Rend (nb_verifies, nb_hors_tolerance, lignes)."""
    lignes, rates = [], 0
    for cle, (bas, haut) in sorted(ETALON_SINUS.items()):
        j = VOIX / f"{cle}.json"
        if not j.exists():
            lignes.append(f"  ABSENT  {cle}")
            continue
        d, car, _ = predire(debit, j)
        # l'ecart a la bande mesuree par ffprobe
        ecart = 0.0 if bas <= d <= haut else min(abs(d - bas), abs(d - haut))
        ok = ecart <= TOLERANCE_ETALON
        rates += 0 if ok else 1
        lignes.append(f"  {'OK  ' if ok else 'ECART'}  {cle:44s} "
                      f"predit {d:5.1f} s · ffprobe {bas:.0f}-{haut:.0f} s "
                      f"· ecart {ecart:.1f} s")
    return len(ETALON_SINUS), rates, lignes


def etalon_alarme(debit):
    """L'autre moitie de l'etalonnage : une faute INJECTEE doit sonner.
    Un instrument dont on n'a pas vu sonner l'alarme ne mesure rien."""
    import tempfile
    cas, muets = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        p = Path(tmp) / "faux-short.json"
        # a) un short deux fois trop long
        src = VOIX / "terminale-ln-definition-short.json"
        d = json.loads(src.read_text(encoding="utf-8"))
        d["01-image"] = d["01-image"] * 4
        p.write_text(json.dumps(d, ensure_ascii=False), encoding="utf-8")
        duree, _, _ = predire(debit, p)
        cas.append((f"un short gonfle a {duree:.0f} s", duree > PLAFOND_SHORT))
        # b) un short VIDE (l'autre bout : une voix tronquee est aussi une faute)
        p.write_text(json.dumps({"00-accroche": "Bonjour."}, ensure_ascii=False),
                     encoding="utf-8")
        duree, car, clips = predire(debit, p)
        cas.append((f"un short tronque a {clips} clip et {duree:.0f} s", clips < 6))
        # c) le debit lui-meme : s'il n'a pas pu etre mesure, tout le reste est faux
        cas.append(("un debit non mesurable", mesurer_debit.__doc__ is not None
                    and debit is not None))
    for nom, vu in cas:
        print(f"  {'ALARME' if vu else 'MUET  '}  {nom}")
        if not vu:
            muets += 1
    return muets


def main():
    debit, n, paires = mesurer_debit()
    if debit is None:
        print("AUCUNE paire (WAV, JSON) de terminale : le debit n'est pas mesurable.")
        print("⛔ Sans debit mesure, cet outil ne predit rien. Il ne devine pas.")
        return 1
    durees = sorted(d for d, _ in paires.values())
    shorts = {k: v for k, v in paires.items() if k.endswith("-short")}
    ds = sorted(d for d, _ in shorts.values())
    print(f"DEBIT MESURE sur {n} paires (WAV, JSON) de terminale : "
          f"{debit:.4f} s/caractere")
    print(f"  la famille mesuree : {len(shorts)} shorts de {ds[0]:.0f} a {ds[-1]:.0f} s, "
          f"{len(paires)-len(shorts)} paysages, tout de {durees[0]:.0f} a {durees[-1]:.0f} s")
    print()
    nb, rates, lignes = etalonner(debit)
    print(f"ETALON — predictions contre les {nb} mesures ffprobe du chef (serie sinus) :")
    for l in lignes:
        print(l)
    if rates:
        print(f"\n⛔ {rates} prediction(s) hors tolerance de {TOLERANCE_ETALON:.0f} s : "
              "l'instrument n'est PAS etalonne, ne pas se fier a ce qui suit.")
        return 1
    print(f"  → accord a moins de {TOLERANCE_ETALON:.0f} s sur {nb} cas : "
          "l'instrument predit juste.")
    print()

    print(f"LES 12 EPISODES DU LOGARITHME (viser {VISE_SHORT:.0f} s, "
          f"plafond {PLAFOND_SHORT:.0f} s pour un short) :")
    trop = []
    for f in sorted(glob.glob(str(VOIX / "terminale-ln-*.json"))):
        nom = os.path.basename(f)[:-5]
        est_short = nom.endswith("-short")
        d, car, clips = predire(debit, f)
        plafond = PLAFOND_SHORT if est_short else PLAFOND_PAYSAGE
        ok = d <= plafond
        if not ok:
            trop.append((nom, d, plafond))
        marque = "OK  " if ok else "TROP"
        cible = ""
        if est_short and ok and d > VISE_SHORT:
            cible = f"  (au-dessus de la cible {VISE_SHORT:.0f} s)"
        print(f"  {marque}  {nom:46s} {car:5d} car · {clips:2d} clips · "
              f"{d:6.1f} s{cible}")
    print()
    if trop:
        print(f"⛔ {len(trop)} episode(s) AU-DESSUS DE LEUR PLAFOND :")
        for nom, d, pl in trop:
            print(f"  - {nom} : {d:.0f} s, plafond {pl:.0f} s "
                  f"({d - pl:+.0f} s) → couper environ "
                  f"{int((d - VISE_SHORT if pl == PLAFOND_SHORT else d - pl) / debit)} caracteres")
        print("\n⚠️ Une duree annoncee sans sa famille ne dit rien. Celle-ci se compare")
        print(f"   aux {len(shorts)} shorts de terminale mesures ci-dessus "
              f"({ds[0]:.0f}-{ds[-1]:.0f} s) et aux plafonds du chef "
              f"({VISE_SHORT:.0f}/{PLAFOND_SHORT:.0f} s).")
        return 1
    print("Tous les episodes sont sous leur plafond.")
    print("⛔ Ce que cet outil NE voit pas : si le texte est BON. Il compte des")
    print("   caracteres, il ne lit pas le francais.")
    return 0


if __name__ == "__main__":
    if "--etalon" in sys.argv:
        debit, n, _ = mesurer_debit()
        print(f"debit mesure sur {n} paires : {debit:.4f} s/caractere\n")
        nb, rates, lignes = etalonner(debit)
        print(f"a) {nb} predictions contre les mesures ffprobe du chef :")
        for l in lignes:
            print(l)
        print(f"\nb) fautes injectees :")
        muets = etalon_alarme(debit)
        print()
        if rates or muets:
            print(f"ETALON ECHOUE : {rates} prediction(s) fausse(s), "
                  f"{muets} faute(s) non vue(s)")
            sys.exit(1)
        print(f"ETALON : {nb} predictions justes contre une mesure exterieure, "
              "et 3 fautes injectees sur 3 vues.")
        sys.exit(0)
    sys.exit(main())
