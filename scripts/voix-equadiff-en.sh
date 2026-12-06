#!/usr/bin/env bash
# WAV + marques de la série équations différentielles Tle, VERSION ANGLAISE (06/12/2026).
# Copie de voix-equadiff-tous-les-wav.sh : même débit −6 aux deux étapes, même convertisseur commun.
# Voix : Hazel (en-GB, WinRT « OneCore ») — la seule famille anglaise installée sur le poste
# (Hazel, Susan, George : toutes en-GB ; aucune en-US). Le TEXTE est en anglais américain.
#   bash scripts/voix-equadiff-en.sh [--refaire] [id …]     (sans id : les 8)
set -u
cd "$(dirname "$0")/.." || exit 1
VOIX=${VOIX_EN:-Hazel}
REFAIRE=""; [ "${1:-}" = "--refaire" ] && { REFAIRE=1; shift; }
TOUS="terminale-equadiff-y-prime-ay:equadiff_y_prime_ay terminale-equadiff-y-prime-ay-b:equadiff_y_prime_ay_b terminale-equadiff-cafe-short:equadiff_cafe_short terminale-equadiff-reconnaitre:equadiff_reconnaitre terminale-equadiff-solution-particuliere:equadiff_solution_particuliere terminale-equadiff-condition-initiale:equadiff_condition_initiale terminale-equadiff-defi:equadiff_defi terminale-equadiff-nenuphar-short:equadiff_nenuphar_short"
for ligne in $TOUS; do
  voix="${ligne%%:*}-en"; script="${ligne##*:}_en"
  if [ $# -gt 0 ] && [[ " $* " != *" ${ligne%%:*} "* ]]; then continue; fi
  marques="manim/scripts/terminale/${script}_marques.json"
  if [ -f "$marques" ] && [ -z "$REFAIRE" ]; then echo "= $voix : deja fait"; continue; fi
  echo "--- $voix -> $marques"
  powershell -NoProfile -File scripts/generer-voix.ps1 -Fichier "manim/voix/$voix.json" -Debit -6 -Voix "$VOIX" -Langue en-GB > /dev/null 2>&1 < /dev/null || { echo "  ERREUR synthese"; continue; }
  powershell -NoProfile -File scripts/marques_dump.ps1 -Fichier "manim/voix/$voix.json" -Sortie "$marques" -Debit -6 -Voix "$VOIX" -Langue en-GB > /dev/null 2>&1 < /dev/null || { echo "  ERREUR marques"; continue; }
  python -X utf8 scripts/cues2marques.py "manim/voix/$voix.json" "$marques.cues.tsv" "$marques" < /dev/null || echo "  ERREUR conversion"
done
echo termine.
