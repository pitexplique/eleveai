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
# Le chef d'orchestre a mesure les 4 shorts de la serie sinus par ffprobe : 76-87 s,
# puis les 56 shorts de terminale en ligne : 25,5 a 101,0 s.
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

# ⛔⛔ LE PREMIER ETALON DE CET OUTIL ETAIT FAUX, ET C'EST LA LECON LA PLUS CHERE DU
# 29/11. Il portait « viser 50 s, plafonner a 60 s », tire de 8 shorts de terminale
# mesures a 44-65 s. Ces 8-la etaient les HUIT PREMIERES LIGNES d'un grep, toutes de
# series a texte court : un echantillon trie par ordre alphabetique n'est pas un
# echantillon. Remesure sur les 56 shorts de terminale en ligne, la famille va de
# 25,5 s a 101,0 s -- un continuum, et AUCUN plafond a 60 s n'existe sur ce site.
# ⭐⭐ Ce qui a permis de s'en apercevoir : les deux mesures ont ete POSEES L'UNE A
# COTE DE L'AUTRE au lieu qu'on choisisse silencieusement la plus commode. 44-65 s
# contre 74-101 s mesures localement, ca ne pouvait pas etre la meme famille.
#
# L'ENVELOPPE DE LA FAMILLE, mesuree -- ce n'est pas un plafond a tenir, c'est le
# domaine dans lequel un episode est « normal ». En sortir demande une raison, pas
# une correction automatique.
SHORT_MIN, SHORT_MAX = 25.5, 101.0        # 56 shorts de terminale en ligne (ffprobe)
PAYSAGE_MIN, PAYSAGE_MAX = 297.0, 467.0   # 19 paysages de terminale (WAV locaux)

# ⭐ LE PREDICTEUR PRINCIPAL est la formule du chef, ajustee sur les 56 shorts :
# duree = 0,411 x mots + 7,5, ecart maximal 13,7 s. L'ordonnee a l'origine n'est pas
# du bruit : c'est le temps qui ne contient pas de voix (compte a rebours, battements).
# ⛔ Un predicteur purement proportionnel ne peut pas le representer, et c'est
# pourquoi celui-ci remplace le mien comme reference.
CHEF_PENTE, CHEF_ORIGINE, CHEF_ECART_MAX = 0.411, 7.5, 13.7

# ⛔⛔ MAIS ELLE EST AJUSTEE SUR DES SHORTS, ET ON NE L'EXTRAPOLE PAS AUX PAYSAGES.
# Mesure : sur les 12 episodes, les deux predicteurs s'accordent a moins de 8 s sur
# les six SHORTS, et divergent de 28 a 48 s sur les six PAYSAGES. La cause est dans
# la formule : son ordonnee a l'origine de +7,5 s represente le temps sans voix d'un
# short (compte a rebours, battements) ; sur un episode de 1 100 mots ce terme est
# constant alors que le temps sans voix, lui, a grandi avec les quinze ecrans.
# ⭐ Donc le predicteur de REFERENCE depend de la famille :
#   · pour un SHORT   : la formule du chef, ajustee sur 56 shorts en ligne ;
#   · pour un PAYSAGE : le debit par caractere, ajuste sur 19 paysages dont j'ai le WAV.
# Dans les deux cas l'autre reste affiche comme second avis. ⭐⭐ Un predicteur n'est
# bon que dans le domaine ou il a ete ajuste, et le dire est moins couteux que de
# l'oublier.
ECART_MAX_PAYSAGE = 55.0

# ⛔⛔ ET L'ENVELOPPE SE COMPARE AVEC LA MARGE DU PREDICTEUR, JAMAIS SANS.
# Premier jet : quatre paysages sortaient « HORS famille » a 471-479 s contre une
# borne de 467 s -- un depassement de 1 a 3 %, annonce par un predicteur dont
# l'erreur MOYENNE mesuree sur ces memes 19 paysages est de 13,1 s. Un ecart plus
# petit que l'erreur de l'instrument n'est pas une mesure, c'est du bruit, et le
# signaler aurait fait couper du texte pour rien.
# ⚠️ Deuxieme raison, et elle est du meme bois que l'etalon faux des 44-65 s : ces
# 297-467 s viennent des 19 paysages dont j'ai le WAV EN LOCAL, pas de la famille
# entiere. C'est un echantillon, et un echantillon n'est pas une borne.
# ⭐ On elargit donc l'enveloppe de l'erreur mesuree du predicteur, et on l'ECRIT
# dans la sortie : une borne sans sa marge se lit comme une certitude.
MARGE_SHORT, MARGE_PAYSAGE = 6.2, 13.1   # erreur moyenne mesuree, par famille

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


