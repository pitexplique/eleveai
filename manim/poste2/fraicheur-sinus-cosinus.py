# -*- coding: utf-8 -*-
# manim/poste2/fraicheur-sinus-cosinus.py
# UNE PLANCHE PÉRIMÉE MONTRE UN DÉFAUT DÉJÀ CORRIGÉ — ou cache un défaut tout neuf.
#
#   python -X utf8 manim/poste2/fraicheur-sinus-cosinus.py
#
# ⛔⛔ RECOPIÉ DE `fraicheur-planches.py` (série continuité), QUI SERT UNE SÉRIE EN
# PRODUCTION ET QU'ON NE TOUCHE DONC PAS. Même raison que `trigo_ecrans.py` recopié de
# `analyse_ecrans.py`. Ce qui change : le socle surveillé est `trigo_ecrans.py`, et les
# huit épisodes de CETTE série y sont déclarés.
#
# ⭐⭐ ET CE TOUR A PAYÉ SA LEÇON TROIS FOIS EN UNE HEURE. Les corrections de ce 29/11
# sont toutes allées dans le SOCLE — le décalage latéral des valeurs, les frontières,
# le décalage perpendiculaire des angles, le registre porté par le cercle. Chacune a
# périmé d'un coup la planche de E1, qui était « regardée et validée » : elle montrait
# un état du socle qui n'existait plus. ⛔ Une correction d'outil périme TOUS les
# épisodes, y compris ceux qu'on n'a pas touchés.
#
# ⭐ Il compare chaque MP4 à TROIS dates : son script, le socle, et sa voix.
# ⚠️ Il ne regarde que les dates. Une planche fraîche peut être mauvaise ; une planche
#   périmée est forcément à refaire. Il dit « à refaire », jamais « c'est bon ».
# ⛔ IL NE REFAIT RIEN : refaire est le travail de `planches-sinus-cosinus.sh`, qui
#   porte les deux gardes (PYTHONIOENCODING, et le refus d'un MP4 plus vieux que son
#   script). Celui-ci DIT, celui-là REFAIT. Ne pas en écrire un troisième.

import datetime as _dt
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
SOCLE = RACINE / "manim" / "poste2" / "trigo_ecrans.py"
SOCLE_SHORT = RACINE / "manim" / "poste2" / "trigo_ecrans_short.py"
MEDIA = RACINE / "manim" / "scripts" / "terminale" / "media" / "videos"

# ⛔⛔ UN SHORT NE SE RANGE PAS DANS `480p15`, ET LE PREMIER JET L'Y CHERCHAIT.
# Manim nomme le dossier d'après la HAUTEUR en pixels : un paysage `-ql` sort dans
# `480p15`, un short rendu en 480×854 (le `-r` que son 9:16 exige) sort dans
# `854p15`. Résultat mesuré : l'outil annonçait « aucun rendu -ql » sur les quatre
# shorts qui venaient d'être rendus et regardés. ⚠️ Un outil de fraîcheur qui crie à
# tort est pire qu'aucun : on apprend à ne plus le lire.
# script : (scène, nom de sortie -ql, voix, socle surveillé, dossier de rendu)
EPISODES = {
    "trigo_equation_cos": ("TrigoEquationCos", "e1", "terminale-trigo-equation-cos", SOCLE, "480p15"),
    "trigo_inequation_cos": ("TrigoInequationCos", "e2", "terminale-trigo-inequation-cos", SOCLE, "480p15"),
    "trigo_etude_fonction": ("TrigoEtudeFonction", "e3", "terminale-trigo-etude-fonction", SOCLE, "480p15"),
    "trigo_primitives": ("TrigoPrimitives", "e4", "terminale-trigo-primitives", SOCLE, "480p15"),
    "trigo_equation_cos_short": ("TrigoEquationCosShort", "s1", "terminale-trigo-equation-cos-short", SOCLE_SHORT, "854p15"),
    "trigo_inequation_cos_short": ("TrigoInequationCosShort", "s2", "terminale-trigo-inequation-cos-short", SOCLE_SHORT, "854p15"),
    "trigo_etude_fonction_short": ("TrigoEtudeFonctionShort", "s3", "terminale-trigo-etude-fonction-short", SOCLE_SHORT, "854p15"),
    "trigo_primitives_short": ("TrigoPrimitivesShort", "s4", "terminale-trigo-primitives-short", SOCLE_SHORT, "854p15"),
}


