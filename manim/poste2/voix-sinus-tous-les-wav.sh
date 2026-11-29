#!/usr/bin/env bash
# manim/poste2/voix-sinus-tous-les-wav.sh
# Les WAV et les marques des 8 episodes de la serie « FONCTIONS SINUS ET COSINUS »,
# terminale spe : 4 paysages de 15 clips + 4 shorts de 6 clips = 84 clips.
#
# ⛔⛔ -Debit -6 AUX DEUX ETAPES. C'est le piege le plus cher de toute la chaine :
#    generer-voix.ps1 a pour defaut -18, marques_dump.ps1 -10. Avec deux debits
#    differents, les marques datent une AUTRE voix que le WAV, TOUS les au_mot et
#    au_fin glissent, et AUCUN OUTIL NE LE DIT -- ni le dry run, ni l'audit, ni la
#    planche. Les deux appels ci-dessous passent -6 explicitement ; ⛔ ne pas les
#    court-circuiter en appelant les ps1 a la main.
# ⚠️ -Hauteur 6 est le defaut des DEUX scripts : ne pas y toucher, pour la meme raison.
# ⚠️ marques_dump.ps1 fixe Julie et fr-FR en dur ; generer-voix.ps1 a Julie par defaut.
#    Les deux voix sont donc la meme. ⛔ Ne jamais passer -Voix a l'un sans l'autre.
#
#   bash manim/poste2/voix-sinus-tous-les-wav.sh                 # ce qui manque
#   bash manim/poste2/voix-sinus-tous-les-wav.sh --refaire        # tout, meme l'existant
#   bash manim/poste2/voix-sinus-tous-les-wav.sh --refaire <voix> # un seul episode
#
# ⚠️ --refaire REFAIT : un WAV refait, meme a texte identique, est un fichier neuf, et
#    il perime le rendu de son episode. `fraicheur-sinus-cosinus.py` le dira.
#
# Les WAV sortent dans public/sons/<voix>/ (ignore par git). Les marques vont dans
# manim/scripts/terminale/<script>_marques.json : c'est MotsCales._marques qui impose
# ce dossier (`Path(__file__).parent / fichier_marques`, __file__ = proba_bin_defi.py).
#
# ⭐ APRES CE SCRIPT, ET PAS AVANT : poser `fichier_marques = "<script>_marques.json"`
#    dans chaque classe de scene. Tant qu'il vaut None, le socle le DIT a chaque rendu
#    (« SANS MARQUES — les au_mot sont ESTIMES au prorata »), et les planches ne jugent
#    que la mise en page. ⛔ Il faut alors REFAIRE dry run ET planches : avant les
#    marques, la synchronisation n'a ete verifiee par personne.
#
# ⚠️ Le convertisseur : cues2marques-espace.py, celui de la serie espace, qui GARDE les
#    repetitions de chiffres que le commun (scripts/cues2marques.py) jette. Une voix de
#    trigonometrie en est pleine (« pi sur 6 », « de pi sur 6 a 5 pi sur 6 », « 2 sin 2x »).
#    ⛔ Ne modifier NI le commun NI celui de la serie espace : les deux servent des
#    series en production. Mesure a l'appui : `--comparer` ci-dessous.
set -u
cd "$(dirname "$0")/../.." || exit 1

# voix -> nom du script Manim (donc du fichier de marques)
EPISODES="
terminale-trigo-equation-cos:trigo_equation_cos
terminale-trigo-inequation-cos:trigo_inequation_cos
terminale-trigo-etude-fonction:trigo_etude_fonction
terminale-trigo-primitives:trigo_primitives
terminale-trigo-equation-cos-short:trigo_equation_cos_short
terminale-trigo-inequation-cos-short:trigo_inequation_cos_short
terminale-trigo-etude-fonction-short:trigo_etude_fonction_short
terminale-trigo-primitives-short:trigo_primitives_short
"

CIBLE="${2:-}"
for ligne in $EPISODES; do
  voix="${ligne%%:*}"
  script="${ligne##*:}"
  [ -n "$CIBLE" ] && [ "$CIBLE" != "$voix" ] && continue
  marques="manim/scripts/terminale/${script}_marques.json"
  if [ -f "$marques" ] && [ "${1:-}" != "--refaire" ]; then
    echo "= $voix : deja fait"
    continue
  fi
  if [ ! -f "manim/voix/$voix.json" ]; then
    echo "  ERREUR : manim/voix/$voix.json absent"
    continue
  fi
  echo "--- $voix -> $marques"
  powershell -NoProfile -File scripts/generer-voix.ps1 -Fichier "manim/voix/$voix.json" -Debit -6 \
    > "manim/poste2/voix-sinus-$voix.durees.txt" 2>&1 \
    || { echo "  ERREUR synthese (voir manim/poste2/voix-sinus-$voix.durees.txt)"; continue; }
  powershell -NoProfile -File scripts/marques_dump.ps1 -Fichier "manim/voix/$voix.json" \
    -Sortie "$marques" -Debit -6 > /dev/null 2>&1 || { echo "  ERREUR marques"; continue; }
  python -X utf8 manim/poste2/cues2marques-espace.py "manim/voix/$voix.json" \
    "$marques.cues.tsv" "$marques" || echo "  ERREUR conversion"
done
echo "termine."
