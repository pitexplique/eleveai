#!/usr/bin/env bash
# WAV + marques, série équations différentielles Tle (05/12/2026). Modèle : manim/poste2/voix-exp-tous-les-wav.sh
# (débit −6 aux deux étapes, convertisseur COMMUN scripts/cues2marques.py).
set -u
cd "$(dirname "$0")/.." || exit 1
for ligne in terminale-equadiff-y-prime-ay:equadiff_y_prime_ay terminale-equadiff-y-prime-ay-b:equadiff_y_prime_ay_b terminale-equadiff-cafe-short:equadiff_cafe_short terminale-equadiff-reconnaitre:equadiff_reconnaitre terminale-equadiff-solution-particuliere:equadiff_solution_particuliere terminale-equadiff-condition-initiale:equadiff_condition_initiale terminale-equadiff-defi:equadiff_defi terminale-equadiff-nenuphar-short:equadiff_nenuphar_short; do
  voix="${ligne%%:*}"; script="${ligne##*:}"
  marques="manim/scripts/terminale/${script}_marques.json"
  if [ -f "$marques" ] && [ "${1:-}" != "--refaire" ]; then echo "= $voix : deja fait"; continue; fi
  echo "--- $voix -> $marques"
  powershell -NoProfile -File scripts/generer-voix.ps1 -Fichier "manim/voix/$voix.json" -Debit -6 > /dev/null 2>&1 < /dev/null || { echo "  ERREUR synthese"; continue; }
  powershell -NoProfile -File scripts/marques_dump.ps1 -Fichier "manim/voix/$voix.json" -Sortie "$marques" -Debit -6 > /dev/null 2>&1 < /dev/null || { echo "  ERREUR marques"; continue; }
  python -X utf8 scripts/cues2marques.py "manim/voix/$voix.json" "$marques.cues.tsv" "$marques" < /dev/null || echo "  ERREUR conversion"
done
echo termine.