def date(p):
    return p.stat().st_mtime if p is not None and p.exists() else None


# ⛔⛔ AJOUTÉ LE 29/11 AU SOIR, QUAND LES WAV ONT EXISTÉ : « sa voix » ne suffisait plus.
# L'outil comparait le MP4 au JSON de la voix. Or ce n'est pas le JSON qui fixe la durée
# d'un clip ni l'instant d'un `au_mot` : c'est le WAV (dont `dire()` LIT la durée) et le
# fichier de MARQUES. Et `voix-sinus-tous-les-wav.sh --refaire` les régénère tous les
# deux SANS toucher au JSON — le JSON garde sa date, et le rendu paraît frais alors que
# toute sa synchronisation a changé. C'est la famille exacte de la planche périmée, à
# l'étage d'en dessous.
# ⚠️ On prend le WAV LE PLUS RÉCENT du dossier : un seul clip refait périme l'épisode.
def date_wav(voix):
    d = RACINE / "public" / "sons" / voix
    if not d.exists():
        return None
    ts = [w.stat().st_mtime for w in d.glob("*.wav")]
    return max(ts) if ts else None


def quand(p):
    t = date(p)
    return "—" if t is None else f"{_dt.datetime.fromtimestamp(t):%d/%m %H:%M:%S}"


print(f"socle paysages : trigo_ecrans.py, modifié le {quand(SOCLE)}")
print(f"socle shorts   : trigo_ecrans_short.py, modifié le {quand(SOCLE_SHORT)}\n")

perimes, absents = [], []
for script, (scene, cle, voix, socle, doss) in EPISODES.items():
    src = RACINE / "manim" / "scripts" / "terminale" / f"{script}.py"
    if not src.exists():
        print(f"·  {script:28s} scène pas encore écrite")
        absents.append(script)
        continue
    mp4 = MEDIA / script / doss / f"{cle}-ql.mp4"
    jsn = RACINE / "manim" / "voix" / f"{voix}.json"
    t_mp4 = date(mp4)
    if t_mp4 is None:
        print(f"⛔ {script:28s} aucun rendu -ql")
        perimes.append(script)
        continue
    marq = RACINE / "manim" / "scripts" / "terminale" / f"{script}_marques.json"
    plus_recents = [(nom, t) for nom, t in
                    (("son script", date(src)), ("le socle", date(socle)),
                     ("sa voix (json)", date(jsn)), ("ses WAV", date_wav(voix)),
                     ("ses marques", date(marq)))
                    if t is not None and t > t_mp4]
    if plus_recents:
        detail = ", ".join(f"{nom} (+{t - t_mp4:.0f} s)" for nom, t in plus_recents)
        print(f"⛔ {script:28s} PÉRIMÉ — plus récent que le rendu : {detail}")
        perimes.append(script)
    else:
        print(f"OK {script:28s} rendu postérieur au script, au socle, aux WAV et aux marques")

print(f"\n{len(perimes)} planche(s) à refaire, {len(absents)} scène(s) pas écrite(s).")
for s in perimes:
    print(f"  bash manim/poste2/planches-sinus-cosinus.sh {EPISODES[s][1]}")
print("⚠️ Cet outil ne regarde que les DATES. Une planche fraîche peut être mauvaise ; "
      "une planche périmée est forcément à refaire.")
sys.exit(1 if perimes else 0)
