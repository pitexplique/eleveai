# miniature_trigo_terminale.py
# LES 4 MINIATURES PAYSAGE de la série « FONCTIONS SINUS ET COSINUS », terminale spé
# (29/11/2026). Copie adaptée de `miniature_analyse_terminale.py`, qui l'était de
# `miniature_espace_terminale.py` : même charte, mêmes helpers, même endroit d'écriture.
#
#   python manim/miniature_trigo_terminale.py [filtre]
#
# ⭐ CE QU'ELLES COUVRENT. Les 4 paysages de `fonctions_sinus_cosinus`, rendus en HD le
# 29/11. Ce sont les vignettes que la galerie `/video` sert à l'élève : la PREMIÈRE
# chose qu'il lit, avant d'avoir cliqué.
#
# ⚠️ OÙ ELLES VONT. `construire()` écrit à côté de la vidéo dès qu'on lui passe
# `dossier` — choix de Frédéric du 25/09 (« comme ça la vidéo est avec sa miniature »),
# et c'est ce chemin-là que le registre déclarera :
# `terminale/maths/analyse/<slug>/eleveai-maths-terminale-<slug>.png`.
# ⛔ Le dossier doit EXISTER, sinon `construire` ne sauve rien et ne dit rien. Les quatre
# existent, puisqu'ils contiennent les quatre MP4 (et les quatre shorts).
#
# ⚠️ « EN N MIN » est LU dans le MP4 (`minutes()`), jamais écrit à la main : une durée
# recopiée se périme au premier re-rendu. Relancer ce script après tout rendu HD.
#
# ⛔⛔ UNE VIGNETTE NE DOIT PAS DONNER LA RÉPONSE D'UNE QUESTION-PAUSE — elle se lit
# AVANT la vidéo, donc c'est pire qu'un rappel mal placé dans la colonne. Les quatre ont
# été relues contre les HUIT bonnes réponses des paysages, une par une :
#
#   E1 `04` « π/4 et 3π/4 »          · E1 `07` « une seule solution »
#   E2 `04` « [π/6 ; 5π/6] »          · E2 `07` « [−5π/6 ; −π/6] »
#   E3 `04` « en π/4 »                · E3 `07` « sur [0 ; 2π/3] et [4π/3 ; 2π] »
#   E4 `04` « (1/2) sin(2x) »         · E4 `07` « 2 »
#
# ⭐ Et le critère n'est pas « aucun mot commun » mais **« aucune carte n'est réfutable
# depuis la couverture »**. Trois des quatre poussent délibérément vers un LEURRE, ce qui
# est le bon sens de l'erreur : une couverture qui installe le réflexe que l'épisode va
# casser fait son travail. Le détail est noté sous chaque épisode.
#
# ⛔⛔ CE QUI S'ÉCRIT ICI NE S'INVENTE PAS : chaque ligne de maths vient du manifeste de
# la série (§ 9 de `manim/REPRISE-sinus-cosinus-terminale.md`) et de la VOIX de son
# épisode. Une formule fausse en couverture est pire qu'une formule absente.
#
# ⚠️ PAS DE GLYPHE EXOTIQUE ICI. `ariblk.ttf` n'a ni « ⟹ », ni « ∞ », ni « ′ », et un
# caractère absent sort en CARRÉ VIDE sans que rien ne le dise — la série a déjà payé ce
# défaut sur les `⩽` / `⩾` (§ 7.3). On écrit donc « f '(x) » avec une apostrophe droite,
# « ≥ » (U+2265) et jamais « ⩾ », et on REGARDE les quatre images.

import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))

from miniature import BLEU, ROUGE, VERT, police  # noqa: E402
from miniature_espace_terminale import ajuste, ecrire  # noqa: E402
from miniature_essai_v2 import construire as construire_paysage  # noqa: E402
from miniature_puissances import minutes  # noqa: E402
from miniature_short_expression import echelle  # noqa: E402

RACINE = Path(__file__).resolve().parents[1]
SORTIES = RACINE / "manim" / "sorties"
DOSSIER = "terminale/maths/analyse"
BADGE = "MATHS · TLE SPÉ"

# ⭐ Les quatre ceintures sont VERTES : c'est la ceinture des paysages de la série
# (§ 7.2), déclarée dans les quatre scènes. Les shorts, eux, sont en BLANCHE et passent
# par `miniature_trigo_terminale_short.py`. Une miniature qui annoncerait l'autre
# ceinture contredirait sa vidéo.
CEINTURE = "verte"