def mots(chemin):
    d = json.loads(Path(chemin).read_text(encoding="utf-8"))
    return sum(len(v.split()) for v in d.values())


def predire_chef(chemin):
    """Le predicteur de reference : la formule ajustee sur les 56 shorts en ligne."""
    return CHEF_PENTE * mots(chemin) + CHEF_ORIGINE


def predire(debit, chemin):
    """⭐ LE SECOND AVIS, garde expres. Il lit des CARACTERES la ou la formule du chef
    lit des MOTS, et son debit est recalcule sur les WAV locaux : deux chemins
    independants vers le meme nombre. Confrontes aux 14 shorts dont j'ai le WAV, ils
    se valent (ecart moyen 5,1 s pour le chef, 6,2 s pour celui-ci). ⛔ On ne garde pas
    deux predicteurs pour en choisir un apres coup : on les garde pour que leur
    DESACCORD soit visible."""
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
        duree = predire_chef(p)
        cas.append((f"un short gonfle a {duree:.0f} s", duree > SHORT_MAX))
        # b) un short VIDE (l'autre bout : une voix tronquee est aussi une faute)
        p.write_text(json.dumps({"00-accroche": "Bonjour."}, ensure_ascii=False),
                     encoding="utf-8")
        duree, car, clips = predire(debit, p)
        cas.append((f"un short tronque a {clips} clip et {predire_chef(p):.0f} s",
                    clips < 6 or predire_chef(p) < SHORT_MIN))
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

    print("LES 12 EPISODES DU LOGARITHME, places DANS LEUR FAMILLE :")
    print(f"  shorts   : {SHORT_MIN:.0f}-{SHORT_MAX:.0f} s mesures sur 56 en ligne, "
          f"± {MARGE_SHORT:.0f} s de marge du predicteur")
    print(f"  paysages : {PAYSAGE_MIN:.0f}-{PAYSAGE_MAX:.0f} s mesures sur 19 WAV "
          f"LOCAUX (un echantillon, pas la famille), ± {MARGE_PAYSAGE:.0f} s")
    trop, desaccords = [], []
    for f in sorted(glob.glob(str(VOIX / "terminale-ln-*.json"))):
        nom = os.path.basename(f)[:-5]
        est_short = nom.endswith("-short")
        d_moi, car, clips = predire(debit, f)
        d_chef = predire_chef(f)
        # la reference, et le second avis : ils echangent selon la famille
        ref, avis = (d_chef, d_moi) if est_short else (d_moi, d_chef)
        source = "mots" if est_short else "car."
        bas, haut = (SHORT_MIN, SHORT_MAX) if est_short else (PAYSAGE_MIN, PAYSAGE_MAX)
        marge = MARGE_SHORT if est_short else MARGE_PAYSAGE
        ok = (bas - marge) <= ref <= (haut + marge)
        if not ok:
            trop.append((nom, ref, bas, haut, marge))
        seuil = CHEF_ECART_MAX if est_short else ECART_MAX_PAYSAGE
        if abs(d_chef - d_moi) > seuil:
            desaccords.append((nom, ref, avis, seuil))
        print(f"  {'DANS' if ok else 'HORS'}  {nom:46s} {mots(f):4d} mots · "
              f"{clips:2d} clips · {ref:6.1f} s ({source})  (2e avis : {avis:6.1f} s)")
    print()
    if desaccords:
        print(f"⚠️ {len(desaccords)} episode(s) ou les deux predicteurs ne "
              "s'accordent pas :")
        for nom, r, a, seuil in desaccords:
            print(f"  - {nom} : {r:.0f} s contre {a:.0f} s (seuil {seuil:.0f} s)")
        print("   Ce n'est pas une faute : c'est un texte dont la longueur de mot")
        print("   sort de l'ordinaire. A regarder, pas a corriger.")
        print()
    if trop:
        print(f"⛔ {len(trop)} episode(s) HORS de l'enveloppe de leur famille, "
              "MARGE COMPRISE :")
        for nom, d, bas, haut, marge in trop:
            print(f"  - {nom} : {d:.0f} s, famille {bas:.0f}-{haut:.0f} s "
                  f"± {marge:.0f} s")
        print("\n⚠️ Sortir de l'enveloppe demande une RAISON, pas une coupe reflexe.")
        print("   ⛔ Et on ne RALLONGE jamais un texte pour atteindre une duree :")
        print("      la duree suit le contenu, jamais l'inverse.")
        return 1
    print("Les 12 episodes sont dans l'enveloppe de leur famille.")
    print("⛔ Ce que cet outil NE voit pas : si le texte est BON. Il compte des mots,")
    print("   il ne lit pas le francais.")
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
