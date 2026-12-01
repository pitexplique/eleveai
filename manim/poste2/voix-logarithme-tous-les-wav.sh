#!/usr/bin/env bash
# manim/poste2/voix-logarithme-tous-les-wav.sh
# Les WAV et les marques des 12 episodes de la serie « FONCTION LOGARITHME NEPERIEN »,
# terminale spe : 6 paysages de 15 clips + 6 shorts de 6 clips = 126 clips.
#
# ⛔ Recopie de `voix-sinus-tous-les-wav.sh` (serie finie et poussee) : la convention
#    terminale est de recopier, jamais de modifier l'outil d'une serie deja servie.
#
# ⛔⛔ -Debit -6 AUX DEUX ETAPES. C'est le piege le plus cher de toute la chaine :
#    generer-voix.ps1 a pour defaut -18, marques_dump.ps1 -10. Avec deux debits
#    differents, les marques datent une AUTRE voix que le WAV, TOUS les au_mot et
#    au_fin glissent, et AUCUN OUTIL NE LE DIT -- ni le dry run, ni l'audit, ni la
#    planche. Les deux appels ci-dessous passent -6 explicitement ; ⛔ ne pas les
#    court-circuiter en appelant les ps1 a la main.
# ⚠️ -Hauteur 6 est le defaut des DEUX scripts : ne pas y toucher, pour la meme raison.
# ⚠️ marques_dump.ps1 fixe Julie et fr-FR en dur ; generer-voix.ps1 a Julie par defaut.
#    ⛔ Ne jamais passer -Voix a l'un sans l'autre.
#
#   bash manim/poste2/voix-logarithme-tous-les-wav.sh                 # ce qui manque
#   bash manim/poste2/voix-logarithme-tous-les-wav.sh --refaire       # tout
#   bash manim/poste2/voix-logarithme-tous-les-wav.sh --refaire <voix>  # un episode
#
# ⚠️ --refaire REFAIT : un WAV refait, meme a texte identique, est un fichier neuf, et
#    il perime le rendu de son episode.
#
# ⚠️ Le convertisseur : cues2marques-espace.py, celui de la serie espace, qui GARDE les
#    repetitions de chiffres que le commun (scripts/cues2marques.py) jette. Une voix de
#    logarithme en est pleine (« ln de 2 », « e puissance 1 », « 0,5 »).
#    ⛔ Ne modifier NI le commun NI celui de la serie espace.
set -u
cd "$(dirname "$0")/../.." || exit 1

EPISODES="
terminale-ln-definition:ln_definition
terminale-ln-proprietes:ln_proprietes
terminale-ln-deriver:ln_deriver
terminale-ln-equation-inequation:ln_equation_inequation
terminale-ln-limite:ln_limite
terminale-ln-defi:ln_defi
terminale-ln-definition-short:ln_definition_short
terminale-ln-proprietes-short:ln_proprietes_short
terminale-ln-deriver-short:ln_deriver_short
terminale-ln-equation-inequation-short:ln_equation_inequation_short
terminale-ln-limite-short:ln_limite_short
terminale-ln-defi-short:ln_defi_short
"

CIBLE="${2:-}"
faits=0; sautes=0; echecs=0
for ligne in $EPISODES; do
  voix="${ligne%%:*}"
  script="${ligne##*:}"
  [ -n "$CIBLE" ] && [ "$CIBLE" != "$voix" ] && continue
  marques="manim/scripts/terminale/${script}_marques.json"
  if [ -f "$marques" ] && [ "${1:-}" != "--refaire" ]; then
    echo "= $voix : deja fait"; sautes=$((sautes+1)); continue
  fi
  if [ ! -f "manim/voix/$voix.json" ]; then
    echo "  ERREUR : manim/voix/$voix.json absent"; echecs=$((echecs+1)); continue
  fi
  echo "--- $voix -> $marques"
  powershell -NoProfile -File scripts/generer-voix.ps1 -Fichier "manim/voix/$voix.json" -Debit -6 \
    > "manim/poste2/voix-ln-$voix.durees.txt" 2>&1 \
    || { echo "  ERREUR synthese (voir manim/poste2/voix-ln-$voix.durees.txt)"; echecs=$((echecs+1)); continue; }
  powershell -NoProfile -File scripts/marques_dump.ps1 -Fichier "manim/voix/$voix.json" \
    -Sortie "$marques" -Debit -6 > /dev/null 2>&1 \
    || { echo "  ERREUR marques"; echecs=$((echecs+1)); continue; }
  python -X utf8 manim/poste2/cues2marques-espace.py "manim/voix/$voix.json" \
    "$marques.cues.tsv" "$marques" || { echo "  ERREUR conversion"; echecs=$((echecs+1)); continue; }
  faits=$((faits+1))
done
echo "=== TERMINE : $faits produit(s), $sautes deja fait(s), $echecs echec(s) ==="
[ "$echecs" -eq 0 ] || exit 1