# slug · titre sur DEUX lignes · la maths (bleu) · la ligne du bas : « + … » ou « = … »
# la met en VERT (ce qui est juste), sinon en ROUGE (ce qui est le piège).
EP = [
    # ⭐ `cos x = 1/2 → π/3 et 5π/3` est le cas 1 de `02-idee`, montré en entier dans la
    # vidéo. Il n'est aucune des deux réponses (« π/4 et 3π/4 », « une seule solution »).
    # ⚠️ Il installe au contraire le réflexe « une équation donne DEUX solutions », qui
    # est exactement le leurre A de `07` — et `07` est le cas tangent où c'est faux.
    # La couverture pousse donc vers l'erreur que l'épisode corrige : c'est voulu.
    ("trigo-equation-cos",
     ["RÉSOUDRE cos x = a", "SUR UN INTERVALLE"],
     "cos x = 1/2 → π/3 et 5π/3", "et l'intervalle décide de ce qu'on garde"),
    # ⚠️ `[−π/3 ; π/3]` est le cas 1 de `02-idee` et la copie de `08-rediger`. C'est
    # aussi, mot pour mot, le LEURRE C de `04` — dont la bonne réponse est [π/6 ; 5π/6].
    # Le réflexe « l'arc est centré sur 0 » vaut pour le cosinus et pas pour le sinus :
    # la couverture l'installe, `04` le casse.
    ("trigo-inequation-cos",
     ["RÉSOUDRE cos x ≥ a", "EN LISANT UN ARC"],
     "cos x ≥ 1/2 → [−π/3 ; π/3]", "+ un arc coupé par le bord fait deux morceaux"),
    # ⛔ La ligne du haut ne donne PAS la dérivée de `sin x + cos x` : « f '(x) = cos x
    # − sin x » aurait mis la réponse de `04` (« en π/4 ») à une ligne de calcul de la
    # couverture, et une couverture se lit avant la vidéo. On nomme le GESTE — s'annuler
    # ET changer de signe — qui est le vrai contenu de `06-piege` et de `08-rediger`,
    # et qui ne nomme aucune abscisse.
    # ⚠️ La ligne du bas (les bornes) pousse vers le leurre C de `04` (« en 0 »), pas
    # vers la bonne réponse.
    # ⚠️ Titre MESURÉ, pas estimé : « ÉTUDIER UNE FONCTION » sortait à 1000 px pour un
    # cadre de 880 et aurait été rétréci EN SILENCE. Retenu à 788 et 708 px.
    ("trigo-etude-fonction",
     ["ÉTUDIER sin ET cos", "LE SIGNE DE f '(x)"],
     "f '(x) = 0, puis le CHANGEMENT de signe",
     "et les bornes peuvent porter le maximum"),
    # ⛔ Ni « 1/a », ni « 1/2 », ni aucun nombre : `04` répond « (1/2) sin(2x) » et `07`
    # répond « 2 ». Le manifeste signale déjà que la puce « le 1/a » de l'accroche est le
    # recouvrement le plus fort de la série — on ne le redouble pas en couverture.
    # La roue, elle, est le SUJET de l'épisode et ne départage aucune carte.
    # ⚠️ Même mesure : « PRIMITIVER sin ET cos » (908 px) et « SANS APPRENDRE LE MOINS »
    # (1152 px) débordaient toutes les deux. Retenu à 804 et 812 px.
    ("trigo-primitives",
     ["PRIMITIVER sin, cos", "UN QUART DE TOUR"],
     "dériver = un quart de tour", "+ et le moins du sinus se voit tourner"),
]


def acc_paysage(haut, bas, y0):
    """La maths en bleu, la ligne du bas en vert (juste) ou en rouge (le piège), et
    l'échelle des ceintures.

    ⚠️ Recopié de `miniature_analyse_terminale` plutôt qu'importé, pour la raison qui
    vaut dans toute la maison : cette fonction porte la CEINTURE, et la ceinture
    appartient à la série. Les helpers de dessin purs (`ajuste`, `ecrire` : exposants,
    flèches, rétrécissement) sont importés, eux — ce sont des outils, pas du contenu.
    ⚠️ `lmax` = 860 : au-delà, le texte passerait sous Ti-Margo, qui occupe toute la
    colonne de droite."""
    def f(d):
        lmax = 860
        th = ajuste(d, haut, 92, lmax)
        vert = bas.startswith(("=", "+ "))
        texte = bas[2:] if bas.startswith("+ ") else bas
        tb = ajuste(d, texte, 58, lmax)
        ecrire(d, 56, y0, haut, th, BLEU)
        ecrire(d, 60, y0 + th + 40, texte, tb, VERT if vert else ROUGE)
        echelle(d, 690, 592, CEINTURE, s=0.5)
    return f


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    filtre = sys.argv[1] if len(sys.argv) > 1 else ""
    sonde = ImageDraw.Draw(Image.new("RGB", (1280, 10)))
    faites = 0
    for slug, titre, haut, bas in EP:
        nom = f"eleveai-maths-terminale-{slug}"
        if filtre and filtre not in nom:
            continue
        dossier = SORTIES / DOSSIER / slug
        mp4 = dossier / f"{nom}.mp4"
        # ⛔ ON NE FABRIQUE PAS UNE MINIATURE SANS SA VIDÉO : le nom du PNG doit être
        # celui que le registre déclare, et la durée se lit dans le MP4.
        if not mp4.exists():
            print(f"⛔ {nom} : MP4 absent, miniature non faite")
            continue
        # ⚠️ Un titre trop long serait rétréci EN SILENCE : on le mesure avant.
        for ligne in titre:
            if sonde.textlength(ligne, font=police("ariblk.ttf", 72)) > 880:
                print(f"⚠️ {nom} : titre large — « {ligne} »")
        construire_paysage(nom, {
            "badge": BADGE,
            "duree": f"EN {minutes(mp4)} MIN",
            "titre": titre,
            "accroche": acc_paysage(haut, bas, 352),
            "dossier": f"{DOSSIER}/{slug}",
        })
        faites += 1
    print(f"\n{faites} miniature(s) faite(s) sur {len(EP)}")


if __name__ == "__main__":
    main()
